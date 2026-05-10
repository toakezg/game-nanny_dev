# DCS-2 Expansion: Symbolic Network Surface

Date: 2026-05-10

Layer status: ready and run

Selected node: symbolic network surface

## Why This Node

The symbolic network surface is the clearest real coordinate in Mythic Nexus. It touches the central YAML data, Python model, graph visualization, SVG sigil, static web view, and Obsidian notes without requiring runtime changes or speculative automation.

## Node Definition

The symbolic network surface is the project area where named concepts become graph nodes, relationships become weighted edges, and the same network can be viewed as data, code, image, sigil, web display, and notes.

## Evidence Map

| Surface | Evidence | Current State |
| --- | --- | --- |
| Data | `data/network.yaml` | Declares seed, decay, jitter, nodes, and edges. |
| Themes | `data/themes.yaml` | Declares tag color palettes and descriptions. |
| Model | `mythicnexus/network_model.py` | Converts data into a NetworkX graph and updates edge weights. |
| Runner | `run.py` | Selects snapshot/export, sigil regeneration, or animation. |
| Visualizer | `mythicnexus/visualizer.py` | Draws snapshots and animations. |
| Sigil | `mythicnexus/sigil.py` | Generates deterministic radial SVG from seed and node labels. |
| Web | `web/network_view.html` | Shows an embedded static SVG graph with randomize and reset controls. |
| Notes | `obsidian_vault/Mythic Nexus.md` and `obsidian_vault/Nodes/*.md` | Explain symbolic intent and future node meanings. |

## Input And Output Shape

```mermaid
flowchart TD
    A[data/network.yaml] --> B[Config load]
    C[data/themes.yaml] --> B
    B --> D[NexusGraph]
    D --> E[NetworkX graph]
    E --> F[Snapshot or animation]
    B --> G[SVG sigil]
    H[Obsidian notes] -. interpret .-> A
    I[web/network_view.html] -. parallel static graph .-> A
```

## Current Integrity Notes

Source inspection originally found one important data integrity issue:

- `data/network.yaml` declared 7 nodes: `ai`, `juxta`, `music`, `nexusflow`, `obsidian`, `psych`, and `wow`.
- The same file declared 19 edges.
- Edge endpoints included `art` and `tarot`, but those IDs were not declared in the nodes list.
- NetworkX would implicitly add missing edge endpoints when edges are added, so this could render without failing while still drifting from the hand-authored node list.

The DCS-3 data-integrity operation resolved this by declaring `art` and `tarot` as nodes. The YAML graph now has 9 declared nodes and 19 edges, with no missing edge endpoints.

The web surface also has a drift risk:

- `web/network_view.html` embeds its own graph data.
- The embedded web graph is not generated from `data/network.yaml`.
- This can be acceptable for a static demo, but it should be treated as a separate surface unless a future operation intentionally aligns it.

## Expansion Boundary

This DCS-2 node now anchors a completed DCS-3 data-integrity operation. It still does not authorize broad generation, web rewrites, or higher-layer automation.

## Stable Derivation Families

```mermaid
flowchart TD
    A[Symbolic network surface] --> B[Data integrity family]
    A --> C[Visual surface family]
    A --> D[Notes relation family]
    A --> E[Runtime pulse family]

    B --> B1[Declared node IDs]
    B --> B2[Declared edge endpoints]
    B --> B3[Repeatable YAML parser check]

    C --> C1[Static web graph]
    C --> C2[Generated snapshot]
    C --> C3[Generated sigil]

    D --> D1[Obsidian node notes]
    D --> D2[Future backlink extraction]

    E --> E1[Decay and jitter tick]
    E --> E2[Future in-memory integrity loop]
```

| Family | Stable Now | Not Yet Opened |
| --- | --- | --- |
| Data integrity | Declared nodes and edge endpoints can be validated. | Schema formalization or automated repair. |
| Visual surface | Python outputs and static web surface are identifiable. | DCS-5 drift overlays or web/YAML alignment. |
| Notes relation | Obsidian notes explain intent for several nodes. | Automatic backlink parsing. |
| Runtime pulse | `tick` mutates graph weights in memory. | Persistence, scheduled automation, or external ingestion. |
