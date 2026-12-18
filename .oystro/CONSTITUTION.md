# Project Constitution

> Project facts only. The rules that apply to every Oystro project are in `.oystro/AGENTS.md` and the
> command files. `define`, `build`, `change`, `hotfix`, and `verify` read this file. `release` reads
> its Release Policy. `approve` and `status` do not need it.

**Version**: [CONSTITUTION_VERSION]
**Ratified**: [RATIFICATION_DATE]
**Last Amended**: [LAST_AMENDED_DATE]

---

## Project Purpose

> *What are we building and why? This grounds every decision.*

[ONE_SENTENCE_SUMMARY]

**Full requirements:** See `system-prd.md`. The model is `system-intent.yaml`.

---

## Project Context and Domain Model

> *The agent fills this section during `oystro:define`. Do not hardcode a domain: assess the project and
> ask the user. Every spec must respect it.*

**Project type:** [system | application | program | feature | bug fix | change request]
**Domain:** [for example e-commerce checkout, data or ML pipeline, developer tooling, billing]
**Interfaces:** [CLI | GUI | API | library | batch job]

### Actors and Roles

| Actor | Goal |
|-------|------|
| [actor] | [goal] |

### User Journeys

| Journey | Trigger | Steps | Outcome |
|---------|---------|-------|---------|
| [journey] | [trigger] | [steps] | [outcome] |

### Domain Events and Actions

| Event | Trigger | State change |
|-------|---------|--------------|
| [event] | [trigger] | [state change] |

### Domain Invariants

- [invariant]

### Domain Readiness Path

> *The evidence that follows the production path for this domain, for example catalog → cart →
> checkout → payment → fulfillment → refund.*

---

## Core Principles

## Project Principles (Project-Specific)

> *Specific to THIS project: how the code is structured and what constraints apply. Examples: "Game
> logic must be pure functions", "State transitions must be explicit".*

<!-- MUST INPUT: Add 2-5 project-specific principles -->

#### [PROJECT_PRINCIPLE_1_NAME]
[PROJECT_PRINCIPLE_1_DESCRIPTION]

#### [PROJECT_PRINCIPLE_2_NAME]
[PROJECT_PRINCIPLE_2_DESCRIPTION]

---

## Project Policy

> *The level is computed from the intent model. It is not a preference.*

```yaml
project_policy:
  level: "S"                 # S | M | L, computed from level_inputs
  level_inputs: []           # money | pii | public_contract | migration | multi_tenant | compliance | kind:<value>
  level_rationale: ""
  testing_level: "Standard"  # Light | Standard | Full, depth of evidence required
```

| Level | When |
|---|---|
| L | money, PII, a public contract, a data migration, multi-tenancy, compliance, or kind `system` or `platform` |
| M | kind `application`, `module`, `library`, or `framework`, with an irreversible surface |
| S | `program`, prototype, single-user tool, or a reversible change |

The agent copies the level from `.oystro/system-intent.yaml`. It never asks the owner to choose one. A
change that adds money or PII re-runs this rule and shows the new inputs.

### Planning Topology (Earned Structure by Scale)

Planning hierarchy is earned by project scale — nothing exists for the sake of ceremony. Regardless of
topology, **Slices** and the two human gates (**Gate 1** and **Gate 2**) remain mandatory.

| Project Shape | Active Structure | Purpose |
|---|---|---|
| **Level S (Single repo)** | **Slice only** + G1 / G2 | Small or focused scope; flat slice list without Milestone, Phase, or Wave overhead. |
| **Level M (Single repo, long-running)** | **Milestone -> Phase -> Slice** + G1 / G2 | Long lifecycle requiring release batches (Phases) and capability targets (Milestones), with one active Phase path at a time. |
| **Level M / L (Multi-repo, long-running)** | **Wave** (cross-repo) + **Milestone -> Phase -> Slice** (per repo) + G1 / G2 | Multiple repositories with cross-repo dependencies; **Wave** is an explicit attribute at Milestone/Phase level coordinating integration order across repos. |

**Progressive Transitions:** Topology is derived live from workspace membership (`project_map`), not locked at init. Adding a second repository to a single-repo project enables Waves on demand without rewriting prior Gate 1/Gate 2 history; removing repositories back to one hides Waves and harmlessly ignores any existing `wave` attributes.

## Release Policy

> *How a release leaves the machine. `oystro:release` explains each strategy. Human Gate 2 applies to
> every strategy.*

```yaml
release_policy:
  strategy: "local_merge" # Options: local_merge | pull_request | direct
  target_branch: "main"
  require_human_approval: true
  push_branch: true
  push_tag: true
```

## Version Policy

> *One version for the whole product. A slice never changes it.*

```yaml
version_policy:
  file: "VERSION"
  start: "0.0.1"           # bootstrap and migration state
  slice: "none"            # a slice never bumps the version
  phase_release: "minor"   # 0.1.0 -> 0.2.0
  hotfix_release: "patch"  # 0.1.0 -> 0.1.1
  first_mvp: "0.1.0"
```

---

## Architecture Rules (Project-Specific)

> *How the code is structured for THIS project, not the protocol. Examples: "Separate game logic from
> UI", "All API calls go through a service layer".*

<!-- MUST INPUT: Add 3-5 project-specific architecture rules -->

- [PROJECT_RULE_1]
- [PROJECT_RULE_2]
- [PROJECT_RULE_3]

---

## Naming Conventions (Project-Specific)

> *For THIS project's code: files, functions, variables, types.*

<!-- MUST INPUT: Add project-specific naming conventions -->

| Element | Convention | Example |
|---------|-----------|---------|
| Files | [PROJECT_FILE_CONVENTION] | [PROJECT_FILE_EXAMPLE] |
| Functions | [PROJECT_FUNCTION_CONVENTION] | [PROJECT_FUNCTION_EXAMPLE] |
| Variables | [PROJECT_VARIABLE_CONVENTION] | [PROJECT_VARIABLE_EXAMPLE] |
| Classes/Types | [PROJECT_CLASS_CONVENTION] | [PROJECT_CLASS_EXAMPLE] |

---

## Explicitly Rejected

> *Things tried or considered and ruled out. The agent uses this to avoid re-suggesting them.*

- **[APPROACH]**: rejected because [REASON]
- **[APPROACH]**: rejected because [REASON]

---

## Quality Standards

> *The project's own quality bar: the commands and thresholds that must pass. `technology.yaml` holds
> the commands.*

<!-- MUST INPUT: Add the thresholds the owner cares about -->

- [QUALITY_STANDARD]
