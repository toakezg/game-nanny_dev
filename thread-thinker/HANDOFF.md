# Thread Thinker Handoff

## Purpose
This folder is the start of the first playable prototype for **Thread Thinker**.

The goal for the next thread is not more ideation. The goal is to build a small, playable v1 prototype from the existing spec with the narrowest scope that still feels good.

## Current State
- `SPEC.md` exists and is the source of truth for v1 scope.
- A plain HTML/CSS/JS playable prototype exists in `index.html`, `styles.css`, `app.js`, and `puzzles.js`.
- The starter pack currently has six hand-authored puzzles.
- The game has draggable nodes, visible edges, live crossing detection, reset, solved feedback, solve-gated next flow, final Done behavior, toggleable visual crossing markers, deterministic helper roles, and a session-local cycle log.
- `.venv/` exists but has previously pointed at a missing Python path on this machine. Use system `python` for the local static server if the project-local interpreter fails.
- `.tmp/` and `.pip-cache/` are leftover bootstrap folders from venv setup. They are safe to ignore and already covered by `.gitignore`.

## What Was Already Decided
- `thread thinker` was chosen as the best starter prototype because it is the fastest path to something playable.
- The intended feel is:
  - clear
  - tactile
  - calm
- v1 is an **untangle puzzle**:
  - drag nodes
  - watch thread crossings update live
  - solve when crossings hit zero

## Scope Guardrails
- Stay with a single core loop: drag nodes until there are zero crossings.
- Prefer one screen and hand-authored puzzles.
- Do not add meta systems yet.
- Do not drift into "whole puzzle platform" thinking.
- Do not add generator/editor/content pipelines in v1.
- Do not spend time on narrative, progression depth, or polish layers before the loop feels good.

## Recommended Build Direction
Use the fastest possible prototype path.

Recommended default:
- plain `HTML/CSS/JS`
- one page
- one canvas or simple SVG-based board
- no framework unless a real blocker appears
- no npm setup unless clearly needed

Reason:
- fastest path to mouse interaction
- lowest setup burden
- easiest to keep the prototype narrow
- avoids dependency churn before the game loop is proven

The `.venv` can still be used for a tiny local server or helper scripts if needed, but the next thread should not assume this needs to become a Python game.

## Environment Notes
- Use the project-local interpreter directly:
  - `.venv\Scripts\python.exe`
- Verified working:
  - `.venv\Scripts\python.exe --version`
  - `.venv\Scripts\python.exe -m pip --version`
- Important quirk:
  - the normal Windows `py` launcher path was blocked by access issues on this machine
  - the current `.venv` was created successfully, but `pip` had to be made available with a workaround
  - because of that, avoid recreating the venv unless necessary

## Suggested First Implementation Slice
Build only enough to prove the loop.

Target for the next thread:
- one playable puzzle
- draggable nodes
- visible connecting lines
- crossing detection
- live crossing counter
- solved state when counter reaches zero
- reset button

If that works, then extend to:
- 3 to 5 hand-authored puzzles
- simple next-puzzle flow

## Suggested File Shape
If the next thread chooses the plain web route, a good minimal layout is:
- `index.html`
- `styles.css`
- `app.js`
- `puzzles.js`

Keep logic separated enough that puzzle data is easy to edit by hand.

## Implementation Notes
- Make node dragging feel stable before trying to make it pretty.
- Crossing detection is one of the core truths of the prototype; keep it easy to test.
- Start with fixed node positions and a small set of edges.
- Use hand-authored puzzles only.
- Favor readability over cleverness.

## Definition Of Done For The Next Thread
The next thread should aim to finish when all of this is true:
- a local build exists in this folder
- one puzzle is genuinely playable
- the crossing count updates correctly during drag
- the puzzle can be solved to zero crossings
- reset works
- there is a clear note on how to run it

## Immediate Next Task
Continue in small verified passes.

Good next options:
1. Refine the DCS workflow/skill wording based on the DCS-5/6/7 cycle.
2. Run a narrow playtest-polish pass if the insight panel or helper wording feels noisy.
3. Add a manual diagnostics-copy button only if more DCS-7 playtest evidence is needed.
