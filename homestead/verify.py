"""Read-only check of the restored project. Run with blender -b home.blend -P verify.py."""

import bpy
import json
from collections import Counter
from pathlib import Path

scene = bpy.context.scene
cameras = sorted(o.name for o in scene.objects if o.type == "CAMERA")
legacy = Path(bpy.data.filepath).resolve() == Path(__file__).with_name("home.blend").resolve()
assert [n[:2] for n in cameras] == [f"{n:02d}" for n in range(1, 19 if legacy else 24)]
assert scene.render.engine == "CYCLES"
assert all(scene.objects.get(n) for n in ("north_roof", "north_02", "ground", "stove"))
flames = [o for o in scene.objects if o.name.split(".")[0] == "flame"]
assert len(flames) == 9 and all(0.05 < o.dimensions.z < 0.20 for o in flames)
images = [i for i in bpy.data.images if i.source == "FILE" and i.users]
outside = [i.name for i in images if not i.packed_file]
assert not bpy.data.libraries
assert not outside, outside
report = {
    "blender": bpy.app.version_string,
    "engine": scene.render.engine,
    "cameras": cameras,
    "objects": dict(Counter(o.type for o in scene.objects)),
    "polygons_including_instances": sum(len(o.data.polygons) for o in scene.objects if o.type == "MESH"),
    "packed_file_images_in_use": len(images),
    "unpacked_images_in_use": outside,
}
print(report, flush=True)
report_dir = Path(__file__).resolve().parent
report_dir = report_dir / "stats" if legacy else report_dir.parent / "remake"
(report_dir / "scene.json").write_text(json.dumps(report, indent=2))
