import pathlib, os, http.server, threading, functools
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass

def exercise(page,url):
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    def go(route,lang='zh-CN'):
        page.goto(url+'?lang='+lang+'#'+route,wait_until='load')
        page.wait_for_function('(r)=>document.body.dataset.page===r',arg='knowledge' if route.startswith('knowledge-') else route)
    go('home');assert page.locator('.v172-examples button').count()==0
    assert page.locator('#reading-mode').input_value()=='off'
    page.locator('#v1401-global-search').click();page.locator('#v1401-dialog-query').fill('房东不退押金怎么办');page.locator('#v1401-dialog-query').press('Enter');page.wait_for_selector('.v172-problem-card')
    assert '房东不退押金' in page.locator('.v172-problem-card').first.inner_text();page.locator('.v172-problem-card button').first.click();page.wait_for_function('document.body.dataset.page==="life-rights"');page.locator('#v17-right-housing-rights').wait_for(state='visible');assert page.locator('#v17-right-housing-rights').is_visible()
    go('life-events','ko');assert '이사' in page.locator('[data-event=moving]').inner_text();assert not page.locator('.v172-fallback-note').count();page.locator('[data-event=moving]').click();assert '초기 비용' in page.locator('.v17-plan-list').inner_text();go('knowledge-renew','ko');assert '학교의 서류 발급 기간' in page.locator('#v15-page').inner_text()
    assert page.locator('#v15-page ol[lang=en]').count()==0
    assert page.locator('#v15-page p[lang=ja]').count()>0
    go('life-events');page.locator('[data-event=moving]').click();page.locator('.v17-plan-list input').first.uncheck();page.locator('#v15-page input[type=date]').fill('2027-02-01');assert not page.locator('.v17-plan-list input').first.is_checked()
    go('smart-life')
    fields=page.locator('.v2310-budget-fields input')
    balance=page.locator('.v2310-budget-stat[data-kind=balance] strong')
    fields.first.fill('180000')
    page.get_by_role('button',name='保存预算').click()
    assert page.locator('.v2310-budget-stat[data-kind=variable] strong').inner_text()=='未填写'
    assert balance.inner_text()=='待计算'
    fields.nth(1).fill('190000')
    assert balance.inner_text()=='¥-10,000'
    assert page.evaluate('v15State.smart.variable') is None
    fields.nth(1).fill('0')
    page.get_by_role('button',name='保存预算').click()
    assert balance.inner_text()=='¥180,000'
    go('site-health');assert not page.locator('.v17-health a[href*="/actions"]').count();assert page.locator('.v17-health .tool-note').is_hidden();page.wait_for_selector('.v172-quality')
    go('home');page.locator('.v172-access summary').click();page.locator('.v172-access input').first.check();assert page.evaluate('document.documentElement.classList.contains("v172-large")');page.reload(wait_until='load');assert page.evaluate('document.documentElement.classList.contains("v172-large")');page.locator('.v172-access summary').click();page.locator('.v172-access input').first.uncheck()
    for theme in ['editorial','washi','frost','aurora','seiran']:
        page.locator('#ds-theme-select').select_option(theme);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
    assert not errors,errors
if __name__=='__main__':
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE');browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for w,h in [(1440,900),(390,844)]:
            ctx=browser.new_context(viewport={'width':w,'height':h},locale='zh-CN');exercise(ctx.new_page(),url);ctx.close()
        browser.close()
    server.shutdown();print('v1.7.2 problem search, localization, budget, task selection, health and accessibility passed.')
