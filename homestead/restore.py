"""Reassemble the two Git-sized parts with Python 3. No Blender installation required."""
import hashlib
from pathlib import Path

root = Path(__file__).resolve().parent
digest = hashlib.sha256()
expected = "2aba75bc4accf1069a2570fd2bb640ca0e5f0f772ccc0cda1e24c9d253820cd2"
target = root / "home.blend"
temp = root / "home.partial"
if target.exists():
    raise SystemExit("home.blend 已存在，请先备份并移走。")
with temp.open("wb") as dest:
    for part in ("home.part-00", "home.part-01"):
        with (root / "blender" / part).open("rb") as src:
            for chunk in iter(lambda: src.read(1048576), b""):
                digest.update(chunk)
                dest.write(chunk)
if digest.hexdigest() != expected:
    raise SystemExit("分卷校验未通过，请重新下载这两个文件。")
temp.rename(target)
print(target, digest.hexdigest())
