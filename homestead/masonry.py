"""Use the approved north scene as a library. Mesh positions are in metres, east/north/up."""

import bpy, math, sys, os, random, json, numpy as np
from pathlib import Path
from mathutils import Vector as V, Matrix
from math import sin, cos, pi, exp

root = Path(__file__).resolve().parent
os.chdir(root)
layout = json.load(open("build/layout.json"))
s = bpy.context.scene
r = random.Random(5711)
U = r.uniform
fast = False
mats = {m.name: m for m in bpy.data.materials}
# Retain real geometry from the doorway study. Work in the yard's coordinate frame.
for o in list(s.objects):
    if o.type == "LIGHT":
        if o.type == "LIGHT" and o.data.type == "AREA":
            o.location += V((-3.75, 4, 0))
        continue
    if o.name[:2] not in ("02", "11", "12") or o.type != "MESH":
        bpy.data.objects.remove(o, do_unlink=True)
        continue
    o.data.transform(
        Matrix.Translation(
            (-3.75, 4 if o.name.startswith("11") else 3.9945 if o.name.startswith("02") else 4, 0)
        )
    )
    o.name = "north_" + o.name[:2] + ("east" if o.name.endswith("1") else "")
# Reuse the UV-aware sweep and mesh tools, without running the doorway builder.
import ast

src = ast.parse(Path("../north/model.py").read_text())
groups = {}
for item in src.body:
    if isinstance(item, (ast.ClassDef, ast.FunctionDef)) and item.name in (
        "Mesh",
        "tube",
        "rgb",
        "box",
        "lathe",
        "torus",
    ):
        exec(compile(ast.Module([item], []), "north/model.py", "exec"))


def put(side, at, u, h, d):
    if side == "e":
        return (at + d, -u, h)
    if side == "w":
        return (at - d, -u, h)
    if side == "n":
        return (u, -at + d, h)
    return (u, -at - d, h)


def wall(owner, side, at, start, end, bottom, top, holes=(), patches=()):
    # Each stretcher has a recessed bedding surface, split corners, and a worn arris.
    rev = side in ("e", "n")
    g = Mesh(owner + "_" + side + "_brick", "fired")

    def translate(u, h, d):
        return put(side, at, u, h, d)

    bands = sorted(
        set(
            [bottom, top]
            + [
                round(bottom + j * 0.075, 4)
                for j in range(1, int((top - bottom) / 0.075) + 1)
                if bottom + j * 0.075 < top
            ]
            + [t for a, b, c, d in holes for t in (c, d) if bottom < t < top]
        )
    )
    for row, (z, t) in enumerate(zip(bands, bands[1:])):
        if t - z < 0.018:
            continue
        spans = [(start, end)]
        for l, q, c, d in holes:
            if z < d - 0.0001 and t > c + 0.0001:
                spans = [
                    (a, b) for x, y in spans for a, b in ((x, min(y, l)), (max(x, q), y)) if b - a > 0.016
                ]
        for left, right in spans:
            x = left
            while x < right - 0.02:
                w = min(right - x, 0.125 if row % 2 and x == left else 0.25)
                a = x + 0.004
                b = x + w - 0.004
                x += w
                col = (
                    U(1.12, 1.82)
                    * (0.74 + 0.26 * min(1, z / 0.48))
                    * (1 - 0.32 * exp(-(((t - top) / 0.3) ** 2)))
                )
                if owner.startswith("kitchen"):
                    col *= 1.13
                p = r.randrange(14)
                u = (0.187 if p % 2 == 0 else 0.286) + r.randrange(4) * 0.2
                v = 1 - (0.047 + p / 14)
                profile = [
                    (0, 0.14),
                    (0.1, 0),
                    (0.57, 0.01),
                    (0.96, 0),
                    (1, 0.08),
                    (1, 0.91),
                    (0.97, 1),
                    (0.37, 1),
                    (0.025, 0.98),
                    (0, 0.85),
                ]
                chip = [U(0, 0.0018) + (0.004 * r.random() if r.random() < 0.09 else 0) for _ in profile]
                d = U(0.0058, 0.0091)
                for j, (inset, depth) in enumerate(((0, -0.001), (0.0006, d - 0.002), (0.003, d))):
                    ring = []
                    for n, (du, dv) in enumerate(profile):
                        f = chip[n] + inset
                        pos = translate(
                            a + f + du * (b - a - 2 * f),
                            z + 0.004 + f + dv * (t - z - 0.008 - 2 * f),
                            depth + U(-0.00035, 0.00035),
                        )
                        ring.append(
                            g.pt(
                                pos,
                                rgb((1, 1.16, 1.19), col * [0.58, 0.83, 1][j]),
                                (u + 0.16 * (du - 0.5) * w / 0.25, v + 0.044 * (dv - 0.5)),
                            )
                        )
                    if j:
                        g.bridge(old, ring, rev=rev)
                    old = ring
                g.face(*(ring[::-1] if rev else ring))
    if not patches:
        return
    # A separate flaking skin with scalloped edges at the original plaster coordinates.
    p = Mesh(owner + "_" + side + "_render", "lime")
    for idx, rect in enumerate(patches):
        key = "z" if side in "we" else "x"
        a, b = rect[key + "0"], rect[key + "1"]
        c, d = rect["y0"], min(rect["y1"], top)
        nx = max(8, int((b - a) * 33))
        ny = max(6, int((d - c) * 39))
        for j in range(ny + 1):
            row = []
            for i in range(nx + 1):
                x = a + (b - a) * i / nx
                y = c + (d - c) * j / ny
                edge = min(i, j, nx - i, ny - j)
                q = U(-0.012, 0.012) if edge < 3 else 0
                u = x + q + 0.016 * sin(14 * y + i * 0.04)
                h = y + q + 0.016 * sin(x * 19) + 0.023 * sin(11 * x + y)
                u = max(start, min(end, u))
                h = min(h, top)
                f = (
                    0.012
                    + 0.003 * exp(-edge)
                    + idx * 0.00085
                    + 0.0013 * sin(19 * u + 13 * h)
                    + U(-0.0005, 0.0005)
                )
                k = (
                    U(0.88, 1.12)
                    * (1 - 0.42 * exp(-(((h - top) / 0.22) ** 2)))
                    * (0.79 + 0.12 * sin(11 * u) + 0.08 * cos(28 * u))
                )
                row.append(p.pt(translate(u, h, f), rgb((0.94, 0.81, 0.65), k), (u * 0.83, h * 0.83)))
            if j:
                for i in range(nx):
                    u = a + (b - a) * (i + 0.5) / nx
                    h = c + (d - c) * (j - 0.5) / ny
                    if any(l - 0.03 < u < q + 0.03 and t - 0.04 < h < v + 0.04 for l, q, t, v in holes):
                        continue
                    if min(i, nx - 1 - i, j - 1, ny - j) < 2 and r.random() < 0.18:
                        continue
                    f = [old[i], old[i + 1], row[i + 1], row[i]]
                    p.face(*(f[::-1] if rev else f))
            old = row


K = layout["KITCHEN"]
holes = []
for o in [K["door"], *K["windows"]]:
    h = K["floor"] + o.get("sill", 0)
    holes.append((o["z"] - o["width"] / 2, o["z"] + o["width"] / 2, h, h + o["height"]))
for side, at, a, b in [("e", -4.5, -2, 3), ("s", 3, -7.5, -4.5), ("n", -2, -7.5, -4.5), ("w", -7.5, -2, 3)]:
    wall(
        "kitchen",
        side,
        at,
        a,
        b,
        0,
        2.15,
        holes if side == "e" else [],
        K["outside"]["plaster"].get(side, []),
    )
for name, ref in [("pigpen", "PIGPEN"), ("toilet", "TOILET")]:
    p = layout[ref]
    R = p["rect"]
    h = p.get("height", p.get("wallH"))
    gate = p.get("door", p.get("gate"))
    wall(name, "w", R["x0"], R["z0"], R["z1"], 0, h, [(gate["z"] - 0.35, gate["z"] + 0.35, 0, h)])
    wall(name, "n", R["z0"], R["x0"], R["x1"], 0, h)
for side, x in [("w", -3.45), ("e", -3.15)]:
    wall("screen", side, x, 5.2, 7.8, 0.18, 2.32)
# Uneven earthen crest, hand-packed layers, erosion channels under rain.
for w in layout["EARTH_WALLS"]:
    R = w["rect"]
    side = "n" if w["id"] == "south" else "w" if w["id"] == "east" else "e"
    at, a, b = (8.6, -7.5, 7.5) if side == "n" else (R["x0"] if side == "w" else R["x1"], R["z0"], R["z1"])
    g = Mesh("wall-" + w["id"] + "_mud", "loess")
    n = int((b - a) * 14)
    for i in range(n + 1):
        row = []
        u = a + i * (b - a) / n
        crest = 2.2 + 0.017 * sin(5 * u) + 0.012 * cos(23 * u)
        for j in range(33):
            z = j * crest / 32
            d = (
                0.018
                + 0.006 * sin(13 * u + 2 * z)
                + 0.005 * cos(22 * z + 2 * sin(u * 4))
                + U(-0.004, 0.004)
            )
            k = (
                U(0.94, 1.08)
                * (0.76 + 0.042 * sin(z * 22 + sin(3 * u) * 0.35) + 0.15 * min(z / 0.45, 1))
                * (1 - 0.23 * exp(-(((z - 2.1) / 0.16) ** 2)) * sin(12 * u) ** 2)
            )
            row.append(g.pt(put(side, at, u, z, d), rgb((0.96, 0.82, 0.61), k), (u * 0.49, z * 0.49)))
        for t in [-0.06, -0.25, -0.4]:
            row.append(
                g.pt(
                    put(side, at, u, crest + 0.025 + U(-0.007, 0.007), t), 0.68, (u * 0.49, 1.07 + t * 0.49)
                )
            )
        if i:
            g.bridge(last, row, False, rev=side == "w")
        last = row
# Field stones, short seed heads and sheaths collect at wall feet rather than in lanes.
grit = Mesh("ground_stones", "lime")
weed = Mesh("ground_herbs", "green")
stalk = Mesh("ground_straw", "bark")
for x0, z0, x1, z1 in [
    (-7, 8.46, 5, 8.46),
    (6.96, -3.9, 6.96, 3.2),
    (-7, 3, -7, 5.35),
    (-7, -3.9, -4.6, -3.9),
    (-4.4, -0.23, -4.4, 2.96),
    (5, 3.37, 5, 5.48),
    (-3, 5.2, -3, 7.8),
    (5, -3.91, 7, -3.91),
]:
    for i in range(int(math.hypot(x1 - x0, z1 - z0) * 5)):
        f = r.random()
        x = x0 + f * (x1 - x0)
        z = z0 + f * (z1 - z0)
        for j in range(r.randint(4, 21)):
            o = V((x + U(-0.071, 0.071), -z + U(-0.068, 0.068), -0.008))
            a = U(0, 6.28)
            l = U(0.038, 0.22)
            w = U(0.002, 0.008)
            h = V((cos(a), sin(a), 0))
            e = V((-h.y, h.x, 0)) * w
            c = r.choice(
                [(0.133, 0.145, 0.037), (0.34, 0.277, 0.079), (0.22, 0.23, 0.046), (0.084, 0.126, 0.024)]
            )
            for k in range(5):
                t = k / 4
                p = o + h * l * 0.6 * t * t + V((0, 0, l * (t - 0.38 * t**3)))
                row = [
                    weed.pt(p + e * v * (1 - 0.95 * t), rgb(c, (0.39 + t) * U(0.86, 1.2))) for v in (-1, 1)
                ]
                if k:
                    weed.bridge(old, row, False)
                old = row
            if j == 0:
                tube(
                    stalk,
                    [o, o + V((0.008, 0.002, l)), o + V((0.015, 0, l + 0.04))],
                    [0.001, 0.002, 0.0002],
                    (1.3, 1.12, 0.65),
                    5,
                )
for j in range(1360):
    x = U(-7, 7)
    z = U(-3.94, 8.5)
    if x < -4.45 and -2 < z < 3:
        continue
    w = 0.002 + 0.023 * r.random() ** 3
    c = r.choice([(0.7, 0.53, 0.41), (0.39, 0.35, 0.29), (0.95, 0.81, 0.57)])
    for k in range(3):
        row = []
        for i in range(5):
            a = i * 1.256 + sin(x)
            rad = w * [0.83, 1, 0.39][k] * U(0.8, 1.2)
            row.append(
                grit.pt(
                    (x + rad * cos(a), -z + rad * 0.7 * sin(a), [-0.006, 0.24 * w, 0.64 * w][k]),
                    rgb(c, U(0.74, 1.2)),
                    (i * 0.022, k * 0.02),
                )
            )
        if k:
            grit.bridge(old, row)
        old = row
    grit.face(*row)
# Timber threshold and forged hardware on the kitchen door remain attached to the animated hierarchy.
rail = Mesh("north_sill", "oil", 0.003)
for x in (-3.75, 3.75):
    box(rail, (x, 4.035, 0.464), (0.8, 0.115, 0.03), (1, 0.73, 0.52))
rust = Mesh("kitchen_nails", "oxide")
for z in (-1.235, -0.365):
    for h in (0.23, 1.14, 1.68):
        tube(rust, [(-4.52, -z, h), (-4.484, -z, h), (-4.482, -z, h)], [0.005, 0.007, 0.004], 0.68, 10)
fill = Mesh("north_bedding", "lime")
for i in range(2):
    box(fill, (0.15, 3.85 - 0.30 * i, (0.30 - 0.15 * i) / 2), (9.299, 0.30, 0.30 - 0.15 * i), 0.92)
for g in groups.values():
    g.finish()
# Split the parapet so hiding the roof keeps cutaways usable.
import bmesh

obj = bpy.data.objects["north_02"]
copy = obj.copy()
copy.data = obj.data.copy()
s.collection.objects.link(copy)
copy.name = "north_roof"
for target, isroof in ((copy, True), (obj, False)):
    bm = bmesh.new()
    bm.from_mesh(target.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co.z > 3.49) != isroof], context="VERTS")
    bm.to_mesh(target.data)
    bm.free()
    target.data.update()
for o in s.objects:
    if o.type == "MESH":
        o["layer"] = o.name.split("_")[0]
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(root / "build/shell.blend"), compress=True)
