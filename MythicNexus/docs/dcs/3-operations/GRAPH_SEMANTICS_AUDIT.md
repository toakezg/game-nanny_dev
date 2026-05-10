# DCS-3 Operation: Graph Semantics Audit

Date: 2026-05-10

Target root: `F:\projects\MythicNexus\MythicNexus`

Layer status: ready and run

Operation scope: reciprocal edge records in `data/network.yaml` under the current undirected `nx.Graph()` model

## Operation Purpose

This audit checked whether the reciprocal edge records in `data/network.yaml` are intentional semantic data or redundant runtime entries under the current model.

The pass stayed audit-first:

- no graph behavior changes
- no visuals changes
- no web changes
- no Obsidian changes
- no addon changes
- no environment changes
- no DCS-5, DCS-6, or DCS-7 entry

## Source Evidence

| Evidence | Reading |
| --- | --- |
| `data/network.yaml` | Contains 19 edge records over 9 declared nodes. |
| `mythicnexus/network_model.py` | Builds `nx.Graph()`, so repeated undirected pairs collapse into one edge. |
| `run.py` | Loads the graph through `NexusGraph.to_nx()` before export or animation. |
| `.venv/pyvenv.cfg` | Confirms the local environment runs from the repaired Python 3.14 venv. |

## Verification Commands

```powershell
@'
import yaml
from pathlib import Path
from collections import defaultdict
import networkx as nx

p = Path('data/network.yaml')
data = yaml.safe_load(p.read_text(encoding='utf-8'))
nodes = {n['id'] for n in data.get('nodes', [])}
edges = data.get('edges', [])
missing = sorted({endpoint for e in edges for endpoint in (e.get('source'), e.get('target')) if endpoint not in nodes})
print('nodes', len(nodes))
print('edges', len(edges))
print('missing_edge_nodes', missing)

by_pair = defaultdict(list)
for idx, e in enumerate(edges):
    a = e.get('source')
    b = e.get('target')
    key = tuple(sorted((a, b)))
    by_pair[key].append((idx, a, b, float(e.get('weight', 1.0))))

reciprocals = []
for key, items in sorted(by_pair.items()):
    if len(items) > 1:
        reciprocals.append((key, items))

print('reciprocal_pair_count', len(reciprocals))
for key, items in reciprocals:
    print('pair', key, 'records', items)

G = nx.Graph()
for n in data.get('nodes', []):
    G.add_node(n['id'], **n)
for e in edges:
    G.add_edge(e['source'], e['target'], weight=float(e.get('weight', 1.0)))
print('nx_nodes', G.number_of_nodes())
print('nx_edges', G.number_of_edges())
for key, items in reciprocals:
    u, v = key
    print('graph_edge', key, 'weight', G[u][v]['weight'])
'@ | .venv\Scripts\python.exe -
```

## Verification Results

| Check | Result |
| --- | --- |
| Missing endpoints | Passed: `missing_edge_nodes []`. |
| Reciprocal pairs | Passed: 2 reciprocal pairs found, `('juxta', 'wow')` and `('nexusflow', 'wow')`. |
| YAML-to-NetworkX collapse | Passed: 19 YAML edge records collapse to 17 `nx.Graph()` edges. |
| Weight overwrite behavior | Passed: the later reciprocal record wins in `nx.Graph()`; both reciprocal edges resolve to weight `0.1`. |

## Semantic Decision

The reciprocal records are redundant under the current undirected runtime model.

They are still meaningful as authored source data, but the current implementation does not preserve them as distinct runtime relationships. Because their weights differ, they are not harmless duplicates: the later record overwrites the earlier one during graph construction.

No data cleanup was made in this audit because the evidence is enough to document the lossiness, but not enough to justify changing the source representation without a clearer design decision about directionality or merge rules.

## Next Gate

The next safe move is either:

- normalize the YAML edge list to a single authoritative record per undirected pair, or
- change the graph model to represent directionality or multiedge semantics if the reciprocal records are intended to stay distinct.

No higher DCS layer was opened.

## Fresh Rerun

This pass rechecked the same graph-semantics question without changing source data or runtime code.

Commands run:

```powershell
@'
import yaml
from pathlib import Path
from collections import defaultdict
import networkx as nx

p = Path('data/network.yaml')
data = yaml.safe_load(p.read_text(encoding='utf-8'))
nodes = {n['id'] for n in data.get('nodes', [])}
edges = data.get('edges', [])
missing = sorted({endpoint for e in edges for endpoint in (e.get('source'), e.get('target')) if endpoint not in nodes})
print('nodes', len(nodes))
print('edges', len(edges))
print('missing_edge_nodes', missing)

by_pair = defaultdict(list)
for idx, e in enumerate(edges):
    a = e.get('source')
    b = e.get('target')
    key = tuple(sorted((a, b)))
    by_pair[key].append((idx, a, b, float(e.get('weight', 1.0))))

reciprocals = [(key, items) for key, items in sorted(by_pair.items()) if len(items) > 1]
print('reciprocal_pair_count', len(reciprocals))
for key, items in reciprocals:
    print('pair', key, 'records', items)

G = nx.Graph()
for n in data.get('nodes', []):
    G.add_node(n['id'], **n)
for e in edges:
    G.add_edge(e['source'], e['target'], weight=float(e.get('weight', 1.0)))
print('nx_nodes', G.number_of_nodes())
print('nx_edges', G.number_of_edges())
for key, items in reciprocals:
    u, v = key
    print('graph_edge', key, 'weight', G[u][v]['weight'])
'@ | .venv\Scripts\python.exe -
```

Results:

- YAML endpoint verification returned `nodes 9`, `edges 19`, and `missing_edge_nodes []`.
- Reciprocal pair count remained `2`: `('juxta', 'wow')` and `('nexusflow', 'wow')`.
- `nx.Graph()` still collapsed 19 YAML edge records to 17 runtime edges.
- The later reciprocal record still overwrote the earlier weight, so both mirrored pairs resolved to runtime weight `0.1`.
