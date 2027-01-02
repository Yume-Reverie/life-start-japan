"""New release: real routes, input calculations, data coverage, and theme isolation."""
import functools,http.server,threading,pathlib,os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def copyfile(self,source,outputfile):
        try:super().copyfile(source,outputfile)
        except (BrokenPipeError,ConnectionResetError):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE')
        b=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width in [390,1440]:
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block');page=ctx.new_page();errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            def go(route,lang='zh-CN'):
                page.goto(base+'?lang='+lang+'#'+route,wait_until='load')
                page.locator(f'body[data-page="{route}"]').wait_for(state='attached')
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(route,width,lang)
            go('service-compare');r=page.locator('#v15-page')
            assert r.locator('button[data-category]').count()==6
            assert r.locator('.v2020-service-card').count()==12
            assert all(name in r.locator('.v2020-service-grid').inner_text() for name in ('NTT docomo','SoftBank','au'))
            r.locator('button[data-filter=flex]').click()
            assert r.locator('.v2020-service-card').count()==3
            r.locator('button[data-filter=all]').click()
            assert r.locator('.v2020-service-card').count()==12
            r.locator('button[data-category=bank]').click()
            assert '银行' in r.locator('.v1900-panel').first.inner_text()
            for i,v in enumerate(['1000','2000','300','0','3000','0']):
                r.locator('.v1900-plan input').nth(i).fill(v)
            assert r.locator('.v1900-total').first.inner_text()=='¥25,300'
            assert r.locator('.v1900-total').nth(1).inner_text()=='¥36,000'
            comparison=r.locator('.service-cost [role=status]')
            assert 'A' in comparison.inner_text() and '10,700' in comparison.inner_text()
            r.locator('.v1900-plan input').nth(0).fill('11700')
            assert '相同' in comparison.inner_text()
            r.locator('.v1900-plan input').nth(0).fill('12000')
            assert 'B' in comparison.inner_text() and '300' in comparison.inner_text()
            go('surname-rankings');assert r.locator('tbody tr').count()==50
            r.locator('input[type=search]').fill('500')
            assert r.locator('tbody tr').count()==1 and '浅見' in r.locator('tbody').inner_text()
            r.locator('.surname-controls select').select_option('JP202604')
            assert '小嶋' in r.locator('tbody').inner_text()
            r.locator('.surname-controls select').select_option('CN2013')
            r.locator('input[type=search]').fill('包');assert '139' in r.locator('tbody').inner_text()
            go('policy-updates');assert '2026-05-29' in r.inner_text()
            go('content-directory');r.locator('input[type=search]').fill('中日姓氏排名')
            assert r.locator('.v1900-directory-row').count()>0
            for route in ['medical-help','disaster-guide']:
                go(route);assert r.locator('a[href="tel:119"]').count()==1
                assert r.locator('.v1900-toc button').count()>=7
                for lang in ['ja','en','ko','vi','my','zh-Hant']:
                    go(route,lang);assert r.locator('.v1900-toc button').count()>=7
            go('feedback');form=page.locator('#v1900-feedback form');assert form.locator('select').first.locator('option').count()==7
            form.locator('textarea').first.fill('Test feedback');form.locator('button[type=submit]').click()
            assert 'Test feedback' in page.locator('#v1900-feedback textarea[readonly]').input_value()
            assert 'github.com/Yume-Reverie/life-start-japan/issues/new?' in page.locator('#v1900-feedback a[target=_blank]').get_attribute('href')
            go('home')
            for theme in ['editorial','washi','frost','aurora','seiran']:
                page.locator('#ds-theme-select').select_option(theme)
                assert page.locator('.d2-help-links a[href="#medical-help"]').is_visible()
                assert page.locator('.d2-help-links a[href="#disaster-guide"]').is_visible()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(theme,width)
                if theme=='seiran':
                    accent=page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--ds-accent').trim()")
                    assert accent=='#276a52',(theme,accent)
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.19.0 routes, cost calculator, surname ranks, policy, feedback, multilingual safety pages and themes passed.')
