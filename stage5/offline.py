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
        offline=True, viewport={"width": 750, "height": 440}, reduced_motion="reduce", has_touch=True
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
            r.fulfill(path="yard.html", content_type="text/html")
            if r.request.resource_type == "document"
            else r.abort()
        ),
    )
    page.goto("http://localhost:5188/standalone?view=82-father&quality=low&autoperf=off&music=off")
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
        data["finish"] = page.evaluate(
            """()=>{const scene=__app.scene;return Object.keys("""
            + json.dumps(json.loads(Path("scene.json").read_text())["parts"])
            + """).filter(key=>scene.getObjectByName(key)?.isMesh).length}"""
        )
        assert data["finish"] == 25
        results[q] = data
        print(data, flush=True)
        assert data["bundle"] == q and data["layers"] == "29"

    def shot(v):
        page.wait_for_timeout(550)
        page.screenshot(path="shots/" + v + ".jpg", quality=94)
        print("captured", v, flush=True)

    ready("low")
    assert page.locator("#detail").input_value() == "82-father"
    assert (
        page.locator("#detail option").evaluate_all(
            "opts=>opts.filter(e=>/^[0-9]{2}-/.test(e.value)).length"
        )
        == 62
    )
    page.locator("#quiet").click()
    shot("live-father")
    page.keyboard.press("Escape")
    page.set_viewport_size({"width": 390, "height": 844})
    page.locator("#detail").select_option("85-rider")
    shot("live-phone")
    page.set_viewport_size({"width": 750, "height": 440})
    page.locator("#quality").select_option("high")
    ready("high")
    page.locator("#detail").select_option("86-pusher")
    shot("live-pusher")

    page.locator("#detail").select_option("90-girl")
    shot("live-girl")
    page.locator("#detail").select_option("88-mother")
    shot("live-mother")
    result = page.evaluate("""()=>{
        const scene=__app.scene, all=[],wildlife=[]
        scene.traverse(o=>{
          if(o.name.startsWith('kin_'))all.push(o.name)
          if(o.name.startsWith('fauna_'))wildlife.push(o.name)
        })
        return {groups:all.length,distinct:new Set(all).size, animals:wildlife.length, old:!!scene.getObjectByName('sculpt-father'),previous:!!scene.getObjectByName('room_iron')&&!!scene.getObjectByName('autumn_blade-loofah')}
    }""")
    assert result == dict(groups=25, distinct=25, animals=97, old=False, previous=True), result
    results["scene"] = result
    results["errors"] = errors
    Path("offline.json").write_text(json.dumps(results, indent=2))
    b.close()
    assert not errors
