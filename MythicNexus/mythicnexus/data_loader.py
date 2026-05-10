from __future__ import annotations
from pathlib import Path
from typing import Dict, Any
from .config import load_config

def load_all(data_dir: Path) -> Dict[str, Any]:
    return load_config(data_dir)
