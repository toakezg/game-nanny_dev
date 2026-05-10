from __future__ import annotations
from pathlib import Path
from typing import Dict, Any
import matplotlib.pyplot as plt
import networkx as nx
from tqdm import trange
import time

def draw_snapshot(G: nx.Graph, out_path: Path | None = None, title: str = 'Mythic Nexus Snapshot'):
    pos = nx.spring_layout(G, weight='weight', k=0.9, seed=42, iterations=80)
    edge_widths = [0.8 + 2.5 * (G[u][v].get('weight', 1.0) / 5.0) for u, v in G.edges()]
    node_sizes = [300 + 400 * len(G.nodes[n].get('tags', [])) for n in G.nodes()]

    fig, ax = plt.subplots(figsize=(8, 6), dpi=110)
    nx.draw_networkx_edges(G, pos, width=edge_widths, alpha=0.6, ax=ax)
    nx.draw_networkx_nodes(G, pos, node_size=node_sizes, alpha=0.9, ax=ax)
    nx.draw_networkx_labels(G, pos, labels={n: G.nodes[n].get('label', n) for n in G.nodes()}, font_size=9, ax=ax)
    ax.set_title(title)
    ax.axis('off')

    if out_path:
        fig.savefig(out_path, bbox_inches='tight')
        plt.close(fig)
    else:
        plt.show()

def animate_ticks(G: nx.Graph, tick_fn, steps: int = 60, pause: float = 0.05):
    for _ in trange(steps, desc='Evolving network'):
        tick_fn(G)
        plt.clf()
        pos = nx.spring_layout(G, weight='weight', k=0.9, seed=42, iterations=40)
        edge_widths = [0.8 + 2.5 * (G[u][v].get('weight', 1.0) / 5.0) for u, v in G.edges()]
        node_sizes = [300 + 400 * len(G.nodes[n].get('tags', [])) for n in G.nodes()]
        nx.draw(G, pos, with_labels=True,
                labels={n: G.nodes[n].get('label', n) for n in G.nodes()},
                node_size=node_sizes, width=edge_widths, alpha=0.9, font_size=9)
        plt.pause(pause)
    plt.show()
