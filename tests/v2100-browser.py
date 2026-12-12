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
            for lang in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
                page.goto(base+'?lang='+lang+'#home')
                tiles=page.locator('#ds-quick-slot .ds-quick-tile');tiles.first.wait_for()
                assert tiles.count()==12
                assert page.locator('.d2-quick-grid>.d2-quick-link').count()==6
                assert page.locator('#home-links .v141-tools-bar').count()==0
                assert page.locator('#ds-quick-slot a[href="#classical-poetry"]').count()==1
                assert len(set(tiles.evaluate_all('(ns)=>ns.map(n=>n.getAttribute("href"))')))==12
                boxes=tiles.evaluate_all('(ns)=>ns.map(n=>n.getBoundingClientRect().height)')
                assert max(boxes)-min(boxes)<=2,(lang,width,boxes)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
                page.goto(base+'?lang='+lang+'#language-learning')
                assert page.locator('.v1701-language-hub a[href="#classical-poetry"]').is_visible()
                page.locator('.v1701-language-hub a[href="#classical-poetry"]').click()
                page.locator('.v2100-detail').wait_for()
                assert page.locator('.v2100-poem-choice').count()==20
                assert page.locator('.v2100-result-count').inner_text()=='250 / 250'
                assert page.locator('.v2100-reading ruby').count()>0
                assert page.locator('.v2100-reading[data-reading-kind="ja"] ruby').count()>0
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
            page.goto(base+'?lang=zh-CN#classical-poetry')
            page.locator('.v2100-controls input[type=search]').fill('登高')
            assert page.locator('.v2100-poem-choice[data-poem-id="climbing"]').count()==1
            assert page.locator('.v2100-title h2').inner_text()=='登高'
            page.locator('.v2100-controls input[type=search]').fill('')
            page.locator('.v2100-controls select').first.select_option('shared')
            assert page.locator('.v2100-poem-choice').count()==11
            page.locator('.v2100-controls select').first.select_option('all')
            page.locator('.v2100-controls input[type=search]').fill('春晓')
            page.locator('.v2100-poem-choice[data-poem-id="spring-dawn"]').click()
            page.locator('.v2100-check input').first.uncheck()
            assert page.locator('.v2100-reading ruby').count()==0
            page.locator('.v2100-check input').last.check()
            assert page.locator('.v2100-char').count()==0
            page.locator('.v2100-original button').click()
            assert page.locator('.v2100-char').count()==20
            assert page.locator('#portal-nav a[href="#language-learning"]').get_attribute('aria-current')=='page'
            page.locator('.v2100-controls input[type=search]').fill('')
            page.locator('.v2100-controls select').nth(1).select_option('text')
            assert page.locator('.v2100-result-count').inner_text().endswith(' / 250')
            assert page.locator('.v2100-reading').count()==0
            page.locator('.v2100-pager button').last.click()
            assert page.locator('.v2100-pager span').inner_text().startswith('2 /')
            page.locator('.v2100-controls select').nth(1).select_option('index')
            assert page.locator('.v2100-result-count').inner_text()=='34 / 250'
            assert page.locator('.v2100-original').count()==0
            assert page.locator('.v2100-reading').count()==0
            page.locator('.v2100-controls select').nth(1).select_option('all')
            page.locator('.v2100-controls select').nth(4).select_option('prose')
            page.locator('.v2100-controls input[type=search]').fill('陋室铭')
            assert page.locator('.v2103-prose').is_visible()
            assert '山不在高' in page.locator('.v2103-prose').inner_text()
            page.goto(base+'?lang=ja#extra-tools-calendar')
            year=page.locator('#ls13-calendar-year');year.select_option('2027')
            page.locator('#ls13-calendar-month').select_option('3')
            assert '春分の日' in page.locator('.ls13-calendar [data-date="2027-03-21"]').inner_text()
            assert '振替休日' in page.locator('.ls13-calendar [data-date="2027-03-22"]').inner_text()
            assert page.locator('.v2102-holiday-row').count()==17
            page.goto(base+'?lang=zh-CN#home')
            assert page.locator('#ds-quick-slot a[href="#tools-han"]').count()==1
            assert page.locator('#ds-quick-slot a[href="#extra-tools-renewal"]').count()==0
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.21.1 homepage deduplication, seven languages, poetry catalog, ruby and recitation passed.')
