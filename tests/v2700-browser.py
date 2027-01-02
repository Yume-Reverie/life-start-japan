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
    assert q('.local-actions > .v27-guides').is_visible()
    form=q('.local-actions > .v27-schedule form')
    waste=q('.v27-card[data-service=waste]')
    assert waste.locator('a[href="https://xn--38j9d.com/"]').count()==1
    assert not waste.locator('.v27-pickup').count()
    form.locator('input').fill('2096-12-29')
    form.locator('select').last.select_option('7')
    for _ in range(2):
        form.locator('button').click()
    assert ev('v15State.tasks.map(t=>t.date)')==['2096-12-29','2097-01-05','2097-01-12','2097-01-19']
    assert waste.locator('.v27-pickup time').evaluate_all('days=>days.map(d=>d.dateTime)')==['2096-12-29','2097-01-05']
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
    assert not q('.v27-pickup').count()
    print('50 municipalities, search, rollback, privacy, schedules and 6 scenarios passed', flush=True)
    themes=q('#ds-theme-select option').evaluate_all('a=>a.map(n=>n.value)')
    for i,lang in enumerate(['zh-CN','zh-Hant','ja','en','ko','vi','my']):
        p.set_viewport_size(dict(width=320,height=840))
        p.goto(url+lang+'#local-life')
        q('#ds-theme-select').select_option(themes[i % len(themes)])
        if lang=='ja':
            p.locator('#folio-trigger').click();p.locator('#reading-mode').select_option('hira');p.keyboard.press('Escape')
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
        q('.v27-save').click()
        go(p,'home')
        q('#v27-home .v27-jump').first.wait_for()
        assert ev('''()=>{
          const items=[...document.querySelectorAll('#v27-home .v27-jump')];
          return items.length===4 && items[0].offsetTop===items[1].offsetTop &&
            items[2].offsetTop>items[0].offsetTop && items.every(el=>
              el.offsetHeight>=44 && el.scrollWidth<=el.clientWidth+1 &&
              el.getBoundingClientRect().right<=innerWidth &&
              el.querySelector('svg').getBoundingClientRect().right<=el.querySelector('span').getBoundingClientRect().left);
        }'''),lang
        q('#v27-home a').click()
        q('.v27-edit').click()
        q('.v27-clear').click()
        assert not ev('v15State.smart.city'),lang
    print('7 locale and theme pairs, local pages and home shortcuts at 320px passed',flush=True)

def check_navigation(p):
    q = p.locator
    p.set_viewport_size(dict(width=1440,height=900))
    p.goto(url+'zh-CN#life-rights')
    topics = q('.v111-topic > summary')
    topics.first.wait_for()
    assert topics.count() == 8
    assert abs(topics.nth(0).bounding_box()['y'] - topics.nth(1).bounding_box()['y']) < 2
    go(p,'knowledge')
    rows = q('.v15-guide-row')
    total = rows.count()
    q('.journey-filters [data-category=housing]').click()
    assert 0 < rows.count() < total
    q('.journey-search input').fill('no-matching-guide-271')
    q('.journey-empty button').click()
    assert rows.count() == total
    go(p,'life-events')
    tasks = q('.v17-plan-task input')
    tasks.first.uncheck()
    assert f'{tasks.count()-1} / {tasks.count()}' in q('.journey-events .journey-count').inner_text()
    tasks.first.check()
    for width in (1440,390):
        p.set_viewport_size(dict(width=width,height=900))
        go(p,'tools-han')
        reverse = q('.han-v14-reverse')
        assert reverse.locator('.han-v14-search').is_visible()
        reverse.locator('summary').click()
        assert not reverse.locator('.han-v14-search').is_visible()
        go(p,'tools-name')
        assert q('.han-person .han-input input').first.is_visible()
    print('Rights, knowledge, life events and lookup forms passed',flush=True)

def check_verses(p):
    p.set_viewport_size(dict(width=320,height=850))
    q=p.locator
    p.goto(url+'zh-CN#home')
    line=q('#home-verse .verse-line')
    button=q('#home-verse .verse-next')
    line.wait_for()
    assert not q(".hero #privacy").is_visible() and q("#hero-description #home-verse").is_visible()
    assert q('.v1700-personal a[href="#my-life-calendar"],.paper-week>a[href="#my-life-calendar"]').count()==1
    assert p.evaluate("""()=>['2026-02-03T14:59Z','2026-02-03T15:00Z','2026-03-20','2026-07-07',
            '2026-09-01','2026-12-31T14:59Z','2026-12-31T15:00Z']
            .map(t=>{const {season,term,featured}=HomeVerses.calendar(new Date(t));return [season,term,featured]})""")==[
            [3,-1,[]],[0,2,['term2']],[0,5,['graduation','term5']],[1,12,['tanabata','term12']],
            [2,-1,[]],[3,-1,['yearEnd']],[3,-1,['newYear']]]
    assert p.evaluate("""()=>['2027-02-05T14:59Z','2027-02-05T15:00Z','2027-02-07','2026-09-25']
        .map(t=>HomeVerses.calendar(new Date(t)).featured)""")==[[],['lunarYear'],[],['moon']]
    assert p.evaluate("""()=>{
        for(let y=2024;y<=2036;y++){
            const terms=new Set(),holidays=[];
            for(let m=0;m<12;m++)for(let d=1;d<=new Date(Date.UTC(y,m+1,0)).getUTCDate();d++){
                const {term,featured}=HomeVerses.calendar(new Date(Date.UTC(y,m,d)));
                if(term>=0)terms.add(term);
                holidays.push(...featured.filter(k=>k==='moon'||k==='lunarYear'));
            }
            if(terms.size!==24||holidays.join(',')!=='lunarYear,moon')return false;
        }
        return true}""")
    assert p.evaluate("""()=>{const counts=[0,0,0,0,0];
        for(let n=0;n<2000;n++)counts[HomeVerses.headlineIndex(-1,(n+.5)/2000)]++;
        return counts}""")==[100,475,475,475,475]
    assert p.evaluate("""()=>[0,1,2,3,4].every(last=>[0,.05,.4,.8,.99999]
        .every(x=>HomeVerses.headlineIndex(last,x)!==last))""")
    assert q('.verse-work').inner_text()
    title=q('#hero-title').text_content()
    seen={line.text_content()}
    for _ in range(16):
        button.evaluate('b=>b.click()')
        seen.add(line.text_content())
    assert len(seen)==17 and '' not in seen
    selected=line.text_content()
    go(p,'tools')
    go(p,'home')
    assert line.text_content()==selected and q('#hero-title').text_content()==title
    p.reload()
    line.wait_for()
    assert title != q('#hero-title').text_content()
    for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
        p.goto(url+lang+'#home')
        line.wait_for()
        old=line.text_content()
        toggle=q('.verse-original')
        if toggle.count():
            toggle.click()
            assert line.text_content()!=old
            toggle.click()
            assert line.text_content()==old
        button.focus()
        button.press('Enter')
        assert line.text_content() and line.text_content()!=old and button.get_attribute('aria-label')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),lang
    print('Seasonal calendar, rotation, navigation, keyboard and seven locales passed',flush=True)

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
    go(p,'home')
    line=p.locator('#home-verse .verse-line')
    old=line.text_content()
    p.locator('#home-verse .verse-next').click()
    assert old and line.text_content()!=old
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
        check_navigation(p)
        check_verses(p)
        p.close()
        offline(browser,errors)
        browser.close()
        assert not errors,errors
finally:
    server.shutdown()
