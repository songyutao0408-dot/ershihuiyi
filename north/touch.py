"""Exercise OrbitControls with two simultaneous contacts on a WebGL canvas."""

from pathlib import Path
from playwright.sync_api import sync_playwright
import hashlib

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/bin/chromium", args=["--no-sandbox", "--enable-unsafe-swiftshader"]
    )
    page = b.new_page(
        viewport={"width": 390, "height": 844}, device_scale_factor=1, has_touch=True, offline=True
    )
    page.set_default_timeout(300000)

    def file(route):
        name = route.request.url.rsplit("/", 1)[-1]
        if name not in ("index.html", "bundle.js", "flow.glb"):
            return route.abort()
        route.fulfill(
            path=Path("web") / name,
            content_type={"html": "text/html", "js": "text/javascript", "glb": "model/gltf-binary"}[
                name.split(".")[-1]
            ],
        )

    page.route("**/*", file)
    page.goto("http://localhost:5188/index.html")
    page.locator("canvas[data-ready=flow]").wait_for()
    page.locator("#quiet").tap()
    page.wait_for_timeout(4200)

    def screenshot(name):
        page.screenshot(path="comparison/" + name + ".jpg", quality=92)
        return hashlib.sha256(Path("comparison/" + name + ".jpg").read_bytes()).hexdigest()

    before = screenshot("before-pinch")
    session = page.context.new_cdp_session(page)

    def touch(kind, delta):
        points = [{"id": i, "x": 195 + s * delta, "y": 420} for i, s in enumerate([-1, 1])] if delta else []
        session.send("Input.dispatchTouchEvent", {"type": "touch" + kind, "touchPoints": points})

    touch("Start", 45)
    touch("Move", 82)
    touch("Move", 105)
    touch("End", 0)
    page.wait_for_timeout(4200)
    after = screenshot("after-pinch")
    print(before, after, flush=True)
    assert before != after
    b.close()
