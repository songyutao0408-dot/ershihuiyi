"""Sculpt at full scale on ten Blender meshes. Preserve vertex order for the moving performance."""

import bpy, bmesh, numpy as np, json, base64, os
from math import exp, sin, cos, pi, atan2
from mathutils import Vector
from pathlib import Path

os.chdir(Path(__file__).parent)
source = json.load(open("build/base.json"))
bpy.ops.wm.read_factory_settings(use_empty=True)
delta = {}


def gauss(x, y, w, h):
    return exp(-((x / w) ** 2) - (y / h) ** 2)


for name, row in source.items():
    kind, role = name.split("-")
    adult = role in ("father", "mother")
    dad = role == "father"
    p = np.array(row["p"]).reshape(-1, 3)
    scale = np.asarray(row["s"])
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata((p * scale).tolist(), [], np.asarray(row["i"]).reshape(-1, 3).tolist())
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bm.verts.ensure_lookup_table()
    if kind == "skin":
        # The painted landmarks stay fixed in UV space. Adjust the underlying eyelid folds and orbital rim.
        for vert in bm.verts:
            x, y, z = vert.co * 1000
            if z < 18:
                continue
            u, v = row["uv"][vert.index * 2 : vert.index * 2 + 2]
            a = (u - 0.25) * 512
            A = abs(a)
            h = (0.5 - v) * 512 + 6
            if A > 87:
                continue
            sign = 1 if x > 0 else -1
            mask = min(1, max(0, (z - 18) / 38))
            t = (A - 29) / 14
            lid = max(0, 1 - t * t)
            q = h + (0.39 if dad else 0.83) * t
            bulge = gauss(A - 29, q, 12, 6.5)
            d = -2.45 * gauss(A - 30, q, 21, 12.5) + 2.8 * bulge
            d += 1.23 * gauss(A - 29, q + 5 * lid, 13, 2.3) + 0.93 * gauss(A - 29, q - 5 * lid, 13, 2.5)
            d -= 0.89 * gauss(A - 29, q + 8 * lid, 13, 1.45)
            d += (2.15 if adult else 1.35) * gauss(A - 32, h + 16, 24, 7)
            d += 1.12 * gauss(A - 35, h - 23, 20, 13)
            d -= 1.38 * gauss(A - 12, h - 2, 5, 9)
            d += (1.83 if adult else 1.18) * gauss(A, h - 23, 6.7, 21)
            nose = {"father": 60, "rider": 42, "pusher": 48}.get(role, 40)
            lips = {"father": 90, "rider": 67, "pusher": 74}.get(role, 66)
            d -= 1.37 * gauss(A - 8, h - nose, 3.2, 2.7)
            d += 1.46 * gauss(A - 9, h - nose + 4, 4.6, 4.2)
            d -= 0.71 * gauss(A, h - (lips + nose) * 0.5, 3.5, 7)
            d -= 0.87 * gauss(A, h - lips + 0.012 * A * A, 17, 1.72)
            d += 1.07 * gauss(A, h - lips - 4, 12, 3)
            d -= 0.87 * gauss(A - 19, h - lips + 2, 3.9, 4.7)
            d += sign * 0.74 * gauss(A - 28, h - 28, 21, 34)
            d -= (1.02 if adult else 0.44) * gauss(A - 14 - (h - nose) * 0.34, h - nose - 12, 2.1, 15)
            jaw = gauss(A - 50, h - 76, 21, 30)
            vert.co += (
                Vector(
                    (
                        -0.001 * sign * jaw * (2.7 if dad else 1.75),
                        0.00069 * sign * gauss(A - 30, h, 18, 24),
                        0.001 * d,
                    )
                )
                * mask
            )
    else:
        # Add converging seam folds and tension under the arms. Never change the joint centres.
        for vert in bm.verts:
            x, y, z = vert.co
            t = y / scale[1]
            a = atan2(x / scale[0], z / scale[2])
            k = abs(sin(a))
            folds = 0.0039 * sin(52 * t - 7 * k + 0.57 * sin(a * 6)) * gauss(k - 0.64, t - 0.26, 0.55, 0.22)
            folds += 0.0029 * sin(68 * t + 7 * k) * gauss(k - 0.88, t - 0.68, 0.36, 0.13)
            folds += 0.0019 * sin(14 * a + 4 * t) * gauss(k - 0.47, t - 0.49, 0.51, 0.41)
            vert.co += Vector((sin(a) * folds, 0, cos(a) * folds))
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    out = np.empty(p.size, "f")
    mesh.vertices.foreach_get("co", out)
    displacement = (out.reshape(-1, 3) - p * scale) * 1e6
    assert abs(displacement).max() < 30000
    delta[name] = base64.b64encode(np.rint(displacement).astype("<i2").tobytes()).decode()
    print(name, len(mesh.vertices), round(abs(displacement).max() / 1000, 3))
Path("assets/shape.json").write_text(json.dumps(delta, separators=(",", ":")))
