# DCS-3 Operation: Network Data Integrity

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

Layer status: ready and run

Operation scope: `data/network.yaml` node and edge endpoint consistency

## Operation Purpose

This DCS-3 pass resolved the integrity gap recorded in the DCS-2 symbolic network surface: `data/network.yaml` had edge endpoints for `art` and `tarot`, but those IDs were not declared in the node list.

The operation stayed inside the smallest valid repair:

- add `art` and `tarot` as declared YAML nodes
- preserve the existing edge structure
- avoid changing Python runtime code
- avoid changing `web/network_view.html`
- avoid entering DCS-5, DCS-6, or DCS-7

## Source Evidence

| Evidence | Reading |
| --- | --- |
| `data/network.yaml` | `juxta` already uses tags `[symbolic, art, tarot]`; edges reference `obsidian -> art` and `art -> tarot`. |
| `data/themes.yaml` | `symbolic`, `art`, and `tarot` all have defined color entries. |
| `obsidian_vault/Nodes/Juxta.md` | Juxta is described through tarot wall, symbolic grids, and placements. |
| `obsidian_vault/Mythic Nexus.md` | The project invites editing YAML to shape the graph and adding new projects, people, and concepts. |
| `mythicnexus/network_model.py` | NetworkX would implicitly add missing edge endpoints, which can hide YAML drift. |

## Change Made

Added two declared nodes to `data/network.yaml`:

```yaml
- id: art
  label: "Art"
  tags: [symbolic, art]
- id: tarot
  label: "Tarot"
  tags: [symbolic, tarot]
```

This keeps `obsidian -> art` and `art -> tarot` meaningful without inventing new runtime behavior.

## Verification Plan

1. Parse `data/network.yaml`.
2. Confirm every edge endpoint exists in the declared node list.
3. Load the config through `mythicnexus.data_loader.load_all`.
4. Build a `NexusGraph` and call `to_nx`.
5. Confirm graph node and edge counts match the YAML model.

## Verification Results

| Check | Result |
| --- | --- |
| YAML parse and endpoint check | Passed: 9 nodes, 19 edges, `missing_edge_nodes []`. |
| Config load through `load_all` | Passed: `load_all_ok True`, `network_nodes 9`, `network_edges 19`, `theme_colors 18`. |
| Project venv check | Blocked: `.venv\Scripts\python.exe` points to missing `C:\Users\nvn4_\AppData\Local\Programs\Python\Python313\python.exe`. |
| System Python dependency check | Blocked for graph construction: `networkx_spec None`. |
| `NexusGraph.to_nx` runtime check | Not verified in this pass because `networkx` is unavailable in system Python and the local venv is broken. |

The data operation itself is verified. Full Python graph runtime verification remains blocked by the local Python environment, not by the YAML data change.

## Layer Boundary

This operation did not align `web/network_view.html` to YAML. That drift remains a future DCS-3 or DCS-5 candidate because the web view is currently a separate static graph surface.

## Operation Map

```mermaid
flowchart TD
    A[DCS-2 symbolic network surface] --> B[Integrity gap]
    B --> C[Edges mention art and tarot]
    C --> D[Check source evidence]
    D --> E[Add art node]
    D --> F[Add tarot node]
    E --> G[All edge endpoints declared]
    F --> G
    G --> H[Python graph load verification]
```

## Stable Structures Unlocked

The operation stabilizes the graph-data foundation enough to support later bounded passes:

- DCS-3 can now test graph data with endpoint validation as a repeatable operation.
- DCS-5 can later inspect visual drift between YAML, generated snapshots, sigils, and the static web view.
- DCS-6 can later define deterministic local roles such as data steward, visual-surface reviewer, and notes-link reviewer.
- DCS-7 can later consider an in-memory feedback loop for graph integrity checks before any persistence or automation.

## Environment Gate

Before any runtime-heavy DCS-3, DCS-5, DCS-6, or DCS-7 pass, the local Python environment should be repaired or recreated. The current `.venv` is tied to a missing Python 3.13 interpreter while the available system Python is 3.14 and does not have `networkx` installed.
