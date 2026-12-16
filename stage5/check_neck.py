"""Compare three neck views in the self-contained interactive file, without network access."""
import json
import os
from pathlib import Path

from PIL import Image, ImageStat
from playwright.sync_api import sync_playwright

base = Path(__file__).resolve().parent
old = "OLD" in os.environ
portrait = "PORTRAIT" in os.environ
folder = Path(os.environ.get("SHOTS", base / ("before" if old else "shots")))
folder.mkdir(exist_ok=True, parents=True)
views = json.loads((base / "nape.json").read_text())
if portrait:
    study = json.loads((base / "views.json").read_text())
    views = {key: study[key] for key in ("82-father", "83-temple")} | views
quality = os.getenv("QUALITY", "low")
yard = Path(os.getenv("YARD", base / "yard.html"))

with sync_playwright() as w:
    b = w.chromium.launch(
        executable_path="/usr/bin/chromium", args=["--no-sandbox", "--enable-unsafe-swiftshader"]
    )
    page = b.new_page(offline=True, viewport={"width": 640, "height": 480}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text[:200]) if m.type == "error" else None)
    page.set_default_timeout(300000)
    page.route(
        "**/*",
        lambda r: r.fulfill(path=yard, content_type="text/html")
        if r.request.resource_type == "document"
        else r.abort(),
    )
    initial = "82-father" if old else next(iter(views))
    page.goto(f"http://localhost:5188/standalone?view={initial}&quality={quality}&music=off&autoperf=off")
    page.wait_for_function(
        "q=>document.querySelector('#model canvas')?.dataset.bundle===q && document.querySelector('#loading').hidden",
        arg=quality,
    )
    page.locator("#quiet").click()
    print("ready", quality, flush=True)
    for key, view in views.items():
        if old:
            # The previous build predates these menu options. Move only the camera.
            page.evaluate("""v=>{
                const {camera,controls}=__app
                camera.position.fromArray(v.position)
                controls.target.fromArray(v.target)
                camera.fov=v.fov
                camera.updateProjectionMatrix()
                controls.update()
            }""", view)
        else:
            if key != initial:
                page.keyboard.press("Escape")
                page.locator("#detail").select_option(key)
                page.locator("#quiet").click()
            assert page.locator("#detail").input_value() == key
        assert page.locator("#quiet").get_attribute("aria-pressed") == "true"
        page.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))")
        assert page.evaluate("""v=>{
            const {camera,controls}=__app
            const matches=(p,a)=>p.toArray().every((c,i)=>Math.abs(c-a[i])<0.0001)
            return matches(camera.position,v.position) && matches(controls.target,v.target)
                && Math.abs(camera.fov-v.fov)<0.001
        }""", view)
        path = folder / (("portrait-" if portrait else "live-") + key + ".jpg")
        page.screenshot(path=path, quality=96)
        assert ImageStat.Stat(Image.open(path).convert("L")).stddev[0] > 14
        print("captured", key, flush=True)
    assert not errors, errors
    b.close()
