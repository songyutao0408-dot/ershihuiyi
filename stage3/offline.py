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
    page.goto("http://localhost:5188/standalone?view=52-bellows&quality=low&autoperf=off&music=off")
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
            + Path("parts.json").read_text()
            + """).filter(key=>scene.getObjectByName(key)?.isMesh).length}"""
        )
        assert data["finish"] == 24
        results[q] = data
        print(data, flush=True)
        assert data["bundle"] == q and data["layers"] == "29"

    def shot(v):
        page.wait_for_timeout(4300)
        page.screenshot(path="shots/" + v + ".jpg", quality=94)
        print("captured", v, flush=True)

    ready("low")
    assert page.locator("#detail").input_value() == "52-bellows"
    assert (
        page.locator("#detail option").evaluate_all(
            "opts=>opts.filter(e=>/^[0-9]{2}-/.test(e.value)).length"
        )
        == 33
    )
    page.locator("#quiet").click()
    shot("live-bellows")
    page.keyboard.press("Escape")
    page.set_viewport_size({"width": 390, "height": 844})
    page.locator("#detail").select_option("63-mat")
    shot("live-phone")
    page.set_viewport_size({"width": 750, "height": 440})
    page.locator("#quality").select_option("high")
    ready("high")
    page.locator("#detail").select_option("57-screen")
    shot("live-high")

    def click_target(name):
        p = page.evaluate(
            """name=>{
           const app=__app, obj=app.scene.getObjectByName(name)
           const pt=obj.getWorldPosition(app.camera.position.clone())
           if(name==='pull-string')pt.y-=.85
           pt.project(app.camera)
           const el=app.renderer.domElement, r=el.getBoundingClientRect()
           return [r.left+(pt.x+1)*r.width/2,r.top+(1-pt.y)*r.height/2]
        }""",
            name,
        )
        page.mouse.click(*p)

    click_target("tv-screen")
    page.wait_for_function("__app.scene.getObjectByName('tv-screen').material.emissive.r>0")
    results["tv"] = True
    click_target("tv-screen")
    page.wait_for_function("__app.scene.getObjectByName('tv-screen').material.emissive.r===0")
    page.locator("#detail").select_option("posters")
    page.wait_for_timeout(1200)
    click_target("pull-string")
    page.wait_for_function("__app.scene.getObjectByName('inner-light').intensity>0", timeout=40000)
    results["lamp"] = True
    page.locator("#detail").select_option("65-bed")
    assert page.evaluate("()=>__app.scene.getObjectByName('room_covers').material.map.image.width===384")
    shot("live-bed")
    results["errors"] = errors
    Path("offline.json").write_text(json.dumps(results, indent=2))
    b.close()
    assert not errors
