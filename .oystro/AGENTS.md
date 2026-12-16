# Agent Instructions

This project uses the Oystro file protocol, in `.oystro/`. This file is short on purpose: it points to
everything else. Read a file when the step needs it, not before.

## Session start

**Primary source — MCP; CLI is fallback only:** Use Oystro MCP tools first for all protocol assets (`commands/*`, `agents/*`, `templates/*`), gateway skills, status, Gate 1 preview checks, and gate requests/syncs. Fall back to the `oystro` CLI only when no MCP server is available or for commands MCP does not expose (such as `oystro run`, `oystro audit`, `oystro find`, or `oystro feedback`).

1. Verify at startup that native `oystro_*` MCP tools (`oystro_status`, `oystro_skill_read`, `oystro_check`, `oystro_gate_request`) are exposed by your runtime, then call `oystro_status` via MCP (CLI fallback: `oystro status`). Never work around missing MCP or sandbox restrictions by piping `printf ... | oystro mcp` in a shell or copying `~/.config/oystro/` into `/tmp`; if both native MCP and CLI gateway access fail or are blocked, stop and ask the user to register MCP in their client (e.g. `.mcp.json`, `oystro init --agent opencode`, or `codex mcp add oystro ...` / `oystro init --agent codex`) and start a fresh session.
2. If `.oystro/manifest.json` is missing, run `oystro init`. If its `init` is `pending`, the foundation
   is still a template: tell the owner what is missing and let `oystro:define` fill it. Do not start a
   slice.
3. Read `commands/<name>.yaml` and its agent profile (`agents/<role>/agent.md`) primarily via MCP (`oystro_protocol_read`; CLI fallback: `oystro protocol read commands/<name>.yaml`). Do not infer a command from prose.
   Do not expect or create local on-disk copies of commands, agents, or templates, and NEVER inspect the `oystro` binary (`strings`, objdump, etc.) — the embedded protocol via MCP is the single source of truth.
4. Before prompting the owner for Gate 1 approval, always run MCP `oystro_check` with `gate: true` (CLI fallback: `oystro check <SID> --gate`) on every slice to catch missing UI `## Mock` sections (`design.md` or `ui.md`) and RED test readiness.
5. Read the other files in the next table when the step needs them.

## Where to look

| You need | Primary (MCP) / Fallback (CLI, only when MCP unavailable) |
|---|---|
| The steps and rules of the command you run | Primary: `oystro_protocol_read` (`commands/<name>.yaml`) · Fallback: `oystro protocol read commands/<name>.yaml` |
| Your role's limits | Primary: `oystro_protocol_read` (`agents/<role>/agent.md`) · Fallback: `oystro protocol read agents/<role>/agent.md` (collaborator for define; developer for build, change, hotfix; sr-tech-lead for review-pre-verify, verify; gatekeeper for approve, release) |
| What the project is, its principles, architecture rules, naming, and release policy | `.oystro/CONSTITUTION.md`: `define`, `build`, `change`, `hotfix`, and `verify` read it; `release` reads its Release Policy |
| The commands that test, lint, and build | `.oystro/technology.yaml` |
| The phases, slices, and hotfix lane | `.oystro/plan.yaml` |
| A language or stack rule | Primary: `oystro_skill_read` (`<name>/SKILL.md`) · Fallback: `oystro protocol skill <name>`, or local adapted `.oystro/skills/<name>/SKILL.md` |
| A protocol master copy | Primary: `oystro_protocol_read` (`templates/<name>`) · Fallback: `oystro protocol read templates/<name>` |

## Route the request

Ask the owner when the route is not clear.

| The owner brings | Lane | Command | Gate |
|---|---|---|---|
| An empty directory, or code with no `.oystro/` | none | `init` | owner reviews the foundation |
| A capability that does not exist | phase | `define` | Gate 1 |
| A change to shipped behaviour, or a defect that can wait | phase | `change` | Gate 1 |
| A defect that blocks production | hotfix | `hotfix` | hotfix release |

`init` detects the project state; do not choose it yourself. Read `scenario` in `manifest.json`:

- `greenfield`: interview the owner. Ask for the purpose, the actors, the domain rules, and the first
  outcome they want to observe.
- `brownfield` (or regular `oystro:define` when docs or external specs exist): scan the code, the
  tests, the CI, and any external pre-reviewed specs first. Pre-fill what those files already answer,
  skip regular Q&A where settled, ask only minimum gap-closing queries, and keep Gate 1 via single
  batch phase approval (`oystro gate request phase --gate 1`).
- `refresh`: the foundation is settled. Refresh only.

An existing `.oystro/` refreshes the assets and never touches the foundation. An `.oystro-oss/` workspace needs `--migrate`; the old root is archived, not deleted.

## The loop

```text
init -> define -> [Gate 1: approve] -> build -> [review-pre-verify: L only] -> verify -> [Gate 2: release]
```

- A phase is the release unit. A slice is the work unit. A change request or a defect uses `change` in
  place of `build`. A production blocker uses `hotfix`, with its own branch and patch release.
- Gate 1 and Gate 2 are the owner's signed decisions. Request approvals via MCP `oystro_gate_request`
  (CLI fallback: `oystro gate request` / `oystro gate request phase --gate 1` / `--gate 2`) and apply signed receipts via MCP `oystro_gate_status` (CLI fallback: `oystro gate sync`).
  The agent never decides, never simulates a TTY, and never marks a gate passed.
- After Gate 1 is approved and synced, drive the loop **non-stop** through `build -> run -> precheck -> [review-pre-verify: L only] -> verify` across ALL slices until every slice is verified and Gate 2 is staged (`oystro gate request phase --gate 2` / MCP `oystro_gate_request` with `gate: 2`). Do not pause between slices or after build unless genuinely blocked.
- After a command finishes, call MCP `oystro_status` (CLI fallback: `oystro status`) and do the next step yourself. Ask the owner only at a
  gate, a blocking question, or a blocked state.

## Rules

1. Do not build a slice before the owner approves its spec. Do not release before every slice is
   verified and the owner approves.
2. Write the expected outcome and the tests before the code. State the plan and one better alternative
   before a non-trivial change.
3. Change the smallest amount that finishes the intent. A fix does not carry a refactor. Use the
   standard library before a dependency.
4. No shortcuts. Do not stub, mock, skip a test, or fabricate data behind the name of a real thing.
   Name a mock `Mock<Thing>`. Disclose a deliberate fault where a reader will see it.
5. Never assume an API exists. Check the source or the docs, or write a probe.
6. A green suite is not proof. Run the outcome on the quantifier the claim carries: ∀ inputs → a unit
   or property test, ∃ execution → the entrypoint, ∃ fault → a fault-injected run, perception → a
   person. A unit test never proves a user outcome. Prefer the cheapest deterministic check.
7. Start a service only through the runner `technology.yaml` declares. Kill the process group and leave
   its ports free; a listener is a failed run. The mechanics are in the `service-lifecycle` skill.
8. A claim about behaviour carries the command and its output. Say "unverified" when you did not run
   it. Never claim a run you did not do.
9. Keep the technology the owner named. Do not substitute it silently. Do not change
   `CONSTITUTION.md` without the owner's instruction.
10. After three failed attempts, write `blocked.yaml` in the slice directory and stop. The owner
    decides.
11. Commit the tests before the code they test, then working increments of product code. Do not commit
    records one at a time: write them during the work and commit them once, as `record(<ID>)`, at the
    release. Never squash, rebase, or amend after approval: the receipts and the approval pin commit
    SHAs.
12. Do not store what the files already imply. Derive it, or make the second place the only source.
13. When a contract, a template, or the loop blocks you, run
    `oystro feedback "<symptom> -> <cause> -> <guard>"`. Keep working. Fix the source, not the
    instance. One row per defect in Oystro itself; your product's defects go through `change` or
    `hotfix`.
14. Run ad-hoc dev build/test commands through `oystro exec --idle-timeout 2m --timeout 10m -- <cmd...>`
    (or explicit timeout bounds) so zero-output stalls capture `SIGQUIT` diagnostics and abort
    instead of waiting indefinitely.

## Layout

```text
.oystro/
  AGENTS.md  CONSTITUTION.md
  system-intent.yaml     the model: one source for the documents below
  system-prd.md          why, what, scope, requirements
  ARCHITECTURE.md        blueprint: context, components, flows, data, decisions
  technology.yaml  plan.yaml  SLICE_LOG.md  manifest.json
  commands/  templates/  agents/  skills/
  specs/active/S001/     phase lane
  specs/hotfix/H001/     hotfix lane
  specs/done/S001/       released, either lane
  releases/PHASE-01/     one record per release
  memory/                disposable cache and project graph
```

A slice directory holds `spec.yaml`, `verification.md`, `proof.md`, and, when it has its own
worktree, `worktree.yaml`. The proof stays with the slice.
