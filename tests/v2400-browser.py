"""Browser regression for v1.24. Run from the repository root with Playwright."""
import json, os, threading, http.server, functools, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def copyfile(self,*a):
        try: super().copyfile(*a)
        except (ConnectionResetError, BrokenPipeError): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/?lang=zh-CN#my-life'
def exercise(page,width):
    errors=[]
    page.set_default_timeout(6500)
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto(url)
    q=page.locator
    ev=page.evaluate
    def go(route):
        page.goto(url+'-'+route)
        q('#v15-page[data-personal-workspace="my-life-'+route+'"]').wait_for()
        page.wait_for_function("""()=>{const a=document.querySelector('.v1700-subnav a[aria-current]');return a && a.getBoundingClientRect().right<=innerWidth+1}""")
        assert ev('document.documentElement.scrollWidth<=innerWidth+1'),route
    def submit():
        q('.lc-dialog [type=submit]').click()
        q('.lc-dialog').wait_for(state='detached')
    today=ev('v15Today()')
    assert ev('LifeData.move("2024-01-31",1)')=='2024-02-29'
    assert ev('LifeData.week("2027-01-01")')=='2026-12-28'
    assert ev("""()=>{const s=v15Normalize({smart:{costs:[{name:'bill',day:31,amount:1}]}});const rows=LifeData.agenda(s,'2024-02-01','2024-03-31',k=>k);return rows.map(x=>x.date)}""")==['2024-02-29','2024-03-31']
    ev("""()=>{localStorage.setItem(V15_KEY,JSON.stringify({tasks:[{id:'old',date:v15Today(),title:'original',done:false}],hours:[],smart:{kit:[1]}}))}""")
    page.reload()
    assert ev("v15State.schema===2&&v15State.tasks.length===1&&!v15State.center.reminders")
    q('.v15-hero button').click()
    q('.lc-sort input').first.uncheck()
    q('.lc-sort .lc-row').nth(2).locator('button').first.click()
    submit()
    page.reload()
    assert q('.v15-metrics').count()==0 and ev("v15State.center.layout[0]")== 'shortcuts'
    go('calendar')
    assert q('[data-day]').count() in (28,35,42)
    q('.lc-controls [aria-pressed]').last.click()
    assert q('[data-day]').count()==7
    q('.lc-detail button.primary').click()
    q('.lc-dialog input[type=text]').fill('Meet <test>')
    submit()
    assert ev('v15State.tasks.length')==2
    q('.lc-detail .lc-event-link').last.click()
    q('.lc-dialog input[type=text]').fill('Renamed')
    submit()
    q('.lc-detail .lc-item').last.locator('button').last.click()
    go('tasks')
    assert q('.v2330-task-list .v15-done').inner_text()=='Renamed'
    q('.task-options').last.click()
    assert q('.task-commands').last.is_visible()
    page.keyboard.press('Escape')
    assert q('.task-commands').last.is_hidden()
    q('.v2330-task-list .v15-row').last.locator('button').first.click()
    q('.lc-dialog button').first.click()
    assert ev('v15State.tasks.length')==1
    go('expiry')
    q('#v15-expiry .lc-block input[type=date]').fill(today)
    q('#v15-expiry .lc-block button').first.click()
    q('#v15-expiry .lc-block input[type=text]').fill('Photo')
    q('#v15-expiry .lc-block button').nth(1).click()
    q('#v15-expiry .lc-block input[type=checkbox]').check()
    assert ev('v15State.center.papers[0].done')
    go('hours')
    preset=q('.shift-lengths [data-minutes="240"]')
    preset.click()
    assert q('#v15-hours form input[type=number]').input_value()=='240'
    assert preset.get_attribute('aria-pressed')=='true'
    q('#v15-hours form input[type=number]').fill('90')
    assert preset.get_attribute('aria-pressed')=='false'
    assert '1 小时 30 分钟' in q('#v15-hours .shift-feedback').inner_text()
    q('#v15-hours form button[type=submit]').click()
    q('#v15-hours .lc-block input[type=number]').fill('1200')
    q('#v15-hours .lc-block button').nth(1).click()
    assert '1,800' in q('.lc-amount').inner_text()
    q('#v15-hours .lc-block button').last.click()
    assert ev('v15State.center.ledger.length')==0
    submit()
    go('finance')
    assert '1,800' in q('.lc-stats').inner_text()
    budget=q('#life-finance .v2310-budget-fields input').first
    budget.fill('64000')
    q('#life-finance .lc-content button.primary').click()
    q('.lc-dialog input[type=number]').fill('500')
    submit()
    assert '1,300' in q('.lc-stats').inner_text()
    expense=q('#life-finance .lc-record[data-flow=out]')
    assert '500' in expense.inner_text()
    edit=expense.get_by_role('button',name='编辑',exact=True)
    edit.evaluate("n=>n.scrollIntoView({block:'center',behavior:'instant'})")
    before=edit.bounding_box()
    edit.hover()
    assert edit.bounding_box()==before
    edit.click()
    assert q('.lc-dialog[open]').count()==1,(width,errors,ev('document.activeElement.outerHTML.slice(0,160)'))
    amount=q('.lc-dialog input[type=number]')
    assert amount.input_value()=='500'
    amount.fill('400')
    submit()
    assert '1,400' in q('.lc-stats').inner_text() and '400' in expense.inner_text()
    assert abs(edit.bounding_box()['y']-before['y'])<2
    expense.get_by_role('button',name='删除',exact=True).click()
    assert ev('v15State.center.ledger.length')==1
    assert budget.input_value()=='64000'
    go('safety')
    assert q('.v2310-kit-checklist input').nth(1).is_checked()
    assert q('.kit-group input').count()==16
    q('.kit-stock select').select_option('3')
    assert '63 L' in q('.kit-stock output').inner_text() and '105' in q('.kit-stock output').inner_text()
    q('.kit-group summary').last.click()
    q('.kit-group input').last.check()
    page.reload()
    q('.kit-summary').wait_for()
    assert q('.kit-group input:checked').count()==2
    if not q('.kit-group input').last.is_visible():
        q('.kit-group summary').last.click()
    q('.kit-group input').last.uncheck()
    q('#life-safety .task-choice').nth(1).click()
    q('#life-safety .lc-block select').select_option('30')
    q('#life-safety .lc-block button').click()
    assert ev('v15Diff(v15Today(),v15State.smart.review)')==30
    ev("""()=>{localStorage.setItem(HAN_NOTEBOOK_KEY,JSON.stringify(['語']));v2300WriteProgress(v25Books().rows[0].id,{page:5,status:'reading',updated:Date.now()});}""")
    go('learning')
    q('#v2330-learning .lc-block button.primary').first.click()
    q('.lc-dialog select').select_option(index=1)
    q('.lc-dialog input[type=number]').first.fill('15')
    q('.lc-dialog input[type=date]').fill(today)
    submit()
    assert q('.lc-progress').get_attribute('value')=='5'
    q('#v2330-learning .lc-block').nth(1).locator('button').last.click()
    assert ev("v15State.center.words['語'].level")==1
    go('tools')
    q('#v2320-pinned select').select_option('date-tools')
    q('#v2320-pinned > button').click()
    assert ev('v15State.pins.includes("date-tools")')
    go('settings')
    q('#v220-backup .lc-check input').check()
    assert q('#lc-reminder').is_visible()
    with page.expect_download() as download:
        q('#v220-backup .v220-actions button').first.click()
    data=json.loads(download.value.path().read_text('utf8'))
    assert data['version']==2 and len(data['reading']['manual'])==1
    q('#v220-backup .v220-actions button').last.click()
    assert ev('v15State.tasks.length===0 && !v15State.center.ledger.length')
    def restore(data):
        q('#v220-backup input[type=file]').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
    restore(dict(data,version=8))
    page.wait_for_function("()=>document.querySelector('#v220-backup p[role=status]:last-of-type')?.textContent.length>0")
    assert ev('v15State.tasks.length===0')
    with page.expect_navigation():restore(data)
    assert ev("v15State.tasks.length===1&&v15State.center.goals.length===1&&v15State.center.ledger.length===1&&!v15State.center.reminders")
    assert ev("v15State.center.words['語'].level===1")
    old=dict(data,version=1,personal={'tasks':data['personal']['tasks'],'hours':[]})
    with page.expect_navigation():restore(old)
    assert ev('v15State.tasks.length===1 && v15State.center.ledger.length===0 && Object.keys(v2300ReadProgress()).length===1')
    assert not errors,errors
    print('v1.24: workspace interactions, migration and restore passed',width,flush=True)
    # Home previews and the reading index must work from the keyboard.
    page.goto(url.replace('#my-life','#home'))
    preview=q('.front-toggle').first
    preview.focus()
    page.keyboard.press('Enter')
    assert preview.get_attribute('aria-expanded')=='true'
    assert q('.v141-resource-preview:visible a').count()==4
    page.keyboard.press('Space')
    assert q('.v141-resource-preview:visible').count()==0
    preview.evaluate('e=>scrollBy(0,e.getBoundingClientRect().bottom-innerHeight+105)')
    preview.press('Enter')
    opened=q('.v141-resource-preview:visible a')
    assert opened.last.evaluate('e=>e.getBoundingClientRect().bottom<=innerHeight-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom)||0)+1')
    assert preview.bounding_box()['y']>=0
    assert opened.first.bounding_box()['y']<opened.last.bounding_box()['y']
    panel=q('.v141-resource-preview:visible')
    # Phone previews span the two columns. Desktop popovers fit inside their own card.
    assert panel.evaluate("""e=>{
      const grid=e.closest('.v141-core-grid').getBoundingClientRect(), r=e.getBoundingClientRect();
      return e.parentElement.matches('.v141-core-card') && r.left>=grid.left-1 && r.right<=grid.right+1 &&
        (innerWidth===390 ? r.width>=grid.width-2 : r.width<=e.parentElement.offsetWidth+1);
    }""")
    if width==1440:
        assert panel.evaluate("e=>getComputedStyle(e).position==='absolute'")
        q('.v141-hub h2').click()
        assert not opened.count()
        preview.click()
    else:
        assert panel.evaluate("e=>getComputedStyle(e).position==='static'")
    q('.front-toggle').nth(1).click()
    assert preview.get_attribute('aria-expanded')=='false'
    opened.first.press('Escape')
    assert not opened.count()
    assert q('.front-toggle').nth(1).evaluate('n=>document.activeElement===n')
    more=q('.front-other summary')
    assert more.locator('.category-count').inner_text()=='15'
    more.press('Enter')
    assert q('.v141-small-category:visible').count()==15
    more.press('Space')
    assert not q('.v141-small-category:visible').count()
    foot=q('.project-footer')
    assert foot.inner_text().count('v'+ev('LSJ_VERSION'))==1
    assert foot.bounding_box()['height'] < (260 if width==390 else 230)
    menu=q('#footer-toggle')
    links=q('#footer-links')
    assert menu.is_visible()==(width==390)
    if width==390:
        assert not links.is_visible()
        menu.press('Enter')
    assert links.is_visible() and links.locator('#project-nav a:visible').count()==9
    if q('#seo-surnames-link').count():
        assert q('#seo-surnames-link').get_attribute('href')=='discover/zh-CN/data/surnames.html'
    if width==390:
        menu.press('Space')
        assert not links.is_visible()
    foot.locator('.lc-top').click()
    page.wait_for_function("scrollY < 2")
    q('.v141-category-title[href="#apps-bank"]').click()
    page.wait_for_function("location.hash==='#apps-bank'")
    q('.ls13-res-grid .ls13-card').first.wait_for()
    page.goto(url.replace('#my-life','#knowledge-arrival'))
    toggle=q('#v15-page .chapter-switch')
    jumps=q('#v15-page .v111-jump')
    if width==390:
        assert toggle.get_attribute('aria-expanded')=='false'
        toggle.focus()
        page.keyboard.press('Enter')
        assert jumps.first.is_visible()
    else:
        assert not toggle.is_visible()
        assert q('#v15-page .v111-section-nav').evaluate('n=>getComputedStyle(n).position')=='sticky'
    jumps.nth(2).click()
    page.wait_for_function("()=>document.querySelectorAll('#v15-page .v111-jump')[2].sectionTarget.getBoundingClientRect().top<innerHeight*.6")
    if width==390: assert toggle.get_attribute('aria-expanded')=='false'
    else: page.wait_for_function("()=>document.querySelectorAll('#v15-page .v111-jump[aria-current=location]').length===1")
    assert not errors,errors
    print('Home directory and section navigation passed',width,flush=True)
    def visit(route):
        page.goto(url.replace('#my-life','#'+route))
        page.wait_for_function('h=>document.body.dataset.page===h',arg=route)
    visit('apps')
    assert q('.ls13-res-grid .ls13-card').count()==12
    q('.ls13-directory-body>button').click()
    assert q('.ls13-res-grid .ls13-card').count()==24
    q('.directory-shortcuts [data-group=housing]').click()
    assert page.url.endswith('#apps-housing')
    visit('words')
    q('.word-search').fill('シキキン')
    assert '敷金' in q('.word-card h4').first.inner_text()
    q('.word-card .bookmark-btn').first.click()
    q('.word-options button').first.click()
    assert q('.word-card').count()==1
    q('.word-card .word-original summary').first.press('Enter')
    assert q('.word-card .word-original p').is_visible()
    q('.word-card .bookmark-btn').first.click()
    assert q('.word-card').count()==0
    q('.word-options button').last.click()
    assert q('.word-card').count()==12
    ev("""()=>{v15State.center.homeSummary=false;v15State.center.layout=['agenda','pins'];
      v15State.pins=['tax-tools','knowledge-arrival','life-rights'];
      v15State.tasks=[{id:'t1',title:'PrivateExample',date:v15Today(),done:false}];v15Save()}""")
    visit('home')
    for h in ['support-4','apps','my-life-tools','knowledge','tools-han']:
        assert q(f'main a[href="#{h}"]:visible').count()==1,h
    assert not q('#personal-glance,.personal-count').count()
    visit('my-life')
    q('.v15-hero button').click()
    q('.lc-dialog input[type=checkbox]').last.check()
    submit()
    assert ev('v15State.center.homeSummary')
    q('.v2330-agenda .lc-item[data-kind=task] button').first.click()
    assert ev('v15State.tasks[0].done')
    q('.v2330-agenda [role=status] button').click()
    assert not ev('v15State.tasks[0].done')
    visit('home')
    assert q('[data-info=todo]').count()==1 and not q('.personal-count').count() and 'PrivateExample' not in q('main').inner_text()
    assert q('#personal-glance a').count()==3
    assert not errors,errors
    print('v1.24.1 homepage privacy, agenda, dictionary and resource navigation passed',width,flush=True)
try:
    with sync_playwright() as pw:
        exe=os.environ.get('CHROMIUM_EXECUTABLE')
        browser=pw.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}))
        for width in (390,1440):
            page=browser.new_page(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce')
            exercise(page,width)
            page.close()
        browser.close()
finally:
    server.shutdown()
