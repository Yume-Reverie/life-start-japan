"""Real HTTP discovery pages and all project-information locales; runs in CI."""
import functools,http.server,threading,pathlib,os
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_GET(self):
        original=self.path
        if self.path.startswith('/life-start-japan/'):self.path='/'+self.path[len('/life-start-japan/'):]
        try:super().do_GET()
        finally:self.path=original
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE');b=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width in [1440,390]:
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block');page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            for prefix in ['', 'life-start-japan/']:
                for route in ['discover/index.html','discover/zh-CN/regions/tokyo.html','discover/en/guides/arrival.html','discover/my/regions/saitama.html','discover/ja/data/annual.html','discover/zh-CN/data/surnames-china.html','discover/ja/data/surnames-japan.html','discover/zh-CN/data/surnames.html']:
                    resp=page.goto(base+prefix+route,wait_until='load');assert resp.status==200;assert page.locator('h1').is_visible();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(route,width);assert page.locator('a.seo-action').is_visible()
                page.goto(base+prefix+'discover/en/guides/arrival.html');page.locator('a.seo-action').click();page.locator('body[data-page="knowledge"]').wait_for(state='attached');page.locator('#v15-page h1').wait_for(state='visible');assert page.locator('#v15-page h1').is_visible()
            for theme in ['editorial','washi','liquid','frost','aurora','seiran','modern','aero']:
                page.evaluate('(t)=>localStorage.setItem("lifestart-theme-v1",t)',theme);page.goto(base+'discover/zh-CN/regions/tokyo.html');assert page.locator('html').get_attribute('data-theme')==theme;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),theme
            for l in ['ja','zh-CN','zh-Hant','en','ko','vi','my']:
                for route in ['about','schools','privacy-policy','disclaimer']:
                    page.goto(base+'?lang='+l+'#'+route,wait_until='load');page.wait_for_selector('#project-page .project-paragraph');assert page.locator('#project-page .project-paragraph').count()>=3,(route,l);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(route,l)
                    if route=='about':assert not page.locator('#project-page .v111-section-nav').count()
                    if route=='schools':assert page.locator('#project-page .project-section').count()==4;assert 'PWA' in page.locator('#project-page').inner_text()
            assert not errors,errors;ctx.close()
        b.close()
finally:server.shutdown()
print('SEO reading pages, two URL bases, eight themes and seven-language project paragraphs passed.')
