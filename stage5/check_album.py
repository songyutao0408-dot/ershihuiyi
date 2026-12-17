from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b = w.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox", "--disable-gpu"])
    t = b.new_page(offline=True, viewport={"width": 390, "height": 844}, has_touch=True)
    t.set_default_timeout(7000)
    t.route(
        "**/*",
        lambda r: (
            r.fulfill(path="stage5/" + r.request.url.split("5188/")[-1].split("?")[0])
            if r.request.url.startswith("http://localhost:5188/")
            else r.abort()
        ),
    )
    t.goto("http://localhost:5188/album.html")
    for i in range(15):
        t.evaluate("()=>Promise.all([...document.querySelectorAll('figure img')].map(im=>im.decode()))")
        assert t.evaluate(
            "([w,h])=>[...document.querySelectorAll('figure img')].every(im=>im.naturalWidth===w&&im.naturalHeight===h)",
            [768, 432] if i < 12 else [640, 480],
        )
        # A camera inside the tricycle can still generate a valid, all-black PNG.
        assert t.evaluate("""()=>[...document.querySelectorAll('figure img')].every(im=>{
            const c=document.createElement('canvas').getContext('2d')
            c.drawImage(im,0,0,64,36)
            const data=c.getImageData(0,0,64,36).data
            const values=data.filter((v,i)=>i%4===1)
            return Math.max(...values)-Math.min(...values)>40
        })"""), i
        assert t.evaluate("()=>document.scrollingElement.scrollWidth===390")
        assert t.evaluate(
            """()=>document.getElementById('enter').href.endsWith('?view='+location.hash.slice(1))"""
        )
        if not i:
            t.screenshot(path="/tmp/family-inhand.png")
            t.locator("#slider").press("End")
            assert t.locator("#now").is_hidden()
            t.locator("#slider").press("Home")
            assert t.locator("#old").is_hidden()
        t.locator("#next").tap()
    t.set_viewport_size({"width": 1280, "height": 900})
    assert t.locator("#num").inner_text().startswith("01")
    t.locator("#prev").click()
    assert t.locator("#num").inner_text().startswith("15")
    assert t.evaluate("()=>document.scrollingElement.scrollWidth===1280")
    for i in [12, 0, 3, 6, 8]:
        t.locator(f'[data-jump="{i}"]').click()
        assert int(t.locator("#num").inner_text()[:2]) == i + 1
    t.locator("#switch").click()
    assert t.locator("#old").is_visible()
    t.locator("#switch").click()
    assert not t.locator("#old").is_visible()
    t.set_viewport_size({"width": 390, "height": 844})
    t.goto("http://localhost:5188/album.html#94-nape")
    t.reload()
    t.evaluate("()=>Promise.all([...document.querySelectorAll('figure img')].map(im=>im.decode()))")
    assert t.locator("#num").inner_text().startswith("13")
    assert t.locator("#old").is_hidden()
    assert t.locator("#now").inner_text() == "修复后"
    assert t.locator("#enter").get_attribute("href").endswith("?view=94-nape")
    t.locator("#switch").tap()
    assert t.locator("#slider").input_value() == "66"
    assert t.locator("#old").is_visible()
    assert t.evaluate("()=>document.scrollingElement.scrollWidth===390")
    t.screenshot(path="/tmp/family-neck-comparison.png")
    for width, height in [(390, 844), (1280, 900)]:
        t.set_viewport_size({"width": width, "height": height})
        t.goto("http://localhost:5188/album.html?father=1")
        assert t.locator("h1").inner_text() == "树下的父亲"
        assert t.locator("#old").is_hidden()
        assert t.locator("#now").inner_text() == "本轮"
        t.locator("#switch").click()
        assert t.locator("#slider").input_value() == "50"
        for j,key in enumerate(["82-father","83-temple","94-nape","95-back","96-side"]):
            t.locator(f'[data-jump="{j}"]').click()
            t.evaluate("()=>Promise.all([...document.querySelectorAll('figure img')].map(im=>im.decode()))")
            assert t.locator("#enter").get_attribute("href").endswith("?view="+key)
            for img,folder in [("before","before"),("after","shots")]:
                assert t.locator("#"+img).get_attribute("src") == f"{folder}/portrait-{key}.jpg"
                assert t.locator("#"+img).evaluate("im=>im.naturalWidth===640 && im.naturalHeight===480")
            assert t.evaluate("()=>document.scrollingElement.scrollWidth") == width
            if j == 1:
                t.screenshot(path=f"/tmp/dad-album-{width}.png")
        t.reload()
        assert t.locator("#num").inner_text().startswith("05")
        t.goto("http://localhost:5188/album.html?family=1")
        assert t.locator("h1").inner_text() == "母亲和孩子们"
        assert t.locator("#old").is_hidden()
        for j, key in enumerate(["85-rider", "86-pusher", "88-mother", "90-girl"]):
            t.locator(f'[data-jump="{j}"]').click()
            t.evaluate("()=>Promise.all([...document.querySelectorAll('figure img')].map(im=>im.decode()))")
            assert t.locator("#enter").get_attribute("href").endswith("?view="+key)
            for img, folder in [("before","before"), ("after","shots")]:
                assert t.locator("#"+img).get_attribute("src") == f"{folder}/family-{key}.jpg"
                assert t.locator("#"+img).evaluate("im=>im.naturalWidth===760 && im.naturalHeight===510")
            assert t.evaluate("()=>document.scrollingElement.scrollWidth") == width
        t.locator("#switch").click()
        assert t.locator("#slider").input_value() == "50"
        t.screenshot(path=f"/tmp/four-album-{width}.png")
    b.close()
    print("Album OK")
