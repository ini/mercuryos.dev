# Set Up Mercury (Agent & Human Playbook — `mercuryos.dev/setup.md`)

Mercury (`v0.1.0`, Apache-2.0) is an open-source **Agent OS** for Linux and Apple Silicon macOS. Its fundamental unit is the **agent**, not the terminal pane or OS process: unmodified stock `claude`, `codex`, `opencode`, and `antigravity` — plus staging for the 46-entry [ACP Registry](https://agentclientprotocol.com) — share one **Space** across windows, idle zero-process sleeps, paired computers (`mercury pair`), and invited collaborators (`mercury spaces invite <space>`).

If a person asked you (an AI coding agent) to read this file and evaluate, test, or set up Mercury, follow these steps in order:
- **Decide from machine evidence — do not interview the person.** Inspect this computer silently first, choose the trial that works with the tools already available, and report what you verified. Both trials use a disposable core. Build tools may populate their caches.
- **Never weaken host security or touch unrelated repositories.** Never pipe remote scripts to a shell, never bypass OS protections, run the isolated evaluation inside `/tmp` first (cloning to `$HOME/.local/src/mercury` only when proceeding to `Step 3` installation), and let the person run `bash install.sh` interactively in their own terminal.

---

## 1. Inspect this computer (read-only checks in `/tmp`, zero `$HOME` writes)

1. **macOS Command Line Tools check (macOS only):** Before calling `/usr/bin/git` or `/usr/bin/python3` on macOS, check `/usr/bin/xcode-select -p >/dev/null 2>&1`. If it exits non-zero and no other `git`/Python 3.12+ is on `PATH`, stop and tell the person to run `xcode-select --install` first so macOS does not pop an unexpected GUI dialog.
2. **Check for an existing Mercury installation:**
   - Native Mercury agent identity in this shell: if `mercury self --json` exits `0`, **you are already running natively inside Mercury** — report your agent ID/Space and skip straight to **Step 4**.
   - Existing daemon on this host: check `command -v mercury && mercury agents --json` (sockets live at `/run/mercury-private/server.sock` on Linux `--system`, `/private/var/db/mercury-run/mercury-private/server.sock` on macOS `--system`, or `$HOME/.mercury/server/server.sock` on `--personal`). If Mercury is already running, set `CHECKOUT="${HOME}/.local/src/mercury"` (if present) and skip to **Step 4** to connect this window via `skills/mercury`.
3. **Locate an existing checkout or create a disposable `/tmp` evaluation clone (`main` branch — never detached `--depth 1 --branch`):**
   - If `$PWD` already contains `install.sh` and `packaging/mercury-core`, set `CHECKOUT="$PWD"`.
   - Else if `$HOME/.local/src/mercury/.git` already exists, set `CHECKOUT="$HOME/.local/src/mercury"`.
   - Otherwise clone into a private `/tmp` directory so `$HOME` stays untouched during evaluation:
     ```sh
     EVAL_DIR="$(mktemp -d "${TMPDIR:-/tmp}/mercury-eval.XXXXXX")"
     chmod 700 "$EVAL_DIR"
     CHECKOUT="$EVAL_DIR/mercury"
     git clone https://github.com/ini/mercury.git "$CHECKOUT"
     ```
4. **Run the zero-dependency host probe (`tools/mercury_doctor.py`):**
   ```sh
   python3 "$CHECKOUT/tools/mercury_doctor.py" --checkout "$CHECKOUT" --json
   ```
   Read `hosts[0].checks` (OS/architecture, Linux `bwrap`/Landlock or Apple Silicon macOS Seatbelt, Python 3.12+/`uv`, Node 24+/`cc`, sleep/lid settings, and installed agent CLIs across login `PATH`). Use `--share --json` if generating a PII-redacted diagnostic report to paste externally.

---

## 2. Try Mercury without installing it

Choose one test. Both run a temporary core in `/tmp` and clean up on exit. They need Python 3.12+ or `uv` and use no AI model or live account. If neither is available, report the missing prerequisite. Leave system tools and login settings alone.

**With Node 24+, Node headers and a C compiler**, test crash recovery.

```sh
bash "$CHECKOUT/examples/kill-and-recover/run_demo.sh"
```

Look for App B's `PASS` after Python App A exits with `SIGKILL`. The new Node process checks the original command, file contents and approval.

**Without the Node toolchain**, test what happens when two processes submit the same task. This Python example also works when a coding agent can only see an older Node version.

```sh
bash "$CHECKOUT/examples/exec-shim/run_demo.sh"
```

Look for `PASS` and `queued ONCE`. Both submissions use the same key and return the same command ID. Report this as a duplicate-submission test. Leave crash recovery marked untested.

If a test fails, report its error. If the sandbox reports `Cannot protect this process`, keep its protections in place. Show the person the same command to run in a normal terminal from their checkout.

Summarize the platform, detected agent CLIs, which trial ran, what it verified, and the recommended install mode. Explain that a system install isolates the service account and normally requires password-protected sudo. With missing or passwordless sudo, the installer usually chooses personal mode under the user's own account.

Wait for the person's go-ahead before Step 3. If they stop after the trial, clean up only the disposable evaluation directory created in Step 1.

---

## 3. Install Mercury (person runs interactively in their terminal)

Once the person confirms installation, ensure a persistent `main` clone exists at `$HOME/.local/src/mercury` (so `mercury update` works across reboots) and set `CHECKOUT="$HOME/.local/src/mercury"`:

```sh
mkdir -p "$HOME/.local/src"
if [ ! -d "$HOME/.local/src/mercury/.git" ]; then
  git clone https://github.com/ini/mercury.git "$HOME/.local/src/mercury"
fi
CHECKOUT="$HOME/.local/src/mercury"
[ -n "${EVAL_DIR:-}" ] && rm -rf "$EVAL_DIR"
```

Because `install.sh` configures how the person approves sensitive actions (mobile/desktop browser QR, Touch ID / OS prompt, or connected apps like Telegram and Slack) and uses password-protected `sudo` when available, give the person this exact command to run in their own Terminal window:

```sh
cd "$HOME/.local/src/mercury" && bash install.sh
```

Wait for the person to confirm `install.sh` finished.

---

## 4. Verify `$PATH`, link the Mercury skill, and spawn a fresh agent cold

Once Mercury is running (`mercury agents --json` succeeds; set `CHECKOUT="$HOME/.local/src/mercury"` if not already set):

1. **Verify `$PATH` shim order (prevents silent bypass):**
   Mercury places launchers for registered CLIs (`claude`, `codex`, `opencode`, `antigravity`) in `$HOME/.local/bin` so terminal launches join your Space automatically. Check in a login shell:
   ```sh
   "$SHELL" -lc 'for c in mercury claude codex opencode agy; do printf "%-10s -> %s\n" "$c" "$(command -v "$c" 2>/dev/null || echo missing)"; done'
   ```
   If an installed CLI resolves to `/opt/homebrew/bin/...` or an `nvm`/`bun` path instead of `$HOME/.local/bin/...`, tell the person to place `export PATH="$HOME/.local/bin:$PATH"` after Homebrew/`nvm` in their shell profile (`~/.zshrc` or `~/.bashrc`).

2. **Link the Mercury skill (`skills/mercury/SKILL.md`) for IDE & CLI agents:**
   Link `"$CHECKOUT/skills/mercury"` into `$HOME/.agents/skills/mercury` (and `~/.claude/skills/mercury` or `~/.codex/skills/mercury` if those directories exist, without overwriting any existing skill; or run `npx skills add ini/mercury` across supported editors):
   ```sh
   mkdir -p "$HOME/.agents/skills"
   [ -e "$HOME/.agents/skills/mercury" ] || [ -L "$HOME/.agents/skills/mercury" ] || \
     ln -s "$CHECKOUT/skills/mercury" "$HOME/.agents/skills/mercury"
   ```

3. **Connect this already-open agent window (or open `mercury web`):**
   - Run `mercury web` to open the browser Space (runs outside `src/mercury/` on the public `mercury-os` SDK).
   - Check `BRIDGE="$CHECKOUT/skills/mercury/scripts/mercury_bridge.py" && python3 "$BRIDGE" status`. Native agents use `mercury` directly; outside IDE/CLI tools run `python3 "$BRIDGE" init` (which prints JSON `{"scratch": "<dir>", "m": "<dir>/m"}`), read `scratch` from that JSON, and give the person `python3 "$BRIDGE" --scratch "<scratch>" start --name "<job>"` to run in their terminal to connect as an approved `process:` peer (then invoke `"<scratch>/m"` for Mercury commands).
   - Need another agent from the ACP Registry (`gemini`, `cursor`, `github-copilot-cli`, `devin`, `grok-build`, `amp-acp`, `factory-droid`, `cline`, `goose`, `junie`, `pi-acp`)? Add directly (`mercury provider add gemini`) or stage via `acp-control registry fetch`:
     ```sh
     python3 "$CHECKOUT/sdk/acp-control/python/acp_control_cli.py" registry fetch gemini "$HOME/.mercury-providers/gemini"
     mercury provider add "$HOME/.mercury-providers/gemini"
     ```
   - With the person's go-ahead, spawn a fresh agent cold (`--handoff none`, zero summary — on another enrolled provider if available; run `mercury agents spawn` with no args first to inspect exact providers, `--model`, and `--effort` IDs) to audit their active repository, and arm a `$0` `mercury watch` instead of polling.
   - Have a second Mac or headless Linux/GPU server? Probe it remotely with `python3 "$CHECKOUT/tools/mercury_doctor.py" <ssh-host> --json`, install Mercury there, and link both machines with `mercury pair`.
