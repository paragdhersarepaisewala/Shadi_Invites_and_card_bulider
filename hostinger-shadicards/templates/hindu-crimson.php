<?php
// Web Shadi Card Template: Rajwada Crimson Velvet Silk & Theatre Stage Curtains
$coupleImg = shadi_safe_asset((string)($p['couplePhoto'] ?? ''), 'assets/samples/couple-sample.png');
$mapsUrl = shadi_maps_url($p, $card);
$auspicious = (string)($p['auspiciousHeader'] ?? '॥ शुभ परिणयोत्सव ॥');
$shloka = (string)($p['invocationShloka'] ?? "मंगलम भगवान विष्णुः मंगलम गरुड़ध्वजः ।\nमंगलम पुण्डरीकाक्षः मंगलाय तनो हरिः ॥");
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= h($card['couple_title']) ?> • Crimson Velvet Wedding Card</title>
  <?php require_once __DIR__ . '/../includes/card-engine.php'; ?>
  <style>
    body { background: #1e0409; color: #fcefd2; }
    .scroll-progress { background: linear-gradient(90deg, #f3ce74, #b91c1c, #f3ce74); }
    .section { position: relative; padding: clamp(54px, 8vw, 90px) 18px; overflow: clip; }
    .container { max-width: 920px; margin: 0 auto; position: relative; z-index: 4; }

    /* Velvet Theatre Curtain Split Gate */
    .velvet-curtain-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      overflow: hidden;
    }
    .velvet-curtain-gate.opened { pointer-events: none; }
    .drape-half {
      flex: 1;
      height: 100%;
      background: repeating-linear-gradient(90deg, #4b0711 0px, #6e0d1b 22px, #37040a 44px);
      border-bottom: 4px solid #e6be60;
      transition: transform 1.2s var(--ease-door), opacity 0.8s ease 0.4s;
    }
    .velvet-curtain-gate.opened .drape-half.left { transform: translateX(-100%); opacity: 0; }
    .velvet-curtain-gate.opened .drape-half.right { transform: translateX(100%); opacity: 0; }
    .drape-center {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      text-align: center;
      transition: opacity 0.45s ease, transform 0.6s ease;
    }
    .velvet-curtain-gate.opened .drape-center { opacity: 0; transform: scale(1.06); pointer-events: none; }

    /* Hero Stage */
    .crimson-hero {
      min-height: 100svh;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 46px 18px 84px;
      background: radial-gradient(circle at top center, #5e0b16 0%, #2b050b 58%, #180307 100%);
      overflow: clip;
    }
    .damask-bg {
      position: absolute;
      inset: 0;
      background: url('assets/indian/bg-crimson-damask.png') center/cover no-repeat;
      opacity: 0.25;
      z-index: 1;
    }
    .scroll-banner {
      display: inline-block;
      padding: 12px 26px;
      border-radius: 999px;
      border: 1.5px solid rgba(243, 206, 116, 0.55);
      background: linear-gradient(90deg, rgba(102,12,24,0.92), rgba(71,7,16,0.95));
      color: #f6d784;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
      max-width: 100%;
    }
    .medallion-wrap {
      width: clamp(210px, 52vw, 290px);
      height: clamp(210px, 52vw, 290px);
      margin: 26px auto;
      border-radius: 50%;
      padding: 12px;
      background: radial-gradient(circle, rgba(243, 206, 116, 0.2), rgba(114, 16, 30, 0.65));
      border: 2px solid #e6be60;
      box-shadow: 0 0 60px rgba(230, 190, 96, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .medallion-wrap img { width: 100%; height: 100%; object-fit: contain; }

    /* Interactive Ceremony Tab Switcher */
    .fn-tabs {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin-bottom: 22px;
    }
    .fn-tab-btn {
      padding: 10px 16px;
      border-radius: 999px;
      border: 1px solid rgba(243, 206, 116, 0.42);
      background: rgba(255, 255, 255, 0.05);
      color: #f9e6b4;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.25s var(--ease-out-cubic);
    }
    .fn-tab-btn.active {
      background: linear-gradient(135deg, #d4a13e, #f6d784);
      color: #2f060b;
      border-color: #f6d784;
    }
    .fn-stage-card {
      background: linear-gradient(145deg, rgba(84, 11, 21, 0.94), rgba(43, 5, 11, 0.96));
      border: 1.5px solid rgba(230, 190, 96, 0.52);
      border-radius: 24px;
      padding: clamp(24px, 5vw, 38px);
      max-width: 640px;
      margin: 0 auto;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    }
    .fn-panel { display: none; animation: panelIn 0.4s var(--ease-out-cubic); }
    .fn-panel.active { display: block; }
    @keyframes panelIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  </style>
</head>
<body>
  <div class="scroll-progress" id="scrollProgress"></div>

  <!-- Velvet Curtain Stage Gate -->
  <div class="velvet-curtain-gate" id="ceremonialGate">
    <div class="drape-half left"></div>
    <div class="drape-half right"></div>
    <div class="drape-center">
      <div style="background:rgba(36,4,9,0.92);border:2px solid #e6be60;border-radius:24px;padding:28px 24px;max-width:390px;width:100%;box-shadow:0 24px 70px rgba(0,0,0,0.75);">
        <img src="assets/indian/kalash-crest.png" style="width:74px;height:74px;object-fit:contain;margin:0 auto 10px;display:block;" alt="" />
        <div class="font-devanagari" style="color:#f6d784;font-size:18px;font-weight:700;"><?= h($auspicious) ?></div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(30px,7vw,38px);margin:8px 0 6px;color:#fff6dc;"><?= h($card['couple_title']) ?></h2>
        <p style="font-size:14px;color:#ead7b0;margin:0 0 22px;"><?= h($card['wedding_date']) ?> &bull; <?= h($card['primary_venue']) ?></p>
        <button type="button" onclick="unlockCelebration()" style="border:none;border-radius:999px;padding:14px 30px;background:linear-gradient(135deg,#d4a13e,#f6d784);color:#2d050a;font-weight:700;font-size:14.5px;cursor:pointer;">
          Part the Velvet Curtains ♪
        </button>
      </div>
    </div>
  </div>

  <section class="crimson-hero">
    <div class="damask-bg" data-parallax="0.14"></div>
    <div class="container">
      <div class="scroll-banner font-devanagari" data-reveal="pop">
        <?= h($auspicious) ?>
      </div>
      <div data-reveal="rise" data-delay="90" style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3.2px;text-transform:uppercase;color:#dfb85c;margin-top:14px;">
        <?= h($p['openingSubtitle'] ?? 'Royal Wedding Celebration') ?>
      </div>

      <h1 data-reveal="rise" data-delay="150" style="font-family:'Playfair Display',serif;font-size:clamp(38px,8.5vw,70px);margin:14px 0 0;color:#fff7e2;line-height:1.05;">
        <?= h($card['groom_name']) ?> <span style="font-family:'Great Vibes',cursive;color:#f3ce74;font-weight:400;">&amp;</span> <?= h($card['bride_name']) ?>
      </h1>

      <div class="medallion-wrap" data-reveal="pop" data-delay="220" data-scrub style="transform:scale(calc(1 - abs(var(--p, 0)) * 0.05));">
        <img src="<?= h($coupleImg) ?>" alt="<?= h($card['couple_title']) ?>" />
      </div>

      <p class="font-devanagari shloka-multilang" data-reveal="rise" data-delay="270" style="max-width:580px;margin:0 auto 18px;font-size:15.5px;color:#f6d784;">
        <?= h($shloka) ?>
      </p>

      <div data-reveal="rise" data-delay="320" style="font-size:15.5px;font-weight:700;color:#fff4d9;">
        <?= h(($p['weddingDay'] ?? '') . ($p['weddingDay'] ? ', ' : '') . $card['wedding_date']) ?> &bull; <?= h($p['weddingTime'] ?? '') ?>
      </div>
      <div style="font-size:13.5px;color:#dfc899;margin-top:4px;"><?= h($card['primary_venue']) ?></div>

      <div class="countdown-grid" id="weddingCountdown" data-date="<?= h($card['wedding_date']) ?>" data-reveal="pop" data-delay="380">
        <div class="cd-cell" style="background:rgba(255,255,255,0.06);border:1px solid rgba(243,206,116,0.35);"><div class="cd-num" data-cd="d" style="color:#f6d784;">--</div><div class="cd-lbl">Days</div></div>
        <div class="cd-cell" style="background:rgba(255,255,255,0.06);border:1px solid rgba(243,206,116,0.35);"><div class="cd-num" data-cd="h" style="color:#f6d784;">--</div><div class="cd-lbl">Hours</div></div>
        <div class="cd-cell" style="background:rgba(255,255,255,0.06);border:1px solid rgba(243,206,116,0.35);"><div class="cd-num" data-cd="m" style="color:#f6d784;">--</div><div class="cd-lbl">Mins</div></div>
        <div class="cd-cell" style="background:rgba(255,255,255,0.06);border:1px solid rgba(243,206,116,0.35);"><div class="cd-num" data-cd="s" style="color:#f6d784;">--</div><div class="cd-lbl">Secs</div></div>
      </div>

      <div class="action-pills" data-reveal="rise" data-delay="440">
        <button type="button" class="action-pill" onclick="downloadWeddingIcs()" style="color:#f6d784;border-color:rgba(246,215,132,0.5);">Save Date (.ics)</button>
        <a class="action-pill" href="<?= h($mapsUrl) ?>" target="_blank" rel="noopener" style="color:#f6d784;border-color:rgba(246,215,132,0.5);">Open Map</a>
      </div>
    </div>
  </section>

  <!-- Interactive Celebration Tabbed Carousel -->
  <?php if ($functions): ?>
  <section class="section" style="background:#26040a;">
    <div class="container">
      <div style="text-align:center;margin-bottom:24px;" data-reveal="rise">
        <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3px;color:#dfb85c;text-transform:uppercase;">Select Celebration</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,40px);margin:6px 0 0;color:#fff6dc;">Royal Utsav Program</h2>
      </div>

      <div class="fn-tabs" role="tablist">
        <?php foreach ($functions as $idx => $fn): ?>
          <button type="button" class="fn-tab-btn <?= $idx === 0 ? 'active' : '' ?>" data-tab-idx="<?= $idx ?>" role="tab">
            <?= h($fn['name'] ?? '') ?>
          </button>
        <?php endforeach; ?>
      </div>

      <div class="fn-stage-card" data-reveal="pop">
        <?php foreach ($functions as $idx => $fn): ?>
          <div class="fn-panel <?= $idx === 0 ? 'active' : '' ?>" data-panel-idx="<?= $idx ?>">
            <img src="assets/indian/diya-lamp.png" style="width:48px;height:48px;object-fit:contain;margin:0 auto 10px;display:block;" alt="" />
            <div style="font-family:'Cinzel',serif;font-size:12px;letter-spacing:2px;color:#f3ce74;text-transform:uppercase;">
              <?= h($fn['date'] ?? '') ?> &bull; <?= h($fn['time'] ?? '') ?>
            </div>
            <h3 style="font-family:'Playfair Display',serif;font-size:clamp(24px,5vw,32px);color:#fff8e6;margin:8px 0 10px;"><?= h($fn['name'] ?? '') ?></h3>
            <p style="font-size:15px;color:#eddcb8;margin:0 0 14px;"><?= h($fn['venue'] ?? $card['primary_venue']) ?></p>
            <?php if (!empty($fn['dressCode'])): ?>
              <div style="display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(243,206,116,0.14);border:1px solid rgba(243,206,116,0.4);color:#f7d787;font-size:12.5px;font-weight:600;">
                Dress Code: <?= h($fn['dressCode']) ?>
              </div>
            <?php endif; ?>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <!-- Closing Family Ribbon -->
  <section class="section" style="background:linear-gradient(180deg, #26040a, #170206);text-align:center;">
    <div class="container" data-reveal="rise">
      <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(20px,4vw,26px);color:#f6d784;max-width:640px;margin:0 auto 16px;">
        “<?= h($p['closingQuote'] ?? 'Join us to celebrate eternal togetherness.') ?>”
      </p>
      <?php if ($rsvpNames): ?>
        <div style="font-size:13.5px;color:#dfcca6;margin-bottom:22px;"><?= h(implode(' • ', $rsvpNames)) ?></div>
      <?php endif; ?>
      <button type="button" class="js-open-rsvp" style="border:none;border-radius:999px;padding:14px 32px;background:linear-gradient(135deg,#d4a13e,#f6d784);color:#2c0409;font-weight:700;font-size:15px;cursor:pointer;">
        RSVP Online Now
      </button>
    </div>
  </section>

  <script>
    document.querySelectorAll('.fn-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-tab-idx');
        document.querySelectorAll('.fn-tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.fn-panel').forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel-idx') === idx));
      });
    });
  </script>

  <?php render_shadi_shared_modals_and_scripts($card, $p, $functions, $musicSrc, ['#f6d784', '#e11d48', '#fbbf24'], 'rgba(34, 4, 9, 0.94)', 'linear-gradient(135deg, #d4a13e, #f6d784)', '#2d050a'); ?>
</body>
</html>
