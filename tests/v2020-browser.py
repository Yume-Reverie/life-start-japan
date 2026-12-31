"""Regression for v1.20.2 responsive chrome, unique hero artwork and language hub."""
import functools,http.server,threading,pathlib,os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE')
        b=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width in (320,390,430,1440):
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce')
            page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base+'?lang=ja#home');sel=page.locator('#ds-theme-select');sel.wait_for()
            assert sel.input_value()=='washi'
            for theme in ('washi','editorial','liquid','frost','aurora','modern','seiran'):
                sel.select_option(theme)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(theme,width)
                if width<761:
                    brand=page.locator('header .brand').bounding_box();search=page.locator('#v1401-global-search').bounding_box();lang=page.locator('header > #locale-select').bounding_box()
                    controls=[page.locator(k).bounding_box() for k in ('header .brand','#locale-select','#folio-editions','#v1401-global-search','#folio-trigger')]
                    controls.sort(key=lambda n:n['x'])
                    assert all(a['x']+a['width']<=b['x']+2 for a,b in zip(controls,controls[1:])),controls
                    centers=[n['y']+n['height']/2 for n in controls]
                    assert max(centers)-min(centers)<=3 and min(n['height'] for n in controls[1:])>=40,controls
                    page.click('#folio-trigger')
                    for k in ('#reading-mode','#ds-palette-select'):
                        rect=page.locator(k).bounding_box()
                        assert rect['height']>=40 and 0<=rect['x']<=width-rect['width']+1,rect
                    page.keyboard.press('Escape')
                    if theme=='washi':
                        shots=root/'ui-review';shots.mkdir(exist_ok=True)
                        page.locator('header').screenshot(path=str(shots/f'{width}-washi-header.png'),animations='disabled')
                if theme=='modern':
                    a=page.locator('#hero-title').bounding_box();d=page.locator('#hero-description').bounding_box()
                    assert abs(a['x']-d['x'])<3,(a,d)
                assert not page.locator('#hero-search-slot').is_visible(),(theme,width)
                if theme=='modern':
                    ab=page.locator('.hero').evaluate("""n=>{const s=getComputedStyle(n,':before');return {url:s.backgroundImage,width:parseFloat(s.width),height:parseFloat(s.height)}}""")
                    assert 'tram.svg' in ab['url'] and ab['width']>100 and ab['height']>=100,(width,ab)
                    assert page.evaluate("async()=>{const i=new Image();i.src='assets/folio/tram.svg';await i.decode();return i.naturalWidth>0}")
                    print(f'Modern artwork {width}px: {ab}',flush=True)
                    shots=root/'ui-review';shots.mkdir(exist_ok=True)
                    page.screenshot(path=str(shots/f'{width}-modern-v2020-art.png'),animations='disabled')
            if width<761:
                for lang in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
                    page.goto(base+'?lang='+lang+'#home')
                    page.click('#folio-trigger')
                    assert page.locator('#folio-options #reading-mode').is_visible()==(lang=='ja')
                    assert page.locator('#folio-options #ds-palette-select').is_visible()
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
                    if lang=='ja':page.locator('#reading-mode').select_option('hira')
                    page.keyboard.press('Escape')
                page.select_option('#locale-select','ja')
                assert page.input_value('#reading-mode')=='hira'
                page.click('#folio-trigger')
                page.locator('#reading-mode').select_option('off')
            page.goto(base+'?lang=zh-CN#language-learning')
            grid=page.locator('.v1701-language-hub')
            cards=grid.locator(':scope > a.v1700-card')
            assert cards.count()==8
            assert grid.locator(':scope > a .d2-icon').count()==cards.count()
            routes=cards.evaluate_all('(ns)=>ns.map(n=>n.getAttribute("href"))')
            assert len(set(routes))==len(routes),routes
            for route in ('words','phrases','word-contrast','surname-rankings','classical-poetry','textbook-library','periodic-table','tools-han'):
                assert grid.locator(f'a[href="#{route}"]').count()==1,route
            assert page.locator('#v15-page > .v1900-related').count()==0
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.20.2 mobile header, default theme, hero alignment and language cards passed.')
