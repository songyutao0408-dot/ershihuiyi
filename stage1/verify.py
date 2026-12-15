"""Check the saved scene after reopening it, before publishing the review."""

from pathlib import Path
import json, bpy
from mathutils import Vector

p = Path(__file__).resolve().parent
s = bpy.context.scene
summary = json.loads((p / "parts.json").read_text())
cameras = [o.name for o in s.objects if o.type == "CAMERA"]
meshes = [o for o in s.objects if o.type == "MESH"]
missing = [im.name for im in bpy.data.images if im.users and im.source == "FILE" and not im.packed_file]
assert not missing, missing
assert len(cameras) == 34 and len(meshes) == 7342 + len(summary) - 1
for k, entry in summary.items():
    obj = s.objects["ground" if k == "ground-yard" else k]
    assert obj.active_material
    box = [obj.matrix_world @ Vector(v) for v in obj.bound_box]
    for i, sign in [(0, 1), (1, -1), (2, 1)]:
        a = entry["min"][i] * sign
        b = entry["max"][i] * sign
        xyz = [v[[0, 2, 1][i]] for v in box]
        assert abs(min(xyz) - min(a, b)) < 0.0001 and abs(max(xyz) - max(a, b)) < 0.0001, k
assert s.objects["ground"].data.color_attributes.get("Color")


def minimum(obj):
    return min((obj.matrix_world @ v.co).z for v in obj.data.vertices)


def parts(prefix):
    return [o for o in s.objects[prefix].children_recursive if o.type == "MESH"]


heights = {k: round(1000 * min(minimum(o) for o in parts(k)), 2) for k in ("pig-lie", "sewing-machine")}
heights["north-treadle"] = round(1000 * minimum(s.objects["north-treadle"]), 2)
assert abs(heights["north-treadle"] - 450) < 0.1
result = dict(
    meshes=len(meshes),
    cameras=sorted(cameras),
    missing_images=missing,
    packed_images=sum(bool(im.packed_file) for im in bpy.data.images),
    lowest_vertex_mm=heights,
)
print(result, flush=True)
(p / "scene.json").write_text(json.dumps(result, indent=2))
