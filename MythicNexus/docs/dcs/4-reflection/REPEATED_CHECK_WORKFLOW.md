# DCS Workflow: Repeated Check Loop

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

Purpose: turn the verified environment and graph-semantics checks into a reusable maintenance loop without changing project behavior

## Universal DCS Workflow

The point of project-specific DCS runs is to improve the shared DCS workflow itself, not just the local project note trail.

Use each project pass to feed these universal pieces:

- how to ground the target and stage
- how to choose the right sequence for where the work is at
- what is stable enough to reuse across runs
- what stays one-off and should not become workflow noise
- what the minimal verification bar is for each kind of pass
- what should be handed off to an agent or a later bounded prompt

If memory is skipped, keep the workflow README in the shared workflows area at `F:\toakezg\workflows` instead of letting the guidance live only inside project directories. Use that shared workflows home as the central place for the reusable workflow note set, and treat the project docs as local evidence, not the only source of truth.

## Improvements To Keep

- Add workflow growth lessons back into this note every time a pass reveals a better entry pattern.
- Keep short prompts, stage-aware sequences, and stable/one-off separation current.
- Record when a reusable sequence should be promoted to `F:\toakezg\workflows`.

## Weaknesses To Watch

- A single prompt shape will fail if it ignores where the work is at.
- A project note can drift if it is not folded back into `F:\toakezg\workflows`.
- Memory-derived guidance can go stale, so the workflow note itself must remain the live source of truth when memory is skipped.

## Stable Inputs

- `docs/dcs/DCS_HANDOFF_PACKET.md`
- `docs/dcs/1-core/MYTHIC_NEXUS_CORE.md`
- `docs/dcs/2-expansion/SYMBOLIC_NETWORK_SURFACE.md`
- `docs/dcs/3-operations/DATA_INTEGRITY_OPERATION.md`
- `docs/dcs/4-reflection/DCS_STABLE_STRUCTURE_REVIEW_001.md`
- `data/network.yaml`
- `requirements.txt`
- `.venv/pyvenv.cfg`
- `run.py`
- `mythicnexus/network_model.py`

## Stable Checks

1. Re-read the current DCS packet and the core, expansion, operation, and reflection notes.
2. Confirm `.venv\Scripts\python.exe` still points at the repaired Python 3.14 environment.
3. Re-check `data/network.yaml` for missing edge endpoints.
4. Recompute reciprocal edge pairs and note the `nx.Graph()` collapse count.
5. Verify the collapse result is unchanged unless the source data or graph model changed.

## Sequencing

Before choosing a pass, identify where the work is at. Different stages need different sequences.

### Sequence A: First Entry

Use when the project area is being oriented for the first time or the target is still being grounded.

1. Re-read the relevant DCS inputs and any skill or workflow note that governs the pass.
2. Identify the target, the current layer, and the narrow question.
3. Confirm the smallest safe evidence set.
4. Run the smallest pass that can answer the question.
5. Verify the result with the narrowest useful check set.
6. Update the DCS note(s) and handoff packet only after verification.
7. Stop with the next bounded prompt or handoff-ready entry point.

### Sequence B: Maintenance Repeat

Use when the stable evidence already exists and the pass is checking whether anything drifted.

1. Re-read the handoff and the workflow note to confirm the current stage.
2. Re-check only the known stable inputs.
3. Run the smallest repeatable check set.
4. Verify that the prior result still holds.
5. Update only if the result changed or a new observation matters.
6. Stop and reuse the same prompt structure if nothing changed.

### Sequence C: Refinement Pass

Use when the stable evidence is already captured and the task is to compress or tighten the workflow itself.

1. Re-read the workflow note plus the relevant DCS evidence.
2. Identify which parts are stable, which are one-off, and which are optional.
3. Rewrite only the reusable structure.
4. Keep the runtime behavior unchanged.
5. Verify that the note still matches the real pass history.
6. Update the handoff only if the prompt or sequence structure changed.

This stage-aware sequencing is the solid entry point for an agent or repeated maintenance run because it separates context, intent, execution, verification, and update while still allowing different sequences depending on where the work is at.

## What Stays One-Off

- The original `art` and `tarot` endpoint repair stays as a resolved data-integrity event.
- The reciprocal-edge semantic decision stays as a documented conclusion unless new data arrives.
- `python run.py --export` stays optional and outside this loop unless a writing export is explicitly needed.

## Reusable Prompt Structure

Use this as the repeating prompt shape when the same question needs another bounded pass:

```text
Continue DCS Recursive Forge inside F:\projects\MythicNexus\MythicNexus.

Re-read the current DCS packet, core, expansion, operation, reflection, `data/network.yaml`, `requirements.txt`, `.venv/pyvenv.cfg`, `run.py`, and `mythicnexus/network_model.py`.

Run a bounded DCS-4 workflow-growth refinement pass only.

Keep the pass refinement-first. Reuse the stable environment and graph-semantics evidence. Do not change graph behavior, visuals, web code, Obsidian notes, addon code, or environment setup. Do not enter DCS-5, DCS-6, or DCS-7.

Verify only the checks that are still relevant to the current question, summarize what is now stable, and stop with the next bounded prompt.
```

## Short Prompt

Use this when the same maintenance question comes back and the stable evidence has not changed:

```text
Continue DCS Recursive Forge inside F:\projects\MythicNexus\MythicNexus. Re-read the current DCS packet plus core, expansion, operation, reflection, `data/network.yaml`, `requirements.txt`, `.venv/pyvenv.cfg`, `run.py`, and `mythicnexus/network_model.py`. Identify where the work is at, pick the matching sequence, run a bounded DCS-4 workflow-growth refinement pass only, preserve the current stable zones and reciprocal-edge decision, do not enter DCS-5/6/7, and stop with the next bounded prompt.
```

## Next Valid Move

- If the project state changes, rerun the stable checks and update this note.
- If the project state does not change, reuse this note as the maintenance template instead of expanding the audit surface.
- If the workflow itself improves, update `F:\toakezg\workflows` and this project note together.
