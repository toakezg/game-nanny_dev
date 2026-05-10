# DCS Workflow: Repeated Check Loop

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

Purpose: turn the verified environment and graph-semantics checks into a reusable maintenance loop without changing project behavior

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
Continue DCS Recursive Forge inside F:\projects\MythicNexus\MythicNexus. Re-read the current DCS packet plus core, expansion, operation, reflection, `data/network.yaml`, `requirements.txt`, `.venv/pyvenv.cfg`, `run.py`, and `mythicnexus/network_model.py`. Run a bounded DCS-4 workflow-growth refinement pass only. Keep it refinement-first, preserve the current stable zones and reciprocal-edge decision, do not enter DCS-5/6/7, and stop with the next bounded prompt.
```

## Next Valid Move

- If the project state changes, rerun the stable checks and update this note.
- If the project state does not change, reuse this note as the maintenance template instead of expanding the audit surface.
