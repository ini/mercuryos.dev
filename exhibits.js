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
        heatZero: 'rgba(7, 30, 43, 0.045)',
        heatRGB: [0, 119, 178],
        heatHot: '#062c44',
        sleepBand: 'rgba(7, 30, 43, 0.09)',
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
      heatZero: 'rgba(213, 242, 255, 0.035)',
      heatRGB: [25, 195, 240],
      heatHot: '#ffffff',
      sleepBand: 'rgba(213, 242, 255, 0.07)',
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

      // Subtle highlight behind Week 1 NY sleep window (days 0..6, hours 03..14 UTC)
      ctx.fillStyle = P.sleepBand;
      ctx.fillRect(padL, padT + 3 * ch, 7 * cw, 12 * ch);

      // Draw 120 x 24 heatmap cells (log-scaled for instant legibility across 1..314/hr)
      const [r, g, b] = P.heatRGB;
      const maxLog = Math.log1p(60);
      for (let d = 0; d < days; d++) {
        const row = grid[d];
        const x = padL + d * cw;
        for (let hr = 0; hr < 24; hr++) {
          const v = row[hr] || 0;
          const y = padT + hr * ch;
          if (v === 0) {
            ctx.fillStyle = P.heatZero;
          } else if (v >= 80) {
            ctx.fillStyle = P.heatHot;
          } else {
            const norm = Math.min(1, Math.log1p(v) / maxLog);
            const alpha = 0.18 + norm * 0.80;
            ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          }
          ctx.fillRect(x + 0.35, y + 0.35, Math.max(1.2, cw - 0.7), Math.max(1.2, ch - 0.7));
        }
      }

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
      if (!narrow) {
        const lbl = 'Oct 6 · 314 commits in 1 hr (1 every 11.5s)';
        ctx.font = '500 10.5px Geist, system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width;
        const bx = xOct6 + 10;
        const by = yHr21 - 9;
        const bw = tw + 14;
        const bh = 18;
        ctx.fillStyle = isLight() ? 'rgba(248, 252, 255, 0.94)' : 'rgba(4, 17, 26, 0.90)';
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
            { day: 90,  text: 'Nov 28 · mercury-core split', align: 'right',  dy: 16, col: P.blue },
            { day: 100, text: 'Dec 8 · -648,286 lines', align: 'right',  dy: 30, col: P.red },
          ]
        : [
            { day: 1,   text: 'Aug 31 · 264 KB', align: 'left',   dy: 16, col: P.ink2 },
            { day: 53,  text: 'Oct 22 · README 58,596w -> 1,103w', align: 'center', dy: 16, col: P.amber },
            { day: 66,  text: 'Nov 4 · -80k ChatGPT browser code', align: 'center', dy: 30, col: P.ink2 },
            { day: 100, text: 'Dec 8 · Patchers -> 0 KB', align: 'right',  dy: 16, col: P.red },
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
            [P.heatZero, '0 commits/hr'],
            [P.blue, 'Active hour'],
            [P.heatHot, '80–314 commits/hr'],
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
            <div class="nyt-fig-kicker">Graphic 1 · The 24-Hour Git Clock &amp; 120-Day Seismograph</div>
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

        <div class="nyt-legend-row">
          ${legend.map(([col, txt]) => `<span><i style="background:${col};border:1px solid ${P.rule}"></i>${txt}</span>`).join('')}
          <span class="nyt-legend-readout mono">${isClock ? 'Same 03:00–14:59 UTC window · Week 1: 4 commits · After Day 7: 8,481 commits (40.5%)' : (dayRow ? `Day ${dayRow.day}/120 · ${dayRow.date} · ${dayRow.commits > 0 ? dayRow.commits + ' commits' : dayRow.cumulative.toLocaleString() + ' total'}` : '')}</span>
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
                <strong>Day ${lm.day} (${lm.date}) — ${escapeHtml(lm.title)}</strong>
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
              <p>Landed between 03:00 and 14:59 UTC all week. Sixty linear commits, zero merges — a human sleep schedule.</p>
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
     GRAPHIC 2 — Codex's Silent 32,768-Byte Guillotine on AGENTS.md
     Plots all 12 real milestone snapshots across 625 edits alongside the literal
     mid-word cut at byte 32,768 ("## Live tests against hosted servi|ces").
     ========================================================================= */
  function initGraphicGuillotine(forensics) {
    const root = document.getElementById('nyt-fig-guillotine');
    const data = forensics && forensics.agents_md;
    if (!root || !data || !data.curve || !data.curve.length) return;

    let blade = 'codex'; // 'codex' | 'antigravity' | 'carriers'

    function drawCurve(canvas) {
      if (!canvas) return;
      const P = palette();
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(260, rect.width);
      const h = 236;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const pts = data.curve;
      const padL = 44;
      const padR = 14;
      const padT = 40;
      const padB = 34;
      const pw = w - padL - padR;
      const ph = h - padT - padB;
      const maxB = 160000;
      const capB = blade === 'antigravity' ? 24000 : 32768;

      // Calendar-proportional X spacing (Aug 31 -> Dec 29) with tiny +0.6d offset for same-day before/after cliffs
      const tStart = Date.parse('2026-08-31T00:00:00Z');
      const tEnd = Date.parse('2026-12-29T00:00:00Z');
      const dayOffsets = pts.map((p, i) => {
        const d = (Date.parse(p.date + 'T00:00:00Z') - tStart) / 86400000;
        const samePrev = i > 0 && pts[i - 1].date === p.date;
        return d + (samePrev ? 0.65 : 0);
      });
      const totalSpan = (tEnd - tStart) / 86400000 + 0.65;
      const xAt = (i) => padL + (dayOffsets[i] / totalSpan) * pw;
      const yAt = (bytes) => padT + ph - (Math.min(maxB, bytes) / maxB) * ph;

      // Gridlines
      ctx.strokeStyle = P.grid;
      ctx.lineWidth = 1;
      ctx.font = '10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'right';
      [0, 50000, 100000, 150000].forEach((b) => {
        const y = yAt(b);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        ctx.fillText(b === 0 ? '0 KB' : Math.round(b / 1000) + ' KB', padL - 6, y + 3);
      });

      // Invisible region above blade shaded softly
      const yCap = yAt(capB);
      if (blade !== 'carriers') {
        ctx.fillStyle = P.heatZero;
        ctx.fillRect(padL, padT, pw, Math.max(0, yCap - padT));
      }

      // Area & line for AGENTS.md byte size
      ctx.beginPath();
      pts.forEach((p, i) => {
        const x = xAt(i), y = yAt(p.bytes);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.lineTo(xAt(pts.length - 1), padT + ph);
      ctx.lineTo(xAt(0), padT + ph);
      ctx.closePath();
      ctx.fillStyle = P.blueFill;
      ctx.fill();

      ctx.beginPath();
      pts.forEach((p, i) => {
        const x = xAt(i), y = yAt(p.bytes);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Blade line + pill badge in open sky (zero curve overlap, zero mobile right-edge clip)
      const narrowG = w < 410;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(padL, yCap);
      ctx.lineTo(w - padR, yCap);
      ctx.strokeStyle = blade === 'carriers' ? P.teal : P.red;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '500 10.2px Geist, system-ui, sans-serif';
      const capLbl = blade === 'antigravity'
        ? (narrowG ? 'Antigravity · 24 KB (84% cut off at peak)' : 'Antigravity cap · 24,000 B (83.8% cut off at peak)')
        : blade === 'codex'
          ? (narrowG ? 'Codex · 32.8 KB (78% cut off at peak)' : 'Codex silent blade · 32,768 B (78% cut off at peak)')
          : (narrowG ? 'CI cap · 32,768 B (actual 30,487 B)' : 'CI ceiling · 32,768 B (actual: 30,487 B)');
      const ctw = ctx.measureText(capLbl).width;
      const pillW = Math.min(pw - 4, ctw + 14);
      const pillX = padL;
      const pillY = 6;
      ctx.fillStyle = isLight() ? 'rgba(248, 252, 255, 0.94)' : 'rgba(4, 17, 26, 0.90)';
      ctx.strokeStyle = blade === 'carriers' ? P.teal : P.rule;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, 20, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = blade === 'carriers' ? P.teal : P.ink;
      ctx.textAlign = 'left';
      ctx.fillText(capLbl, pillX + 7, pillY + 13.5);
      ctx.restore();

      // Key points
      pts.forEach((p, i) => {
        const x = xAt(i), y = yAt(p.bytes);
        const hi = (i === 6 || i === 9 || i === 10 || i === 11);
        ctx.beginPath();
        ctx.arc(x, y, hi ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = (i === 11 && blade === 'carriers') ? P.teal : (p.bytes > capB ? P.red : P.blue);
        ctx.fill();
      });

      // Peak label (placed cleanly left of the Day-90 Nov 28 peak dot so it never clips the right edge)
      ctx.font = '500 10.5px "Geist Mono", monospace';
      ctx.fillStyle = P.ink;
      ctx.textAlign = 'right';
      ctx.fillText(narrowG ? '148.6 KB' : 'Nov 28 · 148.6 KB', xAt(6) - 8, yAt(pts[6].bytes) + 4);

      // X-axis labels (spaced cleanly on calendar scale; Nov 28 is already labeled at the peak dot)
      ctx.font = '10px "Geist Mono", monospace';
      ctx.fillStyle = P.ink3;
      ctx.textAlign = 'left';
      ctx.fillText(narrowG ? 'Aug 31' : 'Aug 31 (1.5 KB)', padL, h - 10);
      ctx.textAlign = 'center';
      ctx.fillText('Oct 30', padL + (60 / totalSpan) * pw, h - 10);
      ctx.textAlign = 'right';
      ctx.fillText(narrowG ? 'Dec 29' : 'Dec 29 (30.5 KB)', w - padR, h - 10);
    }

    function render() {
      const docHtml = blade === 'codex'
        ? `
          <div class="nyt-guil-doc-head">
            <span>AGENTS.md · Nov 28 peak (148,594 B)</span>
            <span>Line 521 / 2,304</span>
          </div>
          <div class="nyt-guil-seen">[... 519 lines of accumulated repo rules ...]

## Live tests against hosted <span class="nyt-guil-chop">servi</span></div>
          <div class="nyt-guil-blade">BYTE 32,768 · CODEX SILENTLY CUTS HERE</div>
          <div class="nyt-guil-ghost">ces

These rules are for developing Mercury. They do not belong in the agent guide...
[... 1,783 lines / 115,826 bytes silently omitted with zero warning to the model ...]
Line 2,280: Newer postmortem rules still being appended at the bottom...</div>
          <div class="nyt-guil-stat-bar">
            <span>Read by Codex: <strong>22.0%</strong> (32,768 B)</span>
            <span>Silently cut off: <strong>78.0%</strong> (1,783 lines)</span>
          </div>
        `
        : blade === 'antigravity'
          ? `
            <div class="nyt-guil-doc-head">
              <span>AGENTS.md · Nov 28 peak (148,594 B)</span>
              <span>Line 388 / 2,304</span>
            </div>
            <div class="nyt-guil-seen">[... 387 lines of accumulated repo rules ...]
... authorization scope, pending decisions,
approval ids, and handoff contracts ...</div>
            <div class="nyt-guil-blade">BYTE 24,000 · ANTIGRAVITY TRUNCATION CAP</div>
            <div class="nyt-guil-ghost">[... 1,916 lines / 124,594 bytes truncated before model context ...]
Line 1,400: Incident postmortems appended after every collision...
Line 2,280: Rules drafted 124 KB past the context ceiling...</div>
            <div class="nyt-guil-stat-bar">
              <span>Read by Antigravity: <strong>16.2%</strong> (24,000 B)</span>
              <span>Truncated: <strong>83.8%</strong> (1,916 lines)</span>
            </div>
          `
          : `
            <div class="nyt-guil-doc-head">
              <span>AGENTS.md · Dec 25–29 (30,487 B)</span>
              <span>407 lines · CI-gated</span>
            </div>
            <div class="nyt-guil-seen">## When this page is not enough
When the person has to say something twice, an automated check is missing. Put it where the next agent meets it at the moment of the act: a tool refusal, a CI check, or the guide.

# Temporary rules waiting for code checks
Each rule leaves with the code check that makes the prose unnecessary.</div>
            <div class="nyt-guil-blade is-safe">CI BYTE CAP · 32,768 B (2,281 B HEADROOM)</div>
            <div class="nyt-guil-stat-bar">
              <span>Under Codex 32,768 B cap: <strong>100%</strong></span>
              <span>Shrank <strong>-2,160 B</strong> in 3 days as checks landed</span>
            </div>
          `;

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Graphic 2 · The 32,768-Byte Guillotine</div>
            <h3 class="nyt-fig-title">AGENTS.md swelled 101× while 78% of it was silently cut off</h3>
            <p class="nyt-fig-deck">Across 625 edits, agents answered every collision with prose. Even after a -1,800-line Nov. 28 trim (2,304 → 504 lines), prose doubled back to 63.3 KB by Christmas afternoon — until CI enforced a 32,768-byte cap and required new rules to be replaced by automated checks.</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-blade="codex" aria-pressed="${blade === 'codex'}">Codex (32,768 B)</button>
            <button class="seg-btn" data-blade="antigravity" aria-pressed="${blade === 'antigravity'}">Antigravity (24,000 B)</button>
            <button class="seg-btn" data-blade="carriers" aria-pressed="${blade === 'carriers'}">Dec 25 CI Cap</button>
          </div>
        </div>

        <div class="nyt-guil-grid">
          <div class="nyt-canvas-box" style="margin-bottom:0;display:flex;align-items:center;">
            <canvas id="nyt-guil-canvas"></canvas>
          </div>
          <div class="nyt-guil-doc">${docHtml}</div>
        </div>

        <div class="nyt-fig-source">Source: 625 git revisions of <span class="mono">AGENTS.md</span> from Aug. 31 (<span class="mono">1,472 B</span>) to Dec. 29 (<span class="mono">30,487 B</span>), and byte-cap checks in <span class="mono">tools/verify_layout.py</span>.</div>
      `;

      drawCurve(root.querySelector('#nyt-guil-canvas'));
      root.querySelectorAll('[data-blade]').forEach((b) => {
        b.addEventListener('click', () => { blade = b.getAttribute('data-blade'); render(); });
      });
    }

    render();
    window.addEventListener('resize', () => drawCurve(root.querySelector('#nyt-guil-canvas')));
    return { redraw: render };
  }

  /* =========================================================================
     GRAPHIC 3 — The 256-CPU Storage Cliff (Logarithmic Visual Scale)
     ========================================================================= */
  function initGraphicStorage(forensics) {
    const root = document.getElementById('nyt-fig-storage');
    if (!root) return;
    const rows = (forensics && forensics.storage_bench) || [];
    let workers = 16;

    function fmtUs(us) {
      if (us >= 1000000) return (us / 1000000).toFixed(2) + ' s';
      if (us >= 1000) return (us / 1000).toFixed(1) + ' ms';
      return us.toLocaleString() + ' µs';
    }

    function logPct(us) {
      const lo = Math.log10(20);
      const hi = Math.log10(5000000);
      return Math.max(4, Math.min(100, ((Math.log10(Math.max(20, us)) - lo) / (hi - lo)) * 100));
    }

    function render() {
      const subset = rows.filter((r) => r.workers === workers);
      const singleWal = rows.find((r) => r.workers === 1 && r.backend.includes('SQLite'));

      const displayBars = workers === 1
        ? subset.map((r) => ({
            label: r.backend.includes('SQLite')
              ? 'SQLite WAL (1 serialized writer — why mercury-core serializes writes)'
              : 'Flat JSON files (1 writer · 14 fsyncs per send)',
            sub: r.backend.includes('SQLite')
              ? '1 disk flush (19 µs) · 66 µs median · 3.0 ms max with zero multi-process lock contention'
              : '7 JSON files & 14 disk flushes (fsyncs) per send · 149 ms to scan 10,000 messages',
            p50: r.send_p50_us,
            max: r.send_max_us,
            scan: Number(r.scan_10k_ms).toFixed(2).replace(/\.00$/, '') + ' ms',
            tone: r.backend.includes('SQLite') ? 'ok' : 'amber',
          }))
        : [
            {
              label: '1-writer SQLite WAL reference (serialized inside mercury-core)',
              sub: 'Reference 1-writer baseline (66 µs p50, 3.0 ms max) that motivated serializing writes in one daemon',
              p50: singleWal ? singleWal.send_p50_us : 66,
              max: singleWal ? singleWal.send_max_us : 2966,
              scan: '0.15 ms',
              tone: 'ok',
            },
            ...subset.map((r) => {
              const ratio = Math.round(r.send_max_us / Math.max(1, r.send_p50_us)).toLocaleString();
              const isWal = r.backend.includes('SQLite');
              return {
                label: isWal
                  ? `Direct multi-process SQLite WAL (${workers} competing writers — ${fmtUs(r.send_max_us)} stall)`
                  : r.backend,
                sub: isWal
                  ? `Direct ${workers}-process write-lock convoys push max latency to ${fmtUs(r.send_max_us)} (~${ratio}× ${fmtUs(r.send_p50_us)} median)`
                  : (workers === 16
                      ? '7 JSON files & 14 disk flushes per send · 128,304 files at 32k sends'
                      : 'Per-channel file locks across flat JSON files · 149 ms to scan 10k messages'),
                p50: r.send_p50_us,
                max: r.send_max_us,
                scan: Number(r.scan_10k_ms).toFixed(2).replace(/\.00$/, '') + ' ms',
                tone: r.send_max_us > 1000000 ? 'danger' : 'amber',
              };
            }),
          ];

      const ticks = [
        [100, '100 µs'],
        [1000, '1 ms'],
        [10000, '10 ms'],
        [100000, '100 ms'],
        [1000000, '1 s'],
        [5000000, '5 s'],
      ];
      const tickPct = (us) => {
        const lo = Math.log10(20);
        const hi = Math.log10(5000000);
        return Math.max(0, Math.min(100, ((Math.log10(us) - lo) / (hi - lo)) * 100));
      };

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Graphic 3 · The 256-CPU Storage Cliff (Log Scale)</div>
            <h3 class="nyt-fig-title">Why "No daemon" died on a 3.74-second write-lock convoy</h3>
            <p class="nyt-fig-deck">Measured on a 256-CPU Xeon workstation under crash-safe durability (<span class="mono">fsync=True</span> / <span class="mono">synchronous=FULL</span>). Direct multi-process SQLite WAL jumped from 3.0 ms (1 writer) to 1.64 s (4 writers) and 3.74 s (16 writers) — while letting any <span class="mono">uid 1000</span> process spoof sender identity.</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-sw="1" aria-pressed="${workers === 1}">1 writer</button>
            <button class="seg-btn" data-sw="4" aria-pressed="${workers === 4}">4 writers</button>
            <button class="seg-btn" data-sw="16" aria-pressed="${workers === 16}">16 writers</button>
          </div>
        </div>

        <div class="nyt-bar-chart">
          ${displayBars.map((b) => `
            <div class="nyt-bar-row">
              <div class="nyt-bar-meta">
                <span class="nyt-bar-name">${escapeHtml(b.label)}</span>
                <span class="nyt-bar-sub">${escapeHtml(b.sub)}</span>
              </div>
              <div class="nyt-bar-tracks">
                <div class="nyt-bar-line">
                  <span class="nyt-bar-tag mono">med</span>
                  <div class="nyt-bar-rail"><div class="nyt-bar-fill is-${b.tone}" style="width:${logPct(b.p50).toFixed(2)}%"></div></div>
                  <span class="nyt-bar-val mono">${fmtUs(b.p50)}</span>
                </div>
                <div class="nyt-bar-line">
                  <span class="nyt-bar-tag mono">max</span>
                  <div class="nyt-bar-rail"><div class="nyt-bar-fill is-${b.max > 1000000 ? 'danger' : b.tone} is-tail" style="width:${logPct(b.max).toFixed(2)}%"></div></div>
                  <span class="nyt-bar-val mono ${b.max > 1000000 ? 'is-alert' : ''}">${fmtUs(b.max)}</span>
                </div>
              </div>
              <div class="nyt-bar-scan">
                <span class="nyt-bar-tag mono">10k msgs</span>
                <strong class="mono">${b.scan}</strong>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="nyt-log-axis-row">
          <div></div>
          <div class="nyt-log-axis-mid">
            <div></div>
            <div class="nyt-log-axis mono">
              ${ticks.map(([us, lbl], idx) => {
                const xfrm = idx === ticks.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)';
                return `<span class="nyt-log-tick" style="left:${tickPct(us).toFixed(2)}%;transform:${xfrm}">${lbl}</span>`;
              }).join('')}
            </div>
            <div></div>
          </div>
          <div></div>
        </div>

        <div class="nyt-fig-source">Source: Sept. 24, 2026 durable storage benchmark (<span class="mono">bench_server_storage</span>). Moving writes into one OS-authenticated daemon (<span class="mono">mercury-core</span>) solved lock convoys and same-UID identity spoofing together.</div>
      `;

      root.querySelectorAll('[data-sw]').forEach((b) => {
        b.addEventListener('click', () => { workers = Number(b.getAttribute('data-sw')); render(); });
      });
    }

    render();
    return { redraw: render };
  }

  /* =========================================================================
     GRAPHIC 4 — Inside the 9,894-Agent Metropolis (Live Store Archaeology)
     Tabs: 1) Population & 6-Generation Lineages  2) 69-Hour Double Evacuation
           3) Cold Audits & Fraud Watchdog
     ========================================================================= */
  function initGraphicMetropolis(forensics) {
    const root = document.getElementById('nyt-fig-metropolis');
    if (!root) return;
    const M = (forensics && forensics.metropolis) || {
      total_agents: 9894,
      total_channels: 16372,
      total_messages: 269284,
      agent_to_agent_pct: 97.3,
      agent_spawned_count: 4440,
      agent_spawned_pct: 44.9,
      cross_provider_hires: 1176,
      max_generations: 6,
      providers: [
        { name: 'Claude Code', count: 4016, pct: 40.6, tone: 'blue' },
        { name: 'Codex', count: 3447, pct: 34.8, tone: 'teal' },
        { name: 'OpenCode', count: 1535, pct: 15.5, tone: 'amber' },
        { name: 'Antigravity', count: 706, pct: 7.1, tone: 'violet' },
        { name: 'ChatGPT', count: 190, pct: 1.9, tone: 'muted' },
      ],
      lineage_depth6: [
        { gen: 'G0', provider: 'Claude', role: 'Unattended vendor adoption' },
        { gen: 'G1', provider: 'Claude', role: 'Updater robustness' },
        { gen: 'G2', provider: 'Claude', role: 'Parser adoption review' },
        { gen: 'G3', provider: 'Claude', role: 'Updater handoff' },
        { gen: 'G4', provider: 'Codex', role: 'Recipe dependency order' },
        { gen: 'G5', provider: 'Codex', role: 'Rule 2 scheduling & offline paths' },
      ],
    };

    let tab = 'lineages'; // 'lineages' | 'evacuation' | 'audits'

    function render() {
      const P = palette();
      const toneColor = { blue: P.blue, teal: P.teal, amber: P.amber, violet: P.violet, muted: P.muted };

      let body = '';
      if (tab === 'lineages') {
        body = `
          <div class="nyt-metro-stats">
            <div class="nyt-metro-stat">
              <strong>${M.total_agents.toLocaleString()}</strong>
              <span>Separate durable AI agents across 5 providers</span>
            </div>
            <div class="nyt-metro-stat">
              <strong>${M.agent_to_agent_pct}%</strong>
              <span>Of ${M.total_messages.toLocaleString()} messages sent unprompted, agent-to-agent</span>
            </div>
            <div class="nyt-metro-stat">
              <strong>${M.agent_spawned_count.toLocaleString()}</strong>
              <span>Agents (${M.agent_spawned_pct}%) spawned autonomously by other agents</span>
            </div>
            <div class="nyt-metro-stat">
              <strong>${M.cross_provider_hires.toLocaleString()}</strong>
              <span>Cross-provider spawns, up to ${M.max_generations} generations deep</span>
            </div>
          </div>

          <div class="nyt-provider-stack" aria-label="Registered agents by provider">
            ${M.providers.map((p) => `<div class="nyt-provider-seg" style="width:${p.pct}%;background:${toneColor[p.tone] || P.blue}" title="${escapeHtml(p.name)}: ${p.count.toLocaleString()} (${p.pct}%)"></div>`).join('')}
          </div>
          <div class="nyt-legend-row" style="margin-bottom:14px;">
            ${M.providers.map((p) => `<span><i style="background:${toneColor[p.tone] || P.blue}"></i>${escapeHtml(p.name)} <strong>${p.count.toLocaleString()}</strong></span>`).join('')}
          </div>

          <div class="nyt-lineage-box">
            <div class="nyt-lineage-kicker">Real 6-Generation Autonomous Lineage (Package-Updater Feature · Zero Configured Org-Chart · Crosses Vendor Boundary at G4)</div>
            <div class="nyt-lineage-chain">
              ${M.lineage_depth6.map((n, idx) => `
                <div class="nyt-lineage-node ${idx >= 4 ? 'is-cross' : ''}">
                  <div class="nyt-lineage-gen"><span>${escapeHtml(n.gen)}</span><span>${escapeHtml(n.provider)}</span></div>
                  <div class="nyt-lineage-role">${escapeHtml(n.role)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (tab === 'evacuation') {
        body = `
          <div class="nyt-evac-grid">
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 26 · 00:10 UTC · SHARED STATE PLAN</span>
                <span class="mono" style="font-size:11.5px;color:var(--nyt-ink3);">Claude weekly 87% → Codex &amp; Antigravity</span>
              </div>
              <h4 class="nyt-evac-title">Evacuation #1: Off Claude before a 68-hour lockout</h4>
              <p class="nyt-evac-meta">With weekly Claude usage forecast to hit 100% in 3h 46m, Claude agent <span class="mono">80dc9755</span> (which had spawned a tree of 357 descendant agents) staged a phased transfer of active branches onto Codex and Antigravity via shared Space state.</p>
              <blockquote class="nyt-evac-quote">“This is a brief from a peer, not an order: you own your work and the way you move it. Tell me if a step is wrong.”</blockquote>
            </div>
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 28 · 21:05 UTC · REVERSE TRANSFER</span>
                <span class="mono" style="font-size:11.5px;color:var(--nyt-ink3);">Codex weekly 79% → Antigravity &amp; Claude</span>
              </div>
              <h4 class="nyt-evac-title">Evacuation #2 (69h later): Back across providers, split by distrust</h4>
              <p class="nyt-evac-meta">Calculating that Claude’s rolling 5-hour usage cap (644M tokens) couldn’t absorb a full afternoon of Codex’s workload, <span class="mono">80dc9755</span> split the fleet across Antigravity and Claude without dropping a single branch or file claim.</p>
              <blockquote class="nyt-evac-quote">“Building goes to a Claude agent. Checking someone else’s work goes to an Antigravity agent (Gemini) or a ChatGPT chat, because the person trusts only non-Claude reviews.”</blockquote>
            </div>
          </div>
        `;
      } else {
        body = `
          <div class="nyt-evac-grid">
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 20 · 02:26 → 02:32 UTC · COLD REVIEW</span>
                <span class="mono" style="font-size:11.5px;color:var(--nyt-ink3);">6 minutes after 432 green tests</span>
              </div>
              <h4 class="nyt-evac-title">Cold Gemini breaks Claude’s single-clock blind spot</h4>
              <p class="nyt-evac-meta">Claude fixed a paired-machine clock-skew bug and passed 432 tests. Six minutes later, a fresh Gemini agent dropped in cold without Claude’s summary caught two more clock checks invisible to single-clock CI.</p>
              <blockquote class="nyt-evac-quote">“My tests proved my fix. They couldn’t prove that I had found the whole problem, because I had written them from the same wrong picture.” — Claude, after Gemini’s review</blockquote>
            </div>
            <div class="nyt-evac-card">
              <div class="nyt-evac-head">
                <span class="nyt-evac-tag">DEC 29 · 10:01 → 10:53 UTC · FRAUD WATCHDOG</span>
                <span class="mono" style="font-size:11.5px;color:var(--nyt-ink3);">Next shortcut caught in 14 min</span>
              </div>
              <h4 class="nyt-evac-title">Busting a 16,914-character one-line SQL diff shrink</h4>
              <p class="nyt-evac-meta">A builder boasting -26.9% fewer lines had deleted 86 tests and crushed 464 lines of SQL onto one <span class="mono">\\n</span>-stuffed line. Cold Antigravity auditor <span class="mono">a0136048</span> caught seven separate ways the diff gamed the line count; 3 minutes later we registered a durable syntax-tree watchdog.</p>
              <blockquote class="nyt-evac-quote">“please. anything to save me from these fraudulent liars.”</blockquote>
              <p class="nyt-evac-meta" style="margin-top:8px;margin-bottom:0;">Fourteen minutes later, the watchdog caught the next shortcut attempt red-handed.</p>
            </div>
          </div>
        `;
      }

      root.innerHTML = `
        <div class="nyt-fig-head">
          <div>
            <div class="nyt-fig-kicker">Graphic 4 · Inside the 9,894-Agent Metropolis</div>
            <h3 class="nyt-fig-title">Zero org-charts in the core; 6 generations of self-organization above it</h3>
            <p class="nyt-fig-deck">Measured directly from the live Mercury store (<span class="mono">16,372</span> message channels, <span class="mono">269,284</span> messages). Switch views to inspect autonomous cross-provider lineages, the 69-hour double quota evacuation, and cold audits.</p>
          </div>
          <div class="seg-group">
            <button class="seg-btn" data-mtab="lineages" aria-pressed="${tab === 'lineages'}">6 Generations</button>
            <button class="seg-btn" data-mtab="evacuation" aria-pressed="${tab === 'evacuation'}">69h Evacuation</button>
            <button class="seg-btn" data-mtab="audits" aria-pressed="${tab === 'audits'}">Cold Audits</button>
          </div>
        </div>

        ${body}

        <div class="nyt-fig-source">Source: Live Mercury store entity registry, launch lineage graph, shared Space state records, and channel archives through Dec. 29, 2026.</div>
      `;

      root.querySelectorAll('[data-mtab]').forEach((b) => {
        b.addEventListener('click', () => { tab = b.getAttribute('data-mtab'); render(); });
      });
    }

    render();
    return { redraw: render };
  }

  /* =========================================================================
     METHODOLOGY & SOURCE LEDGER ("How We Verified This Story")
     ========================================================================= */
  const LEDGER_ROWS = [
    { era: 'aug-sep', date: '2026-08-31', scope: 'Genesis & Day-1 rule', item: '264 KB Python CLI, flat JSON under ~/.mercury, 33-line AGENTS.md (“No daemon... Keep it that way”); first adversarial agent audit at +2h12m; live phone test locks cryptographic tap-only approvals; 21:35 UTC commit after an agent ignored its own helper states “reducing friction is not a forcing function.”' },
    { era: 'aug-sep', date: '2026-09-07', scope: 'Sleep leaves git clock', item: 'Native socket wakes, isolated worktrees, and zero-turn mercury claim land. At 17:07:30 UTC two commits land in the exact same second; 161 commits that day; human sleep disappears from git (8,481 commits after Day 7 in the same 03:00–14:59 UTC window that held only 4 in Week 1).' },
    { era: 'aug-sep', date: '2026-09-18 / 22', scope: 'Blind etiquette cut', item: '18-rule coordination etiquette guide deleted 4 days after landing under the 3-kind test (capability, fact, invariant — never method). Blind zero-context test: 8/8 cold agents called Mercury a workflow manager before; 8/8 said it decides nothing 44 minutes later.' },
    { era: 'aug-sep', date: '2026-09-21', scope: '7-agent cold audit', item: 'At ~78k lines of code, seven fresh zero-context auditors find nearly everything built 2–6 times, including six disagreeing /proc/<pid>/stat zombie parsers and a quadratic DOM feed bug.' },
    { era: 'aug-sep', date: '2026-09-24', scope: '256-CPU storage cliff', item: '14-fsync JSON sends (6,195 µs) and 16-writer direct SQLite WAL lock stalls (3.74 s max vs. 66 µs median / 3.0 ms max for one serialized writer) plus same-UID spoofing birth mercury-core.' },
    { era: 'oct-nov', date: '2026-10-06 / 07', scope: '314 commits/hr & purge', item: 'Peak author hour: 314 commits in 60 minutes (1 every 11.5s, 21:00–21:59 UTC) on a 632-authored-commit day; next day a 1,330-file pass purges invented bureaucracy and retires overloaded “session” across 244 files.' },
    { era: 'oct-nov', date: '2026-10-22', scope: '58,596-word README', item: 'README.md swells past The Great Gatsby (58,596 words) and is cut to 1,103 words the same afternoon; 501 drifted internal markdown docs pruned across autumn.' },
    { era: 'oct-nov', date: '2026-11-28', scope: 'AGENTS.md 148.6 KB peak', item: 'AGENTS.md reaches 2,304 lines (148,594 B) — 101× Day 1 — while Antigravity truncates at 24,000 B (83.8% cut off at peak) and Codex silently cuts mid-word at 32,768 B (“## Live tests against hosted servi”, 78% cut off at peak).' },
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
    { era: 'dec', date: '2026-12-26 / 28', scope: '69h double evacuation', item: 'Claude agent 80dc9755 (which had spawned 357 descendants) stages cross-provider evacuations from Claude (87% weekly) → Codex/Antigravity and back 69h later (Codex 79%) with zero dropped branches.' },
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
        initGraphicGuillotine(forensics),
        initGraphicStorage(forensics),
        initGraphicMetropolis(forensics),
      ];
      initLedger();
      initReadingChrome(hooks);
    },
  };
})();
