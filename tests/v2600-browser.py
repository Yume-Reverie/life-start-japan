"""Procedure guides: routes, page geometry, reminders, regional results and offline recovery."""
import functools, http.server, os, pathlib, threading
from playwright.sync_api import sync_playwright

root=pathlib.Path(__file__).resolve().parents[1]
blocked=threading.Event()
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        if blocked.is_set() and self.path.partition('?')[0]=='/v2600-data.js':
            self.send_error(503)
            return
        super().do_GET()
    def copyfile(self,*args):
        try:super().copyfile(*args)
        except (ConnectionResetError,BrokenPipeError):pass

server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/?lang='
def go(p,slug):
    p.evaluate("""async slug=>{if(location.hash==='#'+slug)return applyRoute();
        await new Promise(done=>{window.addEventListener('hashchange',done,{once:true});location.hash=slug})}""",slug)
def geometry(p,context):
    over=p.evaluate("""()=>[...document.querySelectorAll('.v26 :is(button,a,select,input,summary,dd,h1)')]
      .filter(n=>n.getClientRects().length&&n.getBoundingClientRect().right>innerWidth+2)
      .map(n=>n.outerHTML.slice(0,135))""")
    assert not over,(context,over[:3])
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),context

def run(p):
    q=p.locator
    p.goto(url+'zh-CN#home')
    assert p.evaluate("!V25Data.loaded('database')")
    assert p.evaluate("searchResults('新宿区 国保')[0].key==='db:area-Shinjuku'")
    assert p.evaluate("searchResults('Shinjuku tax')[0].key==='db:area-Shinjuku'")
    assert p.evaluate("!searchResults('住民票').some(r=>r.area)")
    assert p.evaluate("searchResults('课税证明','procedures').some(r=>r.key==='db:assessment')")
    assert not p.evaluate("V25Data.loaded('database')")
    go(p,'life-journey')
    q('.v26-gateway a').first.click()
    q('#v26-search').wait_for()
    assert q('.v26-results>a').count()==33
    assert q('.v26-group-title').count()==q('.v26-tabs button').count()-1
    assert not q('.v26-results>a>small').count()
    q('#v26-search').fill('新宿区 国保')
    assert q('.v26-results .v26-local a[href^="https://www.city.shinjuku.lg.jp/"]').count()==3
    assert 0<q('.v26-results>a').count()<33
    q('#v26-search').fill('横滨')
    assert '横浜市' in q('.v26-results .v26-local').inner_text()
    q('.v26-bar button').click()
    assert not q('.v26-results .v26-local').count()
    assert not q('.v26-tabs').is_visible()
    q('.v26-category').select_option('proof')
    p.set_viewport_size(dict(width=1280,height=840))
    assert q('[data-group=proof]').get_attribute('aria-pressed')=='true'
    q('[data-group=all]').click()
    q('[data-group=proof]').click()
    p.set_viewport_size(dict(width=390,height=840))
    assert q('.v26-category').input_value()=='proof'
    p.wait_for_function("!document.querySelector('.v26-directory aside details[open]')")
    assert q('.v26-results>a').count()==6
    assert not q('.v26-group-title, .v26-results>a>small').count()
    q('#v26-search').fill('非課税')
    q('.v26-results>a[href="#life-db-assessment"]').click()
    q('.v26-plan').wait_for()
    assert '2025' in q('.v26-facts + h2 + p').inner_text()
    q('.v26-jump').click()
    assert q('.v26-plan h2').evaluate('el=>el===document.activeElement')
    q('.v26-plan input[type=checkbox]').first.check()
    assert q('.v26-meter').evaluate('el=>el.value===1 && el.max===el.parentElement.querySelectorAll("input[type=checkbox]").length')
    assert '1 /' in q('.v26-plan [role=status]').first.inner_text()
    day=p.evaluate("v15Shift(v15Today(),8)")
    q('#v26-reminder').fill(day)
    for _ in range(2):q('.v26-plan button').click()
    assert p.evaluate('v15State.tasks.length')==1
    assert day==p.evaluate('v15State.tasks[0].date')
    p.reload()
    q('.v26-plan').wait_for()
    assert p.evaluate('v15State.tasks.length')==1
    q('.v26-plan a').click()
    q('[data-task-state]',has_text='课税及非课税证明').first.wait_for()
    go(p,'local-life')
    q('#v110-pref').select_option('東京都')
    q('#v110-city').fill('新宿区')
    q('#v110-city').blur()
    q('.v26-region .v26-local').wait_for()
    assert q('.v26-region a[href^="https://www.city.shinjuku.lg.jp/"]').count()==3
    q('#v110-city').fill('未知区')
    q('#v110-city').blur()
    assert not q('.v26-region .v26-local').count()
    q('#v1401-global-search').click()
    field=q('#v1401-dialog-query')
    field.fill('横滨 国保')
    field.press('Enter')
    q('[data-scope=procedures]').click()
    q('[data-search-key="db:area-Yokohama"] button').last.click()
    q('.v26-picker .v26-local').wait_for()
    assert '横浜市' in q('.v26-picker .v26-local').inner_text()
    for key in p.evaluate("Object.keys(V26Index.local)"):
        q('.v26-picker select').select_option(key)
        assert q('.v26-picker .v26-links a').count()==3
        assert key.split('|')[1] in q('.v26-picker .v26-local').inner_text()
    go(p,'life-db')
    q('#v26-search').fill('NoSuchRecord_123')
    assert q('.v26-results>a').count()==0
    q('.v26-results .directory-empty button').click()
    assert q('#v26-search').evaluate('el=>el===document.activeElement && !el.value')
    assert q('.v26-results>a').count()==33
    ids=p.evaluate('V26DB.records.map(r=>r.id)')
    assert p.evaluate("""()=>V26DB.records.every(r=>v26Fees[r.fee]&&v26Office[r.office]&&V26_GROUPS[r.group])""")
    total=0
    for w in [320,390,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=900))
        for id in ids:
            go(p,'life-db-'+id)
            assert q('.v26-plan').count()==1,id
            assert q('.v26-source a[href^="https://"]').count()>0,id
            geometry(p,(w,id))
            total+=1
            if w==390:
                route=q('.v26-layout aside section:last-of-type a').last.get_attribute('href')[1:]
                go(p,route)
                assert p.evaluate('page')!='home',(id,route)
    print('Guides, material lists, reminders, filters, all related tool routes and regions passed', total,flush=True)
    themes=p.locator('#ds-theme-select option').evaluate_all('a=>a.map(n=>n.value)')
    for i,lang in enumerate(['zh-CN','zh-Hant','ja','en','ko','vi','my']):
        p.set_viewport_size(dict(width=320,height=840))
        p.goto(url+lang+'#life-db')
        q('#v26-search').wait_for()
        q('#ds-theme-select').select_option(themes[i % len(themes)])
        geometry(p,lang)
        q('.v26-finder summary').focus()
        p.keyboard.press('Enter')
        q('.v26-finder a').first.wait_for()
        geometry(p,lang)
        for id in ids:
            go(p,'life-db-'+id)
            geometry(p,(lang,id))
            assert q('.v26-head h1').inner_text().strip()
            if i>=4:
                texts=p.evaluate('id=>{const r=V26DB.records.find(x=>x.id===id);const idx={ko:3,vi:4,my:5}[activeLocale()];return [r.steps[idx],...r.materials[idx]]}',id)
                assert texts==[q('.v26-facts + h2 + p').inner_text(),*q('.v26-plan label span').all_inner_texts()],(lang,id)
        go(p,'releases')
        def by_version(version):
            return q('.release-entry').filter(has=p.get_by_role('heading',name='v'+version,exact=True,include_hidden=True))
        current=q('.release-entry').first
        assert current.locator('h2').inner_text()=='v'+p.evaluate('LSJ_VERSION')
        assert q('.release-entry .lsj-languages').count()==0
        assert by_version('1.29.2').locator('.release-notes h3').count()==2
        assert by_version('1.29.1').locator('.release-notes h3').count()==3
        assert current.locator('.release-notes h3').count()==5 and current.locator('.release-notes p').count()==5
        assert current.locator('.release-notes h3').first.text_content()==p.evaluate("v26L('预算、日程和防灾分开看|予算・予定・防災を切り替え|Budget, schedule and emergency planning|예산·일정·방재 전환|Ngân sách, lịch và phòng thiên tai|ဘတ်ဂျက်၊ အစီအစဉ်နှင့် ဘေးအန္တရာယ် ကြိုတင်ပြင်ဆင်မှု')")
        assert by_version('2.0.4').locator('.release-notes h3').count()==5
        assert by_version('2.0.4').locator('.release-notes h3').first.text_content()==p.evaluate("v26L('查 Wi-Fi，先看场所公布的网名|施設のWi-Fi案内と参考情報|Wi-Fi details by source|와이파이 정보 출처|Nguồn thông tin Wi-Fi|Wi-Fi အချက်အလက်ရင်းမြစ်')")
        assert by_version('2.0.3').locator('.release-notes h3').count()==8 and by_version('2.0.3').locator('.release-notes p').count()==8
        assert by_version('2.0.3').locator('.release-notes h3').first.text_content()==p.evaluate("v26L('首页先看今天的事|今日の予定をホームから|Daily tasks on the home page|홈에서 보는 오늘의 할 일|Việc hôm nay trên trang chủ|ပင်မစာမျက်နှာမှ နေ့စဉ်ကိစ္စများ')")
        assert by_version('2.0.2').locator('.release-notes h3').count()==5
        assert by_version('2.0.2').locator('.release-notes h3').first.text_content()==p.evaluate('WasteCalendar.title()')
        assert by_version('2.0.1').locator('.release-notes h3').count()==4
        assert by_version('2.0.0').locator('.release-notes h3').count()==6 and by_version('2.0.0').locator('.release-notes p').count()==6
        assert by_version('1.32.1').locator('.release-notes h3 a').count()==7
        assert by_version('1.32.0').locator('.release-notes h3 a').count()==4
        assert by_version('1.31.0').count()==1
        assert by_version('1.31.0').locator('.release-notes h3 a').count()==5
        assert by_version('1.30.3').locator('.release-notes h3').count()==3
        assert by_version('1.30.2').locator('.release-notes h3').count()==3
        assert by_version('1.30.1').locator('.release-notes h3').count()==3
        assert by_version('1.30.0').locator('.release-notes h3').count()==3
        # Inspect earlier releases after opening their year groups.
        assert q('.release-entry:visible').count()==3
        q('.archive-controls button').click()
        assert q('.release-entry:visible').count()==p.evaluate('RELEASES.length')
        notes=by_version('1.29.0').locator('.release-notes')
        assert notes.locator('h3').count()==5 and notes.locator('p').count()==5
        assert 'Kling 4.5 Preview' in notes.inner_text()
        assert by_version('1.26.4').locator('.v26-release>p').first.inner_text().strip()
        assert by_version('1.26.3').locator('a[href^="discover/"]').count()==1
        latest=by_version('1.26.2')
        assert latest.locator('h2').inner_text()=='v1.26.2'
        assert latest.locator('a[href^="about/"]').count()==1
        latest=by_version('1.26.1')
        assert latest.locator('h2').inner_text()=='v1.26.1'
        assert q('.release-entry .lsj-locale-list').count()==0
        assert latest.locator('a[href="#how-to-use"]').count()==1
        latest=by_version('1.26.0')
        assert latest.locator('h2').inner_text()=='v1.26.0'
        assert latest.locator('a[href="#life-db"]').count()==1
        assert latest.locator('.v26-outlook [data-planned-version]').count()==3
        assert q('.v26-outlook').count()==1
        geometry(p,(lang,'releases'))
        if lang=='ja':
            # A ruby-heavy paragraph can grow the grid track even inside the viewport margins.
            q('#folio-trigger').click()
            q('#reading-mode').select_option('hira')
            p.keyboard.press('Escape')
            entry=by_version('1.5.0')
            entry.locator('rt').first.wait_for(state='attached')
            assert entry.evaluate('n=>n.scrollWidth<=n.clientWidth+1'),lang
        q('.archive-controls input').fill('1.28.0')
        assert q('.release-entry:visible').count()==2 and latest.is_visible() and by_version('1.28.0').is_visible()
        q('.archive-controls input').fill('1.25.0')
        assert not latest.is_visible()
        coverage=None
        for route in ['schools','about']:
            go(p,route)
            names=q('.lsj-locale-list').inner_text()
            assert ['缅甸语','緬甸語','ミャンマー語','Burmese','미얀마어','Myanmar','မြန်မာ'][i] in names
            if coverage is not None:
                assert names==coverage
            coverage=names
            geometry(p,(lang,route))
        go(p,'how-to-use')
        assert q('.usage-topic').count()==53
        q('.usage-controls input').fill('PWA')
        assert q('.usage-topic:visible').count()==1
        q('.usage-controls button').click()
        assert q('.usage-topic:visible').count()==53
        q('.usage-guide details').evaluate_all('all=>all.forEach(d=>d.open=true)')
        geometry(p,(lang,'manual'))
        assert q('.usage-steps a:visible').count()==53
        go(p,'disclaimer')
        assert not q('.usage-guide,.v17-usage').count()
        go(p,'extra-tools-calendar')
        q('#ls13-calendar-year').select_option('2027')
        q('#ls13-calendar-month').select_option('3')
        assert q('.ls13-day.saturday').count()==4 and q('.ls13-day.sunday').count()==4
        assert q('.ls13-day.sunday.holiday').count()==1
        colors=[q('.ls13-day'+suffix).first.evaluate('n=>getComputedStyle(n).backgroundColor') for suffix in ['.saturday','.sunday','[data-date="2027-03-01"]']]
        assert len(set(colors))==3,(lang,colors)
        geometry(p,(lang,'calendar'))
    print('All themes and seven locales with all guides at 320px passed',flush=True)

def offline(b,errors):
    c=b.new_context(reduced_motion='reduce')
    p=c.new_page()
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(url+'zh-CN#home')
    p.wait_for_function('!!navigator.serviceWorker.controller',timeout=60000)
    blocked.set()
    go(p,'life-db-copy')
    p.locator('#v15-page button',has_text='重新加载').wait_for()
    blocked.clear()
    p.locator('#v15-page button',has_text='重新加载').click()
    p.locator('.v26-plan').wait_for()
    assert p.evaluate("""async()=>!!await caches.match('v2600-data.js?v='+V26Index.rev)""")
    blocked.set()
    c.set_offline(True)
    p.reload()
    p.locator('.v26-plan').wait_for()
    assert '住民票' in p.locator('.v26 h1').inner_text()
    c.close()
    print('Offline retry and reuse passed',flush=True)

try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
        page=browser.new_page(viewport=dict(width=390,height=840),service_workers='block',reduced_motion='reduce')
        page.set_default_timeout(8500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        run(page)
        page.close()
        offline(browser,errors)
        browser.close()
        assert not errors,errors
finally:
    server.shutdown()
