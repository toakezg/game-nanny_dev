# DCS-6 Helper Roles Pass 001

## Purpose

This pass implements DCS-6 as deterministic in-game helper roles, not external agents. The goal is to test whether agent-like perspectives help the player without adding AI orchestration or file ownership complexity.

## Source Evidence

| Source | Evidence Used |
| --- | --- |
| `SPEC.md` | The intended feel is clear, tactile, and calm, with no fail state. |
| `HANDOFF.md` | The loop should stay narrow and avoid platform thinking. |
| `app.js` | Runtime state exposes crossings, nodes, next-gate state, and puzzle progress. |
| `docs/dcs/4-reflection/DCS_RECURSIVE_FORGE_SKILL_READINESS.md` | DCS-6 should wait for clear ownership boundaries and avoid premature multi-agent structure. |

## Implemented Helper Roles

- Observer reports current crossing pressure.
- Nudger suggests the node involved in the most crossed threads.
- Verifier reports whether the solve gate is locked, unlocked, or final.

These helpers are derived from current board geometry. They do not call external services, write files, change puzzle data, or make moves for the player.

## Helper Role Map

```mermaid
flowchart TD
    A[Board Geometry] --> B[Crossing Count]
    A --> C[Crossed Edge Counts]
    C --> D[Node Crossing Counts]
    B --> E[Observer]
    D --> F[Nudger]
    G[Solve Gate] --> H[Verifier]
    E --> I[Helper Panel]
    F --> I
    H --> I
```

## Gate Review

DCS-6 was safe to enter only as a local helper-role layer. Full multi-agent development is still not ready because this project has only one runtime surface and no need for separate agent ownership.

## Remaining Gaps

- Helper wording is simple and deterministic.
- The helpers do not rank multiple possible moves.
- The helpers do not explain why a specific move will improve the crossing count.

## Next Bound

Only expand DCS-6 if the helper roles improve playtesting. Candidate next slice: a single optional "why this node" explanation based on crossed-edge counts.
