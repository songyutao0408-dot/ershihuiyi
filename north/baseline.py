from playwright.sync_api import sync_playwright
from pathlib import Path

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/bin/chromium", args=["--no-sandbox", "--enable-unsafe-swiftshader"]
    )
    page = b.new_page(viewport={"width": 1920, "height": 1080}, reduced_motion="reduce")
    page.set_default_timeout(480000)
    page.on("pageerror", lambda e: print(e))
    page.route(
        "**/old.html*",
        lambda r: r.fulfill(
            content_type="text/html", body=Path("../docs/portraits-revised/laojia-yuanzi.html").read_bytes()
        ),
    )
    page.goto("http://localhost:5188/old.html?view=threshold&quality=high&autoperf=off&music=off")
    page.wait_for_selector("#loading", state="hidden")
    page.locator("#quiet").click()
    page.wait_for_timeout(5100)
    print(
        page.evaluate(
            "()=>[__app.camera.position.toArray(),__app.camera.fov,__app.controls.target.toArray(),__app.quality.profile]"
        )
    )
    page.locator("#model canvas").first.screenshot(path="comparison/A.jpg", quality=96)
    b.close()
