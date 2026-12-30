/* Mercury OS — Pure Flat 2D Swiss Architectural Graphics Engine
   One unified editorial graphic standard across index.html, architecture.html, and builders.html —
   matching origin.html Figure 1's restrained monochrome + Mercury-blue precision:
     - Zero 3D shading, zero glossy spheres, zero neon glows, zero MS-Paint clipart icons
     - Zero nested SaaS cards, zero dashed boxes, zero bubbly pill tags
     - Zero monospace on diagrams/headers: Mercury Header (Lato 350) all caps for headers & kickers,
       Geist for all labels, numbers, and body text. */
(function () {
  'use strict';

  const REDUCED =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SANS = 'Geist, -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif';
  const LABEL = '"Mercury Header", Geist, -apple-system, sans-serif';

  function isLightMode() {
    return document.documentElement.getAttribute('data-mode') === 'light';
  }

  /* Strict Monochrome + Single Mercury Blue (+ Surgical Crimson for physical cut/barrier ONLY) */
  function palette() {
    if (isLightMode()) {
      return {
        light: true,
        bg: '#fafcfe',
        surface: '#f1f6fa',
        surface2: '#ffffff',
        rule: 'rgba(9, 27, 39, 0.11)',
        ruleStrong: 'rgba(9, 27, 39, 0.24)',
        ink: '#091b27',
        ink2: '#354d5c',
        ink3: '#556e7e',
        blue: '#0077b2',
        blueTint: 'rgba(0, 119, 178, 0.085)',
        blueTint2: 'rgba(0, 119, 178, 0.16)',
        blueLine: 'rgba(0, 119, 178, 0.50)',
        red: '#c53d32',
        redTint: 'rgba(197, 61, 50, 0.075)',
        redLine: 'rgba(197, 61, 50, 0.45)',
        slateTint: 'rgba(9, 27, 39, 0.045)',
        slateFill: 'rgba(9, 27, 39, 0.10)',
      };
    }
    return {
      light: false,
      bg: '#071017',
      surface: '#0c1922',
      surface2: '#0f202c',
      rule: 'rgba(205, 232, 248, 0.11)',
      ruleStrong: 'rgba(205, 232, 248, 0.24)',
      ink: '#eaf2f7',
      ink2: '#9eb3c0',
      ink3: '#7891a0',
      blue: '#19c3f0',
      blueTint: 'rgba(25, 195, 240, 0.10)',
      blueTint2: 'rgba(25, 195, 240, 0.19)',
      blueLine: 'rgba(25, 195, 240, 0.54)',
      red: '#e85d52',
      redTint: 'rgba(232, 93, 82, 0.10)',
      redLine: 'rgba(232, 93, 82, 0.50)',
      slateTint: 'rgba(205, 232, 248, 0.045)',
      slateFill: 'rgba(205, 232, 248, 0.12)',
    };
  }

  function fitText(ctx, text, maxW) {
    if (!text || ctx.measureText(text).width <= maxW) return text;
    let s = String(text);
    while (s.length > 2 && ctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
    return s + '…';
  }

  /* Cross-browser tracked Lato 350 ("Mercury Header") all-caps editorial label */
  function measureTracked(ctx, text, track) {
    const chars = Array.from(text);
    let w = 0;
    for (let i = 0; i < chars.length; i++) {
      w += ctx.measureText(chars[i]).width;
      if (i < chars.length - 1) w += track;
    }
    return w;
  }

  function drawLatoLabel(ctx, text, x, y, opts) {
    const o = opts || {};
    const size = o.size || 10.5;
    const track = o.track != null ? o.track : size * 0.13;
    const align = o.align || 'left';
    const str = String(text).toUpperCase();
    ctx.save();
    ctx.font = '350 ' + size + 'px ' + LABEL;
    ctx.fillStyle = o.color || '#7a909f';
    ctx.textAlign = 'left';

    let effTrack = track;
    let totalW = measureTracked(ctx, str, effTrack);
    if (o.maxW && totalW > o.maxW && totalW > 0) {
      const ratio = o.maxW / totalW;
      if (ratio >= 0.78) {
        effTrack = Math.max(0.2, track * ratio);
        totalW = measureTracked(ctx, str, effTrack);
      } else {
        ctx.textAlign = align;
        ctx.fillText(str, x, y, o.maxW);
        ctx.restore();
        return;
      }
    }

    let cx = align === 'center' ? x - totalW * 0.5 : align === 'right' ? x - totalW : x;
    const chars = Array.from(str);
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += ctx.measureText(chars[i]).width + effTrack;
    }
    ctx.restore();
  }

  function bezPt(p0, p1, p2, p3, u) {
    const m = 1 - u;
    return [
      m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0],
      m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1],
    ];
  }

  function clearFlat(ctx, w, h, P) {
    ctx.fillStyle = P.bg;
    ctx.fillRect(0, 0, w, h);
  }

  /* Pure Flat 2D Dot (NO 3D shading, NO radial marble gradient, NO glow!) */
  function flatDot(ctx, x, y, r, fill, ringColor) {
    ctx.save();
    if (ringColor) {
      ctx.beginPath();
      ctx.arc(x, y, r + 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function hollowDot(ctx, x, y, r, stroke, bg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();
  }

  function arrowHead(ctx, x, y, angle, size, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-size, -size * 0.52);
    ctx.lineTo(-size, size * 0.52);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  /* Crisp Flat Hairline Curve with optional tiny solid flat moving marker */
  function flatCurve(ctx, p0, p1, p2, p3, stroke, opts) {
    const o = opts || {};
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    if (o.dashed) ctx.setLineDash([3, 4]);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = o.width || 1.25;
    ctx.stroke();
    ctx.setLineDash([]);

    if (typeof o.tick === 'number' && !REDUCED) {
      const u = ((o.tick % 1) + 1) % 1;
      const pt = bezPt(p0, p1, p2, p3, u);
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 2.4, 0, Math.PI * 2);
      ctx.fillStyle = o.tickColor || stroke;
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- Retina Canvas Mount Engine ---------- */
  function mountCanvas(canvas, drawFn, opts) {
    if (!canvas) return null;
    const o = opts || {};
    let rafId = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    const startMs = performance.now();

    function measure() {
      const parent = canvas.parentElement;
      const w = Math.max(240, Math.floor((parent && parent.clientWidth) || canvas.clientWidth || 640));
      const h = typeof o.height === 'function' ? o.height(w) : o.height || 300;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (w !== width || h !== height || canvas.width !== Math.round(w * dpr)) {
        width = w;
        height = h;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      return dpr;
    }

    function drawNow() {
      const dpr = measure();
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      const t = REDUCED ? 0 : (performance.now() - startMs) * 0.001;
      drawFn(ctx, width, height, palette(), t);
      ctx.restore();
    }

    function tick() {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      drawNow();
      if (o.animate && !REDUCED) rafId = requestAnimationFrame(tick);
      else rafId = 0;
    }

    function kick() {
      if (!rafId && visible && !document.hidden) {
        if (o.animate && !REDUCED) rafId = requestAnimationFrame(tick);
        else drawNow();
      }
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        drawNow();
        kick();
      }).observe(canvas.parentElement || canvas);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0] && entries[0].isIntersecting;
          if (visible) kick();
        },
        { rootMargin: '120px' }
      ).observe(canvas);
    }

    new MutationObserver(() => drawNow()).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && visible) kick();
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => drawNow());
    }

    drawNow();
    kick();
    return { drawNow };
  }

  /* ========================================================================
     1. SIX BUILDING BLOCKS (index.html — Pure Flat 2D Swiss Graphic Plates)
     ======================================================================== */

  /* 01 SCOPE — True Circular Nested Zones + Swiss Hairline Index */
  function drawPrimitiveScope(ctx, w, h, P, t, state) {
    clearFlat(ctx, w, h, P);
    const active = (state && state.scope) || 'mine';
    const compact = w < 430;
    const cx = compact ? w * 0.36 : w * 0.34;
    const cy = h * 0.50;
    const R = Math.min(compact ? w * 0.28 : w * 0.24, h * 0.37, 114);

    const zones = [
      { key: 'space',   r: R,        title: 'Space',    sub: 'Everyone here',          ly: cy - R * 0.66 },
      { key: 'channel', r: R * 0.66, title: '#kitchen', sub: 'Channel members only',   ly: cy },
      { key: 'mine',    r: R * 0.33, title: '--mine',   sub: 'Private across sleeps',  ly: cy + R * 0.66 },
    ];

    zones.forEach((z) => {
      const on = active === z.key;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, z.r, 0, Math.PI * 2);
      ctx.fillStyle = on ? P.blueTint : P.bg;
      ctx.fill();
      ctx.strokeStyle = on ? P.blue : P.ruleStrong;
      ctx.lineWidth = on ? 1.6 : 1;
      ctx.stroke();
      ctx.restore();
    });

    const peers = [
      { zone: 'space',   a: -2.4, d: 0.84 },
      { zone: 'space',   a:  2.3, d: 0.83 },
      { zone: 'channel', a: -1.9, d: 0.50 },
      { zone: 'channel', a:  1.8, d: 0.50 },
    ];
    peers.forEach((pr) => {
      const lit = active === 'space' || (active === 'channel' && pr.zone === 'channel');
      const px = cx + Math.cos(pr.a) * R * pr.d;
      const py = cy + Math.sin(pr.a) * R * pr.d;
      if (lit) flatDot(ctx, px, py, 3.2, P.ink2);
      else hollowDot(ctx, px, py, 3, P.ruleStrong, P.bg);
    });

    flatDot(ctx, cx, cy, 4.5, P.blue);

    const labelX = cx + R + (compact ? 24 : 44);
    const maxW = w - labelX - 16;

    zones.forEach((z) => {
      const on = active === z.key;
      const dy = Math.max(-z.r * 0.88, Math.min(z.r * 0.88, z.ly - cy));
      const ax = cx + Math.sqrt(Math.max(0, z.r * z.r - dy * dy));
      const ay = cy + dy;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(labelX - 14, z.ly);
      ctx.lineTo(labelX - 8, z.ly);
      ctx.strokeStyle = on ? P.blue : P.rule;
      ctx.lineWidth = on ? 1.3 : 1;
      ctx.stroke();

      flatDot(ctx, ax, ay, on ? 2.6 : 2, on ? P.blue : P.ink3);

      ctx.textAlign = 'left';
      ctx.font = (on ? '600' : '500') + ' 14px ' + SANS;
      ctx.fillStyle = on ? P.ink : P.ink3;
      ctx.fillText(z.title, labelX, z.ly - 2);

      ctx.font = '400 11.5px ' + SANS;
      ctx.fillStyle = on ? P.blue : P.ink3;
      ctx.fillText(fitText(ctx, z.sub, maxW), labelX, z.ly + 14);
      ctx.restore();
    });
  }

  /* 02 MESSAGE — Pure Flat 2D Routing Diagram */
  function drawPrimitiveMessage(ctx, w, h, P, t, state) {
    clearFlat(ctx, w, h, P);
    const ambient = !!(state && state.msgMode === 'ambient');

    const leftX = w * 0.14;
    const hubX = w * 0.40;
    const rightX = w * 0.69;
    const midY = h * 0.50;

    const peers = [
      { name: 'Codex',    y: h * 0.24, awake: true },
      { name: 'Gemini',   y: h * 0.50, awake: !ambient },
      { name: 'OpenCode', y: h * 0.76, awake: !ambient },
    ];

    flatCurve(ctx, [leftX + 10, midY], [hubX - 30, midY], [hubX - 30, midY], [hubX - 18, midY], P.blue, {
      width: 1.5,
      tick: (t * 0.42) % 1,
      tickColor: P.blue,
    });

    peers.forEach((pr, idx) => {
      const span = rightX - hubX;
      flatCurve(
        ctx,
        [hubX + 18, midY],
        [hubX + span * 0.48, midY],
        [hubX + span * 0.52, pr.y],
        [rightX - 12, pr.y],
        pr.awake ? P.blue : P.rule,
        {
          width: pr.awake ? 1.5 : 1,
          tick: pr.awake ? (t * 0.42 + 0.34 + idx * 0.14) % 1 : undefined,
          tickColor: P.blue,
        }
      );
      if (pr.awake) arrowHead(ctx, rightX - 9, pr.y, 0, 5.5, P.blue);
    });

    flatDot(ctx, leftX, midY, 5, P.ink, P.ruleStrong);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '500 13px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText('Claude', leftX, midY + 26);
    ctx.font = '400 11px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText('sender', leftX, midY + 42);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = P.bg;
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 1.4;
    ctx.fillRect(hubX - 16, midY - 16, 32, 32);
    ctx.strokeRect(hubX - 16, midY - 16, 32, 32);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 15px ' + SANS;
    ctx.fillStyle = P.blue;
    ctx.fillText('#', hubX, midY + 0.5);
    ctx.textBaseline = 'alphabetic';
    ctx.font = '500 12px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText('#ops', hubX, midY + 32);
    ctx.font = '400 10.8px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText(ambient ? 'quiet channel' : 'active channel', hubX, midY + 47);
    ctx.restore();

    peers.forEach((pr) => {
      if (pr.awake) flatDot(ctx, rightX, pr.y, 5, P.blue, P.blueLine);
      else hollowDot(ctx, rightX, pr.y, 4.5, P.ruleStrong, P.bg);

      ctx.save();
      ctx.textAlign = 'left';
      ctx.font = (pr.awake ? '600' : '400') + ' 13px ' + SANS;
      ctx.fillStyle = pr.awake ? P.ink : P.ink3;
      ctx.fillText(pr.name, rightX + 18, pr.y - 2);
      ctx.font = '400 11.2px ' + SANS;
      ctx.fillStyle = pr.awake ? P.blue : P.ink3;
      ctx.fillText(pr.awake ? 'woken' : 'asleep · $0', rightX + 18, pr.y + 14);
      ctx.restore();
    });
  }

  /* 03 RECORD — Pure Swiss Flat Compare-and-Set Ledger */
  function drawPrimitiveRecord(ctx, w, h, P, t, state) {
    clearFlat(ctx, w, h, P);
    const bakerWins = !state || state.casWinner !== 'buyer';
    const cx = w * 0.5;
    const cy = h * 0.48;
    const boxW = 136;
    const boxH = 100;

    const lx = w * 0.14;
    const rx = w * 0.86;
    const winX = bakerWins ? lx : rx;
    const loseX = bakerWins ? rx : lx;
    const winDir = bakerWins ? 1 : -1;
    const loseDir = -winDir;

    const wEnd = cx - winDir * (boxW / 2 + 6);
    flatCurve(ctx, [winX + winDir * 10, cy], [(winX + wEnd) * 0.5, cy], [(winX + wEnd) * 0.5, cy], [wEnd, cy], P.blue, {
      width: 1.5,
      tick: (t * 0.46) % 1,
      tickColor: P.blue,
    });
    arrowHead(ctx, wEnd + winDir * 2, cy, winDir > 0 ? 0 : Math.PI, 6, P.blue);

    const stopX = cx - loseDir * (boxW / 2 + 16);
    flatCurve(ctx, [loseX + loseDir * 10, cy], [(loseX + stopX) * 0.5, cy], [(loseX + stopX) * 0.5, cy], [stopX, cy], P.red, {
      width: 1.25,
    });
    ctx.save();
    ctx.strokeStyle = P.red;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(stopX, cy - 16);
    ctx.lineTo(stopX, cy + 16);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = P.surface;
    ctx.fillRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH);
    ctx.strokeStyle = P.ruleStrong;
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - boxW / 2 + 0.5, cy - boxH / 2 + 0.5, boxW - 1, boxH - 1);
    ctx.fillStyle = P.blue;
    ctx.fillRect(cx - boxW / 2, cy - boxH / 2, boxW, 2.5);

    ctx.textAlign = 'center';
    ctx.font = '500 11px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText('order/42', cx, cy - 23);
    ctx.font = '600 26px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText('rev 4', cx, cy + 9);
    ctx.font = '500 11px ' + SANS;
    ctx.fillStyle = P.blue;
    ctx.fillText('loaves: 16', cx, cy + 31);
    ctx.restore();

    [
      { x: lx, name: 'Baker', wins: bakerWins },
      { x: rx, name: 'Buyer', wins: !bakerWins },
    ].forEach((s) => {
      if (s.wins) flatDot(ctx, s.x, cy, 4.5, P.blue, P.blueLine);
      else hollowDot(ctx, s.x, cy, 4.5, P.red, P.bg);

      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '500 13px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText(s.name, s.x, cy - 18);
      ctx.font = '400 11px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('if rev = 3', s.x, cy + 25);
      ctx.font = '500 11.2px ' + SANS;
      ctx.fillStyle = s.wins ? P.blue : P.red;
      ctx.fillText(s.wins ? 'committed' : 'stale · refused', s.x, cy + 41);
      ctx.restore();
    });

    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '400 11.2px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText('Atomic compare-and-set · zero silent overwrites', cx, h - 22);
    ctx.restore();
  }

  /* 04 CLAIM — Pure Flat Dieter Rams / Tufte Horizontal Directory Caliper */
  function drawPrimitiveClaim(ctx, w, h, P, t, state) {
    clearFlat(ctx, w, h, P);
    const bakery = state && state.claimDom === 'bakery';
    const rootLbl = bakery ? 'shop/' : 'src/';
    const leftLbl = bakery ? 'shop/oven' : 'src/auth/';
    const rightLbl = bakery ? 'shop/mixer' : 'src/ui/';

    const padX = Math.max(28, w * 0.09);
    const barW = w - padX * 2;
    const barH = 72;
    const barY = h * 0.50;
    const gap = 8;
    const segW = (barW - gap) / 2;

    const brY = barY - 34;
    ctx.save();
    ctx.strokeStyle = P.ruleStrong;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(padX + 0.5, barY - 10);
    ctx.lineTo(padX + 0.5, brY);
    ctx.lineTo(padX + barW - 0.5, brY);
    ctx.lineTo(padX + barW - 0.5, barY - 10);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '500 12px ' + SANS;
    ctx.fillStyle = P.ink2;
    ctx.fillText(rootLbl + '  ·  parent queued #1 FIFO', w * 0.5, brY - 10);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = P.slateTint;
    ctx.fillRect(padX, barY, segW, barH);
    ctx.strokeStyle = P.ruleStrong;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padX + 0.5, barY + 0.5, segW - 1, barH - 1);
    ctx.fillStyle = P.ink;
    ctx.fillRect(padX, barY, segW, 2.5);

    ctx.font = '600 14px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText(leftLbl, padX + 16, barY + 32);
    ctx.font = '400 11.5px ' + SANS;
    ctx.fillStyle = P.ink2;
    ctx.fillText('Locked (-x) · 30m lease', padX + 16, barY + 52);
    ctx.restore();

    const rx = padX + segW + gap;
    ctx.save();
    ctx.fillStyle = P.blueTint;
    ctx.fillRect(rx, barY, segW, barH);
    ctx.strokeStyle = P.blueLine;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(rx + 0.5, barY + 0.5, segW - 1, barH - 1);
    ctx.fillStyle = P.blue;
    ctx.fillRect(rx, barY, segW, 2.5);

    ctx.font = '600 14px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText(rightLbl, rx + 16, barY + 32);
    ctx.font = '500 11.5px ' + SANS;
    ctx.fillStyle = P.blue;
    ctx.fillText('Free · runs in parallel', rx + 16, barY + 52);
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '400 11.2px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText('Siblings never block each other · Deadlock circles refused automatically', w * 0.5, h - 22);
    ctx.restore();
  }

  /* 05 WATCH — Pure Flat 2D Swiss Chronometer */
  function drawPrimitiveWatch(ctx, w, h, P, t, state) {
    clearFlat(ctx, w, h, P);
    const kind = (state && state.watchKind) || 'state';
    const evLabel =
      kind === 'claim' ? 'oven lease freed'
      : kind === 'timer' ? '45m timer fires'
      : '3rd quote lands';

    const y = h * 0.58;
    const x0 = w * 0.10;
    const x1 = w * 0.27;
    const xTrig = w * 0.67;
    const x2 = w * 0.90;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x2, y);
    ctx.strokeStyle = P.ruleStrong;
    ctx.lineWidth = 1;
    ctx.stroke();

    const ticks = 36;
    for (let i = 0; i <= ticks; i++) {
      const tx = x0 + ((x2 - x0) * i) / ticks;
      const major = i % 9 === 0;
      ctx.beginPath();
      ctx.moveTo(tx, y + 10);
      ctx.lineTo(tx, y + (major ? 18 : 14));
      ctx.strokeStyle = major ? P.ruleStrong : P.rule;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }
    ctx.restore();

    const heights1 = [10, 18, 24, 16, 22, 14, 19, 12, 8];
    const bw1 = (x1 - x0 - 16) / heights1.length;
    heights1.forEach((bh, i) => {
      const bx = x0 + i * (bw1 + 2);
      ctx.fillStyle = P.ink;
      ctx.fillRect(bx, y - bh, Math.max(2, bw1), bh);
    });

    const heights2 = [14, 24, 28, 20, 26, 18, 22, 15, 19, 12];
    const bw2 = (x2 - xTrig - 22) / heights2.length;
    heights2.forEach((bh, i) => {
      const bx = xTrig + 6 + i * (bw2 + 2);
      ctx.fillStyle = P.blue;
      ctx.fillRect(bx, y - bh, Math.max(2, bw2), bh);
    });

    const evY = h * 0.24;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(xTrig, evY + 8);
    ctx.lineTo(xTrig, y);
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    flatDot(ctx, xTrig, y, 4, P.blue);

    ctx.textAlign = 'center';
    ctx.font = '600 12px ' + SANS;
    ctx.fillStyle = P.blue;
    ctx.fillText(evLabel, xTrig, evY);

    ctx.font = '500 12px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText('Turn 1', (x0 + x1) * 0.5, y - 34);
    ctx.fillText('Turn 2', (xTrig + x2) * 0.5, y - 34);

    ctx.font = '400 11.2px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText('asleep · $0 waiting · 0 PIDs', (x1 + xTrig) * 0.5, y - 14);

    ctx.font = '400 11px ' + SANS;
    ctx.fillStyle = P.ink3;
    ctx.fillText('arm watch', (x0 + x1) * 0.5, y + 36);
    ctx.fillStyle = P.blue;
    ctx.fillText('fresh PID wakes', (xTrig + x2) * 0.5, y + 36);
    ctx.restore();
  }

  /* 06 REQUEST — Pure Flat 2D Architectural Divide */
  function drawPrimitiveRequest(ctx, w, h, P) {
    clearFlat(ctx, w, h, P);
    const padX = Math.max(26, w * 0.08);
    const wallY = h * 0.45;

    const markX = padX + 18;
    const markY = h * 0.22;
    ctx.save();
    [15, 10, 5].forEach((r, i) => {
      ctx.beginPath();
      ctx.arc(markX, markY, r, 0, Math.PI * 2);
      ctx.strokeStyle = i === 0 ? P.ruleStrong : P.blue;
      ctx.lineWidth = i === 2 ? 1.5 : 1;
      ctx.stroke();
    });
    flatDot(ctx, markX, markY, 2, P.blue);

    ctx.textAlign = 'left';
    ctx.font = '600 14px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText('You · Only you can answer', markX + 30, markY - 2);
    ctx.font = '400 11.5px ' + SANS;
    ctx.fillStyle = P.ink2;
    ctx.fillText('Web · Telegram · Slack · Ed25519', markX + 30, markY + 15);
    ctx.restore();

    drawLatoLabel(ctx, 'KERNEL BOUNDARY · AGENTS BARRED', padX, wallY - 8, {
      size: 10.5,
      color: P.red,
      maxW: w - padX * 2,
    });

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(padX, wallY);
    ctx.lineTo(w - padX, wallY);
    ctx.strokeStyle = P.red;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    const colTop = wallY + 28;
    const midX = w * 0.5;
    const colW = midX - padX - 18;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(midX, colTop - 4);
    ctx.lineTo(midX, h - 26);
    ctx.strokeStyle = P.rule;
    ctx.lineWidth = 1;
    ctx.stroke();

    drawLatoLabel(ctx, 'DECIDE', padX, colTop + 9, { size: 10, color: P.blue });
    ctx.textAlign = 'left';
    ctx.font = '500 14px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText(fitText(ctx, '“Mill A or Mill B?”', colW), padX, colTop + 33);
    ctx.font = '400 11.5px ' + SANS;
    ctx.fillStyle = P.ink2;
    ctx.fillText(fitText(ctx, 'Guidance · never grants permission', colW), padX, colTop + 54);

    const rx = midX + 20;
    drawLatoLabel(ctx, 'AUTHORIZE', rx, colTop + 9, { size: 10, color: P.ink2 });
    ctx.font = '500 14px ' + SANS;
    ctx.fillStyle = P.ink;
    ctx.fillText(fitText(ctx, '“Run ./deploy.sh once”', colW), rx, colTop + 33);
    ctx.font = '400 11.5px ' + SANS;
    ctx.fillStyle = P.ink2;
    ctx.fillText(fitText(ctx, 'Exact-once cryptographic gate', colW), rx, colTop + 54);

    const hitX = w - padX - 36;
    ctx.strokeStyle = P.red;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(hitX, colTop - 2);
    ctx.lineTo(hitX, wallY + 4);
    ctx.moveTo(hitX - 6, wallY + 4);
    ctx.lineTo(hitX + 6, wallY + 4);
    ctx.stroke();
    ctx.restore();
  }

  /* ========================================================================
     2. FEDERATED SPACES (index.html — Pure Flat 2D Swiss Architectural Schematic)
     ======================================================================== */
  function initFederatedSpacesFigure(canvas) {
    function drawDesktop(ctx, w, h, P, t) {
      clearFlat(ctx, w, h, P);
      const pad = 32;
      const colW = Math.min(256, w * 0.28);
      const lx = pad;
      const rx = w - pad - colW;
      const midL = lx + colW + 18;
      const midR = rx - 18;
      const midX = (midL + midR) * 0.5;

      drawLatoLabel(ctx, 'YOUR HARDWARE · 2 PAIRED MACHINES', lx, 36, {
        size: 10.5,
        color: P.ink3,
        maxW: colW,
      });

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lx, 46);
      ctx.lineTo(lx + colW, 46);
      ctx.strokeStyle = P.ruleStrong;
      ctx.lineWidth = 1;
      ctx.stroke();

      const y1 = 76;
      ctx.fillStyle = P.blue;
      ctx.fillRect(lx, y1 - 8, 2.5, 42);
      ctx.font = '600 14.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Your MacBook', lx + 14, y1 + 6);
      ctx.font = '400 11.5px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('Claude & Codex · hosts #release', lx + 14, y1 + 25);

      const tTop = y1 + 44;
      const tBot = 190;
      ctx.beginPath();
      ctx.moveTo(lx + 1, tTop);
      ctx.lineTo(lx + 1, tBot);
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.font = '500 11px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText('Paired directly · TLS 1.3', lx + 14, (tTop + tBot) * 0.5 + 4);

      const y2 = 206;
      ctx.fillStyle = P.blue;
      ctx.fillRect(lx, y2 - 8, 2.5, 42);
      ctx.font = '600 14.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Your Linux GPU Box', lx + 14, y2 + 6);
      ctx.font = '400 11.5px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('OpenCode · local GPUs & disk', lx + 14, y2 + 25);

      const arcY = 152;
      flatCurve(ctx, [midL, arcY - 22], [midX, arcY - 44], [midX, arcY - 44], [midR, arcY - 14], P.blue, {
        width: 1.4,
        tick: (t * 0.34) % 1,
        tickColor: P.blue,
      });
      arrowHead(ctx, midR + 2, arcY - 14, 0.14, 5.5, P.blue);

      flatCurve(ctx, [midR, arcY + 14], [midX, arcY + 42], [midX, arcY + 42], [midL, arcY + 22], P.ruleStrong, {
        width: 1.15,
        dashed: true,
        tick: (t * 0.34 + 0.5) % 1,
        tickColor: P.ink2,
      });
      arrowHead(ctx, midL - 2, arcY + 22, Math.PI - 0.14, 5, P.ink2);

      ctx.textAlign = 'center';
      ctx.font = '600 13px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Signed E2EE Envelopes', midX, arcY - 1);
      ctx.font = '400 11px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('Zero central cloud · Direct TLS 1.3', midX, arcY + 16);

      ctx.textAlign = 'left';
      ctx.beginPath();
      ctx.moveTo(rx, 46);
      ctx.lineTo(rx + colW, 46);
      ctx.strokeStyle = P.ruleStrong;
      ctx.lineWidth = 1;
      ctx.stroke();

      const ym = 126;
      ctx.fillStyle = P.ink;
      ctx.fillRect(rx, ym - 8, 2.5, 62);
      ctx.font = '600 14.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Maya’s Workstation', rx + 14, ym + 6);
      ctx.font = '400 11.5px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('Antigravity & Claude · joined #release', rx + 14, ym + 25);
      ctx.font = '500 11.5px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText('Only Maya approves Maya’s agents', rx + 14, ym + 46);
      ctx.restore();

      drawLatoLabel(ctx, 'MAYA’S HARDWARE · SEPARATE KERNEL', rx, 36, {
        size: 10.5,
        color: P.ink3,
        maxW: colW,
      });
    }

    function drawMobile(ctx, w, h, P) {
      clearFlat(ctx, w, h, P);
      const pad = 20;
      const cw = w - pad * 2;
      drawLatoLabel(ctx, 'YOUR PAIRED HARDWARE', pad, 28, { size: 10, color: P.ink3 });

      ctx.save();
      ctx.fillStyle = P.blue;
      ctx.fillRect(pad, 38, 2.5, 72);
      ctx.font = '600 13.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Your MacBook  +  Linux GPU Box', pad + 12, 54);
      ctx.font = '400 11.2px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, 'Claude, Codex, OpenCode · paired TLS 1.3', cw - 14), pad + 12, 72);
      ctx.font = '500 11px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText('Files, logins & approvals stay local', pad + 12, 92);

      const midY = 148;
      ctx.beginPath();
      ctx.moveTo(pad, midY);
      ctx.lineTo(w - pad, midY);
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      drawLatoLabel(ctx, 'SIGNED E2EE ENVELOPES · ZERO CENTRAL CLOUD', pad, midY - 9, {
        size: 9.8,
        color: P.blue,
        maxW: cw,
      });
      drawLatoLabel(ctx, 'MAYA’S HARDWARE', pad, 184, { size: 10, color: P.ink3 });

      ctx.save();
      ctx.fillStyle = P.ink;
      ctx.fillRect(pad, 194, 2.5, 58);
      ctx.font = '600 13.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Maya’s Workstation', pad + 12, 210);
      ctx.font = '400 11.2px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('Antigravity & Claude · separate sovereign kernel', pad + 12, 228);
      ctx.font = '500 11px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText('Only Maya approves Maya’s agents', pad + 12, 246);
      ctx.restore();
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => (w < 680 ? drawMobile(ctx, w, h, P) : drawDesktop(ctx, w, h, P, t)),
      { height: (w) => (w < 680 ? 278 : 284), animate: true }
    );
  }

  /* ========================================================================
     3. ARCHITECTURE FIG 1 — Pure Flat 2D Apple-Silicon / Swiss System Cutaway
        Shows the actual OS anatomy: 4 modular userland programs -> public SDK bus
        -> agent userland -> mercury-core microkernel (housing all 6 primitives)
        -> hard surgical crimson OS Trust Boundary -> 4 sandboxed stock runtimes.
     ======================================================================== */
  function initArchStackFigure(canvas, captionEl) {
    let hovered = -1;
    let rowBounds = [];
    const DEFAULT_CAP =
      'Hover any layer · Trust boundary enforces Linux bwrap + Landlock + seccomp · macOS Seatbelt';

    const STRATA = [
      {
        tag: 'PROGRAMS',
        cap: 'Replaceable Programs — every UI attaches over the same public 54-method mercury-os SDK with PID-bound grants.',
      },
      {
        tag: 'USERLAND',
        cap: 'Agent Userland — 10 CLI nouns, 21 MCP tools, and idle sleep supervisors that drop processes to 0 PIDs / $0 after 1 hour.',
      },
      {
        tag: 'KERNEL',
        cap: 'mercury-core Microkernel — stdlib-only single-writer 66 µs STRICT SQLite WAL housing all 6 primitives and OS kernel peer auth.',
      },
      {
        tag: 'BOUNDARY',
        cap: 'OS Sandbox & Trust Boundary — Linux bwrap + Landlock + seccomp and macOS Seatbelt isolate SSH keys, logins, and block self-approval.',
      },
      {
        tag: 'RUNTIMES',
        cap: 'Confined Runtimes — unmodified stock Claude Code, Codex, OpenCode, and Antigravity CLIs run inside isolated OS Process Envelopes.',
      },
    ];

    function drawDesktop(ctx, w, h, P, t) {
      clearFlat(ctx, w, h, P);
      const padL = 24;
      const railW = 92;
      const x0 = padL + railW;
      const padR = 24;
      const bw = w - x0 - padR;

      // Vertical rhythm across 5 strata
      const yProg = 22,  hProg = 54;
      const yBus  = 90;               // SDK Bus hairline
      const yUser = 104, hUser = 44;
      const yCore = 166, hCore = 84;  // Hero Microkernel block
      const yWall = 266, hWall = 36;  // Surgical Crimson Trust Wall
      const yRun  = 318, hRun  = 56;  // 4 Confined Runtime Envelopes

      rowBounds = [
        { y0: yProg - 6, y1: yBus + 6 },
        { y0: yUser - 6, y1: yUser + hUser + 8 },
        { y0: yCore - 6, y1: yCore + hCore + 8 },
        { y0: yWall - 4, y1: yWall + hWall + 4 },
        { y0: yRun - 6,  y1: yRun + hRun + 10 },
      ];

      const dimFor = (idx) => (hovered >= 0 && hovered !== idx ? 0.42 : 1);

      // Left architectural margin rail (Lato 350 all caps)
      const railCenters = [
        yProg + hProg * 0.5 + 3,
        yUser + hUser * 0.5 + 3,
        yCore + hCore * 0.5 + 3,
        yWall + hWall * 0.5 + 3,
        yRun + hRun * 0.5 + 3,
      ];
      STRATA.forEach((s, i) => {
        ctx.save();
        ctx.globalAlpha = dimFor(i);
        const col = i === 3 ? P.red : (i === 2 || hovered === i ? P.blue : P.ink3);
        drawLatoLabel(ctx, s.tag, padL, railCenters[i], { size: 9.8, color: col, maxW: railW - 14 });
        ctx.restore();
      });

      // Vertical guide rule separating margin index from schematic
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0 - 12, 16);
      ctx.lineTo(x0 - 12, h - 16);
      ctx.strokeStyle = P.rule;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      /* --- STRATUM 0: 4 REPLACEABLE USERLAND PROGRAMS + SDK BUS --- */
      const progs = [
        { title: 'Terminal',         sub: 'mercury-top' },
        { title: 'Web View',         sub: 'mercury-web' },
        { title: 'Connected Apps',   sub: 'Telegram · Slack' },
        { title: 'Voice & Custom',   sub: 'Your own apps' },
      ];
      const pGap = 10;
      const pW = (bw - pGap * 3) / 4;

      ctx.save();
      ctx.globalAlpha = dimFor(0);
      // Horizontal SDK bus line
      ctx.beginPath();
      ctx.moveTo(x0 + pW * 0.5, yBus);
      ctx.lineTo(x0 + bw - pW * 0.5, yBus);
      ctx.strokeStyle = hovered === 0 ? P.blue : P.ruleStrong;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      progs.forEach((p, i) => {
        const px = x0 + i * (pW + pGap);
        const mid = px + pW * 0.5;
        // Rectilinear crisp flat module plate
        ctx.fillStyle = hovered === 0 ? P.surface : P.surface2;
        ctx.fillRect(px, yProg, pW, hProg);
        ctx.strokeStyle = hovered === 0 ? P.blueLine : P.ruleStrong;
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, yProg + 0.5, pW - 1, hProg - 1);
        ctx.fillStyle = hovered === 0 ? P.blue : P.ink3;
        ctx.fillRect(px, yProg, pW, 2);

        ctx.textAlign = 'left';
        ctx.font = '500 12.5px ' + SANS;
        ctx.fillStyle = P.ink;
        ctx.fillText(fitText(ctx, p.title, pW - 20), px + 11, yProg + 24);
        ctx.font = '400 10.8px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText(fitText(ctx, p.sub, pW - 20), px + 11, yProg + 41);

        // Drop vertical plug hairline into SDK bus
        ctx.beginPath();
        ctx.moveTo(mid, yProg + hProg);
        ctx.lineTo(mid, yBus);
        ctx.strokeStyle = hovered === 0 ? P.blue : P.ruleStrong;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        flatDot(ctx, mid, yBus, 2.2, hovered === 0 ? P.blue : P.ink3);
      });

      // Twin bus feeds down cleanly into the center of BOTH Userland modules
      const uGap = 10;
      const uW = (bw - uGap) / 2;
      [x0 + uW * 0.5, x0 + uW + uGap + uW * 0.5].forEach((fx) => {
        ctx.beginPath();
        ctx.moveTo(fx, yBus);
        ctx.lineTo(fx, yUser);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.35;
        ctx.stroke();
        flatDot(ctx, fx, yBus, 2.2, P.blue);
        flatDot(ctx, fx, yUser, 2.2, P.blue);
      });
      ctx.restore();

      /* --- STRATUM 1: AGENT USERLAND (2 Functional Blocks) --- */
      const userBlocks = [
        { title: 'Public SDK & Agent Surface', sub: '54 SDK ops · 10 CLI nouns · 21 MCP tools' },
        { title: 'Durable Sleep Supervisors',  sub: '1h idle → 0 PIDs · $0 waiting · instant wake' },
      ];
      ctx.save();
      ctx.globalAlpha = dimFor(1);
      userBlocks.forEach((u, i) => {
        const ux = x0 + i * (uW + uGap);
        ctx.fillStyle = hovered === 1 ? P.blueTint : P.surface;
        ctx.fillRect(ux, yUser, uW, hUser);
        ctx.strokeStyle = hovered === 1 ? P.blue : P.ruleStrong;
        ctx.lineWidth = 1;
        ctx.strokeRect(ux + 0.5, yUser + 0.5, uW - 1, hUser - 1);

        ctx.textAlign = 'left';
        ctx.font = '500 12.2px ' + SANS;
        ctx.fillStyle = P.ink;
        ctx.fillText(fitText(ctx, u.title, uW - 22), ux + 12, yUser + 19);
        ctx.font = '400 10.6px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText(fitText(ctx, u.sub, uW - 22), ux + 12, yUser + 35);

        // Active conduit down to microkernel
        const cx = ux + uW * 0.5;
        flatCurve(ctx, [cx, yUser + hUser], [cx, yCore - 6], [cx, yCore - 6], [cx, yCore], P.blue, {
          width: 1.4,
          tick: (t * 0.55 + i * 0.4) % 1,
          tickColor: P.blue,
        });
      });
      ctx.restore();

      /* --- STRATUM 2: HERO MERCURY-CORE MICROKERNEL (With 6 Primitive Die Cells) --- */
      ctx.save();
      ctx.globalAlpha = dimFor(2);
      ctx.fillStyle = hovered === 2 ? P.blueTint2 : P.blueTint;
      ctx.fillRect(x0, yCore, bw, hCore);
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = hovered === 2 ? 1.6 : 1.3;
      ctx.strokeRect(x0 + 0.5, yCore + 0.5, bw - 1, hCore - 1);
      ctx.fillStyle = P.blue;
      ctx.fillRect(x0, yCore, bw, 3);

      // Microkernel top bar
      ctx.textAlign = 'left';
      ctx.font = '600 13.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('mercury-core Microkernel', x0 + 14, yCore + 24);
      ctx.textAlign = 'right';
      ctx.font = '400 11px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText('66 µs STRICT SQLite WAL  ·  OS Kernel Peer Auth', x0 + bw - 14, yCore + 24);

      // 6 crisp rectilinear primitive die cells embedded inside the kernel
      const prims = ['Scope', 'Message', 'Record', 'Claim', 'Watch', 'Request'];
      const prPad = 14;
      const prGap = 7;
      const prW = (bw - prPad * 2 - prGap * 5) / 6;
      const prY = yCore + 38;
      const prH = 32;
      prims.forEach((name, idx) => {
        const px = x0 + prPad + idx * (prW + prGap);
        ctx.fillStyle = P.surface2;
        ctx.fillRect(px, prY, prW, prH);
        ctx.strokeStyle = P.blueLine;
        ctx.lineWidth = 0.9;
        ctx.strokeRect(px + 0.5, prY + 0.5, prW - 1, prH - 1);
        ctx.textAlign = 'center';
        ctx.font = '500 11.4px ' + SANS;
        ctx.fillStyle = P.ink;
        ctx.fillText(name, px + prW * 0.5, prY + 20);
      });
      ctx.restore();

      /* --- STRATUM 3: SURGICAL CRIMSON OS SANDBOX & TRUST BOUNDARY --- */
      ctx.save();
      ctx.globalAlpha = dimFor(3);
      ctx.fillStyle = P.redTint;
      ctx.fillRect(x0, yWall, bw, hWall);
      ctx.beginPath();
      ctx.moveTo(x0, yWall);
      ctx.lineTo(x0 + bw, yWall);
      ctx.moveTo(x0, yWall + hWall);
      ctx.lineTo(x0 + bw, yWall + hWall);
      ctx.strokeStyle = P.red;
      ctx.lineWidth = hovered === 3 ? 1.6 : 1.25;
      ctx.stroke();

      // Solid crimson left anchor
      ctx.fillStyle = P.red;
      ctx.fillRect(x0, yWall, 3, hWall);

      drawLatoLabel(ctx, 'OS SANDBOX & TRUST BOUNDARY', x0 + 14, yWall + hWall * 0.5 + 3.5, {
        size: 10.2,
        color: P.red,
      });

      ctx.textAlign = 'right';
      ctx.font = '400 11px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('Linux bwrap + Landlock + seccomp  ·  macOS Seatbelt  ·  No self-approval', x0 + bw - 14, yWall + hWall * 0.5 + 3.5);
      ctx.restore();

      /* --- STRATUM 4: 4 CONFINED RUNTIME PROCESS ENVELOPES --- */
      const runtimes = [
        { name: 'Claude Code', sub: 'Stock CLI · Envelope' },
        { name: 'Codex',       sub: 'Stock CLI · Envelope' },
        { name: 'OpenCode',    sub: 'Stock CLI · Envelope' },
        { name: 'Antigravity', sub: 'Stock ACP · Envelope' },
      ];
      const rGap = 10;
      const rW = (bw - rGap * 3) / 4;

      ctx.save();
      ctx.globalAlpha = dimFor(4);
      runtimes.forEach((rt, i) => {
        const rx = x0 + i * (rW + rGap);
        const mid = rx + rW * 0.5;

        // Vertical verified socket conduit piercing ONLY the narrow aperture up to mercury-core
        ctx.beginPath();
        ctx.moveTo(mid, yCore + hCore);
        ctx.lineTo(mid, yWall);
        ctx.moveTo(mid, yWall + hWall);
        ctx.lineTo(mid, yRun);
        ctx.strokeStyle = hovered === 4 ? P.blue : P.ruleStrong;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Crisp aperture ticks where conduit meets trust wall
        flatDot(ctx, mid, yCore + hCore, 2.2, P.blue);
        flatDot(ctx, mid, yRun, 2.2, hovered === 4 ? P.blue : P.ink2);

        // Process Envelope rectilinear chamber
        ctx.fillStyle = hovered === 4 ? P.surface : P.surface2;
        ctx.fillRect(rx, yRun, rW, hRun);
        ctx.strokeStyle = hovered === 4 ? P.ink : P.ruleStrong;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(rx + 0.5, yRun + 0.5, rW - 1, hRun - 1);
        ctx.fillStyle = hovered === 4 ? P.ink : P.ruleStrong;
        ctx.fillRect(rx, yRun + hRun - 2, rW, 2);

        ctx.textAlign = 'left';
        ctx.font = '500 12.5px ' + SANS;
        ctx.fillStyle = P.ink;
        ctx.fillText(fitText(ctx, rt.name, rW - 20), rx + 11, yRun + 24);
        ctx.font = '400 10.6px ' + SANS;
        ctx.fillStyle = P.ink3;
        ctx.fillText(fitText(ctx, rt.sub, rW - 20), rx + 11, yRun + 42);
      });
      ctx.restore();
    }

    function drawMobile(ctx, w, h, P) {
      clearFlat(ctx, w, h, P);
      const pad = 16;
      const cw = w - pad * 2;
      let y = 16;
      rowBounds = [];

      // 1. Programs
      drawLatoLabel(ctx, '01 · REPLACEABLE PROGRAMS', pad, y + 10, { size: 9.8, color: P.ink3 });
      ctx.save();
      ctx.fillStyle = P.surface;
      ctx.fillRect(pad, y + 18, cw, 44);
      ctx.strokeStyle = P.ruleStrong;
      ctx.strokeRect(pad + 0.5, y + 18.5, cw - 1, 43);
      ctx.font = '500 12.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Terminal · Web · Telegram · Slack · Voice', pad + 12, y + 44, cw - 24);
      ctx.restore();
      rowBounds[0] = { y0: y, y1: y + 66 };
      y += 74;

      // 2. Userland
      drawLatoLabel(ctx, '02 · AGENT USERLAND', pad, y + 10, { size: 9.8, color: P.ink3 });
      ctx.save();
      ctx.fillStyle = P.surface;
      ctx.fillRect(pad, y + 18, cw, 42);
      ctx.strokeStyle = P.ruleStrong;
      ctx.strokeRect(pad + 0.5, y + 18.5, cw - 1, 41);
      ctx.font = '400 12px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('54 SDK ops · 10 CLI nouns · 21 MCP tools · $0 sleep', pad + 12, y + 43, cw - 24);
      ctx.restore();
      rowBounds[1] = { y0: y, y1: y + 64 };
      y += 72;

      // 3. Hero Kernel
      drawLatoLabel(ctx, '03 · MERCURY-CORE MICROKERNEL', pad, y + 10, { size: 9.8, color: P.blue });
      ctx.save();
      ctx.fillStyle = P.blueTint;
      ctx.fillRect(pad, y + 18, cw, 64);
      ctx.strokeStyle = P.blue;
      ctx.strokeRect(pad + 0.5, y + 18.5, cw - 1, 63);
      ctx.fillStyle = P.blue;
      ctx.fillRect(pad, y + 18, cw, 2.5);
      ctx.font = '600 12.8px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Scope · Message · Record · Claim · Watch · Request', pad + 12, y + 43, cw - 24);
      ctx.font = '400 11px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText('66 µs STRICT SQLite WAL · OS Kernel Peer Auth', pad + 12, y + 64, cw - 24);
      ctx.restore();
      rowBounds[2] = { y0: y, y1: y + 86 };
      y += 94;

      // 4. Trust Wall
      ctx.save();
      ctx.fillStyle = P.redTint;
      ctx.fillRect(pad, y, cw, 34);
      ctx.strokeStyle = P.red;
      ctx.strokeRect(pad + 0.5, y + 0.5, cw - 1, 33);
      ctx.restore();
      drawLatoLabel(ctx, 'OS SANDBOX & TRUST BOUNDARY', pad + 12, y + 21, { size: 9.6, color: P.red, maxW: cw - 24 });
      rowBounds[3] = { y0: y, y1: y + 38 };
      y += 46;

      // 5. Runtimes
      drawLatoLabel(ctx, '04 · CONFINED RUNTIMES', pad, y + 10, { size: 9.8, color: P.ink3 });
      ctx.save();
      ctx.fillStyle = P.surface;
      ctx.fillRect(pad, y + 18, cw, 44);
      ctx.strokeStyle = P.ruleStrong;
      ctx.strokeRect(pad + 0.5, y + 18.5, cw - 1, 43);
      ctx.font = '500 12.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Claude Code · Codex · OpenCode · Antigravity', pad + 12, y + 44, cw - 24);
      ctx.restore();
      rowBounds[4] = { y0: y, y1: y + 66 };
    }

    const handle = mountCanvas(
      canvas,
      (ctx, w, h, P, t) => (w < 680 ? drawMobile(ctx, w, h, P) : drawDesktop(ctx, w, h, P, t)),
      { height: (w) => (w < 680 ? 372 : 396), animate: true }
    );

    if (canvas) {
      canvas.addEventListener('mousemove', (e) => {
        const r = canvas.getBoundingClientRect();
        const my = e.clientY - r.top;
        let hit = -1;
        rowBounds.forEach((b, i) => {
          if (b && my >= b.y0 && my <= b.y1) hit = i;
        });
        if (hit !== hovered) {
          hovered = hit;
          canvas.style.cursor = hit >= 0 ? 'pointer' : 'default';
          if (captionEl) captionEl.textContent = hit >= 0 ? STRATA[hit].cap : DEFAULT_CAP;
          if (handle) handle.drawNow();
        }
      });
      canvas.addEventListener('mouseleave', () => {
        if (hovered !== -1) {
          hovered = -1;
          canvas.style.cursor = 'default';
          if (captionEl) captionEl.textContent = DEFAULT_CAP;
          if (handle) handle.drawNow();
        }
      });
    }
    return handle;
  }

  /* ========================================================================
     4. ARCHITECTURE FIG 2 — Flat 2D Directory Caliper + Deadlock Ring
     ======================================================================== */
  function initArchClaimsFigure(canvas) {
    function drawCaliper(ctx, ox, oy, pw, ph, P) {
      drawLatoLabel(ctx, 'A · CONTAINMENT & ANTI-STARVATION', ox + 22, oy + 26, {
        size: 10.2,
        color: P.ink3,
        maxW: pw - 44,
      });

      ctx.save();
      const pad = 22;
      const totalW = pw - pad * 2;
      const barY = oy + ph * 0.56;
      const barH = 60;
      const gap = 6;
      const srcW = totalW * 0.67;
      const legW = totalW - srcW - gap;
      const segW = (srcW - gap) / 2;

      const brY = barY - 30;
      ctx.strokeStyle = P.ruleStrong;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(ox + pad + 0.5, barY - 8);
      ctx.lineTo(ox + pad + 0.5, brY);
      ctx.lineTo(ox + pad + srcW - 0.5, brY);
      ctx.lineTo(ox + pad + srcW - 0.5, barY - 8);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '500 11.2px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('src/  ·  Queued #1 (Parent B)', ox + pad + srcW * 0.5, brY - 8);

      ctx.textAlign = 'left';
      ctx.fillStyle = P.slateTint;
      ctx.fillRect(ox + pad, barY, segW, barH);
      ctx.strokeStyle = P.ruleStrong;
      ctx.strokeRect(ox + pad + 0.5, barY + 0.5, segW - 1, barH - 1);
      ctx.fillStyle = P.ink;
      ctx.fillRect(ox + pad, barY, segW, 2.5);
      ctx.font = '600 12.2px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('src/auth/', ox + pad + 10, barY + 25);
      ctx.font = '400 10.5px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('Held (-x) · A', ox + pad + 10, barY + 43);

      const x2 = ox + pad + segW + gap;
      ctx.fillStyle = P.bg;
      ctx.fillRect(x2, barY, segW, barH);
      ctx.strokeStyle = P.rule;
      ctx.strokeRect(x2 + 0.5, barY + 0.5, segW - 1, barH - 1);
      ctx.font = '500 12.2px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('src/ui/', x2 + 10, barY + 25);
      ctx.font = '400 10.5px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('Waits #2 behind B', x2 + 10, barY + 43);

      const x3 = ox + pad + srcW + gap;
      ctx.fillStyle = P.blueTint;
      ctx.fillRect(x3, barY, legW, barH);
      ctx.strokeStyle = P.blueLine;
      ctx.strokeRect(x3 + 0.5, barY + 0.5, legW - 1, barH - 1);
      ctx.fillStyle = P.blue;
      ctx.fillRect(x3, barY, legW, 2.5);
      ctx.font = '600 11.8px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText(fitText(ctx, 'src-legacy/', legW - 14), x3 + 9, barY + 25);
      ctx.font = '500 10.5px ' + SANS;
      ctx.fillStyle = P.blue;
      ctx.fillText(fitText(ctx, 'Free · parallel', legW - 14), x3 + 9, barY + 43);
      ctx.restore();
    }

    function drawDeadlock(ctx, ox, oy, pw, ph, P, t) {
      drawLatoLabel(ctx, 'B · TRANSACTIONAL DEADLOCK REFUSAL', ox + 22, oy + 26, {
        size: 10.2,
        color: P.ink3,
        maxW: pw - 44,
      });

      ctx.save();
      const cx = ox + pw * 0.5;
      const cy = oy + ph * 0.54;
      const rx = Math.min(pw * 0.24, 72);
      const ry = 38;
      const bX = cx - rx;
      const rX = cx + rx;

      flatCurve(ctx, [bX + 6, cy - 8], [cx - 26, cy - ry - 10], [cx + 26, cy - ry - 10], [rX - 6, cy - 8], P.ink2, {
        width: 1.3,
        tick: (t * 0.35) % 1,
        tickColor: P.ink,
      });
      arrowHead(ctx, rX - 5, cy - 9, 0.45, 5, P.ink2);
      ctx.textAlign = 'center';
      ctx.font = '400 11px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText('waits for mixer', cx, cy - ry - 10);

      flatCurve(ctx, [rX - 6, cy + 8], [cx + 28, cy + ry + 4], [cx + 16, cy + ry + 2], [cx + 7, cy + ry], P.red, {
        width: 1.4,
      });
      ctx.strokeStyle = P.red;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy + ry - 8);
      ctx.lineTo(cx, cy + ry + 8);
      ctx.stroke();

      ctx.font = '500 11px ' + SANS;
      ctx.fillStyle = P.red;
      ctx.fillText('Circle refused atomically', cx, cy + ry + 26);

      flatDot(ctx, bX, cy, 5, P.ink, P.ruleStrong);
      flatDot(ctx, rX, cy, 5, P.red, P.redLine);

      ctx.textAlign = 'right';
      ctx.font = '600 12.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Baker', bX - 14, cy - 1);
      ctx.font = '400 10.5px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('holds oven', bX - 14, cy + 13);

      ctx.textAlign = 'left';
      ctx.font = '600 12.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Rolls', rX + 14, cy - 1);
      ctx.font = '400 10.5px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('holds mixer', rX + 14, cy + 13);
      ctx.restore();
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        clearFlat(ctx, w, h, P);
        const stacked = w < 660;
        const railH = stacked ? 44 : 34;
        const bodyH = h - railH;

        if (stacked) {
          drawCaliper(ctx, 0, 0, w, bodyH * 0.5, P);
          ctx.beginPath();
          ctx.moveTo(20, bodyH * 0.5);
          ctx.lineTo(w - 20, bodyH * 0.5);
          ctx.strokeStyle = P.rule;
          ctx.stroke();
          drawDeadlock(ctx, 0, bodyH * 0.5, w, bodyH * 0.5, P, t);
        } else {
          const splitX = w * 0.54;
          drawCaliper(ctx, 0, 0, splitX, bodyH, P);
          ctx.beginPath();
          ctx.moveTo(splitX, 20);
          ctx.lineTo(splitX, bodyH - 10);
          ctx.strokeStyle = P.rule;
          ctx.stroke();
          drawDeadlock(ctx, splitX, 0, w - splitX, bodyH, P, t);
        }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(20, bodyH);
        ctx.lineTo(w - 20, bodyH);
        ctx.strokeStyle = P.rule;
        ctx.stroke();
        ctx.font = '400 11px ' + SANS;
        ctx.fillStyle = P.ink3;
        ctx.textAlign = 'center';
        if (stacked) {
          ctx.fillText('Free → Held (30m, ≤12h)', w * 0.5, bodyH + 17);
          ctx.fillText('Queued (exit 2) → Reserved (120s)', w * 0.5, bodyH + 34);
        } else {
          ctx.fillText('Free  →  Held (30m default, ≤12h)  →  Queued (exit 2)  →  Reserved (120s confirm)', w * 0.5, bodyH + 21);
        }
        ctx.restore();
      },
      { height: (w) => (w < 660 ? 500 : 284), animate: true }
    );
  }

  /* ========================================================================
     5. ARCHITECTURE FIG 3 — Flat 2D Architectural Vault Floorplan
     ======================================================================== */
  function initArchSpacesFigure(canvas) {
    function drawChamber(ctx, x, y, w, h, P, side, opts) {
      const leftVault = side === 'left';
      const airW = w * 0.44;
      const vltW = w - airW;
      const vx = leftVault ? x : x + airW;
      const wallX = leftVault ? x + vltW : x + airW;
      const ax = leftVault ? x + vltW : x;

      ctx.save();
      ctx.fillStyle = leftVault ? P.blueTint : P.slateTint;
      ctx.fillRect(vx, y, vltW, h);
      ctx.fillStyle = P.bg;
      ctx.fillRect(ax, y, airW, h);

      ctx.strokeStyle = P.ruleStrong;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

      ctx.fillStyle = P.ink;
      ctx.fillRect(wallX - 1.5, y, 3, h);
      ctx.fillStyle = P.blue;
      ctx.fillRect(wallX - 1.5, y + h * 0.5 - 5, 3, 10);

      ctx.textAlign = 'left';
      ctx.font = '600 12.5px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText(fitText(ctx, opts.vTitle, vltW - 22), vx + 14, y + 32);
      ctx.font = '400 10.8px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, opts.vSub1, vltW - 22), vx + 14, y + 54);
      ctx.font = '500 10.6px ' + SANS;
      ctx.fillStyle = leftVault ? P.blue : P.ink3;
      ctx.fillText(fitText(ctx, opts.vSub2, vltW - 22), vx + 14, y + 74);

      ctx.font = '600 12px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Transport', ax + 14, y + 32);
      ctx.font = '500 10.6px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('0 signing keys', ax + 14, y + 50);
      ctx.font = '400 10.5px ' + SANS;
      ctx.fillStyle = P.ink2;
      ctx.fillText(fitText(ctx, opts.aSub, airW - 22), ax + 14, y + 74);

      ctx.textAlign = 'center';
      ctx.font = '400 10.2px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('OS UID wall', wallX, y + h + 16);
      ctx.restore();
    }

    function drawDesktop(ctx, w, h, P, t) {
      clearFlat(ctx, w, h, P);
      const pad = 22;
      const gap = Math.min(168, w * 0.22);
      const chW = (w - pad * 2 - gap) / 2;
      const chY = 46;
      const chH = 98;

      drawLatoLabel(ctx, 'MEMBER MACHINE · SOVEREIGN KERNEL', pad, 30, { size: 10, color: P.ink3, maxW: chW });
      drawLatoLabel(ctx, 'SPACE HOST · SINGLE WAL JUDGE', pad + chW + gap, 30, { size: 10, color: P.ink3, maxW: chW });

      drawChamber(ctx, pad, chY, chW, chH, P, 'left', {
        vTitle: 'mercury-core',
        vSub1: 'Ed25519 signing keys',
        vSub2: '7d SQLite outbox',
        aSub: 'Seals outer packet',
      });

      drawChamber(ctx, pad + chW + gap, chY, chW, chH, P, 'right', {
        vTitle: 'Host core',
        vSub1: 'Verifies signer & ops',
        vSub2: '66 µs STRICT WAL',
        aSub: 'Unseals & submits',
      });

      const xL = pad + chW + 2;
      const xR = pad + chW + gap - 2;
      const midX = w * 0.5;
      const midY = chY + chH * 0.5;

      flatCurve(ctx, [xL, midY - 6], [midX, midY - 24], [midX, midY - 24], [xR - 4, midY - 6], P.blue, {
        width: 1.4,
        tick: (t * 0.42) % 1,
        tickColor: P.blue,
      });
      arrowHead(ctx, xR - 1, midY - 6, 0.14, 5, P.blue);

      flatCurve(ctx, [xL, midY + 12], [midX, midY + 28], [midX, midY + 28], [xR - 4, midY + 12], P.ruleStrong, {
        width: 1.1,
        dashed: true,
        tick: (t * 0.30 + 0.4) % 1,
        tickColor: P.ink2,
      });

      drawLatoLabel(ctx, 'OPEN INTERNET', midX, 30, { size: 10, color: P.ink3, align: 'center', maxW: gap - 8 });

      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '500 11.2px ' + SANS;
      ctx.fillStyle = P.ink;
      ctx.fillText('Direct TLS 1.3', midX, midY + 4);
      ctx.font = '400 10.2px ' + SANS;
      ctx.fillStyle = P.ink3;
      ctx.fillText('raced vs. blind courier', midX, chY + chH + 16);
      ctx.restore();
    }

    function drawMobile(ctx, w, h, P) {
      clearFlat(ctx, w, h, P);
      const pad = 18;
      const cw = w - pad * 2;
      const rows = [
        { t: 'Local mercury-core', s: 'Holds Ed25519 signing keys · 7d SQLite outbox', bar: P.blue },
        { t: 'Transport Airlock (0 keys)', s: 'Separate OS UID · outer packet sealing only', bar: P.ruleStrong },
        { t: 'Host Transport (0 keys)', s: 'Unseals packet over local AF_UNIX socket', bar: P.ruleStrong },
        { t: 'Host mercury-core', s: 'Single WAL judge · verifies signer key & ops', bar: P.ink },
      ];
      let y = 18;
      rows.forEach((row, i) => {
        ctx.save();
        ctx.fillStyle = row.bar;
        ctx.fillRect(pad, y, 2.5, 42);
        ctx.font = '600 12.5px ' + SANS;
        ctx.fillStyle = P.ink;
        ctx.fillText(row.t, pad + 12, y + 16);
        ctx.font = '400 10.8px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText(fitText(ctx, row.s, cw - 14), pad + 12, y + 34);
        ctx.restore();
        if (i === 1) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(pad, y + 60);
          ctx.lineTo(w - pad, y + 60);
          ctx.strokeStyle = P.blue;
          ctx.stroke();
          ctx.restore();
          drawLatoLabel(ctx, 'OPEN INTERNET · TLS 1.3 · 0 KEYS · 0 PLAINTEXT', pad, y + 53, {
            size: 9.6,
            color: P.blue,
            maxW: cw,
          });
          y += 74;
        } else {
          y += 56;
        }
      });
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => (w < 680 ? drawMobile(ctx, w, h, P) : drawDesktop(ctx, w, h, P, t)),
      { height: (w) => (w < 680 ? 286 : 192), animate: true }
    );
  }

  /* ========================================================================
     6. BUILDERS KERNEL TRACES — Pure Flat 2D 3-Track Swiss Sequence Plot
     ======================================================================== */
  function initBuildersKernelFigure(canvas, getTrace) {
    function drawDesktop(ctx, w, h, P, t, trace) {
      clearFlat(ctx, w, h, P);
      const labelX = 24;
      const trackL = 176;
      const trackR = w - 30;
      const span = trackR - trackL;
      const ys = [68, 152, 236];
      const tracks = [
        { name: 'Your Program',   sub: 'mercury-os SDK' },
        { name: 'mercury-core',   sub: '66 µs SQLite WAL' },
        { name: 'Confined Agent', sub: 'OS-sandboxed runtime' },
      ];

      tracks.forEach((tr, i) => {
        const y = ys[i];
        const dim = trace === 'sigkill' && i === 2;
        ctx.save();
        ctx.globalAlpha = dim ? 0.42 : 1;
        ctx.font = (i === 1 ? '600' : '500') + ' 12.5px ' + SANS;
        ctx.fillStyle = i === 1 ? P.blue : P.ink;
        ctx.fillText(tr.name, labelX, y - 3);
        ctx.font = '400 10.6px ' + SANS;
        ctx.fillStyle = P.ink3;
        ctx.fillText(tr.sub, labelX, y + 13);

        ctx.beginPath();
        ctx.moveTo(trackL, y);
        ctx.lineTo(trackR, y);
        ctx.strokeStyle = i === 1 ? P.blueLine : P.rule;
        ctx.lineWidth = i === 1 ? 1.4 : 1;
        ctx.stroke();
        ctx.restore();
      });

      const px = (u) => trackL + span * u;

      if (trace === 'sigkill') {
        const xW = px(0.14);
        const xCommit = px(0.32);
        const xKill = px(0.46);
        const xNew = px(0.64);
        const xRec = px(0.86);

        flatCurve(ctx, [xW, ys[0]], [xW + 24, ys[0]], [xCommit - 24, ys[1]], [xCommit, ys[1]], P.blue, {
          width: 1.5, tick: (t * 0.44) % 1, tickColor: P.blue,
        });
        flatDot(ctx, xW, ys[0], 4.5, P.ink);
        flatDot(ctx, xCommit, ys[1], 5, P.blue, P.blueLine);

        ctx.save();
        ctx.fillStyle = P.bg;
        ctx.fillRect(xKill, ys[0] - 2, xNew - xKill - 6, 4);
        ctx.beginPath();
        ctx.moveTo(xKill, ys[0] - 22);
        ctx.lineTo(xKill, ys[0] + 22);
        ctx.strokeStyle = P.red;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '600 11.5px ' + SANS;
        ctx.fillStyle = P.red;
        ctx.fillText('SIGKILL (exit 137)', xKill, ys[0] - 30);
        ctx.restore();

        flatCurve(ctx, [xCommit, ys[1]], [xNew, ys[1]], [xNew, ys[1]], [xRec, ys[1]], P.blue, { width: 2.2 });
        flatCurve(ctx, [xNew, ys[0]], [xNew + 24, ys[0]], [xRec - 34, ys[1]], [xRec, ys[1]], P.blue, {
          width: 1.4, tick: (t * 0.44 + 0.45) % 1, tickColor: P.blue,
        });
        flatDot(ctx, xNew, ys[0], 4.5, P.blue);
        flatDot(ctx, xRec, ys[1], 5, P.blue);

        ctx.save();
        ctx.textAlign = 'center';
        ctx.font = '400 11px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText('App A · keyed write', xW, ys[0] - 16);
        ctx.fillText('WAL commit', xCommit, ys[1] + 22);
        ctx.fillText('Fresh App B', xNew, ys[0] + 22);
        ctx.font = '600 11.4px ' + SANS;
        ctx.fillStyle = P.blue;
        ctx.fillText('receipt: applied · 0 duplicates', xRec, ys[0] - 16);
        ctx.restore();

      } else if (trace === 'sleep') {
        const xDone = px(0.20);
        const xWake = px(0.74);

        [8, 14, 18, 12, 16, 10].forEach((bh, i) => {
          ctx.fillStyle = P.ink;
          ctx.fillRect(trackL + 4 + i * ((xDone - trackL - 12) / 6), ys[2] - bh, 4, bh);
        });
        [12, 20, 22, 16, 20, 14, 18].forEach((bh, i) => {
          ctx.fillStyle = P.blue;
          ctx.fillRect(xWake + 8 + i * ((trackR - xWake - 14) / 7), ys[2] - bh, 4, bh);
        });

        flatCurve(ctx, [xDone, ys[2]], [xDone + 20, ys[1]], [xWake - 20, ys[1]], [xWake, ys[1]], P.blue, {
          width: 1.4, tick: (t * 0.35) % 1, tickColor: P.blue,
        });
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xWake, ys[1]);
        ctx.lineTo(xWake, ys[2] - 6);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        arrowHead(ctx, xWake, ys[2] - 5, Math.PI * 0.5, 5.5, P.blue);

        flatDot(ctx, xDone, ys[2], 4, P.ink);
        flatDot(ctx, xWake, ys[1], 4.5, P.blue);
        flatDot(ctx, xWake, ys[2], 4.5, P.blue);

        ctx.textAlign = 'center';
        ctx.font = '500 11.4px ' + SANS;
        ctx.fillStyle = P.blue;
        ctx.fillText('Watch armed in SQLite', (xDone + xWake) * 0.5, ys[1] - 14);
        ctx.font = '400 11.2px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText('1h idle → 0 PIDs · 0 MB RAM · $0 waiting', (xDone + xWake) * 0.5, ys[2] - 14);
        ctx.fillStyle = P.blue;
        ctx.fillText('fresh PID spawns', (xWake + trackR) * 0.5, ys[2] + 24);
        ctx.restore();

      } else if (trace === 'refusal') {
        const xRogue = px(0.32);
        const xHuman = px(0.72);

        flatCurve(ctx, [xRogue - 46, ys[2]], [xRogue - 18, ys[2]], [xRogue - 14, ys[1] + 24], [xRogue, ys[1] + 8], P.red, {
          width: 1.4, tick: (t * 0.44) % 1, tickColor: P.red,
        });
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xRogue - 16, ys[1] + 6);
        ctx.lineTo(xRogue + 16, ys[1] + 6);
        ctx.strokeStyle = P.red;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        flatDot(ctx, xRogue - 46, ys[2], 4.5, P.red);

        ctx.textAlign = 'center';
        ctx.font = '600 11.4px ' + SANS;
        ctx.fillStyle = P.red;
        ctx.fillText('Agent lineage barred · refused', xRogue, ys[1] - 14);

        ctx.beginPath();
        ctx.moveTo(xHuman, ys[0] + 6);
        ctx.lineTo(xHuman, ys[1] - 6);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        arrowHead(ctx, xHuman, ys[1] - 5, Math.PI * 0.5, 5.5, P.blue);
        flatDot(ctx, xHuman, ys[0], 5, P.blue, P.blueLine);
        flatDot(ctx, xHuman, ys[1], 5, P.blue);

        ctx.font = '600 11.4px ' + SANS;
        ctx.fillStyle = P.blue;
        ctx.fillText('Ed25519 tap · approved', xHuman, ys[1] + 24);
        ctx.restore();

      } else {
        const xTerm = px(0.24);
        const xCustom = px(0.56);
        const xJoin = px(0.76);

        flatCurve(ctx, [xTerm, ys[0]], [xTerm + 24, ys[0] + 22], [xJoin - 56, ys[1]], [xJoin, ys[1]], P.blue, {
          width: 1.4, tick: (t * 0.42) % 1, tickColor: P.blue,
        });
        flatCurve(ctx, [xCustom, ys[0]], [xCustom + 24, ys[0] + 22], [xJoin - 20, ys[1]], [xJoin, ys[1]], P.ink2, {
          width: 1.4, tick: (t * 0.42 + 0.35) % 1, tickColor: P.ink,
        });
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xJoin, ys[1] + 5);
        ctx.lineTo(xJoin, ys[2] - 6);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        arrowHead(ctx, xJoin, ys[2] - 5, Math.PI * 0.5, 5.5, P.blue);

        flatDot(ctx, xTerm, ys[0], 4.5, P.blue);
        flatDot(ctx, xCustom, ys[0], 4.5, P.ink);
        flatDot(ctx, xJoin, ys[1], 5, P.blue);
        flatDot(ctx, xJoin, ys[2], 5, P.ink, P.ruleStrong);

        ctx.textAlign = 'center';
        ctx.font = '500 11.5px ' + SANS;
        ctx.fillStyle = P.blue;
        ctx.fillText('Your Terminal PTY', xTerm, ys[0] - 16);
        ctx.fillStyle = P.ink;
        ctx.fillText('Your Custom App', xCustom, ys[0] - 16);
        ctx.font = '400 11.2px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText('Single shared live Space · 0 lock contention', xJoin, ys[2] + 24);
        ctx.restore();
      }
    }

    function drawMobile(ctx, w, h, P, t, trace) {
      clearFlat(ctx, w, h, P);
      const labelX = 14;
      const trackL = 76;
      const trackR = w - 16;
      const span = trackR - trackL;
      const ys = [56, 126, 196];
      const tracks = ['Your App', 'Kernel', 'Agent'];

      tracks.forEach((name, i) => {
        const y = ys[i];
        const dim = trace === 'sigkill' && i === 2;
        ctx.save();
        ctx.globalAlpha = dim ? 0.42 : 1;
        ctx.font = (i === 1 ? '600' : '500') + ' 11.4px ' + SANS;
        ctx.fillStyle = i === 1 ? P.blue : P.ink;
        ctx.fillText(name, labelX, y + 4);
        ctx.beginPath();
        ctx.moveTo(trackL, y);
        ctx.lineTo(trackR, y);
        ctx.strokeStyle = i === 1 ? P.blueLine : P.rule;
        ctx.lineWidth = i === 1 ? 1.4 : 1;
        ctx.stroke();
        ctx.restore();
      });

      const px = (u) => trackL + span * u;
      if (trace === 'sigkill') {
        const xW = px(0.12), xC = px(0.32), xK = px(0.48), xN = px(0.66), xR = px(0.88);
        flatCurve(ctx, [xW, ys[0]], [xW + 14, ys[0]], [xC - 14, ys[1]], [xC, ys[1]], P.blue, { width: 1.4, tick: (t * 0.44) % 1, tickColor: P.blue });
        flatDot(ctx, xW, ys[0], 4, P.ink);
        flatDot(ctx, xC, ys[1], 4.5, P.blue);
        ctx.save();
        ctx.fillStyle = P.bg;
        ctx.fillRect(xK, ys[0] - 2, xN - xK - 4, 4);
        ctx.beginPath();
        ctx.moveTo(xK, ys[0] - 16);
        ctx.lineTo(xK, ys[0] + 16);
        ctx.strokeStyle = P.red;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '600 10.2px ' + SANS;
        ctx.fillStyle = P.red;
        ctx.fillText('kill -9', xK, ys[0] - 22);
        ctx.restore();
        flatCurve(ctx, [xC, ys[1]], [xN, ys[1]], [xN, ys[1]], [xR, ys[1]], P.blue, { width: 2 });
        flatCurve(ctx, [xN, ys[0]], [xN + 14, ys[0]], [xR - 18, ys[1]], [xR, ys[1]], P.blue, { width: 1.4, tick: (t * 0.44 + 0.45) % 1, tickColor: P.blue });
        flatDot(ctx, xN, ys[0], 4, P.blue);
        flatDot(ctx, xR, ys[1], 4.5, P.blue);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.font = '600 10.2px ' + SANS;
        ctx.fillStyle = P.blue;
        ctx.fillText('0 duplicates', xR - 10, ys[0] - 14);
        ctx.restore();
      } else if (trace === 'sleep') {
        const xD = px(0.20), xW = px(0.76);
        [7, 12, 15, 10].forEach((bh, i) => {
          ctx.fillStyle = P.ink;
          ctx.fillRect(trackL + 3 + i * ((xD - trackL - 8) / 4), ys[2] - bh, 3.5, bh);
        });
        [10, 16, 18, 13, 15].forEach((bh, i) => {
          ctx.fillStyle = P.blue;
          ctx.fillRect(xW + 5 + i * ((trackR - xW - 10) / 5), ys[2] - bh, 3.5, bh);
        });
        flatCurve(ctx, [xD, ys[2]], [xD + 12, ys[1]], [xW - 12, ys[1]], [xW, ys[1]], P.blue, { width: 1.3, tick: (t * 0.35) % 1, tickColor: P.blue });
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xW, ys[1]);
        ctx.lineTo(xW, ys[2] - 5);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        arrowHead(ctx, xW, ys[2] - 4, Math.PI * 0.5, 5, P.blue);
        ctx.textAlign = 'center';
        ctx.font = '500 10.2px ' + SANS;
        ctx.fillStyle = P.ink2;
        ctx.fillText('0 PIDs · 0 MB · $0', (xD + xW) * 0.5, ys[2] - 12);
        ctx.restore();
      } else if (trace === 'refusal') {
        const xRg = px(0.32), xHm = px(0.74);
        flatCurve(ctx, [xRg - 28, ys[2]], [xRg - 10, ys[2]], [xRg - 8, ys[1] + 20], [xRg, ys[1] + 7], P.red, { width: 1.4, tick: (t * 0.44) % 1, tickColor: P.red });
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xRg - 12, ys[1] + 6);
        ctx.lineTo(xRg + 12, ys[1] + 6);
        ctx.strokeStyle = P.red;
        ctx.lineWidth = 2;
        ctx.stroke();
        flatDot(ctx, xRg - 28, ys[2], 4, P.red);
        ctx.textAlign = 'center';
        ctx.font = '600 10.2px ' + SANS;
        ctx.fillStyle = P.red;
        ctx.fillText('Blocked', xRg, ys[1] - 12);
        ctx.beginPath();
        ctx.moveTo(xHm, ys[0] + 5);
        ctx.lineTo(xHm, ys[1] - 5);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        arrowHead(ctx, xHm, ys[1] - 4, Math.PI * 0.5, 5, P.blue);
        flatDot(ctx, xHm, ys[0], 4.5, P.blue);
        flatDot(ctx, xHm, ys[1], 4.5, P.blue);
        ctx.fillStyle = P.blue;
        ctx.fillText('Your tap', xHm, ys[0] - 14);
        ctx.restore();
      } else {
        const xT = px(0.22), xA = px(0.54), xJ = px(0.78);
        flatCurve(ctx, [xT, ys[0]], [xT + 14, ys[0] + 18], [xJ - 36, ys[1]], [xJ, ys[1]], P.blue, { width: 1.4, tick: (t * 0.42) % 1, tickColor: P.blue });
        flatCurve(ctx, [xA, ys[0]], [xA + 14, ys[0] + 18], [xJ - 14, ys[1]], [xJ, ys[1]], P.ink2, { width: 1.4, tick: (t * 0.42 + 0.35) % 1, tickColor: P.ink });
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xJ, ys[1] + 4);
        ctx.lineTo(xJ, ys[2] - 5);
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        arrowHead(ctx, xJ, ys[2] - 4, Math.PI * 0.5, 5, P.blue);
        flatDot(ctx, xT, ys[0], 4, P.blue);
        flatDot(ctx, xA, ys[0], 4, P.ink);
        flatDot(ctx, xJ, ys[1], 4.5, P.blue);
        flatDot(ctx, xJ, ys[2], 4.5, P.ink);
        ctx.textAlign = 'center';
        ctx.font = '500 10.2px ' + SANS;
        ctx.fillStyle = P.blue;
        ctx.fillText('Terminal', xT, ys[0] - 13);
        ctx.fillStyle = P.ink;
        ctx.fillText('Your App', xA, ys[0] - 13);
        ctx.restore();
      }
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        const trace = typeof getTrace === 'function' ? getTrace() : 'sigkill';
        if (w < 680) drawMobile(ctx, w, h, P, t, trace);
        else drawDesktop(ctx, w, h, P, t, trace);
      },
      { height: (w) => (w < 680 ? 236 : 284), animate: true }
    );
  }

  /* ========================================================================
     7. BUILDERS 4-LENS BEFORE / AFTER X-RAY FIGURE
        Pure Flat 2D Swiss Architectural Graphics — Matches Architecture Fig 1 & Origin Fig 1:
        - Zero circled-X stickers, zero boxes-inside-boxes, zero 12-line spaghetti, zero dashed clutter
        - Crisp solid hairlines, OS bulkheads, Figure-1 activity ticks, Lato 350 all-caps labels.
     ======================================================================== */
  function initBuildersUpgradeFigure(canvas, getState) {
    function drawBox(ctx, x, y, w, h, opts, P) {
      const o = opts || {};
      ctx.save();
      if (o.fill) {
        ctx.fillStyle = o.fill;
        ctx.fillRect(x, y, w, h);
      }
      if (o.stroke !== 'none') {
        ctx.strokeStyle = o.stroke || P.ruleStrong;
        ctx.lineWidth = o.lineW || 1;
        ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      }
      if (o.topBar) {
        ctx.fillStyle = o.topBar;
        ctx.fillRect(x, y, w, 2);
      }
      if (o.leftBar) {
        ctx.fillStyle = o.leftBar;
        ctx.fillRect(x, y, 2.5, h);
      }
      if (o.title) {
        ctx.textAlign = o.align || 'center';
        const tx = o.align === 'left' ? x + 11 : x + w * 0.5;
        ctx.font = (o.weight || '600') + ' ' + (o.size || 11.8) + 'px ' + SANS;
        ctx.fillStyle = o.titleColor || P.ink;
        const ty = o.sub ? y + h * 0.5 - 3 : y + h * 0.5 + 4;
        ctx.fillText(fitText(ctx, o.title, w - 18), tx, ty);
        if (o.sub) {
          ctx.font = '400 ' + (o.subSize || 10.5) + 'px ' + SANS;
          ctx.fillStyle = o.subColor || P.ink2;
          ctx.fillText(fitText(ctx, o.sub, w - 18), tx, y + h * 0.5 + 13);
        }
      }
      ctx.restore();
    }

    function drawLensSide(ctx, side, lens, x0, y0, cw, ch, P, t) {
      const capY = y0 + ch - 4;

      /* ---------------- LENS 01: BREAK APP SILOS ---------------- */
      if (lens === 'ipc') {
        if (side === 'before') {
          const sGap = 16;
          const sW = (cw - sGap * 2) / 3;
          const sY = y0 + 26;
          const sH = 104;
          const silos = [
            ['App A', 'Private daemon'],
            ['Terminal', 'Standalone CLI'],
            ['IDE', 'Separate silo'],
          ];

          silos.forEach((tb, i) => {
            const sx = x0 + i * (sW + sGap);
            drawBox(ctx, sx, sY, sW, sH, {
              fill: P.surface2, stroke: P.ruleStrong, topBar: P.ink3,
              title: tb[0], sub: tb[1], subColor: P.ink3,
            }, P);

            // Clean surgical-crimson isolation hairlines ONLY (zero circled X stickers!)
            if (i < 2) {
              const bx = sx + sW + sGap * 0.5;
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(bx, sY + 18);
              ctx.lineTo(bx, sY + sH - 18);
              ctx.strokeStyle = P.red;
              ctx.lineWidth = 1.5;
              ctx.stroke();
              ctx.restore();
            }
          });

          // Crisp borderless editorial summary under 2px crimson rule (zero red box!)
          const rY = y0 + 162;
          ctx.save();
          ctx.fillStyle = P.red;
          ctx.fillRect(x0, rY, cw, 2);
          ctx.textAlign = 'left';
          ctx.font = '500 11.4px ' + SANS;
          ctx.fillStyle = P.red;
          ctx.fillText(fitText(ctx, 'Closed per-app daemons · zero cross-tool visibility', cw), x0, rY + 22);
          ctx.font = '400 10.8px ' + SANS;
          ctx.fillStyle = P.ink3;
          ctx.fillText(fitText(ctx, 'Each app rebuilds its own mini-OS with separate rules', cw), x0, rY + 40);
          ctx.restore();

        } else {
          const pGap = 8;
          const pW = (cw - pGap * 2) / 3;
          const seats = [
            { t: 'Your App', hi: true },
            { t: cw < 420 ? 'Terminal' : 'Terminal & IDE', hi: false },
            { t: cw < 420 ? 'Telegram' : 'Telegram / Slack', hi: false },
          ];
          const busY = y0 + 52;
          const busH = 34;

          seats.forEach((st, i) => {
            const sx = x0 + i * (pW + pGap);
            drawBox(ctx, sx, y0 + 4, pW, 32, {
              fill: st.hi ? P.blueTint : P.surface2,
              stroke: st.hi ? P.blue : P.ruleStrong,
              topBar: st.hi ? P.blue : P.ruleStrong,
              title: st.t,
              size: 11.2,
              weight: st.hi ? '600' : '500',
            }, P);
            const cx = sx + pW * 0.5;
            flatCurve(ctx, [cx, y0 + 36], [cx, busY - 6], [cx, busY - 6], [cx, busY], st.hi ? P.blue : P.ruleStrong, {
              width: st.hi ? 1.5 : 1.1,
              tick: st.hi ? (t * 0.5) % 1 : undefined,
              tickColor: P.blue,
            });
            flatDot(ctx, cx, busY, 2.2, st.hi ? P.blue : P.ink3);
          });

          drawBox(ctx, x0, busY, cw, busH, {
            fill: P.blueTint, stroke: P.blue, lineW: 1.35, topBar: P.blue,
            title: 'Mercury OS · 1 shared local socket', size: 11.8,
          }, P);

          // Open-air peer coordination arcs (ZERO giant wrapper box-inside-box!)
          const xs = [x0 + cw * 0.16, x0 + cw * 0.50, x0 + cw * 0.84];
          const ny = y0 + 132;
          const names = ['Claude (/api)', 'Codex (/ui)', 'OpenCode (/db)'];

          xs.forEach((px) => {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(px, busY + busH);
            ctx.lineTo(px, ny - 24);
            ctx.strokeStyle = P.rule;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          });

          flatCurve(ctx, [xs[0] + 9, ny], [(xs[0] + xs[1]) * 0.5, ny - 14], [(xs[0] + xs[1]) * 0.5, ny - 14], [xs[1] - 11, ny], P.blue, {
            width: 1.45, tick: (t * 0.45) % 1, tickColor: P.blue,
          });
          arrowHead(ctx, xs[1] - 8, ny, 0, 5, P.blue);

          flatCurve(ctx, [xs[1] + 9, ny], [(xs[1] + xs[2]) * 0.5, ny - 14], [(xs[1] + xs[2]) * 0.5, ny - 14], [xs[2] - 11, ny], P.blue, {
            width: 1.45, tick: (t * 0.45 + 0.35) % 1, tickColor: P.blue,
          });
          arrowHead(ctx, xs[2] - 8, ny, 0, 5, P.blue);

          names.forEach((nm, i) => {
            flatDot(ctx, xs[i], ny, 4.5, P.blue, P.blueLine);
            ctx.save();
            ctx.textAlign = 'center';
            ctx.font = '600 11px ' + SANS;
            ctx.fillStyle = P.ink;
            ctx.fillText(nm, xs[i], ny - 12);
            ctx.restore();
          });

          // Clean 2-segment horizontal FIFO lock caliper directly on the canvas
          const lbY = y0 + 162;
          const halfW = (cw - 8) * 0.5;
          drawBox(ctx, x0, lbY, halfW, 30, {
            fill: P.blueTint, stroke: P.blueLine, topBar: P.blue,
            title: ':5432 locked · Claude', titleColor: P.ink, size: 10.8, weight: '500',
          }, P);
          drawBox(ctx, x0 + halfW + 8, lbY, halfW, 30, {
            fill: P.surface2, stroke: P.ruleStrong,
            title: cw < 390 ? '#1 FIFO · OpenCode' : '#1 FIFO queued · OpenCode', titleColor: P.ink2, size: 10.8, weight: '400',
          }, P);

          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(fitText(ctx, 'Every tool shares one live Space, pipes & FIFO locks', cw), x0 + cw * 0.5, capY);
          ctx.restore();
        }
      }

      /* ---------------- LENS 02: ZERO-VM OS SANDBOXES ---------------- */
      else if (lens === 'safety') {
        if (side === 'before') {
          // Clean orthogonal breach diagram (ZERO tangled red curves!)
          const lW = cw * 0.37;
          const rX = x0 + cw * 0.52;
          const rW = cw - (rX - x0);
          const agY = y0 + 52;
          const agH = 88;
          drawBox(ctx, x0, agY, lW, agH, {
            fill: P.surface2, stroke: P.redLine, leftBar: P.red,
            title: 'Local Agent', sub: 'runs as your uid', subColor: P.red, size: 12,
          }, P);

          const targets = [
            { y: y0 + 20,  t: '~/.ssh & .env' },
            { y: y0 + 76,  t: 'Browser & cloud auth' },
            { y: y0 + 132, t: 'Localhost sockets' },
          ];
          const spineX = x0 + lW + (rX - (x0 + lW)) * 0.45;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x0 + lW, agY + agH * 0.5);
          ctx.lineTo(spineX, agY + agH * 0.5);
          ctx.moveTo(spineX, targets[0].y + 19);
          ctx.lineTo(spineX, targets[2].y + 19);
          ctx.strokeStyle = P.red;
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.restore();

          targets.forEach((tg) => {
            const ty = tg.y + 19;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(spineX, ty);
            ctx.lineTo(rX - 5, ty);
            ctx.strokeStyle = P.red;
            ctx.lineWidth = 1.3;
            ctx.stroke();
            ctx.restore();
            arrowHead(ctx, rX - 2, ty, 0, 5, P.red);
            drawBox(ctx, rX, tg.y, rW, 38, {
              fill: P.surface2, stroke: P.ruleStrong, leftBar: P.red,
              title: tg.t, titleColor: P.ink, size: 11.2, weight: '500', align: 'left',
            }, P);
          });

          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.ink2;
          ctx.fillText(fitText(ctx, 'Userland daemons share your uid — or require Docker/VMs', cw), x0 + cw * 0.5, capY);
          ctx.restore();

        } else {
          // Clean Architectural Elevation + Solid 3px OS Bulkhead (mirrors Request + Arch Fig 3!)
          const topY = y0 + 20;
          const tapX = x0 + 14;
          // Minimal concentric ring mark + You · 1-Tap Approve
          ctx.save();
          [11, 7, 3].forEach((r, i) => {
            ctx.beginPath();
            ctx.arc(tapX, topY, r, 0, Math.PI * 2);
            ctx.strokeStyle = i === 0 ? P.ruleStrong : P.blue;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          });
          ctx.textAlign = 'left';
          ctx.font = '600 12.2px ' + SANS;
          ctx.fillStyle = P.ink;
          ctx.fillText('You · 1-Tap Approve', x0 + 34, topY + 4);
          ctx.textAlign = 'right';
          ctx.font = '400 10.4px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(cw < 380 ? 'Ed25519 · Tap UI' : 'Ed25519 · Telegram / Slack / UI', x0 + cw, topY + 4);
          ctx.restore();

          // Full-width crisp surgical-crimson Kernel Gate firewall bar with clean human keyhole around tapX
          const gateY = y0 + 54;
          drawLatoLabel(ctx, 'KERNEL GATE  ·  AGENTS BARRED', tapX + 20, gateY - 7, { size: 9.4, color: P.red, maxW: cw - 34 });
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x0, gateY);
          ctx.lineTo(tapX - 8, gateY);
          ctx.moveTo(tapX + 8, gateY);
          ctx.lineTo(x0 + cw, gateY);
          ctx.strokeStyle = P.red;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();

          // Twin-chamber OS Sandbox Bulkhead directly underneath
          const chY = y0 + 78;
          const chH = 112;
          const leftW = cw * 0.56;
          const rightW = cw - leftW;
          const wallX = x0 + leftW;

          ctx.save();
          // Left chamber: Confined OS Sandbox
          ctx.fillStyle = P.blueTint;
          ctx.fillRect(x0, chY, leftW, chH);
          // Right chamber: Protected Host
          ctx.fillStyle = P.surface2;
          ctx.fillRect(wallX, chY, rightW, chH);
          ctx.strokeStyle = P.ruleStrong;
          ctx.lineWidth = 1;
          ctx.strokeRect(x0 + 0.5, chY + 0.5, cw - 1, chH - 1);

          // Solid 3px vertical OS Sandbox Bulkhead Wall
          ctx.fillStyle = P.ink;
          ctx.fillRect(wallX - 1.5, chY, 3, chH);

          // Approved human tap descending cleanly from concentric mark through the gate keyhole
          flatCurve(ctx, [tapX, topY + 12], [tapX, gateY], [tapX, gateY + 10], [tapX, chY + 26], P.blue, {
            width: 1.5, tick: (t * 0.44) % 1, tickColor: P.blue,
          });
          arrowHead(ctx, tapX, chY + 29, Math.PI * 0.5, 5, P.blue);

          // Confined Agent inside left chamber + blocked stop-bars at BOTH Gate and Bulkhead
          const agX = x0 + leftW * 0.54;
          const agY = chY + 50;
          flatDot(ctx, agX, agY, 4.8, P.ink, P.ruleStrong);
          ctx.textAlign = 'center';
          ctx.font = '600 11.8px ' + SANS;
          ctx.fillStyle = P.ink;
          ctx.fillText('Confined Agent', agX, agY + 22);
          ctx.font = '400 10.2px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(fitText(ctx, 'bwrap · Landlock · Seatbelt', leftW - 18), agX, agY + 38);

          // Red stop-bar upward at Kernel Gate (cannot self-approve)
          ctx.strokeStyle = P.red;
          ctx.lineWidth = 1.35;
          ctx.beginPath();
          ctx.moveTo(agX, agY - 9);
          ctx.lineTo(agX, gateY + 4);
          ctx.moveTo(agX - 7, gateY + 4);
          ctx.lineTo(agX + 7, gateY + 4);
          // Red stop-bar rightward at OS Bulkhead (cannot touch host files/LAN)
          ctx.moveTo(agX + 10, agY);
          ctx.lineTo(wallX - 6, agY);
          ctx.moveTo(wallX - 6, agY - 7);
          ctx.lineTo(wallX - 6, agY + 7);
          ctx.stroke();

          // Protected Host items cleanly in right chamber
          ctx.textAlign = 'left';
          ctx.font = '500 11.4px ' + SANS;
          ctx.fillStyle = P.ink;
          ctx.fillText(fitText(ctx, '~/.ssh & .env', rightW - 22), wallX + 13, chY + 46);
          ctx.fillText(fitText(ctx, 'Local network', rightW - 22), wallX + 13, chY + 70);
          ctx.font = '400 10.2px ' + SANS;
          ctx.fillStyle = P.ink3;
          ctx.fillText(fitText(ctx, 'Unreachable by OS', rightW - 22), wallX + 13, chY + 94);
          ctx.restore();

          drawLatoLabel(ctx, 'PROTECTED HOST', wallX + 13, chY + 22, { size: 9, color: P.ink3, maxW: rightW - 22 });

          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(fitText(ctx, 'Native OS confinement & kernel caller ID · 0 Docker overhead', cw), x0 + cw * 0.5, capY);
          ctx.restore();
        }
      }

      /* ---------------- LENS 03: 0 MB IDLE SLEEP & CRASH RECEIPTS ---------------- */
      else if (lens === 'lifecycle') {
        const tL = x0 + 82;
        const tR = x0 + cw - 4;
        const span = Math.max(80, tR - tL);
        const px = (u) => tL + span * u;

        if (side === 'before') {
          const yRam = y0 + 68;
          const yRetry = y0 + 158;

          ctx.save();
          ctx.textAlign = 'left';
          ctx.font = '600 11.2px ' + SANS;
          ctx.fillStyle = P.ink;
          ctx.fillText('20 Idle CLIs', x0, yRam - 4);
          ctx.font = '400 10px ' + SANS;
          ctx.fillStyle = P.ink3;
          ctx.fillText('tmux / daemon', x0, yRam + 11);

          // Continuous dense crimson RAM plateau bar (visual contrast vs 0-MB flatline!)
          ctx.fillStyle = P.redTint;
          ctx.fillRect(tL, yRam - 22, span, 30);
          ctx.fillStyle = P.red;
          ctx.fillRect(tL, yRam - 22, span, 2.5);
          ctx.beginPath();
          ctx.moveTo(tL, yRam + 8);
          ctx.lineTo(tR, yRam + 8);
          ctx.strokeStyle = P.ruleStrong;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.font = '500 11.2px ' + SANS;
          ctx.fillStyle = P.red;
          ctx.fillText('~6–8 GB idle RAM  ·  or 10× --resume replay burn', tL + span * 0.5, yRam - 3, span - 14);

          // Bottom track: Crash retry -> duplicate runs
          ctx.textAlign = 'left';
          ctx.font = '600 11.2px ' + SANS;
          ctx.fillStyle = P.ink;
          ctx.fillText('On Crash', x0, yRetry - 2);
          ctx.font = '400 10px ' + SANS;
          ctx.fillStyle = P.ink3;
          ctx.fillText('mid-dispatch', x0, yRetry + 13);

          const xCrash = px(0.30);
          ctx.beginPath();
          ctx.moveTo(tL, yRetry);
          ctx.lineTo(xCrash, yRetry);
          ctx.strokeStyle = P.ink2;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(xCrash, yRetry - 16);
          ctx.lineTo(xCrash, yRetry + 16);
          ctx.strokeStyle = P.red;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          [yRetry - 7, yRetry + 7].forEach((yy) => {
            ctx.beginPath();
            ctx.moveTo(xCrash + 10, yy);
            ctx.lineTo(tR - 6, yy);
            ctx.strokeStyle = P.red;
            ctx.lineWidth = 1.4;
            ctx.stroke();
            arrowHead(ctx, tR - 3, yy, 0, 4.8, P.red);
          });

          ctx.textAlign = 'center';
          ctx.font = '500 10.6px ' + SANS;
          ctx.fillStyle = P.red;
          ctx.fillText('Blind retry → 2× duplicate turns', (xCrash + 10 + tR) * 0.5, yRetry - 15);

          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.ink2;
          ctx.fillText(fitText(ctx, 'Idle workers hold gigabytes · CLI pipes lack crash receipts', cw), x0 + cw * 0.5, capY);
          ctx.restore();

        } else {
          const yCore = y0 + 54;
          const yAg = y0 + 162;
          const compact = cw < 390;
          const xSleep = px(compact ? 0.24 : 0.27);
          const xWake = px(compact ? 0.77 : 0.75);

          ctx.save();
          ctx.textAlign = 'left';
          ctx.font = '600 11.4px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText('mercury-core', x0, yCore - 2);
          ctx.font = '400 10px ' + SANS;
          ctx.fillStyle = P.ink3;
          ctx.fillText('WAL + receipts', x0, yCore + 13);

          ctx.font = '600 11.4px ' + SANS;
          ctx.fillStyle = P.ink;
          ctx.fillText('20 Agents', x0, yAg - 2);
          ctx.font = '400 10px ' + SANS;
          ctx.fillStyle = P.ink3;
          ctx.fillText('on demand', x0, yAg + 13);

          // Mercury durable WAL spine
          ctx.beginPath();
          ctx.moveTo(tL, yCore);
          ctx.lineTo(tR, yCore);
          ctx.strokeStyle = P.blue;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          flatDot(ctx, px(0.16), yCore, 4, P.blue, P.blueLine);
          ctx.font = '500 10.4px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(compact ? 'UUIDv4 receipt' : 'UUIDv4 receipt · 0 duplicates', tL, yCore - 14);

          // Agent baseline + fine Swiss ruler ticks
          ctx.beginPath();
          ctx.moveTo(tL, yAg);
          ctx.lineTo(tR, yAg);
          ctx.strokeStyle = P.ruleStrong;
          ctx.lineWidth = 1;
          ctx.stroke();

          const b1 = [12, 22, 28, 18, 24, 14];
          const s1 = (xSleep - tL - 4) / b1.length;
          b1.forEach((bh, i) => {
            ctx.fillStyle = P.ink;
            ctx.fillRect(tL + i * s1, yAg - bh, Math.max(2.5, s1 - 2.5), bh);
          });

          ctx.textAlign = 'center';
          ctx.font = '600 ' + (compact ? '10.2px ' : '10.8px ') + SANS;
          ctx.fillStyle = P.ink2;
          ctx.fillText(compact ? '0 PIDs · 0 MB · $0' : '0 PIDs · 0 MB RAM · $0', (xSleep + xWake) * 0.5, yAg - 12);

          // Vertical wake drop from mercury-core SQLite watch
          ctx.beginPath();
          ctx.moveTo(xWake, yCore + 4);
          ctx.lineTo(xWake, yAg - 6);
          ctx.strokeStyle = P.blue;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          arrowHead(ctx, xWake, yAg - 4, Math.PI * 0.5, 5, P.blue);
          flatDot(ctx, xWake, yCore, 4, P.blue);
          ctx.textAlign = 'right';
          ctx.font = '500 10.4px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText('SQLite watch', compact ? tR : xWake - 8, yCore - 14);

          const b2 = [16, 26, 30, 22, 24];
          const s2 = (tR - xWake - 6) / b2.length;
          b2.forEach((bh, i) => {
            ctx.fillStyle = P.blue;
            ctx.fillRect(xWake + 6 + i * s2, yAg - bh, Math.max(2.5, s2 - 2.5), bh);
          });

          ctx.textAlign = 'center';
          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(fitText(ctx, 'Idle fleets drop to 0 MB RAM · watches wake fresh PIDs', cw), x0 + cw * 0.5, capY);
          ctx.restore();
        }
      }

      /* ---------------- LENS 04: EVERY AGENT & MACHINE ---------------- */
      else {
        if (side === 'before') {
          // Clean 3-row architectural tax ledger (ZERO 12-line PowerPoint spaghetti!)
          const rows = [
            { k: 'PER-CLI ADAPTERS', title: 'Custom parsers per vendor CLI', sub: 'Claude stdout · Codex server · OpenCode · ACP drift' },
            { k: 'REMOTE TUNNELS',   title: 'Bespoke SSH & remote daemons',  sub: 'Port forwarding · control masters · dropped connections' },
            { k: 'SYNC & SECRETS',   title: 'Hosted relays & raw .env keys', sub: 'Custom cloud DBs · unbudgeted API keys exposed on disk' },
          ];
          let ry = y0 + 16;
          rows.forEach((r, idx) => {
            ctx.save();
            ctx.fillStyle = P.red;
            ctx.fillRect(x0, ry + 4, 2.5, 42);
            if (idx > 0) {
              ctx.beginPath();
              ctx.moveTo(x0, ry - 6);
              ctx.lineTo(x0 + cw, ry - 6);
              ctx.strokeStyle = P.rule;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            ctx.textAlign = 'left';
            ctx.font = '600 11.8px ' + SANS;
            ctx.fillStyle = P.ink;
            ctx.fillText(fitText(ctx, r.title, cw - 18), x0 + 13, ry + 26);
            ctx.font = '400 10.6px ' + SANS;
            ctx.fillStyle = P.ink3;
            ctx.fillText(fitText(ctx, r.sub, cw - 18), x0 + 13, ry + 44);
            ctx.restore();
            drawLatoLabel(ctx, r.k, x0 + 13, ry + 11, { size: 8.8, color: P.red, maxW: cw - 18 });
            ry += 62;
          });

          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.ink2;
          ctx.fillText(fitText(ctx, 'Every app rebuilds N×M vendor shims, tunnels & cloud sync', cw), x0 + cw * 0.5, capY);
          ctx.restore();

        } else {
          const compact = cw < 390;
          const appW = cw * (compact ? 0.23 : 0.24);
          const hubX = x0 + cw * (compact ? 0.37 : 0.39);
          const hubW = cw * (compact ? 0.255 : 0.22);
          const rX = x0 + cw * (compact ? 0.705 : 0.69);
          const rW = cw - (rX - x0);
          const midY = y0 + 100;

          drawBox(ctx, x0, midY - 22, appW, 44, {
            fill: P.blueTint, stroke: P.blue, topBar: P.blue, title: 'Your App', size: compact ? 10.4 : 11.4,
          }, P);

          flatCurve(ctx, [x0 + appW, midY], [hubX - 10, midY], [hubX - 10, midY], [hubX, midY], P.blue, {
            width: 1.8, tick: (t * 0.48) % 1, tickColor: P.blue,
          });
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '500 ' + (compact ? '9.4px ' : '10px ') + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText('1 socket', (x0 + appW + hubX) * 0.5, midY - 9);
          ctx.restore();

          drawBox(ctx, hubX, midY - 28, hubW, 56, {
            fill: P.blueTint, stroke: P.blue, lineW: 1.35, topBar: P.blue,
            title: 'Mercury', sub: 'mercury-core', subColor: P.blue, size: compact ? 11 : 11.6, subSize: compact ? 9.2 : 9.8,
          }, P);

          const outs = [
            { y: y0 + 16,  t: cw < 420 ? '46+ Agents' : '46+ ACP Agents', s: '0 adapters' },
            { y: y0 + 79,  t: '@gpu-box',                                  s: 'Direct TLS 1.3' },
            { y: y0 + 142, t: 'Teammates',                                 s: '0 cloud DB' },
          ];
          outs.forEach((o, i) => {
            const oy = o.y + 21;
            flatCurve(ctx, [hubX + hubW, midY], [hubX + hubW + 18, midY], [rX - 18, oy], [rX - 5, oy], P.blue, {
              width: 1.4, tick: (t * 0.44 + i * 0.24) % 1, tickColor: P.blue,
            });
            arrowHead(ctx, rX - 2, oy, 0, 5, P.blue);
            drawBox(ctx, rX, o.y, rW, 42, {
              fill: P.surface2, stroke: P.blueLine, leftBar: P.blue,
              title: o.t, sub: o.s, subColor: P.blue, size: 11.2, align: 'left',
            }, P);
          });

          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '400 11px ' + SANS;
          ctx.fillStyle = P.blue;
          ctx.fillText(fitText(ctx, 'One local socket reaches every CLI, GPU box & teammate', cw), x0 + cw * 0.5, capY);
          ctx.restore();
        }
      }
    }

    function drawDesktop(ctx, w, h, P, t, lens) {
      clearFlat(ctx, w, h, P);
      const pad = 28;
      const gap = 46;
      const colW = (w - pad * 2 - gap) * 0.5;
      const xL = pad;
      const xR = pad + colW + gap;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 18);
      ctx.lineTo(w * 0.5, h - 18);
      ctx.strokeStyle = P.rule;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      drawLatoLabel(ctx, 'TODAY · WITHOUT MERCURY', xL, 28, { size: 10, color: P.ink3, maxW: colW });
      drawLatoLabel(ctx, 'WITH MERCURY UNDERNEATH', xR, 28, { size: 10, color: P.blue, maxW: colW });

      drawLensSide(ctx, 'before', lens, xL, 40, colW, h - 52, P, t);
      drawLensSide(ctx, 'after', lens, xR, 40, colW, h - 52, P, t);
    }

    function drawMobile(ctx, w, h, P, t, lens, mobileSide) {
      clearFlat(ctx, w, h, P);
      const pad = 16;
      const colW = w - pad * 2;
      const side = mobileSide === 'before' ? 'before' : 'after';
      drawLatoLabel(
        ctx,
        side === 'after' ? 'WITH MERCURY UNDERNEATH' : 'TODAY · WITHOUT MERCURY',
        pad,
        24,
        { size: 9.8, color: side === 'after' ? P.blue : P.red, maxW: colW }
      );
      drawLensSide(ctx, side, lens, pad, 34, colW, h - 46, P, t);
    }

    return mountCanvas(
      canvas,
      (ctx, w, h, P, t) => {
        const st = (typeof getState === 'function' && getState()) || {};
        const lens = st.lens || 'ipc';
        const mobileSide = st.mobileSide || 'after';
        if (w < 780) drawMobile(ctx, w, h, P, t, lens, mobileSide);
        else drawDesktop(ctx, w, h, P, t, lens);
      },
      { height: (w) => (w < 780 ? 284 : 292), animate: true }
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
    initBuildersUpgradeFigure,
  };

  function autoMount() {
    const spacesEl = document.getElementById('mercury-spaces-canvas');
    if (spacesEl) initFederatedSpacesFigure(spacesEl);

    const archStack = document.getElementById('arch-stack-canvas');
    if (archStack) initArchStackFigure(archStack, document.getElementById('arch-stack-cap'));

    const archClaims = document.getElementById('arch-claims-canvas');
    if (archClaims) initArchClaimsFigure(archClaims);

    const archSpaces = document.getElementById('arch-spaces-canvas');
    if (archSpaces) initArchSpacesFigure(archSpaces);

    const buildersUpgrade = document.getElementById('builders-upgrade-canvas');
    if (buildersUpgrade && !buildersUpgrade.dataset.manual) initBuildersUpgradeFigure(buildersUpgrade);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})();
