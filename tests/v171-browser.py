import http.server, threading, functools, pathlib, os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def check_category_readings(page):
    mode=page.locator('#reading-mode')
    links=page.locator('.v141-category-title,.v141-small-category')
    more=page.locator('.front-other summary')
    plain=links.all_text_contents()
    assert len(plain)==27
    for reading,expected in [('hira','ざいりゅう'),('kata','ザイリュウ')]:
        page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option(reading);page.keyboard.press('Escape')
        page.wait_for_function("!globalThis.LSJ_READING_REV || V25Data.loaded('readings')")
        page.wait_for_function("s=>document.querySelector('.v141-category-title rt')?.textContent===s",arg=expected)
        if not more.evaluate('n=>n.parentElement.open'):
            more.press('Enter')
        assert page.locator('.v141-small-category:visible').count()==15
        assert more.locator(':scope > [data-ruby-run]').count()==1
        assert more.locator('.category-count').inner_text()=='15'
        assert links.evaluate_all("""nodes=>nodes.every(n=>{
            const num=n.querySelector('small'), label=n.querySelector('[data-ruby-run]');
            if(n.scrollWidth>n.clientWidth+1 || num.scrollWidth>num.clientWidth+1)return false;
            if(!n.querySelector('ruby'))return true;
            return label && n.childNodes.length===2 && n.firstChild===label && n.lastChild===num &&
                label.getBoundingClientRect().right<=num.getBoundingClientRect().left &&
                label.scrollWidth<=label.clientWidth+1;
        })"""),reading
        assert links.evaluate_all("""nodes=>nodes.map(n=>{
            const copy=n.cloneNode(true);copy.querySelectorAll('rt').forEach(t=>t.remove());return copy.textContent;
        })""")==plain
        more.press('Space')
    page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option('off');page.keyboard.press('Escape')
    assert not page.locator('.v141-hub :is(ruby,[data-ruby-run])').count()
    assert links.all_text_contents()==plain
def exercise(page,url):
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url+'?lang=ja#home',wait_until='load')
    page.wait_for_selector('.v1700-journey')
    assert page.locator('#reading-mode').input_value()=='hira'
    page.locator('#main ruby rt').first.wait_for(state='attached')
    page.locator('#folio-trigger').click()
    page.locator('#reading-mode').select_option('off')
    page.keyboard.press('Escape')
    for theme in ['editorial','washi','frost','aurora','seiran']:
        page.locator('#ds-theme-select').select_option(theme)
        assert page.evaluate('document.documentElement.dataset.theme')==theme
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
    page.locator('#ds-theme-select').select_option('editorial')
    check_category_readings(page)
    page.locator('.v141-category-title[href="#apps-ai"]').click();page.wait_for_selector('#ls163-resource-results')
    assert page.locator('.ls13-res-grid .ls13-card').count()==16
    assert page.locator('.ls13-res-grid .v171-resource-note').count()==16
    assert page.locator('.ls13-res-grid .ls13-card p[lang=ja]').count()>=16
    page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option('hira');page.keyboard.press('Escape');page.wait_for_function('document.querySelectorAll(".ls13-res-grid ruby").length>10')
    assert page.locator('.ls13-card').evaluate_all("""cards=>cards.every(card=>
        card.querySelector('.bookmark-btn').getBoundingClientRect().right<=card.getBoundingClientRect().right+1)""")
    page.locator('.ls13-search').fill('Gemini');assert page.locator('.ls13-res-grid .ls13-card').count()==1
    page.locator('#folio-trigger').click();page.locator('#reading-mode').select_option('off');page.keyboard.press('Escape');assert page.locator('.ls13-res-grid ruby').count()==0
    page.goto(url+'?lang=zh-CN#apps-academic',wait_until='load');page.wait_for_selector('#ls163-resource-results');assert page.locator('.ls13-res-grid .ls13-card').count()==28
    page.goto(url+'?lang=zh-CN#apps-online-tools',wait_until='load');page.wait_for_selector('#ls163-resource-results');assert page.locator('.ls13-res-grid .ls13-card').count()==18
    page.goto(url+'?lang=ja#life-events',wait_until='load');page.wait_for_selector('.v17-event');assert page.locator('.v17-event').count()==9
    for theme in ['editorial','washi','frost','aurora','seiran']:
        page.locator('#ds-theme-select').select_option(theme)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        color=page.locator('.v17-event').first.evaluate('(e)=>getComputedStyle(e).backgroundColor');assert color!='rgba(0, 0, 0, 0)'
    assert not errors,errors
if __name__=='__main__':
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE');browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width,height in [(1440,900),(390,844),(320,780)]:
            ctx=browser.new_context(viewport={'width':width,'height':height},locale='ja-JP');exercise(ctx.new_page(),url);ctx.close()
        browser.close()
    server.shutdown();print('v1.7.1 resource routes, descriptions, readings and five themes passed.')
