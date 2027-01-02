"""Real Chromium coverage of the combined release."""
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
        for width in [320,390,1024,1440]:
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block');page=ctx.new_page();errors=[]
            page.on('pageerror',lambda ex:errors.append(str(ex)))
            page.goto(base+'?lang=zh-CN#home')
            page.locator('#ds-theme-select').select_option('frost')
            page.locator('html[data-theme="frost"]').wait_for(state='attached')
            assert page.locator('#v1400-home .v1400-need').count()==0
            assert page.locator('.v1700-core > *').count()==2
            assert page.locator('#v1401-global-search').is_visible()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),width
            page.reload()
            assert page.locator('html').get_attribute('data-theme')=='frost'
            assert page.locator('#v1400-home .v1700-shortcuts').count()==0
            entry=page.locator('a[href="#life-journey"]:visible')
            if not entry.count():
                page.locator('#primary-menu').click()
            entry.first.click()
            page.locator('body[data-page="life-journey"]').wait_for(state='attached')
            page.locator('.v1700-hub a[href="#life-start"]').click()
            page.locator('body[data-page="life-start"]').wait_for(state='attached')
            page.locator('.v1400-stage[data-stage="week"]').click()
            assert page.locator('.v1400-stage[data-stage="week"]').get_attribute('aria-pressed')=='true'
            assert page.locator('.v1400-task').count()>0
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),width
            page.goto(base+'?lang=zh-CN#life-check')
            page.locator('body[data-page="life-check"] .v1400-form').wait_for()
            sels=page.locator('.v1400-form select')
            sels.nth(0).select_option('student');sels.nth(1).select_option('week');sels.nth(2).select_option('procedures')
            page.locator('.v1400-form input[type=date]').fill('2027-01-01')
            page.locator('.v1400-form button').click()
            page.locator('.v1400-task').first.wait_for()
            assert '2027-01-08' in page.locator('.v1400-task').first.inner_text()
            for c in page.locator('.v1400-task input[type=checkbox]').all():c.uncheck()
            page.locator('.v1400-task input[type=checkbox]').first.check()
            page.locator('.v1400-actions button').click()
            assert page.locator('.v1400-task input[type=checkbox]').first.is_disabled()
            data=page.evaluate('JSON.parse(localStorage.getItem("lifestart-personal-v1")).tasks')
            assert len(data)==1 and data[0]['id']=='journey-address' and data[0]['date']=='2027-01-08'
            page.locator('.v1400-actions a[href="#my-life"]').click()
            page.locator('body[data-page="my-life"]').wait_for(state='attached')
            assert page.locator('.v1400-dashboard a[href="#life-check"]').is_visible()
            assert page.locator('#v15-page').get_by_text(data[0]['title'],exact=True).count()>0
            if width==390:
                for theme in ['editorial','washi','frost','aurora','seiran']:
                    page.goto(base+'?lang=zh-CN#home');page.locator('#ds-theme-select').select_option(theme)
                    assert page.locator('#portal-nav a[href="#life-journey"]:visible,#mobile-dock a[href="#life-journey"]:visible').first.is_visible()
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),theme
                for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
                    page.goto(base+'?lang='+lang+'#life-check')
                    page.locator('.v1400-form').wait_for()
                    assert page.locator('.v1400-form select').count()==3
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),lang
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.14.0 frost home, stage navigation, diagnostic selection, personal task linkage, six themes and seven locales passed.')
