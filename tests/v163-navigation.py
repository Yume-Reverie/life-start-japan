import http.server, threading, functools, pathlib, os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
def exercise(page):
    page.goto(url+'?lang=zh-CN#home',wait_until='load')
    page.wait_for_selector('.v141-category-title')
    assert page.locator('.ls163-splash').count()==0
    def visible_target(selector):
        page.wait_for_function('s=>{const n=document.querySelector(s);if(!n||!n.getClientRects().length)return false;const r=n.getBoundingClientRect();return r.top>=-2&&r.top<innerHeight*.60}',arg=selector)
    page.locator('.v141-category-title[href="#apps-bank"]').click()
    page.wait_for_function('location.hash === "#apps-bank"')
    visible_target('#ls163-resource-results')
    assert '银行' in page.locator('#ls163-resource-results').inner_text()
    assert page.locator('.ls13-res-grid .ls13-card').count()>0
    page.locator('#ls163-resource-results button').click();visible_target('.ls13-category-grid')
    page.locator('.ls13-category').filter(has_text='住房').first.click();visible_target('#ls163-resource-results')
    page.goto(url+'?lang=zh-CN#tools-work',wait_until='load');page.wait_for_selector('#tools-content .ls163-tool-head');visible_target('#tools-content')
    assert page.locator('#tools-content .ls163-tool-head').count()==1
    directory=page.locator('#life-tools .v111-tool-fold')
    if not directory.evaluate('n=>n.open'):directory.locator('summary').click()
    directory.locator('.v161-tool-entry').first.scroll_into_view_if_needed()
    assert directory.locator('.v161-tool-entry').first.is_visible()
    visible_target('#life-tools .v161-tool-nav')
    page.goto(url+'?lang=zh-CN#extra-tools-postal',wait_until='load');visible_target('#ls13-tool-postal')
    page.goto(url+'?lang=zh-CN#money-tools',wait_until='load');visible_target('#ls163-v15-content')
    page.goto(url+'?lang=zh-CN#releases',wait_until='load');page.wait_for_selector('#project-page .release-entry');assert page.locator('.release-entry:visible').count()==3
    page.locator('.archive-controls input').fill('1.6.3')
    assert '1.6.3' in page.locator('#project-page').inner_text()
    page.locator('.archive-controls input').fill('')
    page.locator('.archive-controls button').click()
    assert page.locator('.release-entry:visible').count()==page.evaluate('RELEASES.length')
    assert page.locator('#ls162-share .ls163-footer-action').count()==2
with sync_playwright() as p:
    exe=os.environ.get('CHROMIUM_EXECUTABLE')
    browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
    for width,height in [(1440,900),(390,844)]:
        context=browser.new_context(viewport={'width':width,'height':height},locale='zh-CN');page=context.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        exercise(page);assert not errs,errs;context.close()
    browser.close()
server.shutdown();print('v1.6.3 desktop/mobile target navigation, return links, release and footer passed.')
