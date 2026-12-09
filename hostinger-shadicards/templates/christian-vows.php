<?php
// Web Shadi Card Template: Cathedral Stained Glass Gate-Fold & Botanical Rose Manor
$isRose = ($tpl === 'christian-rose');
$bgColor = $isRose ? '#fbf3f2' : '#f8f5ef';
$accent = $isRose ? '#7f2438' : '#3a4f3b';
$gold = '#b98f3a';
$coupleImg = shadi_safe_asset((string)($p['couplePhoto'] ?? ''), 'assets/samples/chapel-couple-sample.png');
$heroImg = $isRose ? 'assets/indian/bg-pastel-rose-garden.png' : 'assets/indian/bg-chapel-stained-glass.png';
$mapsUrl = shadi_maps_url($p, $card);
$verse = (string)($p['auspiciousHeader'] ?? 'I CORINTHIANS 13:4–8');
$quote = (string)($p['invocationShloka'] ?? 'Love is patient, love is kind. Two souls united by faith, hope, and timeless grace.');
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= h($card['couple_title']) ?> • Holy Matrimony Invitation</title>
  <?php require_once __DIR__ . '/../includes/card-engine.php'; ?>
  <style>
    body { background: <?= $bgColor ?>; color: #2b322b; }
    .scroll-progress { background: linear-gradient(90deg, <?= $accent ?>, <?= $gold ?>); }
    .section { position: relative; padding: clamp(54px, 8vw, 90px) 18px; overflow: clip; }
    .container { max-width: 940px; margin: 0 auto; position: relative; z-index: 4; }

    /* Cathedral Gate-Fold Booklet Doors */
    .gatefold-cover {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      perspective: 1600px;
    }
    .gatefold-cover.opened { pointer-events: none; }
    .booklet-leaf {
      flex: 1;
      height: 100%;
      background: linear-gradient(165deg, #faf6ed, #efe6d4);
      border-bottom: 4px solid <?= $gold ?>;
      transition: transform 1.15s var(--ease-door), opacity 0.8s ease 0.35s;
    }
    .booklet-leaf.left { transform-origin: left center; border-right: 1px solid rgba(185, 143, 58, 0.4); }
    .booklet-leaf.right { transform-origin: right center; border-left: 1px solid rgba(185, 143, 58, 0.4); }
    .gatefold-cover.opened .booklet-leaf.left { transform: rotateY(-104deg); opacity: 0; }
    .gatefold-cover.opened .booklet-leaf.right { transform: rotateY(104deg); opacity: 0; }
    .booklet-seal {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      text-align: center;
      transition: opacity 0.45s ease, transform 0.6s ease;
    }
    .gatefold-cover.opened .booklet-seal { opacity: 0; transform: scale(1.06); pointer-events: none; }

    /* Cathedral Hero */
    .chapel-hero {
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
    .chapel-bg {
      position: absolute;
      inset: 0;
      background: url('<?= h($heroImg) ?>') center/cover no-repeat;
      opacity: 0.36;
      z-index: 1;
    }
    .chapel-veil {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(250,247,240,0.88) 0%, rgba(250,247,240,0.62) 55%, <?= $bgColor ?> 100%);
      z-index: 2;
    }
    .arch-portrait {
      background: rgba(255, 255, 255, 0.94);
      border: 1.5px solid #dcc596;
      border-radius: 170px 170px 24px 24px;
      padding: 24px 18px 16px;
      max-width: 310px;
      margin: 0 auto;
      box-shadow: 0 18px 44px rgba(45, 58, 45, 0.09);
    }
    .order-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
      gap: 18px;
    }
    .order-card {
      background: #ffffff;
      border: 1.5px solid #e2d1b2;
      border-radius: 20px;
      padding: 24px 20px;
      box-shadow: 0 10px 28px rgba(45, 58, 45, 0.05);
      transform: translateY(calc(var(--p, 0) * -6px));
    }
  </style>
</head>
<body>
  <div class="scroll-progress" id="scrollProgress"></div>

  <div class="gatefold-cover" id="ceremonialGate">
    <div class="booklet-leaf left"></div>
    <div class="booklet-leaf right"></div>
    <div class="booklet-seal">
      <div style="background:#fffdf8;border:2px solid <?= $gold ?>;border-radius:160px 160px 20px 20px;padding:34px 24px 28px;max-width:380px;width:100%;box-shadow:0 24px 64px rgba(40,48,38,0.22);">
        <img src="assets/indian/chapel-cross-crest.png" style="width:68px;height:68px;object-fit:contain;margin:0 auto 10px;display:block;animation:floatSlow 4s ease-in-out infinite;" alt="" />
        <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:3px;color:<?= $gold ?>;text-transform:uppercase;"><?= h($verse) ?></div>
        <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(32px,7vw,40px);color:<?= $accent ?>;margin:10px 0 6px;"><?= h($card['couple_title']) ?></h2>
        <p style="font-style:italic;font-size:15px;color:#5c655c;margin:0 0 22px;"><?= h($card['wedding_date']) ?> &bull; <?= h($card['primary_venue']) ?></p>
        <button type="button" onclick="unlockCelebration()" style="border:none;border-radius:999px;padding:14px 30px;background:<?= $accent ?>;color:#fffbf2;font-weight:700;font-size:14.5px;cursor:pointer;">
          Open Wedding Booklet ♪
        </button>
      </div>
    </div>
  </div>

  <section class="chapel-hero">
    <div class="chapel-bg" data-parallax="0.16"></div>
    <div class="chapel-veil"></div>

    <div class="toran-header" style="position:relative;z-index:4;">
      <img src="assets/indian/chapel-floral-toran.png" class="toran-img" alt="Chapel Floral Arch Garland" />
    </div>

    <div class="container" style="padding-top:10px;">
      <svg class="svg-draw" viewBox="0 0 120 50" width="92" height="38" style="margin:0 auto 6px;display:block;" aria-hidden="true">
        <circle cx="48" cy="25" r="16" fill="none" stroke="<?= $gold ?>" stroke-width="2" />
        <circle cx="72" cy="25" r="16" fill="none" stroke="<?= $gold ?>" stroke-width="2" />
      </svg>

      <div data-reveal="rise" style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3.2px;color:<?= $gold ?>;text-transform:uppercase;font-weight:700;">
        <?= h($verse) ?>
      </div>
      <div data-reveal="rise" data-delay="70" style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(18px,3.6vw,22px);color:#525f52;margin-top:6px;">
        <?= h($p['openingSubtitle'] ?? 'Together with Their Beloved Families') ?>
      </div>

      <h1 data-reveal="rise" data-delay="140" style="font-family:'Playfair Display',serif;font-size:clamp(38px,8.5vw,70px);color:<?= $accent ?>;margin:14px 0 6px;line-height:1.05;">
        <?= h($card['groom_name']) ?> <span style="font-family:'Alex Brush',cursive;color:<?= $gold ?>;font-weight:400;">&amp;</span> <?= h($card['bride_name']) ?>
      </h1>

      <p data-reveal="rise" data-delay="210" style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:18px;color:#4f584f;max-width:560px;margin:10px auto 18px;">
        “<?= h($quote) ?>”
      </p>

      <div style="font-weight:700;font-size:15.5px;color:<?= $accent ?>;">
        <?= h(($p['weddingDay'] ?? '') . ($p['weddingDay'] ? ', ' : '') . $card['wedding_date']) ?> &bull; <?= h($p['weddingTime'] ?? '') ?>
      </div>
      <div style="font-size:13.5px;color:#5d665d;margin-top:4px;"><?= h($card['primary_venue']) ?></div>

      <div class="countdown-grid" id="weddingCountdown" data-date="<?= h($card['wedding_date']) ?>" data-reveal="pop" data-delay="310">
        <div class="cd-cell" style="background:#fff;border:1px solid #e2d1b2;"><div class="cd-num" data-cd="d" style="color:<?= $accent ?>;">--</div><div class="cd-lbl">Days</div></div>
        <div class="cd-cell" style="background:#fff;border:1px solid #e2d1b2;"><div class="cd-num" data-cd="h" style="color:<?= $accent ?>;">--</div><div class="cd-lbl">Hours</div></div>
        <div class="cd-cell" style="background:#fff;border:1px solid #e2d1b2;"><div class="cd-num" data-cd="m" style="color:<?= $accent ?>;">--</div><div class="cd-lbl">Mins</div></div>
        <div class="cd-cell" style="background:#fff;border:1px solid #e2d1b2;"><div class="cd-num" data-cd="s" style="color:<?= $accent ?>;">--</div><div class="cd-lbl">Secs</div></div>
      </div>

      <div class="action-pills" data-reveal="rise" data-delay="380">
        <button type="button" class="action-pill" onclick="downloadWeddingIcs()" style="color:<?= $accent ?>;background:#fff;">Save Date (.ics)</button>
        <a class="action-pill" href="<?= h($mapsUrl) ?>" target="_blank" rel="noopener" style="color:<?= $accent ?>;background:#fff;">Cathedral Map</a>
      </div>
    </div>
  </section>

  <!-- Couple Sanctuary & Lineage -->
  <section class="section" style="background:<?= $isRose ? '#f7e9e6' : '#f1ede3' ?>;">
    <div class="container">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:28px;align-items:center;">
        <div data-reveal="left">
          <div class="arch-portrait" data-scrub style="transform:translateY(calc(var(--p, 0) * -8px));">
            <img src="assets/indian/wedding-rings-crest.png" style="width:46px;height:46px;object-fit:contain;margin:0 auto 10px;display:block;" alt="" />
            <div class="portrait-figure">
              <img src="<?= h($coupleImg) ?>" alt="<?= h($card['couple_title']) ?>" />
            </div>
          </div>
        </div>
        <div data-reveal="right" style="background:#fff;border:1.5px solid #e2d1b2;border-radius:22px;padding:clamp(22px,4vw,30px);text-align:center;">
          <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:19px;color:#4f5a4f;margin:0 0 18px;">
            <?= h($p['hostLine'] ?? 'Joyfully invite you to witness the sacred union uniting') ?>
          </p>
          <h3 style="font-family:'Playfair Display',serif;font-size:28px;color:<?= $accent ?>;margin:0;"><?= h($card['groom_name']) ?></h3>
          <?php if (!empty($p['groomParents'])): ?><div style="font-size:13.5px;color:#626b62;margin-top:4px;"><?= h($p['groomParents']) ?></div><?php endif; ?>
          <div style="margin:14px auto;width:64px;height:1px;background:<?= $gold ?>;"></div>
          <h3 style="font-family:'Playfair Display',serif;font-size:28px;color:<?= $accent ?>;margin:0;"><?= h($card['bride_name']) ?></h3>
          <?php if (!empty($p['brideParents'])): ?><div style="font-size:13.5px;color:#626b62;margin-top:4px;"><?= h($p['brideParents']) ?></div><?php endif; ?>
        </div>
      </div>
    </div>
  </section>

  <!-- Order of Service -->
  <?php if ($functions): ?>
  <section class="section" style="background:<?= $bgColor ?>;">
    <div class="container">
      <div style="text-align:center;margin-bottom:28px;" data-reveal="rise">
        <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3px;color:<?= $gold ?>;text-transform:uppercase;">Order of Service</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,40px);color:<?= $accent ?>;margin:6px 0 0;">Celebration Schedule</h2>
      </div>
      <div class="order-grid">
        <?php foreach ($functions as $i => $fn): ?>
          <article class="order-card" data-reveal="unfold" data-delay="<?= $i * 90 ?>" data-scrub>
            <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:1.4px;color:<?= $gold ?>;font-weight:700;">
              <?= h($fn['date'] ?? '') ?> &bull; <?= h($fn['time'] ?? '') ?>
            </div>
            <h3 style="font-family:'Playfair Display',serif;font-size:22px;color:<?= $accent ?>;margin:8px 0 6px;"><?= h($fn['name'] ?? '') ?></h3>
            <p style="font-size:14px;color:#555f55;margin:0;"><?= h($fn['venue'] ?? $card['primary_venue']) ?></p>
            <?php if (!empty($fn['dressCode'])): ?>
              <div style="margin-top:12px;font-size:11.5px;font-weight:700;color:<?= $accent ?>;background:<?= $bgColor ?>;padding:5px 11px;border-radius:999px;display:inline-block;border:1px solid #e2d1b2;">
                <?= h($fn['dressCode']) ?>
              </div>
            <?php endif; ?>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <section class="section" style="background:<?= $accent ?>;color:#fffbf2;text-align:center;">
    <div class="container" data-reveal="rise">
      <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(20px,4vw,25px);max-width:620px;margin:0 auto 14px;">
        “<?= h($p['closingQuote'] ?? 'Celebrating faith, love, and everlasting grace.') ?>”
      </p>
      <?php if ($rsvpNames): ?>
        <div style="font-size:13.5px;opacity:0.9;margin-bottom:22px;"><?= h(implode(' • ', $rsvpNames)) ?></div>
      <?php endif; ?>
      <button type="button" class="js-open-rsvp" style="border:2px solid #f7d996;background:#fffbf2;color:<?= $accent ?>;border-radius:999px;padding:13px 30px;font-weight:700;font-size:14.5px;cursor:pointer;">
        RSVP With Love
      </button>
    </div>
  </section>

  <?php render_shadi_shared_modals_and_scripts($card, $p, $functions, $musicSrc, [$gold, '#8ca086', '#f3d1d9'], 'rgba(43, 56, 43, 0.94)', 'linear-gradient(135deg, #d4a13e, #f6d784)', '#2a1c08'); ?>
</body>
</html>
