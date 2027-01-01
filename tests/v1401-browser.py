"""Global search and compact home regression, exercising real navigation."""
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
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base+'?lang=zh-CN#home')
            core=page.locator('.v1700-core')
            trigger=page.locator('#v1401-global-search')
            dialog=page.locator('#v1401-search-dialog')
            core.wait_for()
            for theme in ['editorial','washi','frost','aurora','seiran']:
                page.locator('#ds-theme-select').select_option(theme)
                assert core.is_visible() and trigger.is_visible() and not page.locator('#site-search').is_visible()
                assert page.locator('#hero-search-slot #site-search').count()==0
                assert page.locator('.hero .v1400-brandline').count()==1
                assert page.locator('#site-search-form').count()==1
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(width,theme)
                if width==1440:
                    hero=page.locator('.hero')
                    hb=hero.bounding_box()
                    details=hero.evaluate("""n=>({height:n.getBoundingClientRect().height,display:getComputedStyle(n).display,padding:getComputedStyle(n).padding,minHeight:getComputedStyle(n).minHeight,children:[...n.firstElementChild.children].map(x=>({id:x.id,cls:x.className,height:x.getBoundingClientRect().height,width:x.getBoundingClientRect().width,display:getComputedStyle(x).display,font:getComputedStyle(x).fontSize,margin:getComputedStyle(x).margin}))})""")
                    print(f'Hero {width}px {theme}: {hb["height"]:.2f}px',flush=True)
                    if hb['height']>=390:
                        out=root/'ui-review';out.mkdir(exist_ok=True)
                        page.screenshot(path=str(out/f'{width}-{theme}-hero-failure.png'),animations='disabled')
                    assert hb['height']<390,(theme,'hero',details)
                    cards=core.locator(':scope > *')
                    boxes=[n.bounding_box() for n in cards.all()]
                    assert len(boxes)==3
                    height=core.bounding_box()['height']
                    print(f'Compact core {width}px {theme}: {height:.1f}px',flush=True)
                    assert height<270,(theme,height)
                    assert core.locator('.v1700-shortcuts').count()==0
                    assert core.locator('a[href="#life-journey"]').count()==1
                    assert core.locator('.v1701-info-link').count()==8
                    assert boxes[2]['y']>boxes[0]['y']+boxes[0]['height'] and boxes[2]['height']<boxes[0]['height'],(theme,boxes)
                    boxes=boxes[:2]
                    assert max(n['height'] for n in boxes)-min(n['height'] for n in boxes)<3,(theme,boxes)
                    assert page.locator('.shell').bounding_box()['width']>=1100,(theme,'wide layout')
                    assert core.bounding_box()['y']+height<=900,(theme,'first viewport')
                trigger.click();dialog.wait_for(state='visible')
                assert page.locator('#v1401-dialog-query').evaluate('(n)=>document.activeElement===n')
                page.keyboard.press('Escape');dialog.wait_for(state='hidden')
                assert trigger.evaluate('(n)=>document.activeElement===n')
                # Escape must also close on the first press with a non-empty search input.
                original=page.locator('#site-search').input_value()
                trigger.click();dialog.wait_for(state='visible')
                page.locator('#v1401-dialog-query').fill('未提交の検索')
                page.keyboard.press('Escape');dialog.wait_for(state='hidden')
                assert trigger.evaluate('(n)=>document.activeElement===n')
                assert page.locator('#site-search').input_value()==original
            trigger.click();dialog.wait_for(state='visible')
            dialog.locator('.v1401-close').click();dialog.wait_for(state='hidden')
            assert trigger.evaluate('(n)=>document.activeElement===n')
            page.keyboard.press('Control+k');dialog.wait_for(state='visible')
            page.locator('#v1401-dialog-query').fill('全半角转换')
            page.locator('#v1401-dialog-query').press('Enter')
            page.locator('body[data-page="search"]').wait_for(state='attached')
            page.locator('.result-card').first.wait_for()
            assert '全半角转换' in page.locator('#search-page').inner_text()
            assert page.locator('#site-search-form').count()==1
            page.goto(base+'?lang=zh-CN#tools');trigger.wait_for()
            trigger.click();dialog.wait_for(state='visible')
            page.locator('#v1401-dialog-query').fill('来日阶段导航')
            dialog.locator('.v1700-question:visible').filter(has_text='阶段导航').first.click()
            page.locator('body[data-page="life-start"]').wait_for(state='attached')
            assert not dialog.is_visible()
            page.goto(base+'?lang=zh-CN#home');core.wait_for()
            trigger.click();dialog.wait_for(state='visible');page.locator('#v1401-dialog-query').fill('房东不退押金怎么办');page.locator('#v1401-dialog-query').press('Enter')
            page.locator('.v172-problem-card').first.wait_for()
            if width==390:
                for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
                    page.goto(base+'?lang='+lang+'#home');core.wait_for()
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),lang
                    trigger.click();dialog.wait_for(state='visible')
                    assert page.locator('#v1401-dialog-title').inner_text()
                    page.locator('#v1401-dialog-query').fill('未提交の検索')
                    page.keyboard.press('Escape');dialog.wait_for(state='hidden')
                    assert trigger.evaluate('(n)=>document.activeElement===n')
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.14.1 compact home, global search, keyboard, quick links, actual results, five themes and seven locales passed.')
