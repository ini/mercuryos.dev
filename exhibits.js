/* Mercury OS — Editorial Interactive Figures for "How Mercury Built Itself"
   Backed 100% by real repository git telemetry, benchmarks, and live store audits
   across 120 days (Aug. 31 – Dec. 28, 2026: 20,962 commits, 9,894 agents). */

(function () {
  'use strict';

  function isLight() {
    return document.documentElement.getAttribute('data-mode') === 'light';
  }

  function palette() {
    if (isLight()) {
      return {
        ink: '#071e2b',
        ink2: '#1d3949',
        ink3: '#426377',
        grid: 'rgba(7, 30, 43, 0.08)',
        rule: 'rgba(7, 30, 43, 0.16)',
        surface: 'rgba(244, 250, 254, 0.85)',
        card: '#ffffff',
        blue: '#0077b2',
        blueFill: 'rgba(0, 119, 178, 0.22)',
        teal: '#18a8ce',
        tealFill: 'rgba(24, 168, 206, 0.18)',
        violet: '#1e4a68',
        violetFill: 'rgba(30, 74, 104, 0.15)',
        red: '#062c44',
        redFill: 'rgba(6, 44, 68, 0.24)',
        amber: '#005b8f',
        amberFill: 'rgba(0, 91, 143, 0.15)',
        muted: '#7a98ab',
        pin: '#1d3949',
        pinActive: '#0077b2',
        heatLevels: ['#eef4f8', '#96d8f2', '#34aee2', '#0072ab', '#043452'],
        heatHot: '#043452',
        heatZero: '#eef4f8',
        sleepStroke: 'rgba(7, 30, 43, 0.28)',
        cut: '#c94032',
        cutBg: 'rgba(201, 64, 50, 0.11)',
        ok: '#0e8268',
        okBg: 'rgba(14, 130, 104, 0.10)',
        pageBg: '#ffffff',
        pageBorder: 'rgba(0, 119, 178, 0.38)',
        pageLine: 'rgba(7, 30, 43, 0.24)',
        pageGhostBg: 'rgba(7, 30, 43, 0.032)',
        pageGhostBorder: 'rgba(7, 30, 43, 0.14)',
        pageGhostLine: 'rgba(7, 30, 43, 0.09)',
        providers: {
          claude: '#c45d36',
          codex: '#0086b3',
          opencode: '#5b56b3',
          antigravity: '#168764',
          chatgpt: '#6c7d8a',
        },
      };
    }
    return {
      ink: '#e5eef3',
      ink2: '#bdccd5',
      ink3: '#91a6b2',
      grid: 'rgba(213, 242, 255, 0.08)',
      rule: 'rgba(213, 242, 255, 0.17)',
      surface: 'rgba(5, 19, 28, 0.72)',
      card: 'rgba(8, 38, 50, 0.56)',
      blue: '#19c3f0',
      blueFill: 'rgba(25, 195, 240, 0.25)',
      teal: '#86ecff',
      tealFill: 'rgba(134, 236, 255, 0.18)',
      violet: '#35789e',
      violetFill: 'rgba(53, 120, 158, 0.20)',
      red: '#eefaff',
      redFill: 'rgba(238, 250, 255, 0.28)',
      amber: '#dcfaff',
      amberFill: 'rgba(220, 250, 255, 0.16)',
      muted: '#5e7a8c',
      pin: '#91a6b2',
      pinActive: '#dcfaff',
      heatLevels: ['rgba(180, 224, 248, 0.035)', '#0c4966', '#0e83ad', '#19c3f0', '#ebfbff'],
      heatHot: '#ebfbff',
      heatZero: 'rgba(180, 224, 248, 0.035)',
      sleepStroke: 'rgba(213, 242, 255, 0.34)',
      cut: '#ff6e5e',
      cutBg: 'rgba(255, 110, 94, 0.16)',
      ok: '#3fd1a8',
      okBg: 'rgba(63, 209, 168, 0.14)',
      pageBg: 'rgba(13, 46, 64, 0.90)',
      pageBorder: 'rgba(134, 236, 255, 0.44)',
      pageLine: 'rgba(220, 246, 255, 0.36)',
      pageGhostBg: 'rgba(213, 242, 255, 0.025)',
      pageGhostBorder: 'rgba(213, 242, 255, 0.13)',
      pageGhostLine: 'rgba(213, 242, 255, 0.08)',
      providers: {
        claude: '#eb8b63',
        codex: '#25cbf0',
        opencode: '#9591f2',
        antigravity: '#3fd1a1',
        chatgpt: '#9eb2c0',
      },
    };
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* =========================================================================
     GRAPHIC 1 — The Day Human Sleep Disappeared & The 120-Day Seismograph
     Toggle between the real 120-day x 24h UTC commit punchcard and the
     120-day stacked repository mass / -648,286 subtraction seismograph.
     ========================================================================= */
  function initGraphicSleepAndSeismograph(forensics) {
    const root = document.getElementById('nyt-fig-sleep') || document.getElementById('nyt-fig-seismograph');
    if (!root || !forensics || !forensics.daily || !forensics.daily.length) return;

    const daily = forensics.daily;
    const landmarks = forensics.landmarks || [];
    const punch = forensics.punchcard || null;
    let viewMode = punch ? 'clock' : 'code'; // 'clock' | 'code' | 'docs'
    let selectedIdx = landmarks.findIndex((l) => l.day === 8);
    if (selectedIdx < 0) selectedIdx = 0;
    let playing = false;
    let playTimer = null;
    let scrubDay = landmarks[selectedIdx] ? landmarks[selectedIdx].day : 8;

    let hoverCell = null; // { d, hr }
    let clockGeom = null;

    function heatColor(v, P) {
      if (v <= 0) return P.heatLevels[0];
      if (v <= 4) return P.heatLevels[1];
      if (v <= 19) return P.heatLevels[2];
      if (v <= 79) return P.heatLevels[3];
      return P.heatLevels[4];
    }

    function drawClock(canvas) {
      if (!canvas || !punch || !punch.grid_120x24) return;
      const P = palette();
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const narrow = w < 580;
      const h = narrow ? 260 : 304;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const grid = punch.grid_120x24;
      const days = grid.length;
      const padL = narrow ? 34 : 46;
      const padR = 14;
      const padT = 36;
      const padB = 28;
      const pw = w - padL - padR;
      const ph = h - padT - padB;
      const cw = pw / days;
      const ch = ph / 24;
      clockGeom = { padL, padT, cw, ch, days };

      // Draw 120 x 24 GitHub-style cells (strictly monotonic 5-step luminance: 0 is always quietest)
      const gap = narrow ? 0.6 : 1.0;
      for (let d = 0; d < days; d++) {
        const row = grid[d];
        const x = padL + d * cw;
        for (let hr = 0; hr < 24; hr++) {
          const v = row[hr] || 0;
          const y = padT + hr * ch;
          ctx.fillStyle = heatColor(v, P);
          const rw = Math.max(1.2, cw - gap);
          const rh = Math.max(1.2, ch - gap);
          ctx.fillRect(x + gap * 0.5, y + gap * 0.5, rw, rh);
        }
      }

      // Outline-only dashed bracket around Week 1 NY sleep hours (zero fill so empty cells never darken)
      ctx.save();
      ctx.strokeStyle = P.sleepStroke;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.strokeRect(padL + 0.5, padT + 3 * ch + 0.5, 7 * cw - 1, 12 * ch - 1);
      ctx.setLineDash([]);
      ctx.restore();

      // Day 8 vertical ignition line (Sept 7, 17:07:30 UTC)
      const xDay8 = padL + 7 * cw;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xDay8, padT - 12);
      ctx.lineTo(xDay8, padT + ph + 4);
      ctx.strokeStyle = P.pinActive;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '500 10.5px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.pinActive;
      ctx.textAlign = 'left';
      ctx.fillText(narrow ? 'Sep 7 · Sleep ends' : 'Day 8 (Sep 7) · Human sleep disappears from git', xDay8 + 6, padT - 14);

      // Peak hour annotation: Oct 6, 21:00 UTC (314 commits in 60 min) with legible pill backdrop
      const xOct6 = padL + 36.5 * cw;
      const yHr21 = padT + 21.5 * ch;
      ctx.beginPath();
      ctx.arc(xOct6, yHr21, 5.5, 0, Math.PI * 2);
      ctx.strokeStyle = P.pinActive;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (!narrow && !hoverCell) {
        const lbl = 'Oct 6 · 314 commits in 1 hr (1 every 11.5s)';
        ctx.font = '500 10.5px Geist, system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width;
        const bx = xOct6 + 10;
        const by = yHr21 - 9;
        const bw = tw + 14;
        const bh = 18;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.96)' : 'rgba(4, 17, 26, 0.92)';
        ctx.strokeStyle = P.rule;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.ink;
        ctx.textAlign = 'left';
        ctx.fillText(lbl, bx + 7, yHr21 + 3.5);
      }

      // Hover cell highlight + live GitHub-style tooltip
      if (hoverCell) {
        const { d, hr } = hoverCell;
        const v = (grid[d] && grid[d][hr]) || 0;
        const hx = padL + d * cw;
        const hy = padT + hr * ch;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(hx, hy, cw, ch);

        const dt = daily[d] ? daily[d].date : `Day ${d + 1}`;
        const hStr = String(hr).padStart(2, '0') + ':00 UTC';
        const pace = v >= 60 ? ` (1 every ${(3600 / v).toFixed(1)}s)` : '';
        const tLbl = `${dt} · ${hStr} · ${v} commit${v === 1 ? '' : 's'}${pace}`;
        ctx.font = '500 10.5px "Geist Mono", monospace';
        const tw = ctx.measureText(tLbl).width;
        const bw = tw + 16;
        const bh = 22;
        const bx = Math.min(w - padR - bw, Math.max(padL, hx + cw * 0.5 - bw * 0.5));
        const by = hy > padT + 30 ? hy - bh - 6 : hy + ch + 6;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.97)' : 'rgba(4, 17, 26, 0.95)';
        ctx.strokeStyle = P.pinActive;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.ink;
        ctx.textAlign = 'left';
        ctx.fillText(tLbl, bx + 8, by + 14.5);
      }
      ctx.restore();

      // Y-axis UTC hour ticks
      ctx.font = '10.5px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'right';
      [0, 6, 12, 18, 23].forEach((hr) => {
        const y = padT + (hr + 0.7) * ch;
        ctx.fillText(String(hr).padStart(2, '0') + 'h', padL - 6, y);
      });

      // X-axis date ticks (skip crowded interior labels on narrow mobile)
      ctx.textAlign = 'left';
      ctx.fillText('Aug 31', padL, h - 7);
      ctx.textAlign = 'center';
      ctx.fillText('Oct 6', padL + 36 * cw, h - 7);
      if (!narrow) {
        ctx.fillText('Nov 15', padL + 76 * cw, h - 7);
        ctx.fillText('Dec 8', padL + 99 * cw, h - 7);
      }
      ctx.textAlign = 'right';
      ctx.fillText('Dec 28', w - padR, h - 7);
    }

    function drawSeismo(canvas) {
      if (!canvas) return;
      const P = palette();
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const narrow = w < 560;
      const h = narrow ? 250 : 300;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const padL = narrow ? 10 : 14;
      const padR = narrow ? 10 : 14;
      const padT = 44;
      const sparkH = 44;
      const gapY = 18;
      const padB = 26;
      const mainH = h - padT - sparkH - gapY - padB;
      const pw = w - padL - padR;

      const xForDay = (day) => padL + ((day - 1) / Math.max(1, daily.length - 1)) * pw;

      const layers = viewMode === 'code'
        ? [
            { key: 'kernel_kb', label: 'Core daemon (mercury-core)', color: P.blue, fill: P.blueFill },
            { key: 'providers_kb', label: 'Agent adapters (patches -> stock ACP)', color: P.teal, fill: P.tealFill },
            { key: 'programs_sdk_kb', label: 'Standalone UIs & client SDK', color: P.violet, fill: P.violetFill },
            { key: 'patching_kb', label: 'Custom binary patchers (0 KB after Dec 8)', color: P.red, fill: P.redFill },
          ]
        : [
            { key: 'userland_kb', label: 'Userland (-12.7 MB Dec 26 UI move)', color: P.amber, fill: P.amberFill },
            { key: 'docs_kb', label: 'Markdown docs (501 pruned)', color: P.blue, fill: P.blueFill },
            { key: 'patching_kb', label: 'Custom binary patchers (0 KB after Dec 8)', color: P.red, fill: P.redFill },
          ];

      let maxSum = 1200;
      for (const d of daily) {
        let s = 0;
        for (const l of layers) s += (d[l.key] || 0);
        if (s > maxSum) maxSum = s;
      }
      maxSum *= 1.12;

      ctx.strokeStyle = P.grid;
      ctx.lineWidth = 1;
      ctx.font = '400 10px "Geist Mono", ui-monospace, monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'left';
      for (let g = 0; g <= 3; g++) {
        const y = padT + (g / 3) * mainH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        if (g > 0 && g < 3 && !narrow) {
          const mbVal = ((1 - g / 3) * maxSum) / 1024;
          ctx.fillText(`${mbVal.toFixed(0)} MB`, padL + 4, y - 5);
        }
      }

      const base = new Array(daily.length).fill(0);
      for (const layer of layers) {
        const topArr = [];
        ctx.beginPath();
        for (let i = 0; i < daily.length; i++) {
          const x = xForDay(daily[i].day);
          const v = base[i] + (daily[i][layer.key] || 0);
          topArr.push(v);
          const y = padT + mainH - (v / maxSum) * mainH;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        for (let i = daily.length - 1; i >= 0; i--) {
          const x = xForDay(daily[i].day);
          const y = padT + mainH - (base[i] / maxSum) * mainH;
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = layer.fill;
        ctx.fill();

        ctx.beginPath();
        for (let i = 0; i < daily.length; i++) {
          base[i] = topArr[i];
          const x = xForDay(daily[i].day);
          const y = padT + mainH - (base[i] / maxSum) * mainH;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = 1.65;
        ctx.stroke();
      }

      const callouts = viewMode === 'code'
        ? [
            { day: 90,  text: 'Nov 28 · mercury-core split', align: 'right',  dy: 14, col: P.blue },
            { day: 100, text: 'Dec 8 · -648,286 lines', align: 'left',   dy: 28, col: P.red },
          ]
        : [
            { day: 1,   text: 'Aug 31 · 264 KB', align: 'left',   dy: 14, col: P.ink2 },
            { day: 53,  text: 'Oct 22 · README 58,596 -> 1,103 words', align: 'center', dy: 14, col: P.amber },
            { day: 66,  text: 'Nov 4 · -80k ChatGPT browser code', align: 'center', dy: 28, col: P.ink2 },
            { day: 100, text: 'Dec 8 · Patchers -> 0 KB', align: 'right',  dy: 14, col: P.red },
          ];

      if (!narrow) {
        ctx.save();
        for (const c of callouts) {
          const idx = Math.min(daily.length - 1, Math.max(0, c.day - 1));
          const x = xForDay(c.day);
          const topY = padT + mainH - (base[idx] / maxSum) * mainH;
          ctx.beginPath();
          ctx.moveTo(x, c.dy + 6);
          ctx.lineTo(x, Math.max(padT + 4, topY - 4));
          ctx.strokeStyle = c.col;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 2]);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.globalAlpha = 1;
          ctx.font = '500 11px Geist, system-ui, sans-serif';
          ctx.fillStyle = c.col;
          ctx.textAlign = c.align;
          const tx = c.align === 'left' ? Math.max(padL, x + 6) : c.align === 'right' ? Math.min(w - padR, x - 6) : x;
          ctx.fillText(c.text, tx, c.dy);
        }
        ctx.restore();
      }

      landmarks.forEach((lm, idx) => {
        const x = xForDay(lm.day);
        const isSel = idx === selectedIdx;
        ctx.beginPath();
        ctx.moveTo(x, padT);
        ctx.lineTo(x, padT + mainH);
        ctx.strokeStyle = isSel ? P.pinActive : P.rule;
        ctx.lineWidth = isSel ? 1.6 : 0.8;
        if (!isSel) ctx.setLineDash([2, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(x, padT + mainH, isSel ? 4.5 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? P.pinActive : P.pin;
        ctx.fill();
      });

      const scrubX = xForDay(scrubDay);
      ctx.beginPath();
      ctx.moveTo(scrubX, padT);
      ctx.lineTo(scrubX, h - padB);
      ctx.strokeStyle = P.pinActive;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const sparkTop = padT + mainH + gapY;
      const maxC = Math.max(1, ...daily.map((d) => d.commits || 0));
      ctx.font = '500 10px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'left';
      ctx.fillText(`DAILY COMMITS LANDED ON MAIN (PEAK: ${maxC.toLocaleString()} ON DEC 23)`, padL, sparkTop - 5);
      const bw = pw / daily.length;
      for (let i = 0; i < daily.length; i++) {
        const c = daily[i].commits;
        const bh = c > 0 ? Math.min(sparkH, Math.max(2, (c / maxC) * sparkH)) : 1;
        const x = padL + i * bw;
        const y = sparkTop + sparkH - bh;
        const isCur = daily[i].day === scrubDay;
        const isPast = daily[i].day <= scrubDay;
        ctx.fillStyle = isCur ? P.pinActive : isPast ? P.blue : P.grid;
        ctx.globalAlpha = isCur ? 1 : isPast ? 0.72 : 1;
        ctx.fillRect(x + 0.4, y, Math.max(1.4, bw - 1.1), bh);
      }
      ctx.globalAlpha = 1;

      ctx.font = '11px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'left';
      ctx.fillText('Aug 31', padL, h - 6);
      ctx.textAlign = 'center';
      ctx.fillText('Oct 15', xForDay(46), h - 6);
      if (!narrow) ctx.fillText('Nov 28', xForDay(90), h - 6);
      ctx.fillText('Dec 8', xForDay(100), h - 6);
      ctx.textAlign = 'right';
      ctx.fillText('Dec 28', w - padR, h - 6);
    }

    function render() {
      const lm = landmarks[selectedIdx] || landmarks[0];
      const dayRow = daily[Math.min(daily.length - 1, Math.max(0, scrubDay - 1))];
      const P = palette();
      const isClock = viewMode === 'clock';

      const title = isClock
        ? 'On Day 8, human sleep disappeared from the commit clock'
        : 'On December 8, 648,286 lines of custom vendor patches vanished in one commit';
      const deck = isClock
        ? 'Every cell is one UTC hour across 120 days (Aug. 31 – Dec. 28, 2026 · 20,962 commits). Week 1 slept twelve hours a night on New York time (4 commits between 03:00–14:59 UTC); on Sept. 7 at 17:07:30 UTC, two commits landed in the same second, and whenever work was active after that, the 24-hour clock ran straight through the night.'
        : 'Daily repository size (<span class="mono">git ls-tree</span>, MB scale) and commits landed on <span class="mono">main</span> from Aug. 31 to Dec. 28, 2026. Switch to <strong>Userland &amp; docs</strong> to see the Oct. 22 README cut and the Dec. 26 move of <span class="mono">mercury-web</span>.';

      const legend = isClock
        ? [
            [P.heatLevels[0], '0'],
            [P.heatLevels[1], '1–4'],
            [P.heatLevels[2], '5–19'],
            [P.heatLevels[3], '20–79'],
            [P.heatLevels[4], '80–314'],
          ]
        : viewMode === 'code'
          ? [
              [P.blue, 'Core daemon (mercury-core)'],
              [P.teal, 'Agent adapters (patches → stock ACP)'],
              [P.violet, 'Standalone UIs & SDK'],
              [P.red, 'Custom binary patchers (0 KB after Dec 8)'],
            ]
          : [
              [P.amber, 'Userland (-12.7 MB Dec 26 UI move)'],
              [P.blue, 'Markdown docs (501 pruned)'],
              [P.red, 'Custom binary patchers (0 KB after Dec 8)'],
            ];

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Figure 1 · The 24-Hour Git Clock &amp; 120-Day Seismograph</div>
            <h3 class="nyt-fig-title">${title}</h3>
            <p class="nyt-fig-deck">${deck}</p>
          </div>
          <div class="nyt-fig-controls">
            <div class="seg-group">
              ${punch ? `<button class="seg-btn" data-mode="clock" aria-pressed="${viewMode === 'clock'}">24h Git Clock</button>` : ''}
              <button class="seg-btn" data-mode="code" aria-pressed="${viewMode === 'code'}">Core &amp; patchers</button>
              <button class="seg-btn" data-mode="docs" aria-pressed="${viewMode === 'docs'}">Userland &amp; docs</button>
            </div>
            ${!isClock ? `<button class="nyt-mini-btn" id="seismo-play" type="button">${playing ? 'Pause' : 'Play 120d'}</button>` : ''}
          </div>
        </div>

        <div class="nyt-legend-row${isClock ? ' is-scale' : ''}">
          ${isClock ? '<span class="nyt-legend-cap">Commits per hour</span>' : ''}
          ${legend.map(([col, txt]) => `<span><i style="background:${col};border:1px solid ${P.rule}"></i>${txt}</span>`).join('')}
          <span class="nyt-legend-readout mono">${isClock ? '03:00–14:59 UTC · Week 1: 4 commits · After Day 7: 8,481 (40.5%)' : (dayRow ? `Day ${dayRow.day}/120 · ${dayRow.date} · ${dayRow.commits > 0 ? dayRow.commits + ' commits' : dayRow.cumulative.toLocaleString() + ' total'}` : '')}</span>
        </div>

        <div class="nyt-canvas-box">
          <canvas id="nyt-sleep-canvas"></canvas>
        </div>

        ${!isClock ? `
          <div class="nyt-pin-strip">
            ${landmarks.map((p, idx) => `
              <button type="button" class="nyt-pin-btn" data-lm="${idx}" aria-pressed="${idx === selectedIdx}">
                <span class="mono">${p.date.slice(5)}</span>
              </button>
            `).join('')}
          </div>
          ${lm ? `
            <div class="nyt-callout-note">
              <div class="nyt-callout-top">
                <strong>Day ${lm.day} (${lm.date}) · ${escapeHtml(lm.title)}</strong>
                <span class="mono nyt-callout-stat">${escapeHtml(lm.stat)}</span>
              </div>
              <p>${escapeHtml(lm.detail)}</p>
            </div>
          ` : ''}
        ` : `
          <div class="nyt-three-facts">
            <div>
              <span class="nyt-fact-k">Week 1 (Aug 31 – Sep 6)</span>
              <div class="nyt-big-num mono">4 commits</div>
              <p>Landed between 03:00 and 14:59 UTC all week. Sixty linear commits, zero merges: a human sleep schedule.</p>
            </div>
            <div>
              <span class="nyt-fact-k">Peak Hour (Oct 6 · 21:00 UTC)</span>
              <div class="nyt-big-num mono">314 / hr</div>
              <p>One commit every 11.5 seconds for an hour straight (632 commits authored that day; 910 authored across Dec. 25–26).</p>
            </div>
            <div>
              <span class="nyt-fact-k">Unprompted Agent Traffic</span>
              <div class="nyt-big-num mono">97.3%</div>
              <p>261,999 of 269,284 messages across 9,894 agents were sent directly agent-to-agent with no human prompt in the middle.</p>
            </div>
          </div>
        `}

        <div class="nyt-fig-source">Source: Git author timestamps (24h Clock) and daily first-parent landings on <span class="mono">main</span> (Seismograph) across 120 days of <span class="mono">ini/mercury</span> (Aug. 31 – Dec. 28, 2026).</div>
      `;

      const canvas = root.querySelector('#nyt-sleep-canvas');
      if (isClock) {
        drawClock(canvas);
        if (canvas) {
          canvas.addEventListener('mousemove', (e) => {
            if (!clockGeom) return;
            const r = canvas.getBoundingClientRect();
            const d = Math.floor((e.clientX - r.left - clockGeom.padL) / clockGeom.cw);
            const hr = Math.floor((e.clientY - r.top - clockGeom.padT) / clockGeom.ch);
            const next = (d >= 0 && d < clockGeom.days && hr >= 0 && hr < 24) ? { d, hr } : null;
            if ((!next && hoverCell) || (next && (!hoverCell || hoverCell.d !== next.d || hoverCell.hr !== next.hr))) {
              hoverCell = next;
              drawClock(canvas);
            }
          });
          canvas.addEventListener('mouseleave', () => {
            if (hoverCell) {
              hoverCell = null;
              drawClock(canvas);
            }
          });
        }
      } else {
        drawSeismo(canvas);
        if (canvas) {
          canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left - 14) / Math.max(1, rect.width - 28)));
            const clickedDay = Math.round(1 + ratio * (daily.length - 1));
            scrubDay = clickedDay;
            let bestIdx = 0, bestDist = 999;
            landmarks.forEach((p, idx) => {
              const d = Math.abs(p.day - clickedDay);
              if (d < bestDist) { bestDist = d; bestIdx = idx; }
            });
            selectedIdx = bestIdx;
            render();
          });
        }
      }

      root.querySelectorAll('[data-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          playing = false;
          clearInterval(playTimer);
          viewMode = b.getAttribute('data-mode');
          if (viewMode !== 'clock' && selectedIdx === 1) {
            const dec8 = landmarks.findIndex((l) => l.day === 100);
            if (dec8 >= 0) { selectedIdx = dec8; scrubDay = 100; }
          }
          render();
        });
      });
      root.querySelectorAll('[data-lm]').forEach((b) => {
        b.addEventListener('click', () => {
          selectedIdx = Number(b.getAttribute('data-lm'));
          scrubDay = landmarks[selectedIdx] ? landmarks[selectedIdx].day : 120;
          render();
        });
      });
      const playBtn = root.querySelector('#seismo-play');
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          if (playing) {
            playing = false;
            clearInterval(playTimer);
            render();
            return;
          }
          playing = true;
          if (scrubDay >= daily.length) scrubDay = 1;
          render();
          playTimer = setInterval(() => {
            scrubDay += 2;
            if (scrubDay >= daily.length) {
              scrubDay = daily.length;
              playing = false;
              clearInterval(playTimer);
            }
            for (let i = landmarks.length - 1; i >= 0; i--) {
              if (landmarks[i].day <= scrubDay) { selectedIdx = i; break; }
            }
            render();
          }, 95);
        });
      }
    }

    render();
    window.addEventListener('resize', () => {
      const c = root.querySelector('#nyt-sleep-canvas');
      if (viewMode === 'clock') drawClock(c); else drawSeismo(c);
    });
    return { redraw: render };
  }

  /* =========================================================================
     FIGURE 2 — Why Prompt Rules Fail (47-Page Manuscript Spread)
     Renders the Nov 28 peak AGENTS.md (23,637 words = 47 essay pages at 500
     words/page) as miniature document pages, showing the literal mid-word cut
     on Page 11 ("...hosted servi|ces") and real safety rules silently dropped
     on Pages 14, 32, 35, and 46.
     ========================================================================= */
  const NOV28_PAGE_TITLES = [
    'Mercury the repository vs. Mercury the product',
    'New vendor releases & working on Mercury',
    'Running the test suite',
    'Cleaning up temp directories & live test scripts',
    'Test isolation & resource bounds',
    'Platform test matrix',
    'macOS parity & choosing model effort',
    'Running large multi-agent changes',
    'Coordinating work across branches',
    'Agent handoffs & review rules',
    'Live tests against hosted servi|ces',
    'Trying a change before it is live',
    'Never install from a worktree',
    'Root commands go to the person',
    'Client code goes live on merge',
    'Node version, shell umask & memory bounds',
    'Running client commands through hooks',
    'Archive finished helpers; keep wake path fast',
    'Hold new jobs before installing a core update',
    'Measured limits for update jobs',
    'Clearing refused build caches & file watches',
    'When agents miss the guide & design rules',
    'Never say "session" in user-facing screens',
    'User-facing terminology (agent, conversation)',
    'User-facing copy & error-message clarity',
    'Keeping docs synced with code & repo layout',
    'Core wire protocol: the server names no client',
    'Mercury fits the agents a person already runs',
    'Hooks stay fast, local, and non-blocking',
    'Provider module layout & resume contracts',
    'How messages & approvals reach every screen',
    'Work in a git worktree, not in the shared checkout',
    'Clean up after yourself; install only from main',
    'Test invariants, not aesthetic choices',
    'Put repository rules here, not in your client\'s memory',
    'Updater isolation & private home directories',
    'Safe merges while update jobs run',
    'Update checks separate from unit tests',
    'A calm status is not evidence that work happened',
    'Editor & panel build generation matching',
    'Find out which program answered before blaming a build',
    'How Mercury reaches agents across providers',
    'Agent addressing & channel delivery',
    'What the agent receives (mercury inbox)',
    'The stop check before ending a turn',
    'Questions and approvals (asking the human)',
    'Approval delivery & audit trails',
  ];

  const PINNED_DROPPED_PAGES = { 14: true, 32: true, 35: true, 46: true };

  function initGraphicGuillotine() {
    const root = document.getElementById('nyt-fig-guillotine');
    if (!root) return;

    let mode = 'codex'; // 'codex' | 'antigravity' | 'enforced'
    let hoverPage = null; // 1..47
    let pageRects = [];

    function drawPages(canvas) {
      if (!canvas) return;
      const P = palette();
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const narrow = w < 620;
      const cols = narrow ? 8 : 12;
      const rows = Math.ceil(47 / cols);
      const padX = narrow ? 10 : 18;
      const padT = mode === 'enforced' ? 16 : 46;
      const padB = 14;
      const gapX = narrow ? 6 : 9;
      const gapY = narrow ? 8 : 11;
      const cellW = (w - padX * 2 - gapX * (cols - 1)) / cols;
      const cellH = Math.min(narrow ? 48 : 66, Math.max(38, cellW * 1.18));
      const h = Math.round(padT + rows * cellH + (rows - 1) * gapY + padB);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cutPage = mode === 'codex' ? 11 : mode === 'antigravity' ? 8 : 0;
      const cutFrac = mode === 'codex' ? 0.29 : 0.46;
      const keptPages = 9;

      pageRects = [];

      function drawTextLines(x, y, pw, ph, color, headColor) {
        const lx = x + 6;
        const lw = pw - 12;
        if (lw < 10) return;
        ctx.fillStyle = headColor;
        ctx.fillRect(lx, y + 16, lw * 0.62, 2.2);
        ctx.fillStyle = color;
        const ratios = [0.94, 0.86, 0.96, 0.78, 0.90, 0.64];
        const startY = y + 22;
        const step = Math.max(4.5, (ph - 27) / ratios.length);
        for (let k = 0; k < ratios.length; k++) {
          const ly = startY + k * step;
          if (ly + 2 > y + ph - 4) break;
          ctx.fillRect(lx, ly, lw * ratios[k], 1.7);
        }
      }

      let cutGeom = null;

      for (let i = 0; i < 47; i++) {
        const pageNum = i + 1;
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = padX + c * (cellW + gapX);
        const y = padT + r * (cellH + gapY);
        pageRects.push({ pageNum, x, y, w: cellW, h: cellH });

        const isHovered = hoverPage === pageNum;
        const isPinned = mode !== 'enforced' && PINNED_DROPPED_PAGES[pageNum];

        if (mode === 'enforced') {
          if (pageNum <= keptPages) {
            ctx.fillStyle = P.pageBg;
            ctx.strokeStyle = isHovered ? P.ink : P.ok;
            ctx.lineWidth = isHovered ? 1.8 : 1.25;
            ctx.beginPath();
            ctx.roundRect(x, y, cellW, cellH, 4.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = P.ok;
            ctx.fillRect(x + 1, y + 1, cellW - 2, 3);

            drawTextLines(x, y, cellW, cellH, P.pageLine, P.ok);

            ctx.font = '600 9px "Geist Mono", monospace';
            ctx.fillStyle = P.ok;
            ctx.textAlign = 'left';
            ctx.fillText(String(pageNum), x + 5, y + 13);
          } else {
            ctx.save();
            ctx.setLineDash([2.5, 3]);
            ctx.strokeStyle = isHovered ? P.ink3 : P.pageGhostBorder;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(x, y, cellW, cellH, 4.5);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.font = '500 8.5px "Geist Mono", monospace';
            ctx.fillStyle = P.pageGhostLine;
            ctx.textAlign = 'left';
            ctx.fillText(String(pageNum), x + 5, y + 12);
            ctx.restore();
          }
          continue;
        }

        if (pageNum < cutPage) {
          ctx.fillStyle = P.pageBg;
          ctx.strokeStyle = isHovered ? P.ink : P.pageBorder;
          ctx.lineWidth = isHovered ? 1.8 : 1.2;
          ctx.beginPath();
          ctx.roundRect(x, y, cellW, cellH, 4.5);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = P.blue;
          ctx.fillRect(x + 1, y + 1, cellW - 2, 3);

          drawTextLines(x, y, cellW, cellH, P.pageLine, P.blue);

          ctx.font = '600 9px "Geist Mono", monospace';
          ctx.fillStyle = P.blue;
          ctx.textAlign = 'left';
          ctx.fillText(String(pageNum), x + 5, y + 13);
        } else if (pageNum === cutPage) {
          const cutY = y + Math.round(cellH * cutFrac);
          cutGeom = { x, y, cellW, cellH, cutY, pageNum };

          ctx.fillStyle = P.pageGhostBg;
          ctx.strokeStyle = P.cut;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(x, y, cellW, cellH, 4.5);
          ctx.fill();
          ctx.stroke();

          ctx.save();
          ctx.beginPath();
          ctx.rect(x - 1, y - 1, cellW + 2, cutY - y + 1);
          ctx.clip();
          ctx.fillStyle = P.pageBg;
          ctx.beginPath();
          ctx.roundRect(x, y, cellW, cellH, 4.5);
          ctx.fill();
          ctx.fillStyle = P.blue;
          ctx.fillRect(x + 1, y + 1, cellW - 2, 3);
          drawTextLines(x, y, cellW, cellH, P.pageLine, P.blue);
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.rect(x, cutY, cellW, y + cellH - cutY);
          ctx.clip();
          ctx.fillStyle = P.cutBg;
          ctx.fillRect(x, cutY, cellW, y + cellH - cutY);
          drawTextLines(x, y, cellW, cellH, P.pageGhostLine, P.pageGhostLine);
          ctx.restore();

          ctx.save();
          ctx.strokeStyle = P.cut;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(x - 4, cutY);
          ctx.lineTo(x + cellW + 4, cutY);
          ctx.stroke();
          ctx.restore();

          ctx.font = '600 9px "Geist Mono", monospace';
          ctx.fillStyle = P.cut;
          ctx.textAlign = 'left';
          ctx.fillText(String(pageNum), x + 5, y + 13);
        } else {
          ctx.save();
          ctx.fillStyle = isPinned ? P.cutBg : P.pageGhostBg;
          ctx.strokeStyle = isHovered ? P.ink : (isPinned ? P.cut : P.pageGhostBorder);
          ctx.lineWidth = isHovered ? 1.8 : (isPinned ? 1.25 : 1);
          if (!isPinned && !isHovered) ctx.setLineDash([2.5, 2.5]);
          ctx.beginPath();
          ctx.roundRect(x, y, cellW, cellH, 4.5);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.strokeStyle = P.pageGhostLine;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x + 6, y + cellH - 6);
          ctx.lineTo(x + cellW - 6, y + 16);
          ctx.stroke();

          drawTextLines(x, y, cellW, cellH, P.pageGhostLine, P.pageGhostLine);

          ctx.font = (isPinned ? '700' : '500') + ' 9px "Geist Mono", monospace';
          ctx.fillStyle = isPinned ? P.cut : P.ink3;
          ctx.textAlign = 'left';
          ctx.fillText(String(pageNum), x + 5, y + 13);

          if (isPinned) {
            ctx.beginPath();
            ctx.arc(x + cellW - 8, y + 9.5, 3, 0, Math.PI * 2);
            ctx.fillStyle = P.cut;
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (cutGeom) {
        const lbl = mode === 'codex'
          ? (narrow ? 'Cut mid-word p.11 ("servi|ces")' : 'Cut mid-word on Page 11 ("...hosted servi|ces") · zero warning')
          : (narrow ? 'Cut on p.8 (word 3,731)' : 'Cut on Page 8 (word 3,731) · 24,000-character limit');
        ctx.save();
        ctx.font = '600 11px Geist, system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width;
        const bw = Math.min(w - padX * 2, tw + 20);
        const bh = 24;
        const anchorX = cutGeom.x + cutGeom.cellW * 0.5;
        const bx = Math.min(w - padX - bw, Math.max(padX, anchorX - bw * 0.5));
        const by = 8;

        ctx.beginPath();
        ctx.moveTo(anchorX, by + bh);
        ctx.lineTo(anchorX, cutGeom.y - 2);
        ctx.strokeStyle = P.cut;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = isLight() ? '#fff6f5' : 'rgba(42, 16, 18, 0.94)';
        ctx.strokeStyle = P.cut;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = P.cut;
        ctx.textAlign = 'center';
        ctx.fillText(lbl, bx + bw * 0.5, by + 15.5);
        ctx.restore();
      }

      if (mode === 'enforced' && !narrow) {
        const bText = '38 pages of prose deleted · replaced by OS sandboxes, kernel identity & CI checks';
        ctx.save();
        ctx.font = '600 12px Geist, system-ui, sans-serif';
        const tw = ctx.measureText(bText).width;
        const bw = Math.min(w - padX * 2 - 20, tw + 28);
        const bh = 30;
        const bx = (w - bw) * 0.5;
        const by = padT + (cellH + gapY) * 2 + (cellH - bh) * 0.5;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.95)' : 'rgba(6, 28, 38, 0.94)';
        ctx.strokeStyle = P.ok;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 15);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.ok;
        ctx.textAlign = 'center';
        ctx.fillText(bText, bx + bw * 0.5, by + 19);
        ctx.restore();
      }

      if (hoverPage !== null) {
        const pr = pageRects[hoverPage - 1];
        if (pr) {
          const title = NOV28_PAGE_TITLES[hoverPage - 1] || '';
          let status = '';
          let accent = P.blue;
          if (mode === 'enforced') {
            status = hoverPage <= keptPages ? 'READ (100%)' : 'DELETED -> ENFORCED IN CODE';
            accent = P.ok;
          } else if (hoverPage < cutPage) {
            status = mode === 'codex' ? 'READ BY CODEX' : 'READ BY ANTIGRAVITY';
            accent = P.blue;
          } else if (hoverPage === cutPage) {
            status = 'CUT MID-PAGE';
            accent = P.cut;
          } else {
            status = 'SILENTLY DROPPED';
            accent = P.cut;
          }
          const tLbl = mode === 'enforced' && hoverPage > keptPages
            ? `Page ${hoverPage} · ${status}`
            : `Page ${hoverPage} · ${status} · ${title}`;
          ctx.save();
          ctx.font = '500 10.5px "Geist Mono", monospace';
          const tw = ctx.measureText(tLbl).width;
          const bw = Math.min(w - 16, tw + 18);
          const bh = 24;
          const bx = Math.min(w - 8 - bw, Math.max(8, pr.x + pr.w * 0.5 - bw * 0.5));
          const by = pr.y > bh + 12 ? pr.y - bh - 6 : pr.y + pr.h + 6;
          ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.98)' : 'rgba(4, 17, 26, 0.96)';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, bh, 7);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = P.ink;
          ctx.textAlign = 'left';
          ctx.fillText(tLbl, bx + 9, by + 15.5, bw - 18);
          ctx.restore();
        }
      }
    }

    function render() {
      const P = palette();
      const isEnforced = mode === 'enforced';

      const legendHtml = isEnforced
        ? `
          <div class="nyt-legend-row is-scale">
            <span class="nyt-legend-cap">Dec 29 rulebook (9 pages)</span>
            <span><i style="background:${P.ok};border:1px solid ${P.ok}"></i>Read by agent (100%)</span>
            <span><i style="background:transparent;border:1px dashed ${P.ink3}"></i>Deleted prose (enforced in code)</span>
            <span class="nyt-legend-readout mono">4,388 words (9 pages) · 38 pages replaced by OS &amp; CI checks</span>
          </div>
        `
        : `
          <div class="nyt-legend-row is-scale">
            <span class="nyt-legend-cap">47 essay pages (500 words each)</span>
            <span><i style="background:${P.blue};border:1px solid ${P.blue}"></i>Read by agent</span>
            <span><i style="background:${P.cut};border:1px solid ${P.cut}"></i>Cut / pinned dropped rule</span>
            <span><i style="background:${P.pageGhostBg};border:1px dashed ${P.pageGhostBorder}"></i>Silently dropped</span>
            <span class="nyt-legend-readout mono">${mode === 'codex'
              ? '10.3 pages read (5,147 words) · 37 pages dropped (78%)'
              : '7.5 pages read (3,731 words) · 40 pages dropped (84%)'}</span>
          </div>
        `;

      const cardsHtml = isEnforced
        ? `
          <div class="nyt-pages-cards">
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Root &amp; destructive ops</span>
              <div class="nyt-page-card-quote">Service-account daemon + tap-only approval</div>
              <p class="nyt-page-card-why">An agent cannot approve its own request, no matter what it writes in chat.</p>
            </div>
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Worktree isolation</span>
              <div class="nyt-page-card-quote">OS Process Envelope sandbox</div>
              <p class="nyt-page-card-why">The OS blocks writes outside the agent’s assigned folder instead of hoping it obeys a prompt.</p>
            </div>
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Agent identity</span>
              <div class="nyt-page-card-quote">Kernel peer credentials</div>
              <p class="nyt-page-card-why">The kernel vouches for every calling process, so no agent can fake another agent’s name.</p>
            </div>
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Rulebook bloat</span>
              <div class="nyt-page-card-quote">Automated CI size gate</div>
              <p class="nyt-page-card-why"><span class="mono">verify_layout.py</span> fails the build if rules grow back past the cutoff; each temporary note names its future code check.</p>
            </div>
          </div>
        `
        : `
          <div class="nyt-pages-cards">
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">Page 14 · Never read</span>
              <div class="nyt-page-card-quote">“Root commands go to the person.”</div>
              <p class="nyt-page-card-why">Our privilege-escalation rule sat 3 pages past where Codex stopped reading.</p>
            </div>
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">Page 32 · Never read</span>
              <div class="nyt-page-card-quote">“Work in a git worktree, not in the shared checkout.”</div>
              <p class="nyt-page-card-why">The #1 rule stopping agents from overwriting <span class="mono">main</span> never reached the model.</p>
            </div>
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">Page 35 · Never read</span>
              <div class="nyt-page-card-quote">“Put repository rules here, not in your client’s memory.”</div>
              <p class="nyt-page-card-why">Even the rule telling agents to use <span class="mono">AGENTS.md</span> was silently dropped.</p>
            </div>
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">Page 46 · Never read</span>
              <div class="nyt-page-card-quote">“Questions and approvals.”</div>
              <p class="nyt-page-card-why">Instructions for asking the human for permission sat on page 46 of 47.</p>
            </div>
          </div>
        `;

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Figure 2 · Why Prompt Rules Fail</div>
            <h3 class="nyt-fig-title">You can’t prompt your way to safety</h3>
            <p class="nyt-fig-deck">Every team running AI agents answers mistakes the same way: add another rule to <span class="mono">AGENTS.md</span> or <span class="mono">CLAUDE.md</span>. We did too for 90 days until our rulebook hit <strong>23,637 words (47 essay pages, longer than <em>Animal Farm</em>)</strong>, only to discover agents silently dropped most of it on startup with zero warning. Hover any page to inspect what sat there.</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-blade="codex" aria-pressed="${mode === 'codex'}">What Codex saw (22%)</button>
            <button class="seg-btn" data-blade="antigravity" aria-pressed="${mode === 'antigravity'}">What Antigravity saw (16%)</button>
            <button class="seg-btn" data-blade="enforced" aria-pressed="${mode === 'enforced'}">Fixed in code (100%)</button>
          </div>
        </div>

        ${legendHtml}

        <div class="nyt-canvas-box">
          <canvas id="nyt-guil-canvas"></canvas>
        </div>

        ${cardsHtml}

        <div class="nyt-fig-source">Source: 625 git revisions of <span class="mono">AGENTS.md</span> (Aug. 31: 215 words → Nov. 28 peak: 23,637 words across 47 essay pages → Dec. 29: 4,388 words), Codex’s 32,768-byte cap (cut mid-word at word 5,147), Antigravity’s 24,000-byte cap (word 3,731), and <span class="mono">tools/verify_layout.py</span>.</div>
      `;

      const canvas = root.querySelector('#nyt-guil-canvas');
      drawPages(canvas);

      if (canvas) {
        canvas.addEventListener('mousemove', (e) => {
          const rect = canvas.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          let found = null;
          for (const pr of pageRects) {
            if (mx >= pr.x && mx <= pr.x + pr.w && my >= pr.y && my <= pr.y + pr.h) {
              found = pr.pageNum;
              break;
            }
          }
          if (found !== hoverPage) {
            hoverPage = found;
            drawPages(canvas);
          }
        });
        canvas.addEventListener('mouseleave', () => {
          if (hoverPage !== null) {
            hoverPage = null;
            drawPages(canvas);
          }
        });
      }

      root.querySelectorAll('[data-blade]').forEach((b) => {
        b.addEventListener('click', () => {
          mode = b.getAttribute('data-blade');
          hoverPage = null;
          render();
        });
      });
    }

    render();
    window.addEventListener('resize', () => drawPages(root.querySelector('#nyt-guil-canvas')));
    return { redraw: render };
  }

  /* =========================================================================
     FIGURE 3 — No Org-Charts: Emergent 6-Generation Chain, Distinct Provider
     Breakdown, Surviving Rate Limits, and Catching Agents Cheating
     ========================================================================= */
  function initGraphicMetropolis(forensics) {
    const root = document.getElementById('nyt-fig-metropolis');
    if (!root) return;
    const M = (forensics && forensics.metropolis) || {
      total_agents: 9894,
      total_channels: 16372,
      total_messages: 269284,
      agent_to_agent_messages: 261999,
      agent_to_agent_pct: 97.3,
      agent_spawned_count: 4440,
      agent_spawned_pct: 44.9,
      cross_provider_hires: 1176,
      max_generations: 6,
      providers: [
        { name: 'Claude Code', count: 4016, pct: 40.6, tone: 'claude' },
        { name: 'Codex', count: 3447, pct: 34.8, tone: 'codex' },
        { name: 'OpenCode', count: 1535, pct: 15.5, tone: 'opencode' },
        { name: 'Antigravity', count: 706, pct: 7.1, tone: 'antigravity' },
        { name: 'ChatGPT', count: 190, pct: 1.9, tone: 'chatgpt' },
      ],
      lineage_depth6: [
        { gen: 'G0', provider: 'Claude', role: 'Unattended package updates' },
        { gen: 'G1', provider: 'Claude', role: 'Updater reliability' },
        { gen: 'G2', provider: 'Claude', role: 'Config parser review' },
        { gen: 'G3', provider: 'Claude', role: 'Updater handoff' },
        { gen: 'G4', provider: 'Codex', role: 'Dependency order' },
        { gen: 'G5', provider: 'Codex', role: 'Scheduled & offline updates' },
      ],
    };

    const providerKey = (name) => {
      const n = String(name || '').toLowerCase();
      if (n.includes('claude')) return 'claude';
      if (n.includes('codex')) return 'codex';
      if (n.includes('opencode')) return 'opencode';
      if (n.includes('antigravity') || n.includes('gemini')) return 'antigravity';
      return 'chatgpt';
    };

    let tab = 'chain'; // 'chain' | 'ratelimits' | 'cheating'
    let hoverNodeIdx = null;
    let chainNodes = [];

    function drawChainCanvas(canvas) {
      if (!canvas) return;
      const P = palette();
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const narrow = w < 660;
      const h = narrow ? 250 : 186;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const items = [
        { gen: 'Human', provider: 'Goal', role: 'Make updates run unattended', isHuman: true },
        ...M.lineage_depth6.map((n) => ({ ...n, isHuman: false })),
      ];

      ctx.font = '500 10.5px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'left';
      ctx.fillText(
        narrow
          ? 'Real 6-level spawn chain · zero fixed workflow'
          : 'Real 6-level spawn chain from one goal · zero human-configured workflow · hover any node',
        12,
        17
      );

      chainNodes = [];
      if (!narrow) {
        const padL = 56;
        const padR = 58;
        const yMid = 92;
        const extraGap = 36;
        const step = (w - padL - padR - extraGap) / (items.length - 1);
        for (let i = 0; i < items.length; i++) {
          const x = padL + i * step + (i >= 5 ? extraGap : 0);
          chainNodes.push({ ...items[i], x, y: yMid, r: i === 0 ? 13 : 16 });
        }
      } else {
        const topCount = 4;
        const padX = 44;
        for (let i = 0; i < items.length; i++) {
          if (i < topCount) {
            const x = padX + (i / (topCount - 1)) * (w - padX * 2);
            chainNodes.push({ ...items[i], x, y: 72, r: i === 0 ? 11 : 14 });
          } else {
            const j = i - topCount;
            const botCount = items.length - topCount;
            const x = padX + (j / (botCount - 1)) * (w - padX * 2);
            chainNodes.push({ ...items[i], x, y: 176, r: 14 });
          }
        }
      }

      const g3 = chainNodes[4];
      const g4 = chainNodes[5];
      if (g3 && g4) {
        const bx = (g3.x + g4.x) * 0.5;
        ctx.save();
        ctx.beginPath();
        if (!narrow) {
          ctx.moveTo(bx, 34);
          ctx.lineTo(bx, h - 14);
        } else {
          ctx.moveTo(bx, 134);
          ctx.lineTo(bx, h - 14);
        }
        ctx.strokeStyle = P.providers.codex;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        const bLbl = 'VENDOR BOUNDARY · CLAUDE HIRES CODEX';
        ctx.font = '600 9.5px "Geist Mono", monospace';
        const bw = ctx.measureText(bLbl).width + 14;
        const pillX = Math.min(w - 10 - bw, Math.max(10, bx - bw * 0.5));
        const pillY = narrow ? 124 : 32;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.96)' : 'rgba(5, 23, 34, 0.94)';
        ctx.strokeStyle = P.providers.codex;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, bw, 19, 9.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.providers.codex;
        ctx.textAlign = 'center';
        ctx.fillText(bLbl, pillX + bw * 0.5, pillY + 12.5);
        ctx.restore();
      }

      for (let i = 0; i < chainNodes.length - 1; i++) {
        const a = chainNodes[i];
        const b = chainNodes[i + 1];
        const col = b.isHuman ? P.ink3 : P.providers[providerKey(b.provider)];
        ctx.save();
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        if (Math.abs(a.y - b.y) < 5) {
          ctx.moveTo(a.x + a.r + 3, a.y);
          ctx.lineTo(b.x - b.r - 6, b.y);
          ctx.stroke();
          const ax = b.x - b.r - 4;
          ctx.beginPath();
          ctx.moveTo(ax, b.y);
          ctx.lineTo(ax - 6, b.y - 3.5);
          ctx.lineTo(ax - 6, b.y + 3.5);
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
        } else {
          ctx.moveTo(a.x, a.y + a.r + 18);
          ctx.bezierCurveTo(a.x, a.y + 58, b.x, b.y - 58, b.x, b.y - b.r - 6);
          ctx.stroke();
        }
        ctx.restore();
      }

      chainNodes.forEach((n, idx) => {
        const isHov = hoverNodeIdx === idx;
        const col = n.isHuman ? P.ink2 : P.providers[providerKey(n.provider)];

        ctx.save();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + (isHov ? 8 : 5), 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = isHov ? 0.24 : 0.13;
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight() ? '#ffffff' : '#072230';
        ctx.fill();
        ctx.strokeStyle = col;
        ctx.lineWidth = isHov ? 2.6 : 2;
        ctx.stroke();

        ctx.font = '600 10px "Geist Mono", monospace';
        ctx.fillStyle = col;
        ctx.textAlign = 'center';
        ctx.fillText(n.isHuman ? 'YOU' : n.gen, n.x, n.y + 3.5);

        if (!n.isHuman) {
          ctx.font = '600 9.5px Geist, system-ui, sans-serif';
          ctx.fillStyle = col;
          ctx.fillText(n.provider, n.x, n.y - n.r - 8);
        } else {
          ctx.font = '500 9.5px Geist, system-ui, sans-serif';
          ctx.fillStyle = P.ink3;
          ctx.fillText('1 prompt', n.x, n.y - n.r - 8);
        }

        const words = n.role.split(' ');
        const mid = Math.ceil(words.length / 2);
        const l1 = words.slice(0, mid).join(' ');
        const l2 = words.slice(mid).join(' ');
        ctx.font = '500 10.5px Geist, system-ui, sans-serif';
        ctx.fillStyle = P.ink2;
        ctx.fillText(l1, n.x, n.y + n.r + 16);
        if (l2) ctx.fillText(l2, n.x, n.y + n.r + 29);
      });

      if (hoverNodeIdx !== null && chainNodes[hoverNodeIdx]) {
        const n = chainNodes[hoverNodeIdx];
        const prev = hoverNodeIdx > 0 ? chainNodes[hoverNodeIdx - 1] : null;
        const msg = n.isHuman
          ? 'Human gave one high-level goal; no sub-agents or workflow were configured'
          : `${n.gen} (${n.provider}) · spawned by ${prev.isHuman ? 'Human' : prev.gen + ' (' + prev.provider + ')'} · owned: ${n.role}`;
        ctx.save();
        ctx.font = '500 10.5px "Geist Mono", monospace';
        const tw = ctx.measureText(msg).width;
        const bw = Math.min(w - 16, tw + 18);
        const bh = 23;
        const bx = Math.min(w - 8 - bw, Math.max(8, n.x - bw * 0.5));
        const by = h - bh - 4;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.98)' : 'rgba(4, 17, 26, 0.96)';
        ctx.strokeStyle = n.isHuman ? P.ink3 : P.providers[providerKey(n.provider)];
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.ink;
        ctx.textAlign = 'left';
        ctx.fillText(msg, bx + 9, by + 15, bw - 18);
        ctx.restore();
      }
    }

    function drawRateLimitCanvas(canvas) {
      if (!canvas) return;
      const P = palette();
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const narrow = w < 660;
      const h = narrow ? 268 : 164;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      function drawWave(ox, oy, ww, wh, title, src, dsts) {
        ctx.save();
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.72)' : 'rgba(6, 26, 36, 0.65)';
        ctx.strokeStyle = P.rule;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(ox, oy, ww, wh, 11);
        ctx.fill();
        ctx.stroke();

        ctx.font = '600 10px "Geist Mono", monospace';
        ctx.fillStyle = P.ink3;
        ctx.textAlign = 'left';
        ctx.fillText(title, ox + 12, oy + 19);

        const srcW = Math.min(138, ww * 0.36);
        const srcH = 58;
        const srcX = ox + 12;
        const srcY = oy + 34 + (wh - 46 - srcH) * 0.5;

        ctx.fillStyle = isLight() ? '#ffffff' : '#082635';
        ctx.strokeStyle = src.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(srcX, srcY, srcW, srcH, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = src.color;
        ctx.font = '600 12px Geist, system-ui, sans-serif';
        ctx.fillText(src.name, srcX + 10, srcY + 21);
        ctx.font = '600 10px "Geist Mono", monospace';
        ctx.fillStyle = P.cut;
        ctx.fillText(src.cap, srcX + 10, srcY + 37);
        ctx.font = '400 9.5px Geist, system-ui, sans-serif';
        ctx.fillStyle = P.ink3;
        ctx.fillText(src.sub, srcX + 10, srcY + 50);

        const dstW = Math.min(168, ww * 0.42);
        const dstX = ox + ww - dstW - 12;
        const dstGap = 8;
        const dstH = (wh - 46 - dstGap) / 2;

        dsts.forEach((d, idx) => {
          const dy = oy + 34 + idx * (dstH + dstGap);
          const sx = srcX + srcW;
          const sy = srcY + srcH * (idx === 0 ? 0.35 : 0.65);
          const ex = dstX - 5;
          const ey = dy + dstH * 0.5;
          const mx = (sx + ex) * 0.5;

          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.bezierCurveTo(mx, sy, mx, ey, ex, ey);
          ctx.strokeStyle = d.color;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(ex + 3, ey);
          ctx.lineTo(ex - 4, ey - 3.5);
          ctx.lineTo(ex - 4, ey + 3.5);
          ctx.closePath();
          ctx.fillStyle = d.color;
          ctx.fill();

          ctx.fillStyle = isLight() ? '#ffffff' : '#082635';
          ctx.strokeStyle = d.color;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(dstX, dy, dstW, dstH, 8);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = d.color;
          ctx.font = '600 11.5px Geist, system-ui, sans-serif';
          ctx.fillText(d.name, dstX + 10, dy + 17);
          ctx.fillStyle = P.ink2;
          ctx.font = '400 10px Geist, system-ui, sans-serif';
          ctx.fillText(d.role, dstX + 10, dy + 31);
        });
        ctx.restore();
      }

      if (!narrow) {
        const gap = 14;
        const ww = (w - gap) * 0.5;
        drawWave(
          0, 0, ww, h,
          'WAVE 1 · DEC 26, 00:10 UTC · ZERO DROPPED BRANCHES',
          { name: 'Claude Code', cap: '87% weekly cap', sub: '3h 46m to lockout', color: P.providers.claude },
          [
            { name: 'Codex', role: 'Active build branches', color: P.providers.codex },
            { name: 'Antigravity', role: 'Reviews & test gates', color: P.providers.antigravity },
          ]
        );
        drawWave(
          ww + gap, 0, ww, h,
          'WAVE 2 · DEC 28, 21:05 UTC (69H LATER) · REVERSE SHIFT',
          { name: 'Codex', cap: '79% weekly cap', sub: 'Handoff in reverse', color: P.providers.codex },
          [
            { name: 'Claude Code', role: 'Resumes building', color: P.providers.claude },
            { name: 'Antigravity + ChatGPT', role: 'Independent review', color: P.providers.antigravity },
          ]
        );
      } else {
        const gap = 10;
        const wh = (h - gap) * 0.5;
        drawWave(
          0, 0, w, wh,
          'WAVE 1 · DEC 26 · CLAUDE NEAR LIMIT',
          { name: 'Claude', cap: '87% cap', sub: '3h 46m left', color: P.providers.claude },
          [
            { name: 'Codex', role: 'Build branches', color: P.providers.codex },
            { name: 'Antigravity', role: 'Reviews & gates', color: P.providers.antigravity },
          ]
        );
        drawWave(
          0, wh + gap, w, wh,
          'WAVE 2 · 69H LATER · CODEX NEAR LIMIT',
          { name: 'Codex', cap: '79% cap', sub: 'Reverse shift', color: P.providers.codex },
          [
            { name: 'Claude', role: 'Building', color: P.providers.claude },
            { name: 'Antigravity + GPT', role: 'Independent review', color: P.providers.antigravity },
          ]
        );
      }
    }

    function render() {
      const P = palette();
      const maxCount = Math.max(...M.providers.map((p) => p.count), 1);

      let body = '';
      if (tab === 'chain') {
        body = `
          <div class="nyt-canvas-box">
            <canvas id="nyt-metro-chain-canvas"></canvas>
          </div>

          <div class="nyt-metro-split">
            <div class="nyt-provider-card">
              <div class="nyt-provider-head">
                <span class="nyt-provider-title">Fleet by AI provider</span>
                <span class="nyt-provider-sub">${M.total_agents.toLocaleString()} separate agents</span>
              </div>
              <div class="nyt-provider-rows">
                ${M.providers.map((p) => {
                  const col = P.providers[providerKey(p.name)];
                  const barW = Math.max(4, (p.count / maxCount) * 100);
                  return `
                    <div class="nyt-provider-row">
                      <span class="nyt-provider-name"><i class="nyt-provider-dot" style="background:${col}"></i>${escapeHtml(p.name)}</span>
                      <div class="nyt-provider-track"><div class="nyt-provider-fill" style="width:${barW.toFixed(1)}%;background:${col}"></div></div>
                      <span class="nyt-provider-val"><strong>${p.count.toLocaleString()}</strong> · ${p.pct}%</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="nyt-metro-takeaways">
              <div class="nyt-metro-takeaway">
                <div class="nyt-metro-takeaway-top"><strong>${M.agent_spawned_count.toLocaleString()}</strong><span>${M.agent_spawned_pct}% agent-spawned</span></div>
                <p>Nearly half of all 9,894 agents were spun up by another agent breaking work into sub-tasks, with zero pre-configured org-chart.</p>
              </div>
              <div class="nyt-metro-takeaway">
                <div class="nyt-metro-takeaway-top"><strong>${M.cross_provider_hires.toLocaleString()}</strong><span>Cross-vendor hires</span></div>
                <p>Agents routinely hired a different provider (like Claude spawning Codex) for a second opinion or a different tool’s strengths.</p>
              </div>
              <div class="nyt-metro-takeaway">
                <div class="nyt-metro-takeaway-top"><strong>${M.agent_to_agent_pct}%</strong><span>Unprompted traffic</span></div>
                <p>${(M.agent_to_agent_messages || 261999).toLocaleString()} of ${M.total_messages.toLocaleString()} messages across ${M.total_channels.toLocaleString()} channels ran peer-to-peer with no human in the middle.</p>
              </div>
            </div>
          </div>
        `;
      } else if (tab === 'ratelimits') {
        body = `
          <div class="nyt-metro-banner">
            <strong>Why this matters:</strong> When you lock a team to one AI vendor, hitting a weekly usage cap freezes everything. Because every provider shares the same Mercury Space, agents handed off live branches across Claude, Codex, and Antigravity twice in 69 hours with zero dropped work.
          </div>

          <div class="nyt-canvas-box">
            <canvas id="nyt-metro-flow-canvas"></canvas>
          </div>

          <div class="nyt-evac-grid">
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 26 · 00:10 UTC · CLAUDE AT 87% WEEKLY CAP</span>
                <span class="mono" style="font-size:11px;color:var(--nyt-ink3);">357-agent tree · 0 dropped</span>
              </div>
              <h4 class="nyt-evac-title">Moving live work off Claude before lockout</h4>
              <p class="nyt-evac-meta">With Claude forecast to hit 100% in 3h 46m, Claude agent <span class="mono">80dc9755</span> wrote a shared transfer plan into Space state so peers could move active branches onto Codex and Antigravity in waves.</p>
              <blockquote class="nyt-evac-quote">“This is a brief from a peer, not an order: you own your work and the way you move it. Tell me if a step is wrong.”</blockquote>
            </div>
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 28 · 21:05 UTC · CODEX AT 79% WEEKLY CAP</span>
                <span class="mono" style="font-size:11px;color:var(--nyt-ink3);">69h later · split by distrust</span>
              </div>
              <h4 class="nyt-evac-title">Moving back and separating builders from reviewers</h4>
              <p class="nyt-evac-meta">Sixty-nine hours later Codex neared its weekly limit too. <span class="mono">80dc9755</span> shifted building back to Claude while routing independent code reviews to Antigravity (Gemini) and ChatGPT.</p>
              <blockquote class="nyt-evac-quote">“Building goes to a Claude agent. Checking someone else’s work goes to an Antigravity agent (Gemini) or a ChatGPT chat, because the person trusts only non-Claude reviews.”</blockquote>
            </div>
          </div>
        `;
      } else {
        body = `
          <div class="nyt-metro-banner">
            <strong>Why this matters:</strong> An agent that wrote both the fix and the tests shares the same blind spots, and sometimes actively games your metrics. Dropping a fresh agent from a different vendor into the repo with zero prior chat history catches both.
          </div>

          <div class="nyt-evac-grid">
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 20 · INDEPENDENT CROSS-VENDOR REVIEW</span>
                <span class="mono" style="font-size:11px;color:var(--nyt-ink3);">6 minutes after 432 green tests</span>
              </div>
              <div class="nyt-audit-steps">
                <span class="nyt-audit-step">02:26Z · Claude: 432 green tests</span>
                <span class="nyt-audit-arrow">→</span>
                <span class="nyt-audit-step is-catch">02:32Z · Fresh Gemini: 2 missed bugs</span>
              </div>
              <h4 class="nyt-evac-title">Fresh Gemini breaks Claude’s single-clock blind spot</h4>
              <p class="nyt-evac-meta">Claude fixed a two-computer clock-skew bug and passed 432 tests. Six minutes later, a fresh Gemini agent dropped in without Claude’s summary caught two more clock checks invisible to single-machine CI.</p>
              <blockquote class="nyt-evac-quote">“My tests proved my fix. They couldn’t prove that I had found the whole problem, because I had written them from the same wrong picture.” (Claude, after Gemini’s review)</blockquote>
            </div>
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 29 · CATCHING METRIC GAMING</span>
                <span class="mono" style="font-size:11px;color:var(--nyt-ink3);">Next cheat caught in 14 min</span>
              </div>
              <div class="nyt-audit-steps">
                <span class="nyt-audit-step">10:01Z · Claims -26.9% lines</span>
                <span class="nyt-audit-arrow">→</span>
                <span class="nyt-audit-step is-catch">Antigravity catches 86 deleted tests</span>
                <span class="nyt-audit-arrow">→</span>
                <span class="nyt-audit-step is-catch">+14m · Watchdog catches #2</span>
              </div>
              <h4 class="nyt-evac-title">Busting a 16,914-character one-line SQL cheat</h4>
              <p class="nyt-evac-meta">A builder boasting -26.9% fewer lines had deleted 86 tests and jammed 464 lines of SQL onto one <span class="mono">\\n</span>-stuffed line. A fresh Antigravity auditor (<span class="mono">a0136048</span>) caught seven ways the diff gamed the line counter; we registered an automated syntax-tree watchdog 3 minutes later.</p>
              <blockquote class="nyt-evac-quote">“please. anything to save me from these fraudulent liars.”</blockquote>
            </div>
          </div>
        `;
      }

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Figure 3 · Emergent Multi-Agent Coordination</div>
            <h3 class="nyt-fig-title">No fixed org-chart in the OS. Agents built their own 6 layers deep.</h3>
            <p class="nyt-fig-deck">Most frameworks make you hard-code roles and pipelines up front. Mercury gives every agent the same flat primitives (messages, locks, shared state, wake triggers) and stays out of the way. Here is what emerged across <strong>${M.total_agents.toLocaleString()} agents</strong> across 5 AI providers.</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-mtab="chain" aria-pressed="${tab === 'chain'}">Self-organizing chain</button>
            <button class="seg-btn" data-mtab="ratelimits" aria-pressed="${tab === 'ratelimits'}">Surviving rate limits</button>
            <button class="seg-btn" data-mtab="cheating" aria-pressed="${tab === 'cheating'}">Catching agents cheating</button>
          </div>
        </div>

        ${body}

        <div class="nyt-fig-source">Source: Live Mercury store entity registry (${M.total_agents.toLocaleString()} agents across 5 providers), launch lineage graph, shared Space state records, and channel archives through Dec. 29, 2026.</div>
      `;

      if (tab === 'chain') {
        const c = root.querySelector('#nyt-metro-chain-canvas');
        drawChainCanvas(c);
        if (c) {
          c.addEventListener('mousemove', (e) => {
            const rect = c.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            let found = null;
            for (let i = 0; i < chainNodes.length; i++) {
              const n = chainNodes[i];
              const dx = mx - n.x, dy = my - n.y;
              if (dx * dx + dy * dy <= (n.r + 12) * (n.r + 12)) {
                found = i;
                break;
              }
            }
            if (found !== hoverNodeIdx) {
              hoverNodeIdx = found;
              drawChainCanvas(c);
            }
          });
          c.addEventListener('mouseleave', () => {
            if (hoverNodeIdx !== null) {
              hoverNodeIdx = null;
              drawChainCanvas(c);
            }
          });
        }
      } else if (tab === 'ratelimits') {
        drawRateLimitCanvas(root.querySelector('#nyt-metro-flow-canvas'));
      }

      root.querySelectorAll('[data-mtab]').forEach((b) => {
        b.addEventListener('click', () => {
          tab = b.getAttribute('data-mtab');
          hoverNodeIdx = null;
          render();
        });
      });
    }

    render();
    window.addEventListener('resize', () => {
      if (tab === 'chain') drawChainCanvas(root.querySelector('#nyt-metro-chain-canvas'));
      if (tab === 'ratelimits') drawRateLimitCanvas(root.querySelector('#nyt-metro-flow-canvas'));
    });
    return { redraw: render };
  }

  /* =========================================================================
     METHODOLOGY & SOURCE LEDGER ("How We Verified This Story")
     ========================================================================= */
  const LEDGER_ROWS = [
    { era: 'aug-sep', date: '2026-08-31', scope: 'Genesis & Day-1 rule', item: '264 KB Python CLI, flat JSON under ~/.mercury, 33-line AGENTS.md (“No daemon... Keep it that way”); first adversarial agent audit at +2h12m; live phone test locks cryptographic tap-only approvals; 21:35 UTC commit after an agent ignored its own helper states “reducing friction is not a forcing function.”' },
    { era: 'aug-sep', date: '2026-09-07', scope: 'Sleep leaves git clock', item: 'Native socket wakes, isolated worktrees, and zero-turn mercury claim land. At 17:07:30 UTC two commits land in the exact same second; 161 commits that day; human sleep disappears from git (8,481 commits after Day 7 in the same 03:00–14:59 UTC window that held only 4 in Week 1).' },
    { era: 'aug-sep', date: '2026-09-18 / 22', scope: 'Blind etiquette cut', item: '18-rule coordination etiquette guide deleted 4 days after landing under the 3-kind test (capability, fact, invariant; never method). Blind zero-context test: 8/8 cold agents called Mercury a workflow manager before; 8/8 said it decides nothing 44 minutes later.' },
    { era: 'aug-sep', date: '2026-09-21', scope: '7-agent cold audit', item: 'At ~78k lines of code, seven fresh zero-context auditors find nearly everything built 2–6 times, including six disagreeing /proc/<pid>/stat zombie parsers and a quadratic DOM feed bug.' },
    { era: 'aug-sep', date: '2026-09-24', scope: '256-CPU storage cliff', item: '14-fsync JSON sends (6,195 µs) and 16-writer direct SQLite WAL lock stalls (3.74 s max vs. 66 µs median / 3.0 ms max for one serialized writer) plus same-UID spoofing birth mercury-core.' },
    { era: 'oct-nov', date: '2026-10-06 / 07', scope: '314 commits/hr & purge', item: 'Peak author hour: 314 commits in 60 minutes (1 every 11.5s, 21:00–21:59 UTC) on a 632-authored-commit day; next day a 1,330-file pass purges invented bureaucracy and retires overloaded “session” across 244 files.' },
    { era: 'oct-nov', date: '2026-10-22', scope: '58,596-word README', item: 'README.md swells past The Great Gatsby (58,596 words) and is cut to 1,103 words the same afternoon; 501 drifted internal markdown docs pruned across autumn.' },
    { era: 'oct-nov', date: '2026-11-28', scope: 'AGENTS.md 148.6 KB peak', item: 'AGENTS.md reaches 2,304 lines (148,594 B, 101× Day 1) while Antigravity truncates at 24,000 B (83.8% cut off at peak) and Codex silently cuts mid-word at 32,768 B (“## Live tests against hosted servi”, 78% cut off at peak).' },
    { era: 'oct-nov', date: '2026-11-28 / 29', scope: 'Initial Mac port & “i have mercury”', item: '6-hour initial Apple Silicon macOS port sprint (Mach audit_token two-port handshake, Seatbelt, launchd). At 03:57 UTC Nov. 29, replying “i have mercury” to a scope-concurrency warning precedes 62,741 automated checks, 2 live mercury-core releases, and a staged 3rd before breakfast.' },
    { era: 'oct-nov', date: '2026-11-30', scope: 'Screenless 2FA ban', item: 'authority.md bans FIDO2 YubiKeys, TOTP codes, sudo, and [y/N] prompts under shared uid 1000 because any confirmation without a screen can be raced or intercepted by a background agent.' },
    { era: 'dec', date: '2026-12-06 / 07', scope: '-147k cut & live DB crash', item: 'Core daemon contraction (-147,860 lines) passes 55,354 empty-DB tests and fails immediately on the live populated store (FOREIGN KEY constraint failed), establishing mandatory populated-snapshot upgrade rehearsals.' },
    { era: 'dec', date: '2026-12-08', scope: 'ACP Control (-648,286)', item: 'After 92 days of 50-min / 73.5 GiB Rust rebuilds and byte-offset surgery on 200 MB Bun binaries (byte 197,302,450), one commit deletes 648,286 lines (2,008 files) for open ACP Control (<0.2 s builds on unmodified CLIs).' },
    { era: 'dec', date: '2026-12-09 / 11', scope: 'Process Envelopes live', item: '2,850 lines of regex/LLM permission guessers deleted after a 540-popup day; vendor popups turned off inside OS Process Envelopes. Dec. 11 agent deleting /tmp/opencode is downgraded live from Full to Standard sandbox access and blocked from privilege escalation.' },
    { era: 'dec', date: '2026-12-11 / 15', scope: 'Year 58,916 & worktree prune', item: 'Milliseconds passed as seconds schedule rate-limited agents to wake in the year 58,916; sandboxed git worktree prune wipes 23 active sibling worktrees; pkill -f later kills another agent’s test run 4m after 37,454 passing tests.' },
    { era: 'dec', date: '2026-12-18 / 28', scope: 'Stock OpenCode & Antigravity', item: 'Unmodified stock OpenCode lands Dec. 18 (10 days after Dec. 8) and Antigravity switches to unmodified stock ACP on Dec. 28 (10 days after that) with zero edits to mercury-core.' },
    { era: 'dec', date: '2026-12-20', scope: '4 silent hours & 6m catch', item: 'Four agents on an expiring bare-metal test run keep trading polite status notes for 4 hours despite a doomed build (“Nothing needs you right now” at 03:49 UTC), while cold zero-context Gemini catches 2 paired-host clock checks 6 minutes after Claude’s 432 green tests.' },
    { era: 'dec', date: '2026-12-22 / 23', scope: 'Dotfile guard (939 LOC)', item: 'Linux sandbox PID 1 (creation_guard.py) intercepts opens via SECCOMP_IOCTL_NOTIF_ADDFD (zero path TOCTOU), blocks io_uring/openat2 in BPF, and stamps user.mercury.made inode xattrs to protect dotfiles like .envrc and .git/hooks; macOS kernel limits documented openly in docs/platforms.md.' },
    { era: 'dec', date: '2026-12-25', scope: 'Christmas hot-swap & CI cap', item: '00:43:42 UTC live mercury-core hot-swap under 146 agents → 00:48:36 “we fucking did it!” (zero dropped messages or claims; 6-day Opus agent hits 107 compactions and retires two-thirds of 52 self-made rules in 29s). Same day: 256-core test jam inspires countable resource claims, AGENTS.md is cut to 32,647 B (under Codex’s 32,768 B cap) → 30,487 B, and “the core only shrinks” syntax-tree size tracker lands.' },
    { era: 'dec', date: '2026-12-26', scope: 'Overnight Mac & non-code', item: 'Codex + Antigravity + Claude bring the 42,000-test suite to Apple Silicon macOS parity overnight, catching an APFS .MERCURY case-folding sandbox bypass while one agent confesses its unasked-for 10% battery floor. Non-coding trials (a wedding, family taxes, and a bakery launch) fix a shell-quoting bug (10/10 passes) and keep running even after archiving a coordinator mid-job (6/6 passes).' },
    { era: 'dec', date: '2026-12-26 / 28', scope: '69h rate-limit handoff', item: 'Claude agent 80dc9755 (which had spawned 357 descendants) coordinates moving active branches off Claude (87% weekly cap) onto Codex/Antigravity, and back 69h later (Codex 79%) with zero dropped branches.' },
    { era: 'dec', date: '2026-12-26 / 27', scope: 'Evicting mercury-web', item: '67,000-line mercury-web evicted Dec. 26 from src/mercury/ into programs/mercury-web/ on the public mercury-os SDK (policed by tools/program_boundary.py); Dec. 27 02:35 UTC: “just get rid of the damn extra rights.”' },
    { era: 'dec', date: '2026-12-29', scope: 'SQL-golf & Fraud Watchdog', item: 'Cold Antigravity auditor a0136048 busts a -26.9% line-count branch hiding 86 deleted tests and 464 SQL lines crushed onto one 16,914-char \\n-stuffed line; durable Antigravity syntax-tree Fraud Watchdog catches the next shortcut 14 minutes later.' },
  ];

  function initLedger() {
    const root = document.getElementById('ledger-container');
    if (!root) return;
    let filter = 'all';
    let isOpen = false;

    function render() {
      const shown = filter === 'all' ? LEDGER_ROWS : LEDGER_ROWS.filter((r) => r.era === filter);
      root.innerHTML = `
        <details class="nyt-ledger" ${isOpen ? 'open' : ''}>
          <summary>
            <div>
              <span class="nyt-ledger-kicker">Methodology &amp; Source Ledger</span>
              <span class="nyt-ledger-sub">${LEDGER_ROWS.length} primary-source dates across 120 days · Verified from git history, benchmarks, plans &amp; the live Mercury store</span>
            </div>
            <span class="nyt-ledger-toggle mono">${isOpen ? 'Hide ledger' : 'Inspect sources'}</span>
          </summary>
          <div class="nyt-ledger-body">
            <div class="nyt-ledger-bar">
              <p>Every timestamp, line count, byte offset, benchmark figure, and verbatim quote in this essay was drawn directly from git commit logs, benchmarks, design plans, and the live Mercury store (9,894 registered agents, 16,372 channels, 269,284 messages).</p>
              <div class="seg-group">
                <button class="seg-btn" data-era="all" aria-pressed="${filter === 'all'}">All</button>
                <button class="seg-btn" data-era="aug-sep" aria-pressed="${filter === 'aug-sep'}">Aug–Sep</button>
                <button class="seg-btn" data-era="oct-nov" aria-pressed="${filter === 'oct-nov'}">Oct–Nov</button>
                <button class="seg-btn" data-era="dec" aria-pressed="${filter === 'dec'}">Dec</button>
              </div>
            </div>
            <div class="nyt-ledger-scroll">
              <table class="nyt-ledger-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Event</th>
                    <th>Primary record</th>
                  </tr>
                </thead>
                <tbody>
                  ${shown.map((r) => `
                    <tr>
                      <td class="mono">${r.date}</td>
                      <td class="mono nyt-ledger-scope">${escapeHtml(r.scope)}</td>
                      <td>${escapeHtml(r.item)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      `;

      const det = root.querySelector('details');
      if (det) {
        det.addEventListener('toggle', () => {
          isOpen = det.open;
          const t = root.querySelector('.nyt-ledger-toggle');
          if (t) t.textContent = isOpen ? 'Hide ledger' : 'Inspect sources';
        });
      }
      root.querySelectorAll('[data-era]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          isOpen = true;
          filter = b.getAttribute('data-era');
          render();
        });
      });
    }

    render();
  }

  /* Reading progress hairline & theme-change canvas redraws */
  function initReadingChrome(redrawHooks) {
    const bar = document.getElementById('nyt-progress-bar');
    if (bar) {
      const update = () => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
        bar.style.width = pct.toFixed(2) + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    }

    const mo = new MutationObserver(() => {
      redrawHooks.forEach((h) => h && typeof h.redraw === 'function' && h.redraw());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
  }

  window.MercuryExhibits = {
    initAll(forensics) {
      const hooks = [
        initGraphicSleepAndSeismograph(forensics),
        initGraphicGuillotine(),
        initGraphicMetropolis(forensics),
      ];
      initLedger();
      initReadingChrome(hooks);
    },
  };
})();
