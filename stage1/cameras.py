from math import tan,radians
from mathutils import Vector
import bpy

# Both passes use the same camera matrices and colour management.
views={
 "24-north":((-5.03,1.72,-1.98),(-4.78,1.54,-4),58),
 "25-sill":((-4.56,.88,-2.64),(-3.91,.47,-3.86),42),
 "26-roof":((-2.4,4.49,1.49),(-5.95,2.16,-.29),46),
 "27-gate":((-4.15,1.83,5.48),(-7.16,1.01,6.62),51),
 "28-pen":((3.54,1.87,6.3),(5.84,.89,5.36),54),
 "29-loess":((-2.32,.91,.02),(-3.5,.024,-1.98),37),
 "30-drain":((.02,.83,.35),(1.39,.23,-.45),43),
 "31-shrine":((.73,1.51,-2.78),(1.5,1.04,-3.88),55),
 "32-shell":((.87,3.76,2.08),(-2.32,1.59,-4),53),
 "33-kitchen":((-2.47,1.47,.27),(-4.5,1.17,.12),59),
 "34-screen":((-6.2,1.62,5.85),(-3.44,1.15,6.45),53)
}
def install(s):
    def vec(a):return Vector((a[0],-a[2],a[1]))
    for name,(eye,target,fov) in views.items():
        if s.objects.get(name):continue
        c=bpy.data.cameras.new(name)
        o=bpy.data.objects.new(name,c)
        s.collection.objects.link(o)
        o.location=vec(eye)
        o.rotation_euler=(vec(target)-o.location).to_track_quat('-Z','Y').to_euler()
        c.lens=36/(2*tan(radians(fov/2))*16/9)
        c.clip_start=.012
        c.dof.focus_distance=(vec(target)-o.location).length
install(bpy.context.scene)
