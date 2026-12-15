"""Bake the contact of the full-resolution set onto the lower-resolution ground UV.
Run in the saved .blend; this is an export pass, not applied twice in Cycles."""

import bpy, numpy as np
from pathlib import Path

s = bpy.context.scene
s.cycles.samples = 4
s.render.use_bake_multires = False
s.use_nodes = False
bpy.ops.object.select_all(action="DESELECT")
o = next(o for o in s.objects if o.name.startswith("15 "))
o.select_set(True)
bpy.context.view_layer.objects.active = o
uv = o.data.uv_layers.new(name="YardAO")
o.data.uv_layers.active = uv
uv.active_render = True
for i, corner in enumerate(o.data.loops):
    x, y, z = o.data.vertices[corner.vertex_index].co
    uv.data[i].uv = ((x + 3.72) / 15.1, (y + 7.45) / 7.6)
m = o.data.materials[0].copy()
o.data.materials[0] = m
t = m.node_tree
t.nodes.clear()
ao = t.nodes.new("ShaderNodeAmbientOcclusion")
ao.inputs["Distance"].default_value = 0.55
ao.samples = 5
out = t.nodes.new("ShaderNodeOutputMaterial")
em = t.nodes.new("ShaderNodeEmission")
t.links.new(ao.outputs[0], em.inputs[0])
t.links.new(em.outputs[0], out.inputs[0])
baked = bpy.data.images.new("YardAO", 1024, 512, alpha=False)
baked.colorspace_settings.name = "Non-Color"
target = t.nodes.new("ShaderNodeTexImage")
target.image = baked
t.nodes.active = target
bpy.ops.object.bake(type="EMIT", margin=4, use_clear=True)
baked.filepath_raw = str(Path(__file__).resolve().parent / "maps" / "yardAO.png")
baked.file_format = "PNG"
baked.save()
