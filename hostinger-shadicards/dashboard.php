<?php
require_once __DIR__ . '/config.php';
start_secure_session();
send_security_headers();

// Ensure hardening schema elements exist even if DB migrated from v1
function ensure_security_schema(PDO $pdo): void {
    $colCheck = $pdo->query("SHOW COLUMNS FROM `cards` LIKE 'pin_hash'")->fetch();
    if (!$colCheck) {
        $pdo->exec("ALTER TABLE `cards` ADD COLUMN `pin_hash` VARCHAR(255) DEFAULT NULL AFTER `client_pin`");
    }
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS `login_attempts` (
            `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            `card_id` INT UNSIGNED NOT NULL,
            `ip_hash` CHAR(64) NOT NULL,
            `attempted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            `succeeded` TINYINT(1) NOT NULL DEFAULT 0,
            PRIMARY KEY (`id`),
            KEY `idx_attempts_lookup` (`card_id`, `ip_hash`, `attempted_at`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
}

// Strict CSRF token per PHP session (server-verified)
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
$csrfToken = $_SESSION['csrf_token'];

$slug = trim((string)($_GET['c'] ?? $_POST['c'] ?? ''));
$pdo = null;
$card = null;
$allCards = [];
$dbError = null;

try {
    $pdo = get_pdo();
    ensure_security_schema($pdo);
    $allCards = $pdo->query('SELECT id, slug, religion, card_template, couple_title, wedding_date FROM cards ORDER BY id DESC')->fetchAll();
    if ($slug !== '') {
        $stmt = $pdo->prepare('SELECT * FROM cards WHERE slug = ? LIMIT 1');
        $stmt->execute([$slug]);
        $card = $stmt->fetch();
    } elseif (!empty($allCards)) {
        $stmt = $pdo->prepare('SELECT * FROM cards WHERE id = ? LIMIT 1');
        $stmt->execute([$allCards[0]['id']]);
        $card = $stmt->fetch();
        $slug = $card ? $card['slug'] : '';
    }
} catch (Throwable $e) {
    $dbError = $e->getMessage();
}

// Explicit logout
if (isset($_GET['logout']) && $card) {
    unset($_SESSION['auth_cards'][$card['id']]);
    session_regenerate_id(true);
    header('Location: dashboard.php?c=' . urlencode($slug));
    exit;
}

// Client IP fingerprint (salted SHA-256) for MySQL brute-force rate limiting
$clientIp = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$ipHash = hash('sha256', $clientIp . '|' . DB_NAME);
$MAX_ATTEMPTS = 5;
$LOCKOUT_MINUTES = 15;

$authError = '';
$lockedUntilSeconds = 0;
$isAuthorized = false;

if ($card && $pdo) {
    $cardId = (int)$card['id'];

    // Check active session authorization (with 30-min idle expiry)
    $authEntry = $_SESSION['auth_cards'][$cardId] ?? null;
    if (is_array($authEntry) && !empty($authEntry['verified']) && (time() - ($authEntry['last_seen'] ?? 0) < 1800)) {
        $_SESSION['auth_cards'][$cardId]['last_seen'] = time();
        $isAuthorized = true;
    } else {
        unset($_SESSION['auth_cards'][$cardId]);
    }

    // Count recent failed attempts in MySQL
    $chk = $pdo->prepare(
        "SELECT COUNT(*) AS fails, MAX(UNIX_TIMESTAMP(attempted_at)) AS last_ts
         FROM login_attempts
         WHERE card_id = ? AND ip_hash = ? AND succeeded = 0
           AND attempted_at >= (NOW() - INTERVAL {$LOCKOUT_MINUTES} MINUTE)"
    );
    $chk->execute([$cardId, $ipHash]);
    $attRow = $chk->fetch();
    $recentFails = (int)($attRow['fails'] ?? 0);
    if (!$isAuthorized && $recentFails >= $MAX_ATTEMPTS) {
        $elapsed = time() - (int)($attRow['last_ts'] ?? time());
        $lockedUntilSeconds = max(60, $LOCKOUT_MINUTES * 60 - $elapsed);
        http_response_code(429);
        $authError = 'Too many failed passcode attempts. Login temporarily locked for ' . ceil($lockedUntilSeconds / 60) . ' minute(s).';
    }

    // Handle strictly POST login (NEVER GET query params!)
    if (!$isAuthorized && $lockedUntilSeconds === 0 && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['client_passcode'])) {
        $postedCsrf = (string)($_POST['csrf_token'] ?? '');
        if (!hash_equals($csrfToken, $postedCsrf)) {
            http_response_code(403);
            $authError = 'Security token mismatch. Please reload the page and try again.';
        } else {
            $entered = (string)$_POST['client_passcode'];
            $valid = false;
            if (!empty($card['pin_hash'])) {
                $valid = password_verify($entered, (string)$card['pin_hash']);
            } elseif (!empty($card['client_pin'])) {
                // One-time auto-upgrade from legacy plaintext row -> bcrypt hash
                $valid = hash_equals((string)$card['client_pin'], trim($entered));
                if ($valid) {
                    $up = $pdo->prepare('UPDATE cards SET pin_hash = ?, client_pin = "" WHERE id = ?');
                    $up->execute([password_hash(trim($entered), PASSWORD_BCRYPT), $cardId]);
                }
            }

            if ($valid) {
                // Clear failure streak + record success + regenerate session ID (prevents session fixation)
                $pdo->prepare('DELETE FROM login_attempts WHERE card_id = ? AND ip_hash = ? AND succeeded = 0')->execute([$cardId, $ipHash]);
                $pdo->prepare('INSERT INTO login_attempts (card_id, ip_hash, succeeded) VALUES (?, ?, 1)')->execute([$cardId, $ipHash]);
                session_regenerate_id(true);
                $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
                $csrfToken = $_SESSION['csrf_token'];
                $_SESSION['auth_cards'][$cardId] = ['verified' => true, 'last_seen' => time()];
                header('Location: dashboard.php?c=' . urlencode($slug));
                exit;
            } else {
                $pdo->prepare('INSERT INTO login_attempts (card_id, ip_hash, succeeded) VALUES (?, ?, 0)')->execute([$cardId, $ipHash]);
                $remaining = max(0, $MAX_ATTEMPTS - ($recentFails + 1));
                http_response_code(401);
                $authError = $remaining > 0
                    ? "Incorrect Host Passcode. {$remaining} attempt(s) remaining before 15-minute lockout."
                    : 'Maximum passcode attempts exceeded. Account locked for 15 minutes.';
            }
        }
    }
}

// Authenticated Delete RSVP mutation (POST + CSRF verified)
if ($card && $isAuthorized && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'delete_rsvp') {
    if (!hash_equals($csrfToken, (string)($_POST['csrf_token'] ?? ''))) {
        http_response_code(403);
        die('Invalid CSRF token');
    }
    $rsvpId = (int)($_POST['rsvp_id'] ?? 0);
    if ($rsvpId > 0) {
        $del = $pdo->prepare('DELETE FROM rsvps WHERE id = ? AND card_id = ?');
        $del->execute([$rsvpId, $card['id']]);
    }
    header('Location: dashboard.php?c=' . urlencode($slug));
    exit;
}

// Neutralize CSV formula injection (=, +, -, @)
function safe_csv_cell(?string $val): string {
    $s = (string)$val;
    if ($s !== '' && in_array($s[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
        return "'" . $s;
    }
    return $s;
}

$rsvps = [];
$stats = [
    'total' => 0,
    'yes_entries' => 0,
    'yes_guests' => 0,
    'maybe_entries' => 0,
    'no_entries' => 0,
    'groom_guests' => 0,
    'bride_guests' => 0,
    'both_guests' => 0,
];
$functionCounts = [];

$filterStatus = $_GET['status'] ?? 'all';
$filterSide = $_GET['side'] ?? 'all';
$searchQuery = trim((string)($_GET['q'] ?? ''));

if ($card && $isAuthorized) {
    $stmt = $pdo->prepare('SELECT * FROM rsvps WHERE card_id = ? ORDER BY created_at DESC, id DESC');
    $stmt->execute([$card['id']]);
    $allRsvps = $stmt->fetchAll();

    foreach ($allRsvps as $row) {
        $stats['total']++;
        $att = $row['attending'];
        $cnt = (int)$row['guest_count'];
        if ($att === 'yes') {
            $stats['yes_entries']++;
            $stats['yes_guests'] += $cnt;
            if ($row['side'] === 'groom') $stats['groom_guests'] += $cnt;
            elseif ($row['side'] === 'bride') $stats['bride_guests'] += $cnt;
            else $stats['both_guests'] += $cnt;

            $fns = json_decode((string)$row['attending_functions'], true);
            if (is_array($fns)) {
                foreach ($fns as $fnName) {
                    $fnName = trim((string)$fnName);
                    if ($fnName === '') continue;
                    if (!isset($functionCounts[$fnName])) {
                        $functionCounts[$fnName] = ['families' => 0, 'guests' => 0];
                    }
                    $functionCounts[$fnName]['families']++;
                    $functionCounts[$fnName]['guests'] += $cnt;
                }
            }
        } elseif ($att === 'maybe') {
            $stats['maybe_entries']++;
        } else {
            $stats['no_entries']++;
        }
    }

    if (isset($_GET['export']) && $_GET['export'] === 'csv') {
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . preg_replace('/[^a-zA-Z0-9_-]/', '-', $slug) . '-guest-rsvp.csv"');
        echo "\xEF\xBB\xBF";
        $out = fopen('php://output', 'w');
        fputcsv($out, ['Guest Name', 'Phone / WhatsApp', 'Family Side', 'Attending', 'Guest Count', 'Attending Functions', 'Blessing / Message', 'Submitted At']);
        foreach ($allRsvps as $r) {
            $fns = json_decode((string)$r['attending_functions'], true);
            fputcsv($out, [
                safe_csv_cell($r['guest_name']),
                safe_csv_cell($r['phone']),
                ucfirst($r['side']),
                strtoupper($r['attending']),
                $r['guest_count'],
                safe_csv_cell(is_array($fns) ? implode('; ', $fns) : (string)$r['attending_functions']),
                safe_csv_cell($r['message']),
                $r['created_at'],
            ]);
        }
        fclose($out);
        exit;
    }

    $rsvps = array_values(array_filter($allRsvps, function ($row) use ($filterStatus, $filterSide, $searchQuery) {
        if ($filterStatus !== 'all' && $row['attending'] !== $filterStatus) return false;
        if ($filterSide !== 'all' && $row['side'] !== $filterSide) return false;
        if ($searchQuery !== '') {
            $hay = mb_strtolower($row['guest_name'] . ' ' . $row['phone'] . ' ' . $row['message']);
            if (mb_strpos($hay, mb_strtolower($searchQuery)) === false) return false;
        }
        return true;
    }));
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= $card ? h($card['couple_title']) . ' — Protected Host RSVP Dashboard' : 'Protected Host RSVP Dashboard' ?></title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root { --bg:#f8f4ec; --surface:#fff; --ink:#2c1810; --muted:#6e5a4f; --crimson:#7a1421; --border:#e5d8bf; }
    * { box-sizing: border-box; }
    body { margin:0; font-family:'Plus Jakarta Sans',system-ui,sans-serif; background:var(--bg); color:var(--ink); min-height:100vh; }
    .topbar { background:#1a090c; color:#f9ebd0; padding:14px 20px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; border-bottom:2px solid #b88428; }
    .brand { font-family:'Cinzel',serif; font-size:16px; letter-spacing:2px; color:#f6d57a; display:flex; align-items:center; gap:8px; }
    .nav-actions { display:flex; flex-wrap:wrap; align-items:center; gap:10px; }
    select, input, button, a.btn { font-family:inherit; font-size:13px; border-radius:10px; }
    .btn { display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border:1px solid #b88428; background:transparent; color:#f9ebd0; text-decoration:none; cursor:pointer; font-weight:600; }
    .btn-primary { background:linear-gradient(135deg,#c8922c,#f0c96d); color:#2b0a0e; border:none; }
    .wrap { max-width:1120px; margin:0 auto; padding:26px 16px 64px; }
    .card-panel { background:var(--surface); border:1px solid var(--border); border-radius:18px; padding:24px; box-shadow:0 10px 30px rgba(45,22,12,0.05); margin-bottom:20px; }
    h1 { font-family:'Playfair Display',serif; margin:0 0 6px; font-size:clamp(24px,4vw,30px); color:var(--crimson); }
    .subtitle { color:var(--muted); font-size:14px; line-height:1.5; }
    .kpis { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:12px; margin:20px 0; }
    .kpi { background:#fffdf8; border:1px solid var(--border); border-radius:14px; padding:16px; }
    .kpi .label { font-size:11px; text-transform:uppercase; letter-spacing:1px; color:var(--muted); font-weight:700; }
    .kpi .val { font-size:28px; font-weight:700; margin-top:6px; color:var(--crimson); }
    .kpi .sub { font-size:12px; color:var(--muted); margin-top:4px; }
    .fn-grid { display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; }
    .fn-chip { background:#fbf4e6; border:1px solid #e2cfa9; border-radius:12px; padding:10px 14px; font-size:13px; }
    .filters { display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:16px; }
    .filters input, .filters select { padding:9px 12px; border:1px solid var(--border); background:#fff; color:var(--ink); }
    table { width:100%; border-collapse:collapse; font-size:14px; }
    th, td { padding:12px 10px; text-align:left; border-bottom:1px solid #eee5d3; vertical-align:top; }
    th { font-size:11px; text-transform:uppercase; letter-spacing:0.8px; color:var(--muted); background:#fcf9f2; }
    .badge { display:inline-block; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
    .badge-yes { background:#dcfce7; color:#166534; }
    .badge-maybe { background:#fef9c3; color:#854d0e; }
    .badge-no { background:#fee2e2; color:#991b1b; }
    .lock-card { max-width:440px; margin:48px auto; text-align:center; }
    .lock-icon { width:56px; height:56px; border-radius:50%; background:#fbf4e6; border:1.5px solid #c8922c; margin:0 auto 14px; display:flex; align-items:center; justify-content:center; color:#7a1421; }
    .lock-card input[type="password"] { width:100%; padding:13px 14px; border:1px solid var(--border); border-radius:12px; font-size:16px; margin:12px 0; text-align:center; letter-spacing:3px; }
    .sec-note { margin-top:14px; padding:10px 12px; background:#f8faf8; border:1px solid #d5e4d8; border-radius:10px; font-size:11.5px; color:#33543b; line-height:1.45; }
    .err { background:#fee2e2; color:#991b1b; padding:11px 14px; border-radius:10px; margin-bottom:12px; font-size:13px; font-weight:600; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">🔒 SHAGUN • PROTECTED HOST TRACKER</div>
    <div class="nav-actions">
      <?php if (!empty($allCards)): ?>
        <form method="get" style="display:inline-flex;gap:8px;align-items:center;margin:0;">
          <select name="c" onchange="this.form.submit()" style="padding:7px 10px;background:#2f1318;color:#fde7b2;border:1px solid #b88428;max-width:220px;">
            <?php foreach ($allCards as $cItem): ?>
              <option value="<?= h($cItem['slug']) ?>" <?= $cItem['slug'] === $slug ? 'selected' : '' ?>>
                <?= h($cItem['couple_title']) ?> (<?= h($cItem['religion']) ?>)
              </option>
            <?php endforeach; ?>
          </select>
        </form>
      <?php endif; ?>
      <?php if ($card): ?>
        <a class="btn" href="card.php?c=<?= urlencode($slug) ?>">View Invitation Card</a>
      <?php endif; ?>
      <a class="btn" href="index.php">Portal Home</a>
      <?php if ($card && $isAuthorized): ?>
        <a class="btn" href="dashboard.php?c=<?= urlencode($slug) ?>&logout=1">Lock Session</a>
      <?php endif; ?>
    </div>
  </header>

  <main class="wrap">
    <?php if ($dbError): ?>
      <div class="card-panel">
        <div class="err">Database Error: <?= h($dbError) ?></div>
        <p class="subtitle">Import <code>schema.sql</code> in MySQL and check credentials inside <code>config.php</code>.</p>
      </div>
    <?php elseif (!$card): ?>
      <div class="card-panel">
        <h1>No Shadi Cards Published Yet</h1>
        <p class="subtitle">Publish a card from offline Shagun Studio or import <code>seed.sql</code>.</p>
      </div>
    <?php elseif (!$isAuthorized): ?>
      <div class="card-panel lock-card">
        <div class="lock-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <h1>Host Authentication Required</h1>
        <p class="subtitle">Guest attendance details for <strong><?= h($card['couple_title']) ?></strong> are encrypted behind a server-verified Host Passcode.</p>
        <?php if ($authError): ?><div class="err"><?= h($authError) ?></div><?php endif; ?>
        <?php if ($lockedUntilSeconds === 0): ?>
          <form method="post" autocomplete="off">
            <input type="hidden" name="c" value="<?= h($slug) ?>" />
            <input type="hidden" name="csrf_token" value="<?= h($csrfToken) ?>" />
            <input type="password" name="client_passcode" placeholder="Enter Host Passcode" required autofocus />
            <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;padding:13px;">Verify &amp; Unlock Guest List</button>
          </form>
        <?php endif; ?>
        <div class="sec-note">
          Protected server-side with bcrypt password verification, CSRF tokens, <code>HttpOnly; SameSite=Strict</code> session cookies, and MySQL rate limiting (max 5 tries / 15 min).
        </div>
      </div>
    <?php else: ?>
      <div class="card-panel">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px;">
          <div>
            <h1><?= h($card['couple_title']) ?></h1>
            <div class="subtitle"><?= h($card['wedding_date']) ?> • <?= h($card['primary_venue']) ?></div>
          </div>
          <a class="btn btn-primary" href="dashboard.php?c=<?= urlencode($slug) ?>&export=csv">Download Excel / CSV</a>
        </div>

        <div class="kpis">
          <div class="kpi"><div class="label">Confirmed Guests</div><div class="val"><?= (int)$stats['yes_guests'] ?></div><div class="sub">Total heads attending</div></div>
          <div class="kpi"><div class="label">Confirmed Entries</div><div class="val"><?= (int)$stats['yes_entries'] ?></div><div class="sub">Out of <?= (int)$stats['total'] ?> RSVPs</div></div>
          <div class="kpi"><div class="label">Groom / Bride / Both</div><div class="val" style="font-size:21px;"><?= (int)$stats['groom_guests'] ?> / <?= (int)$stats['bride_guests'] ?> / <?= (int)$stats['both_guests'] ?></div><div class="sub">Guest headcount by side</div></div>
          <div class="kpi"><div class="label">Maybe / Declined</div><div class="val" style="font-size:22px;"><?= (int)$stats['maybe_entries'] ?> / <?= (int)$stats['no_entries'] ?></div><div class="sub">Tentative / Unable</div></div>
        </div>

        <?php if (!empty($functionCounts)): ?>
          <div style="margin-top:10px;">
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Confirmed Headcount Per Ceremony</div>
            <div class="fn-grid">
              <?php foreach ($functionCounts as $fnName => $counts): ?>
                <div class="fn-chip"><strong><?= h($fnName) ?>:</strong> <?= (int)$counts['guests'] ?> guests (<?= (int)$counts['families'] ?> families)</div>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endif; ?>
      </div>

      <div class="card-panel">
        <form method="get" class="filters">
          <input type="hidden" name="c" value="<?= h($slug) ?>" />
          <input type="text" name="q" value="<?= h($searchQuery) ?>" placeholder="Search guest name, phone, wishes..." style="flex:1;min-width:180px;" />
          <select name="status">
            <option value="all" <?= $filterStatus === 'all' ? 'selected' : '' ?>>All Responses</option>
            <option value="yes" <?= $filterStatus === 'yes' ? 'selected' : '' ?>>Attending (Yes)</option>
            <option value="maybe" <?= $filterStatus === 'maybe' ? 'selected' : '' ?>>Maybe</option>
            <option value="no" <?= $filterStatus === 'no' ? 'selected' : '' ?>>Declined (No)</option>
          </select>
          <select name="side">
            <option value="all" <?= $filterSide === 'all' ? 'selected' : '' ?>>All Sides</option>
            <option value="groom" <?= $filterSide === 'groom' ? 'selected' : '' ?>>Groom's Side</option>
            <option value="bride" <?= $filterSide === 'bride' ? 'selected' : '' ?>>Bride's Side</option>
            <option value="both" <?= $filterSide === 'both' ? 'selected' : '' ?>>Both Families</option>
          </select>
          <button type="submit" class="btn btn-primary">Filter</button>
        </form>

        <div style="overflow-x:auto;">
          <table>
            <thead>
              <tr><th>Guest Name</th><th>Status</th><th>Heads</th><th>Side</th><th>Ceremonies</th><th>Phone</th><th>Wishes</th><th>Action</th></tr>
            </thead>
            <tbody>
              <?php if (empty($rsvps)): ?>
                <tr><td colspan="8" style="text-align:center;color:var(--muted);padding:28px;">No matching RSVPs recorded yet.</td></tr>
              <?php else: ?>
                <?php foreach ($rsvps as $r):
                  $fns = json_decode((string)$r['attending_functions'], true);
                  $badgeCls = $r['attending'] === 'yes' ? 'badge-yes' : ($r['attending'] === 'maybe' ? 'badge-maybe' : 'badge-no');
                ?>
                  <tr>
                    <td><strong><?= h($r['guest_name']) ?></strong><br><span style="font-size:11px;color:var(--muted);"><?= h($r['created_at']) ?></span></td>
                    <td><span class="badge <?= $badgeCls ?>"><?= strtoupper(h($r['attending'])) ?></span></td>
                    <td><strong><?= (int)$r['guest_count'] ?></strong></td>
                    <td><?= ucfirst(h($r['side'])) ?></td>
                    <td><?= is_array($fns) && !empty($fns) ? h(implode(', ', $fns)) : '—' ?></td>
                    <td><?= h($r['phone'] ?: '—') ?></td>
                    <td style="max-width:240px;"><?= h($r['message'] ?: '—') ?></td>
                    <td>
                      <form method="post" onsubmit="return confirm('Remove this RSVP entry?');" style="margin:0;">
                        <input type="hidden" name="c" value="<?= h($slug) ?>" />
                        <input type="hidden" name="action" value="delete_rsvp" />
                        <input type="hidden" name="csrf_token" value="<?= h($csrfToken) ?>" />
                        <input type="hidden" name="rsvp_id" value="<?= (int)$r['id'] ?>" />
                        <button type="submit" style="background:none;border:1px solid #e5b7b7;color:#991b1b;padding:4px 9px;cursor:pointer;">Delete</button>
                      </form>
                    </td>
                  </tr>
                <?php endforeach; ?>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>
    <?php endif; ?>
  </main>
</body>
</html>
