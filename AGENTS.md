<!-- oystro:begin (managed by oystro init; edit below this block) -->
## Oystro protocol

This project uses the Oystro protocol. The protocol lives in `.oystro/`.

1. Read `.oystro/AGENTS.md` and `.oystro/CONSTITUTION.md` before any action.
2. Read `.oystro/manifest.json` for the init state and the next action. A
   next action is a command name such as `oystro:define`.
3. If `init` is `pending`, finish init before any other command. Read the
   scenario, interview the owner or read the repository, fill the foundation,
   then run `oystro init` and confirm it exits 0.
4. **Primary source — MCP; CLI is fallback only:** Always use Oystro MCP
   tools first for all commands, agent profiles, and templates
   (`oystro_protocol_read`), skills (`oystro_skill_read`), status
   (`oystro_status`), checks (`oystro_check`), and gates
   (`oystro_gate_request`, `oystro_gate_status`, `oystro_gate_verify`) before
   running `oystro:<name>`. Verify at startup that native `oystro_*` MCP
   tools are available; never work around missing MCP by piping `printf ...
   | oystro mcp` or copying `~/.config/oystro/` into `/tmp`. Use CLI fallback
   (`oystro protocol read ...`, `oystro protocol skill ...`, `oystro status`,
   `oystro check`, `oystro gate request` / `sync`) only when MCP is absent
   or lacks a command (`oystro run`, `oystro audit`, `oystro find`,
   `oystro feedback`). If both MCP tools and gateway CLI access are blocked
   by a sandbox, stop and ask the user to register MCP in their client (e.g.
   `codex mcp add oystro ...` or `oystro init --agent codex|opencode`) and
   start a new session. Never inspect local copies or the `oystro` binary
   (`strings`, objdump, etc.).
5. **Work non-stop from Gate 1 to Gate 2 readiness:** Once Gate 1 is
   approved and synced, work continuously through `build`, `run`, `precheck`,
   `review-pre-verify` (Level L), and `verify` across ALL slices until the
   phase is verified and Gate 2 is staged for owner sign-off. Do not pause
   between slices or after build unless genuinely blocked.
6. **Watchdog on build/test commands:** Run ad-hoc dev/test commands via
   `oystro exec --idle-timeout 2m --timeout 10m -- <cmd...>`; never wait
   unboundedly on zero-output hangs (capture `jstack` / `SIGQUIT` diagnostics
   and kill the process group).
7. **Scan-first intake on brownfield / external specs:** Before asking Q&A in
   brownfield or `oystro:define`, scan existing code, tests, docs, and external
   pre-reviewed specs, skip Q&A where already answered, ask only minimum
   gap-closing queries, and keep Gate 1 via batch phase approval
   (`oystro gate request phase --gate 1`).
<!-- oystro:end -->

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
