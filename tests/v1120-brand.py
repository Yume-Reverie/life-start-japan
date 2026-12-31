"""Check the real browser header, logo assets and editorial hero without network dependencies."""
import functools,http.server,threading,pathlib,os,struct,json
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
for f,sz in [('brand-icon.png',180),('favicon.png',64),('pwa-192.png',192),('pwa-512.png',512),('pwa-maskable.png',512)]:
    data=(root/'assets'/f).read_bytes()
    assert data[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>II',data[16:24])==(sz,sz),f
manifest=json.loads((root/'manifest.webmanifest').read_text())
assert manifest['id']==manifest['scope']==manifest['start_url']=='./'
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
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base+'?lang=zh-CN#home')
            for theme in ['editorial','washi','liquid','frost','aurora']:
                page.evaluate('(t)=>localStorage.setItem("lifestart-theme-v1",t)',theme)
                page.reload();page.locator('body[data-page="home"]').wait_for()
                assert page.locator('html').get_attribute('data-theme')==theme
                assert page.locator('header .brand img').get_attribute('src')=='assets/brand-mark.svg'
                page.wait_for_function('document.querySelector("header .brand img")?.naturalWidth>0')
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(width,theme)
                assert page.locator('#locale-select').is_visible() and page.locator('#ds-theme-select').is_visible()
                assert page.locator('#v1401-global-search').is_visible() and not page.locator('#site-search').is_visible()
                if width==1440:
                    brand=page.locator('header .brand').bounding_box()
                    nav=page.locator('#portal-nav').bounding_box()
                    if theme in ('frost','liquid','aurora'):
                        assert nav['width'] <= (128 if theme=='frost' else 200)
                        assert nav['y']>=brand['y']+brand['height']
                    else:assert abs(brand['y']-nav['y'])<45
                    assert page.locator('.hero').bounding_box()['height']<390
                for icon in ['brand-icon.png','favicon.png','pwa-192.png','pwa-512.png','pwa-maskable.png']:
                    assert page.evaluate('async src=>{const i=new Image();i.src=src;try{await i.decode();return i.naturalWidth>0}catch{return false}}','assets/'+icon),icon
            assert not errors,errors;ctx.close()
        b.close()
finally:server.shutdown()
print('v1.12.0 brand SVG, five PNGs, manifest identity, compact header, five themes and responsive hero passed.')
