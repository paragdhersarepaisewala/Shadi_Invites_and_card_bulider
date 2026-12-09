<?php
require_once __DIR__ . '/config.php';
send_security_headers();

$cards = [];
$dbError = null;

try {
    $pdo = get_pdo();
    $sql = "SELECT c.id, c.slug, c.religion, c.card_template, c.couple_title, c.wedding_date, c.primary_venue,
                COUNT(r.id) AS total_rsvps,
                COALESCE(SUM(CASE WHEN r.attending = 'yes' THEN r.guest_count ELSE 0 END), 0) AS confirmed_guests
            FROM cards c
            LEFT JOIN rsvps r ON r.card_id = c.id
            GROUP BY c.id
            ORDER BY c.id DESC";
    $cards = $pdo->query($sql)->fetchAll();
} catch (Throwable $e) {
    $dbError = $e->getMessage();
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Shadi Cards Online — Wedding Invitations &amp; RSVP Portal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; overflow-x: clip; max-width: 100%; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: #fbf6ec; color: #2b1810; }
    .hero { background: linear-gradient(135deg, #2a0a10, #68111d); color: #fdf1d4; padding: clamp(36px, 6vw, 54px) 20px; text-align: center; border-bottom: 3px solid #d4a644; }
    .hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(28px, 6vw, 42px); margin: 0 0 10px; }
    .hero p { margin: 0 auto; max-width: 660px; opacity: 0.92; font-size: clamp(14px, 3vw, 15.5px); line-height: 1.6; }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 34px 18px 64px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr)); gap: 20px; }
    .card { background: #fff; border: 1px solid #e3d3b4; border-radius: 18px; overflow: hidden; box-shadow: 0 12px 30px rgba(45, 22, 12, 0.06); display: flex; flex-direction: column; }
    .banner { padding: 20px; background: #fcf7eb; border-bottom: 1px solid #ede0c6; }
    .tag { display: inline-block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.9px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #7a1421; color: #fde7b2; }
    .tag.muslim { background: #0c3b2e; color: #f6e095; }
    .tag.christian { background: #485947; color: #faf6ee; }
    .card h2 { font-family: 'Playfair Display', serif; margin: 12px 0 4px; font-size: 24px; color: #4b1019; }
    .meta { font-size: 13.5px; color: #6e5a4f; line-height: 1.55; padding: 16px 20px; flex: 1; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; padding: 14px 20px 20px; }
    .btn { flex: 1; min-width: 120px; text-align: center; padding: 10px 12px; border-radius: 10px; font-weight: 700; font-size: 13px; text-decoration: none; }
    .btn-open { background: #7a1421; color: #fde7b2; }
    .btn-dash { border: 1px solid #caa155; color: #5c3a10; background: #fffcf5; }
    .err { background: #fee2e2; color: #991b1b; padding: 16px; border-radius: 14px; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Shadi Cards &amp; Guest RSVP Portal</h1>
    <p>Interactive web wedding cards with cultural music, responsive animations, add-to-calendar support, and protected client attendance dashboards.</p>
  </section>

  <main class="wrap">
    <?php if ($dbError): ?>
      <div class="err">
        <strong>Database not initialized yet:</strong> <?= h($dbError) ?><br />
        Run <code>php seed_db.php</code> or import <code>schema.sql</code> and <code>seed.sql</code> via phpMyAdmin.
      </div>
    <?php elseif (empty($cards)): ?>
      <p>No published web invitation cards found yet. Publish one from Shagun Studio or run <code>php seed_db.php</code>.</p>
    <?php else: ?>
      <div class="grid">
        <?php foreach ($cards as $c): ?>
          <?php $cls = $c['religion'] === 'muslim' ? 'muslim' : ($c['religion'] === 'christian' ? 'christian' : ''); ?>
          <article class="card">
            <div class="banner">
              <span class="tag <?= $cls ?>"><?= strtoupper(h($c['religion'])) ?> &bull; <?= h($c['card_template']) ?></span>
              <h2><?= h($c['couple_title']) ?></h2>
            </div>
            <div class="meta">
              <div><strong>Date:</strong> <?= h($c['wedding_date']) ?></div>
              <div><strong>Venue:</strong> <?= h($c['primary_venue']) ?></div>
              <div style="margin-top:8px;"><strong>Confirmed Guests:</strong> <?= (int)$c['confirmed_guests'] ?> (<?= (int)$c['total_rsvps'] ?> RSVPs)</div>
            </div>
            <div class="actions">
              <a class="btn btn-open" href="card.php?c=<?= urlencode($c['slug']) ?>">Open Web Card</a>
              <a class="btn btn-dash" href="dashboard.php?c=<?= urlencode($c['slug']) ?>">Host Dashboard</a>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </main>
</body>
</html>
