from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b = w.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox", "--disable-gpu"])
    t = b.new_page(offline=True, viewport={"width": 390, "height": 844}, has_touch=True)
    t.set_default_timeout(7000)
    t.route(
        "**/*",
        lambda r: (
            r.fulfill(path="stage4/" + r.request.url.split("5188/")[-1])
            if r.request.url.startswith("http://localhost:5188/")
            else r.abort()
        ),
    )
    t.goto("http://localhost:5188/album.html")
    for i in range(14):
        t.evaluate("()=>Promise.all([...document.querySelectorAll('figure img')].map(im=>im.decode()))")
        assert t.evaluate(
            "()=>[...document.querySelectorAll('figure img')].every(im=>im.naturalWidth==768&&im.naturalHeight==432)"
        )
        assert t.evaluate("()=>document.scrollingElement.scrollWidth===390")
        assert t.evaluate(
            """()=>document.getElementById('enter').href.endsWith('?view='+location.hash.slice(1))"""
        )
        if not i:
            t.screenshot(path="/tmp/animals-inhand.png")
            t.locator("#slider").press("End")
            assert t.locator("#now").is_hidden()
            t.locator("#slider").press("Home")
            assert t.locator("#old").is_hidden()
        t.locator("#next").tap()
    t.set_viewport_size({"width": 1280, "height": 900})
    assert t.locator("#num").inner_text().startswith("01")
    t.locator("#prev").click()
    assert t.locator("#num").inner_text().startswith("14")
    assert t.evaluate("()=>document.scrollingElement.scrollWidth===1280")
    for i in [0, 3, 6, 10]:
        t.locator(f'[data-jump="{i}"]').click()
        assert int(t.locator("#num").inner_text()[:2]) == i + 1
    t.locator("#switch").click()
    assert t.locator("#old").is_visible()
    t.locator("#switch").click()
    assert not t.locator("#old").is_visible()
    b.close()
    print("Album OK")
