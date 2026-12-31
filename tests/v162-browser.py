import http.server, threading, functools, pathlib, os
from playwright.sync_api import sync_playwright
from reading_text import base_text
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
    exe=os.environ.get('CHROMIUM_EXECUTABLE')
    browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
    for locale,expected in [('ja-JP','ja'),('zh-TW','zh-Hant'),('en-US','en'),('ko-KR','ko'),('vi-VN','vi'),('my-MM','my')]:
        ctx=browser.new_context(locale=locale,viewport={'width':390,'height':844}); page=ctx.new_page(); errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.goto(url,wait_until='load');page.wait_for_function(f'document.documentElement.lang === {expected!r} && document.querySelector("#hero-title").textContent.length > 0');assert not errs,errs
        if locale=='ja-JP':
            # A navigation during clients.claim() can replace the first document
            # before Chromium attaches its controller. Verify that first claim
            # independently, then check the following navigations and cold reload.
            page.wait_for_function('!!navigator.serviceWorker.controller',timeout=60000)
            page.locator('#locale-select').select_option('zh');page.reload(wait_until='load');assert page.locator('html').get_attribute('lang')=='zh-CN'
            page.goto(url+'?lang=ja#about',wait_until='load')
            page.wait_for_selector('#project-page h1')
            assert page.locator('html').get_attribute('lang')=='ja'
            copy=base_text(page.locator('#project-page'))
            assert '自動メンテナンス' in copy
            assert '認証は受けていません' not in copy
            page.goto(url+'#install-app',wait_until='load');page.wait_for_selector('#ls162-install-button',state='attached')
            try:
                page.wait_for_function('!!navigator.serviceWorker.controller',timeout=60000)
            except Exception:
                print('Worker diagnostics:',page.evaluate("""async()=>{const r=await navigator.serviceWorker.getRegistration();return {controller:navigator.serviceWorker.controller?.state,installing:r?.installing?.state,waiting:r?.waiting?.state,active:r?.active?.state,cacheNames:await caches.keys()}}"""),flush=True)
                raise
            page.goto(url+'#site-health',wait_until='load');page.wait_for_selector('.lsj162-panel');assert page.locator('#project-page').is_visible()
            ctx.set_offline(True);page.goto(url+'?lang=ja#home',wait_until='load');page.reload(wait_until='load');page.wait_for_function('document.querySelector("#hero-title").textContent.length > 0');assert page.locator('#hero-title').is_visible();page.goto(url+'#support-1',wait_until='load');assert page.locator('#support-page').is_visible();ctx.set_offline(False)
        assert not errs,errs;ctx.close()
    browser.close()
server.shutdown();print('Browser locale, preference, query override, project pages and offline navigation passed.')
