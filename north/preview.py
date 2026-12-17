import bpy, sys

s = bpy.context.scene
s.cycles.samples = 3
s.render.resolution_percentage = 34
s.cycles.max_bounces = 3
s.render.image_settings.file_format = "JPEG"
s.render.image_settings.quality = 96
for c in sorted(bpy.data.cameras, key=lambda c: c.name):
    if "--" in sys.argv and c.name[:2] not in sys.argv[sys.argv.index("--") + 1 :]:
        continue
    s.camera = bpy.data.objects[c.name]
    s.render.filepath = "/tmp/" + c.name + ".jpg"
    bpy.ops.render.render(write_still=True)
