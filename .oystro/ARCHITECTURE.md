---
name: architecture-document
description: Blueprint of the system: boundaries, components, flows, data, deployment, and the decisions behind them.
gates:
  - check: ".oystro/system-intent.yaml exists"
    on_fail: STOP. The blueprint is rendered from the model. Run the init or define interview first.
actions:
  - Render the blueprint from the model, then draw the diagrams the kind needs
outputs:
  - .oystro/ARCHITECTURE.md
must_do:
  - Cite the model IDs each diagram implements
  - Keep every diagram in Mermaid so it diffs as text
must_not_do:
  - Restate the requirements. The system PRD owns them.
  - Draw a diagram that no model slot supports
---

# Architecture Blueprint

> Generated from `.oystro/system-intent.yaml`; edit the model and re-render.
> Diagrams are views. When a diagram and the model disagree, the model wins.
> Prove every command and path you cite. Do not invent an API or a component.

**Project**: <project-name>
**Status**: Draft | Approved
**Kind**: <kind from system-intent.yaml>

---

## Context

The boundary of the system, the actors outside it, and the systems it talks to.

```mermaid
flowchart LR
  actor[Actor] --> system[System]
  system --> ext[External system]
```

| Element | Kind | Interaction | Model ref |
|---|---|---|---|
| <element> | actor / system / external | <what crosses the boundary> | <G-## or R-##> |

---

## Components

The static structure: what exists, what each part owns, and what depends on what.

```mermaid
flowchart TB
  api --> domain
  domain --> store[(Store)]
```

| Component | Responsibility | Depends on | Model ref |
|---|---|---|---|
| <component> | <what it owns> | <what it calls> | <R-##> |

---

## Flows

One sequence diagram per primary journey, not per endpoint. Name the journey and the model
requirement it serves.

```mermaid
sequenceDiagram
  actor User
  participant API
  participant Domain
  participant Store
  User->>API: request
  API->>Domain: command
  Domain->>Store: read or write
  Store-->>Domain: result
  Domain-->>API: outcome
  API-->>User: response
```

---

## Data

Entities, the source of truth for each, and how data moves between components.

```mermaid
erDiagram
  ENTITY ||--o{ OTHER : has
```

| Entity | Source of truth | Owner | Sensitivity | Model ref |
|---|---|---|---|---|
| <entity> | <store or system> | <component> | public / internal / pii / secret | <R-##> |

---

## Deployment

The runtime topology. Skip this section when the kind is `program` or `module`.

```mermaid
flowchart LR
  lb[Entry] --> app[Application]
  app --> db[(Database)]
```

| Unit | Runs as | Scales by | Failure mode |
|---|---|---|---|
| <unit> | <process, container, function> | <vertical, horizontal, none> | <what happens when it dies> |

---

## Decisions

Architecture decisions in ADR form. Each one cites the model slot it implements.

| ID | Decision | Alternatives rejected | Why | Model ref |
|---|---|---|---|---|
| AD-001 | <choice> | <alternative> | <reason> | <R-##> |

---

## References

| Document | What it provides |
|---|---|
| `.oystro/system-intent.yaml` | The model. This blueprint is rendered from it. |
| `.oystro/system-prd.md` | Requirements and scope |
| `.oystro/CONSTITUTION.md` | Principles and rules |
| `.oystro/technology.yaml` | Toolchain and build commands |
