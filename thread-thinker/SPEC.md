# Thread Thinker v1 Spec

## Pitch
Thread Thinker is a small untangle puzzle. The player drags thought-nodes around a board until no thread crossings remain.

The point of v1 is speed to playable, not originality-maxing. It should feel clear, tactile, and calm.

## Core Rules
- Each puzzle starts with a fixed set of nodes and thread connections.
- The player can move allowed nodes inside the play area.
- Threads stay attached while nodes move.
- Thread crossings update live as the layout changes.
- The puzzle is solved when the crossing count reaches zero.

## Minimum Feature Set
- One puzzle screen with a bounded play area
- Mouse-driven node dragging
- Live crossing detection
- A visible crossing counter
- Reset current puzzle
- Next puzzle after solve
- 5 to 10 hand-authored starter puzzles
- Simple solved feedback

## What To Ignore For V1
- Procedural generation
- Puzzle editor
- Story or dialogue
- Timer, score attack, stars, or ranking
- Save system
- Audio polish and heavy animation
- Special node types or thread rules
- Mobile and controller support

## Input / Interaction
- Hovering a node should make it obvious what can be moved.
- Left click and drag moves a node.
- Releasing the mouse drops the node in place.
- Reset returns all nodes in the current puzzle to their starting layout.
- The camera stays fixed. No zoom, pan, or board rotation in v1.

## Win Condition
- A puzzle is complete when there are zero line crossings.
- On solve, show a clear success state and unlock the next puzzle.
- There is no fail state in v1. The prototype should stay focused on calm puzzle solving.

## Stretch Ideas Later
- Locked or pinned nodes
- Nodes with limited move radius
- Different thread colors or thread groups
- Move counter or par score
- Undo
- Level select
- Procedural puzzle generation
- A stronger "thought web" presentation layer so it feels more like its own game
