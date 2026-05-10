# DCS-3 Operation: Environment Verification

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

Layer status: ready and run

Operation scope: repair local Python environment only enough to verify the existing graph runtime

## Operation Purpose

The previous DCS-3 data-integrity operation verified `data/network.yaml`, but full runtime verification was blocked because `.venv\Scripts\python.exe` pointed to a missing Python 3.13 interpreter and system Python did not have `networkx`.

This operation repaired the local environment without changing graph behavior, visuals, web code, Obsidian notes, addon code, persistence, automation, or higher DCS layers.

## Source Evidence

| Evidence | Reading |
| --- | --- |
| `.venv/pyvenv.cfg` before repair | Pointed to missing `C:\Users\nvn4_\AppData\Local\Programs\Python\Python313\python.exe`. |
| `requirements.txt` | Declares only `networkx`, `PyYAML`, `matplotlib`, and `tqdm`. |
| `run.py` | Builds `NexusGraph`, calls `to_nx`, and can export or animate. |
| `mythicnexus/network_model.py` | Requires `networkx` and uses `nx.Graph()`. |
| `data/network.yaml` | Current graph source has 9 declared nodes and 19 edge records. |

## Change Made

Recreated `.venv` using the available Python 3.14 interpreter:

```powershell
python -m venv --clear .venv
```

Installed only the repo requirements:

```powershell
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

No project source files were changed by the environment repair.

## Verification Commands

```powershell
python -c "import sys; print(sys.executable); print(sys.version)"
Test-Path .venv\Scripts\python.exe; if (Test-Path .venv\Scripts\python.exe) { .venv\Scripts\python.exe -c "import sys; print(sys.executable)" }
Get-Content -Raw .venv\pyvenv.cfg
python -m venv --clear .venv
.venv\Scripts\python.exe -c "import sys; print(sys.executable); print(sys.version)"
Get-Content -Raw .venv\pyvenv.cfg
.venv\Scripts\python.exe -m pip install -r requirements.txt
@'
import yaml
from pathlib import Path
p = Path('data/network.yaml')
data = yaml.safe_load(p.read_text(encoding='utf-8'))
nodes = {n['id'] for n in data.get('nodes', [])}
edges = data.get('edges', [])
missing = sorted({endpoint for e in edges for endpoint in (e.get('source'), e.get('target')) if endpoint not in nodes})
print('nodes', len(nodes), sorted(nodes))
print('edges', len(edges))
print('missing_edge_nodes', missing)
'@ | .venv\Scripts\python.exe -
@'
from pathlib import Path
from mythicnexus.data_loader import load_all
from mythicnexus.network_model import NexusGraph
cfg = load_all(Path('data'))
net = cfg['network']
graph = NexusGraph(nodes=net['nodes'], edges=net['edges'], decay=net.get('decay', 0.01), jitter=net.get('jitter', 0.02))
G = graph.to_nx()
print('loaded_nodes', len(net['nodes']))
print('loaded_edges', len(net['edges']))
print('nx_nodes', G.number_of_nodes())
print('nx_edges', G.number_of_edges())
print('has_art', G.has_node('art'))
print('has_tarot', G.has_node('tarot'))
first_edge = next(iter(G.edges(data=True)))
print('first_edge_before', first_edge[0], first_edge[1], round(first_edge[2]['weight'], 4))
graph.tick(G)
first_edge_after = next(iter(G.edges(data=True)))
print('first_edge_after', first_edge_after[0], first_edge_after[1], round(first_edge_after[2]['weight'], 4))
'@ | .venv\Scripts\python.exe -
.venv\Scripts\python.exe -c "import networkx, yaml, matplotlib, tqdm; print('networkx', networkx.__version__); print('yaml', yaml.__version__); print('matplotlib', matplotlib.__version__); print('tqdm', tqdm.__version__)"
```

## Verification Results

| Check | Result |
| --- | --- |
| Available Python | `C:\Users\natha\AppData\Local\Python\pythoncore-3.14-64\python.exe`, Python 3.14.4. |
| Pre-repair venv | Broken: `.venv\Scripts\python.exe` pointed to missing Python 3.13 path. |
| Recreated venv | Passed: `.venv\Scripts\python.exe` now runs from `F:\projects\MythicNexus\MythicNexus\.venv\Scripts\python.exe`. |
| Installed requirements | Passed: installed only `requirements.txt`. Pip emitted cache deserialization warnings, but install succeeded. |
| Installed package versions | `networkx 3.6.1`, `yaml 6.0.3`, `matplotlib 3.10.9`, `tqdm 4.67.3`. |
| YAML endpoint check | Passed: 9 nodes, 19 edge records, `missing_edge_nodes []`. |
| Runtime graph construction | Passed: `loaded_nodes 9`, `loaded_edges 19`, `nx_nodes 9`, `nx_edges 17`, `has_art True`, `has_tarot True`. |
| In-memory tick | Passed: one edge weight changed in memory after `graph.tick(G)`. |

## New DCS Observation

`data/network.yaml` has 19 edge records, while `NexusGraph.to_nx()` produces 17 NetworkX edges. This is expected from the current code because `NexusGraph.to_nx()` uses `nx.Graph()`, an undirected graph, and reciprocal edge records collapse into one graph edge.

This is not an environment failure. It is a graph semantics decision point:

- if reciprocal records are meant to represent direction or separate strength, the model should not use a plain undirected graph;
- if reciprocal records are redundant, the YAML can be simplified later;
- if reciprocal records are intentionally tolerated, the docs should state that the runtime graph collapses them.

## Layer Boundary

This operation did not run `python run.py --export` because the non-writing `NexusGraph.to_nx` path was enough to verify runtime graph construction. No visual output was regenerated.

No DCS-5 visual diagnostics, DCS-6 roles/agents, or DCS-7 automation were opened.

## Fresh Verification Rerun

This pass re-read the DCS packet and source surface, reused the repaired `.venv`, and re-checked the existing graph runtime without changing project code.

Commands run:

```powershell
.venv\Scripts\python.exe -c "import sys, networkx, yaml, matplotlib, tqdm; print('python', sys.version.split()[0]); print('exe', sys.executable); print('networkx', networkx.__version__); print('yaml', yaml.__version__); print('matplotlib', matplotlib.__version__); print('tqdm', tqdm.__version__)"
@'
import yaml
from pathlib import Path
p = Path('data/network.yaml')
data = yaml.safe_load(p.read_text(encoding='utf-8'))
nodes = {n['id'] for n in data.get('nodes', [])}
edges = data.get('edges', [])
missing = sorted({endpoint for e in edges for endpoint in (e.get('source'), e.get('target')) if endpoint not in nodes})
print('nodes', len(nodes), sorted(nodes))
print('edges', len(edges))
print('missing_edge_nodes', missing)
'@ | .venv\Scripts\python.exe -
@'
from pathlib import Path
from mythicnexus.data_loader import load_all
from mythicnexus.network_model import NexusGraph
cfg = load_all(Path('data'))
net = cfg['network']
graph = NexusGraph(nodes=net['nodes'], edges=net['edges'], decay=net.get('decay', 0.01), jitter=net.get('jitter', 0.02))
G = graph.to_nx()
print('loaded_nodes', len(net['nodes']))
print('loaded_edges', len(net['edges']))
print('nx_nodes', G.number_of_nodes())
print('nx_edges', G.number_of_edges())
print('has_art', G.has_node('art'))
print('has_tarot', G.has_node('tarot'))
'@ | .venv\Scripts\python.exe -
Get-Content .venv\pyvenv.cfg
```

Results:

- `.venv\Scripts\python.exe` reports Python 3.14.4 at `F:\projects\MythicNexus\MythicNexus\.venv\Scripts\python.exe`.
- Package imports succeeded for `networkx 3.6.1`, `yaml 6.0.3`, `matplotlib 3.10.9`, and `tqdm 4.67.3`.
- YAML endpoint verification returned `nodes 9`, `edges 19`, and `missing_edge_nodes []`.
- Runtime graph verification returned `loaded_nodes 9`, `loaded_edges 19`, `nx_nodes 9`, `nx_edges 17`, `has_art True`, and `has_tarot True`.
- `run.py --export` was not needed for this pass because the non-writing `NexusGraph.to_nx` path already verified the graph runtime.
