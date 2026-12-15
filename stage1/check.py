"""Check placement against floor datums, inventory reuse and reconcile Blender instances."""

from collections import Counter
from pathlib import Path
import json, math, re

p = Path(__file__).resolve().parent
data = json.loads((p / "inventory.json").read_text())["rows"]
web = json.loads((p.parent / "remake/ledger.json").read_text())
visible = {k: v for k, v in web.items() if v[0] in ("new", "changed")}
assert sum(v[3] for v in visible.values()) + sum(bool(r[5]) for r in data) == len(data)
groups = Counter()
flags = {"below": [], "simple": [], "shared": []}
for i, (name, mesh, n, b, materials, layer) in enumerate(data):
    assert n > 0 and all(math.isfinite(x) for x in b)
    groups[layer or name.split("/")[1].split(".")[0]] += 1
    if b[2] < -0.02:
        flags["below"].append(i)
    if n < 25:
        flags["simple"].append(i)
for m, n in Counter(m for r in data for m in r[4]).most_common():
    if n >= 10:
        flags["shared"].append([m, n])
contacts = {}
for key, y in [
    ("bicycle", 0),
    ("tricycle", 0),
    ("vat", 0),
    ("pump", 0),
    ("gate", 0),
    ("screen", 0),
    ("toilet", 0),
    ("stove", 0.05),
    ("fire-stool", 0.05),
    ("corn-basket", 0.05),
    ("sewing-machine", 0.45),
    ("altar-desk", 0.45),
]:
    bottom = min(r[3][2] for r in data if "/" + key + "/" in r[0])
    contacts[key] = round((bottom - y) * 1000, 2)
assert max(map(abs, contacts.values())) <= 12
out = {
    "parent": "a6ae698",
    "nodes": len(visible),
    "expanded": sum(v[3] for v in visible.values()),
    "static": sum(bool(r[5]) for r in data),
    "zones": dict(groups),
    "clearance_mm": contacts,
    **flags,
}
(p / "issues.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
print(len(data), len(visible), len(flags["below"]), len(flags["simple"]), len(flags["shared"]), contacts)
