"""Bake five head-only meshes, in hundredths of a millimetre. No images or textures are read."""

import numpy as np, collections, base64, hashlib, json, io
from pathlib import Path
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from urllib.request import urlopen

out = Path(__file__).resolve().parent
base = "https://raw.githubusercontent.com/makehumancommunity/makehuman/master/makehuman/data/"


def read(name):
    suffix = "3dobjs/base.obj" if name == "base" else "targets/macrodetails/asian-" + name + ".target"
    data = urlopen(base + suffix, timeout=60).read()
    assert b"explicitly released as CC0" in data[:500]
    assert hashlib.sha256(data).hexdigest() == hashes[name]
    return data.decode()


hashes = json.loads((out / "sources.json").read_text())
rows = read("base").splitlines()
verts = np.array([s.split()[1:] for s in rows if s.startswith("v ")], float)
groups = collections.defaultdict(list)
for row in rows:
    if row.startswith("g "):
        g = row.split()[1]
    if row.startswith("f "):
        groups[g].append([int(v.split("/")[0]) - 1 for v in row.split()[1:]])
faces = np.array(groups["body"])


def load(name):
    d = np.loadtxt(io.StringIO(read(name)))
    v = verts.copy()
    v[d[:, 0].astype(int)] += d[:, 1:]
    return v * 100


E = np.unique(groups["joint-l-eye"])


def align(v):
    v = v.copy()
    v[:, 1:] -= v[E].mean(0)[1:]
    return v


targets = {k: align(load(k)) for k in hashes if k != "base"}
# Work down the continuous jaw and nape to an anatomical loop.
# Cutting at a fixed Y also cuts the chin and the inside of the mouth.
ref = targets["male-old"]

# One Catmull-Clark step. Preserve the original vertex IDs for labelling feature rings.
links = collections.defaultdict(set)
for face in faces:
    for a, b in zip(face, np.roll(face, -1)):
        links[a].add(b)
        links[b].add(a)


def ring(a, b):
    ids = [a]
    while b != a:
        last = ids[-1]
        ids.append(b)
        adj = set(faces[np.any(faces == last, 1) & np.any(faces == b, 1)].flatten())
        c = links[b] - adj
        assert len(c) == 1 and len(ids) < 100
        b = next(iter(c))
    return ids


# Flood from the crown without stepping across the 42-vertex throat loop.
line = ring(787, 7502)
assert len(line) == 42 and line[21] == 853
keep = set(line)
queue = [881]
while queue:
    i = queue.pop()
    if i in keep:
        continue
    keep.add(i)
    queue.extend(links[i] - keep)
q = faces[np.isin(faces, list(keep)).all(1)]
assert 474 in keep and 791 not in keep
lips = ring(474, 7229)
lid = ring(6838, 6785)
mirror = cKDTree(ref).query(ref[lid] * [-1, 1, 1])[1]
lash = lid[-2:] + lid[:8]
lash2 = mirror[-2:].tolist() + mirror[:8].tolist()


def spread(ids, steps):
    a = np.zeros(len(verts))
    for val in steps:
        a[ids] = np.maximum(a[ids], val)
        ids = list(set().union(*(links[i] for i in ids)))
    return a


weights = np.column_stack(
    [
        spread(lips, [1, 0.99, 0.88, 0.56, 0.19]),
        spread(lid + list(mirror), [1, 0.63, 0.26, 0.13]),
        spread(lash + lash2, [1, 0.58, 0.13]),
    ]
)
ids, F = np.unique(q, return_inverse=True)
F = F.reshape(-1, 4)
n = len(ids)
edges = np.stack([F, np.roll(F, -1, 1)], -1)
pair, idx, cnt = np.unique(
    np.sort(edges.reshape(-1, 2), axis=1), axis=0, return_counts=True, return_inverse=True
)
idx = idx.reshape(-1, 4)
index = np.stack(
    [
        F,
        idx + n,
        np.repeat(np.arange(len(F))[:, None], 4, 1) + n + len(pair),
        np.roll(idx, 1, axis=1) + n,
    ],
    2,
).reshape(-1, 4)


def sub(P):
    P = P[ids]
    A = P[F].mean(1)
    B = P[pair].mean(1)
    V = B * 2
    np.add.at(V, idx, A[:, None, :])
    V /= 4
    V[cnt < 2] = B[cnt < 2]
    S = np.zeros_like(P)
    np.add.at(S, F, A[:, None, :] + 2 * B[idx])
    degree = np.bincount(F.flatten())[:, None]
    R = P + (S / degree - 3 * P) / degree
    R[pair[cnt < 2]] = P[pair[cnt < 2]]
    return np.vstack([R, V, A])


def encode(m, dt="<i2"):
    return base64.b64encode(np.round(m).astype(dt).tobytes()).decode()


# Order the shared vertices from the throat around to the nape. Preserve
# the edge midpoints introduced by subdivision. Only one open loop is allowed.
def neck_loop():
    mids = {tuple(sorted(ids[row])): n + j for j, row in enumerate(pair) if cnt[j] == 1}
    assert len(mids) == len(line)
    rim = []
    for i, j in zip(line, line[1:] + line[:1]):
        rim.extend([int(np.searchsorted(ids, i)), mids[tuple(sorted((i, j)))]])
    return rim


rim = neck_loop()
result = dict(
    faces=encode(index[:, [0, 1, 2, 0, 2, 3]], "<u2"), weights=encode(sub(weights) * 255, "u1"), rim=rim
)


def make(role, a, b, t, width, height, depth, origin, eyeSpread, roundness, lift):
    p = targets[a] * (1 - t) + targets[b] * t
    p *= [width, height, depth]
    x, y, z = p.T
    side = np.sign(x)
    gate = np.clip((z + 26) / 28, 0, 1)

    def bell(cx, cy, w, h):
        return np.exp(-(((abs(x) - cx) / w) ** 2) - ((y - cy) / h) ** 2) * gate

    mouth = p[474, 1]
    # Individually shape jaw, orbital width, cheeks, brow ridge and lip corners.
    x += side * eyeSpread * bell(28, 0, 23, 28) + side * roundness * bell(49, -53, 29, 32)
    z += roundness * bell(37, -28, 22, 18)
    z += 1.3 * bell(0, -31, 10, 16) - 0.9 * bell(0, mouth - 13, 18, 5)
    y += lift * bell(21, mouth, 12, 11) * (1 + 0.06 * side)
    y += 0.8 * bell(39, -26, 22, 21) + 0.6 * side * bell(35, 15, 20, 14)
    if role == "father":
        z += 2.1 * bell(46, -64, 27, 15) - 1.1 * bell(37, -44, 19, 13)
        z += 0.86 * bell(31, -11, 15, 4) - 0.7 * bell(29, -16, 15, 4)
        z -= 2.14 * bell(18 - 0.46 * (y + 49), -59, 3.8, 17)
        for i in range(3):
            z -= 0.44 * bell(0, 31 + 7 * i + np.sin(x * 0.113 + i), 39, 1.7)
    # Balance juvenile midface length relative to the cranial vault.
    z += origin
    xyz = sub(p)
    ex = p[6785, 0]
    ey = (p[6785, 1] + p[6828, 1]) / 2
    ez = p[6828, 2] + 0.15
    # Project a trimmed shell onto the crown, avoiding ears and facial features.
    center = np.array([0, 6, -6])
    d = xyz - center
    r = np.linalg.norm(d, axis=1)
    valid = (
        (r > 55)
        & (xyz[:, 1] > -80)
        & ~((abs(xyz[:, 0]) > 58) & (xyz[:, 1] < 17) & (abs(xyz[:, 2]) < 25))
    )
    ang, lat = np.meshgrid(np.linspace(-np.pi, np.pi, 96, endpoint=False), np.linspace(0, 2.53, 52))
    direction = np.stack([np.sin(ang) * np.sin(lat), np.cos(lat), np.cos(ang) * np.sin(lat)], -1)
    dist, near = cKDTree(d[valid] / r[valid, None]).query(direction, 8)
    w = np.exp(-(dist**2) / 0.009)
    radius = (r[valid][near] * w).sum(2) / w.sum(2)
    radius = gaussian_filter(radius, 1.1, mode=["nearest", "wrap"])
    # Retain the Adam's apple, soften local variation along the last ring only.
    for _ in range(3):
        c = xyz[rim]
        xyz[rim] = c * 0.6 + 0.2 * (np.roll(c, 1, axis=0) + np.roll(c, -1, axis=0))
    result[role] = dict(
        points=encode(xyz * 100),
        cap=encode(radius * 100),
        eye=np.array([ex, ey, ez]).round(2).tolist(),
        mouth=round(p[474, 1], 2),
        corner=round(p[7192, 0], 2),
        nose=round(p[317, 1], 2),
    )
    print(role, len(xyz), xyz.min(0), xyz.max(0), result[role]["eye"], p[474], p[7192])


make("father", "male-old", "male-young", 0.19, 1.082, 0.973, 1.012, 73, 1.65, 2.65, 4.1)
make("rider", "male-child", "female-child", 0.17, 1.07, 0.91, 1.045, 67, 1.35, 3.15, 4.8)
make("pusher", "male-child", "male-young", 0.13, 1.032, 0.961, 1.045, 68, 1.28, 0.77, 2.4)
make("mother", "female-young", "female-old", 0.22, 1.031, 1.022, 1.077, 68, 1.55, 1.1, 2.8)
make("girl", "female-child", "female-young", 0.32, 1.034, 1.012, 1.074, 65, 1.21, 1.35, 2.0)
(out / "profiles.json").write_text(json.dumps(result, separators=(",", ":")))
