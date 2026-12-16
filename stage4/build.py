"""Apply local animal meshes to stage three and preserve all joints."""

import gzip, json, os, tempfile
from pathlib import Path
import bpy
from mathutils import Matrix, Vector

base = Path(__file__).resolve().parent
s = bpy.context.scene
out = Path(os.getenv("ANIMALS_FILE", base / "animals.blend")).resolve()
assert out != Path(bpy.data.filepath).resolve()
if out.exists() and not os.getenv("ANIMALS_FILE"):
    raise FileExistsError(out)
assert sum(o.type == "MESH" for o in s.objects) == 7319
sources = json.loads((base / "base.json").read_text())
old = [o for o in s.objects if o.type == "MESH" and o.name.split(".")[0] in sources["retired"]]
print("Retiring", len(old), flush=True)
assert len(old) == 37
for o in old:
    bpy.data.objects.remove(o, do_unlink=True)
s.objects["rooster"].location.z += sources["wallRise"]
# Low ambient bounce through the west gate of the shed.
lamp = bpy.data.lights.new("Pen skylight", "AREA")
lamp.energy = 10
lamp.shape = "DISK"
lamp.size = 1.23
lamp.color = (0.94, 0.964, 1)
o = bpy.data.objects.new("Pen skylight", lamp)
s.collection.objects.link(o)
o.location = (5.45, -4.5, 1.26)
o.rotation_euler = (Vector((6.18, -4.67, 0.26)) - o.location).to_track_quat("-Z", "Y").to_euler()
exec(compile((base / "cameras.py").read_text(), "cameras.py", "exec"))
parts = json.loads((base / "parts.json").read_text())
with tempfile.TemporaryDirectory() as td:
    file = Path(td) / "animals.glb"
    file.write_bytes(gzip.decompress((base / "finish.glb.gz").read_bytes()))
    bpy.ops.import_scene.gltf(filepath=str(file))
for name, meta in parts.items():
    o = s.objects[name]
    o.parent = s.objects[meta["host"]]
    o.matrix_parent_inverse = Matrix.Identity(4)
    o.matrix_basis = Matrix.Identity(4)
    o["layer"] = "fauna"
    if name == "fauna_webs":
        o.visible_shadow = False
    if name.startswith(
        (
            "fauna_nose",
            "fauna_muzzle",
            "fauna_hoof",
            "fauna_crest",
            "fauna_lobe",
            "fauna_gecko",
            "fauna_claw",
        )
    ):
        tree = o.active_material.node_tree
        p = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
        tex = tree.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = 325
        tex.inputs["Detail"].default_value = 3
        coords = tree.nodes.new("ShaderNodeTexCoord")
        bump = tree.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.31
        bump.inputs["Distance"].default_value = 0.00053
        tree.links.new(coords.outputs["Object"], tex.inputs["Vector"])
        tree.links.new(tex.outputs["Fac"], bump.inputs["Height"])
        tree.links.new(bump.outputs["Normal"], p.inputs["Normal"])
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)
