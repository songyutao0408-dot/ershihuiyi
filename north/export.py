"""Extract evaluated Blender meshes and all loop attributes. Pack in Y-up orientation."""

import bpy, numpy as np, json, sys, os
from pathlib import Path

root = Path(os.environ.get("YARD_ROOT", Path(__file__).resolve().parent))
os.chdir(root)
temp = root / "build"
temp.mkdir(exist_ok=True)


def get(rows, attr, n, dtype=np.float32):
    a = np.empty(len(rows) * n, dtype)
    rows.foreach_get(attr, a.ravel())
    return a.reshape(-1, n)


def convert(x):
    return x[:, [0, 2, 1]] * np.array([1, 1, -1], np.float32)


s = bpy.context.scene
models = []
for o in s.objects:
    if o.type != "MESH":
        continue
    if o.name.startswith(("11 ", "04 ", "05 ", "01 ", "03 ", "10 ", "08 ")):
        for mod in o.modifiers:
            if mod.type == "BEVEL":
                mod.segments = 2
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
    geo = ev.to_mesh()
    geo.calc_loop_triangles()
    geo.update()
    mat = geo.materials[0]
    p = convert(get(geo.vertices, "co", 3))
    indices = get(geo.loops, "vertex_index", 1, np.int32).flatten()
    norm = convert(get(geo.corner_normals, "vector", 3))
    uv = get(geo.uv_layers.active.data, "uv", 2)
    uv[:, 1] = 1 - uv[:, 1]
    colors = get(geo.color_attributes["Pigment"].data, "color", 4)[:, :3]
    # Preserve planar normals on brick, flat surfaces, and split UVs on jambs and caps.
    vtx = np.hstack([p[indices], norm, uv, colors[indices]]).astype("f")
    tri = get(geo.loop_triangles, "loops", 3, np.int32)
    id = str(len(models))
    np.save(temp / (id + ".npy"), vtx[tri.ravel()])
    models.append(
        dict(
            name=o.name,
            key=mat.name,
            source=mat["set"],
            rough=mat["rough"],
            metal=mat["metal"],
            norm=mat["strength"],
            faces=len(tri),
        )
    )
    print(o.name, len(tri), flush=True)
    ev.to_mesh_clear()
(temp / "parts.json").write_text(json.dumps(models, ensure_ascii=False, indent=2))
