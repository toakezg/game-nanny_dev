# Thread Thinker DCS-2 Expansion: Playable Loop Node

## Node Purpose

The playable loop node turns the core idea into the smallest buildable unit: one board, one puzzle, draggable nodes, live crossing count, reset, and solved feedback.

## Inputs

- Puzzle data: fixed nodes and edges.
- Mouse input: pointer down, pointer move, pointer up.
- Board bounds: node movement stays inside the visible play area.

## Outputs

- Updated node positions.
- Redrawn thread lines.
- Live crossing count.
- Solved state when crossing count is zero.
- Reset state from initial puzzle data.

## Interaction Sequence

1. Player hovers a node and sees it can move.
2. Player presses and drags the node.
3. Node follows the pointer inside board bounds.
4. Threads redraw from current node positions.
5. Crossing detector checks every edge pair that does not share a node.
6. Counter updates visibly.
7. If the count reaches zero, the puzzle enters solved state.
8. Player can reset or move to the next puzzle.

## Crossing Detection Rules

- Compare line segment pairs.
- Skip pairs that share an endpoint.
- Count only real segment intersections inside both segments.
- Keep the function easy to test with hand-authored cases.
- Avoid clever geometry abstractions until the basic detector is trusted.

## Starter Puzzle Requirements

- Small node count first, around 5 to 7 nodes.
- Enough edges to create visible crossings.
- A valid zero-crossing solution must exist.
- Starting layout should look tangled but not chaotic.
- Final solution should be reachable by dragging, not by guessing hidden rules.

## Presentation Rules

- Keep visual contrast readable.
- Make nodes easier to target than thin lines.
- Use solved feedback that confirms success without adding a scoring layer.
- Keep the calm tone, but do not let mood work delay the mechanical proof.

## Test Cases

- Two crossing edges count as one crossing.
- Two non-crossing edges count as zero.
- Edges sharing a node do not count as crossing.
- Dragging a node changes the crossing count immediately.
- Reset restores both positions and crossing count.
- Solved state triggers only at zero crossings.

## Expansion Mermaid Map

```mermaid
flowchart TD
    A[Puzzle data] --> B[Render nodes and edges]
    B --> C[Pointer down on movable node]
    C --> D[Drag inside board bounds]
    D --> E[Update node coordinates]
    E --> F[Redraw edges]
    F --> G[Check edge-pair intersections]
    G --> H[Skip shared endpoints]
    H --> I[Count valid crossings]
    I --> J[Update UI counter]
    J --> K{Zero crossings?}
    K -- No --> D
    K -- Yes --> L[Solved feedback]
```

## DCS-2 Gate

This node is ready for implementation after this DCS run. The next bounded pass should be a DCS-3 operations/build pass that scaffolds the plain web prototype and verifies crossing detection.
