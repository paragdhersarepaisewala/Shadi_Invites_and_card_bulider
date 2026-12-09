<?php
require_once __DIR__ . '/card-helpers.php';
?>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Amiri:ital,wght@0,400;0,700;1,400&family=Cinzel:wght@500;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Great+Vibes&family=Noto+Naskh+Arabic:wght@500;700&family=Noto+Serif+Devanagari:wght@500;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

<style>
  :root {
    --ease-out-cubic: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.18);
    --ease-door: cubic-bezier(0.76, 0, 0.24, 1);
  }
  *, *::before, *::after { box-sizing: border-box; }
  html {
    scroll-behavior: smooth;
    overflow-x: clip;
    max-width: 100%;
  }
  body {
    margin: 0;
    font-family: 'Plus Jakarta Sans', 'Noto Serif Devanagari', 'Noto Naskh Arabic', system-ui, -apple-system, sans-serif;
    overflow-x: clip;
    max-width: 100%;
    -webkit-font-smoothing: antialiased;
    padding-bottom: 96px;
  }

  .font-devanagari {
    font-family: 'Noto Serif Devanagari', 'Playfair Display', Georgia, serif;
    line-height: 1.55;
  }
  .font-arabic {
    font-family: 'Amiri', 'Noto Naskh Arabic', Georgia, serif;
    line-height: 1.75;
    letter-spacing: 0;
  }
  .shloka-multilang {
    white-space: pre-line;
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  /* Continuous Top Reading Hairline */
  .scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 3.5px;
    width: 0%;
    z-index: 95;
    transition: width 0.08s linear;
  }

  /* Responsive Motion Reveals (Raea spring & cubic curves) */
  [data-reveal] {
    opacity: 0;
    will-change: transform, opacity;
    transition: opacity 0.85s var(--ease-out-cubic), transform 0.95s var(--ease-out-cubic);
  }
  [data-reveal="rise"] { transform: translate3d(0, 32px, 0); }
  [data-reveal="pop"] { transform: scale(0.88); transition-timing-function: var(--ease-spring); }
  [data-reveal="left"] { transform: translate3d(-28px, 0, 0); }
  [data-reveal="right"] { transform: translate3d(28px, 0, 0); }
  [data-reveal="unfold"] { transform: perspective(900px) rotateX(14deg) translateY(20px); transform-origin: top center; }
  [data-reveal].is-visible {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1) rotateX(0deg);
  }

  /* Scroll-scrubbed micro motion driven by Intersection + scroll loop (--p in [-1, 1]) */
  [data-scrub] {
    --p: 0;
    will-change: transform;
  }

  /* SVG Stroke Draw on Scroll */
  .svg-draw path, .svg-draw circle, .svg-draw rect, .svg-draw polygon, .svg-draw line {
    stroke-dasharray: 460;
    stroke-dashoffset: 460;
    transition: stroke-dashoffset 1.35s var(--ease-out-cubic);
  }
  .svg-draw.is-visible path, .svg-draw.is-visible circle, .svg-draw.is-visible rect, .svg-draw.is-visible polygon, .svg-draw.is-visible line {
    stroke-dashoffset: 0;
  }

  /* Unstretched Responsive U-Toran Header */
  .toran-header {
    position: relative;
    width: 100%;
    max-width: 980px;
    margin: 0 auto;
    pointer-events: none;
    z-index: 6;
    overflow: visible;
  }
  .toran-img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
    transform-origin: 50% 0%;
    animation: gentleSwag 4.8s ease-in-out infinite;
  }
  .toran-bells {
    position: relative;
    width: 100%;
    height: clamp(32px, 7vw, 56px);
    margin-top: clamp(-14px, -2vw, -6px);
  }
  .toran-bell {
    position: absolute;
    top: 0;
    width: clamp(22px, 5.2vw, 42px);
    height: auto;
    aspect-ratio: 4/5;
    object-fit: contain;
    transform-origin: 50% 0%;
  }

  @keyframes gentleSwag { 0%,100% { transform: rotate(-0.8deg); } 50% { transform: rotate(0.8deg); } }
  @keyframes bellSwingA { 0%,100% { transform: rotate(-5.5deg); } 50% { transform: rotate(5.5deg); } }
  @keyframes bellSwingB { 0%,100% { transform: rotate(4.5deg); } 50% { transform: rotate(-6deg); } }
  @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes eqBounce { 0%,100% { transform: scaleY(0.32); } 50% { transform: scaleY(1); } }
  @keyframes floatSlow { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }

  /* Floating ambient petal / sparkle canvas */
  .ambient-canvas {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 4;
  }

  /* Responsive Action Buttons Row (Calendar + Map + RSVP) */
  .action-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: 20px;
  }
  .action-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 10px 16px;
    border-radius: 999px;
    font-size: 12.5px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid currentColor;
    background: transparent;
    transition: transform 0.25s var(--ease-spring), opacity 0.2s;
  }
  .action-pill:hover { transform: translateY(-2px); }

  /* Responsive 4-Cell Countdown */
  .countdown-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(6px, 2vw, 12px);
    max-width: 440px;
    margin: 20px auto 0;
  }
  .cd-cell {
    padding: clamp(9px, 2.4vw, 14px) 4px;
    border-radius: 14px;
    text-align: center;
    min-width: 0;
  }
  .cd-num { font-family: 'Cinzel', serif; font-size: clamp(18px, 4.8vw, 28px); font-weight: 700; line-height: 1.05; }
  .cd-lbl { font-size: clamp(9px, 2.2vw, 10.5px); text-transform: uppercase; letter-spacing: 0.9px; margin-top: 4px; opacity: 0.8; }

  /* Bottom Sticky Dock Bar (Responsive Mobile-First) */
  .dock-bar {
    position: fixed;
    bottom: max(12px, env(safe-area-inset-bottom));
    left: 50%;
    transform: translateX(-50%);
    width: min(94vw, 540px);
    z-index: 50;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 8px;
    border-radius: 999px;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.28);
  }
  .dock-music {
    border-radius: 999px;
    padding: 10px 13px;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .eq-bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 12px; }
  .eq-bars span { width: 2.5px; height: 100%; background: currentColor; border-radius: 2px; transform-origin: bottom; }
  .playing .eq-bars span:nth-child(1) { animation: eqBounce 0.6s ease-in-out infinite; }
  .playing .eq-bars span:nth-child(2) { animation: eqBounce 0.45s ease-in-out infinite 0.15s; }
  .playing .eq-bars span:nth-child(3) { animation: eqBounce 0.7s ease-in-out infinite 0.3s; }
  .dock-rsvp {
    flex: 1;
    min-width: 0;
    border: none;
    border-radius: 999px;
    padding: 11px 14px;
    font-size: clamp(12.5px, 3.2vw, 13.5px);
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.25px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Couple Portrait Card (Strict Zero-Stretch Presentation) */
  .portrait-figure {
    width: min(100%, 300px);
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .portrait-figure img {
    width: 100%;
    height: auto;
    max-height: 360px;
    object-fit: contain;
    display: block;
    filter: drop-shadow(0 14px 28px rgba(0, 0, 0, 0.16));
  }

  /* RSVP Modal (100% Responsive Down to 320px) */
  .modal-bg {
    position: fixed;
    inset: 0;
    z-index: 100;
    background: rgba(12, 8, 10, 0.75);
    backdrop-filter: blur(7px);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 14px;
  }
  .modal-bg.open { display: flex; }
  .modal-card {
    background: #fffdf8;
    color: #2c1810;
    border: 2px solid #d4a843;
    border-radius: 22px;
    max-width: 480px;
    width: 100%;
    padding: clamp(18px, 4vw, 26px);
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 28px 64px rgba(0, 0, 0, 0.35);
    text-align: left;
  }
  .modal-card h3 { font-family: 'Playfair Display', serif; margin: 0 0 4px; font-size: clamp(21px, 5vw, 25px); color: #7a1421; }
  .m-field { margin-top: 12px; }
  .m-field label { display: block; font-size: 11.5px; font-weight: 700; color: #5c3a1e; margin-bottom: 4px; }
  .m-field input, .m-field select, .m-field textarea {
    width: 100%;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid #d9c5a0;
    background: #fff;
    font-family: inherit;
    font-size: 14px;
    color: #2c1810;
  }
  .m-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .fn-checks { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; }
  .fn-check-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    background: #fbf4e6;
    border: 1px solid #e6d3ad;
    padding: 7px 9px;
    border-radius: 8px;
    cursor: pointer;
  }
  .fn-check-item input { width: auto; flex-shrink: 0; }

  @media (max-width: 480px) {
    .m-grid-2, .fn-checks { grid-template-columns: 1fr; }
    .dock-music span#musicLbl { display: none; }
    .dock-music { padding: 10px 12px; }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
    .toran-img, .toran-bell { animation: none !important; }
  }
</style>

<?php
function render_shadi_shared_modals_and_scripts(array $card, array $p, array $functions, string $musicSrc, array $particleColors, string $barBg, string $btnBg, string $btnText): void {
    $icsTitle = trim(($card['couple_title'] ?? 'Wedding') . ' — Wedding Celebration');
    $icsVenue = trim((string)($p['primaryVenue'] ?? $card['primary_venue'] ?? '') . (!empty($p['primaryCity']) ? ', ' . $p['primaryCity'] : ''));
    $icsDate = trim((string)($p['weddingDate'] ?? $card['wedding_date'] ?? '18 December 2026'));
    $icsDesc = trim((string)($p['closingQuote'] ?? 'Join us to celebrate our wedding!'));
?>
  <canvas class="ambient-canvas" id="ambientCanvas"></canvas>
  <?php if ($musicSrc): ?>
    <audio id="bgMusic" src="<?= h($musicSrc) ?>" loop preload="auto"></audio>
  <?php endif; ?>

  <!-- Persistent Mobile-Responsive Floating Dock -->
  <div class="dock-bar" style="background: <?= h($barBg) ?>; border: 1px solid rgba(216, 174, 86, 0.48);">
    <?php if ($musicSrc): ?>
      <button type="button" class="dock-music" id="musicToggle" aria-label="Toggle wedding music" style="background: rgba(255,255,255,0.13); color: <?= h($btnText) ?>; border: 1px solid rgba(255,255,255,0.24);">
        <span class="eq-bars"><span></span><span></span><span></span></span>
        <span id="musicLbl">Play Music</span>
      </button>
    <?php endif; ?>
    <button type="button" class="dock-rsvp" id="openRsvpBtn" style="background: <?= h($btnBg) ?>; color: <?= h($btnText) ?>;">
      Mark Your Attendance (RSVP)
    </button>
  </div>

  <!-- Mark Attendance Modal -->
  <div class="modal-bg" id="rsvpModal" role="dialog" aria-modal="true" aria-labelledby="rsvpHeading">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <h3 id="rsvpHeading">Mark Your Attendance</h3>
        <button type="button" id="closeRsvpBtn" aria-label="Close RSVP dialog" style="border:none;background:none;font-size:26px;line-height:1;cursor:pointer;color:#7a1421;">&times;</button>
      </div>
      <p style="margin:0 0 10px;font-size:13px;color:#6e4e34;">
        Kindly confirm your blessings & attendance for <strong><?= h($card['couple_title']) ?></strong>.
      </p>

      <form id="rsvpForm">
        <input type="hidden" name="slug" value="<?= h($card['slug']) ?>" />
        <div class="m-field">
          <label>Guest / Family Name *</label>
          <input type="text" name="guest_name" required placeholder="e.g. Mr. Rohit & Family" />
        </div>
        <div class="m-field m-grid-2">
          <div>
            <label>Phone / WhatsApp</label>
            <input type="text" name="phone" placeholder="+91 98..." />
          </div>
          <div>
            <label>Invited Side</label>
            <select name="side">
              <option value="both">Both Families</option>
              <option value="groom">Groom's Side</option>
              <option value="bride">Bride's Side</option>
            </select>
          </div>
        </div>
        <div class="m-field m-grid-2">
          <div>
            <label>Attending Status</label>
            <select name="attending" id="attendingSelect">
              <option value="yes">Yes, Joyfully Attending</option>
              <option value="maybe">Maybe / Tentative</option>
              <option value="no">Regretfully Unable</option>
            </select>
          </div>
          <div>
            <label>Total Guests (Heads)</label>
            <input type="number" name="guest_count" id="guestCountInput" min="1" max="20" value="2" />
          </div>
        </div>
        <?php if ($functions): ?>
          <div class="m-field">
            <label>Events Joining</label>
            <div class="fn-checks">
              <?php foreach ($functions as $fn): $fname = (string)($fn['name'] ?? ''); ?>
                <label class="fn-check-item">
                  <input type="checkbox" name="attending_functions[]" value="<?= h($fname) ?>" checked />
                  <span><?= h($fname) ?></span>
                </label>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endif; ?>
        <div class="m-field">
          <label>Warm Wishes & Blessings</label>
          <textarea name="message" rows="2" placeholder="Wishing you a lifetime of love & joy!"></textarea>
        </div>
        <button type="submit" class="dock-rsvp" id="submitRsvpBtn" style="width:100%;margin-top:16px;padding:13px 16px;background:<?= h($btnBg) ?>;color:<?= h($btnText) ?>;">
          Confirm Attendance
        </button>
        <div id="rsvpResult" style="margin-top:10px;font-size:13px;font-weight:700;text-align:center;"></div>
      </form>
    </div>
  </div>

  <script>
    // 1. Raea Scroll Motion Engine: Reveal Observer + Reading Progress + Continuous Scroll Scrubbing
    (function() {
      const reveals = document.querySelectorAll('[data-reveal], .svg-draw');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const delay = en.target.getAttribute('data-delay') || '0';
            en.target.style.transitionDelay = delay + 'ms';
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach((el) => io.observe(el));

      const bar = document.getElementById('scrollProgress');
      const parallaxEls = document.querySelectorAll('[data-parallax]');
      const scrubEls = document.querySelectorAll('[data-scrub]');
      let ticking = false;
      function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const st = window.scrollY || 0;
          const vh = window.innerHeight || 800;
          const docH = Math.max(1, document.documentElement.scrollHeight - vh);
          if (bar) bar.style.width = Math.min(100, (st / docH) * 100).toFixed(2) + '%';
          parallaxEls.forEach((el) => {
            const sp = parseFloat(el.getAttribute('data-parallax') || '0.12');
            el.style.transform = `translate3d(0, ${(st * sp).toFixed(1)}px, 0)`;
          });
          scrubEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const center = rect.top + rect.height * 0.5;
            const norm = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.65)));
            el.style.setProperty('--p', norm.toFixed(3));
          });
          ticking = false;
        });
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      onScroll();
    })();

    // 2. Ceremonial Gate Unlock + Background Music Engine
    (function() {
      const bgMusic = document.getElementById('bgMusic');
      const musicBtn = document.getElementById('musicToggle');
      const musicLbl = document.getElementById('musicLbl');
      const gate = document.getElementById('ceremonialGate');
      let playing = false;

      function setPlayState(state) {
        playing = state;
        if (musicBtn) musicBtn.classList.toggle('playing', state);
        if (musicLbl) musicLbl.textContent = state ? 'Music On' : 'Play Music';
      }

      window.unlockCelebration = function() {
        if (gate && !gate.classList.contains('opened')) {
          gate.classList.add('opened');
          setTimeout(() => { gate.setAttribute('aria-hidden', 'true'); }, 1150);
        }
        if (bgMusic) {
          bgMusic.volume = 0.72;
          bgMusic.play().then(() => setPlayState(true)).catch(() => {});
        }
      };

      if (musicBtn && bgMusic) {
        musicBtn.onclick = () => {
          if (playing) { bgMusic.pause(); setPlayState(false); }
          else { bgMusic.play().then(() => setPlayState(true)).catch(() => {}); }
        };
      }
    })();

    // 3. Add-to-Calendar (.ics download)
    window.downloadWeddingIcs = function() {
      const title = <?= json_encode($icsTitle, JSON_UNESCAPED_UNICODE) ?>;
      const venue = <?= json_encode($icsVenue, JSON_UNESCAPED_UNICODE) ?>;
      const dateStr = <?= json_encode($icsDate, JSON_UNESCAPED_UNICODE) ?>;
      const desc = <?= json_encode($icsDesc, JSON_UNESCAPED_UNICODE) ?>;
      const parsed = Date.parse(dateStr);
      const dt = isNaN(parsed) ? new Date('2026-12-18T14:00:00Z') : new Date(parsed);
      const pad = (n) => String(n).padStart(2, '0');
      const ymd = dt.getUTCFullYear() + pad(dt.getUTCMonth() + 1) + pad(dt.getUTCDate());
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Shagun Studio//Shadi Card//EN',
        'BEGIN:VEVENT',
        'UID:' + ymd + '@shadicards',
        'DTSTAMP:' + ymd + 'T100000Z',
        'DTSTART;VALUE=DATE:' + ymd,
        'SUMMARY:' + title,
        'LOCATION:' + venue,
        'DESCRIPTION:' + desc.replace(/\r?\n/g, ' '),
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'wedding-invitation.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    // 4. Live Wedding Countdown Timer
    (function() {
      const cdEl = document.getElementById('weddingCountdown');
      if (!cdEl) return;
      const rawDate = cdEl.getAttribute('data-date') || '18 December 2026';
      const target = Date.parse(rawDate) || Date.parse('2026-12-18');
      function update() {
        const diff = Math.max(0, target - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        cdEl.querySelector('[data-cd="d"]').textContent = String(d).padStart(2, '0');
        cdEl.querySelector('[data-cd="h"]').textContent = String(h).padStart(2, '0');
        cdEl.querySelector('[data-cd="m"]').textContent = String(m).padStart(2, '0');
        cdEl.querySelector('[data-cd="s"]').textContent = String(s).padStart(2, '0');
      }
      update();
      setInterval(update, 1000);
    })();

    // 5. Ambient Petals / Lantern Sparkles Canvas
    (function() {
      const cv = document.getElementById('ambientCanvas');
      if (!cv || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = cv.getContext('2d');
      const colors = <?= json_encode($particleColors) ?>;
      let W = cv.width = window.innerWidth;
      let H = cv.height = window.innerHeight;
      window.addEventListener('resize', () => { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; });
      const count = W < 520 ? 16 : 24;
      const pts = Array.from({ length: count }, (_, i) => ({
        x: (i / count) * W,
        y: Math.random() * H,
        r: 2.2 + (i % 4) * 1.2,
        vy: 0.4 + (i % 5) * 0.16,
        vx: ((i % 3) - 1) * 0.22,
        c: colors[i % colors.length],
        a: 0.32 + (i % 4) * 0.14,
      }));
      function frame() {
        ctx.clearRect(0, 0, W, H);
        for (const p of pts) {
          p.y += p.vy;
          p.x += Math.sin(p.y * 0.012) * 0.35 + p.vx;
          if (p.y > H + 12) { p.y = -10; p.x = Math.random() * W; }
          ctx.globalAlpha = p.a;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.r, p.r * 0.65, p.y * 0.02, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(frame);
      }
      frame();
    })();

    // 6. Attendance Modal + Live MySQL POST api/rsvp.php
    (function() {
      const modal = document.getElementById('rsvpModal');
      const openBtn = document.getElementById('openRsvpBtn');
      const closeBtn = document.getElementById('closeRsvpBtn');
      const inlineBtn = document.querySelectorAll('.js-open-rsvp');
      if (openBtn) openBtn.onclick = () => modal.classList.add('open');
      inlineBtn.forEach((b) => b.addEventListener('click', () => modal.classList.add('open')));
      if (closeBtn) closeBtn.onclick = () => modal.classList.remove('open');
      if (modal) modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal) modal.classList.remove('open'); });

      const attSel = document.getElementById('attendingSelect');
      if (attSel) {
        attSel.onchange = (e) => {
          document.getElementById('guestCountInput').disabled = (e.target.value === 'no');
        };
      }

      const form = document.getElementById('rsvpForm');
      if (form) {
        form.onsubmit = async (e) => {
          e.preventDefault();
          const btn = document.getElementById('submitRsvpBtn');
          const box = document.getElementById('rsvpResult');
          btn.disabled = true;
          btn.textContent = 'Recording Attendance...';
          const fd = new FormData(e.target);
          const payload = {
            slug: fd.get('slug'),
            guest_name: fd.get('guest_name'),
            phone: fd.get('phone'),
            side: fd.get('side'),
            attending: fd.get('attending'),
            guest_count: Number(fd.get('guest_count') || 1),
            attending_functions: fd.getAll('attending_functions[]'),
            message: fd.get('message'),
          };
          try {
            const r = await fetch('api/rsvp.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload),
            });
            const data = await r.json();
            if (!data.ok) throw new Error(data.error || 'Could not record RSVP');
            box.style.color = '#146c43';
            box.textContent = data.message;
            btn.textContent = 'Confirmed! See You There';
            setTimeout(() => modal.classList.remove('open'), 1500);
          } catch (err) {
            box.style.color = '#b02a37';
            box.textContent = err.message;
            btn.disabled = false;
            btn.textContent = 'Confirm Attendance';
          }
        };
      }
    })();
  </script>
<?php
}
