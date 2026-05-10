from __future__ import annotations
import yaml
from pathlib import Path
from typing import Any, Dict, List

def load_yaml(path: Path) -> Dict[str, Any]:
    with path.open('r', encoding='utf-8') as f:
        return yaml.safe_load(f)

def load_config(data_dir: Path) -> Dict[str, Any]:
    network = load_yaml(data_dir / 'network.yaml')
    themes = load_yaml(data_dir / 'themes.yaml')
    return {'network': network, 'themes': themes}
