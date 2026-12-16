"""Exercise real HTTP root and project paths, worker scopes, isolation and redirect handling."""
import pathlib, os, threading, http.server, functools, urllib.parse
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
PREFIX='/life-start-japan/'
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        original=self.path; parsed=urllib.parse.urlsplit(original)
        if parsed.path.startswith(PREFIX):
            suffix=parsed.path[len(PREFIX):]
            if getattr(self.server,'redirect_to',None) and suffix in ('','index.html'):
                self.send_response(302);self.send_header('Location',self.server.redirect_to+('?' + parsed.query if parsed.query else ''));self.end_headers();return
            self.path='/'+suffix+('?' + parsed.query if parsed.query else '')
        try: super().do_GET()
        finally:self.path=original

def serve():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(ROOT)))
    threading.Thread(target=s.serve_forever,daemon=True).start();return s

def exercise(ctx,url,path):
    page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url+'?lang=ja#home',wait_until='load');page.wait_for_function('document.querySelector("#hero-title").textContent.length>0');assert page.locator('html').get_attribute('lang')=='ja'
    page.wait_for_function('!!navigator.serviceWorker.controller',timeout=45000)
    assert page.evaluate('new URL(navigator.serviceWorker.controller.scriptURL).pathname')==path+'sw.js'
    assert page.evaluate('ls162Root().pathname')==path
    assert page.evaluate("new URL(ls162PackURL('assets/postal/100.json')).pathname")==path+'assets/postal/100.json'
    assert page.evaluate("async()=>{const m=await (await fetch('manifest.webmanifest')).json();return new URL(m.start_url,document.baseURI).pathname}")==path
    for lang in ['ja','zh-CN','zh-Hant','en','ko','vi','my']:
        page.goto(url+'languages/'+lang+'.html',wait_until='load')
        page.wait_for_selector('#mobile-dock a', state='attached')
        assert page.locator('#hero-title').is_visible() and page.locator('html').get_attribute('lang')==lang
        assert page.locator('#locale-select').input_value()==('zh' if lang=='zh-CN' else lang)
        assert page.evaluate('ls162Root().pathname')==path
        assert page.locator('.go').count()==0 and page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        assert page.locator('meta[name="description"]').get_attribute('content')==page.locator('meta[property="og:description"]').get_attribute('content')
    page.select_option('#locale-select','en')
    assert page.url==url+'languages/en.html'
    page.reload(wait_until='load')
    assert page.locator('html').get_attribute('lang')=='en'
    page.locator('header a.brand').click()
    assert page.url==url+'languages/en.html#home'
    page.goto(url+'?lang=ja#local-life',wait_until='load');page.wait_for_selector('.v110-area-controls');assert not errors,errors
    ctx.set_offline(True)
    try:
        page.goto(url+'?lang=ja#home',wait_until='load');page.reload(wait_until='load');assert page.locator('#hero-title').is_visible()
        page.goto(url+'languages/ja.html',wait_until='load')
        assert page.locator('#hero-title').is_visible() and page.locator('html').get_attribute('lang')=='ja'
        page.goto(url+'#support-1',wait_until='load');assert page.locator('#support-page').is_visible()
    finally:ctx.set_offline(False)
    assert not errors,errors;return page

old=serve(); new=serve(); legacy=f'http://127.0.0.1:{old.server_port}'+PREFIX; custom=f'http://127.0.0.1:{new.server_port}/'
try:
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE');b=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        ctx=b.new_context(locale='ja-JP',viewport={'width':390,'height':844});a=exercise(ctx,legacy,PREFIX);a.evaluate("localStorage.setItem('lsj-domain-test','legacy')")
        z=exercise(ctx,custom,'/');assert z.evaluate("localStorage.getItem('lsj-domain-test')") is None
        # A controlled legacy navigation must follow the hosting redirect rather than stale cached HTML.
        old.redirect_to=custom;a.goto(legacy+'?lang=en#home',wait_until='load');a.wait_for_url(custom+'?lang=en#home',timeout=20000);assert a.evaluate('location.origin')==urllib.parse.urlsplit(custom).scheme+'://'+urllib.parse.urlsplit(custom).netloc
        ctx.close();b.close()
finally:old.shutdown();new.shutdown()
print('v1.10.2 dual-path HTTP, PWA scope, offline navigation, storage isolation and simulated redirect passed',flush=True)
