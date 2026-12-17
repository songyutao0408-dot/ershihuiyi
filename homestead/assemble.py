"""Assemble a full, editable Cycles set from the plate meshes and retained object hierarchy."""

import bpy, os, json, math, sys, random, numpy as np
from mathutils import Vector as V
from pathlib import Path

root = Path(__file__).resolve().parent
os.chdir(root)
s = bpy.context.scene
family = "--family" in sys.argv
layout = json.load(open("build/layout.json"))
mats = {m.name: m for m in bpy.data.materials}
# Reuse the master scan images even where a prop has its own local tint or lettering.
maps = {}
for im in bpy.data.images:
    if im.name.endswith(".jpg"):
        maps[im.name[:-4]] = im
print("Scans:", list(maps), flush=True)
bpy.ops.import_scene.gltf(filepath=str(root / "build" / ("cast.glb" if family else "place.glb")))
s = bpy.context.scene
sys.path.insert(0, str(root))
from embers import settle

settle(s)
count = 0


def link_maps(m):
    global count
    if not m.use_nodes:
        return
    t = m.node_tree
    n = t.nodes
    L = t.links.new
    p = next((x for x in n if x.type == "BSDF_PRINCIPLED"), None)
    if not p:
        return

    def tex(name, y):
        x = n.new("ShaderNodeTexImage")
        x.image = maps[name]
        x.location = (-1250, y)
        return x.outputs[0]

    def mult(dest, source, amount=1):
        inp = p.inputs[dest]
        node = n.new("ShaderNodeMixRGB")
        node.blend_type = "MULTIPLY"
        node.inputs[0].default_value = amount
        if inp.is_linked:
            L(inp.links[0].from_socket, node.inputs[1])
        else:
            node.inputs[1].default_value = inp.default_value
        L(source, node.inputs[2])
        L(node.outputs[0], inp)
        node.location = (-340, 500)

    if m.name.startswith(("scan_", "grain_")):
        count += 1
        key = m.name.split("_")[1]
        name = mats[key]["set"]
        if m.name.startswith("scan_"):
            mult("Base Color", tex(name + "_color", 640))
        split = n.new("ShaderNodeSeparateColor")
        split.location = (-750, 255)
        L(tex(name + "_arm", 250), split.inputs[0])
        mult("Base Color", split.outputs[0], 0.39)
        q = n.new("ShaderNodeMath")
        q.operation = "MULTIPLY_ADD"
        q.location = (-420, 100)
        q.inputs[1].default_value = 0.48
        q.inputs[2].default_value = 0.52 * p.inputs["Roughness"].default_value
        L(split.outputs[1], q.inputs[0])
        L(q.outputs[0], p.inputs["Roughness"])
        norm = n.new("ShaderNodeNormalMap")
        norm.location = (-760, -100)
        norm.inputs[0].default_value = 0.36 if m.name.startswith("grain") else 0.71
        L(tex(name + "_normal", -230), norm.inputs["Color"])
        bump = n.new("ShaderNodeBump")
        bump.location = (-360, -300)
        bump.inputs["Distance"].default_value = 0.004 if key == "loess" else 0.0013
        bump.inputs["Strength"].default_value = 0.33
        L(norm.outputs[0], bump.inputs["Normal"])
        L(tex(name + "_height", -640), bump.inputs["Height"])
        L(bump.outputs[0], p.inputs["Normal"])
    elif m.name.startswith("skin-"):
        p.inputs["Subsurface Weight"].default_value = 0.103
        p.inputs["Subsurface Scale"].default_value = 0.007
        p.inputs["Specular IOR Level"].default_value = 0.26
    elif m.name.startswith("yarn-"):
        p.inputs["Sheen Weight"].default_value = 0.24
        p.inputs["Roughness"].default_value = 0.88
        noise = n.new("ShaderNodeTexNoise")
        noise.inputs[2].default_value = 154
        b = n.new("ShaderNodeBump")
        b.inputs["Distance"].default_value = 0.00044
        b.inputs["Strength"].default_value = 0.24
        L(noise.outputs[0], b.inputs["Height"])
        L(b.outputs[0], p.inputs["Normal"])


for m in list(bpy.data.materials):
    link_maps(m)
print("mapped", count, flush=True)
import gc

gc.collect()
for obj in s.objects:
    if obj.type != "MESH":
        continue
    if obj.name.startswith("leaves-"):
        for m in obj.data.materials:
            if not m or not m.use_nodes or m.get("thin"):
                continue
            t = m.node_tree
            n = t.nodes
            L = t.links.new
            p = next((x for x in n if x.type == "BSDF_PRINCIPLED"), None)
            if not p:
                continue
            if p.inputs["Base Color"].links:
                L(p.inputs["Base Color"].links[0].from_socket, p.inputs["Emission Color"])
                p.inputs["Emission Strength"].default_value = 0.084
            m["thin"] = True
    if obj.name.startswith(
        (
            "head-",
            "torso-",
            "leg-",
            "sculpt-",
            "crop-",
            "dog-",
            "pig-",
            "arm-",
            "floppy-ear",
            "haunch",
            "throat",
        )
    ):
        obj.data.polygons.foreach_set("use_smooth", np.ones(len(obj.data.polygons), bool))
    # Restrict surface displacement to the upper side of the earth slab.
    if obj.name == "ground":
        d = obj.data
        vg = obj.vertex_groups.new(name="裸土地表")
        vg.add([v.index for v in d.vertices if v.co.z > 0.48], 1, "REPLACE")
        noise = bpy.data.textures.new("踏实土皮", "CLOUDS")
        noise.noise_scale = 0.14
        noise.noise_depth = 2
        mod = obj.modifiers.new("地表细碎起伏", "DISPLACE")
        mod.texture = noise
        mod.texture_coords = "GLOBAL"
        mod.vertex_group = vg.name
        mod.strength = 0.009
print("mesh pass", flush=True)
for light in list(s.objects):
    if light.type == "LIGHT" and light.data.type == "SUN":
        light.data.energy = 5.0
        light.data.angle = 0.034


def area(name, xyz, to, energy, size, color):
    d = bpy.data.lights.new(name, "AREA")
    o = bpy.data.objects.new(name, d)
    s.collection.objects.link(o)
    o.location = xyz
    o.rotation_euler = (V(to) - V(xyz)).to_track_quat("-Z", "Y").to_euler()
    d.energy = energy
    d.size = size
    d.color = color
    o.visible_glossy = False


for x in (-5.8, -3.75, 0, 3.75, 5.8):
    area("窗前散射", (x, 4.27, 1.79), (x, 7, 0.95), 38, 1.18, (1, 0.885, 0.77))
area("灶间反照", (-4.8, 0.8, 1.5), (-6.7, 0.8, 0.74), 32, 1.1, (1, 0.83, 0.64))
area("圈口反光", (5.42, -4.23, 1.76), (6.17, -4.38, 0.38), 27, 1.32, (0.92, 0.96, 1))
area("窗下针线", (-3.29, 6.45, 2.26), (-1.87, 7.36, 1.25), 21, 1.13, (1, 0.92, 0.83))
area("灶间窗光", (-5.8, -1.32, 1.86), (-4.94, -1.42, 0.68), 20, 0.87, (1, 0.9, 0.8))
area("村口反光", (-0.3, -1.5, 5.7), (0, 1, 0.2), 445, 6, (0.87, 0.926, 1.0))
s.cycles.transparent_max_bounces = 16
s.cycles.max_bounces = 4
s.cycles.samples = 8
s.render.resolution_x = 1920
s.render.resolution_y = 1080
s.render.resolution_percentage = 100
s.view_settings.exposure = -0.13
s.render.use_persistent_data = True
s.render.filepath = "//shots/"


def vec(x):
    return V((x[0], -x[2], x[1]))


views = layout["DETAIL"]["views"]
extra = {
    "shelf": ([-6.25, 1.32, 1.1], [-4.95, 0.82, 1.41], 53),
    "coal": ([-5.59, 1.09, -1.123], [-5.745, 0.419, -1.57], 47),
    "sewing": ([-2.86, 1.69, -6.85], [-1.86, 1.32, -7.36], 36),
    "cabinet": ([-1.22, 1.68, -5.78], [0.96, 1.44, -5.86], 52),
    "pigpen": ([5.375, 1.52, 4.51], [6.05, 0.33, 4.52], 55),
    "yard": ([2.15, 2.23, 5.73], [-1.85, 1.29, -1.41], 63),
    "wide": ([9.1, 15.2, 15.3], [0, 1.96, 0], 47),
    "eastroom": ([3.36, 1.9, -4.7], [3.73, 1.04, -8.4], 62),
    "well": ([0.54, 1.17, 0.96], [1.54, 0.7, -0.92], 55),
    "gateyard": ([-0.38, 1.7, 4.5], [-4.22, 1, 4.37], 71),
    "beds": ([3.63, 1.61, 2.76], [5.65, 1, -1.12], 64),
}
for i, name in enumerate(
    [
        "yard",
        "kitchenWall",
        "eastroom",
        "well",
        "wide",
        "gateyard",
        "beds",
        "desk",
        "threshold",
        "boys",
        "father",
        "mother",
        "girl",
        "homecoming",
        "tricycle",
        "firebox",
        "dog",
        "bicycle",
        "shelf",
        "coal",
        "sewing",
        "cabinet",
        "pigpen",
    ]
):
    if name in extra:
        pos, at, fov = extra[name]
    else:
        v = views[name]
        pos, at, fov = v["position"], v["target"], v["fov"]
    c = bpy.data.cameras.new("%02d-" % (i + 1) + name)
    o = bpy.data.objects.new(c.name, c)
    s.collection.objects.link(o)
    o.location = vec(pos)
    o.rotation_euler = (vec(at) - vec(pos)).to_track_quat("-Z", "Y").to_euler()
    c.lens = 36 / (2 * math.tan(math.radians(fov * 0.5)) * 16 / 9)
    c.clip_start = 0.015
    c.clip_end = 200
    c.dof.focus_distance = (vec(at) - vec(pos)).length
    c.dof.use_dof = name in ("well", "father", "mother", "dog", "boys", "girl")
    c.dof.aperture_fstop = 9
    if i == 0:
        s.camera = o
bpy.context.preferences.filepaths.save_version = 0
for a in bpy.context.screen.areas:
    if a.type == "VIEW_3D":
        a.spaces.active.region_3d.view_perspective = "CAMERA"
bpy.ops.object.select_all(action="DESELECT")
print("finished cameras", flush=True)
bpy.ops.file.pack_all()
print(
    "Scene",
    len(s.objects),
    sum(len(o.data.polygons) for o in s.objects if o.type == "MESH"),
    len(bpy.data.images),
    flush=True,
)
print("Before save", flush=True)
bpy.ops.wm.save_as_mainfile(
    filepath=str(root / "build" / ("home.blend" if family else "land.blend")), compress=True
)
