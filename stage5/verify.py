from pathlib import Path
import bpy, json

s = bpy.context.scene
groups = [o for o in s.objects if o.name.startswith("kin_")]
roles = ["father", "rider", "pusher", "mother", "girl"]
assert len(groups) == 25
for o in groups:
    _, part, tag = o.name.split("_")
    role = tag.rstrip("RL")
    assert role in roles and o.type == "MESH" and o.active_material
    assert o.parent.name == ("torso-" if part == "seam" else "head-") + role
    if part in ("skin", "eye"):
        assert any(
            n.type == "TEX_IMAGE" and n.image and n.image.packed_file
            for n in o.active_material.node_tree.nodes
        )
for role in roles:
    assert len(s.objects["head-" + role].children) == 4
assert len([o for o in s.objects if o.name.startswith("fauna_")]) == 97
missing = [im.name for im in bpy.data.images if im.users and im.source == "FILE" and not im.packed_file]
report = dict(
    meshes=sum(o.type == "MESH" for o in s.objects),
    cameras=sum(o.type == "CAMERA" for o in s.objects),
    packed=sum(bool(i.packed_file) for i in bpy.data.images),
    missing=missing,
    parts={o.name: len(o.data.polygons) for o in groups},
)
assert report["meshes"] == 7346 and report["cameras"] == 93 and not missing
(Path(__file__).parent / "scene.json").write_text(json.dumps(report, indent=2))
print(report, flush=True)
