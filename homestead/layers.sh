#!/bin/bash
set -eu
cd "$(dirname "$0")"
mkdir -p stats assets build
blender -b ../north/north.blend -t 2 --python-exit-code 1 -P masonry.py
YARD_ROOT="$PWD" blender -b build/shell.blend -t 2 --python-exit-code 1 -P ../north/export.py
YARD_ROOT="$PWD" python3 ../north/pack.py
