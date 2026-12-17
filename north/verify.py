"""Local regression test of the git artefacts, entirely offline with intercepted requests."""

from pathlib import Path
from playwright.sync_api import sync_playwright
import time, json, sys

out = Path("comparison")
offline = "--offline" in sys.argv
with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/bin/chromium", args=["--no-sandbox", "--enable-unsafe-swiftshader"]
    )
    page = b.new_page(
        viewport={"width": 1920, "height": 1080}, device_scale_factor=1, has_touch=True, offline=True
    )
    page.set_default_timeout(300000)
    errs = []
    page.on("console", lambda m: (print(m.text[:700]), errs.append(m.text)) if m.type == "error" else None)
    page.on("pageerror", lambda m: (print(m), errs.append(str(m))))

    def fulfill(route):
        name = route.request.url.split("/")[-1].split("?")[0]
        if name not in ("index.html", "bundle.js", "old.jpg", "cycles.jpg", "flow.glb", "detail.glb"):
            return route.abort()
        f = Path("north-offline.html") if offline and name == "index.html" else Path("web") / name
        route.fulfill(
            path=f,
            content_type={
                "html": "text/html",
                "js": "text/javascript",
                "glb": "model/gltf-binary",
                "jpg": "image/jpeg",
            }[f.suffix[1:]],
        )

    page.route("**/*", fulfill)
    results = {}

    def ready(q):
        page.locator("canvas[data-ready=" + q + "]").wait_for()
        page.wait_for_timeout(4100)
        data = page.locator("canvas").evaluate("(el)=>({...el.dataset,width:el.width,height:el.height})")
        print(q, data)
        results[q] = data

    def shot(n):
        page.locator("canvas").screenshot(path=out / (n + ".jpg"), quality=96, timeout=300000)
        print("captured", n)

    def move(q):
        start = page.evaluate("()=>performance.now()")
        page.mouse.move(260, 275)
        page.mouse.down()
        page.mouse.move(210, 296, steps=2)
        page.mouse.up()
        page.mouse.wheel(0, -140)
        times = page.evaluate(
            """()=>new Promise(r=>{const t=[];function draw(s){t.push(s);if(t.length<7)requestAnimationFrame(draw);else r(t)}requestAnimationFrame(draw)})"""
        )
        results[q]["frameTimes"] = times
        print("fps", 6000 / (times[-1] - times[0]))

    page.goto("http://localhost:5188/index.html?quality=detail&shot=2")
    ready("detail")
    page.locator("#quiet").tap()
    page.wait_for_timeout(1900)
    shot("C")
    page.keyboard.press("Escape")
    if "--quick" not in sys.argv:
        page.set_viewport_size({"width": 800, "height": 450})
        move("detail")
        page.locator("#camera button").nth(3).tap()
        page.wait_for_timeout(4100)
        shot("ring")
        page.locator("#compare").tap()
        for i in [0, 1]:
            page.locator("#versions button").nth(i).tap()
            page.wait_for_function("document.querySelector('figure img').naturalWidth===1920")
        page.locator("#compare").tap()
        page.set_viewport_size({"width": 390, "height": 844})
        page.locator("button[data-mode=flow]").tap()
        ready("flow")
        page.screenshot(path=out / "phone.jpg", quality=96)
        page.locator("#camera button").first.tap()
        page.wait_for_timeout(4100)
        shot("mobile-front")
        page.locator("#quiet").tap()
        page.keyboard.press("Escape")
        move("flow")
        results["renderer"] = page.evaluate(
            """()=>{const c=document.querySelector('canvas').getContext('webgl2');return c.getParameter(c.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}"""
        )
        (out / "check.json").write_text(json.dumps(results, indent=2))
    assert not errs
    b.close()
