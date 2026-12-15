"""Install the added layers into the packed a6ae698 scene. Run in Blender 4.3."""

import bpy, sys, gzip, json, os, tempfile, math
import numpy as np
from pathlib import Path

base = Path(__file__).resolve().parent
s = bpy.context.scene
out = Path(os.getenv("COURT_FILE", str(base / "courtyard.blend"))).resolve()
assert out != Path(bpy.data.filepath).resolve()
if out.exists() and not os.getenv("COURT_FILE"):
    raise FileExistsError(out)
assert len([o for o in s.objects if o.type == "MESH"]) == 7342


def weather(o):
    name = o.name
    if not (
        name in ("north_02", "north_roof", "north_12")
        or name.startswith("kitchen_")
        or name.endswith("_mud")
    ):
        return
    p = o.data.color_attributes.get("Pigment")
    if p is None:
        return
    n = len(p.data)
    xyz = np.empty(3 * n, "f")
    o.data.vertices.foreach_get("co", xyz)
    x, z, y = xyz.reshape((-1, 3)).T
    u = x if name.startswith("north_") else x - 0.71 * z

    def G(t):
        return np.exp(-t * t)

    stain = np.sin(u * 2.6 + np.sin(u * 12)) ** 6 + 0.25 * np.cos(19 * u)
    if name in ("north_02", "north_roof"):
        k = (
            1.03
            - (0.13 + 0.19 * stain) * (G((y - 3.33) / 0.39) + G((y - 3.81) / 0.19))
            - (0.17 + 0.16 * stain) * G((y - 0.34) / 0.38)
        )
        for centre in [-5.8, 0, 5.8]:
            sill = 1.13 if centre else 1.28
            k -= (
                0.16
                * (y < sill)
                * G((abs(u - centre) - (0.61 if centre else 0.51)) / 0.078)
                * G((y - sill) / 0.48)
            )
    elif name.startswith("kitchen_"):
        k = 1.06 - (0.14 + 0.24 * stain) * G((y - 2.15) / 0.36) - (0.21 + 0.14 * stain) * G(y / 0.32)
    elif name.endswith("_mud"):
        k = 0.99 - 0.17 * np.maximum(0, stain) * G((y - 1.85) / 0.63) - 0.21 * G(y / 0.34)
    else:
        k = 0.92 + 0.23 * G((abs(u) - 3.75) / 0.39) - 0.12 * G((u - 1.5) / 0.37)
    c = np.empty(n * 4, "f")
    p.data.foreach_get("color", c)
    c.reshape((-1, 4))[:, :3] *= k[:, None]
    if name == "north_02":
        c.reshape((-1, 4))[:, 1:3] *= 1.044
    p.data.foreach_set("color", c)


for o in s.objects:
    if o.type == "MESH" and o.get("layer"):
        weather(o)
ground = s.objects["ground"]
print(
    "GROUND",
    ground.active_material.name,
    [(n.name, n.type) for n in ground.active_material.node_tree.nodes],
    flush=True,
)
with tempfile.TemporaryDirectory() as t:
    path = Path(t) / "finish.glb"
    path.write_bytes(gzip.decompress((base / "finish.glb.gz").read_bytes()))
    bpy.ops.import_scene.gltf(filepath=str(path))
for name in json.loads((base / "parts.json").read_text()):
    obj = s.objects[name]
    obj["layer"] = name.split("-")[0]
    if any(k in name for k in ("finish", "coping", "shrine", "brick", "runnels", "latch", "grout")):
        m = obj.active_material
        nodes = m.node_tree.nodes
        wire = m.node_tree.links.new
        p = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
        donor = bpy.data.materials["oil" if "latch" in name else "loess" if "runnels" in name else "lime"]
        images = {
            n.image.name.split(".")[0].rsplit("_", 1)[-1]: n.image
            for n in donor.node_tree.nodes
            if n.type == "TEX_IMAGE" and n.image
        }
        if "normal" in images:
            tex = nodes.new("ShaderNodeTexImage")
            tex.image = images["normal"]
            norm = nodes.new("ShaderNodeNormalMap")
            norm.inputs[0].default_value = 0.43
            wire(tex.outputs[0], norm.inputs["Color"])
            wire(norm.outputs[0], p.inputs["Normal"])
        color = p.inputs["Base Color"]
        if "color" in images and color.is_linked:
            source = color.links[0].from_socket
            tex = nodes.new("ShaderNodeTexImage")
            tex.image = images["color"]
            mix = nodes.new("ShaderNodeMixRGB")
            mix.blend_type = "MULTIPLY"
            mix.inputs[0].default_value = 0.34
            wire(source, mix.inputs[1])
            wire(tex.outputs[0], mix.inputs[2])
            wire(mix.outputs[0], color)
    if name == "ground-yard":
        obj.data.materials.clear()
        obj.data.materials.append(ground.active_material)
        bpy.data.objects.remove(ground, do_unlink=True)
        obj.name = "ground"
        print("NEW EARTH", list(obj.data.color_attributes.keys()), flush=True)
exec(compile((base / "cameras.py").read_text(), "cameras.py", "exec"))
# Preserve the flame shader even when the file is opened and rendered with F12.
code = (base.parent / "homestead" / "render.py").read_text()
exec(code[code.index("def flame_material") : code.index("s.render.resolution_percentage")])
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.file.pack_all()
print("ASSEMBLED", len(s.objects), len([o for o in s.objects if o.type == "MESH"]), flush=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)
