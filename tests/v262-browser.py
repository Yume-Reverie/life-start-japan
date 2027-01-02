"""Check direct search entry, localized metadata and usable project pages."""
import functools,http.server,threading,pathlib,os,json
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
brand=json.loads((root/'scripts/brand.json').read_text(encoding='utf8'))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as pw:
        exe=os.getenv('CHROMIUM_EXECUTABLE')
        browser=pw.chromium.launch(**({'executable_path':exe} if exe else {}))
        for w in [320,1440]:
            ctx=browser.new_context(viewport={'width':w,'height':900},locale='en-US',service_workers='block',reduced_motion='reduce')
            p=ctx.new_page();errors=[]
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.on('response',lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(url) else None)
            p.goto(url+'about/')
            assert p.locator('nav a').count()==7
            for code,c in brand.items():
                p.goto(url+'about/'+code+'.html')
                assert p.locator('article section').count()==3 and p.locator('html').get_attribute('lang')==code
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(code,w)
                if os.getenv('LSJ_CAPTURE') and code in ['ja','zh-CN']:
                    p.screenshot(path=os.path.join(os.environ['LSJ_CAPTURE'],f'about-{code}-{w}.png'),full_page=True)
                p.locator('a.start').click()
                p.wait_for_selector('.paper-week>a[href="#my-life-calendar"],.v1700-personal a[href="#my-life-calendar"]')
                assert p.url==url+'languages/'+code+'.html' and p.title()=='LifeStart Japan | '+c['title'],(code,p.title())
                assert p.locator('meta[name=description]').get_attribute('content')==c['desc']
                assert p.locator('#brand-about').get_attribute('href')=='about/'+code+'.html'
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(code,w)
                if code=='ja':
                    p.locator('.paper-week>a[href="#my-life-calendar"],.v1700-personal a[href="#my-life-calendar"]').first.click()
                    p.wait_for_url('**/languages/ja.html#my-life-calendar')
                    p.go_back()
                    p.wait_for_selector('.hero')
            assert not errors,errors
            ctx.close()
        browser.close()
finally:
    server.shutdown()
print('Seven direct localized homepages, metadata, navigation and project pages passed on mobile and desktop')
