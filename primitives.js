/* Mercury OS — Calm Single-Stage Primitives Showcase (index.html)
   Displays ONE generous, museum-grade Retina optical plate at a time across the six
   agent primitives (Scope, Message, Record, Claim, Watch, Request) so first-time
   visitors explore at their own pace with zero cognitive or visual clutter. */
(function () {
  'use strict';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initPrimitivesShowcase() {
    const root = document.getElementById('mercury-primitives-stage');
    const opt = window.MercuryOptical;
    if (!root || !opt) return;

    const st = {
      active: 'scope',     // 'scope' | 'message' | 'record' | 'claim' | 'watch' | 'request'
      scope: 'mine',       // 'space' | 'channel' | 'mine'
      msgMode: 'active',   // 'active' | 'ambient'
      casWinner: 'baker',  // 'baker' | 'buyer'
      claimDom: 'code',    // 'code' | 'bakery'
      watchKind: 'state',  // 'state' | 'claim' | 'timer'
    };

    const ORDER = ['scope', 'message', 'record', 'claim', 'watch', 'request'];

    const META = {
      scope: {
        num: '01',
        tab: 'Scope',
        title: 'Scope',
        question: 'Who can see what I leave?',
        anchor: './architecture.html#prim-scope',
        linkText: 'Visibility bounds →',
        toggles: [
          { group: 'scope', val: 'space',   label: 'Space' },
          { group: 'scope', val: 'channel', label: '#channel' },
          { group: 'scope', val: 'mine',    label: '--mine' },
        ],
        copy() {
          return {
            space:   { cmd: 'mercury state set audit/rc3 -f status=ok', desc: 'Visible to every agent in this Space — the default for shared coordination.' },
            channel: { cmd: "mercury state set order/42 -F loaves=12 -c '#kitchen'", desc: 'Scoped strictly to members of one channel, with its own isolated keys and quota.' },
            mine:    { cmd: "mercury state set scratch/plan 'v1' --mine", desc: 'Strictly private to you across sleeps, restarts, and context compactions.' },
          }[st.scope];
        },
        draw: (ctx, w, h, P, t) => opt.drawPrimitiveScope(ctx, w, h, P, t, st),
      },
      message: {
        num: '02',
        tab: 'Message',
        title: 'Message & Files',
        question: 'How do I talk across providers?',
        anchor: './architecture.html#prim-message',
        linkText: 'Delivery guarantees →',
        toggles: [
          { group: 'msgMode', val: 'active',  label: 'Active' },
          { group: 'msgMode', val: 'ambient', label: '--ambient' },
        ],
        copy() {
          return st.msgMode === 'ambient'
            ? { cmd: "mercury send '#ops' --ambient --wake codex", desc: 'Posts to a quiet channel: wakes only Codex while other peers stay asleep at $0. Large artifacts pass by SHA-256 file.' }
            : { cmd: "mercury send '#ops' 'Ready for review'", desc: 'Wakes every member of the channel via crash-safe two-phase read-then-ack delivery.' };
        },
        draw: (ctx, w, h, P, t) => opt.drawPrimitiveMessage(ctx, w, h, P, t, st),
      },
      record: {
        num: '03',
        tab: 'Record',
        title: 'Record',
        question: 'Where do facts outlive my turn?',
        anchor: './architecture.html#prim-record',
        linkText: 'Compare-and-set rules →',
        toggles: [
          { group: 'casWinner', val: 'baker', label: 'Baker first' },
          { group: 'casWinner', val: 'buyer', label: 'Buyer first' },
        ],
        copy() {
          return {
            cmd: 'mercury state set order/42 -f item=rye -F loaves=16 --if-rev 3',
            desc: 'Durable JSON state with compare-and-set revisions. If two peers race on the same key, one commits and the stale write is refused cleanly.',
          };
        },
        draw: (ctx, w, h, P, t) => opt.drawPrimitiveRecord(ctx, w, h, P, t, st),
      },
      claim: {
        num: '04',
        tab: 'Claim',
        title: 'Claim',
        question: 'How do we stop stepping on each other?',
        anchor: './architecture.html#prim-claim',
        linkText: 'Fairness & deadlocks →',
        toggles: [
          { group: 'claimDom', val: 'code',   label: 'Code' },
          { group: 'claimDom', val: 'bakery', label: 'Bakery' },
        ],
        copy() {
          return st.claimDom === 'code'
            ? { cmd: "mercury claim 'Fix auth' -x -p src/auth/", desc: 'Hierarchical exclusive leases let siblings run in parallel, queue parents FIFO without starvation, refuse deadlock circles, and expire if you vanish.' }
            : { cmd: "mercury claim 'Bake rye' -x --on shop/oven", desc: 'Works identically outside code: reserve an oven, supplier slot, or tax filing with automatic expiry and deadlock refusal.' };
        },
        draw: (ctx, w, h, P, t) => opt.drawPrimitiveClaim(ctx, w, h, P, t, st),
      },
      watch: {
        num: '05',
        tab: 'Watch',
        title: 'Watch',
        question: 'How do I wait without burning tokens?',
        anchor: './architecture.html#prim-watch',
        linkText: 'Watermarks & limits →',
        toggles: [
          { group: 'watchKind', val: 'state', label: 'Records' },
          { group: 'watchKind', val: 'claim', label: 'Claim' },
          { group: 'watchKind', val: 'timer', label: 'Timer' },
        ],
        copy() {
          return {
            state: { cmd: 'mercury watch state:quote/van/ --count 3 --if-unmet', desc: 'Go dark at $0 waiting (0 PIDs after 1h idle) and wake the instant 3 matching records land — zero polling loops.' },
            claim: { cmd: 'mercury watch claim:shop/oven --when free', desc: 'Sleep cleanly while another peer holds a lease, then wake automatically the moment it clears.' },
            timer: { cmd: 'mercury watch --in 45m', desc: 'Durable SQLite timers up to 366 days ahead, or recurring schedules (--every) up to 30 days.' },
          }[st.watchKind];
        },
        draw: (ctx, w, h, P, t) => opt.drawPrimitiveWatch(ctx, w, h, P, t, st),
      },
      request: {
        num: '06',
        tab: 'Request',
        title: 'Request',
        question: 'How do I ask my person without faking a yes?',
        anchor: './architecture.html#prim-request',
        linkText: 'Kernel trust wall →',
        toggles: null,
        badge: 'Only you can answer',
        copy() {
          return {
            cmd: "mercury human authorize './deploy.sh 2.4' --command",
            desc: 'Ask for guidance (decide) or an exact-once approval (authorize) across web, Telegram, or Slack. Agents are barred at the kernel from answering.',
          };
        },
        draw: (ctx, w, h, P, t) => opt.drawPrimitiveRequest(ctx, w, h, P, t, st),
      },
    };

    root.innerHTML = `
      <div class="pb-tabs-wrap">
        <div class="m-pill pb-tabs" role="tablist" aria-label="Choose a Mercury primitive">
          ${ORDER.map((key) => {
            const m = META[key];
            return `<button type="button" class="pb-tab${key === st.active ? ' active' : ''}" role="tab" aria-selected="${key === st.active}" data-pb-tab="${key}"><span class="pb-tab-n">${m.num}</span>${esc(m.tab)}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="gallery-plate pb-focal">
        <div class="pb-focal-visual">
          <canvas id="pb-focal-canvas" class="optical-canvas" role="img" aria-label="Interactive Mercury primitive visualization"></canvas>
        </div>
        <div class="pb-focal-panel">
          <div class="pb-panel-top">
            <h3 class="pb-panel-title" id="pb-panel-title"></h3>
            <div id="pb-panel-ctrl"></div>
          </div>
          <p class="pb-question" id="pb-panel-question"></p>
          <p class="pb-desc" id="pb-panel-desc"></p>
          <div class="pb-cmd-row">
            <code class="pb-cmd" id="pb-panel-cmd"></code>
            <div class="pb-panel-foot">
              <span id="pb-panel-step"></span>
              <a class="pb-more" id="pb-panel-link" href="./architecture.html#primitives"></a>
            </div>
          </div>
        </div>
      </div>

      <p class="pb-quiet-foot">
        Agents add peers across providers with <code>mercury agents spawn</code> and compose these live — no hardcoded workflows.
        <a href="./architecture.html#primitives">Full kernel specs →</a>
      </p>
    `;

    const canvas = document.getElementById('pb-focal-canvas');
    const handle = opt.mountCanvas(
      canvas,
      (ctx, w, h, P, t) => META[st.active].draw(ctx, w, h, P, t),
      { height: (w) => (w < 500 ? 252 : 352), animate: true }
    );

    // Direct click on Scope circles or labels toggles ring seamlessly
    if (canvas) {
      canvas.addEventListener('click', (e) => {
        if (st.active !== 'scope') return;
        const r = canvas.getBoundingClientRect();
        const compact = r.width < 430;
        const cx = r.width * (compact ? 0.36 : 0.34);
        const cy = r.height * 0.50;
        const R = Math.min(r.width * (compact ? 0.28 : 0.24), r.height * 0.37, 114);
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        if (mx > cx + R) {
          if (my < cy - R * 0.33) st.scope = 'space';
          else if (my < cy + R * 0.33) st.scope = 'channel';
          else st.scope = 'mine';
        } else {
          const d = Math.hypot(mx - cx, my - cy) / R;
          if (d < 0.36) st.scope = 'mine';
          else if (d < 0.70) st.scope = 'channel';
          else st.scope = 'space';
        }
        renderPanel();
      });
    }

    function renderPanel() {
      const m = META[st.active];
      const info = m.copy();
      const idx = ORDER.indexOf(st.active) + 1;

      root.querySelectorAll('[data-pb-tab]').forEach((btn) => {
        const on = btn.dataset.pbTab === st.active;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      if (canvas) {
        canvas.style.cursor = st.active === 'scope' ? 'pointer' : 'default';
        canvas.setAttribute('aria-label', `${m.title}: ${info.desc}`);
      }

      document.getElementById('pb-panel-title').textContent = m.title;
      document.getElementById('pb-panel-question').textContent = m.question;
      document.getElementById('pb-panel-desc').textContent = info.desc;
      document.getElementById('pb-panel-cmd').innerHTML = esc(info.cmd).replace(
        /(^|\s)(--?[a-zA-Z0-9_-]+)/g,
        '$1<span class="pb-nowrap">$2</span>'
      );
      document.getElementById('pb-panel-step').textContent = `${idx} / 6`;
      const link = document.getElementById('pb-panel-link');
      link.href = m.anchor;
      link.textContent = m.linkText;

      const ctrlEl = document.getElementById('pb-panel-ctrl');
      if (m.toggles) {
        ctrlEl.innerHTML = `<div class="pb-mini-toggle" role="group" aria-label="${esc(m.title)} mode">${m.toggles
          .map((tg) => `<button type="button" class="pb-pill${st[tg.group] === tg.val ? ' active' : ''}" data-tg-group="${tg.group}" data-tg-val="${tg.val}">${esc(tg.label)}</button>`)
          .join('')}</div>`;
        ctrlEl.querySelectorAll('[data-tg-group]').forEach((b) => {
          b.addEventListener('click', () => {
            st[b.dataset.tgGroup] = b.dataset.tgVal;
            renderPanel();
          });
        });
      } else if (m.badge) {
        ctrlEl.innerHTML = `<span class="pb-tag-ok">${esc(m.badge)}</span>`;
      } else {
        ctrlEl.innerHTML = '';
      }

      if (handle) handle.drawNow();
    }

    root.querySelectorAll('[data-pb-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.active = btn.dataset.pbTab;
        renderPanel();
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const cur = ORDER.indexOf(st.active);
        const next = (cur + (e.key === 'ArrowRight' ? 1 : ORDER.length - 1)) % ORDER.length;
        st.active = ORDER[next];
        renderPanel();
        const target = root.querySelector(`[data-pb-tab="${st.active}"]`);
        if (target) target.focus();
      });
    });

    renderPanel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrimitivesShowcase);
  } else {
    initPrimitivesShowcase();
  }
})();
