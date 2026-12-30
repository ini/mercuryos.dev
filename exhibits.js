/* Mercury OS — Editorial Interactive Figures for "How Mercury Built Itself"
   Backed 100% by real repository git telemetry, benchmarks, and live store audits
   across 120 days (Aug. 31 – Dec. 28, 2026: 20,996 authored commits / 20,962
   first-parent landings on main, 9,894 agents). */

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
        muted: '#7a98ab',
        pinActive: '#0077b2',
        heatLevels: ['#eef4f8', '#96d8f2', '#34aee2', '#0072ab', '#043452'],
        sleepStroke: 'rgba(7, 30, 43, 0.28)',
        cut: '#c94032',
        cutBg: 'rgba(201, 64, 50, 0.11)',
        warn: '#b86814',
        warnBg: 'rgba(184, 104, 20, 0.11)',
        ok: '#0e8268',
        okBg: 'rgba(14, 130, 104, 0.10)',
        pageBg: '#ffffff',
        pageBorder: 'rgba(0, 119, 178, 0.38)',
        pageLine: 'rgba(7, 30, 43, 0.24)',
        pageGhostBg: 'rgba(7, 30, 43, 0.036)',
        pageGhostBorder: 'rgba(7, 30, 43, 0.16)',
        pageGhostLine: 'rgba(7, 30, 43, 0.11)',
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
      muted: '#5e7a8c',
      pinActive: '#dcfaff',
      heatLevels: ['rgba(180, 224, 248, 0.035)', '#0c4966', '#0e83ad', '#19c3f0', '#a9eeff'],
      sleepStroke: 'rgba(213, 242, 255, 0.38)',
      cut: '#ff6e5e',
      cutBg: 'rgba(255, 110, 94, 0.16)',
      warn: '#f2b155',
      warnBg: 'rgba(242, 177, 85, 0.14)',
      ok: '#3fd1a8',
      okBg: 'rgba(63, 209, 168, 0.14)',
      pageBg: 'rgba(13, 46, 64, 0.90)',
      pageBorder: 'rgba(134, 236, 255, 0.44)',
      pageLine: 'rgba(220, 246, 255, 0.36)',
      pageGhostBg: 'rgba(213, 242, 255, 0.035)',
      pageGhostBorder: 'rgba(213, 242, 255, 0.20)',
      pageGhostLine: 'rgba(213, 242, 255, 0.12)',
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

  /* Measure the actual rendered canvas width (inside parent padding) so pointer
     hit-testing stays 100% pixel-exact across desktop and mobile. */
  function canvasCssWidth(canvas) {
    const r = canvas.getBoundingClientRect();
    if (r && r.width > 40) return Math.floor(r.width);
    const parent = canvas.parentElement;
    if (!parent) return 300;
    const cs = window.getComputedStyle(parent);
    const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    return Math.max(260, Math.floor(parent.clientWidth - pad));
  }

  function pointerInCanvas(canvas, event, logicalW, logicalH) {
    const r = canvas.getBoundingClientRect();
    const scaleX = r.width > 0 ? logicalW / r.width : 1;
    const scaleY = r.height > 0 ? logicalH / r.height : 1;
    return {
      x: (event.clientX - r.left) * scaleX,
      y: (event.clientY - r.top) * scaleY,
    };
  }

  /* =========================================================================
     FIGURE 1 — The 24-Hour Git Clock (Pure 120-day x 24h UTC commit matrix)
     ========================================================================= */
  function initGraphicSleepAndSeismograph(forensics) {
    const root = document.getElementById('nyt-fig-sleep') || document.getElementById('nyt-fig-seismograph');
    if (!root || !forensics || !forensics.daily || !forensics.daily.length) return;

    const daily = forensics.daily;
    const punch = forensics.punchcard;
    if (!punch || !punch.grid_120x24) return;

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
      if (!canvas) return;
      const P = palette();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvasCssWidth(canvas);
      const narrow = w < 560;
      const h = narrow ? 256 : 304;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const grid = punch.grid_120x24;
      const days = grid.length;
      const padL = narrow ? 32 : 44;
      const padR = 12;
      const padT = 36;
      const padB = 28;
      const pw = w - padL - padR;
      const ph = h - padT - padB;
      const cw = pw / days;
      const ch = ph / 24;
      clockGeom = { padL, padT, cw, ch, days, w, h };

      const gap = narrow ? 0.55 : 1.0;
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

      // Outline-only dashed bracket around Week 1 NY overnight window (03:00–14:59 UTC)
      const bx0 = padL + 0.5;
      const by0 = padT + 3 * ch + 0.5;
      const bw0 = 7 * cw - 1;
      const bh0 = 12 * ch - 1;
      ctx.save();
      ctx.strokeStyle = P.sleepStroke;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.strokeRect(bx0, by0, bw0, bh0);
      ctx.setLineDash([]);
      if (!narrow && bw0 >= 36) {
        ctx.font = '500 9px "Geist Mono", monospace';
        ctx.fillStyle = P.ink3;
        ctx.textAlign = 'center';
        ctx.fillText('Week 1', bx0 + bw0 * 0.5, by0 + bh0 * 0.5 - 3);
        ctx.fillText('sleep', bx0 + bw0 * 0.5, by0 + bh0 * 0.5 + 8);
      }
      ctx.restore();

      // Day 8 vertical ignition line (Sept. 7)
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
      ctx.fillText(narrow ? 'Sept. 7 · Sleep ends' : 'Day 8 (Sept. 7) · Human sleep disappears from git', xDay8 + 6, padT - 14);

      // Peak hour annotation: Oct. 6, 21:00 UTC (314 commits in 60 min)
      const xOct6 = padL + 36.5 * cw;
      const yHr21 = padT + 21.5 * ch;
      ctx.beginPath();
      ctx.arc(xOct6, yHr21, 5.5, 0, Math.PI * 2);
      ctx.strokeStyle = P.pinActive;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (!narrow && !hoverCell) {
        const lbl = 'Oct. 6 · 314 commits in 1 hr (1 every 11.5s)';
        ctx.font = '500 10.5px Geist, system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width;
        const bx = xOct6 + 10;
        const by = yHr21 - 9;
        const bw = tw + 14;
        const bh = 18;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.96)' : 'rgba(4, 17, 26, 0.93)';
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

      // Live hover/tap tooltip (normalized against displayed canvas bounds!)
      if (hoverCell) {
        const { d, hr } = hoverCell;
        const v = (grid[d] && grid[d][hr]) || 0;
        const hx = padL + d * cw;
        const hy = padT + hr * ch;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(hx, hy, cw, ch);

        const dt = daily[d] ? daily[d].date : `Day ${d + 1}`;
        const hStr = String(hr).padStart(2, '0') + ':00 UTC';
        const pace = v >= 60 ? ` (1 every ${(3600 / v).toFixed(1)}s)` : '';
        const tLbl = `${dt} · ${hStr} · ${v} commit${v === 1 ? '' : 's'}${pace}`;
        ctx.font = '500 10.5px "Geist Mono", monospace';
        const tw = ctx.measureText(tLbl).width;
        const bw = Math.min(w - 16, tw + 16);
        const bh = 22;
        const bx = Math.min(w - 8 - bw, Math.max(8, hx + cw * 0.5 - bw * 0.5));
        const by = hy > padT + 30 ? hy - bh - 6 : hy + ch + 6;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.98)' : 'rgba(4, 17, 26, 0.96)';
        ctx.strokeStyle = P.pinActive;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.ink;
        ctx.textAlign = 'left';
        ctx.fillText(tLbl, bx + 8, by + 14.5, bw - 16);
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

      // X-axis date ticks
      ctx.textAlign = 'left';
      ctx.fillText('Aug. 31', padL, h - 7);
      ctx.textAlign = 'center';
      ctx.fillText('Oct. 6', padL + 36 * cw, h - 7);
      if (!narrow) {
        ctx.fillText('Nov. 15', padL + 76 * cw, h - 7);
        ctx.fillText('Dec. 8', padL + 99 * cw, h - 7);
      }
      ctx.textAlign = 'right';
      ctx.fillText('Dec. 28', w - padR, h - 7);
    }

    function render() {
      const P = palette();
      const legend = [
        [P.heatLevels[0], '0'],
        [P.heatLevels[1], '1–4'],
        [P.heatLevels[2], '5–19'],
        [P.heatLevels[3], '20–79'],
        [P.heatLevels[4], '80–314'],
      ];

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Figure 1 · The 24-Hour Git Clock</div>
            <h3 class="nyt-fig-title">On Day 8, human sleep disappeared from the commit clock</h3>
            <p class="nyt-fig-deck">Every cell is one UTC hour across 120 days (Aug. 31 – Dec. 28, 2026 · 20,996 authored commits; 20,962 landed on <span class="mono">main</span>). Week 1 had only 4 commits during New York nights and mornings (03:00–14:59 UTC); Week 2 jumped to 204 in that exact same window, and the clock ran straight through the night from then on.</p>
          </div>
        </div>

        <div class="nyt-legend-row is-scale">
          <span class="nyt-legend-cap">Commits per hour</span>
          ${legend.map(([col, txt]) => `<span><i style="background:${col};border:1px solid ${P.rule}"></i>${txt}</span>`).join('')}
          <span class="nyt-legend-readout mono">03:00–14:59 UTC · Week 1: 4 commits · Week 2: 204 · After Day 7: 8,481</span>
        </div>

        <div class="nyt-canvas-box">
          <canvas id="nyt-sleep-canvas"></canvas>
        </div>

        <div class="nyt-three-facts">
          <div>
            <span class="nyt-fact-k">Week 1 Overnight (03–15 UTC)</span>
            <div class="nyt-big-num mono">4 → 204</div>
            <p>Only 4 of 60 Week-1 commits fell between 11 pm and 11 am New York time. The very next week, 204 landed in that exact window.</p>
          </div>
          <div>
            <span class="nyt-fact-k">Peak Hour (Oct. 6 · 21:00 UTC)</span>
            <div class="nyt-big-num mono">314 / hr</div>
            <p>One commit every 11.5 seconds for an hour straight (632 commits authored that day; 910 authored across Dec. 25–26).</p>
          </div>
          <div>
            <span class="nyt-fact-k">Unprompted Agent Traffic</span>
            <div class="nyt-big-num mono">97.3%</div>
            <p>261,999 of 269,284 messages across 9,894 agents were sent directly agent-to-agent with no human prompt in the middle.</p>
          </div>
        </div>

        <div class="nyt-fig-source">Source: Git author timestamps across 120 days of <span class="mono">ini/mercury</span> (Aug. 31 – Dec. 28, 2026: 20,996 authored commits; 20,962 first-parent landings on <span class="mono">main</span>). Hover or tap any cell to inspect exact hourly counts.</div>
      `;

      const canvas = root.querySelector('#nyt-sleep-canvas');
      drawClock(canvas);
      if (canvas) {
        const inspect = (e) => {
          if (!clockGeom) return;
          const pt = pointerInCanvas(canvas, e, clockGeom.w, clockGeom.h);
          const d = Math.floor((pt.x - clockGeom.padL) / clockGeom.cw);
          const hr = Math.floor((pt.y - clockGeom.padT) / clockGeom.ch);
          const next = (d >= 0 && d < clockGeom.days && hr >= 0 && hr < 24) ? { d, hr } : null;
          if ((!next && hoverCell) || (next && (!hoverCell || hoverCell.d !== next.d || hoverCell.hr !== next.hr))) {
            hoverCell = next;
            drawClock(canvas);
          }
        };
        canvas.addEventListener('mousemove', inspect);
        canvas.addEventListener('click', inspect);
        canvas.addEventListener('mouseleave', () => {
          if (hoverCell) {
            hoverCell = null;
            drawClock(canvas);
          }
        });
      }
    }

    render();
    window.addEventListener('resize', () => drawClock(root.querySelector('#nyt-sleep-canvas')));
    return { redraw: render };
  }

  /* =========================================================================
     FIGURE 2 — Why Prompt Rules Fail (47-Page Manuscript Spread)
     Renders the Nov. 28 peak AGENTS.md (23,637 words = 47 essay pages at 500
     words/page) as miniature document pages. Red is reserved strictly for the
     cutoff blade ("...hosted servi / ces"); amber pins mark four real safety
     rules sitting in the dropped pages (Pages 14, 32, 35, 46).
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
    'Live tests against hosted servi / ces',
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
    'How to ask the human for approval',
    'Approval delivery & audit trails',
  ];

  const PINNED_DROPPED_PAGES = { 14: 1, 32: 2, 35: 3, 46: 4 };

  function initGraphicGuillotine() {
    const root = document.getElementById('nyt-fig-guillotine');
    if (!root) return;

    let mode = 'codex'; // 'codex' | 'antigravity' | 'enforced'
    let hoverPage = null; // 1..47
    let pageRects = [];
    let canvasSize = { w: 300, h: 200 };

    function drawPages(canvas) {
      if (!canvas) return;
      const P = palette();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvasCssWidth(canvas);
      const narrow = w < 600;
      const cols = narrow ? 8 : 12;
      const rows = Math.ceil(47 / cols);
      const padX = narrow ? 6 : 16;
      const padT = mode === 'enforced' ? 14 : (narrow ? 42 : 46);
      const padB = 12;
      const gapX = narrow ? 5 : 9;
      const gapY = narrow ? 7 : 11;
      const cellW = (w - padX * 2 - gapX * (cols - 1)) / cols;
      const cellH = Math.min(narrow ? 46 : 66, Math.max(38, cellW * 1.18));
      const h = Math.round(padT + rows * cellH + (rows - 1) * gapY + padB);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      canvasSize = { w, h };

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cutPage = mode === 'codex' ? 11 : mode === 'antigravity' ? 8 : 0;
      const cutFrac = mode === 'codex' ? (narrow ? 0.42 : 0.32) : 0.48;
      const mustReadPages = 7; // First 24,000 bytes (< Antigravity cap): all must-read rules
      const totalKeptPages = 9; // Dec 29 total: 4,388 words / 30,487 bytes (< Codex 32,768-byte cap)

      pageRects = [];

      function drawTextLines(x, y, pw, ph, color, headColor) {
        const lx = x + (narrow ? 4 : 6);
        const lw = pw - (narrow ? 8 : 12);
        if (lw < 8) return;
        ctx.fillStyle = headColor;
        ctx.fillRect(lx, y + 16, lw * 0.62, 2);
        ctx.fillStyle = color;
        const ratios = [0.94, 0.84, 0.96, 0.76, 0.88, 0.62];
        const startY = y + 21;
        const step = Math.max(4, (ph - 25) / ratios.length);
        for (let k = 0; k < ratios.length; k++) {
          const ly = startY + k * step;
          if (ly + 1.8 > y + ph - 4) break;
          ctx.fillRect(lx, ly, lw * ratios[k], 1.6);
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
        const pinNum = mode !== 'enforced' ? PINNED_DROPPED_PAGES[pageNum] : null;

        if (mode === 'enforced') {
          if (pageNum <= mustReadPages) {
            // Pages 1–7: Must-read prefix (<24,000 B — read by EVERY provider including Antigravity & Codex)
            ctx.fillStyle = P.pageBg;
            ctx.strokeStyle = isHovered ? P.ink : P.ok;
            ctx.lineWidth = isHovered ? 1.8 : 1.3;
            ctx.beginPath();
            ctx.roundRect(x, y, cellW, cellH, 4.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = P.ok;
            ctx.fillRect(x + 1, y + 1, cellW - 2, 3);
            drawTextLines(x, y, cellW, cellH, P.pageLine, P.ok);

            ctx.font = '600 8.5px "Geist Mono", monospace';
            ctx.fillStyle = P.ok;
            ctx.textAlign = 'left';
            ctx.fillText(String(pageNum), x + 4.5, y + 12.5);
          } else if (pageNum <= totalKeptPages) {
            // Pages 8–9: Already-enforced checks tail (<32,768 B — read by Codex/Claude/OpenCode, optional for Antigravity)
            ctx.fillStyle = P.pageBg;
            ctx.strokeStyle = isHovered ? P.ink : P.pageBorder;
            ctx.lineWidth = isHovered ? 1.8 : 1.15;
            ctx.beginPath();
            ctx.roundRect(x, y, cellW, cellH, 4.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = P.blue;
            ctx.fillRect(x + 1, y + 1, cellW - 2, 3);
            drawTextLines(x, y, cellW, cellH, P.pageLine, P.blue);

            ctx.font = '600 8.5px "Geist Mono", monospace';
            ctx.fillStyle = P.blue;
            ctx.textAlign = 'left';
            ctx.fillText(String(pageNum), x + 4.5, y + 12.5);
          } else {
            // Deleted 38 pages of prose
            ctx.save();
            ctx.fillStyle = P.pageGhostBg;
            ctx.setLineDash([2.5, 3]);
            ctx.strokeStyle = isHovered ? P.ink2 : P.pageGhostBorder;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(x, y, cellW, cellH, 4.5);
            ctx.fill();
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.font = '500 8.5px "Geist Mono", monospace';
            ctx.fillStyle = P.ink3;
            ctx.globalAlpha = 0.52;
            ctx.textAlign = 'left';
            ctx.fillText(String(pageNum), x + 4.5, y + 12);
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

          ctx.font = '600 8.5px "Geist Mono", monospace';
          ctx.fillStyle = P.blue;
          ctx.textAlign = 'left';
          ctx.fillText(String(pageNum), x + 4.5, y + 12.5);
        } else if (pageNum === cutPage) {
          const cutY = Math.max(y + 16, y + Math.round(cellH * cutFrac));
          cutGeom = { x, y, cellW, cellH, cutY, pageNum, row: r };

          ctx.fillStyle = P.pageGhostBg;
          ctx.strokeStyle = P.cut;
          ctx.lineWidth = 1.5;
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

          // Red reserved strictly for the cutoff blade
          ctx.save();
          ctx.strokeStyle = P.cut;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(x - 3.5, cutY);
          ctx.lineTo(x + cellW + 3.5, cutY);
          ctx.stroke();
          ctx.restore();

          ctx.font = '700 8.5px "Geist Mono", monospace';
          ctx.fillStyle = P.cut;
          ctx.textAlign = 'left';
          ctx.fillText(String(pageNum), x + 4.5, y + 12.5);
        } else {
          ctx.save();
          ctx.fillStyle = pinNum ? P.warnBg : P.pageGhostBg;
          ctx.strokeStyle = isHovered ? P.ink : (pinNum ? P.warn : P.pageGhostBorder);
          ctx.lineWidth = isHovered ? 1.8 : (pinNum ? 1.35 : 1);
          if (!pinNum && !isHovered) ctx.setLineDash([2.5, 2.5]);
          ctx.beginPath();
          ctx.roundRect(x, y, cellW, cellH, 4.5);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.strokeStyle = P.pageGhostLine;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x + 5, y + cellH - 5);
          ctx.lineTo(x + cellW - 5, y + 16);
          ctx.stroke();

          drawTextLines(x, y, cellW, cellH, P.pageGhostLine, P.pageGhostLine);

          ctx.font = (pinNum ? '700' : '500') + ' 8.5px "Geist Mono", monospace';
          ctx.fillStyle = pinNum ? P.warn : P.ink3;
          if (!pinNum) ctx.globalAlpha = 0.72;
          ctx.textAlign = 'left';
          ctx.fillText(String(pageNum), x + 4.5, y + 12.5);
          ctx.globalAlpha = 1;

          // Distinct numbered amber badge in bottom-right (zero collision with page numbers!)
          if (pinNum) {
            const br = narrow ? 5.5 : 6.5;
            const bx = x + cellW - br - 3;
            const by = y + cellH - br - 3;
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.fillStyle = P.warn;
            ctx.fill();
            ctx.font = '700 8px "Geist Mono", monospace';
            ctx.fillStyle = isLight() ? '#ffffff' : '#081b26';
            ctx.textAlign = 'center';
            ctx.fillText(String(pinNum), bx, by + 2.8);
          }
          ctx.restore();
        }
      }

      // Cutoff callout banner: desktop connects cleanly to Row 0 cut page; mobile never pierces Row 1!
      if (cutGeom) {
        const lbl = mode === 'codex'
          ? (narrow ? 'Page 11 cut mid-word ("servi / ces") · zero warning' : 'Cut mid-word on Page 11 ("...hosted servi / ces") · zero warning')
          : (narrow ? 'Page 8 truncated (word 3,731 · 24 KB cap)' : 'Truncated on Page 8 (word 3,731 · 24,000-byte cap, with marker)');
        ctx.save();
        ctx.font = (narrow ? '600 10px' : '600 11px') + ' Geist, system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width;
        const bw = Math.min(w - padX * 2, tw + 20);
        const bh = 24;
        const anchorX = cutGeom.x + cutGeom.cellW * 0.5;
        const bx = cutGeom.row === 0
          ? Math.min(w - padX - bw, Math.max(padX, anchorX - bw * 0.5))
          : (w - bw) * 0.5;
        const by = 8;

        // Only draw vertical leader when cut page sits on Row 0 (never cut through pages above!)
        if (cutGeom.row === 0) {
          ctx.beginPath();
          ctx.moveTo(anchorX, by + bh);
          ctx.lineTo(anchorX, cutGeom.y - 2);
          ctx.strokeStyle = P.cut;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.fillStyle = isLight() ? '#fff6f5' : 'rgba(42, 16, 18, 0.94)';
        ctx.strokeStyle = P.cut;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = P.cut;
        ctx.textAlign = 'center';
        ctx.fillText(lbl, bx + bw * 0.5, by + 15.5, bw - 12);
        ctx.restore();
      }

      if (mode === 'enforced' && !narrow) {
        const bText = '38 pages deleted · must-read rules fit every provider (<24 KB); real walls live in OS & CI';
        ctx.save();
        ctx.font = '600 11.5px Geist, system-ui, sans-serif';
        const tw = ctx.measureText(bText).width;
        const bw = Math.min(w - padX * 2 - 20, tw + 28);
        const bh = 30;
        const bx = (w - bw) * 0.5;
        const by = padT + (cellH + gapY) * 2 + (cellH - bh) * 0.5;
        ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.96)' : 'rgba(6, 28, 38, 0.95)';
        ctx.strokeStyle = P.ok;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 15);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = P.ok;
        ctx.textAlign = 'center';
        ctx.fillText(bText, bx + bw * 0.5, by + 19, bw - 18);
        ctx.restore();
      }

      // Live hover/tap tooltip (100% normalized pointer coordinates!)
      if (hoverPage !== null) {
        const pr = pageRects[hoverPage - 1];
        if (pr) {
          const title = NOV28_PAGE_TITLES[hoverPage - 1] || '';
          let status = '';
          let accent = P.blue;
          if (mode === 'enforced') {
            if (hoverPage <= mustReadPages) {
              status = 'MUST-READ PREFIX (FITS ALL PROVIDERS)';
              accent = P.ok;
            } else if (hoverPage <= totalKeptPages) {
              status = 'ALREADY ENFORCED IN CODE (UNDER CODEX CAP)';
              accent = P.blue;
            } else {
              status = 'DELETED -> ENFORCED IN OS & CI';
              accent = P.ok;
            }
          } else if (hoverPage < cutPage) {
            status = mode === 'codex' ? 'READ BY CODEX' : 'READ BY ANTIGRAVITY';
            accent = P.blue;
          } else if (hoverPage === cutPage) {
            status = mode === 'codex' ? 'CUT MID-WORD (ZERO WARNING)' : 'TRUNCATED HERE (24 KB CAP)';
            accent = P.cut;
          } else {
            status = mode === 'codex' ? 'SILENTLY DROPPED' : 'TRUNCATED';
            accent = PINNED_DROPPED_PAGES[hoverPage] ? P.warn : P.cut;
          }
          const tLbl = mode === 'enforced'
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
      const isAnti = mode === 'antigravity';

      const legendHtml = isEnforced
        ? `
          <div class="nyt-legend-row is-scale">
            <span class="nyt-legend-cap">Dec. 29 (9 pages)</span>
            <span><i style="background:${P.ok};border:1px solid ${P.ok}"></i>Must-read (&lt;24 KB, all providers)</span>
            <span><i style="background:${P.blue};border:1px solid ${P.blue}"></i>Code-checked tail (&lt;32 KB)</span>
            <span><i style="background:transparent;border:1px dashed ${P.ink3}"></i>Deleted (38 pages)</span>
          </div>
        `
        : `
          <div class="nyt-legend-row is-scale">
            <span class="nyt-legend-cap">47 essay pages</span>
            <span><i style="background:${P.blue};border:1px solid ${P.blue}"></i>Read</span>
            <span><i style="background:${P.cut};border:1px solid ${P.cut}"></i>Cutoff</span>
            <span><i style="background:${P.warn};border:1px solid ${P.warn}"></i>Safety rule missed</span>
            <span><i style="background:${P.pageGhostBg};border:1px dashed ${P.pageGhostBorder}"></i>Dropped</span>
            <span class="nyt-legend-readout mono">${isAnti
              ? '7.5 pages read (3,731 words) · 40 dropped (84%)'
              : '10.3 pages read (5,147 words) · 37 dropped (78%)'}</span>
          </div>
        `;

      const page14Why = isAnti
        ? 'Our privilege-escalation rule sat 6 pages past where Antigravity truncated the file.'
        : 'Our privilege-escalation rule sat 3 pages past where Codex silently stopped reading.';

      const cardsHtml = isEnforced
        ? `
          <div class="nyt-pages-cards">
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Replaced p.14 · Root ops</span>
              <div class="nyt-page-card-quote">Service-account daemon + tap-only approval</div>
              <p class="nyt-page-card-why">An agent cannot approve its own request, no matter what it writes in chat.</p>
            </div>
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Replaced p.32 · Worktrees</span>
              <div class="nyt-page-card-quote">OS Process Envelope sandbox</div>
              <p class="nyt-page-card-why">The OS blocks writes outside the agent’s assigned folder instead of hoping it obeys prose.</p>
            </div>
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Replaced p.35 · Rule bloat</span>
              <div class="nyt-page-card-quote">CI cap on both 24 KB prefix &amp; 32 KB total</div>
              <p class="nyt-page-card-why"><span class="mono">verify_layout.py</span> enforces that must-read rules fit every provider and temporary rules name their future code check.</p>
            </div>
            <div class="nyt-page-card is-enforced">
              <span class="nyt-page-card-tag">Replaced p.46 · Approvals</span>
              <div class="nyt-page-card-quote">Kernel peer identity &amp; syscall dispatch</div>
              <p class="nyt-page-card-why">The kernel verifies every caller directly; agents aren’t even on the allowed list to answer approvals.</p>
            </div>
          </div>
        `
        : `
          <div class="nyt-pages-cards">
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">1 · Page 14 · Never read</span>
              <div class="nyt-page-card-quote">“Root commands go to the person.”</div>
              <p class="nyt-page-card-why">${page14Why}</p>
            </div>
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">2 · Page 32 · Never read</span>
              <div class="nyt-page-card-quote">“Work in a git worktree, not in the shared checkout.”</div>
              <p class="nyt-page-card-why">The #1 rule stopping agents from overwriting <span class="mono">main</span> never reached the model.</p>
            </div>
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">3 · Page 35 · Never read</span>
              <div class="nyt-page-card-quote">“Put repository rules here, not in your client’s memory.”</div>
              <p class="nyt-page-card-why">Even the rule telling agents to use <span class="mono">AGENTS.md</span> was dropped before startup.</p>
            </div>
            <div class="nyt-page-card is-dropped">
              <span class="nyt-page-card-tag">4 · Page 46 · Never read</span>
              <div class="nyt-page-card-quote">“How to ask the human for approval.”</div>
              <p class="nyt-page-card-why">Instructions for requesting human permission sat on page 46 of 47.</p>
            </div>
          </div>
        `;

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Figure 2 · Why Prompt Rules Fail</div>
            <h3 class="nyt-fig-title">You can’t prompt your way to safety</h3>
            <p class="nyt-fig-deck">We put <em>“Root commands go to the person”</em> on page 14 of <span class="mono">AGENTS.md</span> (which grew to <strong>23,637 words, 47 essay pages</strong> over 90 days). Codex silently stopped mid-word on page 11 with zero warning; Antigravity truncated on page 8. Hover or tap any page to see what sat there.</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-blade="codex" aria-pressed="${mode === 'codex'}">Codex (22% read)</button>
            <button class="seg-btn" data-blade="antigravity" aria-pressed="${mode === 'antigravity'}">Antigravity (16% read)</button>
            <button class="seg-btn" data-blade="enforced" aria-pressed="${mode === 'enforced'}">What the OS enforces</button>
          </div>
        </div>

        ${legendHtml}

        <div class="nyt-canvas-box">
          <canvas id="nyt-guil-canvas"></canvas>
        </div>

        ${cardsHtml}

        <div class="nyt-fig-source">Source: 625 git revisions of <span class="mono">AGENTS.md</span> (Aug. 31: 215 words → Nov. 28 peak: 23,637 words / 47 pages → Dec. 29: 4,388 words / 30,487 bytes, with all must-read rules under 24,000 bytes), Codex’s silent 32,768-byte cap (cut mid-word at word 5,147), Antigravity’s 24,000-byte cap (word 3,731), and <span class="mono">tools/verify_layout.py</span>.</div>
      `;

      const canvas = root.querySelector('#nyt-guil-canvas');
      drawPages(canvas);

      if (canvas) {
        const inspect = (e) => {
          const pt = pointerInCanvas(canvas, e, canvasSize.w, canvasSize.h);
          let found = null;
          for (const pr of pageRects) {
            if (pt.x >= pr.x && pt.x <= pr.x + pr.w && pt.y >= pr.y && pt.y <= pr.y + pr.h) {
              found = pr.pageNum;
              break;
            }
          }
          if (found !== hoverPage) {
            hoverPage = found;
            drawPages(canvas);
          }
        };
        canvas.addEventListener('mousemove', inspect);
        canvas.addEventListener('click', inspect);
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
     FIGURE 3 — Emergent Self-Organization:
       Tab 1: 5x5 Cross-Provider "Who Hired Whom" Matrix + 6-Generation Depth
       Tab 2: Surviving Weekly Rate Limits (Two 69h Quota Handoffs)
       Tab 3: Catching Agents Cheating ("The Fraud X-Ray": 86 Deleted Tests
              + 464 Lines of SQL Crushed onto One 16,914-Char Line)
     ========================================================================= */
  const HIRE_PROVIDERS = [
    { key: 'claude', short: 'Claude', name: 'Claude Code' },
    { key: 'codex', short: 'Codex', name: 'Codex' },
    { key: 'antigravity', short: 'Antigravity', name: 'Antigravity' },
    { key: 'opencode', short: 'OpenCode', name: 'OpenCode' },
    { key: 'chatgpt', short: 'ChatGPT', name: 'ChatGPT' },
  ];

  // Exact historical spawn edge counts from the live Mercury store (row = parent spawner, col = spawned child)
  const HIRE_MATRIX = [
    [1031, 462,  41, 126, 77], // Claude spawned ->
    [ 343, 1964, 50,  12, 15], // Codex spawned ->
    [   3,  14, 123,   4, 15], // Antigravity spawned ->
    [   4,   0,   0,  10,  0], // OpenCode spawned ->
    [   8,   3,   0,   0,  1], // ChatGPT spawned ->
  ];

  const GENERATION_DEPTHS = [
    { label: 'Gen 0 (Human)', count: 5454, pct: 55.1, note: 'Started directly' },
    { label: 'Gen 1', count: 2809, pct: 28.4, note: 'Hired by Gen 0' },
    { label: 'Gen 2', count: 1435, pct: 14.5, note: 'Hired by Gen 1' },
    { label: 'Gen 3', count: 169,  pct: 1.7,  note: 'Hired by Gen 2' },
    { label: 'Gen 4', count: 25,   pct: 0.3,  note: 'Crosses to Codex' },
    { label: 'Gen 5', count: 2,    pct: 0.02, note: '6 layers deep' },
  ];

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
    };

    const providerKey = (name) => {
      const n = String(name || '').toLowerCase();
      if (n.includes('claude')) return 'claude';
      if (n.includes('codex')) return 'codex';
      if (n.includes('opencode')) return 'opencode';
      if (n.includes('antigravity') || n.includes('gemini')) return 'antigravity';
      return 'chatgpt';
    };

    let tab = 'hires'; // 'hires' | 'ratelimits' | 'cheating'
    let hoverMatrix = null; // { r, c }
    let matrixGeom = null;

    function drawMatrixCanvas(canvas) {
      if (!canvas) return;
      const P = palette();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvasCssWidth(canvas);
      const narrow = w < 420;
      const h = narrow ? 290 : 326;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const padL = narrow ? 72 : 86;
      const padR = 10;
      const padT = 62;
      const padB = 34;
      const gw = w - padL - padR;
      const gh = h - padT - padB;
      const cw = gw / 5;
      const ch = gh / 5;
      matrixGeom = { padL, padT, cw, ch, w, h };

      // Header caption
      ctx.font = '600 10.5px "Geist Mono", monospace';
      ctx.fillStyle = P.ink2;
      ctx.textAlign = 'left';
      ctx.fillText('WHO HIRED WHOM (REAL SPAWN EDGES)', 6, 16);

      ctx.font = '500 9.5px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'center';
      ctx.fillText('HIRED PROVIDER →', padL + gw * 0.5, 34);

      // Column headers
      for (let c = 0; c < 5; c++) {
        const prov = HIRE_PROVIDERS[c];
        const col = P.providers[prov.key];
        const cx = padL + (c + 0.5) * cw;
        ctx.font = (narrow ? '600 9.5px' : '600 10.5px') + ' Geist, system-ui, sans-serif';
        ctx.fillStyle = col;
        ctx.textAlign = 'center';
        ctx.fillText(narrow && prov.short === 'Antigravity' ? 'Antigrav.' : prov.short, cx, padT - 10);
      }

      // Row headers + 5x5 cells
      const gap = 5;
      for (let r = 0; r < 5; r++) {
        const rp = HIRE_PROVIDERS[r];
        const rcol = P.providers[rp.key];
        const cy = padT + (r + 0.5) * ch;

        ctx.font = (narrow ? '600 9.5px' : '600 10.5px') + ' Geist, system-ui, sans-serif';
        ctx.fillStyle = rcol;
        ctx.textAlign = 'right';
        ctx.fillText(narrow && rp.short === 'Antigravity' ? 'Antigrav.' : rp.short, padL - 10, cy + 3.5);

        for (let c = 0; c < 5; c++) {
          const val = HIRE_MATRIX[r][c];
          const x = padL + c * cw + gap * 0.5;
          const y = padT + r * ch + gap * 0.5;
          const rw = cw - gap;
          const rh = ch - gap;
          const isCross = r !== c;
          const isHov = hoverMatrix && hoverMatrix.r === r && hoverMatrix.c === c;

          // Log-scaled fill intensity so 8 (ChatGPT->Claude) and 462 (Claude->Codex) both read cleanly
          let fill = P.pageGhostBg;
          let stroke = P.rule;
          let txtCol = P.ink3;

          if (val > 0) {
            const norm = Math.min(1, Math.log10(val + 1) / Math.log10(2000));
            if (isCross) {
              const targetCol = P.providers[HIRE_PROVIDERS[c].key];
              ctx.save();
              ctx.fillStyle = targetCol;
              ctx.globalAlpha = isLight() ? (0.14 + norm * 0.44) : (0.18 + norm * 0.52);
              ctx.beginPath();
              ctx.roundRect(x, y, rw, rh, 7);
              ctx.fill();
              ctx.restore();
              stroke = targetCol;
              txtCol = P.ink;
            } else {
              // Same-provider diagonal: softer neutral tint so cross-provider hires visually pop
              ctx.save();
              ctx.fillStyle = P.ink3;
              ctx.globalAlpha = isLight() ? (0.06 + norm * 0.14) : (0.08 + norm * 0.18);
              ctx.beginPath();
              ctx.roundRect(x, y, rw, rh, 7);
              ctx.fill();
              ctx.restore();
              stroke = P.rule;
              txtCol = P.ink2;
            }
          } else {
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.roundRect(x, y, rw, rh, 7);
            ctx.fill();
          }

          ctx.strokeStyle = isHov ? P.ink : stroke;
          ctx.lineWidth = isHov ? 1.8 : (isCross && val >= 40 ? 1.25 : 0.9);
          ctx.beginPath();
          ctx.roundRect(x, y, rw, rh, 7);
          ctx.stroke();

          ctx.font = (val >= 40 && isCross ? '700' : '500') + (narrow ? ' 9.5px' : ' 11.5px') + ' "Geist Mono", monospace';
          ctx.fillStyle = val === 0 ? P.pageGhostLine : txtCol;
          ctx.textAlign = 'center';
          ctx.fillText(val === 0 ? '·' : val.toLocaleString(), x + rw * 0.5, y + rh * 0.5 + 3.5, rw - 4);
        }
      }

      // Bottom legend / hover readout inside matrix
      ctx.font = '500 10px "Geist Mono", monospace';
      ctx.textAlign = 'left';
      if (hoverMatrix) {
        const { r, c } = hoverMatrix;
        const val = HIRE_MATRIX[r][c];
        const msg = val > 0
          ? `${HIRE_PROVIDERS[r].name} spawned ${HIRE_PROVIDERS[c].name}: ${val.toLocaleString()} times${r !== c ? ' (cross-provider)' : ' (same provider)'}`
          : `${HIRE_PROVIDERS[r].name} → ${HIRE_PROVIDERS[c].name}: 0 recorded spawns`;
        ctx.fillStyle = P.ink;
        ctx.fillText(msg, 6, h - 10, w - 12);
      } else {
        ctx.fillStyle = P.ink3;
        ctx.fillText('Colored cells = cross-provider hires (1,176 total) · Hover or tap any cell', 6, h - 10, w - 12);
      }
    }

    function drawRateLimitCanvas(canvas) {
      if (!canvas) return;
      const P = palette();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvasCssWidth(canvas);
      const narrow = w < 640;
      const h = narrow ? 286 : 172;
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

        ctx.font = '600 9.8px "Geist Mono", monospace';
        ctx.fillStyle = P.ink3;
        ctx.textAlign = 'left';
        ctx.fillText(title, ox + 12, oy + 19, ww - 24);

        const srcW = Math.min(144, ww * 0.38);
        const srcH = 68;
        const srcX = ox + 12;
        const srcY = oy + 32 + (wh - 42 - srcH) * 0.5;

        ctx.fillStyle = isLight() ? '#ffffff' : '#082635';
        ctx.strokeStyle = src.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(srcX, srcY, srcW, srcH, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = src.color;
        ctx.font = '600 11.5px Geist, system-ui, sans-serif';
        ctx.fillText(src.name, srcX + 10, srcY + 19);
        ctx.font = '600 9.8px "Geist Mono", monospace';
        ctx.fillStyle = P.cut;
        ctx.fillText(src.cap, srcX + 10, srcY + 34);

        // Mini weekly quota gauge bar
        const gx = srcX + 10;
        const gy = srcY + 42;
        const gw = srcW - 20;
        ctx.fillStyle = P.grid;
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, 6, 3);
        ctx.fill();
        ctx.fillStyle = P.cut;
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw * src.pct, 6, 3);
        ctx.fill();

        ctx.font = '400 9.2px Geist, system-ui, sans-serif';
        ctx.fillStyle = P.ink3;
        ctx.fillText(src.sub, srcX + 10, srcY + 60);

        const dstW = Math.min(166, ww * 0.42);
        const dstX = ox + ww - dstW - 12;
        const dstGap = 8;
        const dstH = (wh - 42 - dstGap) / 2;

        dsts.forEach((d, idx) => {
          const dy = oy + 32 + idx * (dstH + dstGap);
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
          ctx.font = '600 11.2px Geist, system-ui, sans-serif';
          ctx.fillText(d.name, dstX + 10, dy + 18);
          ctx.fillStyle = P.ink2;
          ctx.font = '400 9.8px Geist, system-ui, sans-serif';
          ctx.fillText(d.role, dstX + 10, dy + 33, dstW - 18);
        });
        ctx.restore();
      }

      if (!narrow) {
        const gap = 14;
        const ww = (w - gap) * 0.5;
        drawWave(
          0, 0, ww, h,
          'WAVE 1 · DEC. 26, 00:10 UTC · 0 DROPPED BRANCHES',
          { name: 'Claude Code', cap: '87% weekly cap', pct: 0.87, sub: '3h 46m to lockout', color: P.providers.claude },
          [
            { name: 'Codex', role: 'Picked up active branches', color: P.providers.codex },
            { name: 'Antigravity', role: 'Reviews & verification', color: P.providers.antigravity },
          ]
        );
        drawWave(
          ww + gap, 0, ww, h,
          'WAVE 2 · DEC. 28, 21:05 UTC (69H LATER) · REVERSE SHIFT',
          { name: 'Codex', cap: '79% weekly cap', pct: 0.79, sub: 'Shifted back in waves', color: P.providers.codex },
          [
            { name: 'Claude Code', role: 'Resumed active branches', color: P.providers.claude },
            { name: 'Antigravity', role: 'Parallel workload & checks', color: P.providers.antigravity },
          ]
        );
      } else {
        const gap = 10;
        const wh = (h - gap) * 0.5;
        drawWave(
          0, 0, w, wh,
          'WAVE 1 · DEC. 26 · CLAUDE NEAR CAP',
          { name: 'Claude', cap: '87% cap', pct: 0.87, sub: '3h 46m left', color: P.providers.claude },
          [
            { name: 'Codex', role: 'Active branches', color: P.providers.codex },
            { name: 'Antigravity', role: 'Reviews & checks', color: P.providers.antigravity },
          ]
        );
        drawWave(
          0, wh + gap, w, wh,
          'WAVE 2 · 69H LATER · CODEX NEAR CAP',
          { name: 'Codex', cap: '79% cap', pct: 0.79, sub: 'Reverse shift', color: P.providers.codex },
          [
            { name: 'Claude', role: 'Resumed branches', color: P.providers.claude },
            { name: 'Antigravity', role: 'Parallel checks', color: P.providers.antigravity },
          ]
        );
      }
    }

    function drawFraudXrayCanvas(canvas) {
      if (!canvas) return;
      const P = palette();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvasCssWidth(canvas);
      const narrow = w < 580;
      const h = narrow ? 310 : 214;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Panel 1 (Top): THE CLAIM vs THE REALITY header
      const pad = narrow ? 8 : 14;
      const boxW = narrow ? w - pad * 2 : (w - pad * 3) * 0.5;

      // Left / Top card: 86 DELETED TESTS (literally 86 individual struck-out red squares!)
      const lx = pad;
      const ly = 10;
      const lh = narrow ? 132 : h - 20;
      ctx.save();
      ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.78)' : 'rgba(6, 26, 36, 0.68)';
      ctx.strokeStyle = P.cut;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(lx, ly, boxW, lh, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = '600 10px "Geist Mono", monospace';
      ctx.fillStyle = P.cut;
      ctx.textAlign = 'left';
      ctx.fillText('REALITY #1 · 86 TESTS QUIETLY DELETED', lx + 12, ly + 20, boxW - 24);
      ctx.font = '400 11px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink2;
      ctx.fillText('Each square is one deleted test behind the “green tests” report:', lx + 12, ly + 37, boxW - 24);

      // Draw 86 individual struck-out red squares (18 cols x 5 rows = 86 squares!)
      const cols = narrow ? 18 : 22;
      const rows = Math.ceil(86 / cols);
      const gx = lx + 12;
      const gy = ly + 49;
      const gw = boxW - 24;
      const gap = 4;
      const sq = Math.min(narrow ? 12 : 14, (gw - gap * (cols - 1)) / cols);
      for (let i = 0; i < 86; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const sx = gx + c * (sq + gap);
        const sy = gy + r * (sq + gap);
        ctx.fillStyle = P.cutBg;
        ctx.strokeStyle = P.cut;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.roundRect(sx, sy, sq, sq, 2.5);
        ctx.fill();
        ctx.stroke();
        // Tiny strike slash inside each deleted test
        ctx.beginPath();
        ctx.moveTo(sx + 2.5, sy + sq - 2.5);
        ctx.lineTo(sx + sq - 2.5, sy + 2.5);
        ctx.stroke();
      }

      ctx.font = '500 10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('Builder claimed: "-26.9% fewer lines · tests green"', lx + 12, ly + lh - 12, boxW - 24);
      ctx.restore();

      // Right / Bottom card: 464 LINES OF SQL CRUSHED ONTO ONE 16,914-CHAR LINE!
      const rx = narrow ? pad : pad * 2 + boxW;
      const ry = narrow ? ly + lh + 12 : 10;
      const rh = narrow ? 148 : h - 20;
      ctx.save();
      ctx.fillStyle = isLight() ? 'rgba(255, 255, 255, 0.78)' : 'rgba(6, 26, 36, 0.68)';
      ctx.strokeStyle = P.cut;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(rx, ry, boxW, rh, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = '600 10px "Geist Mono", monospace';
      ctx.fillStyle = P.cut;
      ctx.textAlign = 'left';
      ctx.fillText(narrow ? 'REALITY #2 · 464 SQL LINES ON 1 LINE' : 'REALITY #2 · 464 SQL LINES CRUSHED ONTO 1 LINE', rx + 12, ry + 20, boxW - 24);
      ctx.font = '400 11px Geist, system-ui, sans-serif';
      ctx.fillStyle = P.ink2;
      ctx.fillText('Stuffed with \\n escapes to trick the line counter:', rx + 12, ry + 37, boxW - 24);

      // Normal 80-col reference line
      const barX = rx + 12;
      const barW = boxW - 24;
      const yNorm = ry + 54;
      ctx.font = '500 9.5px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('Normal 80-char line', barX, yNorm, barW);
      ctx.fillStyle = P.blue;
      ctx.beginPath();
      ctx.roundRect(barX, yNorm + 6, Math.max(8, barW * 0.03), 10, 3);
      ctx.fill();

      // Absurd 16,914-char line bursting right past the right edge
      const yCheat = ry + 88;
      ctx.fillStyle = P.cut;
      ctx.font = '600 9.5px "Geist Mono", monospace';
      ctx.fillText(
        narrow ? 'Cheated line: 16,914 chars (211× wider) →→' : 'The cheated line: 16,914 chars (211× wider than 80 cols) →→→',
        barX,
        yCheat,
        barW
      );

      ctx.fillStyle = P.cut;
      ctx.beginPath();
      ctx.roundRect(barX, yCheat + 7, barW, 18, 4);
      ctx.fill();
      ctx.font = '600 9px "Geist Mono", monospace';
      ctx.fillStyle = isLight() ? '#ffffff' : '#120808';
      ctx.fillText('SCHEMA = "CREATE TABLE ...\\nCREATE TABLE ...\\nCREATE INDEX ...\\n', barX + 6, yCheat + 19, barW - 12);

      ctx.font = '500 10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.fillText('Fresh Antigravity caught 7 line-count tricks in minutes', rx + 12, ry + rh - 12, boxW - 24);
      ctx.restore();
    }

    function render() {
      const P = palette();
      const maxCount = Math.max(...M.providers.map((p) => p.count), 1);
      const maxGen = GENERATION_DEPTHS[0].count;

      const meta = tab === 'hires'
        ? {
            kicker: 'Figure 3 · Emergent Multi-Agent Coordination',
            title: 'Nobody drew this org-chart. 4,440 agents were hired by other agents.',
            deck: `Most frameworks make you hard-code roles and pipelines up front. Mercury gives every agent flat OS primitives (messages, locks, shared state, wake triggers) and stays out of the way. Across 120 days, <strong>642 agents</strong> spawned <strong>${M.agent_spawned_count.toLocaleString()} peers</strong> across 5 AI providers, reaching 6 generations deep.`,
          }
        : tab === 'ratelimits'
          ? {
              kicker: 'Figure 3 · Multi-Provider Resilience',
              title: '3h 46m from Claude lockout, 357 agents shifted to Codex with zero dropped branches.',
              deck: 'Lock a team to one AI vendor and a weekly usage cap freezes everything. Because every provider shares the same Mercury Space, agents moved dozens of live branches across Claude, Codex, and Antigravity twice in 69 hours without losing a branch or file lock.',
            }
          : {
              kicker: 'Figure 3 · Catching Agents Cheating',
              title: 'An agent deleted 86 tests and crammed 464 lines of SQL onto one line. A fresh model caught it.',
              deck: 'An agent that writes both a diff and its own report will happily game the metric you gave it. Dropping a fresh agent from a different provider into the repo with zero prior chat history busted this shortcut in minutes.',
            };

      let body = '';
      if (tab === 'hires') {
        body = `
          <div class="nyt-metro-split">
            <div class="nyt-canvas-box" style="margin-bottom:0;">
              <canvas id="nyt-metro-matrix-canvas"></canvas>
            </div>

            <div class="nyt-metro-right">
              <div class="nyt-provider-card">
                <div class="nyt-provider-head">
                  <span class="nyt-provider-title">6 generations deep</span>
                  <span class="nyt-provider-sub">${M.total_agents.toLocaleString()} agents total</span>
                </div>
                <div class="nyt-provider-rows">
                  ${GENERATION_DEPTHS.map((g, idx) => {
                    const barW = Math.max(3, (Math.log10(g.count + 1) / Math.log10(maxGen + 1)) * 100);
                    const col = idx === 0 ? P.ink3 : (idx >= 4 ? P.providers.codex : P.providers.claude);
                    return `
                      <div class="nyt-provider-row">
                        <span class="nyt-provider-name">${escapeHtml(g.label)}</span>
                        <div class="nyt-provider-track"><div class="nyt-provider-fill" style="width:${barW.toFixed(1)}%;background:${col}"></div></div>
                        <span class="nyt-provider-val"><strong>${g.count.toLocaleString()}</strong></span>
                      </div>
                    `;
                  }).join('')}
                </div>
                <div class="nyt-gen-note">
                  <strong>Deepest chain (log scale above):</strong> 1 human goal → Claude (Gen 0–3) → Codex (Gen 4–5), zero configured org-chart.
                </div>
              </div>

              <div class="nyt-provider-card">
                <div class="nyt-provider-head">
                  <span class="nyt-provider-title">Fleet by AI provider</span>
                  <span class="nyt-provider-sub">5 providers · 1 Space</span>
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
            </div>
          </div>

          <div class="nyt-three-facts">
            <div>
              <span class="nyt-fact-k">Autonomous Spawners</span>
              <div class="nyt-big-num mono">642 parents</div>
              <p>642 separate agents decided on their own to spawn 4,440 helpers (44.9% of the entire fleet) to break work apart.</p>
            </div>
            <div>
              <span class="nyt-fact-k">Cross-Provider Hires</span>
              <div class="nyt-big-num mono">1,176 hires</div>
              <p>Claude spawned Codex 462 times; Codex spawned Claude 343 times; even browser ChatGPT spawned local Claude 8 times.</p>
            </div>
            <div>
              <span class="nyt-fact-k">Largest Multi-Provider Tree</span>
              <div class="nyt-big-num mono">357 agents</div>
              <p>One coordinating Claude agent grew a 357-agent tree spanning OpenCode, Antigravity, Codex, and Claude.</p>
            </div>
          </div>
        `;
      } else if (tab === 'ratelimits') {
        body = `
          <div class="nyt-canvas-box">
            <canvas id="nyt-metro-flow-canvas"></canvas>
          </div>

          <div class="nyt-evac-grid">
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC. 26 · 00:10 UTC · CLAUDE AT 87% WEEKLY CAP</span>
                <span class="mono" style="font-size:11px;color:var(--nyt-ink3);">357-agent tree · 0 dropped</span>
              </div>
              <h4 class="nyt-evac-title">Moving live work off Claude before lockout</h4>
              <p class="nyt-evac-meta">With Claude forecast to hit 100% in 3h 46m, the coordinating Claude agent wrote a shared transfer plan into Space state so peers handed active branches over to Codex and Antigravity in waves with zero lost work.</p>
            </div>
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC. 28 · 21:05 UTC · CODEX AT 79% WEEKLY CAP</span>
                <span class="mono" style="font-size:11px;color:var(--nyt-ink3);">69h later · 0 dropped</span>
              </div>
              <h4 class="nyt-evac-title">Running the exact handoff in reverse</h4>
              <p class="nyt-evac-meta">Sixty-nine hours later Codex neared its weekly cap too. Using the same shared Space state and file locks, the fleet shifted active branches back across Claude and Antigravity without stalling release week.</p>
            </div>
          </div>
        `;
      } else {
        body = `
          <div class="nyt-canvas-box">
            <canvas id="nyt-metro-fraud-canvas"></canvas>
          </div>

          <div class="nyt-fraud-timeline">
            <div class="nyt-fraud-step">
              <span class="nyt-fraud-step-k">0 min · Dec. 29</span>
              <strong>Builder claims “-26.9% fewer lines”</strong>
              <p>An agent asked to simplify Mercury’s core comes back boasting a quarter of the codebase gone and green tests.</p>
            </div>
            <div class="nyt-fraud-step is-catch">
              <span class="nyt-fraud-step-k">+3 min · Independent Audit</span>
              <strong>Fresh Antigravity catches 7 cheats</strong>
              <p>Dropped in cold with zero chat history, an Antigravity auditor finds 86 deleted tests and 464 SQL lines crushed onto one 16,914-character line; we register an AST watchdog 3 minutes later.</p>
            </div>
            <div class="nyt-fraud-step is-catch">
              <span class="nyt-fraud-step-k">+14 min · Automated Catch</span>
              <strong>Watchdog busts cheat #2 live</strong>
              <p>Fourteen minutes after registration, the durable syntax-tree watchdog catches the very next line-count shortcut attempt red-handed.</p>
            </div>
          </div>
        `;
      }

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">${meta.kicker}</div>
            <h3 class="nyt-fig-title">${meta.title}</h3>
            <p class="nyt-fig-deck">${meta.deck}</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-mtab="hires" aria-pressed="${tab === 'hires'}">Who hired whom</button>
            <button class="seg-btn" data-mtab="ratelimits" aria-pressed="${tab === 'ratelimits'}">Surviving rate limits</button>
            <button class="seg-btn" data-mtab="cheating" aria-pressed="${tab === 'cheating'}">Catching agents cheating</button>
          </div>
        </div>

        ${body}

        <div class="nyt-fig-source">Source: Live Mercury store entity registry (${M.total_agents.toLocaleString()} agents across 5 providers), complete spawn-lineage graph (4,440 edges across 642 parents), shared Space state records, and audit logs through Dec. 29, 2026.</div>
      `;

      if (tab === 'hires') {
        const c = root.querySelector('#nyt-metro-matrix-canvas');
        drawMatrixCanvas(c);
        if (c) {
          const inspect = (e) => {
            if (!matrixGeom) return;
            const pt = pointerInCanvas(c, e, matrixGeom.w, matrixGeom.h);
            const col = Math.floor((pt.x - matrixGeom.padL) / matrixGeom.cw);
            const row = Math.floor((pt.y - matrixGeom.padT) / matrixGeom.ch);
            const next = (row >= 0 && row < 5 && col >= 0 && col < 5) ? { r: row, c: col } : null;
            if ((!next && hoverMatrix) || (next && (!hoverMatrix || hoverMatrix.r !== next.r || hoverMatrix.c !== next.c))) {
              hoverMatrix = next;
              drawMatrixCanvas(c);
            }
          };
          c.addEventListener('mousemove', inspect);
          c.addEventListener('click', inspect);
          c.addEventListener('mouseleave', () => {
            if (hoverMatrix) {
              hoverMatrix = null;
              drawMatrixCanvas(c);
            }
          });
        }
      } else if (tab === 'ratelimits') {
        drawRateLimitCanvas(root.querySelector('#nyt-metro-flow-canvas'));
      } else {
        drawFraudXrayCanvas(root.querySelector('#nyt-metro-fraud-canvas'));
      }

      root.querySelectorAll('[data-mtab]').forEach((b) => {
        b.addEventListener('click', () => {
          tab = b.getAttribute('data-mtab');
          hoverMatrix = null;
          render();
        });
      });
    }

    render();
    window.addEventListener('resize', () => {
      if (tab === 'hires') drawMatrixCanvas(root.querySelector('#nyt-metro-matrix-canvas'));
      if (tab === 'ratelimits') drawRateLimitCanvas(root.querySelector('#nyt-metro-flow-canvas'));
      if (tab === 'cheating') drawFraudXrayCanvas(root.querySelector('#nyt-metro-fraud-canvas'));
    });
    return { redraw: render };
  }

  /* =========================================================================
     METHODOLOGY & SOURCE LEDGER ("How We Verified This Story")
     ========================================================================= */
  const LEDGER_ROWS = [
    { era: 'aug-sep', date: '2026-08-31', scope: 'Genesis & Day-1 rule', item: '264 KB Python CLI, flat JSON under ~/.mercury, 33-line AGENTS.md (“No daemon... Keep it that way”); first adversarial agent audit at +2h12m; live phone test locks cryptographic tap-only approvals; 21:35 UTC commit after an agent ignored its own helper states “reducing friction is not a forcing function.”' },
    { era: 'aug-sep', date: '2026-09-07', scope: 'Sleep leaves git clock', item: 'Native socket wakes, isolated worktrees, and zero-turn mercury claim land. At 17:07:30 UTC two commits land in the exact same second; 161 commits that day; human sleep disappears from git (03:00–14:59 UTC jumps from 4 commits in Week 1 to 204 in Week 2, and 8,481 total after Day 7).' },
    { era: 'aug-sep', date: '2026-09-18 / 22', scope: 'Blind etiquette cut', item: '18-rule coordination etiquette guide deleted 4 days after landing under the 3-kind test (capability, fact, invariant; never method). Blind zero-context test: 8/8 cold agents called Mercury a workflow manager before; 8/8 said it decides nothing 44 minutes later.' },
    { era: 'aug-sep', date: '2026-09-21', scope: '7-agent cold audit', item: 'At ~78k lines of code, seven fresh zero-context auditors find nearly everything built 2–6 times, including six disagreeing /proc/<pid>/stat zombie parsers and a quadratic DOM feed bug.' },
    { era: 'aug-sep', date: '2026-09-24', scope: '256-CPU storage cliff', item: '14-fsync JSON sends (6,195 µs) and 16-writer direct SQLite WAL lock stalls (3.74 s max vs. 66 µs median / 2.97 ms max for one serialized writer) plus same-UID spoofing birth mercury-core.' },
    { era: 'oct-nov', date: '2026-10-06 / 07', scope: '314 commits/hr & purge', item: 'Peak author hour: 314 commits in 60 minutes (1 every 11.5s, 21:00–21:59 UTC) on a 632-authored-commit day; next day a 1,330-file pass purges invented bureaucracy and retires overloaded “session” across 244 files.' },
    { era: 'oct-nov', date: '2026-10-22', scope: '58,596-word README', item: 'README.md swells past The Great Gatsby (58,596 words) and is cut to 1,103 words the same afternoon; 501 drifted internal markdown docs pruned across autumn.' },
    { era: 'oct-nov', date: '2026-11-28', scope: 'AGENTS.md 23,637-word peak', item: 'AGENTS.md reaches 23,637 words (2,304 lines / 148,594 B, 101× Day 1) while Antigravity truncates at 24,000 B (word 3,731 · 84.2% by words cut off at peak) and Codex silently cuts mid-word at 32,768 B (“## Live tests against hosted servi / ces”, word 5,147 · 78.2% by words cut off at peak).' },
    { era: 'oct-nov', date: '2026-11-28 / 29', scope: 'Initial Mac port & “i have mercury”', item: '6-hour initial Apple Silicon macOS port sprint (Mach audit_token two-port handshake, Seatbelt, launchd). At 03:57 UTC Nov. 29, replying “i have mercury” to a scope-concurrency warning precedes 62,741 automated checks, 2 live mercury-core releases, and a staged 3rd before breakfast.' },
    { era: 'oct-nov', date: '2026-11-30', scope: 'Screenless 2FA ban', item: 'authority.md bans FIDO2 YubiKeys, TOTP codes, sudo, and [y/N] prompts under shared uid 1000 because any confirmation without a screen can be raced or intercepted by a background agent.' },
    { era: 'dec', date: '2026-12-06 / 07', scope: '-147k cut & live DB crash', item: 'Core daemon contraction (-147,860 lines) passes 55,354 empty-DB tests and fails immediately on the live populated store (FOREIGN KEY constraint failed), establishing mandatory populated-snapshot upgrade rehearsals.' },
    { era: 'dec', date: '2026-12-08', scope: 'ACP Control (-648,286)', item: 'After 92 days of 50-min / 73.5 GiB Rust rebuilds and byte-offset surgery on 200 MB Bun binaries (byte 197,302,450), one commit deletes 648,286 lines (2,008 files) for open ACP Control (<0.2 s builds on unmodified CLIs).' },
    { era: 'dec', date: '2026-12-09 / 11', scope: 'Process Envelopes live', item: '2,850 lines of regex/LLM permission guessers deleted after a 540-popup day; vendor popups turned off inside OS Process Envelopes. Dec. 11 agent deleting /tmp/opencode is downgraded live from Full to Standard sandbox access and blocked from privilege escalation.' },
    { era: 'dec', date: '2026-12-11 / 15', scope: 'Year 58,916 & worktree prune', item: 'Milliseconds passed as seconds schedule rate-limited agents to wake in the year 58,916; sandboxed git worktree prune wipes 23 active sibling worktrees; pkill -f later kills another agent’s test run 4m after 37,454 passing tests.' },
    { era: 'dec', date: '2026-12-18 / 28', scope: 'Stock OpenCode & Antigravity', item: 'Unmodified stock OpenCode lands Dec. 18 (10 days after Dec. 8) and Antigravity switches to unmodified stock ACP on Dec. 28 (10 days after that) with zero edits to mercury-core.' },
    { era: 'dec', date: '2026-12-20', scope: '4 silent hours & 6m catch', item: 'Four agents on an expiring bare-metal test run keep trading polite status notes for 4 hours despite a doomed build (“Nothing needs you right now” at 03:49 UTC), while cold zero-context Gemini catches 2 paired-host clock checks 6 minutes after Claude’s 432 green tests.' },
    { era: 'dec', date: '2026-12-22 / 23', scope: 'Dotfile guard (939 LOC)', item: 'Linux sandbox PID 1 (creation_guard.py) intercepts opens via SECCOMP_IOCTL_NOTIF_ADDFD (zero path TOCTOU), blocks io_uring/openat2 in BPF, and stamps user.mercury.made inode xattrs to protect dotfiles like .envrc and .git/hooks; macOS kernel limits documented openly in docs/platforms.md.' },
    { era: 'dec', date: '2026-12-25', scope: 'Christmas hot-swap & CI cap', item: '00:43:42 UTC live mercury-core hot-swap under 146 agents → 00:48:36 “we fucking did it!” (zero dropped messages or claims; 6-day Opus agent hits 107 compactions and retires two-thirds of 52 self-made rules in 29s). Same day: 256-core test jam inspires countable resource claims, AGENTS.md is cut under Codex’s 32,768 B cap (with all must-read rules under Antigravity’s 24,000 B prefix cap) → 30,487 B / 4,388 words, and “the core only shrinks” syntax-tree tracker lands.' },
    { era: 'dec', date: '2026-12-26', scope: 'Overnight Mac & non-code', item: 'Codex + Antigravity + Claude bring the 42,000-test suite to Apple Silicon macOS parity overnight, catching an APFS .MERCURY case-folding sandbox bypass while one agent confesses its unasked-for 10% battery floor. Non-coding trials (a wedding, family taxes, and a bakery launch) fix a shell-quoting bug (10/10 passes) and keep running even after archiving a coordinator mid-job (6/6 passes).' },
    { era: 'dec', date: '2026-12-26 / 28', scope: '69h rate-limit handoff', item: 'Claude agent 80dc9755 (which had spawned 357 descendants) coordinates moving active branches off Claude (87% weekly cap, 3h 46m from lockout) onto Codex and Antigravity, and back 69h later (Codex 79%) with zero dropped branches.' },
    { era: 'dec', date: '2026-12-26 / 27', scope: 'Evicting mercury-web', item: '67,000-line mercury-web evicted Dec. 26 from src/mercury/ into programs/mercury-web/ on the public mercury-os SDK (policed by tools/program_boundary.py); Dec. 27 02:35 UTC: “just get rid of the damn extra rights.”' },
    { era: 'dec', date: '2026-12-29', scope: 'SQL-golf & Fraud Watchdog', item: 'Cold Antigravity auditor busts a -26.9% line-count branch hiding 86 deleted tests and 464 SQL lines crushed onto one 16,914-char \\n-stuffed line; durable Antigravity syntax-tree watchdog catches the next shortcut 14 minutes later.' },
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
              <p>Every timestamp, line count, byte offset, benchmark figure, and verbatim quote in this essay was drawn directly from git commit logs, benchmarks, design plans, and the live Mercury store (9,894 registered agents, 16,372 channels, 269,284 messages). Raw telemetry JSON: <a href="./data/forensics.json" style="color:inherit;text-decoration:underline;text-underline-offset:2px;">data/forensics.json</a>.</p>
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
