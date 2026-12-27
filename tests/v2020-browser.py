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
                    row=page.locator('header .languages');r=row.bounding_box()
                    read=row.locator('.reading-controls');label=read.locator('label').bounding_box()
                    q=read.locator('#reading-mode').bounding_box();t=row.locator('#ds-theme-select').bounding_box();c=row.locator('#ds-palette-select').bounding_box()
                    center=lambda n:n['y']+n['height']/2
                    assert brand['x']+brand['width']<=lang['x']+2 and lang['x']+lang['width']<=search['x']+2,(theme,width,brand,lang,search)
                    assert abs(center(brand)-center(search))<=2 and abs(center(lang)-center(search))<=2,(theme,width,brand,lang,search)
                    assert r['y']>=max(brand['y']+brand['height'],lang['y']+lang['height'],search['y']+search['height'])-2,(theme,width,r)
                    assert abs(center(label)-center(q))<=2 and label['x']+label['width']<=q['x']+2,(theme,width,label,q)
                    assert q['x']+q['width']<=t['x']+2 and t['x']+t['width']<=c['x']+2,(theme,width,q,t,c)
                    assert max(center(q),center(t),center(c))-min(center(q),center(t),center(c))<=2,(theme,width,q,t,c)
                    assert abs(c['x']+c['width']-search['x']-search['width'])<=2,(theme,width,c,search)
                    assert q['width']<=81 and read.evaluate('(n)=>getComputedStyle(n).flexDirection')=='row'
                    assert row.locator('select').count()==3 and page.locator('#reading-mode').count()==1 and page.locator('#locale-select').count()==1
                    assert row.evaluate('(n)=>n.scrollWidth<=n.clientWidth+2'),(theme,width)
                    assert all(n['height']>=40 for n in [lang,q,t,c])
                    assert page.locator('header .brand strong').evaluate('(n)=>n.getBoundingClientRect().right<=document.querySelector("header > #locale-select").getBoundingClientRect().left+2'),(theme,width,'brand text overlap')
                    if theme=='washi':
                        shots=root/'ui-review';shots.mkdir(exist_ok=True)
                        page.locator('header').screenshot(path=str(shots/f'{width}-washi-header.png'),animations='disabled')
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
                    assert page.locator('header .languages > .reading-controls #reading-mode').is_visible()==(lang=='ja')
                    assert page.locator('header .languages select').count()==3
                    assert page.locator('header > #locale-select + #v1401-global-search').count()==1
                    assert page.locator('header .languages').evaluate('(n)=>{const a=[...n.querySelectorAll("select")].filter(s=>s.offsetWidth).map(s=>s.getBoundingClientRect());return a.every(r=>r.width>0)&&Math.max(...a.map(r=>r.top))-Math.min(...a.map(r=>r.top))<=2}')
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
                    assert page.locator('header .languages').evaluate('(n)=>n.scrollWidth<=n.clientWidth+2'),(lang,width)
                    if lang!='ja':continue
                    page.locator('#reading-mode').select_option('hira')
                    assert page.locator('#reading-mode').input_value()=='hira'
                page.select_option('#locale-select','ja')
                assert page.input_value('#reading-mode')=='hira'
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
