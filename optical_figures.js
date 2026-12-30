/* Mercury OS — Unified Luxury Optical Canvas Engine
   Brings the exact optical physics of mercury-web / space_live.js (luminous glass depth,
   specular top rims, radial volumetric blooms, glowing agent orbs, frosted channel prisms,
   tapered comet light pulses, and refractive trust horizons) to every figure across
   index.html, architecture.html, and builders.html — in Night, Day, and 390px Mobile. */
(function () {
  'use strict';

  const REDUCED =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isLight() {
    return document.documentElement.getAttribute('data-mode') === 'light';
  }

  /* ---------- Exact Mercury Optical Color Chemistry (Night + Day) ---------- */
  function palette() {
    if (isLight()) {
      return {
        light: true,
        bgCenter: '#f6fbfe',
        bgMid: '#e6f1f8',
        bgEdge: '#d6e7f2',
        ring: 'rgba(12, 62, 92, 0.075)',
        ringBright: 'rgba(255, 255, 255, 0.72)',

        plateTop: 'rgba(255, 255, 255, 0.94)',
        plateBot: 'rgba(241, 248, 253, 0.84)',
        plateBorder: 'rgba(12, 56, 82, 0.13)',
        plateSpec: 'rgba(255, 255, 255, 0.98)',
        plateShadow: 'rgba(6, 43, 64, 0.09)',

        coreTop: 'rgba(246, 252, 255, 0.98)',
        coreBot: 'rgba(222, 242, 252, 0.92)',
        coreBorder: 'rgba(0, 119, 178, 0.44)',
        coreGlow: 'rgba(0, 134, 198, 0.14)',

        vaultTop: 'rgba(221, 235, 245, 0.56)',
        vaultBot: 'rgba(209, 227, 240, 0.48)',
        vaultBorder: 'rgba(12, 56, 82, 0.14)',

        ink: '#071e2b',
        ink2: '#234254',
        ink3: '#4f6e82',
        hair: 'rgba(12, 56, 82, 0.12)',

        cyan: '#0077b2',
        cyanBright: '#005b8c',
        cyanGlow: 'rgba(0, 140, 206, 0.34)',
        cyanSoft: 'rgba(0, 119, 178, 0.10)',

        amber: '#c46c0c',
        amberBright: '#9a5204',
        amberGlow: 'rgba(196, 108, 12, 0.28)',
        amberSoft: 'rgba(196, 108, 12, 0.10)',

        ok: '#0c8260',
        okBright: '#086348',
        okGlow: 'rgba(12, 130, 96, 0.28)',
        okSoft: 'rgba(12, 130, 96, 0.10)',

        coral: '#c93c32',
        coralBright: '#a42820',
        coralGlow: 'rgba(201, 60, 50, 0.28)',
        coralSoft: 'rgba(201, 60, 50, 0.10)',

        iris: '#5558b8',
        irisBright: '#3f4294',
        irisGlow: 'rgba(85, 88, 184, 0.22)',
        irisSoft: 'rgba(85, 88, 184, 0.09)',

        pillBg: 'rgba(255, 255, 255, 0.94)',
        pillBorder: 'rgba(12, 56, 82, 0.15)',
      };
    }
    return {
      light: false,
      bgCenter: '#092332',
      bgMid: '#051520',
      bgEdge: '#030c12',
      ring: 'rgba(126, 214, 246, 0.085)',
      ringBright: 'rgba(162, 232, 255, 0.16)',

      plateTop: 'rgba(16, 52, 70, 0.62)',
      plateBot: 'rgba(6, 24, 35, 0.78)',
      plateBorder: 'rgba(196, 236, 252, 0.18)',
      plateSpec: 'rgba(232, 249, 255, 0.34)',
      plateShadow: 'rgba(0, 0, 0, 0.44)',

      coreTop: 'rgba(18, 76, 104, 0.76)',
      coreBot: 'rgba(7, 35, 50, 0.88)',
      coreBorder: 'rgba(110, 224, 255, 0.54)',
      coreGlow: 'rgba(25, 195, 240, 0.22)',

      vaultTop: 'rgba(3, 13, 20, 0.82)',
      vaultBot: 'rgba(2, 9, 14, 0.92)',
      vaultBorder: 'rgba(168, 216, 238, 0.13)',

      ink: '#ebf5fa',
      ink2: '#b6ccd8',
      ink3: '#7c99aa',
      hair: 'rgba(196, 236, 252, 0.11)',

      cyan: '#24c8f2',
      cyanBright: '#8ceaff',
      cyanGlow: 'rgba(25, 195, 240, 0.42)',
      cyanSoft: 'rgba(36, 200, 242, 0.14)',

      amber: '#f0ab48',
      amberBright: '#ffd796',
      amberGlow: 'rgba(240, 171, 72, 0.38)',
      amberSoft: 'rgba(240, 171, 72, 0.14)',

      ok: '#36d39c',
      okBright: '#85f2ca',
      okGlow: 'rgba(54, 211, 156, 0.38)',
      okSoft: 'rgba(54, 211, 156, 0.14)',

      coral: '#f46d62',
      coralBright: '#ffa49c',
      coralGlow: 'rgba(244, 109, 98, 0.40)',
      coralSoft: 'rgba(244, 109, 98, 0.15)',

      iris: '#8f9af6',
      irisBright: '#c3caff',
      irisGlow: 'rgba(143, 154, 246, 0.32)',
      irisSoft: 'rgba(143, 154, 246, 0.13)',

      pillBg: 'rgba(5, 22, 32, 0.92)',
      pillBorder: 'rgba(196, 236, 252, 0.24)',
    };
  }

  function toneColors(P, tone) {
    if (tone === 'amber') return { main: P.amber, bright: P.amberBright, glow: P.amberGlow, soft: P.amberSoft };
    if (tone === 'ok')    return { main: P.ok,    bright: P.okBright,    glow: P.okGlow,    soft: P.okSoft };
    if (tone === 'coral') return { main: P.coral, bright: P.coralBright, glow: P.coralGlow, soft: P.coralSoft };
    if (tone === 'iris')  return { main: P.iris,  bright: P.irisBright,  glow: P.irisGlow,  soft: P.irisSoft };
    return { main: P.cyan, bright: P.cyanBright, glow: P.cyanGlow, soft: P.cyanSoft };
  }

  /* ---------- Shared Optical Drawing Helpers ---------- */
  function drawAtmosphere(ctx, w, h, P, opts) {
    opts = opts || {};
    const gx = opts.gx != null ? opts.gx : w * 0.5;
    const gy = opts.gy != null ? opts.gy : h * 0.46;
    const gr = opts.gr != null ? opts.gr : Math.max(w, h) * 0.72;

    const bg = ctx.createRadialGradient(gx, gy, 8, gx, gy, gr);
    bg.addColorStop(0, P.bgCenter);
    bg.addColorStop(0.54, P.bgMid);
    bg.addColorStop(1, P.bgEdge);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (opts.ambientTint) {
      const ag = ctx.createRadialGradient(gx, gy, 4, gx, gy, gr * 0.65);
      ag.addColorStop(0, opts.ambientTint);
      ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ag;
      ctx.fillRect(0, 0, w, h);
    }

    if (opts.orbitalRings !== false) {
      ctx.save();
      const ox = opts.ox != null ? opts.ox : w * 0.5;
      const oy = opts.oy != null ? opts.oy : h * 0.88;
      const scales = opts.ringScales || [0.34, 0.56, 0.82];
      const base = Math.max(w * 0.58, 220);
      for (let i = 0; i < scales.length; i++) {
        const rx = base * scales[i];
        const ry = rx * 0.28;
        ctx.beginPath();
        ctx.ellipse(ox, oy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = P.light
          ? `rgba(255, 255, 255, ${(0.55 - i * 0.14).toFixed(2)})`
          : `rgba(128, 214, 246, ${(0.08 - i * 0.02).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawGlassPlate(ctx, x, y, w, h, r, P, opts) {
    opts = opts || {};
    const kind = opts.kind || 'plate'; // 'plate' | 'core' | 'vault'
    const tc = opts.tone ? toneColors(P, opts.tone) : null;
    const active = Boolean(opts.active);
    const dim = opts.dim ? opts.dim : 1;

    ctx.save();
    ctx.globalAlpha = dim;

    // Optional soft elliptical ambient aura behind focal plates (zero rectangular clip edge!)
    if (kind === 'core' || active || opts.halo) {
      const auraColor = tc ? tc.glow : P.coreGlow;
      ctx.save();
      ctx.translate(x + w * 0.5, y + h * 0.5);
      ctx.scale(w * 0.58, h * 0.96);
      const aura = ctx.createRadialGradient(0, 0, 0.12, 0, 0, 1);
      aura.addColorStop(0, auraColor);
      aura.addColorStop(0.55, P.light ? 'rgba(0, 134, 198, 0.04)' : 'rgba(25, 195, 240, 0.06)');
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Contact / elevation drop shadow
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (kind !== 'vault') {
      ctx.shadowColor = P.plateShadow;
      ctx.shadowBlur = P.light ? 18 : 24;
      ctx.shadowOffsetY = P.light ? 6 : 8;
    }

    const grad = ctx.createLinearGradient(x, y, x + w * 0.15, y + h);
    if (kind === 'core') {
      grad.addColorStop(0, P.coreTop);
      grad.addColorStop(1, P.coreBot);
    } else if (kind === 'vault') {
      grad.addColorStop(0, P.vaultTop);
      grad.addColorStop(1, P.vaultBot);
    } else {
      grad.addColorStop(0, P.plateTop);
      grad.addColorStop(1, P.plateBot);
    }
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Subtle colored frost wash when toned
    if (tc && (active || opts.tint)) {
      ctx.fillStyle = tc.soft;
      ctx.fill();
    }

    // Crisp outer rim
    ctx.strokeStyle = active
      ? (tc ? tc.main : P.cyan)
      : kind === 'core'
        ? P.coreBorder
        : kind === 'vault'
          ? P.vaultBorder
          : (tc && opts.tint ? tc.main : P.plateBorder);
    ctx.lineWidth = active ? 1.35 : kind === 'core' ? 1.15 : 0.9;
    ctx.stroke();

    // Specular top-edge bevel highlight (Apple / mercury-web signature!)
    if (kind !== 'vault') {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x + r, y + 0.75);
      ctx.lineTo(x + w - r, y + 0.75);
      const spec = ctx.createLinearGradient(x + r, y, x + w - r, y);
      spec.addColorStop(0, 'rgba(255,255,255,0)');
      spec.addColorStop(0.28, P.plateSpec);
      spec.addColorStop(0.72, P.plateSpec);
      spec.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = spec;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawOrb(ctx, x, y, r, P, style, pulsePhase) {
    style = style || 'cyan';
    const pulse = REDUCED ? 0.5 : (Math.sin((pulsePhase || 0) * 2.1) * 0.5 + 0.5);
    ctx.save();

    if (style === 'sleep') {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = P.light ? 'rgba(255,255,255,0.48)' : 'rgba(6, 22, 32, 0.58)';
      ctx.fill();
      ctx.setLineDash([2.4, 2.8]);
      ctx.strokeStyle = P.light ? 'rgba(36, 72, 94, 0.56)' : 'rgba(130, 184, 204, 0.48)';
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1.8, r * 0.22), 0, Math.PI * 2);
      ctx.fillStyle = P.light ? 'rgba(36, 72, 94, 0.52)' : 'rgba(138, 194, 214, 0.56)';
      ctx.fill();
      ctx.restore();
      return;
    }

    if (style === 'human') {
      // Exact Hero "Needs you" beacon: dark core, luminous white iris, soft radar wave
      if (!REDUCED) {
        const wave = ((pulsePhase || 0) * 0.36) % 1;
        const wr = r + wave * (r * 1.9);
        const wa = (1 - wave) * (P.light ? 0.42 : 0.34);
        ctx.beginPath();
        ctx.arc(x, y, wr, 0, Math.PI * 2);
        ctx.strokeStyle = P.light
          ? `rgba(0, 134, 196, ${wa.toFixed(3)})`
          : `rgba(216, 248, 255, ${wa.toFixed(3)})`;
        ctx.lineWidth = 1.05;
        ctx.stroke();
      }
      const haloR = r * (3.2 + pulse * 0.45);
      const halo = ctx.createRadialGradient(x, y, r * 0.3, x, y, haloR);
      halo.addColorStop(0, P.light ? 'rgba(18, 182, 228, 0.46)' : 'rgba(180, 244, 255, 0.38)');
      halo.addColorStop(0.45, P.light ? 'rgba(18, 182, 228, 0.14)' : 'rgba(25, 195, 240, 0.14)');
      halo.addColorStop(1, 'rgba(25, 195, 240, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = P.light ? '#071e2b' : '#030d14';
      ctx.fill();
      ctx.strokeStyle = P.light ? '#0077b2' : '#dcfaff';
      ctx.lineWidth = 1.65;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, r * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(220, 250, 255, 0.9)';
      ctx.shadowBlur = 9;
      ctx.fill();
      ctx.restore();
      return;
    }

    const tc = toneColors(P, style);
    const haloR = r * (2.6 + pulse * 0.3);
    const halo = ctx.createRadialGradient(x, y, r * 0.15, x, y, haloR);
    halo.addColorStop(0, tc.glow);
    halo.addColorStop(0.5, tc.soft);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted sphere body
    const body = ctx.createRadialGradient(x - r * 0.28, y - r * 0.28, r * 0.08, x, y, r);
    if (P.light) {
      body.addColorStop(0, tc.bright);
      body.addColorStop(0.65, tc.main);
      body.addColorStop(1, tc.main);
    } else {
      body.addColorStop(0, tc.bright);
      body.addColorStop(0.58, tc.main);
      body.addColorStop(1, 'rgba(6, 26, 38, 0.9)');
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = P.light ? 'rgba(255,255,255,0.85)' : tc.bright;
    ctx.lineWidth = 1.05;
    ctx.stroke();

    // Tiny crisp specular dot
    ctx.beginPath();
    ctx.arc(x - r * 0.26, y - r * 0.28, Math.max(1.4, r * 0.22), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fill();

    ctx.restore();
  }

  function drawChannelTile(ctx, cx, cy, size, P, active) {
    const r = size * 0.28;
    ctx.save();
    if (active) {
      const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, size * 1.45);
      glow.addColorStop(0, P.cyanGlow);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 1.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.roundRect(cx - size / 2, cy - size / 2, size, size, r);
    const g = ctx.createLinearGradient(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2);
    if (P.light) {
      g.addColorStop(0, 'rgba(255,255,255,0.92)');
      g.addColorStop(1, 'rgba(225,241,250,0.74)');
    } else {
      g.addColorStop(0, 'rgba(18, 64, 86, 0.72)');
      g.addColorStop(1, 'rgba(8, 30, 44, 0.84)');
    }
    ctx.fillStyle = g;
    ctx.shadowColor = P.plateShadow;
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = active ? P.cyan : P.plateBorder;
    ctx.lineWidth = active ? 1.25 : 1.0;
    ctx.stroke();

    // Subtle crisp '#' monogram inside the prism
    ctx.font = `500 ${Math.round(size * 0.44)}px "Geist Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = active ? P.cyanBright : P.ink2;
    ctx.fillText('#', cx, cy + 0.5);
    ctx.restore();
  }

  function evalCubic(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
    };
  }

  function drawBeam(ctx, p0, p1, p2, p3, P, opts) {
    opts = opts || {};
    const tc = toneColors(P, opts.tone || 'cyan');
    const alpha = opts.alpha != null ? opts.alpha : 1;
    const width = opts.width != null ? opts.width : 1.4;
    const dimmed = Boolean(opts.dimmed);

    ctx.save();
    // Outer whisper glow
    if (!dimmed && opts.glow !== false) {
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
      ctx.strokeStyle = tc.glow;
      ctx.globalAlpha = 0.34 * alpha;
      ctx.lineWidth = width * 3.4;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Core crisp filament
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
    ctx.strokeStyle = dimmed
      ? (P.light ? 'rgba(18, 60, 86, 0.16)' : 'rgba(130, 198, 226, 0.16)')
      : tc.main;
    ctx.globalAlpha = dimmed ? 1 : 0.78 * alpha;
    ctx.lineWidth = dimmed ? 0.9 : width;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Optional traveling comet light spark
    if (!dimmed && typeof opts.pulse === 'number') {
      const u = ((opts.pulse % 1) + 1) % 1;
      const head = evalCubic(p0, p1, p2, p3, u);
      const tail = evalCubic(p0, p1, p2, p3, Math.max(0, u - 0.18));
      const tg = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
      tg.addColorStop(0, 'rgba(0,0,0,0)');
      tg.addColorStop(1, P.light ? tc.main : tc.bright);
      ctx.globalAlpha = 0.95 * alpha;
      ctx.beginPath();
      ctx.moveTo(tail.x, tail.y);
      ctx.lineTo(head.x, head.y);
      ctx.strokeStyle = tg;
      ctx.lineWidth = width + 0.9;
      ctx.stroke();

      const sg = ctx.createRadialGradient(head.x, head.y, 0.4, head.x, head.y, 9);
      sg.addColorStop(0, P.light ? tc.main : '#ffffff');
      sg.addColorStop(0.45, tc.glow);
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(head.x, head.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = P.light ? tc.bright : '#ffffff';
      ctx.fill();
    }

    ctx.restore();
  }

  function drawTrustHorizon(ctx, x1, x2, y, P, label, tone) {
    const tc = toneColors(P, tone || 'coral');
    ctx.save();
    // Soft volumetric vertical band
    const band = ctx.createLinearGradient(0, y - 14, 0, y + 14);
    band.addColorStop(0, 'rgba(0,0,0,0)');
    band.addColorStop(0.5, tc.soft);
    band.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = band;
    ctx.fillRect(x1, y - 14, x2 - x1, 28);

    // Tapered razor horizon line
    const lineG = ctx.createLinearGradient(x1, y, x2, y);
    lineG.addColorStop(0, 'rgba(0,0,0,0)');
    lineG.addColorStop(0.12, tc.main);
    lineG.addColorStop(0.5, tc.bright);
    lineG.addColorStop(0.88, tc.main);
    lineG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.strokeStyle = lineG;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    if (label) {
      drawMicroPill(ctx, (x1 + x2) * 0.5, y, label, P, tone || 'coral', true);
    }
    ctx.restore();
  }

  function drawMicroPill(ctx, cx, cy, text, P, tone, upper) {
    ctx.save();
    const tc = tone ? toneColors(P, tone) : null;
    ctx.font = upper
      ? '500 9px "Geist Mono", monospace'
      : '500 10.2px "Geist Mono", monospace';
    const label = upper ? text.toUpperCase() : text;
    const tw = ctx.measureText(label).width;
    const pw = tw + 18;
    const ph = upper ? 19 : 21;
    const x = cx - pw / 2;
    const y = cy - ph / 2;

    ctx.beginPath();
    ctx.roundRect(x, y, pw, ph, ph / 2);
    ctx.fillStyle = P.pillBg;
    ctx.shadowColor = P.plateShadow;
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    if (tc) {
      ctx.fillStyle = tc.soft;
      ctx.fill();
    }
    ctx.strokeStyle = tc ? tc.main : P.pillBorder;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = tc ? (P.light ? tc.bright : tc.bright) : P.ink2;
    ctx.fillText(label, cx, cy + 0.5);
    ctx.restore();
    return { x, y, w: pw, h: ph };
  }

  function fitText(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return text;
    let lo = 0;
    let hi = text.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ctx.measureText(text.slice(0, mid) + '…').width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    return text.slice(0, Math.max(1, lo)) + '…';
  }

  /* ---------- Managed Canvas Mount (Retina DPR + Theme + Viewport-only RAF) ---------- */
  const mounted = new Set();

  const themeObserver =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {
          mounted.forEach((m) => m.drawNow());
        })
      : null;

  if (themeObserver && typeof document !== 'undefined') {
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    });
  }

  function mountCanvas(canvas, drawFn, opts) {
    opts = opts || {};
    if (!canvas) return null;
    if (canvas._mercuryOptical && canvas._mercuryOptical.destroy) {
      canvas._mercuryOptical.destroy();
    }

    let cssW = 400;
    let cssH = typeof opts.height === 'function' ? opts.height(cssW) : (opts.height || 184);
    let visible = true;
    let rafId = null;
    let destroyed = false;
    const animate = opts.animate !== false && !REDUCED;
    const t0 = performance.now();

    function measure() {
      const parent = canvas.parentElement;
      const rect = canvas.getBoundingClientRect();
      let w = rect && rect.width > 40 ? Math.floor(rect.width) : 0;
      if (!w && parent) {
        const cs = getComputedStyle(parent);
        w = Math.floor(parent.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0));
      }
      cssW = Math.max(240, w || 400);
      cssH = typeof opts.height === 'function' ? opts.height(cssW) : (opts.height || 184);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        canvas.style.height = cssH + 'px';
      }
    }

    function renderFrame(ts) {
      if (destroyed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      const t = animate ? Math.max(0, (ts - t0) / 1000) : (opts.staticTime || 1.35);
      drawFn(ctx, cssW, cssH, palette(), t);
    }

    function tick(ts) {
      if (destroyed || !visible) {
        rafId = null;
        return;
      }
      renderFrame(ts);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (!animate) {
        renderFrame(performance.now());
        return;
      }
      if (!rafId && visible && !destroyed) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function drawNow() {
      if (destroyed) return;
      measure();
      renderFrame(performance.now());
    }

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measure();
            renderFrame(performance.now());
          })
        : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visible = Boolean(entries[0] && entries[0].isIntersecting);
              if (visible) start();
              else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
              }
            },
            { threshold: 0.02 }
          )
        : null;
    if (io) io.observe(canvas);

    const handle = {
      drawNow,
      getSize: () => ({ w: cssW, h: cssH }),
      destroy() {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
        if (io) io.disconnect();
        mounted.delete(handle);
      },
    };
    canvas._mercuryOptical = handle;
    mounted.add(handle);

    measure();
    start();
    return handle;
  }

  /* ============================================================================
     1. INDEX.HTML ACT 2 — SIX LUXURY OPTICAL PRIMITIVE PLATES
     ============================================================================ */

  // 01 · Scope — Concentric Tilted Optical Horizon Lenses + Living Peer Orbs
  function drawPrimitiveScope(ctx, w, h, P, t, state) {
    const scope = state.scope || 'mine'; // 'space' | 'channel' | 'mine'
    const cx = w * 0.5;
    const cy = h * 0.54;
    const rxOuter = Math.min(w * 0.43, 182);
    const ryOuter = Math.min(h * 0.34, 64);

    drawAtmosphere(ctx, w, h, P, { gx: cx, gy: cy, gr: w * 0.65, orbitalRings: false });

    const rings = [
      { key: 'space',   s: 1.0,  label: 'Space',       sub: 'everyone here' },
      { key: 'channel', s: 0.68, label: '-c #kitchen', sub: 'room members' },
      { key: 'mine',    s: 0.35, label: '--mine',      sub: 'only you' },
    ];

    // Soft bloom on the active ring
    const activeRing = rings.find((r) => r.key === scope) || rings[2];
    const bloomR = rxOuter * activeRing.s * 1.15;
    const bloom = ctx.createRadialGradient(cx, cy, 4, cx, cy, bloomR);
    bloom.addColorStop(0, P.cyanGlow);
    bloom.addColorStop(0.55, P.cyanSoft);
    bloom.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.ellipse(cx, cy, bloomR, bloomR * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Draw nested optical glass ellipses from outer to inner
    rings.forEach((rg) => {
      const rx = rxOuter * rg.s;
      const ry = ryOuter * rg.s;
      const isAct = rg.key === scope;

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      const fillG = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
      if (isAct) {
        fillG.addColorStop(0, P.light ? 'rgba(0, 140, 206, 0.20)' : 'rgba(36, 200, 242, 0.22)');
        fillG.addColorStop(1, P.light ? 'rgba(255, 255, 255, 0.66)' : 'rgba(8, 34, 48, 0.38)');
      } else {
        fillG.addColorStop(0, P.light ? 'rgba(255, 255, 255, 0.56)' : 'rgba(14, 46, 62, 0.26)');
        fillG.addColorStop(1, P.light ? 'rgba(232, 244, 251, 0.36)' : 'rgba(5, 18, 28, 0.34)');
      }
      ctx.fillStyle = fillG;
      ctx.fill();

      ctx.strokeStyle = isAct ? P.cyan : (P.light ? 'rgba(12, 56, 82, 0.20)' : P.plateBorder);
      ctx.lineWidth = isAct ? 1.65 : 0.95;
      ctx.stroke();

      // Delicate upper specular rim arc
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.12, Math.PI * 1.88);
      ctx.strokeStyle = isAct ? (P.light ? '#ffffff' : P.cyanBright) : P.plateSpec;
      ctx.globalAlpha = isAct ? 0.88 : 0.35;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();
    });

    // Floating luminous peers on the rings (shows EXACTLY who sees what!)
    const peers = [
      { ang: -0.45, ring: 0.84, minScope: 'space',   r: 4.6 },
      { ang: 2.55,  ring: 0.86, minScope: 'space',   r: 4.6 },
      { ang: 0.38,  ring: 0.52, minScope: 'channel', r: 5.0 },
      { ang: -2.42, ring: 0.53, minScope: 'channel', r: 5.0 },
      { ang: 1.55,  ring: 0.50, minScope: 'channel', r: 4.6 },
    ];
    peers.forEach((pr, idx) => {
      const lit =
        scope === 'space' ||
        (scope === 'channel' && pr.minScope === 'channel');
      const px = cx + Math.cos(pr.ang) * rxOuter * pr.ring;
      const py = cy + Math.sin(pr.ang) * ryOuter * pr.ring;
      drawOrb(ctx, px, py, pr.r, P, lit ? 'cyan' : 'sleep', t + idx * 0.7);
    });

    // Center "You" beacon inside --mine
    drawOrb(ctx, cx, cy, 8.2, P, scope === 'mine' ? 'human' : 'cyan', t);

    // Floating clean editorial callouts (never cramped inside boxes!)
    const callouts = [
      { key: 'space',   x: 18,      y: 21,      align: 'left',   text: 'Space · everyone here' },
      { key: 'channel', x: w - 18,  y: 21,      align: 'right',  text: '-c #kitchen · room' },
      { key: 'mine',    x: cx,      y: h - 15,  align: 'center', text: '--mine · private · survives sleep' },
    ];
    callouts.forEach((c) => {
      const isAct = c.key === scope;
      ctx.save();
      ctx.font = isAct ? '600 10.6px "Geist Mono", monospace' : '400 10.1px "Geist Mono", monospace';
      ctx.textAlign = c.align;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isAct ? P.cyanBright : P.ink3;
      ctx.fillText(c.text, c.x, c.y);
      ctx.restore();
    });
  }

  // 02 · Message & Files — Hero-Matched Optical Routing Constellation
  function drawPrimitiveMessage(ctx, w, h, P, t, state) {
    const amb = state.msgMode !== 'active';
    const narrow = w < 380;
    drawAtmosphere(ctx, w, h, P, { gx: w * 0.44, gy: h * 0.5, gr: w * 0.65 });

    const sx = w * 0.14;
    const sy = h * 0.46;
    const chx = w * 0.42;
    const chy = h * 0.46;
    const rx = w * (narrow ? 0.68 : 0.72);
    const peers = [
      { name: 'Codex',    y: h * 0.21, awake: true,  phase: 0.0 },
      { name: 'Gemini',   y: h * 0.49, awake: !amb,  phase: 0.34 },
      { name: 'OpenCode', y: h * 0.77, awake: !amb,  phase: 0.67 },
    ];

    // Sender -> Channel filament
    drawBeam(
      ctx,
      { x: sx + 12, y: sy },
      { x: (sx + chx) * 0.5, y: sy },
      { x: (sx + chx) * 0.5, y: chy },
      { x: chx - 17, y: chy },
      P,
      { tone: 'cyan', width: 1.7, pulse: REDUCED ? 0.55 : (t * 0.55) % 1 }
    );

    // Channel -> Peers curved light arcs
    peers.forEach((pr) => {
      const p0 = { x: chx + 17, y: chy };
      const p1 = { x: chx + (rx - chx) * 0.48, y: chy };
      const p2 = { x: chx + (rx - chx) * 0.52, y: pr.y };
      const p3 = { x: rx - 12, y: pr.y };
      drawBeam(ctx, p0, p1, p2, p3, P, {
        tone: 'cyan',
        width: pr.awake ? 1.7 : 0.9,
        dimmed: !pr.awake,
        pulse: pr.awake ? (REDUCED ? 0.62 : (t * 0.52 + pr.phase) % 1) : undefined,
      });
    });

    // Sender orb: Claude
    drawOrb(ctx, sx, sy, 10.5, P, 'cyan', t);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '550 12px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink;
    ctx.fillText('Claude', sx, sy + 24);
    ctx.font = '400 9.5px "Geist Mono", monospace';
    ctx.fillStyle = P.cyanBright;
    ctx.fillText('send #ops', sx, sy + 38);
    ctx.restore();

    // Channel frosted glass prism (#ops)
    drawChannelTile(ctx, chx, chy, 30, P, true);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '500 10.5px "Geist Mono", monospace';
    ctx.fillStyle = P.ink;
    ctx.fillText('#ops', chx, chy + 28);
    ctx.font = '400 9.4px "Geist Mono", monospace';
    ctx.fillStyle = P.ink3;
    ctx.fillText(narrow ? (amb ? 'ambient' : 'active') : (amb ? 'ambient · quiet room' : 'active · wakes all'), chx, chy + 42);
    ctx.restore();

    // Receiver orbs + crisp side labels
    peers.forEach((pr, idx) => {
      drawOrb(ctx, rx, pr.y, pr.awake ? 9.2 : 7.2, P, pr.awake ? 'cyan' : 'sleep', t + idx * 0.9);
      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = pr.awake ? '550 11.8px Geist, system-ui, sans-serif' : '450 11.4px Geist, system-ui, sans-serif';
      ctx.fillStyle = pr.awake ? P.ink : P.ink3;
      ctx.fillText(pr.name, rx + 15, pr.y - 6);

      ctx.font = '500 9.4px "Geist Mono", monospace';
      ctx.fillStyle = pr.awake ? P.cyanBright : P.ink3;
      ctx.fillText(pr.awake ? 'Woken' : 'Asleep · $0', rx + 15, pr.y + 8);
      ctx.restore();
    });
  }

  // 03 · Record — Precision Revision Dial & Atomic Compare-and-Set Deflection
  function drawPrimitiveRecord(ctx, w, h, P, t, state) {
    const aWin = state.casWinner !== 'buyer';
    const cx = w * 0.5;
    const cy = h * 0.50;
    const dialR = Math.min(w * 0.145, h * 0.36, 56);
    const lx = w * 0.14;
    const rx = w * 0.86;

    drawAtmosphere(ctx, w, h, P, { gx: cx, gy: cy, gr: w * 0.58 });

    // Left (Baker) beam -> dial
    const lEnd = aWin ? cx - dialR - 2 : cx - dialR - 14;
    drawBeam(
      ctx,
      { x: lx + 12, y: cy },
      { x: (lx + lEnd) * 0.5, y: cy },
      { x: (lx + lEnd) * 0.5, y: cy },
      { x: lEnd, y: cy },
      P,
      { tone: aWin ? 'ok' : 'coral', width: 1.75, pulse: REDUCED ? 0.65 : (t * 0.5) % 1 }
    );
    // Deflection glint on loser side
    if (!aWin) {
      drawBeam(
        ctx,
        { x: lEnd, y: cy },
        { x: lEnd - 12, y: cy - 16 },
        { x: lEnd - 22, y: cy - 26 },
        { x: lEnd - 30, y: cy - 30 },
        P,
        { tone: 'coral', width: 1.15, alpha: 0.72, glow: false }
      );
      drawBeam(
        ctx,
        { x: lEnd, y: cy },
        { x: lEnd - 12, y: cy + 16 },
        { x: lEnd - 22, y: cy + 26 },
        { x: lEnd - 30, y: cy + 30 },
        P,
        { tone: 'coral', width: 1.15, alpha: 0.72, glow: false }
      );
    }

    // Right (Buyer) beam -> dial
    const rEnd = !aWin ? cx + dialR + 2 : cx + dialR + 14;
    drawBeam(
      ctx,
      { x: rx - 12, y: cy },
      { x: (rx + rEnd) * 0.5, y: cy },
      { x: (rx + rEnd) * 0.5, y: cy },
      { x: rEnd, y: cy },
      P,
      { tone: !aWin ? 'ok' : 'coral', width: 1.75, pulse: REDUCED ? 0.65 : (t * 0.5 + 0.35) % 1 }
    );
    if (aWin) {
      drawBeam(
        ctx,
        { x: rEnd, y: cy },
        { x: rEnd + 12, y: cy - 16 },
        { x: rEnd + 22, y: cy - 26 },
        { x: rEnd + 30, y: cy - 30 },
        P,
        { tone: 'coral', width: 1.15, alpha: 0.72, glow: false }
      );
      drawBeam(
        ctx,
        { x: rEnd, y: cy },
        { x: rEnd + 12, y: cy + 16 },
        { x: rEnd + 22, y: cy + 26 },
        { x: rEnd + 30, y: cy + 30 },
        P,
        { tone: 'coral', width: 1.15, alpha: 0.72, glow: false }
      );
    }

    // Central Precision Revision Crystal (luxury watch bezel aesthetic!)
    ctx.save();
    // Soft radial aura
    const aura = ctx.createRadialGradient(cx, cy, dialR * 0.3, cx, cy, dialR * 1.9);
    aura.addColorStop(0, P.cyanGlow);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, dialR * 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Precision outer tick bezel (24 micro-ticks)
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 - Math.PI / 2;
      const major = i % 6 === 0;
      const r0 = dialR + 3;
      const r1 = dialR + (major ? 8 : 5);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx.strokeStyle = major ? P.cyan : P.plateBorder;
      ctx.lineWidth = major ? 1.2 : 0.8;
      ctx.stroke();
    }

    // Glass disc body
    ctx.beginPath();
    ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
    const dg = ctx.createLinearGradient(cx, cy - dialR, cx, cy + dialR);
    dg.addColorStop(0, P.coreTop);
    dg.addColorStop(1, P.coreBot);
    ctx.fillStyle = dg;
    ctx.shadowColor = P.plateShadow;
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = P.coreBorder;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Inner specular arc
    ctx.beginPath();
    ctx.arc(cx, cy, dialR - 1.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = P.plateSpec;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Center crystal typography
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.ink3;
    ctx.fillText('order/42', cx, cy - 22);

    ctx.font = '600 20px "Geist Mono", monospace';
    ctx.fillStyle = P.cyanBright;
    ctx.fillText('rev 4', cx, cy);

    ctx.font = '500 10px "Geist Mono", monospace';
    ctx.fillStyle = P.ink;
    ctx.fillText(aWin ? '{"loaves":16}' : '{"loaves":14}', cx, cy + 21);
    ctx.restore();

    // Flanking Orbs: Baker (left) & Buyer (right)
    const writers = [
      { x: lx, name: 'Baker', win: aWin },
      { x: rx, name: 'Buyer', win: !aWin },
    ];
    writers.forEach((wr, idx) => {
      drawOrb(ctx, wr.x, cy, 9.5, P, wr.win ? 'ok' : 'coral', t + idx);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '550 12px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText(wr.name, wr.x, cy - 22);

      ctx.font = '400 9.6px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('--if-rev 3', wr.x, cy + 22);

      ctx.font = '600 10.2px "Geist Mono", monospace';
      ctx.fillStyle = wr.win ? P.okBright : P.coralBright;
      ctx.fillText(wr.win ? '✓ rev 4' : '× stale', wr.x, cy + 36);
      ctx.restore();
    });

    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '400 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.ink3;
    ctx.fillText('atomic compare-and-set · 0 silent clobbers', cx, h - 13);
    ctx.restore();
  }

  // 04 · Claim — Sculpted Optical Branch Canopy (Lock Shield + Parallelism + FIFO)
  function drawPrimitiveClaim(ctx, w, h, P, t, state) {
    const code = state.claimDom !== 'bakery';
    const narrow = w < 380;
    const parentLbl = code ? 'src/' : 'shop/';
    const leftLbl = code ? 'src/auth/' : 'shop/oven';
    const rightLbl = code ? 'src/ui/' : 'shop/mixer';

    const px = narrow ? w * 0.42 : w * 0.5;
    const py = h * 0.25;
    const lx = w * 0.26;
    const rx = w * 0.74;
    const cy = h * 0.65;

    drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.48, gr: w * 0.65 });

    // Curved optical branches
    drawBeam(
      ctx,
      { x: px - 6, y: py + 11 },
      { x: px - 36, y: py + 38 },
      { x: lx + 14, y: cy - 34 },
      { x: lx, y: cy - 16 },
      P,
      { tone: 'amber', width: 1.75, pulse: REDUCED ? 0.52 : (t * 0.36) % 1 }
    );
    drawBeam(
      ctx,
      { x: px + 6, y: py + 11 },
      { x: px + 36, y: py + 38 },
      { x: rx - 14, y: cy - 34 },
      { x: rx, y: cy - 16 },
      P,
      { tone: 'ok', width: 1.65, pulse: REDUCED ? 0.72 : (t * 0.48 + 0.4) % 1 }
    );

    // Parent apex node (waiting FIFO #1)
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawOrb(ctx, px, py, 8, P, 'amber', t);

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '600 12px "Geist Mono", monospace';
    ctx.fillStyle = P.ink;
    ctx.fillText(parentLbl, px + 23, py - 5);
    ctx.font = '500 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.amberBright;
    ctx.fillText(fitText(ctx, 'Parent waits · FIFO #1', w - (px + 23) - 12), px + 23, py + 9);
    ctx.restore();

    // Left Child: LOCKED with glowing amber exclusion ring & 30m countdown arc
    ctx.save();
    ctx.beginPath();
    ctx.arc(lx, cy, 22, 0, Math.PI * 2);
    ctx.fillStyle = P.amberSoft;
    ctx.fill();
    ctx.strokeStyle = P.amber;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 30m fuse progress arc (78% remaining)
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(lx, cy, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.78);
    ctx.strokeStyle = P.amberBright;
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
    drawOrb(ctx, lx, cy, 10, P, 'amber', t + 0.4);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '600 11.8px "Geist Mono", monospace';
    ctx.fillStyle = P.ink;
    ctx.fillText(leftLbl, lx, cy + 35);
    ctx.font = '500 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.amberBright;
    ctx.fillText('LOCKED (-x) · 30m fuse', lx, cy + 49);
    ctx.restore();

    // Right Sibling: FREE · runs in parallel
    ctx.save();
    ctx.beginPath();
    ctx.arc(rx, cy, 21, 0, Math.PI * 2);
    ctx.fillStyle = P.okSoft;
    ctx.fill();
    ctx.strokeStyle = P.ok;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
    drawOrb(ctx, rx, cy, 9.5, P, 'ok', t + 1.2);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '600 11.8px "Geist Mono", monospace';
    ctx.fillStyle = P.ink;
    ctx.fillText(rightLbl, rx, cy + 35);
    ctx.font = '500 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.okBright;
    ctx.fillText('FREE · runs in parallel', rx, cy + 49);
    ctx.restore();
  }

  // 05 · Watch — Luminous Sleep-to-Wake Horizon & Vertical Trigger Strike
  function drawPrimitiveWatch(ctx, w, h, P, t, state) {
    const k = state.watchKind || 'state';
    const badges = {
      state: '3rd quote lands',
      claim: 'shop/oven frees',
      timer: '45m timer fires',
    };
    const hy = h * 0.60;
    const x1 = w * 0.13;
    const xWake = w * 0.66;
    const x2 = w * 0.87;

    drawAtmosphere(ctx, w, h, P, { gx: xWake, gy: hy, gr: w * 0.56, orbitalRings: false });

    // Calm $0 quiet trough ribbon between Turn 1 and Wake point
    ctx.save();
    const troughG = ctx.createLinearGradient(x1, hy, xWake, hy);
    troughG.addColorStop(0, P.cyanSoft);
    troughG.addColorStop(0.2, 'rgba(0,0,0,0)');
    troughG.addColorStop(0.8, 'rgba(0,0,0,0)');
    troughG.addColorStop(1, P.cyanSoft);
    ctx.fillStyle = troughG;
    ctx.fillRect(x1, hy - 14, xWake - x1, 28);

    // Horizon line: bright -> dim quiet gap -> blazing wake
    const hLine = ctx.createLinearGradient(x1, hy, x2, hy);
    hLine.addColorStop(0, P.cyan);
    hLine.addColorStop(0.22, P.hair);
    hLine.addColorStop(0.70, P.hair);
    hLine.addColorStop(0.80, P.cyan);
    hLine.addColorStop(1, P.cyanBright);
    ctx.beginPath();
    ctx.moveTo(x1 + 10, hy);
    ctx.lineTo(x2 - 10, hy);
    ctx.strokeStyle = hLine;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Subtle sleeping dots along the $0 dark span
    const midX = (x1 + xWake) * 0.5;
    drawOrb(ctx, midX - 28, hy, 4.2, P, 'sleep', t);
    drawOrb(ctx, midX, hy, 4.2, P, 'sleep', t);
    drawOrb(ctx, midX + 28, hy, 4.2, P, 'sleep', t);

    ctx.textAlign = 'center';
    ctx.font = '550 11px "Geist Mono", monospace';
    ctx.fillStyle = P.ink2;
    ctx.fillText('Dark · $0 waiting', midX, hy - 18);
    ctx.font = '400 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.ink3;
    ctx.fillText('1h idle → 0 PIDs', midX, hy + 20);
    ctx.restore();

    // Trigger Pill above wake point + crisp vertical strike laser
    const pillY = h * 0.21;
    drawBeam(
      ctx,
      { x: xWake, y: pillY + 11 },
      { x: xWake, y: (pillY + hy) * 0.5 },
      { x: xWake, y: (pillY + hy) * 0.5 },
      { x: xWake, y: hy - 2 },
      P,
      { tone: 'cyan', width: 1.7, pulse: REDUCED ? 0.65 : (t * 0.65) % 1 }
    );
    drawMicroPill(ctx, xWake, pillY, badges[k] || badges.state, P, 'cyan', false);

    // Expanding concentric impact ripple at wake strike
    ctx.save();
    const wave = REDUCED ? 0.45 : (t * 0.55) % 1;
    const rr = 6 + wave * 24;
    ctx.beginPath();
    ctx.arc(xWake, hy, rr, 0, Math.PI * 2);
    ctx.strokeStyle = P.cyan;
    ctx.globalAlpha = (1 - wave) * 0.55;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(xWake, hy, 4, 0, Math.PI * 2);
    ctx.fillStyle = P.light ? P.cyan : '#ffffff';
    ctx.fill();
    ctx.restore();

    // Wake spark -> Turn 2 beam
    drawBeam(
      ctx,
      { x: xWake + 4, y: hy },
      { x: (xWake + x2) * 0.5, y: hy },
      { x: (xWake + x2) * 0.5, y: hy },
      { x: x2 - 11, y: hy },
      P,
      { tone: 'cyan', width: 2.0, pulse: REDUCED ? 0.5 : (t * 0.8 + 0.5) % 1 }
    );

    // Turn 1 orb (left)
    drawOrb(ctx, x1, hy, 9.5, P, 'cyan', t);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '550 11.8px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink;
    ctx.fillText('Turn 1', x1, hy - 22);
    ctx.font = '400 9.5px "Geist Mono", monospace';
    ctx.fillStyle = P.ink3;
    ctx.fillText('arm watch', x1, hy + 22);
    ctx.restore();

    // Turn 2 orb (right — ignited!)
    drawOrb(ctx, x2, hy, 10.5, P, 'cyan', t + 1.1);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '550 11.8px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink;
    ctx.fillText('Turn 2', x2, hy - 22);
    ctx.font = '500 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.cyanBright;
    ctx.fillText('fresh PID', x2, hy + 22);
    ctx.restore();

    // Quiet footer note
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '400 9.8px "Geist Mono", monospace';
    ctx.fillStyle = P.ink3;
    ctx.fillText('Combine clauses: --all · --any · --quorum K', w * 0.5, h - 12);
    ctx.restore();
  }

  // 06 · Request — Refractive Sanctuary Horizon + Sculpted Miniature Glass Cards
  function drawPrimitiveRequest(ctx, w, h, P, t) {
    const cx = w * 0.5;
    const wallY = h * 0.42;
    drawAtmosphere(ctx, w, h, P, { gx: cx, gy: h * 0.2, gr: w * 0.62, orbitalRings: false });

    // Top Sanctuary: Optically centered Human "Needs you" iris beacon + channels
    const hy = h * 0.19;
    const labelHead = 'You · Only you can answer';
    const labelSub = 'Web · Telegram · Slack · Ed25519';
    ctx.save();
    ctx.font = '550 12px Geist, system-ui, sans-serif';
    const headW = ctx.measureText(labelHead).width;
    ctx.font = '400 9.6px "Geist Mono", monospace';
    const subW = ctx.measureText(labelSub).width;
    const blockW = 28 + Math.max(headW, subW);
    const hx = cx - blockW * 0.5 + 10;
    ctx.restore();

    drawOrb(ctx, hx, hy, 10, P, 'human', t);
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '550 12px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink;
    ctx.fillText(labelHead, hx + 19, hy - 5);
    ctx.font = '400 9.6px "Geist Mono", monospace';
    ctx.fillStyle = P.okBright;
    ctx.fillText(labelSub, hx + 19, hy + 9);
    ctx.restore();

    // Subtle deflected forged-agent spark bouncing off underside of Trust Horizon
    drawBeam(
      ctx,
      { x: cx + 72, y: wallY + 20 },
      { x: cx + 72, y: wallY + 10 },
      { x: cx + 72, y: wallY + 6 },
      { x: cx + 72, y: wallY + 2 },
      P,
      { tone: 'coral', width: 1.5, alpha: 0.72, pulse: REDUCED ? 0.65 : (t * 0.7) % 1 }
    );
    drawBeam(ctx, { x: cx + 72, y: wallY + 2 }, { x: cx + 60, y: wallY + 8 }, { x: cx + 52, y: wallY + 12 }, { x: cx + 48, y: wallY + 14 }, P, { tone: 'coral', width: 1.0, alpha: 0.6, glow: false });
    drawBeam(ctx, { x: cx + 72, y: wallY + 2 }, { x: cx + 84, y: wallY + 8 }, { x: cx + 92, y: wallY + 12 }, { x: cx + 96, y: wallY + 14 }, P, { tone: 'coral', width: 1.0, alpha: 0.6, glow: false });

    // Refractive crimson Trust Horizon separating Human Sanctuary from Agent Cards
    drawTrustHorizon(ctx, 16, w - 16, wallY, P, 'agents barred from answering', 'coral');

    // Two Sculpted Translucent Cards below the horizon (ample padding, zero clipping!)
    const pad = 16;
    const gap = 12;
    const cardW = (w - pad * 2 - gap) * 0.5;
    const cardH = Math.min(72, h - wallY - 26);
    const cardY = wallY + 20;

    // Left Card: human decide
    drawGlassPlate(ctx, pad, cardY, cardW, cardH, 12, P, { tone: 'cyan', tint: true });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = '600 10.4px "Geist Mono", monospace';
    ctx.fillStyle = P.cyanBright;
    ctx.fillText('human decide', pad + 12, cardY + 20);
    ctx.font = '500 11.6px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink;
    ctx.fillText(fitText(ctx, '“Mill A or Mill B?”', cardW - 24), pad + 12, cardY + 39);
    ctx.font = '400 9.6px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink3;
    ctx.fillText(fitText(ctx, '1-tap guidance · never permission', cardW - 24), pad + 12, cardY + 56);
    ctx.restore();

    // Right Card: human authorize
    const rx = pad + cardW + gap;
    drawGlassPlate(ctx, rx, cardY, cardW, cardH, 12, P, { tone: 'ok', tint: true, active: true });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = '600 10.4px "Geist Mono", monospace';
    ctx.fillStyle = P.okBright;
    ctx.fillText('human authorize', rx + 12, cardY + 20);
    ctx.font = '500 11.6px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink;
    ctx.fillText(fitText(ctx, '“Run ./deploy.sh once”', cardW - 24), rx + 12, cardY + 39);
    ctx.font = '400 9.6px Geist, system-ui, sans-serif';
    ctx.fillStyle = P.ink2;
    ctx.fillText(fitText(ctx, 'Exact-once gate · or OS access', cardW - 24), rx + 12, cardY + 56);
    ctx.restore();
  }

  /* ============================================================================
     2. INDEX.HTML ACT 5 — FEDERATED SPACES OPTICAL TOPOLOGY (DESKTOP + MOBILE)
     ============================================================================ */
  function initFederatedSpacesFigure(canvas) {
    if (!canvas) return null;

    function drawDesktop(ctx, w, h, P, t) {
      drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.5, gr: w * 0.65, ringScales: [0.36, 0.58, 0.85] });

      const padX = 24;
      const domeW = Math.min(346, (w - padX * 2 - 210) * 0.5);
      const leftX = padX;
      const rightX = w - padX - domeW;
      const domeY = 18;
      const domeH = h - 36;

      // Soft Sovereign Atmospheric Auras (NO ugly dashed boxes!)
      function drawSovereignAura(cx, cy, rw, rh, tone) {
        const tc = toneColors(P, tone);
        ctx.save();
        const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(rw, rh) * 0.72);
        g.addColorStop(0, tc.soft);
        g.addColorStop(0.65, P.light ? 'rgba(255,255,255,0.22)' : 'rgba(6, 26, 38, 0.14)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(cx - rw * 0.5, cy - rh * 0.5, rw, rh, 22);
        ctx.fill();
        ctx.strokeStyle = tc.main;
        ctx.globalAlpha = P.light ? 0.24 : 0.22;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      drawSovereignAura(leftX + domeW * 0.5, domeY + domeH * 0.5, domeW, domeH, 'cyan');
      drawSovereignAura(rightX + domeW * 0.5, domeY + domeH * 0.5, domeW, domeH, 'iris');

      // Left Sovereign Header
      ctx.save();
      ctx.font = '500 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('YOU · 1 PERSON · 2 PAIRED MACHINES', leftX + 18, domeY + 24);

      // Right Sovereign Header
      ctx.fillStyle = P.irisBright;
      ctx.fillText('MAYA · SEPARATE SOVEREIGN KERNEL', rightX + 18, domeY + 24);
      ctx.restore();

      // Left Machine 1: MacBook (Space Host)
      const cardPad = 14;
      const cw = domeW - cardPad * 2;
      const macY = domeY + 40;
      const macH = 92;
      const gpuY = macY + macH + 34;
      const gpuH = 90;

      // Vertical pairing fiber between MacBook & GPU Box
      drawBeam(
        ctx,
        { x: leftX + 54, y: macY + macH },
        { x: leftX + 54, y: macY + macH + 17 },
        { x: leftX + 54, y: gpuY - 17 },
        { x: leftX + 54, y: gpuY },
        P,
        { tone: 'cyan', width: 1.6, pulse: REDUCED ? 0.5 : (t * 0.55) % 1 }
      );
      ctx.save();
      ctx.font = '500 9.6px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('mercury pair · direct TLS 1.3', leftX + 68, macY + macH + 20);
      ctx.restore();

      // Braided Open-Internet E2EE Light Corridor (Center — NO clunky center box!)
      const bridgeL = leftX + domeW + 4;
      const bridgeR = rightX - 4;
      const bridgeMid = (bridgeL + bridgeR) * 0.5;
      const bridgeY = h * 0.50;

      // Upper primary beam: Direct TLS 1.3
      drawBeam(
        ctx,
        { x: bridgeL, y: bridgeY - 22 },
        { x: bridgeMid, y: bridgeY - 46 },
        { x: bridgeMid, y: bridgeY - 46 },
        { x: bridgeR, y: bridgeY - 22 },
        P,
        { tone: 'cyan', width: 2.0, pulse: REDUCED ? 0.42 : (t * 0.44) % 1 }
      );
      // Lower return / blind courier arc
      drawBeam(
        ctx,
        { x: bridgeR, y: bridgeY + 22 },
        { x: bridgeMid, y: bridgeY + 46 },
        { x: bridgeMid, y: bridgeY + 46 },
        { x: bridgeL, y: bridgeY + 22 },
        P,
        { tone: 'iris', width: 1.5, alpha: 0.85, pulse: REDUCED ? 0.68 : (t * 0.36 + 0.5) % 1 }
      );

      // Center floating typographic callouts (pure open air!)
      drawMicroPill(ctx, bridgeMid, bridgeY - 62, 'zero central cloud', P, 'cyan', true);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '550 13px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Signed E2EE Envelopes', bridgeMid, bridgeY - 6);
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('Direct TLS 1.3 + blind courier', bridgeMid, bridgeY + 11);
      ctx.font = '400 9.6px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('#channels · claims · state', bridgeMid, bridgeY + 58);
      ctx.fillText('$0 watches · SHA-256 files', bridgeMid, bridgeY + 73);
      ctx.restore();

      // Draw MacBook Glass Plate
      drawGlassPlate(ctx, leftX + cardPad, macY, cw, macH, 13, P, { kind: 'core' });
      drawOrb(ctx, leftX + cardPad + 20, macY + 26, 6.5, P, 'cyan', t);
      ctx.save();
      ctx.font = '560 12.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Your MacBook', leftX + cardPad + 36, macY + 30);
      drawMicroPill(ctx, leftX + cardPad + cw - 56, macY + 25, 'HOSTS #release', P, 'cyan', false);
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Claude & Codex · authoritative SQLite', cw - 28), leftX + cardPad + 14, macY + 54);
      ctx.font = '400 10px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink3;
      ctx.fillText(fitText(ctx, 'Files, logins & approvals stay here · Personal private', cw - 28), leftX + cardPad + 14, macY + 74);
      ctx.restore();

      // Draw Linux GPU Box Glass Plate
      drawGlassPlate(ctx, leftX + cardPad, gpuY, cw, gpuH, 13, P, { kind: 'plate' });
      drawOrb(ctx, leftX + cardPad + 20, gpuY + 26, 6.5, P, 'cyan', t + 1.4);
      ctx.save();
      ctx.font = '560 12.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Your Linux GPU Box', leftX + cardPad + 36, gpuY + 30);
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'OpenCode (--on gpu-box) · all your Spaces', cw - 28), leftX + cardPad + 14, gpuY + 53);
      ctx.font = '400 10px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink3;
      ctx.fillText(fitText(ctx, 'Local 8× GPUs & disk · approved on Mac or connected apps', cw - 28), leftX + cardPad + 14, gpuY + 72);
      ctx.restore();

      // Right Machine 1: Maya's Workstation
      const mayaY = domeY + 40;
      const mayaH = 124;
      drawGlassPlate(ctx, rightX + cardPad, mayaY, cw, mayaH, 13, P, { kind: 'plate', tone: 'iris', tint: true });
      drawOrb(ctx, rightX + cardPad + 20, mayaY + 28, 7.2, P, 'iris', t + 0.8);
      ctx.save();
      ctx.font = '560 12.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Maya’s Workstation', rightX + cardPad + 36, mayaY + 32);
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Antigravity & Claude · joined #release', cw - 28), rightX + cardPad + 14, mayaY + 56);
      ctx.font = '400 10px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink3;
      ctx.fillText(fitText(ctx, 'Maya’s repo, logins & sandboxes stay on her disk', cw - 28), rightX + cardPad + 14, mayaY + 76);

      // Highlighted sovereignty line
      ctx.font = '550 10.4px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.irisBright;
      ctx.fillText('Only Maya can approve Maya’s agents', rightX + cardPad + 14, mayaY + 102);
      ctx.restore();

      // Right Machine 2: Symmetric peer federation plate
      const symY = mayaY + mayaH + 14;
      const symH = 78;
      drawGlassPlate(ctx, rightX + cardPad, symY, cw, symH, 13, P, { kind: 'plate' });
      ctx.save();
      ctx.font = '560 11.6px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Symmetric peer federation', rightX + cardPad + 14, symY + 28);
      ctx.font = '400 10.4px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Maya hosts #design on her core & invites you back.', cw - 28), rightX + cardPad + 14, symY + 50);
      ctx.restore();
    }

    function drawMobile(ctx, w, h, P, t) {
      drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.5, gr: h * 0.65 });
      const pad = 14;
      const cw = w - pad * 2;

      // Top: You
      ctx.save();
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('YOU · 1 PERSON · 2 PAIRED MACHINES', pad + 4, 24);
      ctx.restore();

      drawGlassPlate(ctx, pad, 34, cw, 74, 12, P, { kind: 'core' });
      drawOrb(ctx, pad + 18, 56, 6, P, 'cyan', t);
      ctx.save();
      ctx.font = '560 12px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Your MacBook · Hosts #release', pad + 32, 60);
      ctx.font = '400 9.8px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Claude & Codex · files & logins stay here', cw - 26), pad + 14, 86);
      ctx.restore();

      drawGlassPlate(ctx, pad, 118, cw, 68, 12, P, { kind: 'plate' });
      drawOrb(ctx, pad + 18, 140, 6, P, 'cyan', t + 1);
      ctx.save();
      ctx.font = '560 12px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Your Linux GPU Box (mercury pair)', pad + 32, 144);
      ctx.font = '400 9.8px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'OpenCode (--on gpu-box) · direct TLS 1.3', cw - 26), pad + 14, 168);
      ctx.restore();

      // Center vertical glowing E2EE corridor
      drawBeam(
        ctx,
        { x: w * 0.5, y: 186 },
        { x: w * 0.5, y: 230 },
        { x: w * 0.5, y: 260 },
        { x: w * 0.5, y: 300 },
        P,
        { tone: 'cyan', width: 2.0, pulse: REDUCED ? 0.5 : (t * 0.5) % 1 }
      );
      drawMicroPill(ctx, w * 0.5, 224, 'zero central cloud · E2EE', P, 'cyan', true);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '550 11.4px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Signed Envelopes · TLS 1.3 + Blind Courier', w * 0.5, 250);
      ctx.font = '400 9.6px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('#channels · claims · state · $0 watches', w * 0.5, 268);
      ctx.restore();

      // Bottom: Maya
      ctx.save();
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.irisBright;
      ctx.fillText('MAYA · SEPARATE SOVEREIGN KERNEL', pad + 4, 314);
      ctx.restore();

      drawGlassPlate(ctx, pad, 324, cw, 98, 12, P, { kind: 'plate', tone: 'iris', tint: true });
      drawOrb(ctx, pad + 18, 348, 6.5, P, 'iris', t + 0.6);
      ctx.save();
      ctx.font = '560 12px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Maya’s Workstation · mercury-core', pad + 32, 352);
      ctx.font = '400 9.8px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Maya’s repo, logins & sandboxes stay local', cw - 26), pad + 14, 376);
      ctx.font = '550 10.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.irisBright;
      ctx.fillText('Only Maya approves her agents · hosts #design', pad + 14, 400);
      ctx.restore();
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        if (w < 680) drawMobile(ctx, w, h, P, t);
        else drawDesktop(ctx, w, h, P, t);
      },
      { height: (w) => (w < 680 ? 438 : 316), animate: true }
    );
  }

  /* ============================================================================
     3. ARCHITECTURE.HTML FIGURE 1 — 4-STRATUM OPTICAL GLASS STACK
     ============================================================================ */
  function initArchStackFigure(canvas, capEl) {
    if (!canvas) return null;
    let hoveredLayer = -1;

    const LAYER_HINTS = [
      'Programs layer: 100% replaceable mercury-os clients — zero private mercury.* imports, PID-bound RAM grants.',
      'Userland layer: 10-noun CLI, 21 MCP tools, shared PTY supervisors (1h idle → 0 PIDs), and E2EE Spaces sync.',
      'Microkernel layer: single-writer STRICT SQLite WAL (66 µs p50), kernel peer credentials, LINEAGE barred from question.answer.',
      'OS Sandbox Vault: unmodified stock vendor CLIs confined inside Linux bwrap + Landlock + seccomp or macOS Seatbelt.',
    ];
    const DEFAULT_CAP = capEl ? capEl.textContent : '';

    let layerRects = [];

    const handle = mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        const narrow = w < 640;
        drawAtmosphere(ctx, w, h, P, { gx: w * 0.56, gy: h * 0.56, gr: w * 0.72 });

        const padX = narrow ? 14 : 24;
        const labelW = narrow ? 0 : 126;
        const sx = padX + labelW;
        const sw = w - sx - padX;

        const y1 = narrow ? 20 : 22;
        const h1 = narrow ? 62 : 56;
        const y2 = y1 + h1 + 22;
        const h2 = narrow ? 62 : 56;
        const y3 = y2 + h2 + 22;
        const h3 = narrow ? 68 : 62;
        const wallY = y3 + h3 + 22;
        const y4 = wallY + 20;
        const h4 = narrow ? 62 : 54;

        layerRects = [
          { y: y1, h: h1 },
          { y: y2, h: h2 },
          { y: y3, h: h3 },
          { y: y4, h: h4 },
        ];

        // Vertical luminous optical conduits between strata (NOT dashed lines!)
        const conduits12 = [0.16, 0.39, 0.62, 0.85];
        conduits12.forEach((f, idx) => {
          const x = sx + sw * f;
          drawBeam(
            ctx,
            { x, y: y1 + h1 },
            { x, y: y1 + h1 + 11 },
            { x, y: y2 - 11 },
            { x, y: y2 },
            P,
            { tone: 'cyan', width: hoveredLayer === 0 || hoveredLayer === 1 ? 1.8 : 1.15, alpha: 0.75, pulse: REDUCED ? undefined : (t * 0.42 + idx * 0.23) % 1 }
          );
        });
        const conduits23 = [0.22, 0.5, 0.78];
        conduits23.forEach((f, idx) => {
          const x = sx + sw * f;
          drawBeam(
            ctx,
            { x, y: y2 + h2 },
            { x, y: y2 + h2 + 11 },
            { x, y: y3 - 11 },
            { x, y: y3 },
            P,
            { tone: 'cyan', width: hoveredLayer === 1 || hoveredLayer === 2 ? 1.8 : 1.25, alpha: 0.85, pulse: REDUCED ? undefined : (t * 0.48 + idx * 0.31) % 1 }
          );
        });
        const conduits34 = [0.16, 0.39, 0.62, 0.85];
        conduits34.forEach((f, idx) => {
          const x = sx + sw * f;
          drawBeam(
            ctx,
            { x, y: y3 + h3 },
            { x, y: wallY },
            { x, y: wallY },
            { x, y: y4 },
            P,
            { tone: 'cyan', width: hoveredLayer === 2 || hoveredLayer === 3 ? 1.8 : 1.15, alpha: 0.72, pulse: REDUCED ? undefined : (t * 0.38 + idx * 0.27) % 1 }
          );
        });

        // Left Stratum Titles (Desktop)
        if (!narrow) {
          const leftMeta = [
            { y: y1 + h1 * 0.5, title: 'Programs', sub: 'public mercury-os' },
            { y: y2 + h2 * 0.5, title: 'mercury', sub: 'userland & IPC' },
            { y: y3 + h3 * 0.5, title: 'mercury-core', sub: 'microkernel' },
            { y: y4 + h4 * 0.5, title: 'Runtimes', sub: 'OS sandbox vault' },
          ];
          leftMeta.forEach((m, i) => {
            const hl = hoveredLayer === i;
            ctx.save();
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.font = hl ? '600 12.2px Geist, system-ui, sans-serif' : '550 11.8px Geist, system-ui, sans-serif';
            ctx.fillStyle = hl ? P.cyanBright : P.ink;
            ctx.fillText(m.title, padX, m.y - 7);
            ctx.font = '400 9.6px "Geist Mono", monospace';
            ctx.fillStyle = P.ink3;
            ctx.fillText(m.sub, padX, m.y + 8);
            ctx.restore();
          });
        }

        // STRATUM 1: Replaceable Programs (single sculpted glass sheet with 4 divided zones)
        drawGlassPlate(ctx, sx, y1, sw, h1, 14, P, {
          kind: 'plate',
          active: hoveredLayer === 0,
          tone: 'cyan',
        });
        const pCols = narrow
          ? [
              ['mercury-web', '0 private imports'],
              ['Terminal · Apps', 'shared PTY · grants'],
            ]
          : [
              ['mercury-web', '0 private imports'],
              ['Your Terminal', 'shared PTY attach'],
              ['Telegram & Slack', 'connected-app cards'],
              ['inbox · top · voice', 'PID-bound OS grants'],
            ];
        const pw = sw / pCols.length;
        pCols.forEach((col, i) => {
          const cx = sx + pw * (i + 0.5);
          if (i > 0) {
            ctx.beginPath();
            ctx.moveTo(sx + pw * i, y1 + 12);
            ctx.lineTo(sx + pw * i, y1 + h1 - 12);
            ctx.strokeStyle = P.hair;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '550 11.8px Geist, system-ui, sans-serif';
          ctx.fillStyle = P.ink;
          ctx.fillText(fitText(ctx, col[0], pw - 16), cx, y1 + h1 * 0.40);
          ctx.font = '400 9.5px "Geist Mono", monospace';
          ctx.fillStyle = P.ink3;
          ctx.fillText(fitText(ctx, col[1], pw - 16), cx, y1 + h1 * 0.70);
          ctx.restore();
        });

        // STRATUM 2: Userland & IPC (3 seamless precision zones)
        drawGlassPlate(ctx, sx, y2, sw, h2, 14, P, {
          kind: 'plate',
          active: hoveredLayer === 1,
          tone: 'cyan',
        });
        const uCols = narrow
          ? [
              ['CLI & MCP', '10 nouns · 21 tools'],
              ['ACP Host & Spaces', '0-PID sleep · E2EE'],
            ]
          : [
              ['CLI & MCP Surface', '10 nouns · 21 tools · guide'],
              ['Supervisors & ACP Host', 'shared PTY · 1h → 0 PIDs'],
              ['Spaces & Vault Gateway', 'SPAKE2 · Ed25519 · USD caps'],
            ];
        const uw = sw / uCols.length;
        uCols.forEach((col, i) => {
          const cx = sx + uw * (i + 0.5);
          if (i > 0) {
            ctx.beginPath();
            ctx.moveTo(sx + uw * i, y2 + 12);
            ctx.lineTo(sx + uw * i, y2 + h2 - 12);
            ctx.strokeStyle = P.hair;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '550 11.8px Geist, system-ui, sans-serif';
          ctx.fillStyle = P.ink;
          ctx.fillText(fitText(ctx, col[0], uw - 18), cx, y2 + h2 * 0.40);
          ctx.font = '400 9.5px "Geist Mono", monospace';
          ctx.fillStyle = P.ink3;
          ctx.fillText(fitText(ctx, col[1], uw - 18), cx, y2 + h2 * 0.70);
          ctx.restore();
        });

        // STRATUM 3: Focal Heart — mercury-core Microkernel Slab
        drawGlassPlate(ctx, sx, y3, sw, h3, 15, P, {
          kind: 'core',
          active: hoveredLayer === 2,
          tone: 'cyan',
          halo: true,
        });
        ctx.save();
        ctx.textAlign = 'center';
        ctx.font = '600 12.6px Geist, system-ui, sans-serif';
        ctx.fillStyle = P.ink;
        ctx.fillText(
          fitText(ctx, narrow
            ? 'mercury-core · Six Kernel Primitives & Grants'
            : 'mercury-core · Kernel Primitives (Scope · Message · Record · Claim · Watch · Request · Grants)', sw - 28),
          sx + sw * 0.5,
          y3 + h3 * 0.39
        );
        ctx.font = '500 9.9px "Geist Mono", monospace';
        ctx.fillStyle = P.cyanBright;
        ctx.fillText(
          fitText(ctx, narrow
            ? 'SO_PEERPIDFD · 66 µs WAL · LINEAGE barred'
            : 'SO_PEERPIDFD & Mach audit_token · Single-writer STRICT SQLite WAL (66 µs p50) · LINEAGE barred from question.answer', sw - 28),
          sx + sw * 0.5,
          y3 + h3 * 0.71
        );
        ctx.restore();

        // REFRACTIVE TRUST HORIZON (replaces dashed sandbox rectangle!)
        drawTrustHorizon(ctx, sx, sx + sw, wallY, P, 'trust boundary · os peer auth & sandbox', 'coral');

        // STRATUM 4: Recessed OS-Confined Stock Runtimes Vault
        drawGlassPlate(ctx, sx, y4, sw, h4, 14, P, {
          kind: 'vault',
          active: hoveredLayer === 3,
          tone: 'coral',
        });
        const runtimes = narrow
          ? ['Claude · Codex', 'Antigravity · OpenCode']
          : ['Claude Code', 'Codex', 'Antigravity & OpenCode', 'ACP Registry CLIs'];
        const rw = sw / runtimes.length;
        runtimes.forEach((rt, i) => {
          const cx = sx + rw * (i + 0.5);
          if (i > 0) {
            ctx.beginPath();
            ctx.moveTo(sx + rw * i, y4 + 12);
            ctx.lineTo(sx + rw * i, y4 + h4 - 12);
            ctx.strokeStyle = P.hair;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
          ctx.save();
          ctx.font = '500 11.2px Geist, system-ui, sans-serif';
          const fitted = fitText(ctx, rt, rw - (narrow ? 16 : 32));
          const tw = ctx.measureText(fitted).width;
          if (!narrow) {
            drawOrb(ctx, cx - tw * 0.5 - 10, y4 + h4 * 0.5, 4.0, P, 'cyan', t + i * 0.6);
          }
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = P.ink;
          ctx.fillText(fitted, cx + (narrow ? 0 : 7), y4 + h4 * 0.5);
          ctx.restore();
        });
      },
      { height: (w) => (w < 640 ? 378 : 344), animate: true }
    );

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const my = e.clientY - r.top;
      let hit = -1;
      for (let i = 0; i < layerRects.length; i++) {
        if (my >= layerRects[i].y && my <= layerRects[i].y + layerRects[i].h) {
          hit = i;
          break;
        }
      }
      if (hit !== hoveredLayer) {
        hoveredLayer = hit;
        canvas.style.cursor = hit >= 0 ? 'pointer' : 'default';
        if (capEl) capEl.textContent = hit >= 0 ? LAYER_HINTS[hit] : DEFAULT_CAP;
        if (handle) handle.drawNow();
      }
    });
    canvas.addEventListener('pointerleave', () => {
      if (hoveredLayer !== -1) {
        hoveredLayer = -1;
        if (capEl) capEl.textContent = DEFAULT_CAP;
        if (handle) handle.drawNow();
      }
    });

    return handle;
  }

  /* ============================================================================
     4. ARCHITECTURE.HTML FIGURE 2 — HIERARCHICAL CLAIMS & BFS DEADLOCK REFUSAL
     ============================================================================ */
  function initArchClaimsFigure(canvas) {
    if (!canvas) return null;

    function drawTreePanel(ctx, ox, oy, pw, ph, P, t) {
      ctx.save();
      ctx.font = '500 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('A · SEGMENT CONTAINMENT & ANTI-STARVATION FIFO', ox, oy + 12);
      ctx.restore();

      const root = { x: ox + pw * 0.52, y: oy + 44 };
      const src = { x: ox + pw * 0.32, y: oy + 102 };
      const leg = { x: ox + pw * 0.80, y: oy + 102 };
      const auth = { x: ox + pw * 0.18, y: oy + 168 };
      const ui = { x: ox + pw * 0.54, y: oy + 168 };

      // Smooth optical tree filaments
      drawBeam(ctx, root, { x: root.x, y: root.y + 26 }, { x: src.x, y: src.y - 26 }, src, P, { tone: 'amber', width: 1.4, alpha: 0.75 });
      drawBeam(ctx, root, { x: root.x, y: root.y + 26 }, { x: leg.x, y: leg.y - 26 }, leg, P, { tone: 'cyan', width: 1.25, alpha: 0.6 });
      drawBeam(ctx, src, { x: src.x, y: src.y + 28 }, { x: auth.x, y: auth.y - 28 }, auth, P, { tone: 'amber', width: 1.8, pulse: REDUCED ? 0.55 : (t * 0.42) % 1 });
      drawBeam(ctx, src, { x: src.x, y: src.y + 28 }, { x: ui.x, y: ui.y - 28 }, ui, P, { tone: 'amber', width: 1.35, alpha: 0.7 });

      // Nodes
      // 1. repo root
      drawMicroPill(ctx, root.x, root.y, 'repo root (-p .)', P, null, false);

      // 2. src/ (Queued #1)
      ctx.save();
      ctx.beginPath();
      ctx.arc(src.x, src.y, 15, 0, Math.PI * 2);
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      drawOrb(ctx, src.x, src.y, 7.2, P, 'amber', t);
      ctx.save();
      ctx.textAlign = 'right';
      ctx.font = '600 11px "Geist Mono", monospace';
      ctx.fillStyle = P.ink;
      ctx.fillText('src/', src.x - 20, src.y - 2);
      ctx.font = '500 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.amberBright;
      ctx.fillText('QUEUED #1 · B', src.x - 20, src.y + 12);
      ctx.restore();

      // 3. src-legacy/ (Free disjoint)
      drawOrb(ctx, leg.x, leg.y, 8, P, 'cyan', t + 0.9);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '600 10.6px "Geist Mono", monospace';
      ctx.fillStyle = P.ink;
      ctx.fillText('src-legacy/', leg.x, leg.y + 22);
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('FREE · disjoint', leg.x, leg.y + 35);
      ctx.restore();

      // 4. src/auth/ (Held -x with exclusion shield)
      ctx.save();
      ctx.beginPath();
      ctx.arc(auth.x, auth.y, 19, 0, Math.PI * 2);
      ctx.fillStyle = P.amberSoft;
      ctx.fill();
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      drawOrb(ctx, auth.x, auth.y, 8.5, P, 'amber', t + 0.3);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '600 10.8px "Geist Mono", monospace';
      ctx.fillStyle = P.ink;
      ctx.fillText('src/auth/', auth.x, auth.y + 30);
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.amberBright;
      ctx.fillText('HELD (-x) · A', auth.x, auth.y + 43);
      ctx.restore();

      // 5. src/ui/ (Free path, queued #2 behind parent B for anti-starvation!)
      ctx.save();
      ctx.beginPath();
      ctx.arc(ui.x, ui.y, 16, 0, Math.PI * 2);
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      drawOrb(ctx, ui.x, ui.y, 7.2, P, 'amber', t + 1.4);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '600 10.6px "Geist Mono", monospace';
      ctx.fillStyle = P.ink;
      ctx.fillText('src/ui/ (free!)', ui.x, ui.y + 30);
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.amberBright;
      ctx.fillText('QUEUED #2 · behind B', ui.x, ui.y + 43);
      ctx.restore();
    }

    function drawDeadlockPanel(ctx, ox, oy, pw, ph, P, t) {
      ctx.save();
      ctx.font = '500 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('B · TRANSACTIONAL BFS DEADLOCK REFUSAL', ox, oy + 12);
      ctx.restore();

      const cy = oy + 114;
      const bx = ox + pw * 0.21;
      const rx = ox + pw * 0.79;
      const mx = (bx + rx) * 0.5;

      // Upper valid wait arc: Baker -> Rolls (waits for mixer)
      drawBeam(
        ctx,
        { x: bx + 12, y: cy - 14 },
        { x: bx + pw * 0.16, y: cy - 64 },
        { x: rx - pw * 0.16, y: cy - 64 },
        { x: rx - 12, y: cy - 14 },
        P,
        { tone: 'amber', width: 1.75, pulse: REDUCED ? 0.52 : (t * 0.45) % 1 }
      );
      drawMicroPill(ctx, mx, cy - 58, 'waits for mixer', P, 'amber', false);

      // Lower cycle-closing request: Rolls -> hits central BFS Deflection Shield!
      const shieldX = mx + 6;
      const shieldY = cy + 44;
      drawBeam(
        ctx,
        { x: rx - 12, y: cy + 14 },
        { x: rx - pw * 0.10, y: cy + 44 },
        { x: shieldX + 24, y: shieldY },
        { x: shieldX + 10, y: shieldY },
        P,
        { tone: 'coral', width: 2.0, pulse: REDUCED ? 0.7 : (t * 0.65) % 1 }
      );
      // Faint blocked shadow continuation toward Baker
      drawBeam(
        ctx,
        { x: shieldX - 10, y: shieldY },
        { x: bx + pw * 0.14, y: cy + 44 },
        { x: bx + pw * 0.08, y: cy + 32 },
        { x: bx + 14, y: cy + 14 },
        P,
        { tone: 'coral', dimmed: true }
      );

      // Sculpted coral diamond BFS cycle shield
      ctx.save();
      ctx.translate(shieldX, shieldY);
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.roundRect(-8, -8, 16, 16, 3);
      ctx.fillStyle = P.coralSoft;
      ctx.fill();
      ctx.strokeStyle = P.coralBright;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      drawMicroPill(ctx, mx, cy + 72, '× REFUSED · circle detected', P, 'coral', false);

      // Baker Orb
      drawOrb(ctx, bx, cy, 12, P, 'amber', t);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '600 12.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Baker', bx, cy + 28);
      ctx.font = '400 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.amberBright;
      ctx.fillText('holds oven', bx, cy + 42);
      ctx.fillStyle = P.ink3;
      ctx.fillText('le-8a1f…', bx, cy + 55);
      ctx.restore();

      // Rolls Orb
      drawOrb(ctx, rx, cy, 12, P, 'coral', t + 0.7);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '600 12.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Rolls (caller)', rx, cy + 28);
      ctx.font = '400 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.coralBright;
      ctx.fillText('holds mixer', rx, cy + 42);
      ctx.fillStyle = P.ink3;
      ctx.fillText('le-3c09…', rx, cy + 55);
      ctx.restore();
    }

    function drawStateRail(ctx, x, y, w, P) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y - 14);
      ctx.lineTo(x + w, y - 14);
      ctx.strokeStyle = P.hair;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      const steps = [
        { dot: 'cyan',  label: 'FREE' },
        { dot: 'amber', label: 'HELD (30m def, ≤12h)' },
        { dot: 'amber', label: 'QUEUED (exit 2)' },
        { dot: 'ok',    label: 'RESERVED (120s confirm)' },
      ];
      ctx.font = '500 9.8px "Geist Mono", monospace';
      ctx.textBaseline = 'middle';
      const narrow = w < 620;
      if (narrow) {
        ctx.textAlign = 'center';
        ctx.fillStyle = P.ink2;
        ctx.fillText('FREE → HELD (30m def, ≤12h)', x + w * 0.5, y - 1);
        ctx.fillStyle = P.ink3;
        ctx.fillText('QUEUED (exit 2) → RESERVED (120s) → HELD', x + w * 0.5, y + 14);
      } else {
        let curX = x + 4;
        steps.forEach((st, i) => {
          const tc = toneColors(P, st.dot);
          ctx.beginPath();
          ctx.arc(curX + 4, y + 5, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = tc.main;
          ctx.fill();
          ctx.textAlign = 'left';
          ctx.fillStyle = P.ink2;
          ctx.fillText(st.label, curX + 13, y + 5.5);
          curX += 13 + ctx.measureText(st.label).width + 14;
          if (i < steps.length - 1) {
            ctx.fillStyle = P.ink3;
            ctx.fillText(i === 1 ? '·' : '→', curX - 6, y + 5.5);
            curX += 12;
          }
        });
        ctx.textAlign = 'right';
        ctx.fillStyle = P.ink3;
        ctx.fillText('--no-wait (exit 1) · --watch', x + w, y + 5.5);
      }
      ctx.restore();
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        const stacked = w < 680;
        drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.45, gr: w * 0.72, orbitalRings: false });

        if (!stacked) {
          const pad = 22;
          const mid = w * 0.52;
          drawTreePanel(ctx, pad, 16, mid - pad - 18, 224, P, t);

          ctx.beginPath();
          ctx.moveTo(mid, 20);
          ctx.lineTo(mid, 232);
          ctx.strokeStyle = P.hair;
          ctx.lineWidth = 0.85;
          ctx.stroke();

          drawDeadlockPanel(ctx, mid + 22, 16, w - mid - pad - 22, 224, P, t);
          drawStateRail(ctx, pad, h - 22, w - pad * 2, P);
        } else {
          const pad = 16;
          drawTreePanel(ctx, pad, 14, w - pad * 2, 220, P, t);
          ctx.beginPath();
          ctx.moveTo(pad, 244);
          ctx.lineTo(w - pad, 244);
          ctx.strokeStyle = P.hair;
          ctx.lineWidth = 0.85;
          ctx.stroke();
          drawDeadlockPanel(ctx, pad, 258, w - pad * 2, 210, P, t);
          drawStateRail(ctx, pad, h - 26, w - pad * 2, P);
        }
      },
      { height: (w) => (w < 680 ? 532 : 278), animate: true }
    );
  }

  /* ============================================================================
     5. ARCHITECTURE.HTML FIGURE 3 — 3-PROCESS PRIVILEGE SEPARATION AIRLOCK
     ============================================================================ */
  function initArchSpacesFigure(canvas) {
    if (!canvas) return null;

    function drawDesktop(ctx, w, h, P, t) {
      drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.5, gr: w * 0.72 });

      const pad = 22;
      const boxW = Math.min(312, (w - pad * 2 - 196) * 0.5);
      const lx = pad;
      const rx = w - pad - boxW;
      const topY = 22;
      const boxH = h - 44;

      // Left Sovereign Enclosure (subtle glass frame — zero dashed borders!)
      drawGlassPlate(ctx, lx, topY, boxW, boxH, 16, P, { kind: 'vault' });
      ctx.save();
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('MEMBER MACHINE · SOVEREIGN KERNEL', lx + 16, topY + 22);
      ctx.restore();

      // Right Sovereign Enclosure
      drawGlassPlate(ctx, rx, topY, boxW, boxH, 16, P, { kind: 'vault', tone: 'cyan' });
      ctx.save();
      ctx.font = '500 9.2px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('SPACE HOST MACHINE · SINGLE JUDGE', rx + 16, topY + 22);
      ctx.restore();

      const innerW = boxW - 24;
      const c1Y = topY + 34;
      const cH = 58;
      const c2Y = c1Y + cH + 34;

      // Left internal UID privilege bulkhead + optical transfer
      drawBeam(
        ctx,
        { x: lx + boxW * 0.5, y: c1Y + cH },
        { x: lx + boxW * 0.5, y: c1Y + cH + 17 },
        { x: lx + boxW * 0.5, y: c2Y - 17 },
        { x: lx + boxW * 0.5, y: c2Y },
        P,
        { tone: 'cyan', width: 1.5, pulse: REDUCED ? 0.5 : (t * 0.55) % 1 }
      );
      drawMicroPill(ctx, lx + boxW * 0.5, c1Y + cH + 17, 'separate service UID', P, null, false);

      // Left Top: Local mercury-core (Vaulted Key Core)
      drawGlassPlate(ctx, lx + 12, c1Y, innerW, cH, 11, P, { kind: 'core' });
      drawOrb(ctx, lx + 28, c1Y + 22, 5.5, P, 'cyan', t);
      ctx.save();
      ctx.font = '560 11.4px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Local mercury-core (signs)', lx + 42, c1Y + 26);
      ctx.font = '400 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText(fitText(ctx, 'Pairwise signing key · 7d SQLite outbox', innerW - 24), lx + 24, c1Y + 45);
      ctx.restore();

      // Left Bottom: Transport Worker (0 signing keys)
      drawGlassPlate(ctx, lx + 12, c2Y, innerW, cH, 11, P, { kind: 'plate' });
      ctx.save();
      ctx.font = '560 11.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Transport Worker (airlock)', lx + 24, c2Y + 24);
      ctx.font = '400 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Packet-sealing key ONLY · 0 signing keys', innerW - 24), lx + 24, c2Y + 44);
      ctx.restore();

      // Center Racing Open-Internet Light Corridor (routed cleanly below center typography!)
      const midL = lx + boxW;
      const midR = rx;
      const midX = (midL + midR) * 0.5;
      const cyL = c2Y + cH * 0.5;
      const cyR = c1Y + cH * 0.5;

      // Primary blazing beam: Direct TLS 1.3 P2P (sweeps cleanly in middle-lower corridor)
      drawBeam(
        ctx,
        { x: midL, y: cyL - 10 },
        { x: midL + (midR - midL) * 0.36, y: cyL - 10 },
        { x: midR - (midR - midL) * 0.36, y: cyR + 28 },
        { x: midR, y: cyR + 8 },
        P,
        { tone: 'cyan', width: 2.1, pulse: REDUCED ? 0.55 : (t * 0.52) % 1 }
      );
      // Secondary racing arc: Blind Courier (sweeps gently beneath)
      drawBeam(
        ctx,
        { x: midL, y: cyL + 10 },
        { x: midX - 10, y: cyL + 30 },
        { x: midX + 26, y: cyL + 12 },
        { x: midR, y: cyR + 24 },
        P,
        { tone: 'iris', width: 1.35, alpha: 0.78, pulse: REDUCED ? 0.35 : (t * 0.34 + 0.3) % 1 }
      );

      drawMicroPill(ctx, midX, topY + 20, 'open internet', P, 'cyan', true);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '560 11.8px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Direct TLS 1.3 P2P', midX, topY + 52);
      ctx.font = '400 9.6px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText('raced vs. blind courier', midX, topY + 69);
      ctx.fillStyle = P.ink3;
      ctx.fillText('0 keys · 0 plaintext', midX, h - 22);
      ctx.restore();

      // Right internal UID bulkhead + optical transfer
      drawBeam(
        ctx,
        { x: rx + boxW * 0.5, y: c1Y + cH },
        { x: rx + boxW * 0.5, y: c1Y + cH + 17 },
        { x: rx + boxW * 0.5, y: c2Y - 17 },
        { x: rx + boxW * 0.5, y: c2Y },
        P,
        { tone: 'cyan', width: 1.5, pulse: REDUCED ? 0.65 : (t * 0.55 + 0.4) % 1 }
      );
      drawMicroPill(ctx, rx + boxW * 0.5, c1Y + cH + 17, 'local AF_UNIX socket', P, null, false);

      // Right Top: Host Transport Worker (airlock)
      drawGlassPlate(ctx, rx + 12, c1Y, innerW, cH, 11, P, { kind: 'plate' });
      ctx.save();
      ctx.font = '560 11.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Transport Worker (0 keys)', rx + 24, c1Y + 24);
      ctx.font = '400 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Unseals packet → submits to local core', innerW - 24), rx + 24, c1Y + 44);
      ctx.restore();

      // Right Bottom: Host mercury-core (Single Judge)
      drawGlassPlate(ctx, rx + 12, c2Y, innerW, cH, 11, P, { kind: 'core' });
      drawOrb(ctx, rx + 28, c2Y + 22, 5.5, P, 'ok', t + 0.8);
      ctx.save();
      ctx.font = '560 11.4px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText('Host mercury-core (66 µs WAL)', rx + 42, c2Y + 26);
      ctx.font = '400 9.4px "Geist Mono", monospace';
      ctx.fillStyle = P.okBright;
      ctx.fillText(fitText(ctx, 'Verifies signer key, membership & op table', innerW - 24), rx + 24, c2Y + 45);
      ctx.restore();
    }

    function drawMobile(ctx, w, h, P, t) {
      drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.5, gr: h * 0.65 });
      const pad = 14;
      const cw = w - pad * 2;

      const steps = [
        { k: 'core',  tone: 'cyan', title: '1 · Member mercury-core', sub: 'Signs envelope · 7-day SQLite outbox' },
        { k: 'plate', tone: null,   title: '2 · Member Transport (separate UID)', sub: 'Packet-sealing key ONLY · 0 signing keys' },
        { k: 'wire',  tone: 'cyan', title: 'Direct TLS 1.3 P2P vs. Blind Courier', sub: '0 keys · 0 plaintext on the wire' },
        { k: 'plate', tone: null,   title: '3 · Host Transport (0 signing keys)', sub: 'Unseals packet → local core socket' },
        { k: 'core',  tone: 'ok',   title: '4 · Host mercury-core (66 µs WAL)', sub: 'Verifies signer key, membership & op table' },
      ];
      let y = 18;
      steps.forEach((st, idx) => {
        if (idx > 0) {
          drawBeam(
            ctx,
            { x: w * 0.5, y: y - 16 },
            { x: w * 0.5, y: y - 8 },
            { x: w * 0.5, y: y - 8 },
            { x: w * 0.5, y },
            P,
            { tone: 'cyan', width: 1.5, pulse: REDUCED ? undefined : (t * 0.5 + idx * 0.2) % 1 }
          );
        }
        if (st.k === 'wire') {
          drawMicroPill(ctx, w * 0.5, y + 12, 'open internet · E2EE', P, 'cyan', true);
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '550 11px Geist, system-ui, sans-serif';
          ctx.fillStyle = P.ink;
          ctx.fillText(st.title, w * 0.5, y + 32);
          ctx.font = '400 9.4px "Geist Mono", monospace';
          ctx.fillStyle = P.ink3;
          ctx.fillText(st.sub, w * 0.5, y + 46);
          ctx.restore();
          y += 72;
        } else {
          drawGlassPlate(ctx, pad, y, cw, 56, 11, P, { kind: st.k });
          ctx.save();
          ctx.font = '560 11.4px Geist, system-ui, sans-serif';
          ctx.fillStyle = P.ink;
          ctx.fillText(st.title, pad + 14, y + 23);
          ctx.font = '400 9.4px "Geist Mono", monospace';
          ctx.fillStyle = st.tone === 'ok' ? P.okBright : st.tone === 'cyan' ? P.cyanBright : P.ink2;
          ctx.fillText(fitText(ctx, st.sub, cw - 28), pad + 14, y + 42);
          ctx.restore();
          y += 74;
        }
      });
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        if (w < 680) drawMobile(ctx, w, h, P, t);
        else drawDesktop(ctx, w, h, P, t);
      },
      { height: (w) => (w < 680 ? 392 : 246), animate: true }
    );
  }

  /* ============================================================================
     6. BUILDERS.HTML ACT 3 — LIVE INTERACTIVE KERNEL TRACE STAGE
     ============================================================================ */
  function initBuildersKernelFigure(canvas, getTrace) {
    if (!canvas) return null;

    function drawDesktop(ctx, w, h, P, t, trace) {
      drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.5, gr: w * 0.68 });

      const pad = 22;
      const innerW = w - pad * 2;
      const gap = 16;

      // Top row: Programs (65%) + Live Space (35%)
      const topY = 18;
      const topH = 64;
      const progW = innerW * 0.65 - gap * 0.5;
      const fleetX = pad + progW + gap;
      const fleetW = innerW - progW - gap;

      // Center row: mercury-core
      const coreY = topY + topH + 42;
      const coreH = 62;

      // Bottom row: Userland (48%) + Confined Runtimes (52%)
      const wallY = coreY + coreH + 24;
      const botY = wallY + 20;
      const botH = 64;
      const userW = innerW * 0.48 - gap * 0.5;
      const runX = pad + userW + gap;
      const runW = innerW - userW - gap;

      const active = {
        programs: trace === 'sigkill' || trace === 'refusal' || trace === 'pty',
        fleet:    trace === 'pty',
        core:     true,
        userland: trace === 'sleep',
        runtimes: trace === 'sleep' || trace === 'refusal' || trace === 'pty',
      };

      // Optical Conduits between Plates
      const xProg = pad + progW * 0.5;
      const xFleet = fleetX + fleetW * 0.5;
      const xUser = pad + userW * 0.5;
      const xRun = runX + runW * 0.5;

      // 1. Programs <-> Core conduit
      if (trace === 'sigkill') {
        // Left lane: write goes down -> commits, shatters with SIGKILL on return
        const xKill = xProg - 42;
        const xRec = xProg + 42;
        drawBeam(ctx, { x: xKill, y: topY + topH }, { x: xKill, y: coreY - 21 }, { x: xKill, y: coreY - 21 }, { x: xKill, y: coreY }, P, {
          tone: 'coral', width: 1.9, pulse: REDUCED ? 0.5 : (t * 0.6) % 1,
        });
        drawMicroPill(ctx, xKill - 62, topY + topH + 21, 'kill -9 (137)', P, 'coral', false);
        // Right lane: cold Node process recovers exact receipt!
        drawBeam(ctx, { x: xRec, y: coreY }, { x: xRec, y: coreY - 21 }, { x: xRec, y: coreY - 21 }, { x: xRec, y: topY + topH }, P, {
          tone: 'ok', width: 2.0, pulse: REDUCED ? 0.62 : (t * 0.55 + 0.45) % 1,
        });
        drawMicroPill(ctx, xRec + 76, topY + topH + 21, 'receipt: applied', P, 'ok', false);
      } else if (trace === 'refusal') {
        drawBeam(ctx, { x: xProg, y: topY + topH }, { x: xProg, y: coreY - 21 }, { x: xProg, y: coreY - 21 }, { x: xProg, y: coreY }, P, {
          tone: 'ok', width: 1.9, pulse: REDUCED ? 0.55 : (t * 0.48) % 1,
        });
        drawMicroPill(ctx, xProg + 92, topY + topH + 21, 'Ed25519 human OK', P, 'ok', false);
      } else {
        drawBeam(ctx, { x: xProg, y: topY + topH }, { x: xProg, y: coreY - 17 }, { x: xProg, y: coreY - 17 }, { x: xProg, y: coreY }, P, {
          tone: 'cyan', width: active.programs ? 1.9 : 1.0, dimmed: !active.programs,
          pulse: active.programs ? (REDUCED ? 0.55 : (t * 0.52) % 1) : undefined,
        });
      }

      // 2. Live Space <-> Core conduit
      drawBeam(ctx, { x: xFleet, y: topY + topH }, { x: xFleet, y: coreY - 17 }, { x: xFleet, y: coreY - 17 }, { x: xFleet, y: coreY }, P, {
        tone: 'cyan', width: active.fleet ? 1.9 : 1.0, dimmed: !active.fleet,
        pulse: active.fleet ? (REDUCED ? 0.42 : (t * 0.52 + 0.25) % 1) : undefined,
      });
      if (trace === 'pty') {
        // Luminous emerald sync arc bridging the two top buses cleanly!
        drawBeam(
          ctx,
          { x: xProg, y: topY + topH + 21 },
          { x: (xProg + xFleet) * 0.5, y: topY + topH + 21 },
          { x: (xProg + xFleet) * 0.5, y: topY + topH + 21 },
          { x: xFleet, y: topY + topH + 21 },
          P,
          { tone: 'ok', width: 1.5, pulse: REDUCED ? 0.5 : (t * 0.65) % 1 }
        );
        drawMicroPill(ctx, (xProg + xFleet) * 0.5, topY + topH + 21, '<5 ms cancel sync', P, 'ok', false);
      }

      // 3. Core <-> Userland conduit
      drawBeam(ctx, { x: xUser, y: botY }, { x: xUser, y: coreY + coreH + 20 }, { x: xUser, y: coreY + coreH + 20 }, { x: xUser, y: coreY + coreH }, P, {
        tone: 'cyan', width: active.userland ? 1.9 : 1.0, dimmed: !active.userland,
        pulse: active.userland ? (REDUCED ? 0.52 : (t * 0.5) % 1) : undefined,
      });

      // 4. Core <-> Sandboxed Runtimes conduit
      if (trace === 'refusal') {
        // Forged call fires upward from Runtime -> deflects off Trust Horizon!
        drawBeam(ctx, { x: xRun, y: botY }, { x: xRun, y: wallY + 12 }, { x: xRun, y: wallY + 8 }, { x: xRun, y: wallY + 2 }, P, {
          tone: 'coral', width: 2.2, pulse: REDUCED ? 0.65 : (t * 0.72) % 1,
        });
        // Deflection sparks
        drawBeam(ctx, { x: xRun, y: wallY + 2 }, { x: xRun - 16, y: wallY + 10 }, { x: xRun - 28, y: wallY + 16 }, { x: xRun - 34, y: wallY + 18 }, P, { tone: 'coral', width: 1.2, glow: false });
        drawBeam(ctx, { x: xRun, y: wallY + 2 }, { x: xRun + 16, y: wallY + 10 }, { x: xRun + 28, y: wallY + 16 }, { x: xRun + 34, y: wallY + 18 }, P, { tone: 'coral', width: 1.2, glow: false });
      } else {
        drawBeam(ctx, { x: xRun, y: coreY + coreH }, { x: xRun, y: wallY }, { x: xRun, y: wallY }, { x: xRun, y: botY }, P, {
          tone: 'cyan', width: active.runtimes ? 1.9 : 1.0, dimmed: !active.runtimes,
          pulse: active.runtimes ? (REDUCED ? 0.62 : (t * 0.52 + 0.35) % 1) : undefined,
        });
      }

      // Draw Top-Left Plate: Replaceable Programs
      drawGlassPlate(ctx, pad, topY, progW, topH, 13, P, {
        kind: 'plate',
        active: active.programs,
        tone: trace === 'sigkill' ? 'ok' : 'cyan',
        dim: active.programs ? 1 : 0.62,
      });
      ctx.save();
      ctx.font = '560 12.2px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText(fitText(ctx, 'Replaceable Programs (Your App · Prompt UI · web · voice · top · inbox)', progW - 28), pad + 16, topY + 26);
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = active.programs ? P.cyanBright : P.ink3;
      ctx.fillText(fitText(ctx, 'mercury-os v0.53 (54 ops) · PID-bound RAM grant · 0 private mercury.* imports', progW - 28), pad + 16, topY + 46);
      ctx.restore();

      // Draw Top-Right Plate: Live Space on Attach
      drawGlassPlate(ctx, fleetX, topY, fleetW, topH, 13, P, {
        kind: 'plate',
        active: active.fleet,
        tone: 'cyan',
        dim: active.fleet ? 1 : 0.62,
      });
      ctx.save();
      ctx.font = '500 9.4px "Geist Mono", monospace';
      ctx.fillStyle = active.fleet ? P.cyanBright : P.ink3;
      ctx.fillText('LIVE SPACE ON ATTACH', fleetX + 16, topY + 24);
      ctx.font = '400 10.4px "Geist Mono", monospace';
      ctx.fillStyle = P.ink;
      ctx.fillText(fitText(ctx, 'Terminal · Cursor · @gpu-box · Telegram', fleetW - 28), fleetX + 16, topY + 45);
      ctx.restore();

      // Draw Center Focal Spine: mercury-core Microkernel
      drawGlassPlate(ctx, pad, coreY, innerW, coreH, 15, P, {
        kind: 'core',
        active: true,
        tone: 'cyan',
        halo: true,
      });
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '600 12.6px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText(fitText(ctx, 'mercury-core · Stdlib Microkernel · Declarative Syscall Table · 66 µs STRICT SQLite WAL', innerW - 28), w * 0.5, coreY + 25);
      ctx.font = '500 10px "Geist Mono", monospace';
      ctx.fillStyle = P.cyanBright;
      ctx.fillText(fitText(ctx, 'SO_PEERPIDFD & Mach audit_token · Ed25519 device digests · LINEAGE barred from question.answer', innerW - 28), w * 0.5, coreY + 45);
      ctx.restore();

      // Refractive Trust Horizon right above Confined Runtimes
      drawTrustHorizon(
        ctx,
        runX,
        runX + runW,
        wallY,
        P,
        trace === 'refusal' ? '× LINEAGE barred · question.answer refused' : 'OS sandbox & peer auth',
        trace === 'refusal' ? 'coral' : 'cyan'
      );

      // Draw Bottom-Left Plate: Agent Userland
      drawGlassPlate(ctx, pad, botY, userW, botH, 13, P, {
        kind: 'plate',
        active: active.userland,
        tone: 'cyan',
        dim: active.userland ? 1 : 0.62,
      });
      ctx.save();
      ctx.font = '560 12px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText(fitText(ctx, 'Agent Userland (10-Noun CLI · 21 MCP · $0 Processes)', userW - 28), pad + 16, botY + 26);
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = active.userland ? P.cyanBright : P.ink2;
      ctx.fillText(fitText(ctx, 'send · claim -x · CAS state · $0 watch · cold spawn', userW - 28), pad + 16, botY + 46);
      ctx.restore();

      // Draw Bottom-Right Recessed Vault: OS-Confined Runtimes
      drawGlassPlate(ctx, runX, botY, runW, botH, 13, P, {
        kind: 'vault',
        active: active.runtimes,
        tone: trace === 'refusal' ? 'coral' : 'cyan',
        dim: active.runtimes ? 1 : 0.68,
      });
      // Living orb indicator inside runtimes vault (shows 0-PID sleep vs live PID!)
      const orbStyle = trace === 'sleep' ? 'sleep' : trace === 'refusal' ? 'coral' : 'cyan';
      drawOrb(ctx, runX + runW - 26, botY + botH * 0.5, 8, P, orbStyle, t);
      ctx.save();
      ctx.font = '560 12px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink;
      ctx.fillText(
        fitText(ctx, trace === 'sleep' ? 'Stock Runtimes · 0 PIDs → Fresh PID Wake' : 'OS-Sandboxed Stock Runtimes & Native Sockets', runW - 56),
        runX + 16,
        botY + 26
      );
      ctx.font = '400 10px "Geist Mono", monospace';
      ctx.fillStyle = trace === 'refusal' ? P.coralBright : P.ink2;
      ctx.fillText(fitText(ctx, 'Claude · Codex · Antigravity · OpenCode · any ACP runtime', runW - 56), runX + 16, botY + 46);
      ctx.restore();
    }

    function drawMobile(ctx, w, h, P, t, trace) {
      drawAtmosphere(ctx, w, h, P, { gx: w * 0.5, gy: h * 0.5, gr: h * 0.65 });
      const pad = 12;
      const cw = w - pad * 2;
      const nodes = [
        { key: 'programs', kind: 'plate', title: 'Replaceable Programs (mercury-os)', sub: 'Your app · web · voice · top · inbox', on: trace !== 'sleep' },
        { key: 'fleet',    kind: 'plate', title: 'Live Space on Attach',              sub: 'Terminal · Cursor · @gpu-box · Telegram', on: trace === 'pty' },
        { key: 'core',     kind: 'core',  title: 'mercury-core · Stdlib Microkernel', sub: '66 µs STRICT WAL · kernel peer auth', on: true },
        { key: 'userland', kind: 'plate', title: 'Agent Userland (CLI · MCP · $0)',   sub: 'send · claim -x · CAS state · $0 watch', on: trace === 'sleep' },
        { key: 'runtimes', kind: 'vault', title: 'OS-Sandboxed Stock Runtimes',       sub: 'Claude · Codex · Antigravity · ACP', on: trace !== 'sigkill' },
      ];
      let y = 14;
      nodes.forEach((n, i) => {
        if (i > 0) {
          const lit = n.on || nodes[i - 1].on;
          drawBeam(
            ctx,
            { x: w * 0.5, y: y - 16 },
            { x: w * 0.5, y: y - 8 },
            { x: w * 0.5, y: y - 8 },
            { x: w * 0.5, y },
            P,
            {
              tone: trace === 'refusal' && n.key === 'runtimes' ? 'coral' : trace === 'sigkill' && i === 2 ? 'ok' : 'cyan',
              width: lit ? 1.6 : 0.9,
              dimmed: !lit,
              pulse: lit && !REDUCED ? (t * 0.5 + i * 0.2) % 1 : undefined,
            }
          );
        }
        drawGlassPlate(ctx, pad, y, cw, 56, 11, P, {
          kind: n.kind,
          active: n.on && n.key !== 'core',
          tone: trace === 'refusal' && n.key === 'runtimes' ? 'coral' : 'cyan',
          dim: n.on ? 1 : 0.62,
        });
        ctx.save();
        ctx.font = '560 11.4px Geist, system-ui, sans-serif';
        ctx.fillStyle = P.ink;
        ctx.fillText(fitText(ctx, n.title, cw - 24), pad + 12, y + 23);
        ctx.font = '400 9.4px "Geist Mono", monospace';
        ctx.fillStyle = n.kind === 'core' ? P.cyanBright : P.ink2;
        ctx.fillText(fitText(ctx, n.sub, cw - 24), pad + 12, y + 42);
        ctx.restore();
        y += 72;
      });
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        const trace = typeof getTrace === 'function' ? getTrace() : 'sigkill';
        if (w < 680) drawMobile(ctx, w, h, P, t, trace);
        else drawDesktop(ctx, w, h, P, t, trace);
      },
      { height: (w) => (w < 680 ? 372 : 316), animate: true }
    );
  }

  /* ---------- Public Export ---------- */
  window.MercuryOptical = {
    mountCanvas,
    drawPrimitiveScope,
    drawPrimitiveMessage,
    drawPrimitiveRecord,
    drawPrimitiveClaim,
    drawPrimitiveWatch,
    drawPrimitiveRequest,
    initFederatedSpacesFigure,
    initArchStackFigure,
    initArchClaimsFigure,
    initArchSpacesFigure,
    initBuildersKernelFigure,
  };

  /* ---------- Auto-mount standalone optical figures on load ---------- */
  function autoMount() {
    const spacesEl = document.getElementById('mercury-spaces-canvas');
    if (spacesEl) initFederatedSpacesFigure(spacesEl);

    const archStack = document.getElementById('arch-stack-canvas');
    if (archStack) initArchStackFigure(archStack, document.getElementById('arch-stack-cap'));

    const archClaims = document.getElementById('arch-claims-canvas');
    if (archClaims) initArchClaimsFigure(archClaims);

    const archSpaces = document.getElementById('arch-spaces-canvas');
    if (archSpaces) initArchSpacesFigure(archSpaces);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})();
