import pathlib,os,http.server,threading,functools
from reading_text import base_text
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass

def exercise(page,url):
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    def go(route):
        page.goto(url+'?lang=zh-CN#'+route,wait_until='load');page.wait_for_function('(r)=>document.body.dataset.page===r',arg='knowledge' if route.startswith('knowledge-') else route)
    go('home');assert page.locator('#site-search-form:visible').count()==0;assert page.locator('#site-search-form').count()==1;assert page.locator('.v172-search-form').count()==0;assert page.locator('#v1401-global-search').is_visible()
    assert page.locator('.v18-more-problems,.v172-examples').count()==0
    assert page.locator('.v1700-core').is_visible() and page.locator('#ds-quick-slot h2:visible').count()==2
    for theme in ['editorial','washi','frost','aurora','seiran']:
        page.locator('#ds-theme-select').select_option(theme);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');assert page.locator('#site-search-form:visible').count()==0
    page.locator('#ds-theme-select').select_option('editorial');page.locator('#v1401-global-search').click();page.locator('#v1401-dialog-query').fill('房东不退押金怎么办');page.locator('#v1401-dialog-query').press('Enter');page.wait_for_selector('.v172-problem-card');assert '房东不退押金' in page.locator('.v172-problem-card').first.inner_text()
    go('home');page.locator('#v1401-global-search').click();page.locator('#v1401-dialog-query').fill('全半角转换');page.locator('#v1401-dialog-query').press('Enter');page.wait_for_selector('.result-card');assert '全半角转换' in page.locator('#search-page').inner_text()
    go('width-tools');page.locator('.v18-panel textarea').first.fill('ＡＢＣ１２３　ガ');assert page.locator('.v18-panel textarea').last.input_value()=='ABC123 ｶﾞ';page.locator('.v18-panel select').select_option('full');page.locator('.v18-panel textarea').first.fill('ABC ｶﾞ');assert page.locator('.v18-panel textarea').last.input_value()=='ＡＢＣ　ガ'
    go('tax-tools');p=page.locator('.v18-panel');p.nth(0).locator('input').fill('6500000');assert '890,822' in p.nth(0).inner_text();page.locator('.task-choice').nth(1).click();p.nth(1).locator('select').select_option('2027');assert '219,480' in p.nth(1).inner_text();page.locator('.task-choice').nth(2).click();p.nth(2).locator('input').nth(0).fill('200000');p.nth(2).locator('input').nth(1).fill('5');p.nth(2).locator('input').nth(2).fill('9.15');p.nth(2).locator('input').nth(3).fill('0');assert '28,300' in p.nth(2).inner_text()
    page.locator('.task-choice').nth(3).click()
    for field,value in zip(p.nth(3).locator('input').all(),['92000','99000','3']):
        field.fill(value)
    assert '请检查输入' in p.nth(3).inner_text()
    p.nth(3).locator('input').nth(1).fill('20000')
    assert '24,000' in p.nth(3).inner_text()
    page.locator('.task-choice').first.click()
    assert p.nth(0).locator('input').input_value()=='6500000'
    assert page.locator('.task-sheet:visible').count()==1
    go('local-life')
    assert page.locator('.v110-service-card').count()==8
    page.locator('#v15-page > .v15-inline select').select_option('東京都');page.locator('#v15-page input[list]').fill('板橋区');page.get_by_role('button',name='保存地区').click();assert page.locator('#v15-page > section.v15-panel:not(.v18-panel) a[href="https://www.city.itabashi.tokyo.jp/"]').count()==1
    wage=page.locator('#v19-wage');wage.locator('..').locator('summary').click();wage.locator('select').select_option('東京都');wage.locator('input[type=date]').fill('2026-10-01');assert '1,280' in wage.inner_text();wage.locator('input[type=number]').fill('1200');assert '低于地区标准' in wage.inner_text();
    page.locator('.v27-office').wait_for()
    assert page.locator('.v27-card').count()==5
    assert page.locator('.v110-service-card[data-service=family],.v110-service-card[data-service=book]').count()==2
    assert page.locator('#v110-history').count()==1
    go('life-rights');assert page.locator('.v110-document-map').count()==12;assert page.locator('#v18-docs details').count()==12;page.locator('#v18-docs input').fill('住民票');assert page.locator('#v18-docs details').count()==1
    go('knowledge-tax');assert '课税所得' in page.locator('.v18-panel').inner_text()
    go('smart-life');page.locator('.task-choice').nth(1).click();assert page.locator('.v18-schedule').is_visible()
    for code,needle in [('zh-CN','搬家'),('zh-Hant','搬家'),('ja','引っ越し'),('en','For a move'),('ko','이사할 때'),('vi','chuyển nhà'),('my','အိမ်ပြောင်း')]:
        page.goto(url+'?lang='+code+'#about',wait_until='load')
        philosophy=page.locator('#project-page .project-section').nth(1)
        assert needle in base_text(philosophy),code
        philosophy.locator('.theme-directory summary').click()
        assert philosophy.locator('.theme-choice:visible').count()==6,code
        assert philosophy.locator('.theme-choice[aria-pressed=true]').count()==1,code
    for code in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
        page.goto(url+'?lang='+code+'#schools',wait_until='load');project_page=page.locator('#project-page');assert project_page.locator('.project-section').count()==4,code;assert 'PWA' in project_page.inner_text(),code;assert project_page.locator('a[href="#life-events"]').count()==1;assert project_page.locator('a[href="#feedback"]').count()==1;assert project_page.locator('.project-section').nth(1).inner_text();assert '与学校指导配合' not in project_page.inner_text()
    assert not errors,errors
    import runpy
    runpy.run_path(str(pathlib.Path(__file__).resolve().with_name('v111-audit.py')))['exercise'](page,url)
if __name__=='__main__':
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE');b=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for w,h in [(1440,900),(390,844)]:
            ctx=b.new_context(viewport={'width':w,'height':h},locale='zh-CN');exercise(ctx.new_page(),url);ctx.close()
        b.close()
    server.shutdown();print('v1.8.2 integrated hero, removed FAQ, school information, responsive titles, conversion, tax, region and document checks passed')
