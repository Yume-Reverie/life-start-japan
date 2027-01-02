import http.server, threading, functools, pathlib, os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
def exercise(ctx,url):
    page=ctx.new_page(); errs=[]; page.on('pageerror',lambda e:errs.append(str(e)))
    def go(route,lang='zh-CN'):
        page.goto(url+'?lang='+lang+'#'+route,wait_until='load')
        expected='my-life' if route in ('my-life-tasks','my-life-expiry','my-life-hours','my-life-settings') else route
        page.wait_for_function('(route)=>document.body.dataset.page===route',arg=expected)
        if expected!=route:
            page.wait_for_function('(route)=>document.querySelector("#v15-page").dataset.personalWorkspace===route && location.hash==="#"+route',arg=route)
    go('life-events'); assert page.locator('.v17-event').count()==9
    page.locator('[data-event=moving]').click();page.locator('#v15-page input[type=date]').fill('2027-02-01');page.locator('#v15-page select').select_option('cross');assert '跨自治体' in page.locator('.v17-plan-list').inner_text();assert '同一自治体' not in page.locator('.v17-plan-list').inner_text()
    page.get_by_role('button',name='将选中事项加入我的生活').click();n=page.evaluate('v15State.tasks.length');assert n==5,n
    page.get_by_role('button',name='将选中事项加入我的生活').click();assert page.evaluate('v15State.tasks.length')==n
    go('my-life-tasks');assert '跨自治体' in page.locator('#v1700-tasks').inner_text();assert page.locator('#v1700-tasks').is_visible();assert page.locator('#v15-expiry').is_hidden() and page.locator('#v15-hours').is_hidden()
    go('local-life');page.locator('#v15-page > .v15-inline select').select_option('東京都');page.locator('#v15-page input[list]').fill('練馬区');page.get_by_role('button',name='保存地区').click();assert page.locator('#v15-page > section.v15-panel:not(.v18-panel) a[href="https://www.city.nerima.tokyo.jp/"]').count()==1
    go('smart-life');page.locator('#v15-page input[type=number]').nth(0).fill('180000');page.locator('#v15-page input[type=number]').nth(1).fill('30000');page.get_by_role('button',name='保存预算').click();page.locator('#v15-page form input[type=text]').fill('房租');page.locator('#v15-page form input[type=number]').nth(0).fill('65000');page.get_by_role('button',name='添加固定费用').click();assert '85,000' in page.locator('.v17-number').inner_text();page.locator('.task-choice').nth(2).click();page.locator('#v15-page input[type=checkbox]').first.check();page.reload(wait_until='load');assert '85,000' in page.locator('.v17-number').inner_text();assert page.locator('#v15-page input[type=checkbox]').first.is_checked()
    assert page.evaluate('v15Normalize(JSON.parse(JSON.stringify(v15State))).smart.costs[0].amount')==65000
    go('life-rights','ja');assert page.locator('.v17-document').count()==12;page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option('hira');page.keyboard.press('Escape');page.wait_for_function('document.querySelectorAll("#v15-page ruby").length>10');page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option('kata');page.keyboard.press('Escape');assert page.locator('#v15-page rt').first.inner_text();page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option('off');page.keyboard.press('Escape');assert page.locator('#v15-page ruby').count()==0
    go('site-health');assert page.locator('.v17-health .v17-metric').count()==4
    go('disclaimer');assert not page.locator('.usage-guide,.v17-usage').count()
    assert page.locator('#project-page h1').inner_text()=='免责声明'
    go('how-to-use');assert page.locator('.usage-topic').count()==53
    page.locator('.usage-controls input').fill('PWA')
    page.locator('.usage-topic:visible summary').first.click()
    assert 'PWA' in page.locator('.usage-topic[open]').inner_text()
    go('home');assert page.locator('.home-spread .v1701-info').count()==2;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
    assert not errs,errs;page.close()
if __name__=='__main__':
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE'); browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width,height in [(1440,900),(390,844)]:
            ctx=browser.new_context(viewport={'width':width,'height':height},locale='zh-CN');exercise(ctx,url);ctx.close()
        browser.close()
    server.shutdown();print('v1.7 life events, local area, budget, preparedness, readings, health and usage browser tests passed.')
