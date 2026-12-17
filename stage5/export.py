from playwright.sync_api import sync_playwright
from pathlib import Path
import base64, subprocess, gzip

bundle = subprocess.check_output(
    ["node_modules/.bin/esbuild", "stage5/export.js", "--bundle", "--minify"]
)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox", "--disable-gpu"])
    page = b.new_page(offline=True)
    page.on("console", lambda msg: print(msg.text[:130]))
    page.add_script_tag(content=bundle.decode())
    with gzip.open("stage5/finish.glb.gz", "wb", compresslevel=5) as f:
        page.expose_function("save", lambda data: f.write(base64.b64decode(data)))
        page.evaluate("bake()")
    b.close()
