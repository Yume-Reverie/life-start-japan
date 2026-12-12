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
        for width in (320,390,1440):
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce')
            page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base+'?lang=zh-CN#home');sel=page.locator('#ds-theme-select');sel.wait_for()
            assert sel.input_value()=='washi'
            for theme in ('washi','editorial','liquid','frost','aurora','modern','seiran'):
                sel.select_option(theme)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(theme,width)
                if width<761:
                    a=page.locator('header .brand').bounding_box();s=page.locator('#v1401-global-search').bounding_box();r=page.locator('header .languages').bounding_box()
                    read=page.locator('header > .reading-controls');q=read.bounding_box()
                    assert a['x']+a['width']<=q['x']+2 and q['x']+q['width']<=s['x']+2,(theme,width,a,q,s)
                    assert r['y']>=max(a['y']+a['height'],q['y']+q['height'],s['y']+s['height'])-2,(theme,a,q,s,r)
                    assert read.locator('#reading-mode').count()==1 and page.locator('#reading-mode').count()==1
                    assert page.locator('header .languages #reading-mode').count()==0
                    assert page.locator('header .languages select').count()==3
                    assert page.locator('header .languages').evaluate('(n)=>n.scrollWidth<=n.clientWidth+2'),(theme,width)
                    assert all(n.bounding_box()['height']>=40 for n in page.locator('header .languages select, header > .reading-controls select').all())
                    assert page.locator('header .brand strong').evaluate('(n)=>n.getBoundingClientRect().right<=document.querySelector("header > .reading-controls").getBoundingClientRect().left+2'),(theme,width,'brand text overlap')
                if theme=='modern':
                    a=page.locator('#hero-title').bounding_box();d=page.locator('#hero-description').bounding_box()
                    assert abs(a['x']-d['x'])<3,(a,d)
                art=page.locator('#v2020-modern-art')
                assert art.is_visible()==(theme=='modern'),(theme,width,art.evaluate('(n)=>getComputedStyle(n).display'))
                assert not page.locator('#hero-search-slot').is_visible(),(theme,width)
                if theme=='modern':
                    img=art.locator('img')
                    page.wait_for_function("()=>{const i=document.querySelector('#v2020-modern-art img');return i.complete&&i.naturalWidth>0}")
                    assert img.get_attribute('src')=='assets/hero-modern.svg'
                    ab=art.bounding_box()
                    assert ab['width']>100 and ab['height']>=100,(width,ab)
                    text_box=page.locator('.hero>div:first-child').bounding_box()
                    if width>760:assert ab['x']>=text_box['x']+text_box['width']-2,(width,ab,text_box)
                    else:assert ab['y']>=text_box['y']+text_box['height']-2,(width,ab,text_box)
                    print(f'Modern artwork {width}px: {ab}',flush=True)
                    shots=root/'ui-review';shots.mkdir(exist_ok=True)
                    page.screenshot(path=str(shots/f'{width}-modern-v2020-art.png'),animations='disabled')
            if width<761:
                for lang in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
                    page.goto(base+'?lang='+lang+'#home')
                    page.locator('header > .reading-controls #reading-mode').wait_for()
                    assert page.locator('header .languages select').count()==3
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
                    assert page.locator('header .languages').evaluate('(n)=>n.scrollWidth<=n.clientWidth+2'),(lang,width)
                    page.locator('#reading-mode').select_option('hira')
                    assert page.locator('#reading-mode').input_value()=='hira'
                page.locator('#reading-mode').select_option('off')
            page.goto(base+'?lang=zh-CN#language-learning')
            grid=page.locator('.v1701-language-hub')
            assert grid.locator(':scope > a.v1700-card').count()==4
            assert grid.locator(':scope > a .d2-icon').count()==4
            assert grid.locator('a[href="#surname-rankings"]').count()==1
            assert page.locator('#v15-page > .v1900-related').count()==0
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.20.2 mobile header, default theme, hero alignment and language cards passed.')
