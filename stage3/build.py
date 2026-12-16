"""Build the house interiors on top of the packed garden scene."""

from pathlib import Path
import os, bpy, json, tempfile, gzip
from mathutils import Vector

base = Path(__file__).resolve().parent
s = bpy.context.scene
out = Path(os.getenv("ROOMS_FILE", base / "rooms.blend")).resolve()
assert out != Path(bpy.data.filepath).resolve()
if out.exists() and not os.getenv("ROOMS_FILE"):
    raise FileExistsError(out)
parts = json.loads((base / "parts.json").read_text())
assert sum(o.type == "MESH" for o in s.objects) == 7383
# Retire 26 old pairs of squared logs, 12 quilts and the piping of the ten kang quilts.
old = {
    "Mesh_" + str(j)
    for j in [*range(946, 952), *[i + d for i in (85, 111) for j in range(5) for d in (3 * j, 3 * j + 2)]]
}
remove = [
    o
    for o in s.objects
    if o.type == "MESH"
    and (
        o.name in old
        or (
            o.parent
            and (
                o.parent.name.split(".")[0] == "log"
                or (o.name.startswith("piped-edge") and o.parent.name in old)
            )
        )
    )
]
print("REPLACED", len(remove), [o.name for o in remove], flush=True)
assert len(remove) == 88
for o in remove:
    bpy.data.objects.remove(o, do_unlink=True)

# Diffuse return from paper windows in the daylight study, measured in scene metres.
for loc, target, width, power in [
    ((-4.97, 1.72, 1.39), (-6.5, 0.68, -0.37), 1.09, 21),
    ((-5.49, 1.88, -4.43), (-4.22, 1.14, -8.11), 1.35, 17),
    ((0.08, 1.93, -4.48), (0.36, 1.22, -7.45), 0.96, 13),
    ((5.51, 1.95, -4.53), (3, 1, -7.13), 1.42, 17),
]:

    def coords(p):
        return Vector((p[0], -p[2], p[1]))

    light = bpy.data.lights.new("Paper window", "AREA")
    light.shape = "RECTANGLE"
    light.size = width
    light.size_y = 1.08
    light.energy = power
    light.color = (0.9, 0.946, 1.0)
    obj = bpy.data.objects.new("Window bounce", light)
    s.collection.objects.link(obj)
    obj.location = coords(loc)
    obj.rotation_euler = (coords(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
with tempfile.TemporaryDirectory() as td:
    file = Path(td) / "rooms.glb"
    file.write_bytes(gzip.decompress((base / "finish.glb.gz").read_bytes()))
    bpy.ops.import_scene.gltf(filepath=str(file))
import numpy as np

rgba = np.frombuffer(gzip.decompress((base / "cloth.gz").read_bytes()), dtype=np.uint8).reshape(384, 384, 4)
cloth = bpy.data.images.new("Cotton weave", width=384, height=384, alpha=True)
cloth.colorspace_settings.name = "Non-Color"
cloth.pixels.foreach_set((rgba.astype(np.float32) / 255).flatten())
cloth.pack()
for name, info in parts.items():
    obj = s.objects[name]
    obj["layer"] = "rooms"
    world = obj.matrix_world.copy()
    obj.parent = s.objects[info["host"]]
    obj.matrix_world = world
    if info.get("cloth"):
        tree = obj.active_material.node_tree
        p = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = cloth
        mix = tree.nodes.new("ShaderNodeMixRGB")
        mix.blend_type = "MULTIPLY"
        mix.inputs[0].default_value = 0.95
        color = p.inputs["Base Color"]
        tree.links.new(color.links[0].from_socket, mix.inputs[1])
        tree.links.new(tex.outputs[0], mix.inputs[2])
        tree.links.new(mix.outputs[0], color)
        bump = tree.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.21
        bump.inputs["Distance"].default_value = 0.00073
        tree.links.new(tex.outputs[0], bump.inputs["Height"])
        tree.links.new(bump.outputs[0], p.inputs["Normal"])
    if info.get("texture"):
        m = obj.active_material
        nodes = m.node_tree.nodes
        wire = m.node_tree.links.new
        p = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
        donor = bpy.data.materials[info["texture"]]
        images = {
            n.image.name.split(".")[0].rsplit("_", 1)[-1]: n.image
            for n in donor.node_tree.nodes
            if n.type == "TEX_IMAGE" and n.image
        }
        if name in ("room_boards", "room_hob"):
            images = {
                key: bpy.data.images[donor["set"] + "_" + key + ".jpg"] for key in ("normal", "color")
            }
        if info["texture"] == "bark":
            images = {k: bpy.data.images["bark_" + k + ".jpg"] for k in ("normal", "height", "color")}
        if "normal" in images:
            tex = nodes.new("ShaderNodeTexImage")
            tex.image = images["normal"]
            norm = nodes.new("ShaderNodeNormalMap")
            norm.inputs[0].default_value = 0.43
            wire(tex.outputs[0], norm.inputs["Color"])
            if info["texture"] == "bark":
                norm.inputs[0].default_value = 0.76
                relief = nodes.new("ShaderNodeBump")
                relief.inputs["Strength"].default_value = 0.41
                relief.inputs["Distance"].default_value = 0.003
                tex = nodes.new("ShaderNodeTexImage")
                tex.image = images["height"]
                wire(norm.outputs[0], relief.inputs["Normal"])
                wire(tex.outputs[0], relief.inputs["Height"])
                wire(relief.outputs[0], p.inputs["Normal"])
            else:
                wire(norm.outputs[0], p.inputs["Normal"])
        color = p.inputs["Base Color"]
        if "color" in images and color.is_linked:
            source = color.links[0].from_socket
            tex = nodes.new("ShaderNodeTexImage")
            tex.image = images["color"]
            mix = nodes.new("ShaderNodeMixRGB")
            mix.blend_type = "MULTIPLY"
            mix.inputs[0].default_value = (
                1.0 if name in ("room_boards", "room_hob") else 0.45 if info["texture"] == "oil" else 0.24
            )
            wire(source, mix.inputs[1])
            wire(tex.outputs[0], mix.inputs[2])
            wire(mix.outputs[0], color)
exec(compile((base / "cameras.py").read_text(), "cameras.py", "exec"))
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.file.pack_all()
print("ASSEMBLED", sum(o.type == "MESH" for o in s.objects), flush=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)
