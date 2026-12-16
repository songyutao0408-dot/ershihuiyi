from math import tan, radians
from mathutils import Vector
import bpy

# Both passes use the same camera matrices and colour management.
import json
from pathlib import Path

views = json.loads((Path(__file__).resolve().parent / "views.json").read_text())


def install(s):
    def vec(a):
        return Vector((a[0], -a[2], a[1]))

    for name, shot in views.items():
        eye, target, fov = shot["position"], shot["target"], shot["fov"]
        if s.objects.get(name):
            continue
        c = bpy.data.cameras.new(name)
        o = bpy.data.objects.new(name, c)
        s.collection.objects.link(o)
        o.location = vec(eye)
        o.rotation_euler = (vec(target) - o.location).to_track_quat("-Z", "Y").to_euler()
        c.lens = 36 / (2 * tan(radians(fov / 2)) * 16 / 9)
        c.clip_start = 0.012
        c.dof.focus_distance = (vec(target) - o.location).length


install(bpy.context.scene)

# In the original still export these three animated mounts are all at
# the origin. Use the live reduced-motion pose on both sides of the slider.
from mathutils import Matrix


def set_geckos():
    for wall, x, y, z, h in [
        ("n", 5.22, 2.65, -8.758, -2.08994244),
        ("e", 7.258, 2.15, -6.56, -0.5880026),
        ("s", 6.62, 2.8, -4.242, -2.23484249),
    ]:
        obj = bpy.context.scene.objects["gecko-" + wall]
        M = obj.matrix_world.copy()
        M.translation = Vector((x, -z, y))
        obj.matrix_world = M
        bpy.context.view_layer.update()
        spine = next(o for o in obj.children if o.name.startswith("spine"))
        spine.matrix_world = M @ Matrix.Rotation(-h, 4, "Y")
    bpy.context.view_layer.update()


set_geckos()
