# Mythic Nexus DCS-0 Seed

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

User-supplied container: `F:\projects\MythicNexus`

Layer status: ready and run

## Seed Identity

Mythic Nexus is a small hybrid showcase project that connects symbolic systems, graph modeling, local Python tooling, static web display, an Obsidian-style note vault, and a World of Warcraft addon stub.

The current project is best understood as a symbolic network prototype, not as a finished application. Its durable center is a hand-editable YAML graph that can be loaded into Python, visualized through NetworkX and Matplotlib, rendered as an SVG sigil, and echoed in static web and Obsidian notes.

## Initial Coordinates

| Coordinate | Current Evidence | Seed Reading |
| --- | --- | --- |
| Project identity | `README.md` describes a "Hybrid Showcase Project" and lists Python visualizer, YAML/JSON config, SVG sigil, static HTML network view, docs/lore/roadmap, WoW addon stub, and Obsidian vault. | A showcase/prototype for graph-based symbolic connections. |
| Primary data | `data/network.yaml` defines `seed`, `decay`, `jitter`, nodes, and weighted edges. | YAML graph is the central editable artifact. |
| Runtime shell | `run.py` loads config, builds `NexusGraph`, exports images, regenerates sigils, or animates ticks. | Python scripts operate on the graph rather than serving a full app. |
| Core model | `mythicnexus/network_model.py` defines `NexusGraph`, `to_nx`, and `tick`. | Network behavior is small, inspectable, and currently local. |
| Symbolic notes | `obsidian_vault/Mythic Nexus.md` describes the project as a hybrid of symbols, systems, and code. | Obsidian notes explain intent and future meaning. |
| Web surface | `web/network_view.html` embeds an offline SVG graph and local interaction buttons. | The web view is a static companion surface, not yet data-bound to YAML. |
| Addon surface | `wow_addon_stub/README.md` and Lua stub expose `/mnx`. | The WoW lane is a stub, not an integrated ingestion loop. |

## Primitives

- Node: a named idea, tool, game lane, note system, or symbolic domain.
- Edge: a weighted relationship between nodes.
- Tag/theme: a color and category cue from `data/themes.yaml`.
- Tick: a local update step that decays and jitters edge weights.
- Snapshot: a graph image export.
- Sigil: deterministic SVG generated from seed and node labels.
- Vault note: an Obsidian-style explanation layer around graph nodes.
- Stub addon: a future-facing WoW bridge placeholder.

## Seed Map

```mermaid
flowchart TD
    A[Mythic Nexus seed] --> B[YAML network]
    A --> C[Python graph tooling]
    A --> D[Symbolic notes]
    A --> E[Static web view]
    A --> F[WoW addon stub]

    B --> B1[data/network.yaml]
    B --> B2[data/themes.yaml]
    C --> C1[run.py]
    C --> C2[mythicnexus/network_model.py]
    C --> C3[visualizer and sigil]
    D --> D1[obsidian_vault]
    E --> E1[web/network_view.html]
    F --> F1[wow_addon_stub]
```

## Boundaries

This pass does not run DCS-3 operations, does not modify runtime code, and does not enter DCS-5 visual diagnostics, DCS-6 roles or agents, or DCS-7 automation.

The outer folder `F:\projects\MythicNexus` is a container. The inspected project root is the nested `F:\projects\MythicNexus\MythicNexus`.
