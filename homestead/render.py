"""Blender Cycles, linear RGB + diffuse colour & surface normals to external OIDN.
Run with blender -b build/home.blend -P render.py -- [01 02 ...]"""

import bpy, sys, numpy as np, os, subprocess, tempfile, shutil
from pathlib import Path

root = Path(__file__).resolve().parent
os.chdir(root)
output = Path(os.getenv("OUTPUT", root / "shots"))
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
        im.save_render(str(output / (name + ".png")), scene=s)
        bpy.data.images.remove(im)
        print("DONE", name, w, h, flush=True)


output.mkdir(parents=True, exist_ok=True)
for c in sorted([o for o in s.objects if o.type == "CAMERA"], key=lambda o: o.name):
    if "--" in sys.argv and c.name[:2] not in sys.argv[sys.argv.index("--") + 1 :]:
        continue
    s.camera = c
    denoise(c.name if s.render.resolution_percentage == 100 else "study-" + c.name)
