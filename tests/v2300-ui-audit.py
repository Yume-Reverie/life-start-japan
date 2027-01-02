"""Audit every registered page/deep-link at desktop and mobile sizes; capture actual page screenshots."""
import functools,http.server,threading,pathlib,os,json,re
from playwright.sync_api import sync_playwright
from reading_text import base_text
root=pathlib.Path(__file__).resolve().parent.parent
out=root/'ui-review'/'interior'
out.mkdir(parents=True,exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def copyfile(self,source,outputfile):
        try:super().copyfile(source,outputfile)
        except (BrokenPipeError,ConnectionResetError):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
report=[]
focus={'my-life-calendar','my-life-finance','my-life-safety','my-life-tools','my-life-learning','my-life-tasks','my-life-expiry','my-life-hours','my-life-settings','tools','tools-budget','tools-rent','tools-work','tools-deadline','tools-han','tools-name','extra-tools','extra-tools-era','extra-tools-kana','extra-tools-forms','extra-tools-postal','extra-tools-calendar','extra-tools-renewal','textbook-library','money-tools','date-tools','address-tools','document-tools','waste-tools','width-tools','my-life','smart-life','words','phrases','local-life','life-rights','life-events','service-compare','career-study','classical-poetry'}
representative=('extra-tools-era','tools-han','tools-name','words','phrases','local-life','life-events','life-rights','service-compare','my-life','my-life-learning','career-study','classical-poetry','textbook-library')
def go(page,route):
    page.evaluate("""async route=>{if(location.hash==='#'+route){applyRoute();return;}await new Promise(resolve=>{window.addEventListener('hashchange',resolve,{once:true});location.hash=route;});}""",route)
    page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
def check_tool_editing(page):
    q=page.locator
    go(page,'money-tools')
    fold=q('#ls163-v15-content')
    assert not fold.evaluate('x=>x.open')
    fold.locator('summary').click()
    assert fold.locator('input').first.is_visible()
    fold.locator('summary').click()
    jobs=q('.pay-job')
    numbers=jobs.first.locator('input')
    for i,value in enumerate(['1200','80','600','1000']):
        numbers.nth(i).fill(value)
    net=q('.pay-amount strong').first
    assert '95,600' in net.inner_text()
    jobs.first.locator('summary').click()
    numbers.nth(4).fill('81')
    assert not net.count()
    numbers.nth(4).fill('4')
    assert '96,800' in net.inner_text()
    q('.lsj-pay-input > button').click()
    assert jobs.count()==2 and numbers.nth(4).input_value()=='4'
    jobs.last.locator('button').click()
    assert jobs.count()==1 and '96,800' in net.inner_text()
    go(page,'address-tools')
    fields=q('.mail-sheet input')
    fields.nth(1).fill('〒１００－０００１')
    fields.nth(5).fill('さくら館 302')
    q('.mail-lookup button').click()
    q('.mail-matches button').first.click()
    preview=q('.mail-sheet textarea')
    assert preview.input_value()=='〒100-0001\n東京都千代田区千代田\nさくら館 302'
    q('.tool-modes button').last.click()
    assert preview.input_value().endswith('JAPAN') and fields.nth(5).input_value()=='さくら館 302'
    go(page,'document-tools')
    editor=q('.letter-editor')
    text=editor.locator('textarea')
    editor.locator('.tool-action').click()
    assert text.evaluate('x=>x.value.slice(x.selectionStart,x.selectionEnd)')=='〇〇'
    text.fill('在学証明書')
    editor.locator('select').select_option('1')
    assert text.input_value()!='在学証明書'
    editor.locator('select').select_option('0')
    assert text.input_value()=='在学証明書'
    go(page,'width-tools')
    pair=q('.lsj-width-workspace textarea')
    pair.first.fill('ＡＢＣ　ガ')
    assert pair.last.input_value()=='ABC ｶﾞ'
    q('.width-options input').uncheck()
    assert pair.last.input_value()=='ABC ガ'
    q('.width-sheet .tool-action').click()
    assert not pair.last.input_value() and q('.width-sheet .tool-copy').is_disabled()

def audit(page,route,width,errors,tag='washi-zh-CN',theme='washi',locale='zh-CN'):
    errors.clear()
    go(page,route)
    if route=='life-db':
        page.locator('#v26-search').wait_for(state='attached')
    if route in ('textbook-library','classical-poetry'):
        page.locator('#v15-page[aria-busy=true]').wait_for(state='hidden',timeout=10000)
        page.locator('.v2300-desk' if route=='textbook-library' else '.v2100-result-count').first.wait_for(state='attached')
    # Check the selected deep-link panel only after navigation has completed.
    if route.startswith('extra-tools-'):
        panel=page.locator('#ls13-tool-'+route.removeprefix('extra-tools-'))
        panel.wait_for(state='visible',timeout=5000)
    assert page.evaluate('document.documentElement.dataset.theme')==theme,(route,tag)
    assert page.evaluate('document.documentElement.lang')==locale,(route,tag)
    result=page.evaluate("""()=>{const visible=n=>!!n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden';const main=document.querySelector('main');const active=[...main.querySelectorAll('[data-pages]')].filter(visible);const over=[...main.querySelectorAll('input,select,textarea,button,table,article,section')].filter(n=>visible(n)&&n.getBoundingClientRect().right>innerWidth+3).slice(0,10).map(n=>({tag:n.tagName,id:n.id,classes:String(n.className).slice(0,100)}));return {resolved:document.body.dataset.page,activePanels:active.length,scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,overflow:over,headings:[...main.querySelectorAll('h1,h2')].filter(visible).slice(0,4).map(n=>n.textContent.slice(0,120))};}""")
    expected='my-life' if route.startswith('my-life-') else 'extra-tools' if route.startswith('extra-tools-') else 'tools' if route.startswith('tools-') and route!='tools' else 'apps' if route.startswith('apps-') else 'knowledge' if route.startswith('knowledge-') else route
    name=re.sub(r'[^a-zA-Z0-9_-]','_',route)
    target=out/f'{tag}-{width}-{name}.png'
    page.screenshot(path=str(target),animations='disabled',timeout=15000)
    row={'route':route,'width':width,'profile':tag,'expected':expected,**result,'pageErrors':list(errors),'screenshot':str(target.relative_to(root))}
    report.append(row)
    if route in focus:
        assert result['resolved']==expected and result['activePanels']>0,row
        assert result['scrollWidth']<=result['viewport']+2,row
        assert not errors,row
try:
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE')
        browser=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width in (1440,390):
            context=browser.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce')
            page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(base+'?lang=zh-CN#home',wait_until='load')
            # The desktop navigation is intentionally hidden by the mobile header.
            # Readiness is the completed route and a visible main panel, not desktop chrome.
            page.wait_for_function("""()=>document.body.dataset.page==='home'&&typeof applyRoute==='function'&&Array.from(document.querySelectorAll('main [data-pages]')).some(n=>!n.hidden&&n.getBoundingClientRect().height>0)""")
            page.locator('#ds-theme-select').wait_for(state='visible')
            print(f'Interior audit: initialized {width}px viewport',flush=True)
            page.locator('#ds-theme-select').select_option('washi')
            page.wait_for_function("document.documentElement.dataset.theme==='washi'")
            routes=page.evaluate("""()=>[...new Set([...PAGES.map(x=>x[0]),...V15_ROUTES.map(x=>x[0]),...V2330_MODULES.map(x=>x.route),...CAREER_ROUTES,...PROJECT_PAGES.map(x=>x[0]),'search','housing-guide','family-school','extra-tools','my-life-tasks','my-life-expiry','my-life-hours','my-life-settings','my-life-learning',...Array.from({length:5},(_,i)=>'support-'+i),...V141_TOOLS.map(x=>'extra-tools-'+x[0]),...V161_PRIMARY.map(x=>'tools-'+x[0]),...LS13_GROUPS.map(x=>'apps-'+x[0]),...V15_GUIDES.map(x=>'knowledge-'+x[1]).filter(x=>/^knowledge-[a-z]+$/.test(x))])]""")
            for route in routes:
                audit(page,route,width,errors)
            go(page,'extra-tools-era')
            era=page.locator('#ls13-tool-era')
            assert era.locator('.lsj-era-directions button').count()==2
            west=era.locator('input[type=date]')
            west.fill('2019-05-01')
            assert era.locator('.ls13-result').inner_text()=='令和元年5月1日'
            era.locator('.lsj-era-directions button').last.click()
            assert west.is_hidden() and era.locator('.ls13-result').inner_text()=='2019-05-01'
            era.locator('.era-japan input').nth(1).fill('4')
            assert era.locator('.lsj-era-result button').is_hidden()
            era.locator('.era-japan input').nth(1).fill('5')
            era.locator('.lsj-era-directions button').first.click()
            assert west.input_value()=='2019-05-01'
            page.screenshot(path=str(out/f'era-result-{width}.png'),animations='disabled')
            go(page,'extra-tools-kana')
            page.locator('#lsj-article-tab').click()
            assert page.locator('#lsj-furigana').is_visible()
            page.locator('#lsj-furigana-input').fill('こんにちは')
            page.locator('#lsj-furigana-convert').click()
            assert page.locator('#lsj-furigana-output').input_value()=='こんにちは'
            page.screenshot(path=str(out/f'kana-article-{width}.png'),animations='disabled')
            page.locator('#lsj-kana-tab').click()
            assert page.locator('#lsj-kana-basic').is_visible()
            assert page.locator('#lsj-furigana').is_hidden()
            # Exercise second-pass workspaces using the existing form logic.
            go(page,'date-tools')
            dates=page.locator('.lsj-secondary-input input[type=date]')
            dates.nth(0).fill('2026-12-01')
            dates.nth(1).fill('2026-12-14')
            page.locator('.lsj-secondary-input input[type=number]').fill('30')
            result=page.locator('.lsj-secondary-result')
            assert '13' in result.inner_text() and '2026-12-31' in result.inner_text()
            page.locator('.date-calc select').select_option('-1')
            assert '2026-11-01' in result.inner_text()
            page.locator('.date-calc select').select_option('1')
            page.screenshot(path=str(out/f'date-result-{width}.png'),animations='disabled')
            check_tool_editing(page)
            go(page,'address-tools')
            inputs=page.locator('.lsj-secondary-input input')
            inputs.nth(0).fill('Test')
            inputs.nth(1).fill('100-0001')
            inputs.nth(2).fill('東京都')
            assert '100-0001' in page.locator('.lsj-secondary-result textarea').input_value()
            page.screenshot(path=str(out/f'address-result-{width}.png'),animations='disabled')
            go(page,'document-tools')
            editor=page.locator('.lsj-document-editor')
            editor.locator('select').select_option('1')
            assert editor.locator('textarea').input_value()
            assert editor.locator('.lsj-editor-actions button').count()==2
            go(page,'width-tools')
            pair=page.locator('.lsj-width-workspace')
            pair.locator('textarea').first.fill('ＡＢＣ')
            assert pair.locator('textarea').last.input_value()=='ABC'
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            go(page,'words')
            page.locator('#tools-content .word-card:visible .lsj-word-category').first.wait_for()
            go(page,'phrases')
            page.locator('#phrase-page .v111-scene-fold summary').first.click()
            page.locator('#phrase-page .lsj-dialogue-original:visible').first.wait_for()
            page.screenshot(path=str(out/f'dialogue-{width}.png'),animations='disabled')
            go(page,'life-events')
            assert page.locator('.lsj-event-selector .v17-event[aria-pressed=true]').count()==1
            assert page.locator('.lsj-event-workspace .v17-plan-row').count()>0
            go(page,'local-life')
            assert page.locator('.v110-area-controls').is_visible()
            assert page.locator('.v110-service-card').count()==8
            go(page,'service-compare')
            assert page.locator('.lsj-service-tabs button[aria-pressed=true]').count()==1
            assert page.locator('.lsj-service-workspace .v2020-service-card').count()>0
            # v1.23.1: verify density and the reading dialog with actual content.
            go(page,'my-life')
            assert page.locator('.v15-metrics .v15-metric').count()==6
            assert page.locator('#v15-expiry').count()==0
            assert page.locator('#v2330-overview').is_visible()
            assert max(page.locator('.v15-metrics .v15-metric').evaluate_all('(nodes)=>nodes.map(n=>n.getBoundingClientRect().height)'))<=120
            for route,selector in [('my-life-tasks','#v1700-tasks'),('my-life-expiry','#v15-expiry'),('my-life-hours','#v15-hours'),('my-life-settings','#v220-backup'),('my-life-learning','#v2330-learning')]:
                go(page,route)
                assert page.locator(selector).is_visible()
                assert page.locator('.v15-metrics').is_hidden()
                assert page.locator('.v1700-subnav a[aria-current=page]').get_attribute('href')=='#'+route
            go(page,'my-life')
            page.screenshot(path=str(out/f'personal-compact-{width}.png'),animations='disabled')
            go(page,'smart-life')
            assert page.locator('.v2310-budget-stat').count()==4
            assert page.locator('.v2310-kit-checklist input[type=checkbox]').count()>0
            assert page.locator('.v2310-kit-panel a[href="https://www.bichiku.metro.tokyo.lg.jp/tool/"]').count()==1
            page.screenshot(path=str(out/f'budget-preparedness-{width}.png'),animations='disabled')
            go(page,'classical-poetry')
            assert page.locator('.v213-library-note').evaluate('(n)=>parseFloat(getComputedStyle(n).paddingLeft)>=10')
            go(page,'textbook-library')
            book=page.locator('.v2300-book[data-book-id="1-upper-ethics-pep"]')
            assert book.locator('.v2310-national').is_visible()
            assert book.locator('.v2310-kebiao').is_visible()
            book.locator('.v2300-detail-open').click()
            dialog=page.locator('#v2300-book-detail')
            assert dialog.evaluate('(n)=>n.matches(":modal") && n.scrollWidth<=n.clientWidth+2')
            page.screenshot(path=str(out/f'textbook-detail-{width}.png'),animations='disabled')
            page.keyboard.press('Escape')
            assert dialog.is_hidden()
            # Check all six themes across the representative final-pass interiors.
            for theme in ('editorial','washi','frost','aurora','seiran','aero'):
                page.locator('#ds-theme-select').select_option(theme)
                page.wait_for_function('(theme)=>document.documentElement.dataset.theme===theme',arg=theme)
                for route in representative:
                    audit(page,route,width,errors,'theme-'+theme+'-zh-CN',theme=theme)
            # Seven locale coverage on the same representative pages under the default theme.
            for locale in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
                errors.clear()
                page.goto(base+'?lang='+locale+'#home',wait_until='load')
                page.wait_for_function('(locale)=>document.documentElement.lang===locale&&document.body.dataset.page==="home"',arg=locale)
                page.locator('#ds-theme-select').select_option('washi')
                page.wait_for_function("document.documentElement.dataset.theme==='washi'")
                assert not errors,(locale,errors)
                for route in representative:
                    audit(page,route,width,errors,'locale-'+locale,locale=locale)
                    if locale=='ja' and route=='textbook-library':
                        title=page.locator('.v2310-library-title')
                        assert base_text(title).replace('\n','')=='中国教科書オンラインライブラリー'
                        assert title.locator('.v2310-title-phrase').count()==3
                        # Compare the text line, since ruby raises the containing span.
                        phrases=title.locator('.v2310-title-phrase').evaluate_all("""spans=>spans.map(s=>{
                            const walker=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);
                            const lines=new Set(),range=document.createRange();
                            for(let t=walker.nextNode();t;t=walker.nextNode()){
                                if(t.parentElement.closest('rt,rp'))continue;
                                range.selectNodeContents(t);
                                for(const box of range.getClientRects())lines.add(Math.round(box.top));
                            }
                            return {lines:[...lines],fits:s.scrollWidth<=s.clientWidth+1 && s.offsetWidth<=s.parentElement.clientWidth+1};
                        })""")
                        assert all(len(p['lines'])==1 and p['fits'] for p in phrases),phrases
                        if width>=1200:
                            assert len({p['lines'][0] for p in phrases})==1,phrases
                        page.screenshot(path=str(out/f'ja-library-title-{width}.png'),animations='disabled')
            completed=[r for r in report if r['width']==width]
            assert len(completed)==len(routes)+13*len(representative),(width,len(completed),len(routes))
            print(f'Interior audit: completed {width}px viewport ({len(completed)} screens)',flush=True)
            context.close()
        browser.close()
finally:
    server.shutdown()
    (out/'audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    issues=[r for r in report if r['resolved']!=r['expected'] or r['activePanels']<1 or r['scrollWidth']>r['viewport']+2 or r['pageErrors']]
    print('Interior route audit:',len(report),'screens; observations requiring review:',len(issues))
    for row in issues:print(row['route'],row['width'],row['profile'],row['resolved'],row['scrollWidth'],row['pageErrors'])
