"""Mobile dock destination, legacy planner, five themes, seven locales and responsive layout."""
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
        for width in [320,390,430]:
            ctx=b.new_context(viewport={'width':width,'height':844},service_workers='block');page=ctx.new_page();errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base+'?lang=zh-CN#home')
            for theme in ['editorial','washi','frost','aurora','seiran']:
                page.evaluate('(t)=>localStorage.setItem("lifestart-theme-v1",t)',theme)
                page.reload();page.wait_for_selector('#mobile-dock a[href="#my-life"]')
                assert page.locator('html').get_attribute('data-theme')==theme
                assert page.locator('#mobile-dock a').count()==5
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(width,theme)
                assert page.locator('#mobile-dock').bounding_box()['width']<=width
                page.locator('#mobile-dock a[href="#my-life"]').click()
                page.locator('body[data-page="my-life"]').wait_for(state='attached')
                page.locator('#mobile-dock a[href="#my-life"][aria-current="page"]').wait_for(state='visible')
                page.locator('#v2330-overview').wait_for(state='visible')
                page.locator('#mobile-dock a[href="#home"]').click()
                page.locator('#mobile-dock a[href="#life-journey"]').click()
                page.locator('.v1701-journey-hub a[href="#planner"]').click()
                page.locator('body[data-page="planner"]').wait_for(state='attached')
                assert page.locator('#profile-summary').is_visible()
                page.goto(base+'?lang=zh-CN#home')
            if width==390:
                for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
                    page.goto(base+'?lang='+lang+'#home')
                    link=page.locator('#mobile-dock a[href="#my-life"]')
                    link.wait_for(state='visible')
                    assert link.is_visible() and link.get_attribute('aria-label')
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),lang
            assert not errors,errors;ctx.close()
        b.close()
finally:server.shutdown()
print('v1.11.2 mobile dock, five themes, seven locales, legacy roadmap and viewport checks passed.')
