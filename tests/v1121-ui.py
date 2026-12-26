"""Responsive reading control, disclosure keyboard behavior and peer icon colors."""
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
        ctx=b.new_context(viewport={'width':1440,'height':900},service_workers='block')
        page=ctx.new_page();errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base+'?lang=ja#home')
        def desktop():
            page.locator('header:not(.v2020-mobile-header) .languages > #locale-select').wait_for()
            assert page.locator('.languages .reading-controls #reading-mode').is_visible()==(page.evaluate("activeLocale()")=='ja')
            assert page.locator('#reading-mode').count()==1
            assert page.evaluate("""()=>{const r=document.querySelector('.languages .reading-controls');return r.nextElementSibling?.id==='locale-select'}""")
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        def mobile():
            # Media query callbacks run on the next frame, after set_viewport_size returns.
            page.locator('header.v2020-mobile-header > #locale-select + #v1401-global-search').wait_for()
            page.locator('header .languages > .reading-controls #reading-mode').wait_for()
            assert page.locator('header > #locale-select + #v1401-global-search').count()==1
            assert page.locator('header .languages > .reading-controls:first-child').count()==1
            assert page.locator('header .languages select').count()==3
            assert page.locator('header.v2020-mobile-header').count()==1
            assert page.locator('#reading-mode').count()==1
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        desktop()
        page.locator('#reading-mode').evaluate('(n)=>n.dataset.testIdentity="original"')
        page.locator('#locale-select').evaluate('(n)=>n.dataset.testIdentity="original"')
        page.locator('#reading-mode').select_option('hira')
        assert page.locator('#reading-mode').input_value()=='hira'
        for width in [390,761,800,999,1024,320,1440,390,1440]:
            page.set_viewport_size({'width':width,'height':900})
            if width>760:desktop()
            else:mobile()
            if 760<width<1000:
                assert page.evaluate("""()=> {
                  const controls=[...document.querySelectorAll('header .languages select,#v1401-global-search')].map(n=>n.getBoundingClientRect())
                  return controls.length===5 && controls.every((r,i)=>r.width>=32 &&
                    (!i || r.left>=controls[i-1].right) && Math.abs(r.top-controls[0].top)<5)
                }"""), width
            assert page.locator('#reading-mode').get_attribute('data-test-identity')=='original'
            assert page.locator('#locale-select').get_attribute('data-test-identity')=='original'
            if width>760:assert page.locator('header .languages > #locale-select').count()==1
            assert page.locator('#reading-mode').input_value()=='hira'
        page.locator('#reading-mode').select_option('off')
        page.set_viewport_size({'width':390,'height':844});mobile()
        for theme in ['editorial','washi','liquid','frost','aurora']:
            page.evaluate('(t)=>localStorage.setItem("lifestart-theme-v1",t)',theme)
            page.goto(base+'?lang=zh-CN#home')
            page.reload()
            icons=page.locator('.d2-quick-grid>.d2-quick-link .d2-icon')
            icons.first.wait_for(state='visible')
            page.mouse.move(0,0)
            assert icons.count()==6
            colors=icons.evaluate_all('(nodes)=>nodes.map(n=>[getComputedStyle(n).color,getComputedStyle(n).backgroundColor])')
            assert len({tuple(c) for c in colors})==1,(theme,colors)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),theme
            for route in ['planner','tools']:
                page.goto(base+'?lang=zh-CN#'+route)
                page.locator('body[data-page="'+route+'"]').wait_for(state='attached')
                summary=page.locator('#main .v111-fold>summary:visible').first
                summary.wait_for(state='visible')
                assert summary.evaluate('(n)=>getComputedStyle(n).listStyleType')=='none'
                assert summary.evaluate('(n)=>getComputedStyle(n,"::after").position')=='absolute'
                before=summary.evaluate('(n)=>n.parentElement.open')
                transform=summary.evaluate('(n)=>getComputedStyle(n,"::after").transform')
                summary.focus();page.keyboard.press('Space')
                page.wait_for_function('(before)=>document.activeElement?.parentElement?.open===!before',arg=before)
                page.wait_for_function('(prev)=>getComputedStyle(document.activeElement,"::after").transform!==prev',arg=transform,timeout=3000)
        page.set_viewport_size({'width':1440,'height':900})
        for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
            page.goto(base+'?lang='+lang+'#home');desktop()
        assert not errors,errors
        ctx.close();b.close()
finally:server.shutdown()
print('v1.12.1 reading control identity, responsive placement, seven locales, five-theme icon parity and native disclosure keyboard behavior passed.')
