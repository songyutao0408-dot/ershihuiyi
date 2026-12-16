"""Apply stage two to stage1/courtyard.blend in Blender 4.3."""

import bpy, os, tempfile, gzip, json, math, re
from pathlib import Path

base = Path(__file__).resolve().parent
out = Path(os.getenv("GARDEN_FILE", base / "garden.blend")).resolve()
s = bpy.context.scene
assert out != Path(bpy.data.filepath).resolve()
if out.exists() and not os.getenv("GARDEN_FILE"):
    raise FileExistsError(out)
assert sum(o.type == "MESH" for o in s.objects) == 7364
parts = json.loads((base / "parts.json").read_text())
# Only retire the meshes that have a successor. Keep the stems, arms, water and ties.
retired = {
    "bole",
    "rind",
    "jujube-fruits",
    "bamboo",
    "pods",
    "gourds",
    "leaves-bean",
    "leaves-loofah",
    "leaves-ginger",
    "leaves-flowers",
}
individual = {"Mesh_" + str(i) for i in (2068, 2089, 2090, 2091, 2092, 2094, 2097)}
remove = [
    o for o in s.objects if o.type == "MESH" and (o.name.split(".")[0] in retired or o.name in individual)
]
print("REPLACING", len(remove), [o.name for o in remove], flush=True)
assert len(remove) == 48
for obj in remove:
    bpy.data.objects.remove(obj, do_unlink=True)
for o in s.objects:
    if not o.name.startswith(("leaves-wutong", "leaves-jujube", "leaves-pomegranate")):
        continue
    scale = 0.41 if "wutong" in o.name else 0.117 if "jujube" in o.name else 0.105
    g = o.data
    if len(g.vertices) % 6:
        continue
    c = next((p for p in g.color_attributes if p.domain == "POINT"), None)
    for j in range(0, len(g.vertices), 6):
        f = math.sin(j * 2.23 + g.vertices[j].co.z * 2.6)
        for k in range(6):
            if k in (3, 5):
                g.vertices[j + k].co.z -= scale * (0.07 + 0.062 * f)
            if c:
                col = c.data[j + k].color
                col[0] *= 1.06 + 0.33 * f
                col[1] *= 0.88 + 0.15 * f
                col[2] *= 0.79 + 0.12 * f
    g.update()

with tempfile.TemporaryDirectory() as td:
    file = Path(td) / "garden.glb"
    file.write_bytes(gzip.decompress((base / "finish.glb.gz").read_bytes()))
    bpy.ops.import_scene.gltf(filepath=str(file))
import numpy as np

rgba = np.frombuffer(gzip.decompress((base / "veins.gz").read_bytes()), dtype=np.uint8).reshape(384, 384, 4)
leaves = bpy.data.images.new("Garden leaf", width=384, height=384, alpha=True)
leaves.colorspace_settings.name = "Non-Color"
leaves.pixels.foreach_set((rgba.astype(np.float32) / 255).flatten())
leaves.pack()
for name, info in parts.items():
    obj = s.objects[name]
    obj["layer"] = "garden"
    if name.startswith("autumn_blade-"):
        tree = obj.active_material.node_tree
        p = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = leaves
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
                1 if info["texture"] == "bark" or name.startswith("autumn_lid") else 0.34
            )
            wire(source, mix.inputs[1])
            wire(tex.outputs[0], mix.inputs[2])
            wire(mix.outputs[0], color)
    # Fine surface microstructure on waxy skin, clay, worn seats and the truck body.
mats = {
    o.active_material
    for o in s.objects
    if o.type == "MESH"
    and o.name.startswith(("autumn_", "tricycle-parts", "bicycle-parts", "shifeng", "faded-blue"))
    and o.active_material
}
for mat in mats:
    if not mat.use_nodes:
        continue
    tree = mat.node_tree
    wire = tree.links.new
    new = tree.nodes.new
    p = next((n for n in tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not p or p.inputs["Normal"].is_linked:
        continue
    coords = new("ShaderNodeTexCoord")
    noise = new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 340 if "rind" in mat.name else 154
    noise.inputs["Detail"].default_value = 3
    wire(coords.outputs["Object"], noise.inputs["Vector"])
    bump = new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.34
    bump.inputs["Distance"].default_value = 0.00039 if "rind" in mat.name else 0.00096
    wire(noise.outputs["Fac"], bump.inputs["Height"])
    wire(bump.outputs["Normal"], p.inputs["Normal"])
exec(compile((base / "cameras.py").read_text(), "cameras.py", "exec"))
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.file.pack_all()
print("ASSEMBLED", sum(o.type == "MESH" for o in s.objects), flush=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)
