# DCS Recursive Forge Skill Readiness Review

## Purpose

This DCS-4 reflection reviews the completed Thread Thinker DCS run as evidence for turning `F:\toakezg\workflows\dcs-recursive-forge-workflow.md` into a reusable Codex skill.

This pass is docs-only. It does not add puzzles, change gameplay code, enter DCS-5 visuals, enter DCS-6 agents, or design DCS-7 automation.

## Source Evidence

| Source | Evidence Used |
| --- | --- |
| `F:\toakezg\workflows\dcs-recursive-forge-workflow.md` | Defines the layer model, handoff packet requirements, layer candidate test, risks, and compact prompt template. |
| `docs/dcs/DCS_HANDOFF_PACKET.md` | Shows a complete target-local packet across DCS-0, DCS-1, selected DCS-2, DCS-3 operations, DCS-4 reflection, skipped layers, created files, verification, and next prompts. |
| `docs/dcs/0-seed/THREAD_THINKER_SEED.md` | Shows how rough idea evidence was stabilized into identity, primitives, coordinate map, directory shape, and seed gate. |
| `docs/dcs/1-core/THREAD_THINKER_CORE.md` | Shows how `SPEC.md` and `HANDOFF.md` were extracted into canonical scope, non-goals, risks, and implementation path. |
| `docs/dcs/2-expansion/PLAYABLE_LOOP_NODE.md` | Shows a DCS-2 node with enough inputs, outputs, rules, tests, and gate language to support DCS-3 implementation. |
| `docs/dcs/3-operations/PLAYABLE_LOOP_OPERATIONS.md` | Shows executable conversion of a stable node into files, commands, test results, tool failures, and repeated verification. |
| `docs/dcs/4-reflection/DCS_REFLECTION_AND_WORKFLOW_REVIEW.md` | Captures the first workflow weak points before code existed: target ambiguity, output-path inference, layer conflict, evidence sprawl, cache-folder traversal, and handoff format ambiguity. |
| `SPEC.md` and `HANDOFF.md` | Prove the project had clear enough constraints for DCS-1 through DCS-3 and show why a bounded build pass was appropriate. |
| `app.js` and `puzzles.js` | Prove DCS-3 produced a real runtime surface with six hand-authored puzzles, test hooks, reset, solved state, and solve-gated progression. |
| `progress.md` | Provides chronological evidence of commands, failures, verification steps, and next-pass decisions across the DCS-3 runs. |

## What The Workflow Handled Well

- It prevented premature DCS-5, DCS-6, and DCS-7 expansion while the project needed a playable loop first.
- It made the target-local `docs/dcs` folder useful as a durable handoff surface.
- It separated seed, core, expansion, operations, and reflection enough that later prompts could continue from the exact previous layer.
- It forced the useful distinction between "ready but skipped" and "not ready"; DCS-3 was ready after DCS-2 but intentionally delayed until a build prompt allowed it.
- It kept source evidence visible, especially the relationship between `SPEC.md`, `HANDOFF.md`, `PLAYABLE_LOOP_NODE.md`, and the runtime files.
- It made verification part of the handoff packet rather than a chat-only claim.
- It produced prompt-ready continuations that were narrow enough to execute without re-opening broad ideation.

## Workflow Weak Points From This Project

- Target resolution was underspecified. The parent `game-nanny` folder had multiple idea lanes, and the workflow needed a clear target-selection step before writing.
- Output location was underspecified. The run inferred `thread-thinker/docs/dcs`; the future skill should require an output plan before writes.
- Evidence boundaries were weak. Adjacent geometry notes and idea files were useful for context but not part of the selected target.
- Generated/cache folder skipping was implicit. Recursive inspection hit access-denied `.tmp` folders before the run learned to skip them.
- DCS-3 readiness needed sharper gating. The playable loop was implementation-ready only because DCS-2 had inputs, outputs, crossing rules, test cases, and a stop condition.
- Verification mode was not explicit enough. Docs-only, code, and game/content runs need different evidence standards.
- Handoff format was too flexible. The workflow should specify when to write layer files, a combined packet, or both.
- Skill conversion needs its own reflection section. The initial workflow note mentions skills, but it does not tell Codex how to evaluate skill-readiness.

## Recommended Skill Shape

Skill name:

```text
dcs-recursive-forge
```

Recommended trigger wording:

```text
Use DCS Recursive Forge on this project, repo, note set, transcript, workflow, or rough system source to create or continue a bounded DCS packet with source evidence, layer gates, verification notes, and a next-run prompt.
```

Recommended frontmatter description:

```yaml
name: dcs-recursive-forge
description: Create or continue bounded Derivational Coordinate System packets from real project evidence. Use when Codex should inspect a repo, project folder, note set, transcript, workflow, or concept; run gated DCS layers such as DCS-0 seed, DCS-1 core, selected DCS-2 expansion, DCS-3 operations, or DCS-4 reflection; write target-local DCS docs; verify outputs against source evidence; and end with a handoff packet plus a next bounded prompt.
```

## Mandatory Skill Steps

1. Resolve the target before writing.
2. Inspect source evidence before choosing layer depth.
3. Declare allowed write locations and output format.
4. Exclude generated/cache folders during inspection.
5. Create or update a run brief.
6. Run only layers allowed by the prompt and readiness gates.
7. Mark every layer as one of: ready and run, ready but skipped, not ready, blocked by approval, or intentionally out of scope.
8. Keep source-evidence tables close to claims.
9. Write exact paths for files created or updated.
10. Verify according to run type before claiming completion.
11. Update or create a handoff packet.
12. End with the next bounded prompt.

## Optional Skill Steps

- Add Mermaid maps when relationships are stable enough to diagram.
- Propose DCS-3 operations without implementing them when the node is ready but execution is out of scope.
- Add DCS-4 skill-readiness notes when the user is explicitly trying to convert the workflow into a skill.
- Use a local web/game verification skill when the DCS-3 output is browser-based.
- Suggest DCS-5, DCS-6, or DCS-7 only as future work unless the user explicitly asks for those layers and the gates pass.
- Compress overgrown packets into a smaller handoff when the DCS docs become too broad.

## Required Inputs

The skill should ask for or infer these inputs:

| Input | Rule |
| --- | --- |
| Target path or source material | Required. Do not assume current working directory unless the user says it is the target. |
| Workflow reference | Optional if the skill already embeds the workflow, but useful for sync with a live workflow file. |
| Allowed write location | Required before writes. Default for repos should be target-local `docs/dcs` when no other docs home exists. |
| Write mode | Required when ambiguous: create files, update existing, or draft only. |
| Maximum layer depth | Required. If omitted, default to DCS-0, DCS-1, selected DCS-2, and DCS-4, with DCS-3 only when explicitly allowed. |
| Layers to skip | Respect explicit user skips. |
| Verification bar | Required before final answer; choose docs-only, code, game/content, or workflow/skill review. |

## Output Location Rules

- Prefer `docs/dcs` under the selected target repo or project folder.
- If continuing an existing packet, write into the existing `docs/dcs` tree.
- Use layer folders when the run creates durable docs: `0-seed`, `1-core`, `2-expansion`, `3-operations`, `4-reflection`.
- Keep one top-level `docs/dcs/DCS_HANDOFF_PACKET.md` as the current navigation and continuation anchor.
- Do not write into the workflow source file unless explicitly asked.
- Do not mix adjacent idea lanes into the selected target's packet unless they are listed as source evidence.

## Generated And Cache Folder Skip Rules

Default skip list:

- `.git`
- `.venv`
- `.tmp`
- `.pip-cache`
- `node_modules`
- `dist`
- `build`
- `out`
- `coverage`
- `.next`
- `.cache`
- `__pycache__`
- large binary export folders unless the user names them as evidence

The skill should record any access-denied folder as skipped noise unless it blocks the requested target evidence.

## Layer Readiness Gates

| Layer | Ready When | Stop When |
| --- | --- | --- |
| DCS-0 Seed | Source can name the thing, user, purpose, primitives, and initial coordinates. | Identity, target, or purpose is unclear. |
| DCS-1 Core | Seed supports canonical docs or extraction from existing spec/handoff files. | Core docs conflict or need user approval. |
| Selected DCS-2 Expansion | One coordinate has enough evidence for its own node document. | Expansion would invent unsupported nodes. |
| DCS-3 Operations | A DCS-2 node has clear inputs, outputs, constraints, tests, and implementation path. | Execution is not allowed, the node lacks tests, or operations would create premature automation. |
| DCS-4 Reflection | Enough docs or runtime outputs exist to compare gaps, repeats, weak points, and reusable patterns. | Reflection would become speculative because prior layers are missing. |
| DCS-5 Visual Intelligence | Relationships are stable enough that a diagram clarifies rather than decorates. | Visuals would hide uncertainty or become cosmetic. |
| DCS-6 Multi-Agent | Ownership boundaries are clear enough that agents will not collide. | Files, modules, or decision rights are ambiguous. |
| DCS-7 Living System | A manual maintenance loop has been proven over repeated runs. | Automation would replace an unproven workflow. |

## Verification Requirements

| Run Type | Minimum Verification |
| --- | --- |
| Docs-only DCS pass | Re-read changed docs, check source evidence links or paths, confirm layer statuses and next prompt are coherent. |
| Repo/source mapping pass | Inspect real files, avoid generated folders, list exact source evidence, and avoid claims not supported by source. |
| Code DCS-3 pass | Run the smallest relevant tests or commands, record command results, and update operation docs with failures as well as successes. |
| Browser game/content pass | Serve the app, run browser or Playwright checks, inspect screenshots, verify text-state hooks if available, and test content data plus UI flow. |
| Workflow/skill reflection pass | Compare the workflow against at least one real run, identify mandatory and optional steps, define trigger wording, and include a next skill-building prompt. |
| Blocked pass | State what was attempted, exact blocker text, what remains unverified, and the next safe prompt. |

## Bounded Prompt Templates

### First DCS Packet

```text
Use DCS Recursive Forge on [target path]. Inspect the source first. Write only under [output path]. Run DCS-0, DCS-1, selected DCS-2, and DCS-4 only. Do not enter DCS-3, DCS-5, DCS-6, or DCS-7. Include source evidence, Mermaid only if useful, verification notes, and a next bounded prompt.
```

### DCS-3 Operations

```text
Continue DCS Recursive Forge from [handoff packet]. Re-read the DCS docs and source files first. Run only DCS-3 operations for [specific node]. Implement only the smallest operation described by the node. Verify with [test command/browser check/manual proof]. Update the DCS-3 operation note and handoff packet, then stop with the next bounded prompt.
```

### DCS-4 Skill Readiness

```text
Continue DCS Recursive Forge from [handoff packet]. Run a bounded DCS-4 reflection pass only. Do not change runtime code. Review the completed DCS layers as evidence for turning the workflow into a skill. Identify mandatory steps, optional steps, trigger wording, inputs, output rules, layer gates, verification requirements, risks of lifting bounds, and the next skill-building prompt.
```

## Risks Of Lifting Bounds Too Early

- The run may expand every named coordinate instead of the one with evidence.
- DCS-3 may create scripts, schemas, or automation before inputs and outputs are stable.
- DCS-5 diagrams may make uncertain relationships look settled.
- DCS-6 agentization may create ownership conflicts before file boundaries are clear.
- DCS-7 automation may turn a manual experiment into brittle maintenance machinery.
- Prototype work and workflow-design work may blur, making neither easy to verify.
- Handoff packets may become long summaries instead of clear continuation anchors.

## Benefits Of Lifting Bounds Deliberately

- Broader exploration can reveal hidden shared engines, reusable workflows, or missing lanes.
- Later DCS-5 maps can help navigation once relationships are stable.
- DCS-6 ownership can help larger repos after boundaries are proven.
- DCS-7 automation can be worthwhile after repeated manual maintenance succeeds.

Bounds should be lifted only when the current layer has a verified handoff and the next layer's readiness gate passes.

## Skill Readiness Verdict

`dcs-recursive-forge` is ready for a first skill draft, but not yet for heavy automation.

Recommended first skill shape:

- `SKILL.md` with the concise workflow, trigger description, layer gates, skip list, output rules, verification modes, and bounded prompt templates.
- Optional `references/dcs-recursive-forge-workflow.md` copied or summarized from the live workflow if the skill should avoid depending on `F:\toakezg`.
- No scripts in the first draft. The workflow is judgment-heavy, and scripts would be premature until repeated packet shapes are stable.
- Forward-test after drafting on two targets: one docs-only repo and one implementation-ready node.

## Next Bounded Prompt

```text
Use the skill-creator workflow to draft a new local Codex skill named dcs-recursive-forge from the evidence in F:\projects\game-nanny\thread-thinker\docs\dcs\4-reflection\DCS_RECURSIVE_FORGE_SKILL_READINESS.md and the workflow source at F:\toakezg\workflows\dcs-recursive-forge-workflow.md. Do not modify the Thread Thinker gameplay code. Ask before writing outside the approved skill location. Create only the first skill draft: SKILL.md plus optional references if needed. Keep the skill concise, include trigger wording in the frontmatter description, include layer gates, skip rules, output-location rules, verification modes, and bounded prompt templates. Run the skill validation script if available, then report exact files created and the next forward-test prompt.
```
