"""Theme isolation, persistent choice and reorganized home routes."""
import functools,http.server,threading,pathlib,os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
shots=root/'ui-review';shots.mkdir(exist_ok=True)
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
        for width in (390,1440):
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce')
            page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            def go(route='home',lang='zh-CN'):
                page.goto(base+'?lang='+lang+'#'+route)
                page.locator(f'body[data-page="{route}"]').wait_for(state='attached')
            go()
            sel=page.locator('#ds-theme-select')
            assert sel.locator('option').count()==8
            pal=page.locator('#ds-palette-select')
            assert pal.locator('option').count()==7
            page.click('#folio-trigger');pal.select_option('jade');page.keyboard.press('Escape')
            assert page.locator('html').get_attribute('data-palette')=='jade'
            for t in ['editorial','aurora','modern','aero','seiran']:
                sel.select_option(t)
                assert page.locator('html').get_attribute('data-palette')=='jade'
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(t,width)
            page.reload();page.click('#folio-trigger');pal.wait_for()
            assert pal.input_value()=='jade'
            pal.select_option('auto');page.keyboard.press('Escape')
            for theme in ['editorial','washi','liquid','frost','aurora','modern','seiran']:
                sel.select_option(theme)
                assert page.locator('html').get_attribute('data-theme')==theme
                paper=theme in ('washi','seiran','editorial')
                headings=page.locator('.home-spread .desk-link' if paper else '#v1400-home .v1701-journey-head h2, #v1400-home .v1701-info-head h2')
                assert headings.count()==3
                if width==1440:
                    ys=[h.bounding_box()['y'] for h in headings.all()]
                    assert max(ys)-min(ys)<8,(theme,ys)
                assert all(a.bounding_box()['height']>=44 for a in page.locator('.v1701-info-link').all())
                assert page.locator('.hero .v2000-cta').count()==0
                if paper:
                    assert page.locator('.paper-week .folio-week a').count()==7
                    assert page.locator('.paper-week>a[href="#my-life-calendar"]').is_visible()
                else:
                    colors=page.locator('.v1700-journey .v2000-cta a').evaluate_all("""links=>links.map(link=>{
                        const s=getComputedStyle(link);
                        return [s.backgroundColor,s.borderTopColor,s.color,getComputedStyle(link.querySelector('svg')).color];
                    })""")
                    assert len(colors)==2 and colors[0]==colors[1],(theme,colors)
                    assert page.locator('.v1700-journey a[href="#my-life-calendar"]').is_visible()
                assert page.locator('.v1700-journey .lc-guides a').count()==(4 if paper else 3)
                assert page.locator('a[href="#my-life"]:visible').count()>=1
                assert page.locator('a[href="#tools-han"]:visible').count()==1
                assert page.locator('.v1700-core a[href="#life-check"]:visible').count()==1
                assert page.locator('#home-links>.v1900-related').count()==0
                assert page.locator('#ds-quick-slot .ds-quick-tile').count()==12
                assert page.locator('#ds-quick-slot .ds-quick-tile').first.get_attribute('href')=='#service-compare'
                assert page.locator('#project-nav a[href="#feedback"]').count()==1
                assert page.locator('#site-search-form').count()==1
                assert not page.locator('#site-search').is_visible()
                assert page.locator('#v1401-global-search').is_visible()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(theme,width)
                if theme in ('modern','seiran'):
                    assert page.locator('.v1701-info-link').count()==8
                    if width==390:assert all(a.bounding_box()['height']>=44 for a in page.locator('.v1701-info-link').all())
                    page.screenshot(path=str(shots/f'{width}-{theme}-v2000-home.png'),animations='disabled')
                    page.reload();page.locator('.v1700-core').wait_for()
                    assert page.locator('html').get_attribute('data-theme')==theme
            page.locator('#ds-quick-slot .ds-quick-tile').first.click()
            page.locator('body[data-page="service-compare"]').wait_for(state='attached')
            go('tools')
            assert page.locator('#life-tools .v1900-related a[href="#surname-rankings"]').is_visible()
            assert page.locator('#life-tools .v1900-related a[href="#content-directory"]').is_visible()
            shortcuts = page.locator('#life-tools .v1900-related a')
            assert shortcuts.evaluate_all("links => links.map(a => a.getAttribute('href'))") == [
                '#service-compare', '#surname-rankings', '#content-directory',
                '#extra-tools-postal', '#chem-calculator'
            ]
            go('my-life')
            assert page.locator('#v15-page a[href="#policy-updates"]').is_visible()
            go()
            for theme in ('modern','seiran'):
                sel.select_option(theme)
                for lang in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
                    go('home',lang)
                    assert page.locator('.paper-week' if theme=='seiran' else '.v2000-cta').is_visible()
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(theme,lang,width)
                    page.locator('#v1401-global-search').click()
                    page.locator('#v1401-search-dialog').wait_for()
                    page.keyboard.press('Escape')
                    page.locator('#v1401-search-dialog').wait_for(state='hidden')
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('Eight theme choices, relocated shortcuts, global search, saved preference and mobile checks passed.')
