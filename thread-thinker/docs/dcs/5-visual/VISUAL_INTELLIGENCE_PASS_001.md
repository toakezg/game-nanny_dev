# DCS-5 Visual Intelligence Pass 001

## Purpose

This pass turns DCS-5 from a future observation into a small gameplay feature: the board now exposes crossing locations and conflict summaries so the player can see where the tangle is concentrated.

## Source Evidence

| Source | Evidence Used |
| --- | --- |
| `SPEC.md` | The core truth metric is live crossing detection and a visible crossing counter. |
| `docs/dcs/3-operations/PLAYABLE_LOOP_OPERATIONS.md` | Crossing detection skips shared endpoints and uses hand-authored puzzles with known solutions. |
| `app.js` | Existing runtime already tracks `state.crossings` and renders crossed edges differently. |
| `index.html` | Existing shell had status, controls, and one canvas board, with room for an adjacent insight panel. |

## Implemented Visual Layer

- Crossing markers are drawn at actual segment intersection points.
- The existing red crossed-edge styling remains.
- A Crossing Map panel names the first active conflict and its approximate board coordinate.
- A Markers On/Off toggle lets the player hide crossing diamonds while keeping the Crossing Map text.
- `window.render_game_to_text()` now includes `crossing_details` with edge labels and rounded coordinates.

## Visual Diagnostic Map

```mermaid
flowchart TD
    A[state.crossings] --> B[crossingDetails]
    B --> C[Red crossed edges]
    B --> D[Crossing diamond markers]
    B --> E[Crossing Map text]
    F[Markers toggle] --> D
    C --> G[Player visual diagnosis]
    D --> G
    E --> G
```

## Gate Review

DCS-5 was ready because the crossing model was already verified, stable, and central to the game. The implementation stayed visual and inspectable; it did not add hidden rules, puzzle generation, or decorative visual systems.

## Verification

- `node --check app.js` passed after adding the marker toggle.
- Playwright marker-toggle verification passed: markers start visible, toggle off, toggle on again, crossing data remains unchanged, first puzzle solution still reaches 0 crossings, shared-endpoint skip remains 0, and no browser console errors were reported.
- Visual screenshots inspected: `test-artifacts/stability-toggle/markers-on.png`, `test-artifacts/stability-toggle/markers-off.png`, and `test-artifacts/stability-toggle/mobile.png`.
- Mobile viewport at 390x760 passed with no horizontal overflow.

## Remaining Gaps

- Only the first crossing is summarized in text.
- There is no player-controlled filter for one crossing or one edge yet.
- Visual density may need tuning if future puzzles have many more crossings.
- The marker toggle controls only diamond markers; crossed-edge color remains active because it is part of the core truth readout.

## Next Bound

Only expand DCS-5 again if playtesting shows players need better crossing navigation. Candidate next slice: click or hover a Crossing Map item to highlight a specific conflict.
