# Thread Thinker Core Docs

Thread Thinker is a small plain HTML/CSS/JS untangle puzzle prototype. The player drags thought-nodes around a board until no thread crossings remain.

This `docs/core` folder is the coordination layer adapted from the neutral `project-pack` model. It is not a gameplay system. It keeps the project easy to resume, route, and verify as the prototype and DCS workflow mature.

## Current Shape

- Runtime prototype: `index.html`, `styles.css`, `app.js`, `puzzles.js`
- Source-of-truth project notes: `SPEC.md`, `HANDOFF.md`
- DCS packet and workflow evidence: `docs/dcs/`
- Core coordination docs: `docs/core/`

## Current Status

- Six hand-authored starter puzzles exist.
- Dragging nodes, live crossing count, reset, solved state, solve-gated Next, and final Done behavior have been verified.
- The DCS Recursive Forge workflow has enough evidence for a first skill draft.

## Core Docs

- `CODEX_START.md` - thread startup order
- `SYSTEM.md` - operating model and boundaries
- `THREAD_MAP.md` - routing for gameplay, DCS, docs, and skill work
- `PLAN.md` - current direction and watchpoints
- `TASKS.md` - actionable next work
- `CHANGELOG.md` - coordination-level change trace
