#!/bin/bash
set -eu
cd "$(dirname "$0")"
python3 source.py --family
blender -b build/shell.blend -t 2 --python-exit-code 1 -P assemble.py -- --family
