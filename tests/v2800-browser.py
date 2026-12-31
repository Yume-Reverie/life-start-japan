"""Local-only regression checks for plans and bilingual examples."""
import functools
import http.server
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

root = Path(__file__).resolve().parents[1]
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root)))
url = f'http://127.0.0.1:{server.server_port}/?lang='
threading.Thread(target=server.serve_forever, daemon=True).start()

def check(p):
    q, ev = p.locator, p.evaluate
    p.set_default_timeout(7000)
    p.goto(url+'zh-CN#procedure-planner')
    q('.pp-choices').wait_for()
    assert ev("ProcedurePlan.closed('2027-03-22') && ProcedurePlan.closed('2027-01-01') && !ProcedurePlan.closed('2027-03-23')")
    assert ev("searchResults('朝三暮四').some(x=>x.id==='word-contrast')")
    assert ev("""()=>ProcedurePlan.events.every(s=>{
      const [plan]=ProcedurePlan.normalize([{id:'pl00000',scenes:[s]}]);
      const steps=ProcedurePlan.build(plan);
      return steps.length>0&&steps.every(x=>x.row&&x.row.refs.length&&!x.date);
    })""")
    assert ev("""()=>{const ids=(scenes,answers)=>ProcedurePlan.build(ProcedurePlan.normalize(
        [{id:'pl00000',scenes,answers}])[0]).map(s=>s.id);
      return !ids(['within'],{insurance:'company'}).includes('nhi')
        &&!ids(['graduation'],{status:'student',nextActivity:'study'}).includes('change')
        &&ids(['arrival'],{status:'student'}).includes('student')
        &&ids(['leaving','employment'],{}).includes('yearend')
        &&!ids(['leaving','employment'],{}).includes('unemployment');
    }""")
    for k in ['within','moving','graduation','employment']:
        q(f'.pp-choices input[value={k}]').check()
    assert not q('[value=within]').first.is_checked()
    q('.pp .primary').click()
    fields=q('.pp-form fieldset select')
    for i,value in enumerate(['東京都','練馬区','東京都','練馬区']):
        fields.nth(i).select_option(value)
    q('.pp .primary').click()
    assert '相同' in q('.pp-notice').inner_text()
    fields.nth(2).select_option('神奈川県')
    fields.nth(3).select_option('横浜市')
    for key,day in [('moveDate','2095-03-27'),('startDate','2095-04-01'),('graduationDate','2095-03-22')]:
        q(f'.pp [name={key}]').fill(day)
    q('.pp .primary').click()
    ids=q('.pp-step').evaluate_all('nodes=>nodes.map(n=>n.dataset.step)')
    assert len(ids)==len(set(ids)) and 'change' in ids
    for key,city in [('moveout','練馬区'),('movein','横浜市')]:
        item=q(f'[data-step={key}]')
        assert city in item.locator('summary').inner_text()
        item.locator('summary').click()
        item.locator('[data-loaded]').wait_for()
        assert item.locator('.pp-detail blockquote').inner_text()
    q('[data-step=copy] summary').click()
    q('[data-step=copy] .pp-detail button').click()
    assert not q('[data-step=copy]').count()
    q('.pp-fold summary').click()
    q('.pp-fold button').click()
    assert q('[data-step=copy]').count()==1
    tabs=q('.pp-tabs button')
    tabs.nth(1).click()
    assert q('.pp-pack span').evaluate_all("nodes=>nodes.filter(n=>n.firstChild.textContent==='身份证明').length")==1
    q('.pp-pack input').first.check()
    tabs.nth(3).click()
    first=q('.pp-date').filter(has=q('[value=moveout]'))
    assert first.locator('[type=date]').input_value()=='2095-03-20'
    first.locator('[type=date]').fill('2095-03-19')
    q('.pp-schedule .primary').click()
    first.locator('[type=checkbox]').check()
    q('.pp-schedule .primary').click()
    assert ev('v15State.tasks.length===1&&v15State.tasks[0].date==="2095-03-19"')
    tabs.first.click()
    c=q('[data-step=moveout] input')
    c.check()
    assert ev("v15State.tasks[0].done")
    assert ev("""()=>!!LifeData.validateImport({format:'LifeStart Japan backup',version:2,
      personal:JSON.parse(JSON.stringify(v15State)),site:{done:[]},notebook:[],reading:LifeCenter.readingBackup()}).plans[0].packed.length""")
    p.reload()
    q('.pp-open').click()
    assert c.is_checked()
    ev("window.realSave=v15Save;v15Save=()=>false")
    c.click()
    assert c.is_checked() and ev('v15State.tasks[0].done')
    ev("v15Save=window.realSave")
    q('.pp-body>.pp-row button').nth(1).click()
    q('.pp .primary').click()
    q('input[name=moveDate]').fill('2095-03-28')
    p.once('dialog',lambda d:d.accept())
    q('.pp .primary').click()
    assert c.is_checked() and ev('v15State.tasks[0].date==="2095-03-19"')
    p.goto(url+'zh-CN#my-life')
    q('.pp-mini a').last.click()
    assert c.is_checked()
    q('.pp-body>.pp-row button').first.click()
    q('.pp-list .pp-row button').first.click()
    q('.pp-fold summary').click()
    q('.pp-fold .pp-row button').first.click()
    p.once('dialog',lambda d:d.accept())
    q('.pp-list .pp-row button').last.click()
    assert ev('!v15State.plans.length&&!v15State.tasks.length')
    print('Six routes, office matching, deduplication, calendar, storage rollback, backup and lifecycle passed',flush=True)
    for path in ['favorites','my-life-settings','smart-life','policy-updates','life-db','service-compare','surname-rankings']:
        p.goto(url+'zh-CN#'+path)
        active=q(f'.v1700-subnav:visible a[href="#{path}"][aria-current]')
        active.wait_for()
        if path in ('favorites','my-life-settings','smart-life'):
            assert active.evaluate("n=>getComputedStyle(n.closest('nav')).flexDirection")=='column'
    p.goto(url+'zh-CN#life-check')
    fields=q('.v1400-form select')
    fields.nth(0).select_option('student')
    fields.nth(1).select_option('before')
    fields.nth(2).select_option('money')
    q('.v1400-form button').click()
    assert q('.v1400-task input:checked').count()==1
    q('.arrival-inputs input').first.fill('530000')
    q('.arrival-inputs input').last.fill('100000')
    assert '630,000' in q('.arrival-body output').inner_text()
    assert q('.arrival-links a[href="#tools-budget"]').is_visible()
    q('.v1400-related a[href="#planner"]').click()
    q('#journey-roadmap .arrival-links a').first.wait_for()
    assert q('#profile-form [name=stage]').input_value()=='before'
    q('#journey-roadmap summary').click()
    assert '630,000' in q('#journey-roadmap output').inner_text()
    print('Personal and topic navigation, estimate and roadmap handoff passed',flush=True)
    themes=q('#ds-theme-select option').evaluate_all('a=>a.map(n=>n.value)')
    def geometry(where):
        assert ev("""()=>document.documentElement.scrollWidth<=innerWidth+2 &&
          [...document.querySelectorAll('.pp :is(button,label,summary,select,input,blockquote)')].every(n=>!n.getClientRects().length||n.getBoundingClientRect().right<=innerWidth+2)"""),where
    for i,lang in enumerate(['zh-CN','zh-Hant','ja','en','ko','vi','my']):
        p.set_viewport_size({'width':320,'height':810})
        p.goto(url+lang+'#procedure-planner')
        q('#ds-theme-select').select_option(themes[i % len(themes)])
        q('.pp-choices').wait_for()
        if lang=='ja':
            q('#folio-trigger').click()
            q('#reading-mode').select_option('hira')
            assert q('#reading-mode').input_value()=='hira'
            p.keyboard.press('Escape')
        geometry((lang,'choices'))
        for k in ['moving','graduation','employment']:
            q(f'.pp-choices input[value={k}]').check()
        q('.pp .primary').click()
        geometry((lang,'fields'))
        q('.pp .primary').click()
        for j in range(4):
            tabs.nth(j).click()
            if j in [0,2]:
                q('.pp-step summary').first.click()
            geometry((lang,j))
        ev('v15State.plans=[];v15Save()')
        p.goto(url+lang+'#word-contrast')
        q('.wc-entry').first.wait_for()
        assert q('.wc-entry').count()==16 and ev('WordContrast.count')==100
        q('.wc-bar select').select_option('2')
        assert q('.wc-entry').count()==12
        geometry((lang,'idioms'))
        search=q('.wc-bar input')
        for query in ['一刀兩斷','yidaoliangduan','イットウリョウダン']:
            search.fill(query)
            assert q('.wc-entry').count()==1,query
            assert q('.wc-sides blockquote').count()==2
            geometry((lang,query))
        search.fill('zzzzz')
        assert q('.wc-entry').count()==0
        q('.wc-list button').click()
        assert q('.wc-entry').count()==16
        assert q('.wc-entry').first.locator('strong').first.text_content()=='勉强'
    print('Seven locale/theme pairs at 320px, idiom filtering, kana, pinyin and script matching passed')

def combined(p):
    q, ev = p.locator, p.evaluate
    p.set_viewport_size({'width': 390, 'height': 844})
    p.goto(url+'zh-CN#life-journey')
    entry=q('.v1700-head a[href="#arrival-prep"]')
    assert entry.inner_text().startswith('来日准备') and 44 <= entry.bounding_box()['height'] < 55
    entry.click()
    q('.ap-head').wait_for()
    p.goto(url+'zh-CN#procedure-planner')
    q('.pp-choices').wait_for()
    assert q('.pp-topic').count()==7 and q('.pp-topic input').count()==26
    assert ev("""()=>{
      const [old]=ProcedurePlan.normalize([{id:'pl00000',scenes:['moving']}]);
      const personal={...v15State,plans:[old]};delete personal.contrast;
      const backup={format:'LifeStart Japan backup',version:2,personal,site:{done:[]},notebook:[],reading:LifeCenter.readingBackup()};
      return !('reviewDate' in old.answers) && LifeData.validateImport(backup).plans.length===1;
    }""")
    q('[name=scenarioPreset]').select_option('schoolchange student')
    q('.pp-drawer summary').first.click()
    assert q('[value=schoolchange]').first.is_checked()
    for k in ['copy','change','renew','permission','student']:
        option=q('.pp-topic input[value='+k+']')
        option.evaluate('x=>x.closest("details").open=true')
        option.check()
    q('.pp .primary').click()
    q('[name=reviewDate]').fill('2091-02-13')
    q('.pp .primary').click()
    assert q('[data-step=student]').count()==1
    assert '2091-02-13' in q('[data-step=renew] time').inner_text()
    tabs=q('.pp-tabs button')
    tabs.nth(2).click()
    q('.pp-counter summary').first.click()
    assert q('.pp-counter blockquote:visible').first.inner_text()
    tabs.nth(1).click()
    count=q('.pp-pack:visible').count()
    q('.pp-panel select').select_option(index=1)
    assert 0<q('.pp-pack:visible').count()<count
    q('.pp-body>.pp-row button').first.click()
    q('.pp-body>button').click()
    q('.pp-material input').first.check()
    assert ev('v15State.plans[0].packed.length===1')
    p.goto(url+'zh-CN#word-contrast')
    q('.wc .pp-tabs button').last.click()
    assert q('.wc-abbr').count()==100
    q('.wc-bar input').fill('スマホ')
    assert '智能手机' in q('.wc-abbr').inner_text()
    q('.wc .pp-tabs button').first.click()
    q('.wc-more').click()
    assert q('.wc-entry').count()==32
    q('.wc-bar input').fill('大家')
    assert '房东' in q('.wc-sides').first.inner_text()
    q('.wc-tip summary').first.click()
    assert 'みんな' in q('.wc-tip').first.inner_text()
    q('.wc-actions button').first.click()
    p.reload()
    q('.wc-controls button').nth(1).click()
    assert q('.wc-entry').count()==1
    assert ev("""()=>LifeData.validateImport({format:'LifeStart Japan backup',version:2,
        personal:structuredClone(v15State),site:{done:[]},notebook:[],reading:LifeCenter.readingBackup()}).contrast[0]==='大家'""")
    q('.wc-controls button').last.click()
    q('.wc-question button').first.click()
    q('.wc-result .primary').click()
    q('.wc-controls button').last.click()
    q('.wc-actions a').first.click()
    p.wait_for_function("()=>hanMem.char==='大家'")
    print('Arrival link, 26 topics, old backup, office filters, Japanese cards, saved words and practice passed')


try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
        page=browser.new_page(service_workers='block',reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        check(page)
        combined(page)
        browser.close()
        assert not errors,errors
finally:
    server.shutdown()
