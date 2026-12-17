"""Reconstruct the retained layout and posed props from the project without network access."""

import os, base64, subprocess, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).parent)
folder = Path("build")
folder.mkdir(exist_ok=True)
subprocess.run(
    [
        "../node_modules/.bin/esbuild",
        "source.js",
        "--bundle",
        "--loader:.jpg=dataurl",
        "--loader:.png=dataurl",
        "--loader:.webp=dataurl",
        "--outfile=build/source.js",
    ],
    check=True,
)
family = "--family" in sys.argv
bases = "--bases" in sys.argv
with sync_playwright() as p, (
    folder / ("base.tmp" if bases else "cast.glb" if family else "place.glb")
).open("wb") as f:
    b = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    page = b.new_page(offline=True)
    page.on("console", lambda m: print(m.text[:5400], flush=True) if m.type in ["error", "log"] else None)
    page.on("pageerror", lambda e: print(e))
    page.expose_function("save", lambda x: f.write(base64.b64decode(x)))
    page.add_script_tag(path="build/source.js")
    layout = page.evaluate("x=>collect(...x)", [family or bases, bases])
    (folder / ("base.json" if bases else "layout.json")).write_text(layout)
    b.close()
