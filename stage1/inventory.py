"""Run inside Blender on the unaltered packed workshop file."""

import bpy, json, collections, math
from pathlib import Path
from mathutils import Vector
from collections import Counter

root = Path(__file__).resolve().parent
scene = bpy.context.scene
rows = []
for o in sorted(scene.objects, key=lambda o: o.name):
    if o.type != "MESH":
        continue
    g = o.data
    q = o
    names = []
    while q:
        names.append(q.name)
        q = q.parent
    box = [o.matrix_world @ Vector(pt) for pt in o.bound_box]
    limits = [round(f(v[i] for v in box), 5) for f in (min, max) for i in range(3)]
    assert all(map(math.isfinite, limits))
    rows.append(
        [
            "/".join(reversed(names)),
            g.name,
            len(g.polygons),
            limits,
            [m.name for m in g.materials if m],
            o.get("layer", ""),
        ]
    )
    if o.name in (
        "north_02",
        "ground",
        "north_12",
        "north_roof",
        "north_11",
        "kitchen_e_render",
        "north_sill",
        "north_bedding",
        "wall-east_mud",
        "wall-west_mud",
        "north",
        "north.001",
        "north.002",
        "ground_stones",
        "screen_w_brick",
    ) or o.name.startswith("door-leaf"):
        print(
            "SAMPLE", rows[-1], list(g.color_attributes.keys()), [round(n, 3) for n in o.scale], flush=True
        )
report = {
    "coordinates": "Blender XYZ 东北上，米",
    "fields": ["path", "mesh", "polygons", "worldBounds", "materials", "layer"],
    "rows": rows,
}
(root / "inventory.json").write_text(
    json.dumps(report, ensure_ascii=False, separators=(",", ":")).replace('],["', '],\n["')
)
print("ROWS", len(rows), Counter(x[0].split("/")[0] for x in rows).most_common(22), flush=True)
