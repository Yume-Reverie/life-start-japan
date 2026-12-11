import http.server, threading, functools, pathlib, os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def exercise(page,url):
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url+'?lang=ja#home',wait_until='load')
    page.wait_for_selector('.v1700-journey')
    assert page.locator('#reading-mode').input_value()=='off'
    for theme in ['editorial','washi','liquid','frost','aurora']:
        page.locator('#ds-theme-select').select_option(theme)
        assert page.evaluate('document.documentElement.dataset.theme')==theme
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
    page.locator('#ds-theme-select').select_option('editorial')
    page.locator('.v141-category-title[href="#apps-ai"]').click();page.wait_for_selector('#ls163-resource-results')
    assert page.locator('.ls13-res-grid .ls13-card').count()==15
    assert page.locator('.ls13-res-grid .v171-resource-note').count()==15
    assert page.locator('.ls13-res-grid .ls13-card p[lang=ja]').count()>=15
    page.locator('#reading-mode').select_option('hira');page.wait_for_function('document.querySelectorAll(".ls13-res-grid ruby").length>10')
    page.locator('.ls13-search').fill('Gemini');assert page.locator('.ls13-res-grid .ls13-card').count()==1
    page.locator('#reading-mode').select_option('off');assert page.locator('.ls13-res-grid ruby').count()==0
    page.goto(url+'?lang=zh-CN#apps-academic',wait_until='load');page.wait_for_selector('#ls163-resource-results');assert page.locator('.ls13-res-grid .ls13-card').count()==28
    page.goto(url+'?lang=zh-CN#apps-online-tools',wait_until='load');page.wait_for_selector('#ls163-resource-results');assert page.locator('.ls13-res-grid .ls13-card').count()==18
    page.goto(url+'?lang=ja#life-events',wait_until='load');page.wait_for_selector('.v17-event');assert page.locator('.v17-event').count()==9
    for theme in ['editorial','washi','liquid','frost','aurora']:
        page.locator('#ds-theme-select').select_option(theme)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        color=page.locator('.v17-event').first.evaluate('(e)=>getComputedStyle(e).backgroundColor');assert color!='rgba(0, 0, 0, 0)'
    assert not errors,errors
if __name__=='__main__':
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE');browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width,height in [(1440,900),(390,844)]:
            ctx=browser.new_context(viewport={'width':width,'height':height},locale='ja-JP');exercise(ctx.new_page(),url);ctx.close()
        browser.close()
    server.shutdown();print('v1.7.1 resource routes, descriptions, readings and five themes passed.')
