"""Reparent the five posed studies in local space in a copy of stage four."""

from pathlib import Path
import bpy, gzip, os, tempfile
from mathutils import Matrix, Vector

base = Path(__file__).resolve().parent
s = bpy.context.scene
out = Path(os.getenv("FAMILY_FILE", base / "family.blend")).resolve()
if out == Path(bpy.data.filepath).resolve() or (out.exists() and not os.getenv("FAMILY_FILE")):
    raise FileExistsError(out)
assert sum(o.type == "MESH" for o in s.objects) == 7379
ids = ["father", "rider", "pusher", "mother", "girl"]
old = [o for i in ids for o in s.objects["head-" + i].children_recursive]
for role, name in zip(ids, ["Mesh_2152", "Mesh_1978", "Mesh_2011", "Mesh_2272", "Mesh_1728"]):
    throat = s.objects[name]
    assert throat.parent.name == "torso-" + role and 0.14 < throat.dimensions.z < 0.145
    old.append(throat)
s.objects["head-father"].location.x = -0.026
print("Removed", sum(o.type == "MESH" for o in old), flush=True)
bpy.data.batch_remove(old)
exec(compile((base / "cameras.py").read_text(), "cameras.py", "exec"))
with tempfile.TemporaryDirectory() as td:
    p = Path(td) / "family.glb"
    p.write_bytes(gzip.decompress((base / "finish.glb.gz").read_bytes()))
    bpy.ops.import_scene.gltf(filepath=str(p))
for i in ids:
    for prefix, suffix in [("skin", ""), ("hair", ""), ("eye", "R"), ("eye", "L"), ("seam", "")]:
        o = s.objects["kin_" + prefix + "_" + i + suffix]
        o.parent = s.objects[("torso-" if prefix == "seam" else "head-") + i]
        o.matrix_parent_inverse = o.matrix_basis = Matrix.Identity(4)
        m = o.active_material
        tree = m.node_tree
        p = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
        if prefix == "skin":
            p.inputs["Subsurface Weight"].default_value = 0.083
            p.inputs["Subsurface Scale"].default_value = 0.00135
            tex = tree.nodes.new("ShaderNodeTexNoise")
            tex.inputs["Scale"].default_value = 870
            coord = tree.nodes.new("ShaderNodeTexCoord")
            bump = tree.nodes.new("ShaderNodeBump")
            bump.inputs["Strength"].default_value = 0.21
            bump.inputs["Distance"].default_value = 0.00017
            tree.links.new(coord.outputs["Object"], tex.inputs["Vector"])
            tree.links.new(tex.outputs["Fac"], bump.inputs["Height"])
            tree.links.new(bump.outputs["Normal"], p.inputs["Normal"])


# Open sky and reflected light from the hearth, in Blender XYZ.
def bounce(name, pos, target, color, power, size):
    lamp = bpy.data.lights.new(name, "AREA")
    lamp.shape = "DISK"
    lamp.energy = power
    lamp.size = size
    lamp.color = color
    o = bpy.data.objects.new(name, lamp)
    s.collection.objects.link(o)
    o.location = pos
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()


bounce("Doorway", (-5.72, 0.05, 1.65), (-5.67, 0.94, 0.87), (0.94, 0.945, 1), 8.5, 1.17)
bounce("Hearth glow", (-6.01, 1.04, 0.57), (-5.67, 0.94, 0.87), (1, 0.43, 0.154), 2.25, 0.41)
bounce("Courtyard sky", (-0.64, -2.61, 3.9), (-0.72, 0.26, 1.1), (0.83, 0.911, 1), 64, 4.7)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.file.pack_all()
if not os.environ.get("RENDER_ONLY"):
    bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)
