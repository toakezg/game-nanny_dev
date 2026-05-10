from __future__ import annotations
from pathlib import Path
from typing import Dict, Any, Tuple
import hashlib, math, random

def _seed_coords(seed: str, count: int) -> list[tuple[float, float]]:
    h = hashlib.sha256(seed.encode('utf-8')).hexdigest()
    rand = random.Random(int(h[:8], 16))
    pts = []
    for i in range(count):
        angle = (2*math.pi) * (i / count) + rand.uniform(-0.1, 0.1)
        r = 120 + 40 * rand.random()
        x = 160 + r * math.cos(angle)
        y = 160 + r * math.sin(angle)
        pts.append((x, y))
    return pts

def make_sigil_svg(seed: str, out_path: Path, nodes: list[str] | None = None) -> None:
    nodes = nodes or []
    pts = _seed_coords(seed, max(6, len(nodes) or 8))
    # Simple radial + chord pattern
    lines = []
    for i, (x1, y1) in enumerate(pts):
        x2, y2 = pts[(i+2) % len(pts)]
        lines.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="black" stroke-width="2"/>' )
    # Node marks
    circles = [f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="none" stroke="black" stroke-width="2"/>' for x, y in pts]
    # Center glyph
    glyph = '<circle cx="160" cy="160" r="18" fill="none" stroke="black" stroke-width="3"/>'             '<path d="M160 142 L160 178 M142 160 L178 160" stroke="black" stroke-width="3"/>'

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
<rect width="100%" height="100%" fill="white"/>
<g>{''.join(lines)}{''.join(circles)}{glyph}</g>
</svg>'''
    out_path.write_text(svg, encoding='utf-8')
