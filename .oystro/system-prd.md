# <System name> — Product Requirements Document

| Field | Value |
|---|---|
| Status | Draft |
| Version | 0.1 |
| Date | `<TBD>` |
| Owner | `<TBD>` |
| Kind | program \| application \| system \| product |
| Task mode | greenfield \| feature \| bugfix \| analyze |
| Model | `.oystro/system-intent.yaml` |

> Generated from `.oystro/system-intent.yaml`; edit the model and re-render.

> Conventions: write requirements as "The system must ...". Write unknowns as `<TBD>`.
> Add a proposed default where you can, for example `<TBD: USD, EUR, GBP>`.
> List every placeholder in section 16. See the writing style guide.
> Conditional concerns (security, reliability, privacy, i18n, licensing, and others) are added only
> when the project triggers them. See `references/conditional-concerns.md` and section 24.

## 1. Summary

One or two sentences. State what the system does and for whom.

Example: The system manages the order lifecycle for the storefront. It serves shoppers and
support agents.

## 2. Problem

State the problem in two or three sentences. Describe the situation. Do not describe the solution.

## 3. Goals

- **G-1:** The system must `<goal>`.
- **G-2:** `<TBD>`

## 4. Non-Goals

- **NG-1:** The system will not `<exclusion>`.
- **NG-2:** `<TBD>`

## 5. Success Criteria

- **SC-1:** `<measurable or observable outcome>`.
- **SC-2:** `<TBD>`

## 6. Actors and Roles

Capture whose intent it is and where interests conflict. For each actor: goal, veto power, and
conflicts. Name who wins on a conflict.

| Actor | Role | Goal | Veto? | Conflicts with |
|---|---|---|---|---|
| `<TBD>` | intent_holder | `<why they want this>` | yes \| no | `<actor>` |
| `<TBD>` | operator | `<how they run it>` | yes \| no | `<actor>` |
| `<TBD>` | consumer | `<what they need>` | yes \| no | `<actor>` |
| `<TBD>` | dependency | `<their SLA>` | yes \| no | `<actor>` |
| `<TBD>` | governor | `<their rule>` | yes \| no | `<actor>` |
| `<TBD>` | adversary | `<how they abuse it>` | no | `<actor>` |

Whose intent wins on a conflict: `<TBD: name + reason>`

## 7. Scope

### 7.1 In scope
- `<TBD>`

### 7.2 Out of scope
- `<TBD>`

### 7.3 Context
| Item | Value |
|---|---|
| Environment | cli \| web \| service \| batch \| embedded \| library \| mobile |
| Upstream systems | `<TBD>` |
| Downstream systems | `<TBD>` |

## 8. Domain Model

### 8.1 Vocabulary
| Term | Definition |
|---|---|
| `<TBD>` | `<TBD>` |

### 8.2 Entities
| Entity | Meaning | Key attributes |
|---|---|---|
| `<TBD>` | `<TBD>` | `<TBD>` |

### 8.3 Invariants
State rules that must always hold. These drive the data model and the tests.

- **INV-1:** `<rule>`.
- **INV-2:** `<TBD>`

### 8.4 Business Rules
- **BR-1:** `<conditional rule>`.
- **BR-2:** `<TBD>`

## 9. Functional Requirements

Each requirement keeps the user's verbatim words next to the normalized form. This closes the
paraphrase gap: the human verifies the interpretation, not only the format.

- **FR-1**
  - Normalized: The system must `<verb> <object> <condition>`.
  - Verbatim: "`<the user's exact words>`"
  - Source: `<where it came from: message, call, issue, file:line + date>`
  - Provenance: stated \| observed \| assumed \| derived
  - Given `<state>`, when `<event>`, then `<result>`. Priority: must \| can.
  - Verification: `<test, command, or evidence>`
- **FR-2:** `<TBD>`

## 10. Data Requirements

- **DR-1:** The system must `<store/keep/derive> <data>`.
- **DR-2:** `<TBD>`

| Item | Value |
|---|---|
| Source of truth | `<TBD>` |
| Lifecycle | `<TBD>` |
| Retention | `<TBD>` |
| Sensitivity | public \| internal \| pii \| secret |
| Consistency | strong \| eventual \| `<TBD>` |

## 11. Interfaces

### 11.1 User Interface
- `<TBD>`

### 11.2 APIs
| Method | Path | Request | Response | Auth |
|---|---|---|---|---|
| `<TBD>` | `<TBD>` | `<TBD>` | `<TBD>` | `<TBD>` |

### 11.3 Events
| Event | Payload | Producer | Consumers |
|---|---|---|---|
| `<TBD>` | `<TBD>` | `<TBD>` | `<TBD>` |

### 11.4 External Contracts
- **IC-1:** The system must keep `<contract>` compatible.
- **IC-2:** `<TBD>`

## 12. Quality Requirements

Write each quality as a target. State how each is measured.

- **NFR-1 (Performance):** `<target>` — measured by `<method>`.
- **NFR-2 (Scalability):** `<target>`
- **NFR-3 (Availability):** `<target>`
- **NFR-4 (Security):** `<target>`
- **NFR-5 (Cost):** `<target>`
- **NFR-6:** `<TBD>`

## 13. Constraints

| Item | Value |
|---|---|
| Stack | `<TBD>` |
| Deadline | `<TBD>` |
| Budget | `<TBD>` |
| Compliance | `<TBD>` |
| Team | `<TBD>` |
| Existing systems | `<TBD>` |

## 14. Operations

- **OP-1 (Deploy):** `<TBD>`
- **OP-2 (Observability):** `<TBD>`
- **OP-3 (Failure modes):** `<TBD>`
- **OP-4 (Support):** `<TBD>`

## 15. Evolution

- **EV-1 (Extension points):** `<TBD>`
- **EV-2 (Versioning):** `<TBD>`
- **EV-3 (Migration):** `<TBD>`

## 16. Open Questions (`<TBD>` Register)

Every `<TBD>` in this document appears here, with a proposed default and an impact note.

| ID | Question | Proposed default | Blocking | Impact if wrong |
|---|---|---|---|---|
| TBD-1 | `<question>` | `<default>` | yes \| no | `<impact>` |

## 17. Assumptions

| ID | Assumption | Confidence | Slot | Impact if wrong |
|---|---|---|---|---|
| AS-1 | `<assumption>` | low \| medium \| high | `<layer.slot>` | `<impact>` |

## 18. Decisions

| ID | Date | Choice | Alternatives | Rationale | Status |
|---|---|---|---|---|---|
| D-1 | `<TBD>` | `<choice>` | `<list>` | `<why>` | proposed \| accepted \| superseded |

## 19. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-1 | `<risk>` | low \| medium \| high | low \| medium \| high | `<mitigation>` |

## 20. Acceptance and Verification

Map each requirement to the evidence that proves it. This is the definition of done per
requirement.

| Requirement | Verification method | Evidence | Status |
|---|---|---|---|
| FR-1 | `<test or command>` | `<path or output>` | pending \| verified |
| NFR-1 | `<load test>` | `<path>` | pending |

## 21. Definition of Done

- All **must** requirements are verified with evidence.
- All `<TBD>` items are resolved or explicitly accepted as open.
- Tests pass. The system runs. The output meets the success criteria.
- No stubs, hardcoded values, disabled tests, or fabricated data remain.

## 22. Dissent and Open Disagreements

Record unresolved disagreements. Do not hide them behind agreement.

| ID | Topic | Position A | Position B | Status |
|---|---|---|---|---|
| DD-1 | `<topic>` | `<argument + evidence>` | `<argument + evidence>` | open \| resolved |

## 23. Ownership and Change Control

| Role | Name | Responsibility |
|---|---|---|
| Owner (decides on disagreement) | `<TBD>` | Final call when positions conflict. |
| Approver (scope changes) | `<TBD>` | Approves changes to goals, non-goals, or scope. |

- A change to goals, non-goals, or scope increments the PRD version and is re-confirmed.
- Unresolved disagreements are recorded in section 22 and decided by the owner.

## 24. Conditional Concerns (only if triggered)

Applied from `references/conditional-concerns.md`. List only the sections the project triggers.

| Section | Trigger that matched | Applied |
|---|---|---|
| `<Security & abuse>` | `<trigger>` | yes \| no |

## Appendix A. Glossary

| Term | Definition |
|---|---|
| `<TBD>` | `<TBD>` |
