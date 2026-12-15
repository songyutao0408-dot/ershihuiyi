"""Reassemble the three Git-sized parts with Python 3. No Blender installation required."""

import hashlib
from pathlib import Path

root = Path(__file__).resolve().parent
digest = hashlib.sha256()
expected = "c92d5bbe4f739fc029fddb464a87b4fa597333328d06b8a7f10db1bf208b319c"
target = root / "home.blend"
temp = root / "home.partial"
if target.exists():
    raise SystemExit("home.blend 已存在，请先备份并移走。")
with temp.open("wb") as dest:
    for part in ("home.part-00", "home.part-01", "home.part-02"):
        with (root / "blender" / part).open("rb") as src:
            for chunk in iter(lambda: src.read(1048576), b""):
                digest.update(chunk)
                dest.write(chunk)
if digest.hexdigest() != expected:
    raise SystemExit("分卷校验未通过，请重新下载这三个文件。")
temp.rename(target)
print(target, digest.hexdigest())
