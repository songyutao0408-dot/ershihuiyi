"""Verify only the self-contained downloadable HTML. All remote requests are disabled."""

import json, os
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).parent)
with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/bin/chromium", args=["--no-sandbox", "--enable-unsafe-swiftshader"]
    )
    page = b.new_page(
        offline=True, viewport={"width": 960, "height": 540}, reduced_motion="reduce", has_touch=True
    )
    page.set_default_timeout(360000)
    errors = []

    def log(message):
        print(str(message)[:490], flush=True)
        errors.append(str(message)[:490])

    page.on("pageerror", log)
    page.on("console", lambda m: log(m.text) if m.type == "error" else None)
    page.route(
        "**/*",
        lambda r: (
            r.fulfill(path="homestead.html", content_type="text/html")
            if r.request.resource_type == "document"
            else r.abort()
        ),
    )
    page.goto("http://localhost:5188/standalone?view=homecoming&quality=low&autoperf=off&music=off")
    results = {}

    def ready(q):
        page.wait_for_function(
            "document.querySelector('#model canvas')?.dataset.bundle==='failed'||document.querySelector('#model canvas')?.dataset.bundle==='"
            + q
            + "'"
        )
        page.wait_for_function("document.querySelector('#loading').hidden")
        page.evaluate(
            "() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => ok())))"
        )
        data = page.evaluate(
            """()=>{let a=__app;return {...a.renderer.domElement.dataset,geometries:a.renderer.info.memory.geometries,textures:a.renderer.info.memory.textures}}"""
        )
        results[q] = data
        print(data, flush=True)
        assert data["bundle"] == q and data["layers"] == "29"

    def shot(v):
        page.wait_for_timeout(4300)
        page.screenshot(path="shots/" + v + ".jpg", quality=94)
        print("captured", v, flush=True)

    ready("low")
    page.locator("#quiet").click()
    shot("live-home")
    page.keyboard.press("Escape")
    page.evaluate("()=>__app.preset('boys')")
    shot("live-boys")
    page.set_viewport_size({"width": 390, "height": 844})
    page.evaluate("()=>__app.preset('threshold')")
    shot("live-phone")
    page.set_viewport_size({"width": 960, "height": 540})
    page.locator("#quality").select_option("high")
    ready("high")
    page.evaluate("()=>__app.preset('kitchenWall')")
    shot("live-high")
    page.evaluate(
        """()=>{__app.preset('top');__app.lighting.setTime('night');__app.preset('walk');__app.preset('father')}"""
    )
    shot("live-father")
    results["errors"] = errors
    Path("stats/offline.json").write_text(json.dumps(results, indent=2))
    b.close()
    assert not errors
