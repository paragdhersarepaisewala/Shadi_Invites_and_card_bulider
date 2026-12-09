<?php
// Web Shadi Card Template: Mughal Nikah Mashrabiya Sanctuary & Moonlit Ivory Courtyard
$isIvory = ($tpl === 'muslim-ivory');
$bgMain = $isIvory ? '#f7f3ea' : '#08251d';
$textMain = $isIvory ? '#133227' : '#f7f2e4';
$accentGold = $isIvory ? '#b88628' : '#f3cf74';
$cardBg = $isIvory ? '#fffdf8' : '#0d362b';
$cardBorder = $isIvory ? '#dfca97' : 'rgba(243, 207, 116, 0.45)';
$heroBgImg = $isIvory ? 'assets/indian/bg-nikah-ivory.png' : 'assets/indian/bg-nikah-emerald.png';
$coupleImg = shadi_safe_asset((string)($p['couplePhoto'] ?? ''), 'assets/samples/nikah-couple-sample.png');
$mapsUrl = shadi_maps_url($p, $card);

$bismillah = (string)($p['auspiciousHeader'] ?? 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ');
$duaLine = (string)($p['invocationShloka'] ?? 'نکاحِ مسنون و دعوتِ ولیمہ — محبت اور برکت کا خوبصورت آغاز');
$bismillahRtl = shadi_detect_rtl($bismillah);
$duaRtl = shadi_detect_rtl($duaLine);
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= h($card['couple_title']) ?> • Nikah &amp; Walima Invitation</title>
  <?php require_once __DIR__ . '/../includes/card-engine.php'; ?>
  <style>
    body { background: <?= $bgMain ?>; color: <?= $textMain ?>; }
    .scroll-progress { background: linear-gradient(90deg, <?= $accentGold ?>, #10b981, <?= $accentGold ?>); }
    .section { position: relative; padding: clamp(54px, 8vw, 90px) 18px; overflow: clip; }
    .container { max-width: 940px; margin: 0 auto; position: relative; z-index: 4; }

    /* Mughal Lattice Mashrabiya 3D Split Doors */
    .mashrabiya-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      perspective: 1600px;
    }
    .mashrabiya-gate.opened { pointer-events: none; }
    .lattice-wing {
      flex: 1;
      height: 100%;
      background-color: #07231c;
      background-image:
        radial-gradient(circle at 24px 24px, rgba(243, 207, 116, 0.16) 2px, transparent 2px),
        linear-gradient(45deg, rgba(243, 207, 116, 0.08) 25%, transparent 25%, transparent 75%, rgba(243, 207, 116, 0.08) 75%);
      background-size: 48px 48px;
      border-bottom: 4px solid #f3cf74;
      transition: transform 1.2s var(--ease-door), opacity 0.8s ease 0.35s;
    }
    .lattice-wing.left { transform-origin: left center; border-right: 2px solid rgba(243, 207, 116, 0.5); }
    .lattice-wing.right { transform-origin: right center; border-left: 2px solid rgba(243, 207, 116, 0.5); }
    .mashrabiya-gate.opened .lattice-wing.left { transform: rotateY(-104deg); opacity: 0; }
    .mashrabiya-gate.opened .lattice-wing.right { transform: rotateY(104deg); opacity: 0; }
    .lattice-center {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      text-align: center;
      transition: opacity 0.45s ease, transform 0.6s ease;
    }
    .mashrabiya-gate.opened .lattice-center { opacity: 0; transform: scale(1.08); pointer-events: none; }

    /* Sanctuary Hero */
    .nikah-hero {
      min-height: 100svh;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      padding: 0 18px 108px;
      overflow: clip;
    }
    .nikah-bg {
      position: absolute;
      inset: 0;
      background: url('<?= h($heroBgImg) ?>') center/cover no-repeat;
      opacity: <?= $isIvory ? '0.45' : '0.32' ?>;
      z-index: 1;
    }
    .nikah-veil {
      position: absolute;
      inset: 0;
      background: <?= $isIvory
        ? 'linear-gradient(180deg, rgba(247,243,234,0.85) 0%, rgba(247,243,234,0.58) 55%, #f7f3ea 100%)'
        : 'linear-gradient(180deg, rgba(8,37,29,0.75) 0%, rgba(8,37,29,0.55) 55%, #08251d 100%)' ?>;
      z-index: 2;
    }
    .bismillah-box {
      display: inline-block;
      padding: 12px 24px;
      border-radius: 999px;
      border: 1.5px solid <?= $cardBorder ?>;
      background: <?= $isIvory ? 'rgba(255,253,248,0.92)' : 'rgba(13,54,43,0.88)' ?>;
      color: <?= $accentGold ?>;
      font-size: clamp(20px, 5vw, 28px);
      margin-bottom: 12px;
    }

    /* Mughal Mihrab Frame */
    .mihrab-card {
      background: <?= $cardBg ?>;
      border: 2px solid <?= $cardBorder ?>;
      border-radius: 170px 170px 24px 24px;
      padding: 24px 20px;
      max-width: 330px;
      margin: 0 auto;
      box-shadow: 0 22px 54px rgba(0, 0, 0, <?= $isIvory ? '0.1' : '0.45' ?>);
      text-align: center;
    }
    .mughal-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
      gap: 26px;
      align-items: center;
    }
    .event-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
      gap: 18px;
    }
    .event-tile {
      background: <?= $cardBg ?>;
      border: 1.5px solid <?= $cardBorder ?>;
      border-radius: 22px;
      padding: 24px 20px;
      box-shadow: 0 14px 34px rgba(0, 0, 0, <?= $isIvory ? '0.07' : '0.32' ?>);
      transform: translateY(calc(var(--p, 0) * -6px));
    }
  </style>
</head>
<body>
  <div class="scroll-progress" id="scrollProgress"></div>

  <!-- Geometric Mughal Mashrabiya Lattice Doors -->
  <div class="mashrabiya-gate" id="ceremonialGate">
    <div class="lattice-wing left"></div>
    <div class="lattice-wing right"></div>
    <div class="lattice-center">
      <div style="background:rgba(7,35,28,0.95);border:2px solid #f3cf74;border-radius:160px 160px 24px 24px;padding:34px 24px 28px;max-width:380px;width:100%;color:#fcf6e8;box-shadow:0 26px 75px rgba(0,0,0,0.7);">
        <img src="assets/indian/nikah-crescent-crest.png" style="width:74px;height:74px;object-fit:contain;margin:0 auto 10px;display:block;animation:floatSlow 4s ease-in-out infinite;" alt="" />
        <div class="<?= $bismillahRtl ? 'font-arabic' : '' ?>" <?= $bismillahRtl ? 'dir="rtl" lang="ar"' : '' ?> style="font-size:21px;color:#f3cf74;margin-bottom:6px;"><?= h($bismillah) ?></div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(30px,7vw,38px);margin:8px 0 6px;color:#fff9eb;"><?= h($card['couple_title']) ?></h2>
        <p style="font-size:14px;color:#cbe5d8;margin:0 0 22px;"><?= h($card['wedding_date']) ?> &bull; <?= h($card['primary_venue']) ?></p>
        <button type="button" onclick="unlockCelebration()" style="border:none;border-radius:999px;padding:14px 30px;background:linear-gradient(135deg,#f3cf74,#cfa03b);color:#06231b;font-weight:700;font-size:14.5px;cursor:pointer;">
          Open Nikah Invitation ♪
        </button>
      </div>
    </div>
  </div>

  <!-- HERO Sanctuary -->
  <section class="nikah-hero">
    <div class="nikah-bg" data-parallax="0.16"></div>
    <div class="nikah-veil"></div>

    <div class="toran-header" style="position:relative;z-index:4;">
      <img src="assets/indian/nikah-jasmine-toran.png" class="toran-img" alt="Jasmine Floral Arch Garland" />
    </div>

    <div class="container" style="padding-top:10px;">
      <div class="bismillah-box <?= $bismillahRtl ? 'font-arabic' : '' ?>" <?= $bismillahRtl ? 'dir="rtl" lang="ar"' : '' ?> data-reveal="pop">
        <?= h($bismillah) ?>
      </div>

      <div data-reveal="rise" data-delay="70" style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3px;text-transform:uppercase;color:<?= $accentGold ?>;">
        <?= h($p['openingSubtitle'] ?? 'With the Blessings of Almighty Allah') ?>
      </div>

      <h1 data-reveal="rise" data-delay="140" style="font-family:'Playfair Display',serif;font-size:clamp(38px,8.5vw,70px);margin:12px 0 4px;line-height:1.05;color:<?= $isIvory ? '#0f382c' : '#fff8e7' ?>;">
        <?= h($card['groom_name']) ?>
        <span style="font-family:'Great Vibes',cursive;color:<?= $accentGold ?>;font-weight:400;">&amp;</span>
        <?= h($card['bride_name']) ?>
      </h1>

      <p class="<?= $duaRtl ? 'font-arabic' : '' ?> shloka-multilang" <?= $duaRtl ? 'dir="rtl" lang="ur"' : '' ?> data-reveal="rise" data-delay="210" style="font-size:clamp(16px,3.6vw,20px);color:<?= $accentGold ?>;max-width:580px;margin:10px auto 16px;">
        <?= h($duaLine) ?>
      </p>

      <div data-reveal="rise" data-delay="260" style="font-size:15.5px;font-weight:700;">
        <?= h(($p['weddingDay'] ?? '') . ($p['weddingDay'] ? ', ' : '') . $card['wedding_date']) ?> &bull; <?= h($p['weddingTime'] ?? '') ?>
      </div>
      <div style="font-size:13.5px;opacity:0.84;margin-top:4px;"><?= h($card['primary_venue']) ?></div>

      <div class="countdown-grid" id="weddingCountdown" data-date="<?= h($card['wedding_date']) ?>" data-reveal="pop" data-delay="330">
        <div class="cd-cell" style="background:<?= $cardBg ?>;border:1px solid <?= $cardBorder ?>;"><div class="cd-num" data-cd="d" style="color:<?= $accentGold ?>;">--</div><div class="cd-lbl">Days</div></div>
        <div class="cd-cell" style="background:<?= $cardBg ?>;border:1px solid <?= $cardBorder ?>;"><div class="cd-num" data-cd="h" style="color:<?= $accentGold ?>;">--</div><div class="cd-lbl">Hours</div></div>
        <div class="cd-cell" style="background:<?= $cardBg ?>;border:1px solid <?= $cardBorder ?>;"><div class="cd-num" data-cd="m" style="color:<?= $accentGold ?>;">--</div><div class="cd-lbl">Mins</div></div>
        <div class="cd-cell" style="background:<?= $cardBg ?>;border:1px solid <?= $cardBorder ?>;"><div class="cd-num" data-cd="s" style="color:<?= $accentGold ?>;">--</div><div class="cd-lbl">Secs</div></div>
      </div>

      <div class="action-pills" data-reveal="rise" data-delay="390">
        <button type="button" class="action-pill" onclick="downloadWeddingIcs()" style="color:<?= $accentGold ?>;background:<?= $cardBg ?>;">Save Date (.ics)</button>
        <a class="action-pill" href="<?= h($mapsUrl) ?>" target="_blank" rel="noopener" style="color:<?= $accentGold ?>;background:<?= $cardBg ?>;">Venue Map</a>
      </div>
    </div>
  </section>

  <!-- Mihrab Couple Frame & Families -->
  <section class="section" style="background:<?= $isIvory ? '#efe6d5' : '#061c16' ?>;">
    <div class="container">
      <div class="mughal-grid">
        <div data-reveal="left">
          <div class="mihrab-card" data-scrub style="transform:translateY(calc(var(--p, 0) * -8px));">
            <img src="assets/indian/nikah-crescent-crest.png" style="width:48px;height:48px;object-fit:contain;margin:0 auto 10px;display:block;" alt="" />
            <div class="portrait-figure">
              <img src="<?= h($coupleImg) ?>" alt="<?= h($card['couple_title']) ?>" />
            </div>
          </div>
        </div>

        <div data-reveal="right" style="background:<?= $cardBg ?>;border:1.5px solid <?= $cardBorder ?>;border-radius:22px;padding:clamp(22px,4vw,30px);text-align:center;">
          <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:2.8px;color:<?= $accentGold ?>;text-transform:uppercase;">Heartfelt Invitation</div>
          <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:19px;margin:10px 0 18px;line-height:1.55;">
            <?= h($p['hostLine'] ?? 'Cordially solicit your gracious presence and duas.') ?>
          </p>
          <h3 style="font-family:'Playfair Display',serif;font-size:28px;color:<?= $accentGold ?>;margin:0;"><?= h($card['groom_name']) ?></h3>
          <?php if (!empty($p['groomParents'])): ?><div style="font-size:13.5px;opacity:0.86;margin-top:3px;"><?= h($p['groomParents']) ?></div><?php endif; ?>
          <div style="margin:14px auto;width:64px;height:1px;background:<?= $accentGold ?>;opacity:0.5;"></div>
          <h3 style="font-family:'Playfair Display',serif;font-size:28px;color:<?= $accentGold ?>;margin:0;"><?= h($card['bride_name']) ?></h3>
          <?php if (!empty($p['brideParents'])): ?><div style="font-size:13.5px;opacity:0.86;margin-top:3px;"><?= h($p['brideParents']) ?></div><?php endif; ?>
        </div>
      </div>
    </div>
  </section>

  <!-- Nikah & Walima Ceremonies -->
  <?php if ($functions): ?>
  <section class="section" style="background:<?= $bgMain ?>;">
    <div class="container">
      <div style="text-align:center;margin-bottom:28px;" data-reveal="rise">
        <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3px;color:<?= $accentGold ?>;text-transform:uppercase;">Sacred Gatherings</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,40px);margin:6px 0 0;">Nikah &amp; Walima Program</h2>
      </div>
      <div class="event-grid">
        <?php foreach ($functions as $i => $fn): ?>
          <article class="event-tile" data-reveal="unfold" data-delay="<?= $i * 90 ?>" data-scrub>
            <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:1.5px;color:<?= $accentGold ?>;font-weight:700;">
              <?= h($fn['date'] ?? '') ?> &bull; <?= h($fn['time'] ?? '') ?>
            </div>
            <h3 style="font-family:'Playfair Display',serif;font-size:22px;margin:8px 0 6px;"><?= h($fn['name'] ?? '') ?></h3>
            <p style="font-size:14px;opacity:0.88;margin:0;"><?= h($fn['venue'] ?? $card['primary_venue']) ?></p>
            <?php if (!empty($fn['dressCode'])): ?>
              <div style="margin-top:12px;display:inline-block;padding:4px 11px;border-radius:999px;border:1px solid <?= $cardBorder ?>;font-size:11.5px;font-weight:600;">
                Attire: <?= h($fn['dressCode']) ?>
              </div>
            <?php endif; ?>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <!-- Closing Dua Footer -->
  <section class="section" style="background:linear-gradient(135deg,#093326,#041611);color:#fbf4df;text-align:center;">
    <div class="container" data-reveal="rise">
      <?php $quoteStr = (string)($p['closingQuote'] ?? 'Barakallahu lakuma wa baraka alaikuma.'); $qRtl = shadi_detect_rtl($quoteStr); ?>
      <p class="<?= $qRtl ? 'font-arabic' : '' ?>" <?= $qRtl ? 'dir="rtl" lang="ar"' : '' ?> style="font-size:clamp(18px,4vw,24px);color:#f3cf74;max-width:650px;margin:0 auto 14px;line-height:1.65;">
        <?= h($quoteStr) ?>
      </p>
      <?php if ($rsvpNames): ?>
        <div class="<?= shadi_detect_rtl((string)($p['rsvpTitle'] ?? '')) ? 'font-arabic' : '' ?>" style="font-size:15px;color:#e7d4a5;margin-bottom:6px;"><?= h($p['rsvpTitle'] ?? 'Talabgar-e-Dua') ?></div>
        <div style="font-size:13.5px;color:#cbe4d7;margin-bottom:22px;"><?= h(implode(' • ', $rsvpNames)) ?></div>
      <?php endif; ?>
      <button type="button" class="js-open-rsvp" style="border:none;border-radius:999px;padding:14px 32px;background:linear-gradient(135deg,#f3cf74,#d4a13e);color:#06231b;font-weight:700;font-size:15px;cursor:pointer;">
        Send Duas &amp; Confirm Attendance
      </button>
    </div>
  </section>

  <?php render_shadi_shared_modals_and_scripts($card, $p, $functions, $musicSrc, ['#f3cf74', '#10b981', '#fde68a'], 'rgba(7, 35, 28, 0.94)', 'linear-gradient(135deg, #f3cf74, #d4a13e)', '#06231b'); ?>
</body>
</html>
