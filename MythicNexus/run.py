from __future__ import annotations
import argparse
from pathlib import Path
from mythicnexus.data_loader import load_all
from mythicnexus.network_model import NexusGraph
from mythicnexus.visualizer import draw_snapshot, animate_ticks
from mythicnexus.sigil import make_sigil_svg
import networkx as nx

ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'data'
VIS = ROOT / 'visuals'

def main():
    parser = argparse.ArgumentParser(description='Mythic Nexus — Hybrid Showcase Project')
    parser.add_argument('--export', action='store_true', help='Export a static PNG snapshot to visuals/network_snapshot.png')
    parser.add_argument('--sigil', action='store_true', help='Regenerate visuals/mythic_sigil.svg from current network')
    parser.add_argument('--steps', type=int, default=60, help='Number of steps for animation')
    args = parser.parse_args()

    cfg = load_all(DATA)
    net = cfg['network']

    graph = NexusGraph(nodes=net['nodes'], edges=net['edges'], decay=net.get('decay', 0.01), jitter=net.get('jitter', 0.02))
    G = graph.to_nx()

    if args.sigil:
        seed = net.get('seed', 'Mythic Nexus')
        node_labels = [n.get('label', n['id']) for n in net['nodes']]
        make_sigil_svg(seed, VIS / 'mythic_sigil.svg', node_labels)
        print('Wrote', (VIS / 'mythic_sigil.svg').as_posix())

    if args.export:
        out = VIS / 'network_snapshot.png'
        draw_snapshot(G, out_path=out)
        print('Exported snapshot to', out.as_posix())
    else:
        # Interactive animation
        import matplotlib.pyplot as plt
        plt.ion()
        animate_ticks(G, tick_fn=graph.tick, steps=args.steps, pause=0.05)

if __name__ == '__main__':
    main()
