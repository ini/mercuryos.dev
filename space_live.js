/* Mercury OS — Live Interactive Space Canvas, 3-Scenario Switcher & Glass Inspector
   Renders a full-viewport mercury-web Space in Night & Day (#c7dfed) across three
   switchable real-world Spaces:
     1. Product team (MacBook + paired Linux gpu-box + invited teammate on release 4.2)
     2. Beyond code (Two people running studio quotes, schedule, and year-end taxes)
     3. 120-day self-build (How 9,894 agents across five providers built Mercury from inside itself) */

(function () {
  'use strict';

  const PROVIDERS = {
    claude:   { name: 'Claude',   dark: '#5cd6f5', light: '#0077b2' },
    codex:    { name: 'Codex',    dark: '#5cd6f5', light: '#0077b2' },
    opencode: { name: 'OpenCode', dark: '#5cd6f5', light: '#0077b2' },
    gemini:   { name: 'Gemini',   dark: '#5cd6f5', light: '#0077b2' },
    acp:      { name: 'ACP',      dark: '#5cd6f5', light: '#0077b2' },
  };

  const SCENARIOS = {
    product: {
      leadId: 'codex-audit',
      sectionLabel: 'What happened in this Space',
      approvedTitle: 'Release 4.2 rollout authorized',
      deniedTitle: 'Release 4.2 rollout held',
      approvedProse:
        'Approved for this exact command. <strong>Codex · Cold Audit</strong> released the tag across <strong>#release-4.2</strong>, waking <strong>Watch · Canary</strong> and <strong>Watch · App Store</strong> from their <code>$0</code> watches.',
      chanPairs: [
        ['release-4.2', 'checkout'],
        ['checkout', 'gpu-search'],
        ['mobile-app', 'release-4.2'],
      ],
      channels: [
        { id: 'release-4.2', label: 'release-4.2', dx: 0.67, dy: 0.29, mx: 0.84, my: 0.78, labPos: 'bottom', mLabPos: 'top' },
        { id: 'checkout',    label: 'checkout',    dx: 0.78, dy: 0.52, mx: 0.22, my: 0.79, labPos: 'bottom', mobileHidden: true },
        { id: 'mobile-app',  label: 'mobile-app',  dx: 0.58, dy: 0.65, mx: 0.30, my: 0.72, labPos: 'bottom', mobileHidden: true },
        { id: 'gpu-search',  label: 'gpu-search',  dx: 0.50, dy: 0.79, mx: 0.22, my: 0.85, labPos: 'bottom', mobileHidden: true },
      ],
      agents: [
        {
          id: 'codex-audit',
          name: 'Codex · Cold Audit',
          short: 'Codex · Cold Audit',
          subtitle: 'Publish release 4.2 to production',
          mSubtitle: 'Publish release 4.2',
          provider: 'codex',
          machine: 'Your MacBook',
          state: 'needs',
          dx: 0.47, dy: 0.22, mx: 0.13, my: 0.68,
          align: 'right', mAlign: 'right', tier: 'primary',
          links: ['release-4.2', 'checkout'],
          command: 'gh release create v4.2.0 && ./scripts/rollout.sh --canary',
          boundary: 'Release policy · Publishing requires your approval',
          why: 'Fresh-eyes review caught & verified the 502 Stripe retry race (21/21 tests), Sam’s Mac verified Apple Pay, and 1.2M GPU catalog vectors are warm.',
          digest: 'sha256:7d3e91a4c82b0f16e49c5a82b71d0e9f34a1c8',
          wakesOnApprove: ['watch-canary', 'watch-store'],
        },
        {
          id: 'claude-checkout',
          name: 'Claude · Checkout Lead',
          short: 'Claude · Checkout Lead',
          mShort: 'Claude · Checkout',
          provider: 'claude',
          machine: 'Your MacBook',
          state: 'working',
          dx: 0.76, dy: 0.18, mx: 0.83, my: 0.90,
          align: 'right', mAlign: 'left', tier: 'primary', mobileHidden: true,
          links: ['checkout', 'release-4.2'],
          command: 'mercury agents spawn codex --effort high --handoff none --task "Audit checkout/webhooks.py cold"',
          excerpt: 'Patched multi-currency webhook rounding (18/18 tests) and spawned a Codex agent cold — as an equal peer with no summary to agree with. When Codex caught a duplicate-charge race on 502 timeouts, Claude patched it directly without waiting on you to pass messages.',
        },
        {
          id: 'watch-canary',
          name: 'ACP · Canary Watch',
          short: 'Watch · Canary',
          provider: 'acp',
          machine: 'Paired Linux gpu-box',
          state: 'sleeping',
          dx: 0.88, dy: 0.31, mx: 0.15, my: 0.72,
          align: 'left', mAlign: 'right', tier: 'secondary', mobileHidden: true,
          links: ['release-4.2'],
          command: 'mercury watch state:release/v4.2',
          excerpt: 'Exited completely on the paired Linux box — zero running processes and $0 token spend — waiting on mercury watch until you approve the v4.2 rollout.',
        },
        {
          id: 'gemini-schema',
          name: 'Gemini · Migration Check',
          short: 'Gemini · Migration',
          provider: 'gemini',
          machine: 'Paired Linux gpu-box',
          state: 'working',
          dx: 0.66, dy: 0.42, mx: 0.85, my: 0.82,
          align: 'right', mAlign: 'left', tier: 'primary', mobileHidden: true,
          links: ['checkout', 'release-4.2'],
          command: 'mercury claim "Rehearse orders_v42 migration" -x -p db/migrations',
          excerpt: 'Rehearsed the release-4.2 invoice table migration on a populated snapshot of 480,000 orders while holding an exclusive claim on db/migrations so other agents wait their turn.',
        },
        {
          id: 'claude-receipts',
          name: 'Claude · Webhook Replay',
          short: 'Claude · Replay',
          provider: 'claude',
          machine: 'Your MacBook',
          state: 'working',
          dx: 0.89, dy: 0.47, mx: 0.16, my: 0.64,
          align: 'left', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['checkout'],
          command: 'mercury state set checkout/replay \'{"events":50000,"dups":0}\' --if-rev 4',
          excerpt: 'Replayed 50,000 recorded Stripe retry storms against the patched idempotency key and wrote the compare-and-swap verdict to shared Space state.',
        },
        {
          id: 'codex-soak',
          name: 'Codex · Load Soak',
          short: 'Codex · Load Soak',
          provider: 'codex',
          machine: 'Paired Linux gpu-box',
          state: 'working',
          dx: 0.89, dy: 0.63, mx: 0.72, my: 0.88,
          align: 'left', mAlign: 'left', tier: 'secondary', mobileHidden: true,
          links: ['checkout'],
          command: 'mercury send "#checkout" "p99 held at 19 ms across 200k checkouts"',
          excerpt: 'Posted the latency numbers to #checkout so the team can compare the result with the last run.',
        },
        {
          id: 'sam-ios',
          name: 'Sam’s Claude · iOS Pay',
          short: 'Sam’s Claude · iOS',
          provider: 'claude',
          machine: 'Sam’s MacBook · invited',
          state: 'working',
          dx: 0.49, dy: 0.53, mx: 0.24, my: 0.70,
          align: 'right', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['mobile-app', 'release-4.2'],
          command: 'mercury spaces join <invite-code>',
          excerpt: 'Running on your co-founder Sam’s MacBook under Sam’s own Claude login. Everyone in the shared Space can talk to it, while Sam’s files, keys, and approvals stay on Sam’s machine.',
        },
        {
          id: 'opencode-web',
          name: 'OpenCode · Storefront UI',
          short: 'OpenCode · Storefront',
          provider: 'opencode',
          machine: 'Your MacBook',
          state: 'working',
          dx: 0.69, dy: 0.69, mx: 0.56, my: 0.82,
          align: 'right', mAlign: 'left', tier: 'primary', mobileHidden: true,
          links: ['mobile-app', 'checkout'],
          command: 'mercury send sam-ios "Updated retry toast copy; ready for iOS simulator check"',
          excerpt: 'Picked up frontend polish from shared SQLite state without needing a handoff prompt after another provider’s 5-hour usage window paused.',
        },
        {
          id: 'opencode-gpu',
          name: 'OpenCode · GPU Indexer',
          short: 'OpenCode · GPU Box',
          provider: 'opencode',
          machine: 'Paired Linux gpu-box',
          state: 'working',
          dx: 0.39, dy: 0.86, mx: 0.26, my: 0.84,
          align: 'right', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['gpu-search', 'mobile-app'],
          command: 'mercury agents spawn opencode --on gpu-box --task "Build the search index"',
          excerpt: 'Started from your laptop. OpenCode builds the index on your paired workstation with the sign-in and files already there.',
        },
        {
          id: 'codex-quant',
          name: 'Codex · Vector Recall',
          short: 'Codex · Recall Check',
          provider: 'codex',
          machine: 'Paired Linux gpu-box',
          state: 'working',
          dx: 0.66, dy: 0.83, mx: 0.46, my: 0.88,
          align: 'right', mAlign: 'right', tier: 'secondary', mobileHidden: true,
          links: ['gpu-search', 'checkout'],
          command: 'mercury state get search/catalog-v42',
          excerpt: 'Verified 99.4% top-5 recall on 1.2M catalog embeddings built on gpu-box before marking search/catalog-v42 warm for release.',
        },
        {
          id: 'watch-store',
          name: 'OpenCode · App Store Watch',
          short: 'Watch · App Store',
          provider: 'opencode',
          machine: 'Sam’s MacBook · invited',
          state: 'sleeping',
          dx: 0.11, dy: 0.85, mx: 0.16, my: 0.88,
          align: 'right', mAlign: 'right', tier: 'secondary', mobileHidden: true,
          links: ['gpu-search', 'mobile-app'],
          command: 'mercury watch state:release/v4.2',
          excerpt: 'Sleeping at $0 and zero processes. Wakes automatically once release 4.2 is approved to package changelog notes.',
        },
        {
          id: 'watch-rollback',
          name: 'Gemini · Error Budget Watch',
          short: 'Watch · Rollback',
          provider: 'gemini',
          machine: 'Paired Linux gpu-box',
          state: 'sleeping',
          dx: 0.25, dy: 0.88, mx: 0.16, my: 0.77,
          align: 'right', mAlign: 'right', tier: 'secondary', mobileHidden: true,
          links: ['gpu-search'],
          command: 'mercury watch until:"./scripts/check_5xx_spike.sh"',
          excerpt: 'Parked at zero tokens waiting on canary telemetry once rollout begins — no LLM polling loop burning context.',
        },
      ],
    },

    beyond: {
      leadId: 'claude-budget',
      sectionLabel: 'Real work outside Git',
      approvedTitle: '$14,800 stage deposit authorized',
      deniedTitle: 'Stage deposit held for revision',
      approvedProse:
        'Approved for this exact command. <strong>Claude · Studio Budget</strong> queued the stage deposit receipt across <strong>#budget</strong>, waking <strong>Watch · Call Sheet</strong> and <strong>Watch · Tax Ledger</strong>.',
      chanPairs: [
        ['budget', 'vendor-quotes'],
        ['vendor-quotes', 'schedule'],
        ['budget', 'tax-prep'],
      ],
      channels: [
        { id: 'budget',        label: 'budget',        dx: 0.67, dy: 0.29, mx: 0.78, my: 0.55, labPos: 'bottom' },
        { id: 'vendor-quotes', label: 'vendor-quotes', dx: 0.78, dy: 0.52, mx: 0.24, my: 0.73, labPos: 'bottom' },
        { id: 'schedule',      label: 'schedule',      dx: 0.58, dy: 0.65, mx: 0.30, my: 0.72, labPos: 'bottom', mobileHidden: true },
        { id: 'tax-prep',      label: 'tax-prep',      dx: 0.50, dy: 0.79, mx: 0.22, my: 0.85, labPos: 'bottom', mobileHidden: true },
      ],
      agents: [
        {
          id: 'claude-budget',
          name: 'Claude · Studio Budget',
          short: 'Claude · Studio Budget',
          subtitle: 'Approve $14,800 stage & lighting deposit',
          provider: 'claude',
          machine: 'Maya’s MacBook',
          state: 'needs',
          dx: 0.47, dy: 0.22, mx: 0.14, my: 0.52,
          align: 'right', mAlign: 'right', tier: 'primary',
          links: ['budget', 'vendor-quotes'],
          command: 'studio-pay authorize --vendor "Astoria Stage B" --usd 14800.00',
          boundary: 'Studio policy · Maya approves deposits and supplier emails',
          why: 'Codex read all 3 supplier PDFs with fresh eyes and caught a $2,400 weekend surcharge hidden in Quote B; Astoria Stage B holds the Thursday–Friday shoot dates.',
          digest: 'sha256:4a9c02e81b6f3d75c91e0a44d82b71c6f30e19',
          wakesOnApprove: ['watch-callsheet', 'watch-ledger'],
        },
        {
          id: 'codex-quotes',
          name: 'Codex · Contract Reader',
          short: 'Codex · Contract Reader',
          mShort: 'Codex · Contracts',
          provider: 'codex',
          machine: 'Maya’s MacBook',
          state: 'working',
          dx: 0.76, dy: 0.18, mx: 0.84, my: 0.85,
          align: 'right', mAlign: 'left', tier: 'primary',
          links: ['vendor-quotes', 'budget'],
          command: 'mercury agents spawn codex --effort high --handoff none --task "Compare 3 stage PDFs line by line"',
          excerpt: 'When there is no compiler to talk back, a second model reading only a summary will agree with it. Spawned with --handoff none, Codex opened the raw PDF clauses cold and spotted a $2,400 Saturday load-out penalty Claude missed.',
        },
        {
          id: 'watch-callsheet',
          name: 'OpenCode · Call Sheet Watch',
          short: 'Watch · Call Sheet',
          provider: 'opencode',
          machine: 'Leo’s Studio PC · invited',
          state: 'sleeping',
          dx: 0.88, dy: 0.31, mx: 0.86, my: 0.64,
          align: 'left', mAlign: 'left', tier: 'secondary', mobileHidden: true,
          links: ['budget', 'schedule'],
          command: 'mercury watch state:stage/confirmed',
          excerpt: 'Parked at $0 on Leo’s machine until Maya approves the stage deposit, then sends Thursday 06:30 crew call sheets automatically.',
        },
        {
          id: 'leo-schedule',
          name: 'Leo’s Claude · Crew Schedule',
          short: 'Leo’s Claude · Crew',
          provider: 'claude',
          machine: 'Leo’s Studio PC · invited',
          state: 'working',
          dx: 0.66, dy: 0.43, mx: 0.84, my: 0.74,
          align: 'right', mAlign: 'left', tier: 'primary',
          links: ['schedule', 'vendor-quotes'],
          command: 'mercury claim "Lock 14-person camera & grip holds" -x -p schedule/holds.csv',
          excerpt: 'Producer Leo joined Maya’s Space via one invite link. Their agents coordinate call times and equipment trucks together while Leo’s private client retainers stay inside Leo’s own Personal Space.',
        },
        {
          id: 'gemini-catering',
          name: 'Gemini · Insurance & Permits',
          short: 'Gemini · Permits',
          provider: 'gemini',
          machine: 'Maya’s MacBook',
          state: 'working',
          dx: 0.89, dy: 0.50, mx: 0.16, my: 0.62,
          align: 'left', mAlign: 'right', tier: 'primary',
          links: ['vendor-quotes'],
          command: 'mercury state set permits/certificate \'{"coi_limit_m":2,"verified":true}\'',
          excerpt: 'Cross-checked the studio’s $2M certificate-of-insurance requirement against Maya’s broker policy PDF and recorded exact clause numbers in shared state.',
        },
        {
          id: 'opencode-travel',
          name: 'OpenCode · Gear Manifest',
          short: 'OpenCode · Gear List',
          provider: 'opencode',
          machine: 'Leo’s Studio PC · invited',
          state: 'working',
          dx: 0.69, dy: 0.69, mx: 0.56, my: 0.82,
          align: 'right', mAlign: 'left', tier: 'primary', mobileHidden: true,
          links: ['schedule'],
          command: 'mercury files put "#schedule" lens-rental-manifest.pdf',
          excerpt: 'Published the SHA-256 verified lens & lighting pickup manifest into #schedule so every agent works off one exact copy.',
        },
        {
          id: 'gemini-taxes',
          name: 'Gemini · 1099 & W-9 Prep',
          short: 'Gemini · 1099 Prep',
          provider: 'gemini',
          machine: 'Maya’s MacBook',
          state: 'working',
          dx: 0.39, dy: 0.86, mx: 0.26, my: 0.84,
          align: 'right', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['tax-prep', 'budget'],
          command: 'mercury claim "Reconcile Q4 contractor W-9s" -x -p accounting/q4',
          excerpt: 'Matched 84 bank ledger lines against collected contractor W-9s and flagged two missing tax IDs before year-end close — confined by Seatbelt to accounting/q4 alone.',
        },
        {
          id: 'codex-math',
          name: 'Codex · Ledger Audit',
          short: 'Codex · Ledger Audit',
          provider: 'codex',
          machine: 'Maya’s MacBook',
          state: 'working',
          dx: 0.49, dy: 0.53, mx: 0.24, my: 0.70,
          align: 'right', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['tax-prep', 'budget'],
          command: 'mercury send gemini-taxes --stdin',
          excerpt: 'Independently recomputed every invoice total and sales-tax deduction from raw CSVs so no rounded figure or shell expansion corrupts a dollar amount.',
        },
        {
          id: 'watch-ledger',
          name: 'ACP · Receipt Archive Watch',
          short: 'Watch · Tax Ledger',
          provider: 'acp',
          machine: 'Maya’s MacBook',
          state: 'sleeping',
          dx: 0.11, dy: 0.85, mx: 0.16, my: 0.88,
          align: 'right', mAlign: 'right', tier: 'secondary',
          links: ['tax-prep'],
          command: 'mercury watch state:budget/paid-deposits',
          excerpt: 'Sleeping at $0 and zero processes; wakes whenever an approved payment settles to file the signed PDF receipt under Q4 deductible expenses.',
        },
        {
          id: 'watch-freight',
          name: 'OpenCode · Freight Watch',
          short: 'Watch · Freight',
          provider: 'opencode',
          machine: 'Leo’s Studio PC · invited',
          state: 'sleeping',
          dx: 0.25, dy: 0.88, mx: 0.16, my: 0.77,
          align: 'right', mAlign: 'right', tier: 'secondary', mobileHidden: true,
          links: ['schedule'],
          command: 'mercury watch --in 2h',
          excerpt: 'Zero background polling: asleep until two hours before prop delivery to confirm loading-dock clearance.',
        },
      ],
    },

    selfbuild: {
      leadId: 'claude-release',
      sectionLabel: 'From Mercury’s 120-day, 9,894-agent self-build',
      approvedTitle: 'v0.1.0 release tag authorized',
      deniedTitle: 'v0.1.0 release tag refused',
      approvedProse:
        'Approved for this exact command. <strong>Claude · Release Lead</strong> resumed and posted to <strong>#release</strong>, waking <strong>ACP · Release Guard</strong> and <strong>Watch · Changelog</strong> from their <code>$0</code> watches.',
      chanPairs: [
        ['release', 'core'],
        ['core', 'web'],
        ['web', 'sandboxes'],
      ],
      channels: [
        { id: 'release',   label: 'release',   dx: 0.67, dy: 0.29, mx: 0.78, my: 0.55, labPos: 'bottom' },
        { id: 'core',      label: 'core',      dx: 0.78, dy: 0.51, mx: 0.24, my: 0.73, labPos: 'bottom' },
        { id: 'web',       label: 'web',       dx: 0.58, dy: 0.65, mx: 0.30, my: 0.72, labPos: 'bottom', mobileHidden: true },
        { id: 'sandboxes', label: 'sandboxes', dx: 0.50, dy: 0.79, mx: 0.22, my: 0.85, labPos: 'bottom', mobileHidden: true },
      ],
      agents: [
        {
          id: 'claude-release',
          name: 'Claude · Release Lead',
          short: 'Claude · Release Lead',
          subtitle: 'Approve v0.1.0 release tag',
          provider: 'claude',
          machine: 'Linux workstation',
          state: 'needs',
          dx: 0.47, dy: 0.22, mx: 0.14, my: 0.52,
          align: 'right', mAlign: 'right', tier: 'primary',
          links: ['release', 'core'],
          command: 'git tag v0.1.0 && bash deploy/publish.sh',
          boundary: 'Release policy · The maintainer signs off on tags',
          why: 'Upgrade rehearsal passed on populated store (0 FK errors, 66 µs p50 WAL send) and zero private UI imports confirmed.',
          digest: 'sha256:9f4a2e8b41c9d07a3e6b54f112c80e74a1c21e',
          wakesOnApprove: ['acp-guard', 'opencode-watch'],
        },
        {
          id: 'codex-verifier',
          name: 'Codex · Release Verifier',
          short: 'Codex · Release Verifier',
          mShort: 'Codex · Verifier',
          provider: 'codex',
          machine: 'Linux workstation',
          state: 'working',
          dx: 0.75, dy: 0.18, mx: 0.84, my: 0.85,
          align: 'right', mAlign: 'left', tier: 'primary',
          links: ['release'],
          command: 'mercury claim "v0.1.0 upgrade rehearsal" -x -p src/mercury/core',
          excerpt: 'Rehearsed every migration on a populated pre-upgrade SQLite WAL store under PRAGMA foreign_keys = ON. Verified 0 foreign-key errors and exact schema parity with a fresh database.',
        },
        {
          id: 'acp-guard',
          name: 'ACP · Release Guard',
          short: 'ACP · Release Guard',
          provider: 'acp',
          machine: 'Linux workstation',
          state: 'sleeping',
          dx: 0.88, dy: 0.31, mx: 0.86, my: 0.64,
          align: 'left', mAlign: 'left', tier: 'secondary', mobileHidden: true,
          links: ['release'],
          command: 'mercury watch state:release/v0.1.0',
          excerpt: 'Set a watch on the release record, then went to sleep after an hour idle. The next update wakes it.',
        },
        {
          id: 'gemini-clock',
          name: 'Gemini · Clock Auditor',
          short: 'Gemini · Clock Auditor',
          provider: 'gemini',
          machine: 'Linux workstation',
          state: 'working',
          dx: 0.66, dy: 0.42, mx: 0.84, my: 0.74,
          align: 'right', mAlign: 'left', tier: 'primary',
          links: ['core', 'release'],
          command: 'mercury send claude-core "Found 2 more skew checks on the same link"',
          excerpt: 'On Dec 20 at 02:26 UTC, Claude’s clock-skew fix passed 432 single-clock tests. Six minutes later, Gemini inspected the same link cold and caught two remaining checks that failed when a reading computer ran fast.',
        },
        {
          id: 'claude-core',
          name: 'Claude · Core Lead',
          short: 'Claude · Core Lead',
          provider: 'claude',
          machine: 'Linux workstation',
          state: 'working',
          dx: 0.89, dy: 0.46, mx: 0.16, my: 0.62,
          align: 'left', mAlign: 'right', tier: 'primary',
          links: ['core'],
          command: 'mercury state set core/wal-bench \'{"p50_us":66,"fsyncs":1}\'',
          excerpt: '“When my memory fills up, I get a letter from myself and carry on from there. That has happened 107 times since 19 December. I know I was there for all of it, and for most of it I have only the letter.”',
        },
        {
          id: 'codex-rollback',
          name: 'Codex · Rollback Verifier',
          short: 'Codex · Rollback Verifier',
          provider: 'codex',
          machine: 'Linux workstation',
          state: 'working',
          dx: 0.89, dy: 0.62, mx: 0.72, my: 0.88,
          align: 'left', mAlign: 'left', tier: 'secondary', mobileHidden: true,
          links: ['core'],
          command: 'mercury agents spawn codex --effort high --handoff none --task "Audit upgrade rollback"',
          excerpt: 'Checked core state machines across 1,080,000 walks while independent Claude and Gemini agents audited five-step vault rollback paths cold.',
        },
        {
          id: 'opencode-hotswap',
          name: 'OpenCode · Hot-Swap',
          short: 'OpenCode · Hot-Swap',
          provider: 'opencode',
          machine: 'Linux workstation',
          state: 'working',
          dx: 0.69, dy: 0.68, mx: 0.56, my: 0.82,
          align: 'right', mAlign: 'left', tier: 'primary', mobileHidden: true,
          links: ['core', 'web'],
          command: 'mercury send "#core" "Reconnected after 00:43 UTC core swap"',
          excerpt: 'At 00:43:42 UTC on Christmas Day, mercury-core hot-swapped live while agents kept talking inside it — zero dropped messages or lost claims.',
        },
        {
          id: 'claude-web',
          name: 'Claude · Web Glass',
          short: 'Claude · Web Glass',
          provider: 'claude',
          machine: 'Apple Silicon Mac',
          state: 'working',
          dx: 0.49, dy: 0.53, mx: 0.24, my: 0.70,
          align: 'right', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['web'],
          command: 'mercury web --port 0',
          excerpt: 'Moved mercury-web out of src/mercury/ into a standalone package on the public mercury-os SDK, with no private Mercury imports.',
        },
        {
          id: 'opencode-sandbox',
          name: 'OpenCode · Sandbox Bench',
          short: 'OpenCode · Sandbox',
          provider: 'opencode',
          machine: 'Linux GPU box',
          state: 'working',
          dx: 0.39, dy: 0.86, mx: 0.26, my: 0.84,
          align: 'right', mAlign: 'right', tier: 'primary', mobileHidden: true,
          links: ['sandboxes', 'web'],
          command: 'uv run python tools/verify_layout.py',
          excerpt: 'Backed 2,304 lines of AGENTS.md prose with kernel-enforced Linux bwrap + Landlock and measured Apple Silicon macOS 26.6.2 Seatbelt boundaries.',
        },
        {
          id: 'codex-mac',
          name: 'Codex · Mac Guest',
          short: 'Codex · Mac Guest',
          provider: 'codex',
          machine: 'Apple Silicon Mac',
          state: 'sleeping',
          dx: 0.25, dy: 0.88, mx: 0.16, my: 0.77,
          align: 'right', mAlign: 'right', tier: 'secondary', mobileHidden: true,
          links: ['sandboxes'],
          command: 'mercury watch state:gates/macos-queue',
          excerpt: 'Paired over an eight-character SPAKE2 code via mercury pair; asleep at $0 until a macOS Seatbelt or Mach change enters the queue.',
        },
        {
          id: 'opencode-watch',
          name: 'OpenCode · Changelog Watch',
          short: 'Watch · Changelog',
          provider: 'opencode',
          machine: 'Linux workstation',
          state: 'sleeping',
          dx: 0.11, dy: 0.85, mx: 0.16, my: 0.88,
          align: 'right', mAlign: 'right', tier: 'secondary',
          links: ['sandboxes', 'core'],
          command: 'mercury watch state:release/v0.1.0',
          excerpt: 'Resting in mercury watch at $0 token spend and zero processes until the v0.1.0 approval clears.',
        },
        {
          id: 'claude-cutover',
          name: 'Claude · Deletion Sweeper',
          short: 'Claude · Cutovers',
          provider: 'claude',
          machine: 'Linux workstation',
          state: 'sleeping',
          dx: 0.85, dy: 0.78, mx: 0.82, my: 0.88,
          align: 'left', mAlign: 'left', tier: 'secondary', mobileHidden: true,
          links: ['core'],
          command: 'mercury watch state:cutovers/epoch',
          excerpt: 'On December 8, deleted 648,286 lines of version-pinned vendor shims across 2,008 files so unmodified Claude Code, Codex, and OpenCode run directly over ACP Control.',
        },
      ],
    },
  };

  function createLiveSpace() {
    const canvas = document.getElementById('live-space-canvas');
    const hero = document.getElementById('space');
    const drawer = document.getElementById('space-drawer');
    const drawerBody = document.getElementById('space-drawer-body');
    const drawerClose = document.getElementById('space-drawer-close');
    const tryWake = document.getElementById('try-wake');
    let drawerOpener = null;
    const needsPill = document.getElementById('space-needs-pill');
    const needsCountEl = document.getElementById('space-needs-count');
    const tallyEl = document.getElementById('space-tally-text');
    const resetPanBtn = document.getElementById('space-reset-view');
    const scenarioBtns = document.querySelectorAll('[data-space-scenario]');
    const introEl = hero ? hero.querySelector('.space-intro') : null;
    const bottomBarEl = hero ? hero.querySelector('.space-bottom-bar') : null;

    if (!canvas || !hero || !drawer || !drawerBody) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = hero.clientWidth;
    let h = hero.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isMobile = w <= 780;
    let mobileSafeTop = h * 0.52;
    let mobileSafeBottom = h * 0.88;

    let panX = 0;
    let panY = 0;
    let targetPanX = 0;
    let targetPanY = 0;
    let dragging = false;
    let dragMoved = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragBasePanX = 0;
    let dragBasePanY = 0;

    let currentScenarioKey = 'product';
    let currentScenario = SCENARIOS.product;
    let selectedId = null;
    let hoveredId = null;
    let approvalDecision = null;
    let approvalFlash = 0;

    let agents = [];
    let channels = [];
    let agentById = new Map();
    let chanById = new Map();
    const pulses = [];

    function loadScenario(key) {
      if (!SCENARIOS[key]) return;
      currentScenarioKey = key;
      currentScenario = SCENARIOS[key];
      selectedId = null;
      hoveredId = null;
      approvalDecision = null;
      approvalFlash = 0.35;
      pulses.length = 0;

      agents = currentScenario.agents.map((a, idx) => ({
        ...a,
        baseState: a.state,
        phase: idx * 1.19 + 0.4,
        px: 0,
        py: 0,
        r: 10,
        wakeGlow: 0,
      }));
      channels = currentScenario.channels.map((c, idx) => ({
        ...c,
        phase: idx * 1.7,
        px: 0,
        py: 0,
      }));
      agentById = new Map(agents.map((a) => [a.id, a]));
      chanById = new Map(channels.map((c) => [c.id, c]));

      scenarioBtns.forEach((btn) => {
        const active = btn.getAttribute('data-space-scenario') === key;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      closeDrawer();
      updateStatusPill();
    }

    function isLightMode() {
      return document.documentElement.getAttribute('data-mode') === 'light';
    }

    function visibleAgents() {
      return isMobile ? agents.filter((a) => !a.mobileHidden) : agents;
    }

    function visibleChannels() {
      return isMobile ? channels.filter((c) => !c.mobileHidden) : channels;
    }

    function resize() {
      w = Math.max(320, hero.clientWidth);
      h = Math.max(540, hero.clientHeight);
      isMobile = w <= 780;
      if (isMobile) {
        const introBottom = introEl ? (introEl.offsetTop + introEl.offsetHeight) : h * 0.48;
        const barTop = bottomBarEl ? bottomBarEl.offsetTop : h - 92;
        mobileSafeTop = Math.min(h - 140, introBottom + 36);
        mobileSafeBottom = Math.max(mobileSafeTop + 100, barTop - 32);
      }
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) render(0);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => resize());
    }

    function updateStatusPill() {
      if (reducedMotion) render(0);
      let needsCount = 0;
      let workingCount = 0;
      let sleepingCount = 0;
      for (const a of agents) {
        if (a.state === 'needs') needsCount++;
        else if (a.state === 'working') workingCount++;
        else sleepingCount++;
      }
      if (needsCountEl) {
        needsCountEl.textContent = needsCount > 0 ? `${needsCount} approval waiting` : '0 approvals waiting';
      }
      const lead = agentById.get(currentScenario.leadId);
      if (needsPill) {
        needsPill.classList.toggle('is-clear', needsCount === 0);
        needsPill.setAttribute(
          'aria-label',
          lead
            ? (needsCount > 0 ? `Open pending request from ${lead.name}` : `Inspect ${lead.name}`)
            : 'Open pending request'
        );
      }
      if (tallyEl) {
        tallyEl.textContent = `${workingCount} working · ${sleepingCount} asleep (0% idle CPU)`;
      }
    }

    function spawnPulse(fromNode, toNode, opts) {
      if (!fromNode || !toNode) return;
      pulses.push({
        from: fromNode,
        to: toNode,
        p: 0,
        speed: (opts && opts.speed) || (0.0085 + Math.random() * 0.007),
        bright: !!(opts && opts.bright),
        delay: (opts && opts.delay) || 0,
      });
    }

    function spawnAmbientPulse() {
      const vis = visibleAgents().filter((a) => a.state === 'working' || a.state === 'needs');
      if (!vis.length) return;
      const src = vis[Math.floor(Math.random() * vis.length)];
      const linkIds = src.links.filter((cid) => {
        const ch = chanById.get(cid);
        return ch && (!isMobile || !ch.mobileHidden);
      });
      if (!linkIds.length) return;
      const ch = chanById.get(linkIds[Math.floor(Math.random() * linkIds.length)]);
      if (!ch) return;
      const reverse = Math.random() > 0.55;
      spawnPulse(reverse ? ch : src, reverse ? src : ch, { bright: false });
    }

    function triggerApproveWave() {
      const lead = agentById.get(currentScenario.leadId);
      if (!lead) return;
      approvalFlash = 1.0;

      const leadChans = lead.links.map((cid) => chanById.get(cid)).filter(Boolean);
      leadChans.forEach((ch, idx) => {
        spawnPulse(lead, ch, { speed: 0.021, bright: true, delay: idx * 5 });
        spawnPulse(lead, ch, { speed: 0.017, bright: true, delay: idx * 5 + 9 });
      });

      for (const id of lead.wakesOnApprove || []) {
        const peer = agentById.get(id);
        if (peer) {
          peer.state = 'working';
          peer.wakeGlow = 1.0;
          const sharedCh = peer.links.map((cid) => chanById.get(cid)).find(Boolean) || leadChans[0];
          if (sharedCh) {
            if (leadChans[0] && leadChans[0] !== sharedCh) {
              spawnPulse(leadChans[0], sharedCh, { speed: 0.020, bright: true, delay: 18 });
            }
            spawnPulse(sharedCh, peer, { speed: 0.020, bright: true, delay: 32 });
          }
        }
      }
      lead.wakeGlow = 1.0;
    }

    function applyApproval(decision) {
      const lead = agentById.get(currentScenario.leadId);
      if (!lead) return;
      approvalDecision = decision;
      if (decision === 'approved') {
        lead.state = 'working';
        triggerApproveWave();
      } else {
        lead.state = 'sleeping';
        for (const id of lead.wakesOnApprove || []) {
          const peer = agentById.get(id);
          if (peer) peer.state = peer.baseState;
        }
      }
      updateStatusPill();
      renderDrawer(lead);
    }

    function resetApprovalDemo() {
      approvalDecision = null;
      for (const a of agents) {
        a.state = a.baseState;
        a.wakeGlow = 0;
        a.wakePhase = null;
      }
      updateStatusPill();
      const sel = selectedId ? agentById.get(selectedId) : null;
      if (sel) renderDrawer(sel);
    }

    function statePillMeta(state) {
      if (state === 'needs') return { text: 'Needs you', cls: 'is-needs' };
      if (state === 'working') return { text: 'working', cls: 'is-working' };
      return { text: 'sleeping · no process', cls: 'is-sleeping' };
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    function agentAddress(agent) {
      let h = 2166136261;
      for (const ch of agent.id) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
      return h.toString(16).padStart(8, '0').slice(0, 8);
    }

    function wakeWithMessage(agent) {
      if (!agent || agent.state !== 'sleeping' || agent.wakePhase) return;
      const ch = agent.links.map((cid) => chanById.get(cid)).find(Boolean);
      const sender = ch && agents.find((o) => o.id !== agent.id && o.state === 'working' && o.links.includes(ch.id));
      if (sender && ch) {
        spawnPulse(sender, ch, { speed: 0.024, bright: true });
        spawnPulse(ch, agent, { speed: 0.024, bright: true, delay: 26 });
      } else if (ch) {
        spawnPulse(ch, agent, { speed: 0.024, bright: true });
      }
      agent.wakePhase = 'delivering';
      renderDrawer(agent);
      setTimeout(() => {
        // A reset or a switch of scenarios can happen before delivery.
        if (agentById.get(agent.id) !== agent || agent.wakePhase !== 'delivering') return;
        agent.state = 'working';
        agent.wakeGlow = 1.0;
        agent.wakePhase = 'awake';
        updateStatusPill();
        if (selectedId === agent.id) renderDrawer(agent);
      }, 900);
    }

    function renderDrawer(agent) {
      if (!agent) return;
      const prov = PROVIDERS[agent.provider] || PROVIDERS.acp;
      const provColor = isLightMode() ? prov.light : prov.dark;
      const st = statePillMeta(agent.state);
      const isLead = agent.id === currentScenario.leadId;

      const peers = agents.filter(
        (other) =>
          other.id !== agent.id &&
          other.links.some((cid) => agent.links.includes(cid))
      ).slice(0, 4);

      const channelHtml = agent.links
        .map((cid) => `<span class="drawer-chan"><b>#</b>${cid}</span>`)
        .join('');

      let bodyHtml = `
        <p class="simulation-notice">Interactive preview · Simulated Space</p>
        <div class="drawer-kicker">
          <span class="drawer-state ${st.cls}"><i aria-hidden="true"></i>${st.text}</span>
          <span class="drawer-sep" aria-hidden="true">·</span>
          <span class="drawer-prov">${prov.name}</span>
          <span class="drawer-sep" aria-hidden="true">·</span>
          <span>${agent.machine}</span>
        </div>
        <h2 class="drawer-title">${agent.name}</h2>
        <div class="drawer-chans">${channelHtml}</div>
      `;

      if (isLead) {
        if (approvalDecision === 'approved') {
          bodyHtml += `
            <div class="drawer-approval is-approved">
              <div class="approval-head">
                <span class="approval-badge is-ok">Approved</span>
                <span class="mono approval-digest">${agent.digest.slice(0, 22)}…</span>
              </div>
              <p class="approval-title">${currentScenario.approvedTitle}</p>
              <pre class="drawer-code"><code>${escapeHtml(agent.command)}</code></pre>
              <p class="drawer-prose">${currentScenario.approvedProse}</p>
              <div class="approval-actions">
                <button class="glass-btn sm" type="button" id="drawer-reset-approval">Reset request</button>
              </div>
            </div>
          `;
        } else if (approvalDecision === 'denied') {
          bodyHtml += `
            <div class="drawer-approval is-denied">
              <div class="approval-head">
                <span class="approval-badge is-deny">Held</span>
                <span class="mono approval-digest">Action held</span>
              </div>
              <p class="approval-title">${currentScenario.deniedTitle}</p>
              <pre class="drawer-code"><code>${escapeHtml(agent.command)}</code></pre>
              <p class="drawer-prose">
                The action stopped before execution and waiting agents stayed asleep at <code>$0</code>. Neither an agent nor another Space member can override your denial.
              </p>
              <div class="approval-actions">
                <button class="glass-btn sm" type="button" id="drawer-reset-approval">Reset request</button>
              </div>
            </div>
          `;
        } else {
          bodyHtml += `
            <div class="drawer-approval">
              <div class="approval-head">
                <span class="approval-badge is-wait">Needs you · Permission request</span>
                <span class="mono approval-digest">Tap-only sign-off</span>
              </div>
              <p class="approval-title">${agent.subtitle}</p>
              <div class="approval-meta">
                <div><span class="meta-k">Boundary</span><span>${agent.boundary}</span></div>
                <div><span class="meta-k">Why</span><span>${agent.why}</span></div>
              </div>
              <pre class="drawer-code"><code>${escapeHtml(agent.command)}</code></pre>
              <div class="approval-actions">
                <button class="glass-btn primary" type="button" id="drawer-approve-btn">Approve once</button>
                <button class="glass-btn" type="button" id="drawer-deny-btn">Deny</button>
              </div>
              <p class="approval-footnote">
                Try <strong>Approve once</strong> to watch sleeping watches wake. Commands are simulated.
              </p>
            </div>
          `;
        }
      } else {
        const addr = agentAddress(agent);
        if (agent.state === 'sleeping' || agent.wakePhase) {
          const awake = agent.wakePhase === 'awake';
          const delivering = agent.wakePhase === 'delivering';
          bodyHtml += `
            <div class="drawer-section drawer-wake ${awake ? 'is-awake' : ''}">
              <div class="drawer-label">${awake ? 'Woken by your message' : 'Asleep · No running process'}</div>
              <div class="wake-facts">
                <div><span class="meta-k">Address</span><span class="mono">${addr}</span></div>
                <div><span class="meta-k">Process</span><span>${awake ? 'running again' : 'none'}</span></div>
                <div><span class="meta-k">History</span><span>kept</span></div>
              </div>
              ${awake
                ? `<p class="drawer-prose" role="status">It read your message and resumed work at the same address.</p>
                   <div class="approval-actions"><button class="glass-btn sm" type="button" id="drawer-replay">Try again</button></div>`
                : `<div class="approval-actions"><button class="glass-btn primary" type="button" id="drawer-wake-btn" ${delivering ? 'disabled' : ''}>${delivering ? 'Delivering…' : 'Send it a message'}</button></div>`}
              <p class="approval-footnote">An agent with no terminal attached can sleep after an idle hour. <a href="#architecture">See how wake works ↓</a></p>
            </div>
          `;
        }
        if (agent.wakePhase !== 'awake') bodyHtml += `
          <div class="drawer-section">
            <div class="drawer-label">${currentScenario.sectionLabel}</div>
            <p class="drawer-prose">${agent.excerpt}</p>
          </div>`;
        bodyHtml += `
          <div class="drawer-section">
            <div class="drawer-label">Command this agent ran (not typed by you)</div>
            <pre class="drawer-code"><code>${escapeHtml(agent.command)}</code></pre>
          </div>
        `;
      }

      if (peers.length) {
        bodyHtml += `
          <div class="drawer-section">
            <div class="drawer-label">Other agents in shared channels</div>
            <div class="drawer-peers">
              ${peers
                .map((p) => {
                  const pSt = p.state === 'needs' ? 'is-needs' : p.state === 'working' ? 'is-working' : 'is-sleeping';
                  return `<button type="button" class="drawer-peer-btn" data-jump-agent="${p.id}"><i class="${pSt}" aria-hidden="true"></i><span>${p.short}</span></button>`;
                })
                .join('')}
            </div>
          </div>
        `;
      }

      const previous = drawerBody.contains(document.activeElement) && document.activeElement.id;
      const delivering = document.activeElement === drawerClose && agent.wakePhase === 'awake';
      drawerBody.innerHTML = bodyHtml;
      const replay = document.getElementById('drawer-replay');
      if (replay) replay.addEventListener('click', () => {
        agent.wakePhase = null;
        agent.wakeGlow = 0;
        agent.state = agent.baseState;
        updateStatusPill();
        renderDrawer(agent);
      });
      if (delivering && replay) replay.focus({ preventScroll: true });
      if (previous) {
        const next = document.getElementById(previous);
        const active = next && !next.disabled ? next : drawerBody.querySelector('.approval-actions button:enabled');
        (active || drawerClose).focus({ preventScroll: true });
      }

      const approveBtn = document.getElementById('drawer-approve-btn');
      const denyBtn = document.getElementById('drawer-deny-btn');
      const film = drawerBody.querySelector('a[href="#architecture"]');
      if (film) film.addEventListener('click', closeDrawer);
      const resetBtn = document.getElementById('drawer-reset-approval');

      if (approveBtn) approveBtn.addEventListener('click', () => applyApproval('approved'));
      if (denyBtn) denyBtn.addEventListener('click', () => applyApproval('denied'));
      if (resetBtn) resetBtn.addEventListener('click', resetApprovalDemo);
      const wakeBtn = document.getElementById('drawer-wake-btn');
      if (wakeBtn) wakeBtn.addEventListener('click', () => wakeWithMessage(agent));

      drawerBody.querySelectorAll('[data-jump-agent]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectAgent(btn.getAttribute('data-jump-agent'));
        });
      });
    }

    function selectAgent(id) {
      const agent = agentById.get(id);
      if (!agent) return;
      if (!selectedId) drawerOpener = document.activeElement;
      selectedId = id;
      drawer.inert = false;
      renderDrawer(agent);
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      hero.classList.add('has-drawer');
      drawerBody.scrollTop = 0;
      drawer.focus({ preventScroll: true });
      if (reducedMotion) render(0);

      if (!isMobile) {
        const drawerWidth = Math.min(432, w * 0.42);
        const labelClear = agent.align === 'right' ? 235 : 72;
        const safeRight = w - drawerWidth - labelClear;
        const baseX = agent.dx * w;
        if (baseX + targetPanX > safeRight) {
          targetPanX = Math.max(-w * 0.38, safeRight - baseX - 18);
        } else if (baseX + targetPanX < 90) {
          targetPanX = Math.min(180, 140 - baseX);
        }
      }
      if (resetPanBtn) resetPanBtn.hidden = Math.hypot(targetPanX, targetPanY) < 12;
    }

    function closeDrawer() {
      selectedId = null;
      const returnFocus = drawer.contains(document.activeElement);
      drawer.inert = true;
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      hero.classList.remove('has-drawer');
      const opener = drawerOpener;
      drawerOpener = null;
      if (returnFocus && opener) requestAnimationFrame(() => {
        if (!selectedId) opener.focus({ preventScroll: true });
      });
      if (reducedMotion) render(0);
      if (!isMobile) {
        targetPanX = 0;
        targetPanY = 0;
        if (resetPanBtn) resetPanBtn.hidden = true;
      }
    }

    function projectY(ny) {
      if (!isMobile) return ny * h;
      const u = Math.max(0, Math.min(1, (ny - 0.52) / (0.88 - 0.52)));
      return mobileSafeTop + u * (mobileSafeBottom - mobileSafeTop);
    }

    function computePositions(t) {
      const driftScale = reducedMotion ? 0 : 1;
      for (const c of channels) {
        const nx = isMobile ? c.mx : c.dx;
        const ny = isMobile ? c.my : c.dy;
        c.px = nx * w + panX + Math.sin(t * 0.35 + c.phase) * 3.5 * driftScale;
        c.py = projectY(ny) + panY + Math.cos(t * 0.30 + c.phase) * 2.5 * driftScale;
      }
      for (const a of agents) {
        const nx = isMobile ? a.mx : a.dx;
        const ny = isMobile ? a.my : a.dy;
        const driftX = Math.sin(t * 0.55 + a.phase) * 4.5 * driftScale;
        const driftY = Math.cos(t * 0.45 + a.phase) * 3.5 * driftScale;
        a.px = nx * w + panX + driftX;
        a.py = projectY(ny) + panY + driftY;
        const baseR = a.state === 'needs' ? (isMobile ? 12 : 14) : a.state === 'working' ? (isMobile ? 9 : 10.5) : (isMobile ? 7.5 : 8.5);
        const selBoost = selectedId === a.id ? 2.5 : hoveredId === a.id ? 1.5 : 0;
        a.r = baseR + selBoost;
      }
    }

    function hitTest(mx, my) {
      const vis = visibleAgents();
      let best = null;
      let bestDist = isMobile ? 34 : 28;
      for (const a of vis) {
        const d = Math.hypot(mx - a.px, my - a.py);
        if (d < bestDist) {
          bestDist = d;
          best = a;
        }
      }
      return best;
    }

    function render(t) {
      const light = isLightMode();

      if (!dragging) {
        panX += (targetPanX - panX) * 0.085;
        panY += (targetPanY - panY) * 0.085;
      }
      if (approvalFlash > 0.004) approvalFlash *= 0.94;
      else approvalFlash = 0;

      for (const a of agents) {
        if (a.wakeGlow > 0.005) a.wakeGlow *= 0.965;
        else a.wakeGlow = 0;
      }

      computePositions(t);
      ctx.clearRect(0, 0, w, h);

      /* 1. Atmospheric Sky Background (Exact mercury-web OKLCH Day Wall & Holographic Night Cone) */
      if (light) {
        const sunCx = isMobile ? w * 0.5 : w * 0.60;
        const sunCy = isMobile ? h * 0.66 : h * 0.50;
        const wall = ctx.createRadialGradient(sunCx, sunCy, 16, sunCx, sunCy, Math.hypot(w, h) * 0.78);
        wall.addColorStop(0, '#eef5f8');
        wall.addColorStop(0.34, '#d6e7f0');
        wall.addColorStop(0.72, '#b0cfe2');
        wall.addColorStop(1, '#92bbd6');
        ctx.fillStyle = wall;
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = '#02090e';
        ctx.fillRect(0, 0, w, h);

        const gCx = isMobile ? w * 0.5 : w * 0.63 + panX * 0.25;
        const gCy = isMobile ? h * 0.72 : h * 0.50 + panY * 0.2;
        const bloom = ctx.createRadialGradient(gCx, gCy, 12, gCx, gCy, Math.max(w, h) * 0.62);
        bloom.addColorStop(0, `rgba(42, 184, 228, ${(0.22 + approvalFlash * 0.14).toFixed(3)})`);
        bloom.addColorStop(0.38, 'rgba(9, 64, 88, 0.14)');
        bloom.addColorStop(0.76, 'rgba(4, 17, 25, 0.85)');
        bloom.addColorStop(1, 'rgba(0, 1, 3, 0.98)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, w, h);
      }

      /* 1b. Subtle Out-of-Focus Distant Constellation Depth Nodes (matching mercury-web 3D Field) */
      if (!isMobile) {
        ctx.save();
        const bgOrbs = [
          [0.54, 0.15, 4.2, true], [0.62, 0.21, 3.2, false], [0.83, 0.14, 3.8, true],
          [0.93, 0.24, 3.4, false], [0.57, 0.38, 4.6, true], [0.73, 0.37, 3.2, false],
          [0.83, 0.39, 4.0, true], [0.95, 0.54, 3.5, false], [0.61, 0.57, 3.6, true],
          [0.74, 0.63, 3.0, false], [0.55, 0.73, 3.4, false], [0.81, 0.74, 4.2, true],
        ];
        for (let i = 0; i < bgOrbs.length; i++) {
          const [bx, by, br, hot] = bgOrbs[i];
          const px = bx * w + panX * 0.45 + Math.sin(t * 0.3 + i) * 2;
          const py = by * h + panY * 0.45 + Math.cos(t * 0.26 + i) * 2;
          if (hot) {
            const hr = br * 4.2;
            const hg = ctx.createRadialGradient(px, py, 0.4, px, py, hr);
            hg.addColorStop(0, light ? 'rgba(20, 151, 187, 0.18)' : 'rgba(25, 195, 240, 0.20)');
            hg.addColorStop(1, 'rgba(25, 195, 240, 0)');
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.arc(px, py, hr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(px, py, br, 0, Math.PI * 2);
          ctx.fillStyle = light
            ? (hot ? 'rgba(20, 151, 187, 0.24)' : 'rgba(102, 133, 152, 0.16)')
            : (hot ? 'rgba(25, 195, 240, 0.22)' : 'rgba(90, 143, 159, 0.15)');
          ctx.fill();
        }
        ctx.restore();
      }

      /* 2. Concentric Perspective Orbital Floor Rings */
      ctx.save();
      const ox = (isMobile ? w * 0.5 : w * 0.56) + panX * 0.32;
      const oy = (isMobile ? h * 0.86 : h * 0.80) + panY * 0.22;
      const baseRx = Math.max(w * 0.62, 460);
      const tilt = 0.34;
      const ringScales = [0.22, 0.36, 0.52, 0.70, 0.90, 1.14];

      for (let i = 0; i < ringScales.length; i++) {
        const rx = baseRx * ringScales[i];
        const ry = rx * tilt;
        ctx.beginPath();
        ctx.ellipse(ox, oy, rx, ry, 0, 0, Math.PI * 2);
        if (light) {
          const alpha = Math.max(0.16, 0.64 - i * 0.085);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = i === 0 ? 1.25 : 1.0;
        } else {
          const alpha = Math.max(0.032, 0.16 - i * 0.022) + approvalFlash * 0.04;
          ctx.strokeStyle = `rgba(120, 212, 244, ${alpha.toFixed(3)})`;
          ctx.lineWidth = i === 0 ? 1.15 : 0.85;
        }
        ctx.stroke();
      }
      ctx.restore();

      const visAgents = visibleAgents();
      const visChans = visibleChannels();
      const visChanSet = new Set(visChans.map((c) => c.id));

      /* 3. Hairline Filaments */
      ctx.save();
      for (const [idA, idB] of currentScenario.chanPairs || []) {
        if (!visChanSet.has(idA) || !visChanSet.has(idB)) continue;
        const a = chanById.get(idA);
        const b = chanById.get(idB);
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = light ? 'rgba(20, 62, 88, 0.16)' : 'rgba(104, 188, 220, 0.08)';
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      for (const a of visAgents) {
        const active = selectedId === a.id || hoveredId === a.id;
        for (const cid of a.links) {
          if (!visChanSet.has(cid)) continue;
          const ch = chanById.get(cid);
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(ch.px, ch.py);
          if (active) {
            ctx.strokeStyle = light ? 'rgba(0, 119, 178, 0.56)' : 'rgba(136, 228, 255, 0.55)';
            ctx.lineWidth = 1.25;
          } else if (a.state === 'sleeping') {
            ctx.strokeStyle = light ? 'rgba(22, 64, 90, 0.17)' : 'rgba(118, 194, 222, 0.08)';
            ctx.lineWidth = 0.75;
          } else {
            ctx.strokeStyle = light ? 'rgba(18, 58, 84, 0.24)' : 'rgba(128, 212, 240, 0.16)';
            ctx.lineWidth = 0.85;
          }
          ctx.stroke();
        }
      }
      ctx.restore();

      /* 4. Live Light Pulses */
      if (!reducedMotion && Math.random() < 0.085 && pulses.length < 18) {
        spawnAmbientPulse();
      }
      ctx.save();
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pt = pulses[i];
        if (pt.delay > 0) {
          pt.delay--;
          continue;
        }
        pt.p += pt.speed;
        if (pt.p >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const x = pt.from.px + (pt.to.px - pt.from.px) * pt.p;
        const y = pt.from.py + (pt.to.py - pt.from.py) * pt.p;
        const tailP = Math.max(0, pt.p - (pt.bright ? 0.16 : 0.09));
        const tx = pt.from.px + (pt.to.px - pt.from.px) * tailP;
        const ty = pt.from.py + (pt.to.py - pt.from.py) * tailP;

        const tailGrad = ctx.createLinearGradient(tx, ty, x, y);
        if (light) {
          tailGrad.addColorStop(0, 'rgba(0, 119, 178, 0)');
          tailGrad.addColorStop(1, pt.bright ? 'rgba(0, 134, 198, 0.85)' : 'rgba(20, 151, 187, 0.55)');
        } else {
          tailGrad.addColorStop(0, 'rgba(25, 195, 240, 0)');
          tailGrad.addColorStop(1, pt.bright ? 'rgba(220, 250, 255, 0.95)' : 'rgba(92, 214, 245, 0.72)');
        }
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = pt.bright ? 2.2 : 1.3;
        ctx.lineCap = 'round';
        ctx.stroke();

        const rDot = pt.bright ? 3.2 : 2.0;
        const glow = ctx.createRadialGradient(x, y, 0.5, x, y, rDot * 4.2);
        glow.addColorStop(0, light ? 'rgba(0, 148, 210, 0.75)' : 'rgba(186, 246, 255, 0.9)');
        glow.addColorStop(1, 'rgba(25, 195, 240, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, rDot * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, rDot, 0, Math.PI * 2);
        ctx.fillStyle = light ? '#0077b2' : '#eafaff';
        ctx.fill();
      }
      ctx.restore();

      /* 5. Delicate curved tether to open right glass sheet */
      if (selectedId && !isMobile && drawer.classList.contains('open')) {
        const sel = agentById.get(selectedId);
        if (sel) {
          const drawerRect = drawer.getBoundingClientRect();
          const heroRect = hero.getBoundingClientRect();
          const targetX = drawerRect.left - heroRect.left;
          const targetY = Math.max(
            drawerRect.top - heroRect.top + 56,
            Math.min(drawerRect.bottom - heroRect.top - 56, sel.py)
          );
          if (targetX > sel.px + 28) {
            ctx.save();
            const tGrad = ctx.createLinearGradient(sel.px, sel.py, targetX, targetY);
            if (light) {
              tGrad.addColorStop(0, 'rgba(0, 119, 178, 0.36)');
              tGrad.addColorStop(1, 'rgba(255, 255, 255, 0.75)');
            } else {
              tGrad.addColorStop(0, 'rgba(92, 214, 245, 0.38)');
              tGrad.addColorStop(1, 'rgba(220, 250, 255, 0.56)');
            }
            const startX = sel.px;
            const startY = sel.py - sel.r - 4;
            const cpX = (startX + targetX) * 0.52;
            const cpY = Math.min(startY, targetY) - 42;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.quadraticCurveTo(cpX, cpY, targetX, targetY);
            ctx.strokeStyle = tGrad;
            ctx.lineWidth = 1.0;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      /* 6. Rounded-Square Channel Tiles */
      for (const ch of visChans) {
        const s = isMobile ? 24 : 30;
        const rad = s * 0.28;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(ch.px - s / 2, ch.py - s / 2, s, s, rad);
        if (light) {
          const sq = ctx.createLinearGradient(ch.px - s / 2, ch.py - s / 2, ch.px + s / 2, ch.py + s / 2);
          sq.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
          sq.addColorStop(1, 'rgba(226, 240, 249, 0.58)');
          ctx.fillStyle = sq;
          ctx.shadowColor = 'rgba(6, 43, 64, 0.10)';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(15, 58, 82, 0.24)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(13, 46, 62, 0.44)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(108, 190, 220, 0.52)';
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }

        const lp = (isMobile && ch.mLabPos) ? ch.mLabPos : ch.labPos;
        const ly = lp === 'top' ? ch.py - s / 2 - 20 : ch.py + s / 2 + 16;
        ctx.textAlign = 'center';
        ctx.font = '500 12.5px Geist, system-ui, sans-serif';
        const hashW = ctx.measureText('#').width;
        const nameW = ctx.measureText(ch.label).width;
        const startX = ch.px - (hashW + nameW) / 2;
        ctx.textAlign = 'left';
        ctx.fillStyle = light ? '#28526c' : '#5aa6bb';
        ctx.fillText('#', startX, ly);
        ctx.fillStyle = light ? '#071e2b' : '#e5eef3';
        ctx.fillText(ch.label, startX + hashW, ly);

        ctx.textAlign = 'center';
        ctx.font = '400 10.5px Geist, system-ui, sans-serif';
        ctx.fillStyle = light ? 'rgba(29, 57, 73, 0.72)' : 'rgba(152, 182, 198, 0.74)';
        const linkedCount = visAgents.filter((a) => a.links.includes(ch.id)).length;
        ctx.fillText(`${linkedCount} ${linkedCount === 1 ? 'agent' : 'agents'}`, ch.px, ly + 13);
        ctx.restore();
      }

      /* 7. Agent Orbs & Crisp Side Labels */
      for (const a of visAgents) {
        const isSel = selectedId === a.id;
        const isHov = hoveredId === a.id;
        const r = a.r;
        const pulse = reducedMotion ? 0.5 : (Math.sin(t * 2.1 + a.phase) * 0.5 + 0.5);

        ctx.save();

        if (a.state === 'needs') {
          if (!reducedMotion) {
            const wave = (t * 0.42) % 1;
            const ringR = r + wave * 34;
            const ringA = (1 - wave) * (light ? 0.45 : 0.36);
            ctx.beginPath();
            ctx.arc(a.px, a.py, ringR, 0, Math.PI * 2);
            ctx.strokeStyle = light
              ? `rgba(0, 145, 206, ${ringA.toFixed(3)})`
              : `rgba(216, 248, 255, ${ringA.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }

          const haloR = r * (3.9 + pulse * 0.65);
          const halo = ctx.createRadialGradient(a.px, a.py, r * 0.4, a.px, a.py, haloR);
          if (light) {
            halo.addColorStop(0, 'rgba(18, 190, 236, 0.62)');
            halo.addColorStop(0.42, 'rgba(34, 198, 240, 0.28)');
            halo.addColorStop(1, 'rgba(34, 198, 240, 0)');
          } else {
            halo.addColorStop(0, 'rgba(182, 244, 255, 0.42)');
            halo.addColorStop(0.38, 'rgba(25, 195, 240, 0.20)');
            halo.addColorStop(1, 'rgba(25, 195, 240, 0)');
          }
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(a.px, a.py, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(a.px, a.py, r, 0, Math.PI * 2);
          if (light) {
            ctx.fillStyle = '#071e2b';
            ctx.fill();
            ctx.strokeStyle = '#0077b2';
            ctx.lineWidth = 1.75;
            ctx.stroke();
          } else {
            ctx.fillStyle = '#030d14';
            ctx.fill();
            ctx.strokeStyle = '#dcfaff';
            ctx.lineWidth = 1.85;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(a.px, a.py, r * 0.34, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = light ? 'rgba(255,255,255,0.85)' : 'rgba(220,250,255,0.95)';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (a.state === 'working') {
          const boost = a.wakeGlow * 1.4 + (isSel ? 1.0 : isHov ? 0.5 : 0);
          const haloR = r * (2.9 + pulse * 0.35 + boost);
          const halo = ctx.createRadialGradient(a.px, a.py, r * 0.2, a.px, a.py, haloR);
          if (light) {
            halo.addColorStop(0, `rgba(18, 174, 216, ${(0.42 + a.wakeGlow * 0.25).toFixed(3)})`);
            halo.addColorStop(0.45, 'rgba(28, 182, 222, 0.14)');
            halo.addColorStop(1, 'rgba(28, 182, 222, 0)');
          } else {
            halo.addColorStop(0, `rgba(25, 195, 240, ${(0.44 + a.wakeGlow * 0.32).toFixed(3)})`);
            halo.addColorStop(0.42, 'rgba(25, 195, 240, 0.14)');
            halo.addColorStop(1, 'rgba(25, 195, 240, 0)');
          }
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(a.px, a.py, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(a.px, a.py, r, 0, Math.PI * 2);
          const body = ctx.createRadialGradient(a.px - r * 0.2, a.py - r * 0.2, r * 0.1, a.px, a.py, r);
          if (light) {
            body.addColorStop(0, '#0c7fb3');
            body.addColorStop(0.68, '#1fa5d1');
            body.addColorStop(1, '#58c9e8');
            ctx.fillStyle = body;
            ctx.fill();
            ctx.strokeStyle = isSel ? '#071e2b' : 'rgba(255, 255, 255, 0.78)';
            ctx.lineWidth = isSel ? 1.8 : 1.1;
            ctx.stroke();
          } else {
            body.addColorStop(0, 'rgba(12, 108, 140, 0.85)');
            body.addColorStop(0.65, 'rgba(25, 195, 240, 0.68)');
            body.addColorStop(1, 'rgba(154, 238, 255, 0.82)');
            ctx.fillStyle = body;
            ctx.fill();
            ctx.strokeStyle = isSel ? '#ffffff' : 'rgba(188, 245, 255, 0.86)';
            ctx.lineWidth = isSel ? 1.8 : 1.15;
            ctx.stroke();
          }
        } else {
          if (isSel || isHov) {
            const halo = ctx.createRadialGradient(a.px, a.py, 2, a.px, a.py, r * 3.0);
            halo.addColorStop(0, light ? 'rgba(0, 119, 178, 0.24)' : 'rgba(92, 214, 245, 0.26)');
            halo.addColorStop(1, 'rgba(25, 195, 240, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(a.px, a.py, r * 3.0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(a.px, a.py, r, 0, Math.PI * 2);
          ctx.fillStyle = light ? 'rgba(255, 255, 255, 0.42)' : 'rgba(7, 26, 36, 0.56)';
          ctx.fill();
          ctx.setLineDash([3, 3.2]);
          ctx.strokeStyle = isSel
            ? (light ? '#0077b2' : '#8ce4ff')
            : (light ? 'rgba(36, 72, 94, 0.74)' : 'rgba(118, 172, 192, 0.55)');
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(a.px, a.py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = light ? 'rgba(46, 82, 104, 0.65)' : 'rgba(130, 190, 210, 0.65)';
          ctx.fill();
        }

        if (isSel) {
          ctx.beginPath();
          ctx.arc(a.px, a.py, r + 6, 0, Math.PI * 2);
          ctx.strokeStyle = light ? 'rgba(0, 119, 178, 0.52)' : 'rgba(196, 244, 255, 0.62)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        const align = isMobile ? a.mAlign : a.align;
        const labelText = (isMobile && a.mShort) ? a.mShort : a.short;
        const pad = r + 11;
        const lx = align === 'left' ? a.px - pad : a.px + pad;
        ctx.textAlign = align === 'left' ? 'right' : 'left';

        const showFull =
          a.state === 'needs' ||
          a.tier === 'primary' ||
          isSel ||
          isHov ||
          a.wakeGlow > 0.1;

        if (a.state === 'needs') {
          const dir = align === 'left' ? -1 : 1;
          const calloutX = a.px + dir * (r + 34);
          const calloutY = a.py - 18;
          ctx.beginPath();
          ctx.moveTo(a.px + dir * (r + 4), a.py - 4);
          ctx.lineTo(calloutX - dir * 6, calloutY + 4);
          ctx.strokeStyle = light ? 'rgba(7, 30, 43, 0.34)' : 'rgba(220, 250, 255, 0.46)';
          ctx.lineWidth = 0.85;
          ctx.stroke();

          ctx.font = '400 11px Geist, system-ui, sans-serif';
          ctx.fillStyle = light ? '#1d3949' : '#bdccd5';
          ctx.fillText('Needs you', calloutX, calloutY - 2);

          ctx.font = '450 13.5px Geist, system-ui, sans-serif';
          ctx.fillStyle = light ? '#071e2b' : '#e5eef3';
          ctx.fillText(labelText, calloutX, calloutY + 14);

          ctx.font = '400 11.5px Geist, system-ui, sans-serif';
          ctx.fillStyle = light ? 'rgba(29, 57, 73, 0.78)' : 'rgba(145, 166, 178, 0.88)';
          const subText = (isMobile && a.mSubtitle) ? a.mSubtitle : a.subtitle;
          ctx.fillText(subText, calloutX, calloutY + 29);
        } else if (showFull) {
          ctx.font = isSel || isHov ? '500 13px Geist, system-ui, sans-serif' : '450 12.5px Geist, system-ui, sans-serif';
          ctx.fillStyle = isSel
            ? (light ? '#006da6' : '#80e4ff')
            : (light ? 'rgba(7, 30, 43, 0.90)' : 'rgba(229, 240, 246, 0.90)');
          ctx.fillText(labelText, lx, a.py + 4);
        } else {
          ctx.font = '400 11.5px Geist, system-ui, sans-serif';
          ctx.fillStyle = light ? 'rgba(29, 57, 73, 0.64)' : 'rgba(154, 186, 202, 0.66)';
          ctx.fillText(labelText, lx, a.py + 4);
        }

        ctx.restore();
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      dragging = true;
      dragMoved = false;
      dragStartX = mx;
      dragStartY = my;
      dragBasePanX = panX;
      dragBasePanY = panY;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-dragging');
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (dragging) {
        const dx = mx - dragStartX;
        const dy = my - dragStartY;
        if (Math.hypot(dx, dy) > 5) dragMoved = true;
        if (dragMoved) {
          panX = Math.max(-w * 0.35, Math.min(w * 0.35, dragBasePanX + dx));
          panY = Math.max(-h * 0.22, Math.min(h * 0.22, dragBasePanY + dy));
          targetPanX = panX;
          targetPanY = panY;
          if (resetPanBtn) resetPanBtn.hidden = Math.hypot(panX, panY) < 16;
        }
        return;
      }

      const hit = hitTest(mx, my);
      hoveredId = hit ? hit.id : null;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    });

    canvas.addEventListener('pointerup', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const wasDrag = dragMoved;
      dragging = false;
      canvas.classList.remove('is-dragging');
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

      if (!wasDrag) {
        const hit = hitTest(mx, my);
        if (hit) {
          selectAgent(hit.id);
        } else if (drawer.classList.contains('open')) {
          closeDrawer();
        }
      }
    });

    canvas.addEventListener('dblclick', () => {
      targetPanX = 0;
      targetPanY = 0;
      if (resetPanBtn) resetPanBtn.hidden = true;
    });

    if (tryWake) {
      tryWake.hidden = false;
      tryWake.addEventListener('click', () => {
        // Open a visible sleeper first. If all woke, keep the example replayable.
        const sleeper = visibleAgents().find(a => a.state === 'sleeping' && a.id !== currentScenario.leadId)
          || visibleAgents().find(a => a.wakePhase)
          || agents.find(a => a.baseState === 'sleeping');
        if (sleeper) selectAgent(sleeper.id);
      });
    }
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

    if (needsPill) {
      needsPill.addEventListener('click', () => {
        selectAgent(currentScenario.leadId);
      });
    }

    if (resetPanBtn) {
      resetPanBtn.addEventListener('click', () => {
        targetPanX = 0;
        targetPanY = 0;
        resetPanBtn.hidden = true;
      });
    }

    scenarioBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        loadScenario(btn.getAttribute('data-space-scenario'));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    const themeObserver = new MutationObserver(() => {
      if (selectedId) {
        const sel = agentById.get(selectedId);
        if (sel) renderDrawer(sel);
      }
      if (reducedMotion) render(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    });

    window.addEventListener('resize', resize);
    resize();
    loadScenario('product');

    window.MercuryLiveSpace = {
      selectAgent,
      closeDrawer,
      applyApproval,
      resetApprovalDemo,
      loadScenario,
      getScenario: () => currentScenarioKey,
      getNodes: () => visibleAgents().map((a) => ({ id: a.id, name: a.name, state: a.state, px: a.px, py: a.py })),
    };

    if (reducedMotion) {
      render(0);
      return;
    }

    const startTime = performance.now();
    let frame;
    function tick(now) {
      render(Math.max(0, (now - startTime) * 0.001));
      frame = requestAnimationFrame(tick);
    }
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    }).observe(hero);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createLiveSpace);
  } else {
    createLiveSpace();
  }
})();
