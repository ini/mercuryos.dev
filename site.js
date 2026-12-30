/* Mercury OS — Shared Spatial Liquid Glass Engine, Linear-Light 9-Slice Rims & Holographic World
   Directly implements mercury-web's surface.js & field.js physics:
     1. Linear-light (gamma 2.4) + stochastic-dithered 9-slice border-image rims (Night emitted ice-cyan
        inverse-square falloff; Day conic-silver rim polish).
     2. Pointer-tracking radial light pools (--px / --py).
     3. Holographic abyssal projector cone + subtle orbital floor & depth nodes. */
(function () {
  'use strict';

  const SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/>' +
    '</svg>';

  const MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z"/>' +
    '</svg>';

  /* ---------- Linear-Light 9-Slice Emitted Glass Rim Engine (ported from mercury-web surface.js) ---------- */
  const GlassRims = (() => {
    if (typeof document === 'undefined' || typeof ResizeObserver === 'undefined') {
      return { refreshAll() {}, observeAll() {} };
    }

    const RIM_TARGETS =
      '.m-glass, .glass-plane, .m-pill, .glass-btn:not(.primary), .space-drawer, .flight-bar, .surface-stage, .mono-cinema-stage, .nyt-space-stage';
    const DEEP_PLANE = 44;
    const REACH_PLANE = 26;
    const DEEP_PILL = 22;
    const REACH_PILL = 16;
    const TILE = 64;
    const STEPS = 28;

    const made = new Map();
    const worn = new WeakMap();
    const observed = new WeakSet();

    // Deterministic PRNG for sub-LSB stochastic grain (prevents 8-bit glow banding)
    let seed = 0x51f2a9c3;
    const grit = Float32Array.from({ length: 8191 }, () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    });

    const lit = (n) => (n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4));
    const num = (l) => (l <= 0.0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - 0.055);
    const within = (s) => Math.min(1, Math.max(0, s));
    const ease = (s) => {
      const w = within(s);
      return w * w * (3 - 2 * w);
    };

    const hexLin = (hex) => [1, 3, 5].map((i) => lit(parseInt(hex.slice(i, i + 2), 16) / 255));
    const pure = (tone) => {
      const m = Math.max(tone[0], tone[1], tone[2], 1e-6);
      return [tone[0] / m, tone[1] / m, tone[2] / m];
    };

    // Exact mercury-web Night Blue linear tones (--edge-line #d5f2ff, --edge-near #a8dcf9, --edge-far #48b0ff)
    const WHITE = pure(hexLin('#dff5ff'));
    const CLOSE = pure(hexLin('#9ed8fa'));
    const WIDE = pure(hexLin('#3db4ff'));
    const ROOM = hexLin('#05131c');
    const GLASS = hexLin('#082330');

    const SILVER_STOPS = [
      [0.0, '#dce6ec'],
      [0.12, '#c8d5dd'],
      [0.25, '#a8bac6'],
      [0.38, '#c8d5dd'],
      [0.5, '#dce6ec'],
      [0.62, '#c8d5dd'],
      [0.75, '#a8bac6'],
      [0.88, '#c8d5dd'],
      [1.0, '#dce6ec'],
    ];

    function fallTable(deep, out, dense, intensity) {
      const core = 0.34 * intensity;
      const beside = 0.135 * intensity;
      const beyond = 0.017 * intensity;
      const fine = Math.max(0.58, dense / 3.8);
      const table = new Float32Array((deep + out) * STEPS * 4);

      for (let at = 0; at < table.length; at += 4) {
        const from = at / 4 / STEPS - deep + fine;
        const roomShare = ease((from + 1.5) / 3);
        const outward = Math.max(0, from) / dense;
        const inward = Math.max(0, -from) / dense;
        const ends = within((out - from) / (out * 0.36)) * within((deep + from) / (deep * 0.36));
        const both = (ins, outs) => ends * (0.82 * ins * (1 - roomShare) + outs * roomShare);

        const strong = core * Math.exp(-(from * from) / (2 * fine * fine));
        const soft = beside * both(1 / Math.pow(1 + inward / 1.95, 2), 1 / Math.pow(1 + outward / 1.95, 2));
        const faint = beyond * both(Math.exp((-inward * 3 * dense) / deep), Math.exp(-outward / 15));

        const underLin = from > 0 ? ROOM : GLASS;
        const under = [num(underLin[0]), num(underLin[1]), num(underLin[2])];
        const wanted = [0, 1, 2].map((c) => {
          const add = Math.min(1, strong * WHITE[c] + soft * CLOSE[c] + faint * WIDE[c]);
          return num(1 - (1 - underLin[c]) * (1 - add));
        });
        const hides = Math.max(
          (wanted[0] - under[0]) / (1 - under[0] || 1),
          (wanted[1] - under[1]) / (1 - under[1] || 1),
          (wanted[2] - under[2]) / (1 - under[2] || 1)
        );
        for (let c = 0; c < 3; c++) {
          table[at + c] = 255 * (wanted[c] - under[c] * (1 - hides));
        }
        table[at + 3] = 255 * hides;
      }
      return table;
    }

    function drawNight(radii, deep, reach, dense, intensity) {
      const out = Math.round(reach * dense);
      const side = out + deep;
      const size = 2 * side + TILE;
      const table = fallTable(deep, out, dense, intensity);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext('2d');
      const pic = ctx.createImageData(size, size);
      const data = pic.data;
      const maxIdx = table.length / 4 - 1;

      for (let y = 0, at = 0, grain = 0; y < size; y++) {
        const high = y < size / 2;
        for (let x = 0; x < size; x++, at += 4) {
          const left = x < size / 2;
          const radius = radii[high ? (left ? 0 : 1) : left ? 3 : 2] * dense;
          const dx = (left ? out - x - 0.5 : x + 0.5 - size + out) + radius;
          const dy = (high ? out - y - 0.5 : y + 0.5 - size + out) + radius;
          const from = (dx > 0 && dy > 0 ? Math.hypot(dx, dy) : Math.max(dx, dy)) - radius;
          if (from >= out || from < -deep) continue;
          const entry = Math.min(maxIdx, Math.max(0, Math.round((from + deep) * STEPS))) * 4;
          grain = (grain + 1) % 8187;
          const hides = Math.floor(table[entry + 3] + grit[grain]);
          if (hides <= 0) continue;
          for (let c = 0; c < 3; c++) {
            data[at + c] = Math.round(
              (Math.min(hides, Math.floor(table[entry + c] + grit[grain + c + 1])) * 255) / hides
            );
          }
          data[at + 3] = hides;
        }
      }
      ctx.putImageData(pic, 0, 0);
      const url = canvas.toDataURL('image/png');
      return `url("${url}") ${side} / ${(side / dense).toFixed(2)}px / ${(out / dense).toFixed(2)}px repeat`;
    }

    function drawDaySilver(radii, across, down, dense) {
      const line = Math.max(1, Math.round(0.85 * dense * 2) / 2);
      const out = Math.ceil(line);
      const middle = out - line / 2;
      const side = out + Math.ceil(Math.max(2, ...radii) * dense);
      const canvas = document.createElement('canvas');
      const width = (canvas.width = 2 * side + Math.max(8, across));
      const height = (canvas.height = 2 * side + Math.max(8, down));
      const ctx = canvas.getContext('2d');

      ctx.beginPath();
      ctx.roundRect(
        line / 2,
        line / 2,
        width - line,
        height - line,
        radii.map((r) => (r ? r * dense + middle : 0))
      );
      ctx.lineWidth = line;
      if (typeof ctx.createConicGradient === 'function') {
        const grad = ctx.createConicGradient((-125 * Math.PI) / 180, width / 2, height / 2);
        for (const [stop, col] of SILVER_STOPS) grad.addColorStop(stop, col);
        ctx.strokeStyle = grad;
      } else {
        ctx.strokeStyle = '#c4d2da';
      }
      ctx.stroke();
      const url = canvas.toDataURL('image/png');
      return `url("${url}") ${side} / ${(side / dense).toFixed(2)}px / ${(out / dense).toFixed(2)}px stretch`;
    }

    function ensureRimChild(node) {
      // <details> keeps <summary> as first child; append rim safely at end
      let rim = null;
      for (let c = node.firstElementChild; c; c = c.nextElementSibling) {
        if (c.classList.contains('mercury-rim')) {
          rim = c;
          break;
        }
      }
      if (!rim) {
        rim = document.createElement('i');
        rim.className = 'mercury-rim';
        rim.setAttribute('aria-hidden', 'true');
        node.appendChild(rim);
      }
      return rim;
    }

    function fit(node) {
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      if (w < 8 || h < 8) return;
      const rim = ensureRimChild(node);
      const style = getComputedStyle(node);
      const most = Math.min(w, h) / 2;
      const dense = Math.min(2, Math.max(1, Math.round((window.devicePixelRatio || 1) * 2) / 2));
      const mode = document.documentElement.getAttribute('data-mode') === 'light' ? 'light' : 'dark';
      const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((corner) =>
        Math.round(Math.min(most, parseFloat(style['border' + corner + 'Radius']) || 0))
      );

      if (mode === 'light') {
        const maxR = Math.max(...radii);
        const across = Math.min(TILE, Math.max(8, Math.round(((w - 2 * maxR) * dense) / 16) * 16));
        const down = Math.min(TILE, Math.max(8, Math.round(((h - 2 * maxR) * dense) / 16) * 16));
        const key = ['day', radii.join(','), across, down, dense].join('/');
        if (worn.get(rim) === key) return;
        worn.set(rim, key);
        if (!made.has(key)) made.set(key, drawDaySilver(radii, across, down, dense));
        rim.style.setProperty('--edge-image', made.get(key));
        return;
      }

      const isPill =
        node.classList.contains('m-pill') ||
        node.classList.contains('glass-btn') ||
        node.classList.contains('flight-bar') ||
        most <= 28;
      const isPrimary = node.classList.contains('primary') || node.classList.contains('is-mercury');
      const intensity = isPrimary ? 1.28 : isPill ? 1.05 : 1.0;
      const reach = isPill ? REACH_PILL : REACH_PLANE;
      const baseDeep = isPill ? DEEP_PILL : DEEP_PLANE;
      const deep = Math.max(
        Math.ceil(Math.max(...radii) * dense),
        Math.floor(Math.min(baseDeep, Math.max(10, Math.floor(most / 8) * 8)) * dense)
      );
      if (deep < 2) return;
      const key = ['night', radii.join(','), deep, reach, dense, intensity].join('/');
      if (worn.get(rim) === key) return;
      worn.set(rim, key);
      if (!made.has(key)) made.set(key, drawNight(radii, deep, reach, dense, intensity));
      rim.style.setProperty('--edge-image', made.get(key));
    }

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) fit(entry.target);
    });

    function observeAll() {
      document.querySelectorAll(RIM_TARGETS).forEach((node) => {
        if (!observed.has(node)) {
          observed.add(node);
          ro.observe(node);
        }
        fit(node);
      });
    }

    function refreshAll() {
      document.querySelectorAll(RIM_TARGETS).forEach(fit);
    }

    return { observeAll, refreshAll };
  })();

  function syncThemeButton(btn, mode) {
    if (!btn) return;
    const isLight = mode === 'light';
    btn.innerHTML = (isLight ? MOON_SVG : SUN_SVG) + '<span>' + (isLight ? 'Night' : 'Day') + '</span>';
    btn.setAttribute('aria-label', isLight ? 'Switch to Night mode' : 'Switch to Day mode');
  }

  function readStoredTheme() {
    try {
      const t = localStorage.getItem('mercury-theme');
      if (t === 'light' || t === 'dark') return t;
    } catch (_) {}
    return null;
  }

  function resolvePreferredTheme() {
    const stored = readStoredTheme();
    if (stored) return stored;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function setThemeDom(mode) {
    document.documentElement.setAttribute('data-mode', mode);
    syncThemeButton(document.getElementById('theme-toggle-btn'), mode);
    GlassRims.refreshAll();
    window.dispatchEvent(new Event('resize'));
  }

  function applyTheme(mode) {
    try {
      localStorage.setItem('mercury-theme', mode);
    } catch (_) {}
    setThemeDom(mode);
  }

  /* ---------- Top HUD Atmospheric Horizon Veil on Scroll ---------- */
  function initHudVeil() {
    if (!document.querySelector('.hud-float')) return;
    let veil = document.querySelector('.hud-veil');
    if (!veil) {
      veil = document.createElement('div');
      veil.className = 'hud-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(veil);
    }
    const syncScroll = () => {
      const scrolled = (window.scrollY || 0) > 28;
      veil.classList.toggle('is-scrolled', scrolled);
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  /* ---------- Pointer-following glass light pool (--px / --py) ---------- */
  function initPointerLight() {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    const SELECTOR =
      '.m-glass, .m-pill, .glass-btn, .tab-btn, .cap-tab, .epoch-btn, .code-tab, .stack-node, .abi-btn, .seg-btn, .wb-tab, .ten-pill, .fm-step-btn';
    let pending = null;

    document.addEventListener(
      'pointermove',
      (e) => {
        const el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
        if (!el) return;
        pending = { el, x: e.clientX, y: e.clientY };
        requestAnimationFrame(() => {
          if (!pending) return;
          const { el: target, x, y } = pending;
          pending = null;
          const rect = target.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          target.style.setProperty('--px', (x - rect.left).toFixed(1) + 'px');
          target.style.setProperty('--py', (y - rect.top).toFixed(1) + 'px');
        });
      },
      { passive: true }
    );
  }

  /* ---------- Living Holographic Orbital World (<canvas id="mercury-ambient-world">) ---------- */
  function initAmbientWorld() {
    let canvas = document.getElementById('mercury-ambient-world');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'mercury-ambient-world';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(canvas, document.body.firstChild);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const ORBS = [
      { ring: 0.42, angle: 0.55, speed: 0.032, size: 4.8, hot: true, link: 0 },
      { ring: 0.46, angle: 1.95, speed: -0.022, size: 4.0, hot: false, link: 0 },
      { ring: 0.72, angle: 3.92, speed: 0.019, size: 4.2, hot: false, link: 1 },
      { ring: 0.84, angle: 5.45, speed: -0.016, size: 4.4, hot: false, link: 1 },
      { ring: 0.96, angle: 1.18, speed: 0.013, size: 3.8, hot: false, link: 0 },
      { ring: 0.64, angle: 4.78, speed: 0.021, size: 4.0, hot: false, link: 1 },
      { ring: 0.88, angle: 0.16, speed: -0.015, size: 4.6, hot: true, link: 1 },
    ];

    const CHANNELS = [
      { ring: 0.36, angle: 1.15, speed: 0.011, size: 16 },
      { ring: 0.78, angle: 5.95, speed: -0.009, size: 15 },
    ];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) render(0);
    }

    function render(t) {
      const isLight = document.documentElement.getAttribute('data-mode') === 'light';
      ctx.clearRect(0, 0, w, h);

      const scrollShift = Math.min(180, (window.scrollY || 0) * 0.08);
      const cx = w * 0.5;
      const cy = h * 0.86 - scrollShift * 0.35;
      const baseRx = Math.max(w * 0.44, 360);
      const tilt = 0.34;

      /* 1. Holographic projector cone (field.js holoProjector) */
      const glowRadius = Math.max(w, h) * 0.62;
      const grad = ctx.createRadialGradient(cx, h * 0.46, 12, cx, h * 0.52, glowRadius);
      if (isLight) {
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
        grad.addColorStop(0.4, 'rgba(240, 249, 255, 0.28)');
        grad.addColorStop(1, 'rgba(199, 223, 237, 0)');
      } else {
        grad.addColorStop(0, 'rgba(53, 196, 240, 0.14)');
        grad.addColorStop(0.38, 'rgba(15, 112, 148, 0.065)');
        grad.addColorStop(1, 'rgba(0, 2, 4, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      /* 2. Concentric perspective orbital ellipses */
      const ringScales = [0.32, 0.5, 0.69, 0.9, 1.13, 1.38];
      for (let i = 0; i < ringScales.length; i++) {
        const s = ringScales[i];
        const rx = baseRx * s;
        const ry = rx * tilt;
        const alpha = isLight
          ? Math.max(0.14, 0.5 - i * 0.06)
          : Math.max(0.022, 0.105 - i * 0.014);

        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')'
          : 'rgba(156, 230, 252, ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = i === 0 ? 1.1 : 0.85;
        ctx.stroke();
      }

      const chPos = CHANNELS.map((c) => {
        const a = c.angle + t * c.speed;
        const rx = baseRx * c.ring;
        const ry = rx * tilt;
        return {
          x: cx + Math.cos(a) * rx,
          y: cy + Math.sin(a) * ry - 26,
          size: c.size,
        };
      });

      const orbPos = ORBS.map((o, idx) => {
        const a = o.angle + t * o.speed;
        const rx = baseRx * o.ring;
        const ry = rx * tilt;
        const lift = 36 + (idx % 3) * 32 + Math.sin(t * 0.5 + idx) * 6;
        return {
          x: cx + Math.cos(a) * rx,
          y: cy + Math.sin(a) * ry - lift,
          size: o.size,
          hot: o.hot,
          link: o.link,
        };
      });

      ctx.lineWidth = 0.65;
      for (let i = 0; i < orbPos.length; i++) {
        const o = orbPos[i];
        const c = chPos[o.link];
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(c.x, c.y);
        ctx.strokeStyle = isLight ? 'rgba(28, 86, 118, 0.11)' : 'rgba(92, 214, 245, 0.10)';
        ctx.stroke();
      }

      for (let i = 0; i < chPos.length; i++) {
        const c = chPos[i];
        const s = c.size;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(c.x - s / 2, c.y - s / 2, s, s, s * 0.25);
        ctx.fillStyle = isLight ? 'rgba(148, 178, 198, 0.34)' : 'rgba(90, 166, 187, 0.08)';
        ctx.fill();
        ctx.strokeStyle = isLight ? 'rgba(255, 255, 255, 0.66)' : 'rgba(90, 166, 187, 0.42)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < orbPos.length; i++) {
        const o = orbPos[i];
        const haloR = o.size * (o.hot ? 6.2 : 4.2);
        const halo = ctx.createRadialGradient(o.x, o.y, 0.5, o.x, o.y, haloR);
        if (isLight) {
          halo.addColorStop(0, o.hot ? 'rgba(20, 151, 187, 0.40)' : 'rgba(20, 151, 187, 0.22)');
          halo.addColorStop(0.45, 'rgba(20, 151, 187, 0.11)');
          halo.addColorStop(1, 'rgba(20, 151, 187, 0)');
        } else {
          halo.addColorStop(0, o.hot ? 'rgba(25, 195, 240, 0.42)' : 'rgba(25, 195, 240, 0.22)');
          halo.addColorStop(0.45, 'rgba(25, 195, 240, 0.09)');
          halo.addColorStop(1, 'rgba(25, 195, 240, 0)');
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(o.x, o.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(o.x, o.y, o.size, 0, Math.PI * 2);
        if (isLight) {
          ctx.fillStyle = o.hot ? 'rgba(0, 119, 178, 0.78)' : 'rgba(102, 133, 152, 0.46)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        } else {
          ctx.fillStyle = o.hot ? 'rgba(25, 195, 240, 0.58)' : 'rgba(90, 143, 159, 0.36)';
          ctx.fill();
          ctx.strokeStyle = o.hot ? 'rgba(164, 238, 255, 0.85)' : 'rgba(145, 166, 178, 0.55)';
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }

    resize();
    window.addEventListener('resize', resize);

    if (reducedMotion) {
      render(0);
      return;
    }

    const start = performance.now();
    function loop(now) {
      render(Math.max(0, (now - start) * 0.001));
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  function syncThemeImages(mode) {
    document.querySelectorAll('img[data-dark-src][data-light-src]').forEach((img) => {
      const want = mode === 'light' ? img.getAttribute('data-light-src') : img.getAttribute('data-dark-src');
      if (want && img.getAttribute('src') !== want) {
        img.setAttribute('src', want);
      }
    });
  }

  function initMercuryChrome() {
    const cur = resolvePreferredTheme();
    if (document.documentElement.getAttribute('data-mode') !== cur) {
      document.documentElement.setAttribute('data-mode', cur);
    }
    const btn = document.getElementById('theme-toggle-btn');
    syncThemeButton(btn, cur);
    syncThemeImages(cur);
    if (btn && !btn.dataset.mercuryBound) {
      btn.dataset.mercuryBound = '1';
      btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
        applyTheme(next);
      });
    }

    if (window.matchMedia && !window.__mercurySchemeBound) {
      window.__mercurySchemeBound = true;
      const mq = window.matchMedia('(prefers-color-scheme: light)');
      const onSchemeChange = (e) => {
        if (!readStoredTheme()) {
          setThemeDom(e.matches ? 'light' : 'dark');
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onSchemeChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(onSchemeChange);
      }
    }

    document.querySelectorAll('.copy-btn').forEach((copyBtn) => {
      if (copyBtn.dataset.mercuryBound) return;
      copyBtn.dataset.mercuryBound = '1';
      copyBtn.addEventListener('click', async () => {
        const wrap = copyBtn.closest('.code-copy-wrap');
        const targetId = copyBtn.getAttribute('data-copy-target');
        const pre = targetId ? document.getElementById(targetId) : wrap && wrap.querySelector('pre');
        if (!pre) return;
        const text = pre.textContent || '';
        try {
          await navigator.clipboard.writeText(text.trim());
          const prev = copyBtn.textContent;
          copyBtn.textContent = 'Copied';
          setTimeout(() => {
            copyBtn.textContent = prev || 'Copy';
          }, 1400);
        } catch (_) {
          copyBtn.textContent = 'Select';
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
          }, 1400);
        }
      });
    });

    initHudVeil();
    initPointerLight();
    initAmbientWorld();
    GlassRims.observeAll();

    new MutationObserver(() => {
      const mode = document.documentElement.getAttribute('data-mode') || 'dark';
      syncThemeButton(document.getElementById('theme-toggle-btn'), mode);
      syncThemeImages(mode);
      GlassRims.observeAll();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    });
  }

  window.MercurySite = { applyTheme, initMercuryChrome, refreshGlassRims: GlassRims.observeAll };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMercuryChrome);
  } else {
    initMercuryChrome();
  }
})();
