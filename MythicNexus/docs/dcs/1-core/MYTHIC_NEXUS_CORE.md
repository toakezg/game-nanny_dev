# Mythic Nexus DCS-1 Core

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

Layer status: ready and run

## Core Contract

Mythic Nexus currently works as a local symbolic graph showcase:

1. `data/network.yaml` and `data/themes.yaml` define the graph data and theme cues.
2. `run.py` loads that data and chooses a local output mode.
3. `mythicnexus/network_model.py` converts the YAML graph into a NetworkX graph and mutates edge weights through decay and jitter.
4. `mythicnexus/visualizer.py` can draw a snapshot or animate ticks.
5. `mythicnexus/sigil.py` can generate a deterministic SVG sigil.
6. `web/network_view.html` presents a static offline graph view with embedded data.
7. `obsidian_vault` notes describe the intended meaning and future expansion lanes.
8. `wow_addon_stub` is a placeholder integration lane, not an active data source.

## Source Evidence

| Claim | Evidence |
| --- | --- |
| The project is a hybrid showcase rather than a production app. | `README.md` describes Python visualizer, YAML/JSON configs, SVG sigil, static HTML network view, docs/lore/roadmap, WoW addon stub, and Obsidian vault. |
| YAML is the central graph source for Python. | `run.py` calls `load_config(data_dir)`, then builds `NexusGraph(cfg["network"])`. |
| Graph mutation is local and deterministic enough to inspect. | `mythicnexus/network_model.py` stores edge weights, applies decay, and applies bounded random jitter in `tick`. |
| The web view is independent from the YAML loader. | `web/network_view.html` embeds its own `DATA` object instead of loading `data/network.yaml`. |
| The Obsidian vault is conceptual documentation. | `obsidian_vault/Mythic Nexus.md` frames the project as a hybrid of symbols, systems, and code. |
| The WoW lane is stub-level. | `wow_addon_stub/README.md` calls it a minimal addon stub and lists `/mnx`. |

## Stable Zones

- YAML graph data exists and is small enough to audit by hand.
- YAML graph node IDs now cover every edge endpoint after the DCS-3 data-integrity operation.
- Python graph loading, visualization, and sigil modules are separated by file.
- Obsidian notes provide human-readable intent around the graph.
- The static web view is self-contained and does not require a server-side app.

## Unstable Or Unresolved Zones

- `data/network.yaml` previously had edges that referenced `art` and `tarot` without declared node entries; this was resolved in `docs/dcs/3-operations/DATA_INTEGRITY_OPERATION.md`.
- `web/network_view.html` embeds graph data that differs from `data/network.yaml`.
- `backup/` contains older graph and visual artifacts, but this pass did not treat backup files as primary evidence.
- Roadmap ideas in `README.md`, such as Flask websockets, Obsidian parsing, and WoW combat logging, are not implemented in the inspected runtime.

## Stable Formation Gates

The project now has a stronger derivation chain:

```mermaid
flowchart TD
    A[DCS-1 core: YAML graph is canonical for Python] --> B[DCS-2 node: symbolic network surface]
    B --> C[DCS-3 operation: edge endpoints must be declared nodes]
    C --> D[DCS-4 reflection: stable structures and next gates]
    D --> E[DCS-5 possible: visual drift diagnostics]
    D --> F[DCS-6 possible: deterministic local review roles]
    D --> G[DCS-7 possible: in-memory integrity loop]

    E -. requires approval .-> H[No cosmetic visual pass yet]
    F -. requires approval .-> I[No agents yet]
    G -. requires approval .-> J[No persistence or automation yet]
```

| Future Layer | Stable Condition Required | Current Readiness |
| --- | --- | --- |
| DCS-3 repeat operation | YAML node/edge invariants are explicit and testable. | Ready for data checks and small data repairs. |
| DCS-5 visual diagnostics | YAML graph and visual surfaces are stable enough to compare. | Possible next, but only as diagnostic drift maps, not polish. |
| DCS-6 local roles | File ownership and review responsibilities are clear. | Possible later as deterministic local roles, not agents. |
| DCS-7 living loop | A manual integrity check has repeated value over cycles. | Not ready for persistence; possible only as in-memory check design. |

## Core Map

```mermaid
flowchart LR
    YAML[data/network.yaml + themes.yaml] --> Loader[config.py + data_loader.py]
    Loader --> Model[NexusGraph]
    Model --> NX[NetworkX graph]
    NX --> Snapshot[Matplotlib snapshot or animation]
    YAML --> Sigil[SVG sigil generator]
    Notes[obsidian_vault notes] -. explain intent .-> YAML
    Web[web/network_view.html] -. static companion data .-> YAML
    Addon[wow_addon_stub] -. future lane .-> YAML
```

## Layer Readiness

| Layer | Status | Reason |
| --- | --- | --- |
| DCS-0 Seed | ready and run | Source identity, target, purpose, and primitives are clear. |
| DCS-1 Core | ready and run | Core files and boundaries are inspectable. |
| Selected DCS-2 Expansion | ready and run | The symbolic network surface has enough evidence for a focused node. |
| DCS-3 Operations | ready and run | The approved data-integrity operation declared missing YAML endpoint nodes. |
| DCS-4 Reflection | ready and run | Stable structures were reviewed after the operation. |
| DCS-5 Visual Intelligence | ready but skipped | Visual drift diagnostics are plausible but not opened in this pass. |
| DCS-6 Local Roles / Agents | ready but skipped | Deterministic local roles are plausible but not opened in this pass. |
| DCS-7 Living System | not ready | Persistence and automation are not approved; only an in-memory check design is plausible later. |
