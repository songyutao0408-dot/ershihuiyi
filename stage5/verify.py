from pathlib import Path
import bpy, json, bmesh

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
collars = {}
for role in roles:
    head = s.objects["head-" + role]
    assert len(head.children) == 4
    skin = s.objects["kin_skin_" + role]
    bm = bmesh.new()
    bm.from_mesh(skin.data)
    try:
        boundary = [v for v in bm.verts if v.is_boundary]
        # All 84 boundary vertices are hidden below the collar in torso space.
        assert len(boundary) == 84 and all(e.is_boundary or e.is_manifold for e in bm.edges), role
        transform = head.matrix_local @ skin.matrix_local
        shoulder = head.location.z - (0.158 if role == "father" else 0.119 if role in ("rider", "pusher") else 0.145)
        depths = [shoulder - (transform @ v.co).z for v in boundary]
        assert max(abs(d - 0.012) for d in depths) < 1e-5, (role, min(depths), max(depths))
        collars[role] = len(boundary)
    finally:
        bm.free()
assert len([o for o in s.objects if o.name.startswith("fauna_")]) == 97
missing = [im.name for im in bpy.data.images if im.users and im.source == "FILE" and not im.packed_file]
report = dict(
    meshes=sum(o.type == "MESH" for o in s.objects),
    cameras=sum(o.type == "CAMERA" for o in s.objects),
    packed=sum(bool(i.packed_file) for i in bpy.data.images),
    missing=missing,
    collar_vertices=collars,
    parts={o.name: len(o.data.polygons) for o in groups},
)
assert report["meshes"] == 7341 and report["cameras"] == 96 and not missing
(Path(__file__).parent / "scene.json").write_text(json.dumps(report, indent=2))
print(report, flush=True)
