"""Cross-check shipped assets locally without changing the .blend or any captures."""

from pathlib import Path
import ast, hashlib, json, re, struct
from PIL import Image

root = Path(__file__).resolve().parent
for script in root.glob("*.py"):
    ast.parse(script.read_text())
for model in ("detail", "flow"):
    glb = (root / "web" / (model + ".glb")).read_bytes()
    magic, version, size, length = struct.unpack_from("<4sIII", glb)
    assert magic == b"glTF" and version == 2 and size == len(glb)
    doc = json.loads(glb[20 : 20 + length])
    info = json.loads((root / "comparison" / (model + ".json")).read_text())
    assert info["bytes"] == size
    prim = [p for m in doc["meshes"] for p in m["primitives"]]
    assert info["triangles"] == sum(doc["accessors"][p["indices"]]["count"] // 3 for p in prim)
    assert all("bufferView" in im for im in doc["images"])
    print(model, len(prim), info["triangles"], len(doc["images"]))
for maps in json.loads((root / "maps/source.json").read_text()).values():
    assert len(maps) == 4
    for name, (digest, url) in maps.items():
        assert hashlib.md5((root / "maps" / name).read_bytes()).hexdigest() == digest, name
for name in [*json.loads((root / "cameras.json").read_text()), "06-wide"]:
    with Image.open(root / "renders" / (name + ".png")) as image:
        assert image.size == (1920, 1080)
        image.verify()
for name in ("A", "C"):
    with Image.open(root / "comparison" / (name + ".jpg")) as image:
        assert image.size == (1920, 1080)
        image.verify()
for page in root.glob("*.md"):
    for link in re.findall(r"\]\(([^)]+)\)", page.read_text()):
        if not link.startswith("https://"):
            assert (root / link).exists(), link
print("Verified all source hashes, images, links and mesh budgets.")
