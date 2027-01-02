"""Real browser snapshots, unified navigation and preserved personal data."""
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
        for width in [390,1440]:
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block');page=ctx.new_page();errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            def go(route,lang='zh-CN'):
                page.goto(base+'?lang='+lang+'#'+route)
                page.locator('#v1401-global-search').wait_for()
            go('home')
            for theme in ['editorial','washi','frost','aurora','seiran']:
                page.locator('#ds-theme-select').select_option(theme)
                page.locator('html[data-theme="'+theme+'"]').wait_for(state='attached')
                page.screenshot(path=str(shots/f'{width}-{theme}-home.png'),animations='disabled')
                assert page.locator('.v1700-core > *').count()==2
                assert page.locator('#site-search-form').count()==1 and not page.locator('#site-search').is_visible()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(width,theme)
                assert page.locator('#portal-nav .portal-link').count()==7
                assert page.locator('#portal-nav a[href="#discovery-lab"]').count()==1
                assert page.locator('#mobile-dock a').count()==5
                if width==390:
                    links=page.locator('#v1400-home .v1701-info-link')
                    assert links.count()==8
                    for link in links.all():
                        link.wait_for(state='visible')
                        box=link.bounding_box()
                        print(f'Mobile hit area {theme} {link.get_attribute("data-info")}: {box["height"]:.2f}px',flush=True)
                        assert box['height']>=44,(theme,link.get_attribute('data-info'),box)

            # All eight journey entries remain reachable in a compact two-row/four-row grid.
            go('life-journey')
            hub=page.locator('.v1701-journey-hub')
            expected=['life-check','life-start','planner','life-events','guide','knowledge','local-life','life-rights']
            for theme in ['editorial','washi','frost','aurora','seiran']:
                page.locator('#ds-theme-select').select_option(theme)
                assert hub.locator(':scope > a').count()==8
                assert hub.locator('.v1700-highlight').count()==1
                for route in expected:
                    assert hub.locator(f'a[href="#{route}"]').is_visible()
                # A theme change can animate the cards. Measure the settled grid in one frame.
                boxes=hub.evaluate("""async grid => {
                    await document.fonts.ready;
                    await new Promise(requestAnimationFrame);
                    const motions = grid.getAnimations({subtree:true}).filter(a =>
                        a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime));
                    await Promise.allSettled(motions.map(a => a.finished));
                    return Array.from(grid.querySelectorAll(':scope > a'), a => {
                        const {x,y,width,height} = a.getBoundingClientRect();
                        return {x,y,width,height};
                    });
                }""")
                assert all(44<=r['height']<125 for r in boxes),(theme,width,boxes)
                # Bounding boxes can differ slightly due to subpixel rounding,
                # borders or focus/hover styles. Group by actual row geometry.
                rows=[]
                for rect in sorted(boxes,key=lambda r:r['y']):
                    if not rows or abs(rect['y']-rows[-1][0]['y'])>2:
                        rows.append([rect])
                    else:
                        rows[-1].append(rect)
                cols=4 if width==1440 else 2
                assert len(rows)==8//cols and all(len(row)==cols for row in rows),(theme,width,rows)
                for row in rows:
                    row.sort(key=lambda r:r['x'])
                    assert all(a['x']+a['width']<=b['x']+2 for a,b in zip(row,row[1:])),(theme,width,row)
                assert all(max(r['y']+r['height'] for r in a)<=min(r['y'] for r in b)+2 for a,b in zip(rows,rows[1:])),(theme,width,rows)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                page.screenshot(path=str(shots/f'{width}-{theme}-journey.png'),animations='disabled')
            for route in expected:
                go('life-journey')
                hub.locator(f'a[href="#{route}"]').click()
                page.locator(f'body[data-page="{route}"]').wait_for(state='attached')
            # Verify shortcuts lead to the real existing destinations.
            for key,route,target in [('todo','my-life','#v1700-tasks'),('expiry','my-life','#v15-expiry'),('hours','my-life','#v15-hours'),('budget','smart-life','.v17-number'),('living','tools','#tools-content'),('pay','money-tools','#v15-page'),('dates','date-tools','#v15-page'),('deadline','tools','#tools-content')]:
                go('home')
                a=page.locator(f'.v1701-info-link[data-info="{key}"]')
                assert a.is_visible()
                if width==390:
                    # Read final layout after navigation and theme application, not a transient frame.
                    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                    box=a.bounding_box()
                    actual=a.evaluate("(n)=>({minHeight:getComputedStyle(n).minHeight,transform:getComputedStyle(n).transform,theme:document.documentElement.dataset.theme,viewport:innerWidth})")
                    assert box['height']>=44,(key,box,actual)
                if key=='living':assert a.get_attribute('href')=='#tools-budget'
                a.click()
                if key=='living':page.wait_for_function("toolState.tab==='budget'")
                page.locator(f'body[data-page="{route}"]').wait_for(state='attached')
                page.locator(target).wait_for()
            go('home')
            page.locator('#v1401-global-search').click()
            dialog=page.locator('#v1401-search-dialog');dialog.wait_for()
            assert dialog.locator('.v1700-cat').count()==6
            dialog.locator('[data-category=housing]').click()
            assert dialog.locator('.v1700-question').filter(has_text='房东').count()==1
            page.screenshot(path=str(shots/f'{width}-search.png'),animations='disabled')
            dialog.locator('.v1700-question').filter(has_text='房东').click()
            page.locator('.v172-problem-card').first.wait_for()
            for route in ['life-journey','life-start','life-check','planner','life-events','guide','knowledge','local-life','life-rights','my-life','smart-life','favorites','language-learning','words','phrases']:
                go(route)
                if route in ('life-journey','language-learning'):
                    page.locator('nav.v1700-hub[aria-label]').wait_for()
                    assert page.locator('.v1700-subnav').count()==0
                else:page.locator('.v1700-subnav').wait_for()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(width,route)
                if route in ['life-journey','my-life','smart-life']:page.screenshot(path=str(shots/f'{width}-{route}.png'),animations='disabled')
            go('my-life')
            page.evaluate("""()=>{v15State.tasks.push({id:'test-unified',title:'Unified task',date:'',done:false});v15State.smart.income=200000;v15State.smart.variable=30000;v15State.smart.costs=[{name:'Rent',amount:60000,day:1}];v15Save();}""")
            page.reload();page.locator('.v15-metrics').wait_for()
            assert '110,000' in page.locator('.v15-metrics').inner_text()
            assert page.locator('#v1700-tasks').count()==0
            assert page.locator('#v15-expiry').count()==0 and page.locator('#v15-hours').count()==0
            assert page.locator('#v2330-overview .v2330-quick-link').count()==6
            snapshot=page.evaluate("""()=>{const p={tasks:[{title:'due',date:'2026-12-14',done:false},{title:'past',date:'2026-12-01',done:false},{title:'finished',date:'2026-12-15',done:true},{title:'undated',date:'',done:false},{title:'future',date:'2027-03-01',done:false}],expiry:'2026-12-20',smart:{costs:[{name:'Rent',amount:60000,day:31}]}};const before=JSON.stringify(p),s=v2330Snapshot(p,'2026-12-14');return {count:s.items.length,overdue:s.overdue,undated:s.undated,dates:s.items.map(x=>x.date),unchanged:before===JSON.stringify(p)};}""")
            assert snapshot=={'count':4,'overdue':1,'undated':1,'dates':['2026-12-01','2026-12-14','2026-12-20','2026-12-31'],'unchanged':True},snapshot
            page.locator('.v1700-subnav a[href="#my-life-tasks"]').click()
            page.locator('#v1700-tasks').wait_for()
            assert 'Unified task' in page.locator('#v1700-tasks').inner_text()
            assert page.locator('#v15-expiry').is_hidden() and page.locator('#v15-hours').is_hidden()
            assert page.locator('.v1700-subnav a[aria-current=page]').get_attribute('href')=='#my-life-tasks'
            page.reload()
            page.locator('#v1700-tasks').wait_for()
            assert 'Unified task' in page.locator('#v1700-tasks').inner_text()
            page.locator('[data-task-filter=done]').click()
            assert page.locator('.v2330-task-list .v15-row:visible').count()==0
            page.locator('[data-task-filter=active]').click()
            assert page.locator('.v2330-task-list .v15-row:visible').count()==1
            page.locator('.v1700-subnav a[href="#my-life-learning"]').click()
            page.locator('#v2330-learning').wait_for()
            assert page.locator('#v2330-learning .v2330-learning-stat').count()==3
            assert page.locator('#v1700-tasks').count()==0
            assert page.locator('.v1700-subnav a[aria-current=page]').get_attribute('href')=='#my-life-learning'
            page.reload();page.locator('#v2330-learning').wait_for()
            # Verify progressive work history against actual saved records, not a mock DOM.
            page.evaluate("""()=>{const today=v15Today();v15State.hours=Array.from({length:65},(_,i)=>({date:v15Shift(today,-i),minutes:60}));v15Save();}""")
            page.locator('.v1700-subnav a[href="#my-life-hours"]').click()
            history=page.locator('.v2330-hours-history')
            history.wait_for()
            assert history.locator('.v15-row').count()==30
            more=page.locator('#v15-hours .v2330-list-controls button')
            more.click()
            assert history.locator('.v15-row').count()==60
            more.click()
            assert history.locator('.v15-row').count()==65 and more.is_hidden()
            assert page.evaluate('v15State.hours.length')==65
            assert page.locator('#v1700-tasks').count()==0 and page.locator('#v15-expiry').count()==0
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),width
            page.locator('.v1700-subnav a[href="#smart-life"]').click()
            page.locator('.v17-number').wait_for();assert '110,000' in page.locator('.v17-number').inner_text()
            schedule=page.locator('.v18-schedule')
            budget=page.locator('.v2310-budget-panel')
            assert budget.is_visible() and schedule.is_hidden()
            page.locator('.task-choice[aria-controls="task-schedule"]').click()
            assert schedule.is_visible() and budget.is_hidden()
            page.locator('.task-choice[aria-controls="task-budget"]').click()
            assert budget.is_visible() and '110,000' in budget.inner_text()
            for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
                go('home',lang);assert page.locator('.v1700-core > *').count()==2
                page.locator('#v1401-global-search').click();dialog.wait_for()
                assert dialog.locator('.v1700-cat').count()==6
                page.keyboard.press('Escape');dialog.wait_for(state='hidden')
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('Unified navigation, five themes, seven languages, search, legacy URLs and data passed; screenshots captured.')
