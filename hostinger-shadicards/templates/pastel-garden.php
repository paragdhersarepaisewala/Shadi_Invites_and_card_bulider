<?php
// Web Shadi Card Template: Whispering Blush Botanical Envelope (3D Wax-Seal Unfold + Editorial Masonry)
$coupleImg = shadi_safe_asset((string)($p['couplePhoto'] ?? ''), 'assets/samples/couple-sample.png');
$mapsUrl = shadi_maps_url($p, $card);
$auspicious = (string)($p['auspiciousHeader'] ?? '॥ प्रेमः सनातनः ॥');
$shloka = (string)($p['invocationShloka'] ?? 'Two hearts blooming together in eternal warmth and grace.');
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= h($card['couple_title']) ?> • Botanical Wedding Card</title>
  <?php require_once __DIR__ . '/../includes/card-engine.php'; ?>
  <style>
    body { background: #fdf5f3; color: #3f222a; }
    .scroll-progress { background: linear-gradient(90deg, #db9898, #8c2f47); }
    .section { position: relative; padding: clamp(50px, 7vw, 88px) 18px; overflow: clip; }
    .container { max-width: 980px; margin: 0 auto; position: relative; z-index: 4; }

    /* Envelope Flap + Wax Seal Gate */
    .envelope-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      background: radial-gradient(circle at center, #fff5f2, #f5dfd9);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      perspective: 1400px;
      transition: opacity 0.75s ease 0.45s, transform 0.9s var(--ease-out-cubic) 0.4s;
    }
    .envelope-gate.opened { opacity: 0; transform: scale(1.06); pointer-events: none; }
    .env-box {
      position: relative;
      width: min(92vw, 410px);
      background: #fffdfb;
      border: 2px solid #e3bebe;
      border-radius: 24px;
      padding: 36px 24px 30px;
      text-align: center;
      box-shadow: 0 28px 65px rgba(105, 36, 52, 0.16);
      transform-style: preserve-3d;
    }
    .env-flap {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 112px;
      background: linear-gradient(180deg, #f3d2d2, #fae7e4);
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      border-top-left-radius: 22px;
      border-top-right-radius: 22px;
      transform-origin: top center;
      transition: transform 0.7s var(--ease-door);
      z-index: 2;
    }
    .envelope-gate.opened .env-flap { transform: rotateX(165deg); }
    .wax-seal-btn {
      position: relative;
      z-index: 3;
      width: 78px;
      height: 78px;
      margin: 22px auto 12px;
      border-radius: 50%;
      border: 2px solid #f7d996;
      background: radial-gradient(circle at 35% 30%, #b53f59, #771a30);
      color: #fff6e6;
      font-family: 'Cinzel', serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 1px;
      cursor: pointer;
      box-shadow: 0 10px 26px rgba(119, 26, 48, 0.35);
      transition: transform 0.3s var(--ease-spring);
    }
    .wax-seal-btn:hover { transform: scale(1.08); }

    /* Asymmetrical Split Garden Hero */
    .garden-hero {
      min-height: 100svh;
      position: relative;
      padding: 0 18px 108px;
      background: linear-gradient(180deg, #fffaf8 0%, #fdf3f0 65%, #fae8e3 100%);
      overflow: clip;
    }
    .garden-bg {
      position: absolute;
      inset: 0;
      background: url('assets/indian/bg-pastel-rose-garden.png') center/cover no-repeat;
      opacity: 0.32;
      z-index: 1;
    }
    .hero-split {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
      gap: clamp(24px, 5vw, 48px);
      align-items: center;
      max-width: 980px;
      margin: 22px auto 0;
      position: relative;
      z-index: 4;
    }
    .oval-wreath {
      max-width: 310px;
      margin: 0 auto;
      padding: 16px;
      border-radius: 170px;
      background: rgba(255, 255, 255, 0.9);
      border: 2px solid #dfbbbb;
      box-shadow: 0 22px 50px rgba(124, 29, 53, 0.12);
    }
    .boutique-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
      gap: 18px;
    }
    .boutique-card {
      background: #ffffff;
      border: 1.5px solid #ebcecc;
      border-radius: 22px;
      padding: 24px 20px;
      box-shadow: 0 12px 30px rgba(124, 29, 53, 0.06);
      transform: translateY(calc(var(--p, 0) * -8px));
    }
  </style>
</head>
<body>
  <div class="scroll-progress" id="scrollProgress"></div>

  <!-- Wax-Sealed Envelope Opener -->
  <div class="envelope-gate" id="ceremonialGate">
    <div class="env-box">
      <div class="env-flap"></div>
      <div style="padding-top:46px;">
        <button type="button" class="wax-seal-btn" onclick="unlockCelebration()">OPEN</button>
        <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:3px;color:#8c2f47;text-transform:uppercase;margin-top:8px;">Tap Wax Seal to Unfold</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,6vw,34px);color:#5c1428;margin:10px 0 6px;"><?= h($card['couple_title']) ?></h2>
        <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17px;color:#7a4d57;margin:0;"><?= h($card['wedding_date']) ?></p>
      </div>
    </div>
  </div>

  <section class="garden-hero">
    <div class="garden-bg" data-parallax="0.14"></div>
    <div class="toran-header" style="position:relative;z-index:4;">
      <img src="assets/indian/floral-toran-u.png" class="toran-img" alt="Botanical Floral Garland" />
    </div>

    <div class="hero-split">
      <div data-reveal="left" style="text-align:center;">
        <div class="font-devanagari" style="font-size:18px;font-weight:700;color:#8c2f47;margin-bottom:6px;"><?= h($auspicious) ?></div>
        <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#9b5b67;"><?= h($p['openingSubtitle'] ?? 'A Sunlit Garden Wedding') ?></div>
        <h1 style="font-family:'Playfair Display',serif;font-size:clamp(40px,8vw,64px);color:#6d1831;line-height:1.03;margin:12px 0;">
          <?= h($card['groom_name']) ?><br/>
          <span style="font-family:'Great Vibes',cursive;font-size:clamp(34px,6vw,48px);color:#b97458;">&amp;</span><br/>
          <?= h($card['bride_name']) ?>
        </h1>
        <p class="font-devanagari shloka-multilang" style="font-size:14.5px;color:#6b414c;max-width:440px;margin:12px auto;">
          <?= h($shloka) ?>
        </p>
        <div style="font-weight:700;color:#5c1428;font-size:15.5px;margin-top:12px;">
          <?= h(($p['weddingDay'] ?? '') . ($p['weddingDay'] ? ', ' : '') . $card['wedding_date']) ?> &bull; <?= h($p['weddingTime'] ?? '') ?>
        </div>
        <div style="font-size:13.5px;color:#7d4f5a;margin-top:4px;"><?= h($card['primary_venue']) ?></div>

        <div class="countdown-grid" id="weddingCountdown" data-date="<?= h($card['wedding_date']) ?>">
          <div class="cd-cell" style="background:#fff;border:1px solid #ebcecc;"><div class="cd-num" data-cd="d" style="color:#8c2f47;">--</div><div class="cd-lbl">Days</div></div>
          <div class="cd-cell" style="background:#fff;border:1px solid #ebcecc;"><div class="cd-num" data-cd="h" style="color:#8c2f47;">--</div><div class="cd-lbl">Hours</div></div>
          <div class="cd-cell" style="background:#fff;border:1px solid #ebcecc;"><div class="cd-num" data-cd="m" style="color:#8c2f47;">--</div><div class="cd-lbl">Mins</div></div>
          <div class="cd-cell" style="background:#fff;border:1px solid #ebcecc;"><div class="cd-num" data-cd="s" style="color:#8c2f47;">--</div><div class="cd-lbl">Secs</div></div>
        </div>

        <div class="action-pills">
          <button type="button" class="action-pill" onclick="downloadWeddingIcs()" style="color:#7c1d35;background:#fff;">Add to Calendar</button>
          <a class="action-pill" href="<?= h($mapsUrl) ?>" target="_blank" rel="noopener" style="color:#7c1d35;background:#fff;">Venue Map</a>
        </div>
      </div>

      <div data-reveal="right" data-scrub style="transform:translateY(calc(var(--p, 0) * -10px));">
        <div class="oval-wreath">
          <div class="portrait-figure">
            <img src="<?= h($coupleImg) ?>" alt="<?= h($card['couple_title']) ?>" />
          </div>
          <div style="text-align:center;padding:12px 6px 6px;">
            <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:18px;color:#6d1831;">
              <?= h($p['groomParents'] ?? $card['groom_name']) ?>
            </div>
            <?php if (!empty($p['brideParents'])): ?>
              <div style="font-size:12.5px;color:#7d4f5a;margin-top:4px;"><?= h($p['brideParents']) ?></div>
            <?php endif; ?>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Boutique Function Cards Grid -->
  <?php if ($functions): ?>
  <section class="section" style="background:#fffdfb;">
    <div class="container">
      <div style="text-align:center;margin-bottom:28px;" data-reveal="rise">
        <img src="assets/indian/wedding-rings-crest.png" style="width:52px;height:52px;object-fit:contain;margin:0 auto 8px;display:block;" alt="" />
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,40px);color:#6d1831;margin:0;">Garden Festivities</h2>
      </div>
      <div class="boutique-grid">
        <?php foreach ($functions as $i => $fn): ?>
          <article class="boutique-card" data-reveal="unfold" data-delay="<?= $i * 80 ?>" data-scrub>
            <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:1.6px;color:#a0485e;font-weight:700;text-transform:uppercase;">
              <?= h($fn['date'] ?? '') ?> &bull; <?= h($fn['time'] ?? '') ?>
            </div>
            <h3 style="font-family:'Playfair Display',serif;font-size:22px;color:#6d1831;margin:8px 0 6px;"><?= h($fn['name'] ?? '') ?></h3>
            <p style="font-size:14px;color:#6b414c;margin:0;"><?= h($fn['venue'] ?? $card['primary_venue']) ?></p>
            <?php if (!empty($fn['dressCode'])): ?>
              <div style="margin-top:12px;font-size:11.5px;font-weight:700;color:#8c2f47;background:#fdf0ed;padding:5px 10px;border-radius:999px;display:inline-block;">
                <?= h($fn['dressCode']) ?>
              </div>
            <?php endif; ?>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <section class="section" style="background:linear-gradient(135deg,#7c1d35,#501021);color:#fff5f2;text-align:center;">
    <div class="container" data-reveal="rise">
      <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(20px,4vw,25px);max-width:620px;margin:0 auto 14px;">
        “<?= h($p['closingQuote'] ?? 'Celebrating love in full bloom.') ?>”
      </p>
      <?php if ($rsvpNames): ?>
        <div style="font-size:13.5px;color:#f5d5dc;margin-bottom:22px;"><?= h(implode(' • ', $rsvpNames)) ?></div>
      <?php endif; ?>
      <button type="button" class="js-open-rsvp" style="border:2px solid #f7d996;background:#fff5f2;color:#6d1831;border-radius:999px;padding:13px 30px;font-weight:700;font-size:14.5px;cursor:pointer;">
        Confirm Attendance
      </button>
    </div>
  </section>

  <?php render_shadi_shared_modals_and_scripts($card, $p, $functions, $musicSrc, ['#f472b6', '#fda4af', '#d4a644'], 'rgba(72, 16, 32, 0.94)', 'linear-gradient(135deg, #f3ce74, #e5b357)', '#3d0c18'); ?>
</body>
</html>
