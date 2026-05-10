# Mythic Nexus — Hybrid Showcase Project

A wholesome-but-deep demo that fuses our past ideas into one runnable project:
- **Python app**: symbolic network visualizer with dynamic connection strength (NexusFlow vibes).
- **Configs**: editable **YAML** + **JSON** that shape the graph.
- **Visuals**: auto-generated **SVG sigil** and static HTML network view.
- **Docs**: lore + roadmap.
- **Bonus**: a tiny **WoW addon stub** and a starter **Obsidian-style vault**.

> Built for: NVN (Geelong, AU). Date: 2025-08-16

---

## 🔧 Quick Start

### 1) Install
```bash
cd MythicNexus
python -m venv .venv
# Windows PowerShell:
. .venv/Scripts/Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
```

### 2) Run the visualizer
```bash
python run.py
```
- A Matplotlib window will appear.
- Nodes = concepts (WoW, Juxta, Obsidian, AI, Music…).
- Edges = connection strengths that **decay** or **strengthen** per tick.
- Hit **Q** in the window or **CTRL+C** in the terminal to quit.

### 3) Tweak the graph
Edit `data/network.yaml` (nodes/edges) and run again.  
The **edge weights** are interpreted as "connection strength" and influence the layout / visuals.

### 4) Generate a fresh sigil
```bash
python run.py --sigil
```
Creates/overwrites `visuals/mythic_sigil.svg` from the current network + seed.

### 5) Export a snapshot (no UI)
```bash
python run.py --export
```
Saves `visuals/network_snapshot.png` without opening an interactive window.

---

## 📂 What’s Inside

```
MythicNexus/
├─ run.py                      # CLI entry-point
├─ requirements.txt
├─ README.md
├─ LICENSE
├─ mythicnexus/
│  ├─ __init__.py
│  ├─ config.py               # loads YAML/JSON configs
│  ├─ data_loader.py
│  ├─ network_model.py
│  ├─ visualizer.py
│  ├─ sigil.py                # makes an SVG "sigil" from the network
│  └─ utils.py
├─ data/
│  ├─ network.yaml            # nodes + edges + initial weights
│  └─ themes.yaml             # optional tags / colors / categories
├─ visuals/
│  ├─ mythic_sigil.svg        # generated (also a seeded default ships)
│  └─ logo.svg
├─ web/
│  ├─ network_view.html       # static, CDN-free visualization
│  ├─ styles.css
│  └─ script.js
├─ obsidian_vault/
│  ├─ 00 Index.md
│  ├─ Mythic Nexus.md
│  └─ Nodes/
│     ├─ WoW.md
│     ├─ Juxta.md
│     ├─ NexusFlow.md
│     ├─ Obsidian.md
│     ├─ AI.md
│     └─ Music.md
└─ wow_addon_stub/
   ├─ MythicNexusStub.toc
   ├─ MythicNexusStub.lua
   └─ README.md
```

---

## ✨ Notes & Philosophy

- **Wholesome**: Single `pip install -r requirements.txt`, then `python run.py`.
- **Deep**: Network structure mirrors your projects; connections change over time.
- **Functional**: Real code, real configs, editable notes, and a WoW addon stub.
- **Inspirational**: Treat this as a launchpad for the bigger portfolio pack later.

---

## 🧭 Roadmap Hints

- Add D3/Force-graph web view with live updates via a Flask websocket.
- Export GIFs of layout evolution (requires `imageio`).
- Read an Obsidian vault folder and auto-map backlinks into the graph.
- Ingest a WoW addon folder and visualize dependencies/events as nodes.

---

## 🪪 License

MIT — do anything, just keep the copyright notice.
