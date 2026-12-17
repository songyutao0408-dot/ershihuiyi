from math import tan, radians
from mathutils import Vector
import bpy

# Both passes use the same camera matrices and colour management.
views = {
    "24-north": ((-4.23, 1.73, -2.29), (-5.25, 1.72, -4), 58),
    "25-sill": ((-4.56, 0.88, -2.64), (-3.91, 0.47, -3.86), 42),
    "26-roof": ((-2.4, 4.49, 1.49), (-5.95, 2.16, -0.29), 46),
    "27-gate": ((-4.15, 1.83, 5.48), (-7.16, 1.01, 6.62), 51),
    "28-pen": ((3.54, 1.87, 6.3), (5.84, 0.89, 5.36), 54),
    "29-loess": ((-4.31, 1.08, 1.35), (-3.13, 0.045, -0.41), 44),
    "30-drain": ((2.84, 1.04, 0.74), (1.64, 0.23, -0.44), 48),
    "31-shrine": ((0.73, 1.51, -2.78), (1.5, 1.04, -3.88), 55),
    "32-shell": ((0.87, 3.76, 2.08), (-2.32, 1.59, -4), 53),
    "33-kitchen": ((-2.47, 1.47, 0.27), (-4.5, 1.17, 0.12), 59),
    "34-screen": ((-6.2, 1.62, 5.85), (-3.44, 1.15, 6.45), 53),
}


def install(s):
    def vec(a):
        return Vector((a[0], -a[2], a[1]))

    for name, (eye, target, fov) in views.items():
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
