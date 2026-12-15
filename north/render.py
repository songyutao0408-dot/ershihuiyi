"""Blender Cycles, linear RGB + diffuse colour & surface normals to external OIDN.
Run with blender -b north.blend -P render.py -- [01 02 ...]"""

import bpy, sys, numpy as np, os, subprocess, tempfile, shutil
from pathlib import Path

root = Path(__file__).resolve().parent
os.chdir(root)
s = bpy.context.scene
s.render.resolution_percentage = int(os.getenv("PERCENT", "100"))
s.cycles.samples = int(os.getenv("SAMPLES", "10"))
s.render.image_settings.file_format = "PNG"
s.render.image_settings.color_mode = "RGB"
s.use_nodes = True
vl = bpy.context.view_layer
vl.use_pass_diffuse_color = True
vl.use_pass_normal = True
t = s.node_tree
t.nodes.clear()
rl = t.nodes.new("CompositorNodeRLayers")
out = t.nodes.new("CompositorNodeOutputFile")
out.format.file_format = "OPEN_EXR"
out.format.color_depth = "32"
out.format.color_mode = "RGB"
out.file_slots.clear()
for name in ["Image", "DiffCol", "Normal"]:
    t.links.new(rl.outputs[name], out.file_slots.new(name))
exe = os.getenv("OIDN", "oidnDenoise")
assert shutil.which(exe), exe


def denoise(name):
    with tempfile.TemporaryDirectory() as td:
        out.base_path = td
        bpy.ops.render.render()

        def pass_to_pfm(key):
            im = bpy.data.images.load(str(Path(td) / (key + "0001.exr")))
            im.colorspace_settings.name = "Non-Color"
            w, h = im.size
            data = np.empty(w * h * 4, np.float32)
            im.pixels.foreach_get(data)
            file = str(Path(td) / (key + ".pfm"))
            with open(file, "wb") as f:
                f.write(f"PF\n{w} {h}\n-1.0\n".encode())
                data.reshape(-1, 4)[:, :3].tofile(f)
            bpy.data.images.remove(im)
            return file

        dst = str(Path(td) / "result.pfm")
        subprocess.run(
            [
                exe,
                "--hdr",
                pass_to_pfm("Image"),
                "--alb",
                pass_to_pfm("DiffCol"),
                "--nrm",
                pass_to_pfm("Normal"),
                "--threads",
                "2",
                "-o",
                dst,
            ],
            check=True,
        )
        with open(dst, "rb") as f:
            assert f.readline().strip() == b"PF"
            w, h = map(int, f.readline().split())
            f.readline()
            result = np.ones((w * h, 4), np.float32)
            result[:, :3] = np.fromfile(f, np.float32).reshape(-1, 3)
        im = bpy.data.images.new("OIDN", w, h, float_buffer=True)
        im.pixels.foreach_set(result.ravel())
        im.save_render(str(root / "renders" / (name + ".png")), scene=s)
        bpy.data.images.remove(im)
        print("DONE", name, w, h, flush=True)


# An additional establishing view, with the kitchen return and paulownia in the foreground.
# Keep the five interactive cameras in the source scene untouched.
from mathutils import Vector
from math import radians, tan

wide = bpy.data.objects["01-front"].copy()
wide.data = wide.data.copy()
wide.name = wide.data.name = "06-wide"
s.collection.objects.link(wide)
wide.location = (0.10, -2.86, 1.59)
wide.rotation_euler = (Vector((0.10, 0, 1.60)) - wide.location).to_track_quat("-Z", "Y").to_euler()
wide.data.lens = 36 / (2 * tan(radians(44)) * 16 / 9)
(root / "renders").mkdir(exist_ok=True)

for c in sorted(bpy.data.cameras, key=lambda c: c.name):
    if "--" in sys.argv and c.name[:2] not in sys.argv[sys.argv.index("--") + 1 :]:
        continue
    s.camera = bpy.data.objects[c.name]
    denoise(c.name if s.render.resolution_percentage == 100 else "study-" + c.name)
