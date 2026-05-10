# Thread Map

Use this file to route work before editing.

| Work Type | Read First | Write Area | Notes |
| --- | --- | --- | --- |
| Gameplay loop or UI | `SPEC.md`, `HANDOFF.md`, `docs/dcs/3-operations/PLAYABLE_LOOP_OPERATIONS.md` | Runtime files | Verify in browser. |
| Puzzle content | `puzzles.js`, `docs/dcs/3-operations/PLAYABLE_LOOP_OPERATIONS.md` | `puzzles.js`, DCS operation docs | Prove start crossings and zero-crossing solutions. |
| DCS continuation | `docs/dcs/DCS_HANDOFF_PACKET.md` | `docs/dcs/` | Keep bounded prompts and source evidence current. |
| DCS skill work | `docs/dcs/4-reflection/DCS_RECURSIVE_FORGE_SKILL_READINESS.md` | `C:\Users\natha\.codex\skills\dcs-recursive-forge` | Do not change gameplay code. |
| Core project docs | `docs/core/README.md`, this file | `docs/core/` | Keep docs truthful and concise. |
| Playtest polish | `SPEC.md`, latest test artifacts, user feedback | Runtime files and docs if needed | Only fix specific friction. |
| DCS-5/6/7 cycle | DCS handoff, layer notes, runtime files | Runtime files and `docs/dcs/5-visual`, `6-agents`, `7-living-system` | Enter only with explicit user approval and browser verification. |

## Current Active Threads

- Playable prototype: six-puzzle starter pack is verified.
- DCS workflow: first `dcs-recursive-forge` skill draft exists and needs higher-layer cycle refinement.
- Core docs: initial `project-pack`-style coordination layer has been adapted.

## Stable Routing Map

```mermaid
flowchart TD
    A[New Thread] --> B[Read docs/core]
    B --> C{Work type?}
    C -- Gameplay --> D[Runtime files]
    C -- DCS continuation --> E[docs/dcs]
    C -- Skill refinement --> F[dcs-recursive-forge skill]
    D --> G[Browser verification]
    E --> H[DCS handoff update]
    F --> I[Skill validation]
    G --> H
    I --> H
```
