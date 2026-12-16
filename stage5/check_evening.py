"""Regression test for the one late camera change in the final offline bundle."""

from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageStat

base = Path(__file__).resolve().parent
with sync_playwright() as w:
    b = w.chromium.launch(
        executable_path="/usr/bin/chromium", args=["--no-sandbox", "--enable-unsafe-swiftshader"]
    )
    page = b.new_page(offline=True, viewport={"width": 720, "height": 420}, reduced_motion="reduce")
    page.set_default_timeout(300000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route(
        "**/*",
        lambda r: (
            r.fulfill(path=base / "yard.html", content_type="text/html")
            if r.request.resource_type == "document"
            else r.abort()
        ),
    )
    page.goto("http://localhost:5188/standalone?view=92-evening&quality=low&music=off")
    page.wait_for_function(
        "document.querySelector('#model canvas')?.dataset.bundle==='low' && document.querySelector('#loading').hidden"
    )
    assert page.locator("#detail").input_value() == "92-evening"
    page.locator("#quiet").click()
    page.evaluate(
        "()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))"
    )
    path = base / "shots/live-evening.jpg"
    page.screenshot(path=path, quality=94)
    image = Image.open(path).convert("L")
    assert ImageStat.Stat(image.crop((80, 80, 640, 350))).stddev[0] > 18
    assert not errors, errors
    b.close()
    print("Evening OK")
