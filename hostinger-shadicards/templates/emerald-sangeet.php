<?php
// Web Shadi Card Template: Emerald Starlight & Disco Sangeet Gala
$coupleImg = shadi_safe_asset((string)($p['couplePhoto'] ?? ''), 'assets/samples/couple-sample.png');
$mapsUrl = shadi_maps_url($p, $card);
$auspicious = (string)($p['auspiciousHeader'] ?? '॥ शुभसंगीतम् ॥');
$shloka = (string)($p['invocationShloka'] ?? 'Dance, laughter, and starlit celebration await.');
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= h($card['couple_title']) ?> • Starlight Sangeet Wedding Card</title>
  <?php require_once __DIR__ . '/../includes/card-engine.php'; ?>
  <style>
    body { background: #071915; color: #f6efe0; }
    .scroll-progress { background: linear-gradient(90deg, #34d399, #f7d577); }
    .section { position: relative; padding: clamp(54px, 8vw, 90px) 18px; overflow: clip; }
    .container { max-width: 960px; margin: 0 auto; position: relative; z-index: 4; }

    /* Starry Curtain Reveal */
    .starlight-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      background: radial-gradient(circle at center, #0e3328 0%, #061511 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      text-align: center;
      transition: transform 0.95s var(--ease-door), opacity 0.7s ease 0.2s;
    }
    .starlight-gate.opened { transform: translateY(-100%); opacity: 0; pointer-events: none; }

    /* Hero Stage with Hanging Disco & Lanterns */
    .sangeet-hero {
      min-height: 100svh;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 78px 18px 88px;
      background: radial-gradient(circle at top center, #0d3a2d 0%, #071915 70%);
      overflow: clip;
    }
    .starry-bg {
      position: absolute;
      inset: 0;
      background: url('assets/indian/bg-starry-sangeet.png') center/cover no-repeat;
      opacity: 0.42;
      z-index: 1;
    }
    .hanging-deco {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      display: flex;
      justify-content: space-between;
      max-width: 780px;
      margin: 0 auto;
      padding: 0 12px;
      pointer-events: none;
      z-index: 3;
    }
    .hanging-deco img {
      width: clamp(46px, 10vw, 82px);
      height: auto;
      object-fit: contain;
      transform-origin: 50% 0;
      animation: bellSwingA 4.2s ease-in-out infinite;
    }

    .lineup-card {
      background: linear-gradient(135deg, rgba(16, 56, 44, 0.88), rgba(8, 28, 22, 0.95));
      border: 1.5px solid rgba(247, 213, 119, 0.42);
      border-radius: 22px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      box-shadow: 0 16px 38px rgba(0, 0, 0, 0.35);
    }
    .lineup-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
      gap: 18px;
    }
  </style>
</head>
<body>
  <div class="scroll-progress" id="scrollProgress"></div>

  <div class="starlight-gate" id="ceremonialGate">
    <div style="max-width:400px;width:100%;padding:30px 24px;border-radius:26px;border:1.5px solid #f7d577;background:rgba(7,25,21,0.92);box-shadow:0 24px 64px rgba(0,0,0,0.6);">
      <img src="assets/indian/disco-ball.png" style="width:74px;height:74px;object-fit:contain;margin:0 auto 12px;display:block;animation:floatSlow 3.5s ease-in-out infinite;" alt="" />
      <div class="font-devanagari" style="color:#f7d577;font-size:18px;font-weight:700;"><?= h($auspicious) ?></div>
      <h2 style="font-family:'Cinzel',serif;font-size:clamp(26px,6.5vw,34px);margin:10px 0 8px;color:#fff7dc;"><?= h($card['couple_title']) ?></h2>
      <p style="font-size:14px;color:#bfe3d4;margin:0 0 22px;"><?= h($card['wedding_date']) ?> &bull; <?= h($card['primary_venue']) ?></p>
      <button type="button" onclick="unlockCelebration()" style="border:none;border-radius:999px;padding:14px 30px;background:linear-gradient(135deg,#f7d577,#d4a13e);color:#061e17;font-weight:700;font-size:14.5px;cursor:pointer;">
        Enter the Sangeet Gala ♪
      </button>
    </div>
  </div>

  <section class="sangeet-hero">
    <div class="starry-bg" data-parallax="0.16"></div>
    <div class="hanging-deco">
      <img src="assets/indian/hanging-lantern.png" alt="" />
      <img src="assets/indian/disco-ball.png" style="animation-name:bellSwingB;width:clamp(54px,12vw,92px);" alt="" />
      <img src="assets/indian/hanging-lantern.png" alt="" />
    </div>

    <div class="container">
      <div class="font-devanagari" data-reveal="pop" style="font-size:20px;font-weight:700;color:#f7d577;"><?= h($auspicious) ?></div>
      <div data-reveal="rise" data-delay="70" style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3.2px;text-transform:uppercase;color:#6ee7b7;margin-top:6px;">
        <?= h($p['openingSubtitle'] ?? 'Lights, Rhythm & Celebration') ?>
      </div>

      <h1 data-reveal="rise" data-delay="140" style="font-family:'Playfair Display',serif;font-size:clamp(38px,8.5vw,68px);color:#fff8e6;margin:14px 0 6px;line-height:1.04;">
        <?= h($card['groom_name']) ?> <span style="font-family:'Great Vibes',cursive;color:#f7d577;">&amp;</span> <?= h($card['bride_name']) ?>
      </h1>

      <p class="font-devanagari shloka-multilang" data-reveal="rise" data-delay="210" style="max-width:540px;margin:10px auto 22px;color:#d9f3e7;font-size:15px;">
        <?= h($shloka) ?>
      </p>

      <div data-reveal="pop" data-delay="260" style="max-width:300px;margin:0 auto 22px;padding:14px;border-radius:24px;border:1.5px solid rgba(247,213,119,0.5);background:rgba(12,48,37,0.75);">
        <div class="portrait-figure">
          <img src="<?= h($coupleImg) ?>" alt="<?= h($card['couple_title']) ?>" />
        </div>
      </div>

      <div style="font-size:15.5px;font-weight:700;color:#f7d577;"><?= h($card['wedding_date']) ?> &bull; <?= h($p['weddingTime'] ?? '') ?></div>
      <div style="font-size:13.5px;color:#bce4d5;margin-top:4px;"><?= h($card['primary_venue']) ?></div>

      <div class="countdown-grid" id="weddingCountdown" data-date="<?= h($card['wedding_date']) ?>">
        <div class="cd-cell" style="background:rgba(16,56,44,0.8);border:1px solid rgba(247,213,119,0.4);"><div class="cd-num" data-cd="d" style="color:#f7d577;">--</div><div class="cd-lbl">Days</div></div>
        <div class="cd-cell" style="background:rgba(16,56,44,0.8);border:1px solid rgba(247,213,119,0.4);"><div class="cd-num" data-cd="h" style="color:#f7d577;">--</div><div class="cd-lbl">Hours</div></div>
        <div class="cd-cell" style="background:rgba(16,56,44,0.8);border:1px solid rgba(247,213,119,0.4);"><div class="cd-num" data-cd="m" style="color:#f7d577;">--</div><div class="cd-lbl">Mins</div></div>
        <div class="cd-cell" style="background:rgba(16,56,44,0.8);border:1px solid rgba(247,213,119,0.4);"><div class="cd-num" data-cd="s" style="color:#f7d577;">--</div><div class="cd-lbl">Secs</div></div>
      </div>

      <div class="action-pills">
        <button type="button" class="action-pill" onclick="downloadWeddingIcs()" style="color:#f7d577;border-color:rgba(247,213,119,0.5);">Save Date (.ics)</button>
        <a class="action-pill" href="<?= h($mapsUrl) ?>" target="_blank" rel="noopener" style="color:#f7d577;border-color:rgba(247,213,119,0.5);">Venue Map</a>
      </div>
    </div>
  </section>

  <?php if ($functions): ?>
  <section class="section" style="background:#09211b;">
    <div class="container">
      <div style="text-align:center;margin-bottom:28px;" data-reveal="rise">
        <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3px;color:#6ee7b7;text-transform:uppercase;">The Festival Lineup</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,40px);color:#fff7dc;margin:6px 0 0;">Schedule &amp; Dress Codes</h2>
      </div>
      <div class="lineup-grid">
        <?php foreach ($functions as $i => $fn): ?>
          <article class="lineup-card" data-reveal="rise" data-delay="<?= $i * 90 ?>">
            <div style="font-family:'Cinzel',serif;font-size:11.5px;color:#f7d577;letter-spacing:1.4px;">
              <?= h($fn['date'] ?? '') ?> &bull; <?= h($fn['time'] ?? '') ?>
            </div>
            <h3 style="font-family:'Playfair Display',serif;font-size:22px;color:#fff;margin:2px 0;"><?= h($fn['name'] ?? '') ?></h3>
            <div style="font-size:14px;color:#bfe3d4;"><?= h($fn['venue'] ?? $card['primary_venue']) ?></div>
            <?php if (!empty($fn['dressCode'])): ?>
              <div style="margin-top:8px;font-size:12px;font-weight:700;color:#06231a;background:#f7d577;padding:5px 12px;border-radius:999px;align-self:flex-start;">
                <?= h($fn['dressCode']) ?>
              </div>
            <?php endif; ?>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <section class="section" style="background:#051410;text-align:center;">
    <div class="container" data-reveal="rise">
      <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(20px,4vw,25px);color:#f7d577;max-width:620px;margin:0 auto 14px;">
        “<?= h($p['closingQuote'] ?? 'Bring your dancing shoes!') ?>”
      </p>
      <?php if ($rsvpNames): ?>
        <div style="font-size:13.5px;color:#bfe3d4;margin-bottom:22px;"><?= h(implode(' • ', $rsvpNames)) ?></div>
      <?php endif; ?>
      <button type="button" class="js-open-rsvp" style="border:none;border-radius:999px;padding:14px 32px;background:linear-gradient(135deg,#f7d577,#d4a13e);color:#06231a;font-weight:700;font-size:15px;cursor:pointer;">
        Count Me In! (RSVP)
      </button>
    </div>
  </section>

  <?php render_shadi_shared_modals_and_scripts($card, $p, $functions, $musicSrc, ['#34d399', '#f7d577', '#6ee7b7'], 'rgba(6, 28, 22, 0.94)', 'linear-gradient(135deg, #f7d577, #d4a13e)', '#06231a'); ?>
</body>
</html>
