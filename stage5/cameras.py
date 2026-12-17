from math import tan, radians
from mathutils import Vector
import bpy

# Both passes use the same camera matrices and colour management.
import json
from pathlib import Path

views = json.loads((Path(__file__).resolve().parent / "views.json").read_text())
views.update(json.loads((Path(__file__).resolve().parent / "nape.json").read_text()))


def install(s):
    def vec(a):
        return Vector((a[0], -a[2], a[1]))

    for name, shot in views.items():
        eye, target, fov = shot["position"], shot["target"], shot["fov"]
        o = s.objects.get(name)
        if o is None:
            c = bpy.data.cameras.new(name)
            o = bpy.data.objects.new(name, c)
            s.collection.objects.link(o)
        else:
            c = o.data
        o.location = vec(eye)
        o.rotation_euler = (vec(target) - o.location).to_track_quat("-Z", "Y").to_euler()
        c.lens = 36 / (2 * tan(radians(fov / 2)) * 16 / 9)
        c.clip_start = 0.012
        c.dof.focus_distance = (vec(target) - o.location).length


install(bpy.context.scene)
