# Thread Thinker System

## Purpose

Thread Thinker is a first-playable web prototype and a live evidence source for the DCS Recursive Forge workflow.

The project has two active concerns:

- Build and verify a small untangle puzzle.
- Use the build process to harden DCS Recursive Forge into a reusable skill.

## Boundaries

### Runtime Prototype

Owned files:

- `index.html`
- `styles.css`
- `app.js`
- `puzzles.js`

Runtime work may change gameplay only when the prompt explicitly asks for gameplay, puzzle, UI, or verification fixes.

### DCS Packet

Owned folder:

- `docs/dcs/`

DCS work records source evidence, layer decisions, operation notes, reflection notes, verification, and next bounded prompts.

### Core Coordination

Owned folder:

- `docs/core/`

Core docs route future threads, summarize project state, and keep tasks separate from direction.

### Skill Work

Approved skill location:

- `C:\Users\natha\.codex\skills\dcs-recursive-forge`

Skill work may use Thread Thinker as evidence but should not alter gameplay code.

## Verification Rules

- Runtime changes require browser or Playwright verification plus screenshot inspection when visual behavior changes.
- Puzzle data changes require proof that every puzzle starts tangled and has a zero-crossing solution.
- Docs-only changes require readback of changed docs and coherence with source evidence.
- Skill changes require validation with `quick_validate.py` when available.

## Scope Guardrails

Do not add procedural generation, puzzle editor, scoring, timers, save systems, story, audio, DCS-5 visuals, DCS-6 agents, or DCS-7 automation unless the user explicitly asks and the relevant gate passes.

When DCS-5, DCS-6, or DCS-7 are explicitly opened, prefer the smallest project-local form first:

- DCS-5 as visual diagnostics that clarify existing game truth.
- DCS-6 as deterministic local helper roles before external agents.
- DCS-7 as in-memory feedback loops before persistence or background automation.
