# Thread Thinker DCS-1 Core

## Canonical Truth

`SPEC.md` remains the v1 source of truth. `HANDOFF.md` remains the immediate implementation handoff. This DCS core does not replace them; it extracts the stable operating structure from both so the next build run has a clearer map.

## Goal

Build a small playable v1 where the player drags nodes on a board until all thread crossings are removed.

## Core Loop

```text
load puzzle -> drag node -> update edges -> count crossings -> show count -> solve at zero -> next puzzle
```

## Scope Rules

- Build one screen first.
- Use one board with fixed camera.
- Start with one hand-authored puzzle.
- Implement real drag behavior before presentation polish.
- Implement crossing detection as a core truth, not a decorative counter.
- Add reset before adding more content.
- Add next-puzzle flow only after one puzzle is genuinely solvable.

## Explicit Non-Goals For V1

- Procedural generation.
- Puzzle editor.
- Story or dialogue.
- Timer, score attack, stars, or ranking.
- Save system.
- Audio polish and heavy animation.
- Special node types or thread rules.
- Mobile, controller support, zoom, pan, or board rotation.

## System Components

- `index.html`: app shell and UI anchors.
- `styles.css`: board layout, node states, calm presentation.
- `app.js`: input handling, render/update loop, crossing detection, solve state.
- `puzzles.js`: hand-authored puzzle data.

## Data Shape

```text
puzzle
  id
  title
  nodes: [{ id, x, y, movable }]
  edges: [{ from, to }]
```

## Acceptance Criteria

- A local build exists in the `thread-thinker` folder.
- One puzzle is playable with mouse dragging.
- Connected lines remain attached to nodes during drag.
- Crossing count updates during drag.
- The puzzle can be solved to zero crossings.
- Reset restores the starting layout.
- There is a clear note on how to run it.

## Core Mermaid Map

```mermaid
flowchart TD
    A[Open prototype] --> B[Load puzzle data]
    B --> C[Render board, nodes, and threads]
    C --> D[Player drags node]
    D --> E[Update node position]
    E --> F[Recalculate thread crossings]
    F --> G[Update crossing counter]
    G --> H{Crossings are zero?}
    H -- No --> D
    H -- Yes --> I[Show solved feedback]
    I --> J[Unlock or load next puzzle]
    C --> K[Reset current puzzle]
    K --> B
```

## Core Gate

DCS-1 is stable enough to enter selected DCS-2 expansion for the playable loop. DCS-3 operations are intentionally skipped in this run because the requested layer limit was DCS-0, DCS-1, selected DCS-2, and DCS-4.
