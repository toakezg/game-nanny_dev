from __future__ import annotations
from dataclasses import dataclass, field
from typing import Dict, Any, List, Tuple
import networkx as nx
import random

@dataclass
class NexusGraph:
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]
    decay: float = 0.01
    jitter: float = 0.02

    def to_nx(self) -> nx.Graph:
        G = nx.Graph()
        for n in self.nodes:
            G.add_node(n['id'], **n)
        for e in self.edges:
            w = float(e.get('weight', 1.0))
            G.add_edge(e['source'], e['target'], weight=w)
        return G

    def tick(self, G: nx.Graph) -> None:
        """Apply decay and random micro-perturbations to edge weights."""
        for u, v, data in G.edges(data=True):
            w = float(data.get('weight', 1.0))
            w *= (1.0 - self.decay)  # decay
            # jitter up/down a bit to simulate dynamics
            w += random.uniform(-self.jitter, self.jitter)
            w = max(0.02, min(w, 5.0))
            data['weight'] = w
