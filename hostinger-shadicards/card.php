<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/includes/card-helpers.php';
send_security_headers();

$slug = trim((string)($_GET['c'] ?? ''));
$card = null;
$dbError = null;

try {
    $pdo = get_pdo();
    if ($slug !== '') {
        $stmt = $pdo->prepare('SELECT * FROM cards WHERE slug = ? LIMIT 1');
        $stmt->execute([$slug]);
        $card = $stmt->fetch();
    } else {
        $stmt = $pdo->query('SELECT * FROM cards ORDER BY id DESC LIMIT 1');
        $card = $stmt->fetch();
    }
} catch (Throwable $e) {
    $dbError = $e->getMessage();
}

if (!$card) {
    http_response_code(404);
    ?>
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>Shadi Card Not Found</title>
      <style>
        body { font-family: system-ui, sans-serif; background:#fbf6ee; color:#4b1019; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; padding:24px; text-align:center; }
        .box { max-width:440px; background:#fff; border:1px solid #e2cfa9; border-radius:18px; padding:32px; box-shadow:0 12px 35px rgba(0,0,0,0.06); }
      </style>
    </head>
    <body>
      <div class="box">
        <h2>Invitation Card Not Found</h2>
        <p><?= $dbError ? h($dbError) : 'Please check your invitation link or publish a card from Shagun Studio.' ?></p>
        <a href="index.php">View Active Cards</a>
      </div>
    </body>
    </html>
    <?php
    exit;
}

$p = json_decode($card['config_json'], true) ?: [];
$tpl = (string)($card['card_template'] ?: 'hindu-royal');
$functions = is_array($p['functions'] ?? null) ? $p['functions'] : [];
$rsvpNames = is_array($p['rsvpNames'] ?? null) ? $p['rsvpNames'] : [];
$musicSrc = $card['music_url'] ?: (!empty($p['musicTrack']) ? 'assets/' . ltrim((string)$p['musicTrack'], '/') : '');

switch ($tpl) {
    case 'muslim-nikah':
    case 'muslim-ivory':
        require __DIR__ . '/templates/muslim-nikah.php';
        break;
    case 'christian-vows':
    case 'christian-rose':
    case 'christian-chapel':
        require __DIR__ . '/templates/christian-vows.php';
        break;
    case 'pastel-garden':
        require __DIR__ . '/templates/pastel-garden.php';
        break;
    case 'emerald-sangeet':
        require __DIR__ . '/templates/emerald-sangeet.php';
        break;
    case 'hindu-crimson':
        require __DIR__ . '/templates/hindu-crimson.php';
        break;
    case 'hindu-royal':
    default:
        require __DIR__ . '/templates/hindu-royal.php';
        break;
}
