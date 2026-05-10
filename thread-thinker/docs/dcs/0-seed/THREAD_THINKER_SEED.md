# Thread Thinker DCS-0 Seed

## Source Evidence

- `F:\projects\game-nanny\game-ideas.txt`: original idea line says `thread thinker - untangle crossing thoughts/strings without lifting lines`.
- `F:\projects\game-nanny\quick-sus.txt`: ranks Thread Thinker as a top realistic prototype because it is understandable, low asset cost, and scalable.
- `F:\projects\game-nanny\3-way-compare.txt`: recommends Thread Thinker as prototype one for fastest playable momentum.
- `F:\projects\game-nanny\thread-thinker\SPEC.md`: defines v1 as a small untangle puzzle with live crossing detection.
- `F:\projects\game-nanny\thread-thinker\HANDOFF.md`: says the next task is implementation, not more ideation.

## Identity

Thread Thinker is a calm untangle puzzle about dragging thought-nodes until connected threads no longer cross.

The first version is not a puzzle platform, story game, editor, generator, or content-heavy system. It is a narrow playable proof of the tactile loop: move nodes, observe crossings, solve at zero crossings.

## Purpose

Create the fastest dependable playable version of the selected game idea so the project moves from comparison and handoff into a working prototype.

## Coordinates

- Player action: drag movable nodes.
- Board: fixed camera, bounded play area.
- Objects: nodes and thread edges.
- Truth metric: live crossing count.
- Win condition: zero line crossings.
- Content: 5 to 10 hand-authored starter puzzles after the first puzzle works.
- Tone: clear, tactile, calm.
- Runtime bias: plain HTML/CSS/JS unless a real blocker appears.

## Primitives

- Node: a draggable point with an id, position, and visual state.
- Edge: a line segment between two nodes.
- Crossing: an intersection between two edges that do not share an endpoint.
- Puzzle: initial node positions plus edge definitions.
- Reset: restore current puzzle to starting positions.
- Solve: crossing count reaches zero.
- Next puzzle: advance after a solved state.

## Archetype

Thread Thinker is a graph untangling game with a soft thought-web presentation layer.

The first prototype should preserve the proven graph puzzle core before adding identity hooks. The later identity opportunity is to make the abstract graph feel like thoughts being organized, not just points and lines.

## Initial Directory Recommendation

```text
thread-thinker/
  SPEC.md
  HANDOFF.md
  docs/
    dcs/
      0-seed/
      1-core/
      2-expansion/
      4-reflection/
```

## Seed Mermaid Map

```mermaid
flowchart TD
    A[Game idea list] --> B[Thread Thinker]
    C[Quick shortlist] --> B
    D[Three-way comparison] --> B
    B --> E[Prototype identity]
    E --> F[Calm untangle puzzle]
    F --> G[Drag nodes]
    F --> H[Threads update live]
    F --> I[Crossing counter]
    I --> J[Zero crossings solves puzzle]
    J --> K[First playable prototype]
```

## Seed Gate

The seed is stable enough to enter DCS-1 because the target game, v1 loop, build direction, exclusions, and definition of done are already present in `SPEC.md` and `HANDOFF.md`.
