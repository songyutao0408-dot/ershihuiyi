"""Freeze the nine animated tongues at rest for the still set (src/interiors/fire.js)."""

import bpy
from math import sin


def settle(scene):
    flames = sorted(
        (o for o in scene.objects if o.name.split(".")[0] == "flame"), key=lambda o: o.location.x
    )
    assert len(flames) == 9
    for i, o in enumerate(flames):
        wave = sin(i * 2.1)
        o.scale.z = 0.149 * (0.86 + 0.11 * wave + 0.09 * sin(i)) * (1.13 - 0.086 * abs(i - 4))
        o.rotation_euler.y = -wave * 0.17
        o.rotation_euler.z = i
    lamp = scene.objects["firelight"].data
    lamp.energy = 4.7
    lamp.shadow_soft_size = 0.082


if __name__ == "__main__":
    settle(bpy.context.scene)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath, compress=True)
