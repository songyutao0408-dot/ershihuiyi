"""Assemble textures & evaluated mesh buffers into glTF 2.0 in the GLB container.
Geometry gets quantized, indexed, and meshopt-compressed by gltfpack afterwards."""

import numpy as np, os, sys, subprocess, json, struct, io
from PIL import Image
from pathlib import Path

os.chdir(Path(__file__).resolve().parent)
tmp = Path("build")
root = os.getenv("YARD_ROOT")
whole = bool(root)
if whole:
    os.chdir(root)
raw = Path("../north/maps" if whole else "maps")
parts = json.loads((tmp / "parts.json").read_text())


def padded(b, fill=b"\0"):
    return b + fill * ((-len(b)) % 4)


def build(mode):
    light = mode == "flow"
    doc = {
        "asset": {"version": "2.0", "generator": "North Gate | Blender 4.3 evaluated meshes"},
        "scene": 0,
        "scenes": [{"nodes": []}],
        **{
            k: []
            for k in [
                "buffers",
                "bufferViews",
                "accessors",
                "materials",
                "nodes",
                "meshes",
                "images",
                "textures",
            ]
        },
    }
    data = bytearray()
    images = {}
    materials = {}
    stats = {"textures": {}, "triangles_source": sum(o["faces"] for o in parts)}

    def push(key, item):
        doc[key].append(item)
        return len(doc[key]) - 1

    def view(b):
        off = len(data)
        data.extend(padded(b))
        return push("bufferViews", dict(buffer=0, byteOffset=off, byteLength=len(b)))

    def acc(a, idx=False):
        a = np.asarray(a, dtype="<u4" if idx else "<f4")
        return push(
            "accessors",
            dict(
                bufferView=view(a.tobytes()),
                componentType=5125 if idx else 5126,
                count=len(a),
                type="SCALAR" if idx else "VEC" + str(a.shape[1]),
                min=np.atleast_1d(a.min(0)).tolist(),
                max=np.atleast_1d(a.max(0)).tolist(),
            ),
        )

    def tex(name):
        if name not in images:
            im = Image.open(raw / (name + ".jpg")).convert("RGB")
            limit = (
                1024
                if light
                else (2048 if name in ["paper", "wood_color", "brick_color", "soil_color"] else 1024)
            )
            if name.startswith(("bark", "iron", "clay")) or name.endswith("arm"):
                limit //= 2
            if light and name.endswith("normal"):
                limit = min(512, limit)
            im.thumbnail((limit, limit), Image.Resampling.LANCZOS)
            buf = io.BytesIO()
            im.save(
                buf, "JPEG", quality=84 if light else 93, subsampling=0 if name.endswith("normal") else 2
            )
            stats["textures"][name] = im.size
            j = push("images", dict(name=name, bufferView=view(buf.getvalue()), mimeType="image/jpeg"))
            images[name] = push("textures", dict(source=j))
        return dict(index=images[name])

    def addmat(m):
        k = m["key"]
        name = m["source"]
        pbr = {"metallicFactor": m["metal"], "roughnessFactor": m["rough"]}
        mat = dict(name=k, pbrMetallicRoughness=pbr, doubleSided=True)
        if name:
            pbr["baseColorTexture"] = tex(name if name == "paper" else name + "_color")
        if name and name != "paper":
            mat["normalTexture"] = {**tex(name + "_normal"), "scale": m["norm"]}
            pbr["metallicRoughnessTexture"] = tex(name + "_arm")
            pbr["roughnessFactor"] = 1
            mat["occlusionTexture"] = {**tex(name + "_arm"), "strength": 0.55}
            if k == "oxide":
                pbr.pop("metallicRoughnessTexture")
                pbr["roughnessFactor"] = 0.49
        if k == "glass":
            mat["alphaMode"] = "BLEND"
            pbr["baseColorFactor"] = [0.5, 0.59, 0.66, 0.42]
        return push("materials", mat)

    ao = np.asarray(Image.open(raw / "yardAO.png").convert("L"), dtype="f") / 255
    for i, m in enumerate(parts):
        a = np.load(tmp / (str(i) + ".npy"))
        # Merge duplicate corners prior to compression, leaving seams intact.
        ar = a.view("V44").reshape(-1)
        _, unique, indices = np.unique(ar, return_index=True, return_inverse=True)
        a = a[unique]
        col = a[:, 8:11]
        if m["name"].startswith("15 "):
            x = np.int32((a[:, 0] + 3.72) * 1024 / 15.1)
            y = np.int32((0.15 + a[:, 2]) * 512 / 7.6)
            col *= 0.2 + 0.8 * ao[y, x, None]
        if m["key"] == "fired":
            # preserve relative variations, with the matching exposure in viewer.js
            col /= 2.29
        elif m["key"] == "lime":
            col /= 1.53
        elif m["key"] == "oil":
            col /= 1.54
        if m["key"] not in materials:
            materials[m["key"]] = addmat(m)
        attrib = {
            "POSITION": acc(a[:, :3]),
            "NORMAL": acc(a[:, 3:6]),
            "TEXCOORD_0": acc(a[:, 6:8]),
            "COLOR_0": acc(np.clip(col, 0, 1)),
        }
        j = push(
            "meshes",
            dict(
                name=m["name"],
                primitives=[
                    dict(attributes=attrib, indices=acc(indices, True), material=materials[m["key"]])
                ],
            ),
        )
        doc["scenes"][0]["nodes"].append(push("nodes", dict(mesh=j, name=m["name"])))
    doc["buffers"] = [dict(byteLength=len(data))]
    header = padded(json.dumps(doc, separators=(",", ":")).encode(), b" ")
    file = tmp / (mode + ".glb")
    with file.open("wb") as f:
        f.write(struct.pack("<4sIII4s", b"glTF", 2, len(header) + len(data) + 28, len(header), b"JSON"))
        f.write(header)
        f.write(struct.pack("<I4s", len(data), b"BIN\0"))
        f.write(data)
    dest = Path("assets" if whole else "web") / (mode + ".glb")
    cmd = [
        os.getenv("GLTFPACK", "gltfpack"),
        "-i",
        str(file),
        "-o",
        str(dest),
        "-cc",
        "-vp",
        "16",
        "-vt",
        "14",
        "-km",
        "-v",
    ]
    if whole:
        cmd += ["-kn"]
    cmd += ["-si", "0.30" if light else "0.72", "-se", "0.0012" if light else "0.00035", "-sp"]
    subprocess.run(cmd, check=True)
    with dest.open("rb") as f:
        f.seek(12)
        length = struct.unpack("<I", f.read(4))[0]
        f.read(4)
        final = json.loads(f.read(length))
    stats["triangles"] = sum(
        final["accessors"][p["indices"]]["count"] // 3
        for mesh in final["meshes"]
        for p in mesh["primitives"]
    )
    stats["bytes"] = dest.stat().st_size
    stats["mipmapMiB"] = round(sum(w * h * 4 * 4 / 3 for w, h in stats["textures"].values()) / 1048576, 2)
    print(mode, stats)
    Path("stats" if whole else "comparison", mode + ".json").write_text(json.dumps(stats, indent=2))


for name in ["flow", "detail"]:
    build(name)
