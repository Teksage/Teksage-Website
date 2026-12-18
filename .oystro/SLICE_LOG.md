# Slice Log

Append one row per outcome (approved, verified, released), not one per round or retry. Never rewrite a past row. `init`, `define`, `verify`, and
`release` append here. The newest row goes at the bottom. `id` is the phase id for a phase-level
event, and the slice or hotfix id otherwise.

| UTS | id | lane | event | version | note |
|---|---|---|---|---|---|
| 1797227440 | PHASE-01 | phase | init | 0.0.1 | Protocol installed and foundation created. |
