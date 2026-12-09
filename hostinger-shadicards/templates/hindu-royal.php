<?php
// Web Shadi Card Template: Royal Courtyard Palace (Carved Twin Jharokha Doors + Marigold Toran)
$bgColor = '#fbf4e6';
$primary = '#7a1421';
$gold = '#c5922e';
$coupleImg = shadi_safe_asset((string)($p['couplePhoto'] ?? ''), 'assets/samples/couple-sample.png');
$crestImg = shadi_safe_asset((string)($p['crestImage'] ?? ''), 'assets/indian/ganesha-mandala.png');
$mapsUrl = shadi_maps_url($p, $card);
$auspicious = (string)($p['auspiciousHeader'] ?? '॥ शुभविवाह ॥');
$shloka = (string)($p['invocationShloka'] ?? "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥");
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title><?= h($card['couple_title']) ?> • Royal Palace Wedding Invitation</title>
  <?php require_once __DIR__ . '/../includes/card-engine.php'; ?>
  <style>
    body { background: <?= $bgColor ?>; color: #3a2315; }
    .scroll-progress { background: linear-gradient(90deg, #b88428, <?= $primary ?>); }
    .section { position: relative; padding: clamp(52px, 8vw, 92px) 18px; overflow: clip; }
    .container { max-width: 960px; margin: 0 auto; position: relative; z-index: 4; }

    /* 3D Carved Twin Jharokha Gate Opening */
    .palace-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      perspective: 1600px;
      pointer-events: auto;
    }
    .palace-gate.opened { pointer-events: none; }
    .gate-wing {
      flex: 1;
      height: 100%;
      background: linear-gradient(160deg, #5c0c18 0%, #3a070f 65%, #27040a 100%);
      border-top: 4px solid #d4a644;
      border-bottom: 4px solid #d4a644;
      position: relative;
      transition: transform 1.15s var(--ease-door), opacity 0.85s ease 0.35s;
      overflow: hidden;
    }
    .gate-wing.left {
      transform-origin: left center;
      border-right: 2px solid rgba(212, 166, 68, 0.55);
    }
    .gate-wing.right {
      transform-origin: right center;
      border-left: 2px solid rgba(212, 166, 68, 0.55);
    }
    .gate-wing::before {
      content: '';
      position: absolute;
      inset: 18px;
      border: 1.5px solid rgba(212, 166, 68, 0.38);
      border-radius: 160px 160px 12px 12px;
      background-image: radial-gradient(circle at center, rgba(212,166,68,0.1) 1px, transparent 1px);
      background-size: 20px 20px;
    }
    .palace-gate.opened .gate-wing.left { transform: rotateY(-102deg); opacity: 0; }
    .palace-gate.opened .gate-wing.right { transform: rotateY(102deg); opacity: 0; }

    .gate-medallion {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      text-align: center;
      color: #fdf1d4;
      transition: opacity 0.45s ease, transform 0.6s var(--ease-spring);
    }
    .palace-gate.opened .gate-medallion { opacity: 0; transform: scale(1.12); pointer-events: none; }
    .gate-card {
      background: radial-gradient(circle at top, rgba(96, 16, 28, 0.96), rgba(45, 7, 13, 0.98));
      border: 2px solid #d4a644;
      border-radius: 24px;
      padding: clamp(24px, 5vw, 36px) clamp(20px, 5vw, 32px);
      max-width: 400px;
      width: 100%;
      box-shadow: 0 26px 70px rgba(0, 0, 0, 0.65);
    }

    /* Hero Courtyard */
    .hero-courtyard {
      min-height: 100svh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      text-align: center;
      padding: 0 18px 108px;
      position: relative;
      background: <?= $bgColor ?>;
      overflow: clip;
    }
    .hero-bg-layer {
      position: absolute;
      inset: 0;
      background: url('assets/indian/bg-palace-courtyard.png') center/cover no-repeat;
      opacity: 0.46;
      z-index: 1;
    }
    .hero-veil {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255,250,242,0.88) 0%, rgba(255,250,242,0.58) 54%, <?= $bgColor ?> 100%);
      z-index: 2;
    }
    .hero-couple-name {
      font-family: 'Playfair Display', serif;
      font-size: clamp(38px, 8vw, 72px);
      font-weight: 700;
      color: <?= $primary ?>;
      line-height: 1.04;
      margin: 0;
    }
    .hero-amp { font-family: 'Great Vibes', cursive; font-size: clamp(34px, 6vw, 52px); color: #b88228; line-height: 1; margin: 2px 0; }
    .shloka-pill {
      display: inline-block;
      margin: 14px auto;
      padding: 12px 20px;
      background: rgba(255, 251, 241, 0.92);
      border: 1.5px solid #d5ab54;
      border-radius: 16px;
      color: <?= $primary ?>;
      font-size: clamp(13.5px, 3vw, 15.5px);
      box-shadow: 0 8px 24px rgba(105, 42, 18, 0.08);
    }

    .story-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 26px; align-items: center; margin-top: 26px; }
    .lineage-card {
      background: rgba(255, 250, 240, 0.95);
      border: 1.5px solid #dcb872;
      border-radius: 22px;
      padding: clamp(22px, 4vw, 30px) clamp(18px, 4vw, 26px);
      text-align: center;
      box-shadow: 0 16px 38px rgba(92, 46, 18, 0.07);
    }
    .jharokha-frame {
      position: relative;
      padding: 18px 18px 8px;
      background: linear-gradient(180deg, #fffdf8, #f7ead0);
      border: 2px solid #cfa349;
      border-radius: 160px 160px 24px 24px;
      box-shadow: 0 18px 42px rgba(92, 46, 18, 0.11);
      max-width: 310px;
      margin: 0 auto;
    }

    /* Timeline with Scroll Scrub Glow */
    .timeline-row { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 14px; margin-bottom: 18px; align-items: stretch; }
    .tl-node { display: flex; flex-direction: column; align-items: center; }
    .tl-dot { width: 42px; height: 42px; border-radius: 50%; background: #fff9ec; border: 2px solid #c5922e; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .tl-dot img { width: 24px; height: 24px; object-fit: contain; }
    .tl-line { width: 2px; flex: 1; background: linear-gradient(180deg, #c5922e, rgba(197, 146, 46, 0.15)); margin-top: 6px; }
    .tl-card {
      background: #fffdf8;
      border: 1.5px solid #dec183;
      border-radius: 18px;
      padding: 18px;
      box-shadow: 0 10px 26px rgba(90, 48, 20, 0.06);
      transform: translateY(calc(var(--p, 0) * -6px));
    }
    .dress-tag {
      display: inline-block;
      margin-top: 8px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      background: #fdf2dc;
      border: 1px solid #dfb96d;
      color: <?= $primary ?>;
    }
  </style>
</head>
<body>
  <div class="scroll-progress" id="scrollProgress"></div>

  <!-- Carved Jharokha Palace Gates -->
  <div class="palace-gate" id="ceremonialGate">
    <div class="gate-wing left"></div>
    <div class="gate-wing right"></div>
    <div class="gate-medallion">
      <div class="gate-card">
        <img src="<?= h($crestImg) ?>" style="width:92px;height:92px;object-fit:contain;margin:0 auto 12px;display:block;animation:floatSlow 4s ease-in-out infinite;" alt="Sacred Crest" />
        <div class="font-devanagari" style="font-size:19px;font-weight:700;color:#f7d581;margin-bottom:4px;"><?= h($auspicious) ?></div>
        <div style="font-family:'Cinzel',serif;font-size:11px;letter-spacing:3.2px;text-transform:uppercase;color:#edd08e;">Royal Wedding Invitation</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(30px,7vw,38px);margin:10px 0 8px;color:#fff7e2;"><?= h($card['couple_title']) ?></h2>
        <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17px;opacity:.92;margin:0 0 22px;">
          <?= h($card['wedding_date']) ?> &bull; <?= h($card['primary_venue']) ?>
        </p>
        <button type="button" onclick="unlockCelebration()" style="border:2px solid #f5cb6c;background:linear-gradient(135deg,#d4a13e,#f6d784);color:#38070e;border-radius:999px;padding:14px 30px;font-weight:700;font-size:14.5px;cursor:pointer;box-shadow:0 14px 36px rgba(0,0,0,0.4);">
          Open Palace Doors ♪
        </button>
      </div>
    </div>
  </div>

  <!-- HERO: Courtyard & Marigold U-Toran -->
  <section class="hero-courtyard">
    <div class="hero-bg-layer" data-parallax="0.16"></div>
    <div class="hero-veil"></div>

    <div class="toran-header" data-scrub>
      <img src="assets/indian/marigold-toran-u.png" class="toran-img" alt="Festive Marigold Toran" />
      <div class="toran-bells">
        <?php foreach ([12, 27, 50, 73, 88] as $idx => $pos): ?>
          <img src="assets/indian/brass-bell.png" class="toran-bell" style="left:<?= $pos ?>%; margin-left:-18px; animation:<?= $idx % 2 === 0 ? 'bellSwingA' : 'bellSwingB' ?> <?= 2.2 + ($idx * 0.25) ?>s ease-in-out infinite;" alt="" />
        <?php endforeach; ?>
      </div>
    </div>

    <div class="container" style="padding:10px 0;">
      <div class="font-devanagari" data-reveal="pop" style="font-size:clamp(19px,4vw,24px);font-weight:700;color:<?= $primary ?>;margin-bottom:4px;">
        <?= h($auspicious) ?>
      </div>
      <div data-reveal="rise" data-delay="80" style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3.2px;text-transform:uppercase;color:#8a6024;">
        <?= h($p['openingSubtitle'] ?? 'With the Divine Blessings of Lord Ganesha') ?>
      </div>

      <h1 class="hero-couple-name" data-reveal="rise" data-delay="140" style="margin-top:16px;"><?= h($card['groom_name']) ?></h1>
      <div class="hero-amp" data-reveal="pop" data-delay="210"><?= h($p['joinWord'] ?? 'weds') ?></div>
      <h1 class="hero-couple-name" data-reveal="rise" data-delay="260"><?= h($card['bride_name']) ?></h1>

      <div class="shloka-pill font-devanagari shloka-multilang" data-reveal="unfold" data-delay="310"><?= h($shloka) ?></div>

      <div data-reveal="rise" data-delay="360" style="font-size:clamp(15px,3.2vw,17.5px);font-weight:700;color:#4a2318;">
        <?= h(($p['weddingDay'] ?? 'Saturday') . ', ' . $card['wedding_date']) ?>
      </div>
      <div data-reveal="rise" data-delay="410" style="font-size:13.5px;color:#6e4b30;margin-top:4px;">
        <?= h($p['weddingTime'] ?? '07:00 PM Onwards') ?> &bull; <?= h($card['primary_venue']) ?>
      </div>

      <div class="countdown-grid" id="weddingCountdown" data-date="<?= h($card['wedding_date']) ?>" data-reveal="pop" data-delay="460">
        <div class="cd-cell" style="background:rgba(255,252,244,0.92);border:1.5px solid #dec183;"><div class="cd-num" data-cd="d" style="color:<?= $primary ?>">--</div><div class="cd-lbl">Days</div></div>
        <div class="cd-cell" style="background:rgba(255,252,244,0.92);border:1.5px solid #dec183;"><div class="cd-num" data-cd="h" style="color:<?= $primary ?>">--</div><div class="cd-lbl">Hours</div></div>
        <div class="cd-cell" style="background:rgba(255,252,244,0.92);border:1.5px solid #dec183;"><div class="cd-num" data-cd="m" style="color:<?= $primary ?>">--</div><div class="cd-lbl">Mins</div></div>
        <div class="cd-cell" style="background:rgba(255,252,244,0.92);border:1.5px solid #dec183;"><div class="cd-num" data-cd="s" style="color:<?= $primary ?>">--</div><div class="cd-lbl">Secs</div></div>
      </div>

      <div class="action-pills" data-reveal="rise" data-delay="520">
        <button type="button" class="action-pill" onclick="downloadWeddingIcs()" style="color:<?= $primary ?>;background:#fffbf2;">Save the Date (.ics)</button>
        <a class="action-pill" href="<?= h($mapsUrl) ?>" target="_blank" rel="noopener" style="color:<?= $primary ?>;background:#fffbf2;">Directions Map</a>
      </div>
    </div>
  </section>

  <!-- SECTION 2: Couple Jharokha Vector Portrait & Families -->
  <section class="section" style="background:linear-gradient(180deg, <?= $bgColor ?>, #f5e6cc);">
    <div class="container">
      <div style="text-align:center;" data-reveal="rise">
        <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3.2px;color:#8a6024;text-transform:uppercase;">Together With Their Families</div>
        <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:clamp(19px,3.6vw,23px);color:<?= $primary ?>;max-width:650px;margin:10px auto 0;">
          <?= h($p['hostLine'] ?? 'Request the honour of your gracious presence at the auspicious wedding celebration.') ?>
        </p>
      </div>

      <div class="story-grid">
        <div data-reveal="left">
          <div class="jharokha-frame" data-scrub style="transform:translateY(calc(var(--p, 0) * -10px));">
            <svg viewBox="0 0 200 200" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.14;pointer-events:none;animation:slowSpin 50s linear infinite;" aria-hidden="true">
              <circle cx="100" cy="100" r="84" fill="none" stroke="#c5922e" stroke-width="1" stroke-dasharray="4 6" />
              <circle cx="100" cy="100" r="64" fill="none" stroke="#7a1421" stroke-width="0.9" />
            </svg>
            <div class="portrait-figure">
              <img src="<?= h($coupleImg) ?>" alt="<?= h($card['couple_title']) ?>" />
            </div>
          </div>
        </div>

        <div class="lineage-card" data-reveal="right">
          <img src="<?= h($crestImg) ?>" style="width:54px;height:54px;object-fit:contain;margin:0 auto 10px;display:block;" alt="" />
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(26px,4.5vw,32px);color:<?= $primary ?>;margin:0;"><?= h($card['groom_name']) ?></h3>
          <?php if (!empty($p['groomParents'])): ?>
            <div style="font-size:13.5px;color:#6e4b30;margin-top:4px;"><?= h($p['groomParents']) ?></div>
          <?php endif; ?>
          <div style="margin:14px auto;width:72px;height:1px;background:#d2a44c;"></div>
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(26px,4.5vw,32px);color:<?= $primary ?>;margin:0;"><?= h($card['bride_name']) ?></h3>
          <?php if (!empty($p['brideParents'])): ?>
            <div style="font-size:13.5px;color:#6e4b30;margin-top:4px;"><?= h($p['brideParents']) ?></div>
          <?php endif; ?>
          <p class="font-devanagari" style="font-size:14px;color:#5c3a1e;margin-top:16px;font-style:italic;line-height:1.6;">
            “<?= h($p['closingQuote'] ?? 'Two souls united in sacred celebration.') ?>”
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 3: Royal Celebrations & Ceremony Itinerary -->
  <?php if ($functions): ?>
  <section class="section" style="background:<?= $bgColor ?>;">
    <div class="container">
      <div style="text-align:center;margin-bottom:32px;" data-reveal="rise">
        <div style="font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:3.2px;color:#8a6024;text-transform:uppercase;">Wedding Ceremonies</div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,42px);color:<?= $primary ?>;margin:6px 0 0;">Sacred Events Itinerary</h2>
      </div>

      <div style="max-width:680px;margin:0 auto;">
        <?php
          $icons = ['assets/indian/ganesha-mandala.png', 'assets/indian/haldi-decor.png', 'assets/indian/sangeet-lights.png', 'assets/indian/palki-doli.png'];
          foreach ($functions as $i => $fn):
            $icon = $icons[$i % count($icons)];
        ?>
          <div class="timeline-row" data-reveal="rise" data-delay="<?= $i * 90 ?>">
            <div class="tl-node">
              <div class="tl-dot"><img src="<?= h($icon) ?>" alt="" /></div>
              <?php if ($i < count($functions) - 1): ?><div class="tl-line"></div><?php endif; ?>
            </div>
            <div class="tl-card" data-scrub>
              <div style="font-family:'Cinzel',serif;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#9b6b1d;text-transform:uppercase;">
                <?= h($fn['date'] ?? '') ?> &bull; <?= h($fn['time'] ?? '') ?>
              </div>
              <h3 style="font-family:'Playfair Display',serif;font-size:clamp(19px,4vw,22px);color:<?= $primary ?>;margin:4px 0 6px;"><?= h($fn['name'] ?? '') ?></h3>
              <div style="font-size:13.5px;color:#5c3d28;"><?= h($fn['venue'] ?? $card['primary_venue']) ?></div>
              <?php if (!empty($fn['dressCode'])): ?>
                <div class="dress-tag">Attire: <?= h($fn['dressCode']) ?></div>
              <?php endif; ?>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
  <?php endif; ?>

  <!-- SECTION 4: Hosts & Attendance Invitation Footer -->
  <section class="section" style="background:linear-gradient(135deg, #5e0d18, #2b050b); color:#fdf1d4; text-align:center;">
    <div class="container">
      <div data-reveal="pop">
        <img src="assets/indian/namaste-hands.png" style="width:68px;height:68px;object-fit:contain;margin:0 auto 12px;display:block;" alt="" />
        <div class="font-devanagari" style="font-size:14px;letter-spacing:2px;color:#f5cb6c;"><?= h($p['rsvpTitle'] ?? 'स्नेहीजन • Family Hosts') ?></div>
        <?php if ($rsvpNames): ?>
          <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(19px,4vw,24px);margin:10px auto 0;max-width:560px;line-height:1.5;">
            <?= h(implode(' • ', $rsvpNames)) ?>
          </p>
        <?php endif; ?>
        <div style="margin-top:26px;">
          <button type="button" class="js-open-rsvp" style="border:2px solid #f5cb6c;background:linear-gradient(135deg,#d4a13e,#f6d784);color:#38070e;border-radius:999px;padding:14px 32px;font-weight:700;font-size:15px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.35);">
            Confirm Your Attendance
          </button>
        </div>
      </div>
    </div>
  </section>

  <?php render_shadi_shared_modals_and_scripts($card, $p, $functions, $musicSrc, ['#d97706', '#e11d48', '#f59e0b'], 'rgba(56, 7, 14, 0.94)', 'linear-gradient(135deg, #d4a13e, #f6d784)', '#38070e'); ?>
</body>
</html>
