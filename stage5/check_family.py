"""Capture the four portraits in the self-contained viewer at desktop and phone sizes."""
from pathlib import Path
import os
from PIL import Image,ImageStat
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
out=Path(os.environ.get('SHOTS',base/'shots'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page=b.new_page(offline=True,viewport={'width':760,'height':510},has_touch=True,reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
    page.set_default_timeout(360000)
    page.route('**/*',lambda r:r.fulfill(path=base/'yard.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:5188/standalone?view=85-rider&quality=low&music=off&autoperf=off')
    page.wait_for_function("document.querySelector('#model canvas')?.dataset.bundle==='low' && document.querySelector('#loading').hidden")
    for key in ['85-rider','86-pusher','88-mother','90-girl','phone']:
        if key=='phone':
            page.set_viewport_size({'width':390,'height':844})
            page.locator('#detail').select_option('85-rider')
        else:
            if key!='85-rider':page.locator('#detail').select_option(key)
            assert page.locator('#detail').input_value()==key
            page.locator('#quiet').click()
        page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))')
        path=out/('family-'+key+'.jpg')
        page.screenshot(path=path,quality=96)
        assert ImageStat.Stat(Image.open(path).convert('L')).stddev[0]>14
        print(key,flush=True)
        page.keyboard.press('Escape')
    assert not errors,errors
    b.close()
