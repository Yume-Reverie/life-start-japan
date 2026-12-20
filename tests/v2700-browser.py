"""Local profiles, postcode privacy, saved area, calendar, guide model and offline fallback."""
import functools, hashlib, http.server, os, pathlib, threading
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parents[1]
blocked = threading.Event()
requests = []

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        requests.append(self.path)
        if blocked.is_set() and self.path.startswith('/v2700-data.js?'):
            self.send_error(503)
            return
        super().do_GET()

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (ConnectionResetError, BrokenPipeError):
            pass

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 100

server = Server(('127.0.0.1', 0), functools.partial(Handler, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/?lang='

def go(p, slug):
    p.evaluate("""async slug=>{if(location.hash==='#'+slug)return applyRoute();
      await new Promise(done=>{window.addEventListener('hashchange',done,{once:true});location.hash=slug})}""", slug)

def choose(p, value):
    p.locator('#v27-find').fill(value)
    p.locator('.v27-picks button').first.click()

def check(p):
    q, ev = p.locator, p.evaluate
    p.goto(url+'zh-CN#home')
    assert ev("!V25Data.loaded('city') && !V25Data.loaded('database')")
    assert ev("searchResults('横滨 垃圾')[0].cityCode==='141003'")
    ev("showEntry(searchResults('横滨 垃圾')[0])")
    q('.v27-office').wait_for()
    assert q('#v110-city').input_value()=='横浜市'
    assert not ev('v15State.smart.city')
    assert ev('V27Index.rev')==hashlib.sha256((root/'v2700-data.js').read_bytes()).hexdigest()[:16]
    assert ev("""()=>V27Index.rows.length===50 && new Set(V27Index.rows.map(r=>r.code)).size===50 &&
      V27Index.rows.every(r=>{
        const d=V27Data.details[r.code], office=new URL(d.url);
        return d.address && d.tel && d.hours && V27Data.support[r.pref] &&
          ['waste','bulk','calendar','disaster'].every(k=>d.links[k]) &&
          Object.values(d.links).every(u=>u.startsWith('https://')&&new URL(u).hostname===office.hostname)
      })""")
    assert ev("""()=>{const ps=$('v110-pref'),ci=$('v110-city');
      return V27Index.rows.filter(r=>{
        ps.value=r.pref;ps.onchange();ci.value=r.city;ci.onchange();
        return ![...$('v17-cities').options].some(o=>o.value===r.city);
      }).map(r=>r.city)}""")==[]
    choose(p,'Nerima')
    q('.v27-office').wait_for()
    assert '¥300' in q('.v27-fee').inner_text()
    assert ev("()=>{const links=new Set([...document.querySelectorAll('.v27 a')].map(a=>a.href));return ![...document.querySelectorAll('.v27-more .v110-service-card')].some(a=>links.has(a.href))}")
    q('.v27-more summary').click()
    assert q('.v27-more [data-service=family]').is_visible()
    q('#v110-city').fill('武蔵野市')
    q('#v110-city').blur()
    assert q('.v110-service-card').count()==8 and not q('.v27-office').count()
    choose(p,'１６０－０００１')
    assert q('#v110-city').input_value()=='新宿区'
    assert '/assets/postal/160.json' in requests and not any('1600001' in x for x in requests)
    q('.v27-save').click()
    assert ev('v15State.smart.city')=='新宿区'
    assert q('.v27-selector').is_hidden()
    assert not ev("V25Data.loaded('database')")
    assert ev("['moving','within','arrival','graduation','employment','leaving'].filter(s=>V27Plan.draft(s,'','').steps.some(t=>t.id==='pension'))")==['leaving']
    for scenario in ['moving','within','arrival','graduation','employment','leaving']:
        q('.v27-guides select').select_option(scenario)
        assert ev("""async s=>{
          const x=await V27Plan.prepare(s,'東京都','新宿区');
          return x.questions.length && x.steps.every(t=>t.guide.materials.length===6 &&
            t.guide.id===t.id && t.areaCode===(t.id==='moveout'?null:'131041') && t.needsConfirmation)
        }""",scenario)
    form=q('.v27-schedule form')
    form.locator('input').fill('2096-12-29')
    form.locator('select').last.select_option('7')
    for _ in range(2):
        form.locator('button').click()
    assert ev('v15State.tasks.map(t=>t.date)')==['2096-12-29','2097-01-05','2097-01-12','2097-01-19']
    ev('window.oldSave=v15Save;v15Save=()=>false')
    form.locator('input').fill('2097-02-01')
    form.locator('button').click()
    assert ev('v15State.tasks.length')==4
    q('.v27-edit').click()
    choose(p,'Shibuya')
    q('.v27-save').click()
    assert ev('v15State.smart.city')=='新宿区'
    ev('v15Save=window.oldSave')
    go(p,'home')
    q('#v27-home a').wait_for()
    assert '新宿区' not in q('#v27-home').inner_text()
    ev('v15State.center.homeSummary=true;v15Save()')
    go(p,'my-life')
    assert '新宿区' in q('#v15-page .v27-shortcut').inner_text()
    go(p,'home')
    assert '新宿区' in q('#v27-home').inner_text()
    for i,k in enumerate(['waste','health','guides','schedule']):
        q('#v27-home .v27-jump').nth(i).click()
        p.wait_for_function("k=>document.activeElement.dataset.service===k",arg=k)
        go(p,'home')
    q('#v27-home a').click()
    q('.v27-office').wait_for()
    p.reload()
    q('.v27-office').wait_for()
    assert ev('v15State.tasks.length')==4
    q('.v27-edit').click()
    choose(p,'Shibuya')
    q('.v27-edit').click()
    assert q('.v110-region-header .v27-edit').is_visible()
    assert q('#v110-city').input_value()=='新宿区' and not q('#v27-find').is_visible()
    q('.v27-edit').click()
    q('.v27-clear').click()
    assert ev('!v15State.smart.city && v15State.tasks.length===4')
    choose(p,'5300001')
    assert q('#v110-city').input_value()=='大阪市北区'
    q('.v27-office').wait_for()
    assert '大阪市役所' in q('.v27-office').inner_text()
    print('50 municipalities, search, rollback, privacy, schedules and 6 scenarios passed', flush=True)
    themes=q('#ds-theme-select option').evaluate_all('a=>a.map(n=>n.value)')
    for i,lang in enumerate(['zh-CN','zh-Hant','ja','en','ko','vi','my']):
        p.set_viewport_size(dict(width=320,height=840))
        p.goto(url+lang+'#local-life')
        q('#ds-theme-select').select_option(themes[i])
        if lang=='ja':
            q('#reading-mode').select_option('hira')
        assert ev("document.querySelector('.v27-preset').offsetWidth < document.querySelector('.v27-presets').offsetWidth/2"),lang
        assert ev("document.querySelector('.v27-selector .v27-find button').getBoundingClientRect().left >= document.querySelector('#v27-find').getBoundingClientRect().right"),lang
        choose(p,'しんじゅく')
        q('.v27-office').wait_for()
        assert len(q('.v27-card').all())==5
        over=ev("""()=>[...document.querySelectorAll('.v27 :is(button,a,select,input),.v27-selector button')]
          .filter(n=>n.getBoundingClientRect().right>innerWidth+2)
          .map(n=>n.outerHTML.slice(0,120))""")
        assert not over,(lang,over)
        assert ev('document.documentElement.scrollWidth<=innerWidth+2'),lang
    print('7 locale and theme pairs at 320px passed',flush=True)

def offline(browser, errors):
    c=browser.new_context(reduced_motion='reduce')
    p=c.new_page()
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(url+'zh-CN#local-life')
    p.wait_for_function('!!navigator.serviceWorker.controller',timeout=60000)
    blocked.set()
    choose(p,'新宿区')
    p.locator('.v27 > button').wait_for(timeout=9000)
    blocked.clear()
    p.locator('.v27 > button').click()
    p.locator('.v27-office').wait_for()
    p.locator('.v27-save').click()
    assert p.evaluate("async()=>!!await caches.match('v2700-data.js?v='+V27Index.rev)")
    c.set_offline(True)
    p.reload()
    p.locator('.v27-office').wait_for(timeout=9000)
    assert '新宿区役所' in p.locator('.v27-office').inner_text()
    c.close()
    print('Offline retry and local profile reuse passed',flush=True)

try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
        p=browser.new_page(viewport=dict(width=1440,height=900),service_workers='block',reduced_motion='reduce')
        p.set_default_timeout(8500)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        check(p)
        p.close()
        offline(browser,errors)
        browser.close()
        assert not errors,errors
finally:
    server.shutdown()
