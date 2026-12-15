"""West entrance. Metres, local X east, Y north, Z up. Run inside Blender."""

import bpy, bmesh, math, sys, os, json, random
from pathlib import Path
from math import sin, cos, pi, sqrt, exp
from mathutils import Vector as V, Matrix
import numpy as np

root = Path(__file__).resolve().parent
os.chdir(root)
sys.path.insert(0, str(root))
config = json.load(open("layout.json"))
N = config["N"]
D = config["D"]
origin = N["rooms"][0]["door"]["x"]
r = random.Random(1949)
U = r.uniform
pick = r.choice
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
s.unit_settings.system = "METRIC"
fast = "--lite" in sys.argv
s.render.engine = "CYCLES"
s.cycles.device = "CPU"
s.cycles.samples = 10
s.cycles.use_denoising = False
s.cycles.max_bounces = 5
s.cycles.diffuse_bounces = 3
s.cycles.transparent_max_bounces = 7
s.cycles.sample_clamp_indirect = 4
s.view_settings.view_transform = "AgX"
s.view_settings.look = "AgX - Medium High Contrast"
s.view_settings.exposure = -0.30
s.render.resolution_x = 1920
s.render.resolution_y = 1080
s.render.resolution_percentage = 100
s.render.image_settings.file_format = "PNG"
s.render.bake.margin = 8
s.render.use_persistent_data = True
s.world = bpy.data.worlds.new("初秋 · 天空与树冠")
world = s.world
world.use_nodes = True
wn = world.node_tree.nodes
wl = world.node_tree.links
env = wn.new("ShaderNodeTexEnvironment")
env.image = bpy.data.images.load(str(root / "maps/forest.exr"))
sky = wn.new("ShaderNodeTexSky")
sky.sky_type = "NISHITA"
sky.sun_disc = False
sky.sun_elevation = 0.64
sky.sun_rotation = -2.32
sky.air_density = 1.12
sky.dust_density = 1.65
mix = wn.new("ShaderNodeMixRGB")
mix.inputs[0].default_value = 0.24
wl.new(env.outputs[0], mix.inputs[1])
wl.new(sky.outputs[0], mix.inputs[2])
wl.new(mix.outputs[0], wn["Background"].inputs[0])
wn["Background"].inputs[1].default_value = 0.85
env.location = (-700, 200)
sky.location = (-700, -100)
mix.location = (-350, 150)
bpy.ops.object.light_add(type="SUN", location=(-6, -5, 7))
sun = bpy.context.object
sun.name = "申时 · 西南日光"
sun.rotation_euler = V((0.72, 0.64, -0.492)).to_track_quat("-Z", "Y").to_euler()
sun.data.energy = 4.7
sun.data.angle = 0.024
sun.data.color = (1, 0.833, 0.652)
# Broad bounce from the open yard, and light scattered through the doorway.
for pos, aim, size, watts in [
    ((1, -3, 3), (0, 0, 1.35), 4.1, 182),
    ((0.15, -0.58, 1.88), (0, 1, 1.08), 1.15, 21),
]:
    bpy.ops.object.light_add(type="AREA", location=pos)
    o = bpy.context.object
    o.name = "院内反射补光"
    o.data.energy = watts
    o.data.shape = "DISK"
    o.data.size = size
    o.rotation_euler = (V(aim) - V(pos)).to_track_quat("-Z", "Y").to_euler()
    o.visible_glossy = False
mats = {}


def material(key, tex="", rough=0.84, metal=0, norm=0.7, depth=0.001, trans=0):
    m = bpy.data.materials.new(key)
    mats[key] = m
    m.use_nodes = True
    m["set"] = tex
    m["rough"] = rough
    m["metal"] = metal
    m["strength"] = norm
    t = m.node_tree
    nodes = t.nodes
    L = t.links.new
    p = nodes.get("Principled BSDF")
    p.location = (520, 200)
    nodes.get("Material Output").location = (880, 200)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    p.inputs["Specular IOR Level"].default_value = 0.29
    if key == "glass":
        p.inputs["Transmission Weight"].default_value = 0.93
        p.inputs["IOR"].default_value = 1.48

    def node(typ, x, y):
        o = nodes.new("ShaderNode" + typ)
        o.location = (x, y)
        return o

    def mul(a, b, x, y, k=1):
        o = node("MixRGB", x, y)
        o.blend_type = "MULTIPLY"
        o.inputs[0].default_value = k
        L(a, o.inputs[1])
        L(b, o.inputs[2])
        return o.outputs[0]

    def image(ch, dy):
        o = node("TexImage", -1080, dy)
        o.image = bpy.data.images.load(str(root / "maps" / (tex + ch + ".jpg")), check_existing=True)
        if ch not in ["", "_color"]:
            o.image.colorspace_settings.name = "Non-Color"
        return o.outputs[0]

    v = node("VertexColor", -700, 715)
    v.layer_name = "Pigment"
    out = v.outputs[0]
    if tex:
        out = mul(image("" if tex == "paper" else "_color", 435), out, -400, 500)
    if tex and tex != "paper":
        a = node("SeparateColor", -710, 95)
        L(image("_arm", 120), a.inputs[0])
        out = mul(out, a.outputs[0], -100, 460, 0.48)
        q = node("Math", -300, 100)
        q.operation = "MULTIPLY_ADD"
        q.inputs[1].default_value = 0.54
        q.inputs[2].default_value = rough * 0.46
        L(a.outputs[1], q.inputs[0])
        L(q.outputs[0], p.inputs["Roughness"])
        nm = node("NormalMap", -660, -265)
        nm.inputs[0].default_value = norm
        L(image("_normal", -240), nm.inputs["Color"])
        bump = node("Bump", -145, -300)
        bump.inputs["Strength"].default_value = 0.34
        bump.inputs["Distance"].default_value = depth
        L(image("_height", -600), bump.inputs["Height"])
        L(nm.outputs[0], bump.inputs["Normal"])
        L(bump.outputs[0], p.inputs["Normal"])
    L(out, p.inputs["Base Color"])
    if trans:
        leaf = node("BsdfTranslucent", 540, -220)
        L(out, leaf.inputs[0])
        blend = node("MixShader", 820, 20)
        blend.inputs[0].default_value = trans
        L(p.outputs[0], blend.inputs[1])
        L(leaf.outputs[0], blend.inputs[2])
        L(blend.outputs[0], nodes["Material Output"].inputs[0])
        nodes["Material Output"].location = (1100, 100)


for params in [
    ("fired", "brick", 0.87, 0, 0.55, 0.0015),
    ("lime", "chalk", 0.88, 0, 0.72, 0.002),
    ("loess", "soil", 0.95, 0, 0.89, 0.005),
    ("clay", "clay", 0.96, 0, 0.72, 0.002),
    ("oil", "wood", 0.68, 0, 0.63, 0.002),
    ("oxide", "iron", 0.57, 0.68, 0.61, 0.001),
    ("bark", "bark", 0.88, 0, 0.7, 0.006),
    ("paper", "paper", 0.91),
    ("glass", "", 0.115),
    ("glaze", "", 0.24),
    ("seed",),
    ("green", "", 0.73, 0, 0, 0, 0.32),
]:
    material(*params)


def rgb(a, f=1):
    return tuple(q * f for q in (a if isinstance(a, tuple) else (a, a, a)))


groups = {}


class Mesh:
    def __init__(self, name, key, bevel=0, sub=0):
        self.name = name
        self.key = key
        self.bevel = bevel
        self.sub = sub
        self.p = []
        self.c = []
        self.uv = []
        self.f = []
        groups[name] = self

    def pt(self, p, col=1, uv=(0, 0)):
        self.p.append(tuple(p))
        self.c.append((*rgb(col), 1))
        self.uv.append(uv)
        return len(self.p) - 1

    def face(self, *q):
        self.f.append(q)

    def bridge(self, a, b, loop=True, rev=False):
        for j in range(len(a) if loop else len(a) - 1):
            k = (j + 1) % len(a)
            q = (a[j], a[k], b[k], b[j])
            self.f.append(q[::-1] if rev else q)

    def finish(self):
        if not self.p:
            return
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.p, [], self.f)
        mesh.update()
        ob = bpy.data.objects.new(self.name, mesh)
        s.collection.objects.link(ob)
        mesh.materials.append(mats[self.key])
        attr = mesh.color_attributes.new(name="Pigment", type="FLOAT_COLOR", domain="POINT")
        attr.data.foreach_set("color", np.asarray(self.c, "f").ravel())
        uv = mesh.uv_layers.new(name="Grain")
        indices = np.empty(len(mesh.loops), dtype=np.int32)
        mesh.loops.foreach_get("vertex_index", indices)
        uv.data.foreach_set("uv", np.asarray(self.uv, "f")[indices].ravel())
        if self.bevel:
            b = ob.modifiers.new("手磨棱边", "BEVEL")
            b.width = self.bevel
            b.segments = 1 if fast else 3
            b.limit_method = "ANGLE"
            b.angle_limit = 0.55
            b.harden_normals = True
        if self.sub and not fast:
            b = ob.modifiers.new("细分曲面", "SUBSURF")
            b.levels = b.render_levels = self.sub
        if self.sub or self.key in ("green", "glaze", "bark") or "铁" in self.name:
            mesh.polygons.foreach_set("use_smooth", np.ones(len(self.f), bool))
        self.ob = ob


def box(g, center, dims, col=1, scale=1, M=None):
    # unwrap by dominant normal, in metres; leave no stretched reveals
    start = len(g.p)
    dx, dy, dz = (v * 0.5 for v in dims)
    u0, v0 = U(0, 1), U(0, 1)
    for z in (-dz, dz):
        for x, y in [(-dx, -dy), (dx, -dy), (dx, dy), (-dx, dy)]:
            p = V((x, y, z))
            p = M @ p if M else p
            g.pt(p + V(center), col, ((x + y) * scale + u0, z * scale + v0))
    for face in [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]:
        g.face(*(start + j for j in face))


def tube(g, path, radii, col, n=9, loop=False, tex=1):
    path = [V(p) for p in path]
    side = None
    distance = 0
    for i, p in enumerate(path):
        axis = (
            path[(i + 1) % len(path) if loop else min(i + 1, len(path) - 1)]
            - path[i - 1 if loop else max(0, i - 1)]
        ).normalized()
        if side is None:
            side = axis.orthogonal().normalized()
        b = axis.cross(side).normalized()
        side = b.cross(axis).normalized()
        rad = radii[i] if isinstance(radii, list) else radii
        if i:
            distance += (p - path[i - 1]).length
        ring = [
            g.pt(
                p + rad * (side * cos(j * 2 * pi / n) + b * sin(j * 2 * pi / n)),
                col,
                (j / n, distance * tex),
            )
            for j in range(n)
        ]
        if i:
            g.bridge(old, ring)
        else:
            first = ring
        old = ring
    if loop:
        g.bridge(old, first)
    else:
        g.face(*first[::-1])
        g.face(*old)


def lathe(g, p, profile, col, n=48):
    for j, (h, rad) in enumerate(profile):
        ring = [
            g.pt(V(p) + V((rad * cos(2 * pi * i / n), rad * sin(2 * pi * i / n), h)), col, (i / n, h))
            for i in range(n)
        ]
        if j:
            g.bridge(last, ring)
        last = ring


def torus(g, center, rad, t, col, M=None):
    path = []
    for i in range(40):
        v = V((cos(pi * i / 20) * rad, 0, sin(pi * i / 20) * rad))
        path.append(V(center) + (M @ v if M else v))
    tube(g, path, t, col, 10, True, 5)


wall = Mesh("01 砌体 · 白灰缝", "lime", 0.002)
brick = Mesh("02 手工砖 · 顺砌", "fired")
con = Mesh("03 过梁与勒脚", "lime", 0.004)
wood = Mesh("04 木框 · 亮子", "oil", 0.002)
iron = Mesh("05 铁件 · 门环与门钉", "oxide")
glass = Mesh("06 旧窗玻璃", "glass")
paper = Mesh("07 春联 · 福字", "paper")
inside = Mesh("08 门内", "lime", 0.003)
tan = (1.05, 0.655, 0.395)
dark = (0.52, 0.34, 0.22)


def masonry(l, h, z, t):
    # Four rings describe the broken arris and varying face depth, independent of the bedding.
    z += 0.004
    t -= 0.004
    l += U(0.003, 0.006)
    h -= U(0.003, 0.006)
    if h - l < 0.014 or t - z < 0.013:
        return
    x = (h + l) / 2
    w = (h - l) / 2
    v = (t + z) / 2
    b = (t - z) / 2
    i = r.randrange(14)
    j = r.randrange(4)
    # Select the interior of a scanned brick, never the photographed joint.
    u = (0.187 if i % 2 == 0 else 0.286) + j * 0.2
    uv = 1 - (0.047 + i / 14)
    lum = U(1.15, 1.85) * (1 - 0.18 * exp(-max(0, v - 0.35) * 4))
    c = (lum * 1.03, lum * U(1.12, 1.25), lum * U(1.11, 1.24))
    y = U(-0.0025, 0.001)
    corners = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    pts = []
    for k, (a, d) in enumerate(corners):
        m, n = corners[(k + 1) % 4]
        count = (3 if fast else 6) if a != m else 2
        for s0 in range(count):
            f = (s0 + 0.14) / count
            A = a + (m - a) * f
            B = d + (n - d) * f
            chip = U(0.0001, 0.0017) + (0.005 * r.random() if r.random() < 0.085 else 0)
            pts.append((A, B, chip))
    for j, (inset, depth) in enumerate(
        [(0.0001, 0.014), (0.0003, 0.004), (0.0023, 0.0007), (0.0045, 0)]
        if not fast
        else [(0.0001, 0.014), (0.0003, 0.004), (0.0033, 0)]
    ):
        ring = []
        for a, d, chip in pts:
            X = a * (w - inset - chip * 0.68)
            Z = d * (b - inset - chip)
            ring.append(
                brick.pt(
                    (x + X, y + depth + U(-0.00055, 0.00055), v + Z),
                    rgb(c, [0.54, 0.84, 0.97, 1][j]),
                    (u + X / w * 0.080, uv + Z / b * 0.022),
                )
            )
        if j:
            brick.bridge(last, ring, rev=True)
        last = ring
    brick.face(*last)


openings = []
for idx, room in enumerate(N["rooms"]):
    for o in [room["door"], *room["windows"]]:
        x = o["x"] - origin
        w = o["width"]
        z0 = N["floor"] + o.get("sill", 0)
        openings.append((x - w / 2, x + w / 2, z0, z0 + o["height"]))


def spans(z):
    start = -3.75
    for a, b, c, d in sorted(openings):
        if c < z < d:
            yield start, a
            start = b
    yield start, 11.25


zs = sorted(set([0, 0.35, 3.35, 3.5, 3.85] + [z for q in openings for z in q[2:]]))
for a, b in zip(zs, zs[1:]):
    for x, X in spans((a + b) / 2):
        box(
            wall,
            ((x + X) / 2, 0.1235, (a + b) / 2),
            (X - x, 0.233, b - a),
            1.52 if a != 3.35 else 0.96,
            1.22,
        )
box(con, (3.75, 0.085, 0.175), (15, 0.191, 0.35), 0.76)
box(con, (3.75, 0.107, 3.425), (15, 0.255, 0.15), 1.07)
box(con, (3.75, 0.106, 3.835), (15, 0.255, 0.03), 0.71)
zs = sorted(
    set(
        [0.35, 3.35, 3.5, 3.82]
        + [
            round(0.45 + i * 0.075, 4)
            for i in range(45)
            if 0.45 + i * 0.075 < 3.35 or 0.45 + i * 0.075 > 3.53
        ]
    )
)
for row, (a, b) in enumerate(zip(zs, zs[1:])):
    if 3.35 <= a < 3.5 or b > 3.82 or b - a < 0.026:
        continue
    for x, X in spans((a + b) / 2):
        q = x
        while q < X - 0.01:
            v = min(X, q + (0.125 if row % 2 and q == x else 0.25))
            masonry(q, v, a, b)
            q = v
# West earth wall, open interior shell, darkened recess and brick-paved vestibule.
earthwall = Mesh("09 西土墙", "loess", 0.014)
box(earthwall, (-3.55, -1, 1.10), (0.4, 2, 2.2), (0.54, 0.56, 0.51), 0.72)
# Keep the north return of the adjoining kitchen which closes the west passage.
box(earthwall, (-2.25, -2.12, 1.11), (3, 0.24, 2.22), (0.56, 0.54, 0.53), 0.75)
box(con, (-2.25, -2.13, 2.225), (3.24, 0.49, 0.15), 0.74)
box(inside, (3.75, 2.58, 3.42), (15, 4.85, 0.14), 0.98)
box(inside, (3.75, 4.88, 1.9), (15, 0.24, 2.9), 1.35)
for x in (-3.63, 5.25, 11.13):
    box(inside, (x, 2.55, 1.9), (0.24, 4.65, 2.9), 1.24)
box(inside, (3.75, 2.48, 0.216), (15, 4.9, 0.432), 0.54)
floor = Mesh("10 红砖地", "lime", 0.001)
box(inside, (3.75, 4.8, 0.427), (15, 0.34, 0.148), 0.41)
for i in range(38):
    for j in range(6):
        box(
            floor,
            (-1.4 + j * 0.25 + 0.125, i * 0.125 + 0.078, 0.4375),
            (0.248, 0.123, 0.024),
            rgb((1, 0.69, 0.56), U(0.69, 1.1)),
            1,
        )
# Low table silhouetted in the vestibule.
box(wood, (-0.21, 4.14, 1.385), (1.6, 0.4, 0.05), dark)
for x in [-0.92, 0.5]:
    for y in (4, 4.28):
        box(wood, (x, y, 0.91), (0.056, 0.056, 0.92), dark)
box(wood, (-0.21, 4.14, 1.24), (1.48, 0.36, 0.25), tan)


def sign(name, idx, base, w, h, R=Matrix.Identity(3), flip=False):
    nx, ny = (12, 22) if idx in [0, 1, 3, 4] else (12, 8)
    for j in range(ny + 1):
        row = []
        v = j / ny
        for i in range(nx + 1):
            u = i / nx
            curl = 0.0018 * sin(u * 19 + v * 8) + 0.0007 * sin(41 * v) + 0.002 * (2 * u - 1) ** 6
            pt = V(base) + R @ V(((u - 0.5) * w, -curl, (v - 0.5) * h))
            uv = ((idx + 0.005 + 0.99 * (1 - u if flip else u)) / 8, 0.005 + 0.99 * (1 - v if flip else v))
            if idx in [2, 5]:
                uv = ((idx + 0.005 + 0.99 * v) / 8, 1 - (0.005 + 0.99 * u))
            row.append(paper.pt(pt, rgb((0.73, 0.95, 0.98), U(0.80, 1.11)), uv))
        if j:
            paper.bridge(old, row, False)
        old = row


def door(x, i):
    h = 2.0
    w = 0.9
    f = D["frame"]
    W = w * 0.5 - f
    box(con, (x, 0, 2.51), (w + 0.28, 0.105, 0.12), 1.15)
    box(wood, (x, 0.06, 2.4275), (w, 0.12, f), tan)
    box(wood, (x, 0.068, 0.468), (0.81, 0.143, 0.04), dark)
    boards = Mesh("11 桐油旧门 " + str(i), "oil", 0.00175)
    for d in (-1, 1):
        box(wood, (x + d * (0.45 - f * 0.5), 0.05, 1.45), (f, 0.126, 2), tan)
        R = Matrix.Rotation(-d * D["doorAngle"], 3, "Z")

        def P(u, y, z):
            return V((x + d * W, 0.09, 0.45)) + R @ V((-d * u, y, z))

        for plank in range(5):
            # segmented boards with twist, irregular shrinkage, separately mapped vertical grain
            u0 = plank * W / 5 + 0.0009
            u1 = (plank + 1) * W / 5 - 0.001
            off = U(0.05, 0.89)
            phase = U(0, 6.28)
            base = U(0.86, 1.34)
            for j in range(29):
                z = 0.029 + (h - f - 0.036) * j / 28
                row = []
                for u, y in [(u0, -0.019), (u1, -0.019), (u1, 0.019), (u0, 0.019)]:
                    warp = 0.0026 * sin(4 * z + phase) + 0.0009 * cos(z * 8 + u * 29)
                    wear = exp(-(((z - 0.998) / 0.113) ** 2) - ((u - 0.32) / 0.079) ** 2)
                    damp = 1 - 0.66 * exp(-z * 4.2)
                    col = rgb((1.18, 0.68, 0.315), base * damp * (1 + 0.67 * wear))
                    row.append(
                        boards.pt(
                            P(u + U(-0.00036, 0.00036), y + warp, z),
                            col,
                            (off + (u - u0) * 0.82, z * 0.485),
                        )
                    )
                if d > 0:
                    row.reverse()
                if j:
                    boards.bridge(last, row)
                else:
                    boards.face(*row[::-1])
                last = row
            boards.face(*last)
        for z in [0.36, 1.6]:
            box(wood, P(0.202, 0.043, z), (0.403, 0.05, 0.084), tan, 1.3, R)
            for u in [0.049, 0.199, 0.352]:
                tube(
                    iron,
                    [P(u, -0.016, z), P(u, -0.025, z), P(u, -0.028, z)],
                    [0.007, 0.0078, 0.002],
                    0.45,
                    12,
                )
        box(wood, P(0.316, 0.062, 1.03), (0.041, 0.053, 0.365 if d < 0 else 0.13), tan, 1, R)
        if d < 0:
            box(wood, P(0.223, 0.041, 0.965), (0.34, 0.055, 0.052), tan, 1, R)
        pos = 0.32
        tube(
            iron,
            [P(pos, -0.015, 1.004), P(pos, -0.026, 1.004), P(pos, -0.029, 1.004)],
            [0.043, 0.041, 0.031],
            0.42,
            32,
        )
        tube(iron, [P(pos, -0.026, 1.004), P(pos, -0.052, 1.004)], [0.009, 0.012], 0.69, 18)
        torus(iron, P(pos, -0.048, 0.956), 0.046, 0.006, (0.65, 0.96, 1.24), R)
        for z in [0.98, 1.028]:
            for u in [0.298, 0.342]:
                tube(iron, [P(u, -0.023, z), P(u, -0.032, z)], 0.0037, 0.72, 8)
        sign("福", 6, P(0.202, -0.025, 1.247), 0.225, 0.225, R, True)
        sign("联", i * 3 + (0 if d == 1 else 1), (x + d * 0.562, -0.007, 1.44), 0.173, 1.78)
    sign("横批", i * 3 + 2, (x, -0.007, 2.685), 0.864, 0.19)


for idx, room in enumerate(N["rooms"]):
    door(room["door"]["x"] - origin, idx)
    for o in room["windows"]:
        x = o["x"] - origin
        w = o["width"]
        h = o["height"]
        z = 0.45 + o["sill"]
        box(con, (x, 0, z + h + 0.06), (w + 0.28, 0.105, 0.12), 1.15)
        for d in [-1, 1]:
            box(wood, (x + d * (w - 0.046) / 2, 0.057, z + h / 2), (0.046, 0.103, h), dark)
            box(wood, (x, 0.06, z + h / 2 + d * (h - 0.046) / 2), (w, 0.1, 0.046), dark)
        for j in [-1, 0, 1]:
            box(
                wood,
                (x + j * w / 4, 0.044, z + (h / 3 if j else h / 2)),
                (0.032 if j else 0.052, 0.076, 2 * h / 3 if j else h),
                tan,
            )
        for j in [1, 2]:
            box(wood, (x, 0.04, z + h * j / 3), (w, 0.073, 0.028 if j == 1 else 0.053), tan)
        box(glass, (x, 0.074, z + h / 2), (w - 0.061, 0.004, h - 0.064), (0.78, 0.86, 0.89))
        for d in [-1, 1]:
            tube(
                iron,
                [
                    (x + d * 0.036, 0.014, z + 0.3),
                    (x + d * 0.036, -0.02, z + 0.3),
                    (x + d * 0.036, -0.02, z + 0.379),
                    (x + d * 0.036, 0.014, z + 0.379),
                ],
                0.006,
                0.52,
            )
        for i in range(11):
            width = (w + 0.12) / 11
            box(
                con,
                (x + (i - 5) * width, -0.017, z - 0.06),
                (width - 0.002, 0.143, 0.119),
                rgb((1, 0.72, 0.58), U(0.9, 1.3)),
            )
# Lime treads. Sculpt a continuous stepped profile, retaining the exact nosing positions.
st = Mesh("12 石灰台阶 · 足磨", "lime")
cracks = Mesh("13 断纹", "seed")
xr = N["steps"]
left = xr["x0"] - origin
right = xr["x1"] - origin
chips = [(U(left, right), r.randrange(3), U(0.014, 0.101), U(0.004, 0.019)) for _ in range(93)]
for k in range(3):
    front = -0.30 * (k + 1)
    h = 0.45 - 0.15 * k
    count = 374 if fast else 966
    for i in range(count + 1):
        x = left + (right - left) * i / count
        drop = sum(t * exp(-(((x - xc) / w) ** 2)) for xc, level, w, t in chips if level == k)
        wear = exp(-((x / 0.363) ** 2)) + exp(-(((x - 7.5) / 0.415) ** 2))
        row = []
        for j, (y, z) in enumerate(
            [
                (0, 0),
                (0.153, 0.001),
                (0.265, 0.001),
                (0.287, 0.001),
                (0.297, 0.004),
                (0.3, 0.011),
                (0.3, 0.038),
                (0.30, 0.146),
                (0.30, 0.157),
            ]
        ):
            t = exp(-(((0.30 - y) / 0.047) ** 2) - (z / 0.043) ** 2)
            noise = U(-0.001, 0.001)
            val = t * (drop + wear * 0.006 + noise)
            shade = [0.52, 1, 1, 1, 0.97, 0.85, 0.91, 0.59, 0.41][j] * U(0.89, 1.18)
            if drop * t > 0.006:
                col = rgb((0.9, 0.57, 0.42), shade)
            else:
                col = rgb((1.13, 1.12, 1.08), shade)
            row.append(
                st.pt(
                    (x, front + 0.3 - y + val * 0.72, h - z - val + noise),
                    col,
                    (x * 0.56, 1 - (0.45 * k + y + z) * 0.56),
                )
            )
        if i:
            st.bridge(last, row, False)
        if i in (0, count):
            corner = st.pt((x, front + 0.3, h - 0.157), 0.66, (x, 0.5))
            face = row + [corner]
            st.face(*(face if i == 0 else face[::-1]))
        last = row
    for _ in range(6):
        x = U(left + 0.02, right - 0.08)
        y = U(0.04, 0.22)
        tube(
            cracks,
            [(x + U(-0.006, 0.006) + t * 0.003, front + y + 0.006 * t, h + 0.00045) for t in range(11)],
            U(0.0005, 0.0013),
            (0.07, 0.05, 0.032),
            4,
        )
# Close the masonry under the upper risers.
for i in range(2):
    box(
        con,
        ((left + right) * 0.5, -0.15 - 0.30 * i, (0.30 - 0.15 * i) / 2),
        (right - left - 0.001, 0.30, 0.30 - 0.15 * i),
        0.92,
    )
# Small shrine with clay cover tiles at the existing wall between rooms.
sx = N["shrine"]["x"] - origin
box(con, (sx, -0.16, 0.615), (0.62, 0.32, 0.33), 1.13)
box(con, (sx, -0.04, 1.13), (0.62, 0.075, 0.68), 0.92)
for d in [-1, 1]:
    box(con, (sx + d * 0.28, -0.12, 1.13), (0.061, 0.233, 0.68), 1.18)
for z in [0.78, 1.445]:
    box(con, (sx, -0.16, z), (0.68, 0.36, 0.065), 1)
sign("天地", 7, (sx, -0.081, 1.13), 0.15, 0.48)
tile = Mesh("14 神龛 · 青瓦", "lime", 0.001)
for j in range(21):
    for i in range(2):
        row = []
        for n in range(11):
            a = pi * n / 10
            radius = 0.019 if j % 2 == 0 else 0.035
            row.append(
                tile.pt(
                    (
                        sx + (j - 10) * 0.035 + radius * cos(a),
                        0.026 - 0.398 * i,
                        1.578 - 0.081 * i + radius * sin(a) * (-1 if j % 2 else 1),
                    ),
                    0.29,
                    (n * 0.026, i),
                )
            )
        if i:
            tile.bridge(old, row, False)
        old = row
lathe(
    iron,
    (sx, -0.23, 0.811),
    [(0, 0.045), (0.065, 0.073), (0.12, 0.065), (0.125, 0.077), (0.131, 0.066)],
    0.84,
)
for j in [-1, 0, 1]:
    tube(wood, [(sx + j * 0.018, -0.23, 0.88), (sx + j * 0.024, -0.23, 1.12)], 0.0024, tan)
soil = Mesh("15 黄土地", "loess")
grit = Mesh("16 碎石", "lime")
marks = [(-0.09 + i * 0.047 + (-1) ** i * 0.094, -1.1 - 0.343 * i) for i in range(7)]


def footprint(x, y):
    t = 0
    if abs(x) < 0.75:
        for a, b in marks:
            if abs(y - b) > 0.17:
                continue
            t += exp(
                -(((x - a + (y - b) * 0.17) / 0.047) ** 4) - ((y - b - 0.033) / 0.089) ** 4
            ) + 0.82 * exp(-(((x - a - 0.016) / 0.038) ** 4) - ((y - b + 0.085) / 0.037) ** 4)
    return t


def elev(x, y):
    wave = (
        0.012 * sin(x * 4 + y) * sin(y * 5 + x * 0.8)
        + 0.0038 * sin(19 * x + 17 * y) * cos(9 * x - 11 * y)
        + 0.0019 * sin(53 * x - 45 * y)
    )
    return -0.003 + wave * (0.98 - 0.68 * exp(-((x / 0.61) ** 2))) - 0.0048 * footprint(x, y)


nx, ny = (162, 91) if fast else (396, 225)
for j in range(ny + 1):
    row = []
    for i in range(nx + 1):
        x = -3.67 + 15 * i / nx
        y = -7.4 + 7.5 * j / ny
        if 0 < i < nx and 0 < j < ny:
            x += U(-0.01, 0.01)
            y += U(-0.01, 0.01)
        z = elev(x, y)
        mild = exp(-((x / 0.56) ** 2))
        val = (0.94 + 0.16 * sin(x * 2 + y) * cos(3 * y) + 0.18 * mild - 0.18 * footprint(x, y)) * (
            1 - 0.42 * exp(-max(0, -y - (0 if x < left else 0.90)) / 0.137)
        )
        row.append(soil.pt((x, y, z), rgb((0.89, 0.938, 0.97), val), (x / 2.45, y / 2.45)))
    if j:
        soil.bridge(old, row, False, True)
    old = row
for k in range(108):
    x = U(-3.2, 4.3)
    y = U(-3.86, -0.97)
    if abs(x) < 0.5:
        continue
    for i in range(r.randrange(2, 5)):
        a = U(0, 2 * pi)
        pts = [(x, y, elev(x, y) - 0.0005)]
        u = x
        v = y
        for q in range(r.randrange(3, 10)):
            a += U(-0.68, 0.68)
            u += 0.014 * cos(a)
            v += 0.014 * sin(a)
            pts.append((u, v, elev(u, v) - 0.0001))
        tube(cracks, pts, U(0.0006, 0.0014), (0.14, 0.083, 0.04), 3)
for j in range(1160 if not fast else 370):
    x = U(-3.4, 4.5)
    y = -(0.039 if x < left else 0.90) - r.random() ** 2 * 3.3
    d = 0.002 + r.random() ** 5 * 0.021
    z = elev(x, y) - 0.12 * d
    color = rgb(
        pick([(0.87, 0.78, 0.64), (0.67, 0.44, 0.28), (0.49, 0.42, 0.36), (0.96, 0.94, 0.85)]),
        U(0.53, 1.33),
    )
    base = []
    top = grit.pt((x, y, z + 0.65 * d), color, (x, y))
    for i in range(7):
        a = i * 2 * pi / 7
        base.append(
            grit.pt(
                (x + d * cos(a), y + d * sin(a) * 0.76, z + U(-0.24, 0.32) * d),
                rgb(color, 0.76),
                (x + 0.02 * cos(a), y + 0.02 * sin(a)),
            )
        )
    for i in range(7):
        grit.face(base[i - 1], base[i], top)
# Vat: hand-thrown profile, black-brown glaze above the exposed clay.
vat = Mesh("17 陶缸", "glaze", 0, 1)
water = Mesh("18 水面", "glaze")
pot = (1.7, -1.65, 0.002)
lathe(con, pot, [(0, 0.26), (0.012, 0.273), (0.044, 0.28), (0.30, 0.397)], (0.89, 0.54, 0.32))
lathe(
    vat,
    pot,
    [
        (0.275, 0.388),
        (0.302, 0.4),
        (0.48, 0.436),
        (0.61, 0.43),
        (0.79, 0.351),
        (0.808, 0.347),
        (0.829, 0.378),
        (0.855, 0.375),
        (0.86, 0.355),
        (0.856, 0.337),
        (0.799, 0.32),
        (0.6, 0.389),
        (0.31, 0.364),
    ],
    (0.037, 0.016, 0.009),
)
lathe(water, pot, [(0.76, 0.332), (0.76, 0.0001)], (0.017, 0.032, 0.026))
for i in range(6):
    u = -0.365 + 0.0305 + 0.061 * i
    d = sqrt(0.366**2 - u * u)
    box(wood, (pot[0] + u, pot[1], 0.883), (0.06, d * 2, 0.028), dark)
    box(wood, (pot[0] + 0.444 + 0.154 * (-u), pot[1], 0.014 - u), (0.024, d * 2, 0.0605), dark)
for y in [-0.17, 0.17]:
    box(wood, (1.52, -1.65 + y, 0.916), (0.305, 0.044, 0.041), tan)
    box(wood, (2.204, -1.65 + y, 0.193), (0.043, 0.044, 0.31), tan)
# Paulownia, broad folded cordate leaves and radiating veins.
tr = Mesh("19 西泡桐 · 主枝", "bark")
leaves = Mesh("20 泡桐叶", "green")
straw = Mesh("21 墙脚 · 野草", "green")
dry = Mesh("22 枯叶", "seed")


def leaf(g, p, a, d, slope, col, fold=0.14):
    along = V((cos(a), sin(a), slope))
    side = V((-sin(a), cos(a), U(-0.28, 0.28)))
    for k, (u, width) in enumerate(
        [(0, 0.02), (-0.09, 0.24), (0.013, 0.39), (0.25, 0.46), (0.49, 0.36), (0.76, 0.18), (1, 0.003)]
    ):
        row = []
        for j in [-1, 0, 1]:
            f = abs(j)
            row.append(
                g.pt(
                    p
                    + d
                    * (
                        along * (u if f else max(0, (k - 0.65) / 5.35))
                        + side * (j * width)
                        + V((0, 0, fold * (sin(max(0, u) * pi) + f * 0.45 + U(-0.16, 0.16))))
                    ),
                    rgb(col, 0.77 if f else 1.14),
                )
            )
        if k:
            g.bridge(old, row, False, True)
        if k and g == dry:
            tube(cracks, [g.p[old[1]], g.p[row[1]]], 0.00087, (0.315, 0.168, 0.046), 4)
            if k < 6:
                for sideidx in [0, 2]:
                    tube(cracks, [g.p[old[1]], g.p[row[sideidx]]], 0.00043, (0.28, 0.16, 0.051), 3)
        old = row


for i in range(125):
    x = U(-3.36, 4.9)
    y = -(0.045 if x < left else 0.927) - U(0, 0.10)
    if min(abs(x), abs(x - 7.5)) < 0.66:
        continue
    for j in range(r.randint(5, 14)):
        a = U(0, 2 * pi)
        p = V((x + U(-0.042, 0.042), y + U(-0.03, 0.028), elev(x, y) - 0.003))
        d = U(0.04, 0.185)
        c = pick([(0.136, 0.168, 0.03), (0.17, 0.22, 0.035), (0.33, 0.249, 0.077), (0.085, 0.128, 0.013)])
        for k, (u, v, w) in enumerate(
            [(0, 0, 0.003), (0.13, 0.56, 0.004), (0.46, 0.83, 0.0028), (0.78, U(0.35, 1.05), 0.00018)]
        ):
            row = [
                straw.pt(
                    p + V((u * d * cos(a) - j * w * sin(a), u * d * sin(a) + j * w * cos(a), v * d)),
                    rgb(c, 0.43 + 0.24 * k),
                )
                for j in (-1, 1)
            ]
            if k:
                straw.bridge(old, row, False)
            old = row
for j in range(109):
    x = U(-3.4, 3.2)
    y = U(-3.6, -1.02)
    if abs(x) < 0.56 and r.random() < 0.9:
        continue
    leaf(
        dry,
        V((x, y, elev(x, y) + 0.003)),
        U(0, 6.28),
        U(0.037, 0.15),
        0,
        pick([(0.22, 0.109, 0.031), (0.39, 0.245, 0.065), (0.125, 0.059, 0.015)]),
        0.066,
    )
g0 = V((0.85, -2.6, 0))
tube(
    tr,
    [
        g0 + V(p)
        for p in [
            (0, 0, -0.062),
            (0, 0, 0.083),
            (-0.026, 0, 0.39),
            (-0.052, 0.01, 1.47),
            (0.03, -0.066, 2.72),
            (-0.12, 0, 3.49),
            (0.201, -0.31, 4.84),
            (0.06, -0.44, 6.2),
            (0.26, 0, 8.66),
        ]
    ],
    [0.44, 0.36, 0.314, 0.297, 0.275, 0.239, 0.17, 0.113, 0.036],
    (0.40, 0.48, 0.52),
    25,
    False,
    0.39,
)
for j in range(9):
    a = j * 2.4
    tube(
        tr,
        [g0 + V((cos(a) * w, sin(a) * w, z)) for z, w in [(0.48, 0.162), (0.065, 0.384), (-0.01, 0.724)]],
        [0.137, 0.096, 0.005],
        0.75,
        8,
    )
for j in range(24):
    a = j * 2.4
    h = 2.67 + j * 0.18
    span = U(3.2, 4.9) * (1 - 0.031 * max(0, j - 13))

    def fork(t):
        return g0 + V((span * t * cos(a), span * t * sin(a), h + t * (1.18 + 0.24 * sin(j))))

    tube(tr, [fork(t) for t in [0, 0.28, 0.62, 1]], [0.109, 0.073, 0.041, 0.008], 0.75, 9)
    for m in range(13):
        t = U(0.31, 0.99)
        p = fork(t)
        b = a + pick([-1, 1]) * U(0.36, 1.6)
        q = p + V((U(0.33, 1.09) * cos(b), U(0.33, 1.09) * sin(b), U(-0.3, 0.86)))
        tube(tr, [p, q], [0.022, 0.0036], 0.79, 5)
        for k in range(19 if not fast else 10):
            ang = U(0, 6.283)
            rad = U(0.06, 0.45)
            tip = q + V((rad * cos(ang), rad * sin(ang), U(-0.26, 0.25)))
            if (tip.y > 0 and tip.z < 3.92) or (tip.x < -0.6 and k % 3 == 0):
                continue
            tube(leaves, [q, tip], [0.004, 0.0018], (0.16, 0.23, 0.055), 3)
            leaf(
                leaves,
                tip,
                ang,
                U(0.174, 0.39),
                U(-0.55, 0.31),
                rgb(
                    pick(
                        [
                            (0.107, 0.196, 0.022),
                            (0.205, 0.28, 0.048),
                            (0.137, 0.237, 0.032),
                            (0.079, 0.156, 0.024),
                        ]
                    ),
                    U(0.56, 1.14),
                ),
            )
        if m % 5 == 0:
            for k in range(6):
                fruit = q + V((0.046 * cos(k * 2.4), 0.046 * sin(k * 2.4), 0.049 + k * 0.026))
                tube(tr, [q, fruit], [0.003, 0.002], 0.59, 4)
                tube(
                    tr,
                    [fruit, fruit + V((0, 0, 0.018)), fruit + V((0, 0, 0.043))],
                    [0.009, 0.014, 0.001],
                    0.77,
                    6,
                )
# Low west boughs over the gap between the kitchen and north room.
for j, tip in enumerate([(-3.1, -2.84, 3.54), (-2.46, -1.99, 3.66), (-2.92, -3.35, 3.02)]):
    p = V((0.85, -2.6, 2.72 + j * 0.15))
    q = V(tip)
    tube(
        tr,
        [p, p.lerp(q, 0.31) + V((0, 0.14, 0.23)), p.lerp(q, 0.72), q],
        [0.09, 0.064, 0.041, 0.012],
        (0.37, 0.45, 0.51),
        10,
    )
    for m in range(24):
        t = U(0.48, 1)
        base = p.lerp(q, t)
        end = base + V((U(-0.46, 0.17), U(-0.6, 0.64), U(-0.32, 0.43)))
        tube(tr, [base, end], [0.016, 0.002], 0.49, 6)
        for k in range(7):
            a = U(0, 6.28)
            tip = end + V((0.22 * cos(a), 0.22 * sin(a), U(-0.21, 0.17)))
            tube(leaves, [end, tip], 0.0029, (0.095, 0.164, 0.028), 4)
            leaf(leaves, tip, a, U(0.153, 0.335), U(-0.45, 0.21), (0.096, 0.181, 0.027))
for g in groups.values():
    g.finish()
# Re-project cap polygons in XY, preserving vertical grain on the sides.
for g in [con, wall, inside, wood, floor, earthwall]:
    mesh = g.ob.data
    uv = mesh.uv_layers.active.data
    for face in mesh.polygons:
        if abs(face.normal.z) > 0.95:
            for j in face.loop_indices:
                x, y, z = mesh.vertices[mesh.loops[j].vertex_index].co
                uv[j].uv = (x * 0.83, y * 0.83)
for name, (p, target, fov) in json.load(open("cameras.json")).items():
    camera = bpy.data.cameras.new(name)
    o = bpy.data.objects.new(name, camera)
    s.collection.objects.link(o)
    o.location = p
    o.rotation_euler = (V(target) - V(p)).to_track_quat("-Z", "Y").to_euler()
    camera.lens = 36 / (2 * math.tan(math.radians(fov / 2)) * 16 / 9)
    camera.clip_start = 0.009
    camera.clip_end = 100
    camera.dof.focus_distance = (V(p) - V(target)).length
    camera.dof.aperture_fstop = 8
    camera.dof.use_dof = name.startswith(("03", "04", "05"))
s.camera = bpy.data.objects["01-front"]
s.render.filepath = "//renders/01-front.png"
for obj in s.objects:
    obj.select_set(False)
bpy.context.view_layer.objects.active = brick.ob
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        area.spaces.active.region_3d.view_perspective = "CAMERA"
bpy.context.preferences.filepaths.save_version = 0
file = str(root / ("flow.blend" if fast else "north.blend"))
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=file, compress=True, relative_remap=True)
print("Saved", file, flush=True)
