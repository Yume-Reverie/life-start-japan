"""Smart search, mobile layout, deferred loading and offline regression."""
import http.server, os, pathlib, threading, functools
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[1]
deny_bundles = threading.Event()
denied = []

class Quiet(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.path.partition('?')[0]
        if deny_bundles.is_set() and path in {
            '/v2100-poems.js', '/v2300-textbooks.js', '/v2500-verses.js', '/v2500-readings.js', '/v2820-vocabulary.js'
        }:
            denied.append(path)
            self.send_error(503, 'Dataset unavailable during offline test')
            return
        super().do_GET()
    def log_message(self, *args): pass
    def copyfile(self, *args):
        try: super().copyfile(*args)
        except (ConnectionResetError, BrokenPipeError): pass

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/?lang='

def submit(p, query):
    p.locator('#v1401-global-search').click()
    field = p.locator('#v1401-dialog-query')
    field.fill(query)
    field.press('Enter')
    p.locator('.v25-tabs').wait_for()
    assert p.locator('.v141-search-input').input_value() == query

def no_overflow(p):
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
    assert p.evaluate("""()=>[...document.querySelectorAll('#search-page :is(button,a,h3,p)')].every(n=>
        !n.getClientRects().length||n.getBoundingClientRect().right<=innerWidth+2)""")

def layout(p):
    p.goto(base+'zh-CN#home')
    themes = p.locator('#ds-theme-select option').evaluate_all('els=>els.map(e=>e.value)')
    for w in (320,390,1440):
        p.set_viewport_size(dict(width=w,height=860))
        for theme in themes:
            p.locator('#ds-theme-select').select_option(theme)
            p.wait_for_function("""()=>document.querySelectorAll('.tool-shelf .ds-section-title').length===2 &&
                document.querySelector('.v141-hub .ls13-hub-title a')?.offsetWidth>0""")
            p.wait_for_function("""()=>[...document.querySelectorAll('.tool-shelf .ds-section-title,.v141-hub .ls13-hub-title')].every(h=>{
                const link=h.querySelector('a'),title=h.querySelector('h2');
                if(!link||!title)return false;
                const a=link.getBoundingClientRect(),b=title.getBoundingClientRect();
                return parseFloat(getComputedStyle(link).fontWeight)>=500&&a.left>=b.right-1&&Math.abs(a.top+a.height/2-b.top-b.height/2)<3
            })""",timeout=3000)
            if w<440 and theme=='washi':
                assert p.evaluate("parseFloat(getComputedStyle(document.querySelector('main .hero'),':after').height)<=innerWidth*.49")
        p.goto(base+'zh-CN#my-life')
        p.locator('.v15-hero button').first.click()
        rows=p.locator('.lc-sort .lc-row')
        assert rows.count()==5
        assert rows.evaluate_all("""els=>els.every(e=>{
          const [box,text,up,down]=[...e.querySelectorAll('input,span,button')].map(n=>n.getBoundingClientRect());
          return box.width===20&&box.right<text.left&&text.width>90&&text.height<34&&text.right<up.left&&up.right<down.left&&down.width>=44;
        })"""),w
        p.keyboard.press('Escape')
        p.goto(base+'zh-CN#home')
    p.locator('#ds-theme-select').select_option('washi')
    assert p.evaluate("!['lines','poetry','books'].some(V25Data.loaded)")
    print('Home link typography and overview geometry passed',len(themes),'themes',flush=True)

def search(p):
    p.set_viewport_size(dict(width=360,height=820))
    rows=p.evaluate("""()=>['续签','續簽','ビザ更新','ＶＩＳＡ renewal','비자 갱신','gia han visa','ဗီဇာသက်တမ်းတိုး']
      .map(q=>searchResults(q)[0]?.key)""")
    assert rows==['task:renew']*7,rows
    assert p.evaluate("""()=>V25_TOPICS.every(([ids,names])=>{
      const dest=ids.split(' '),keys=searchResults(names.split('|')[0]).map(r=>r.key);
      return dest.every(k=>keys.includes(k));
    })""")
    assert p.evaluate("searchResults('シキキン')[0].key==='word:敷金'")
    assert p.evaluate("searchResults('静夜思')[0].key==='poem:quiet-night'")
    assert p.evaluate("searchResults('七年级 语文')[0].key==='textbook:7-upper-chinese-pep'")
    assert p.evaluate("searchResults('日程')[0].key==='center:my-life-calendar'")
    assert p.evaluate("!['lines','poetry','books'].some(V25Data.loaded)")
    for lang in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
        p.goto(base+lang+'#home')
        submit(p,'visa renewal')
        assert not p.evaluate("V25Data.loaded('lines')")
        no_overflow(p)
        assert p.locator('.v25-related button').count()>=2
        p.locator('#search-page [data-scope=tools]').click()
        assert not p.locator('.v25-related').is_visible()
        assert p.locator('[data-search-key="tool:extra-renewal"]').is_visible()
        p.locator('#search-page [data-scope=all]').click()
        assert p.locator('[data-search-key="task:renew"]').is_visible()
    p.goto(base+'zh-CN#home')
    submit(p,'〒１００－０００１')
    postal=p.locator('[data-search-key="lookup:postal"]')
    postal.get_by_text('千代田区',exact=False).wait_for()
    postal.locator('button').last.click()
    p.locator('#ls13-tool-postal .ls13-result',has_text='千代田区').wait_for()
    panel=p.locator('#ls13-tool-postal')
    code=panel.locator('.post-search input')
    assert code.input_value()=='100-0001'
    code.fill('100')
    code.press('Enter')
    assert code.get_attribute('aria-invalid')=='true' and not panel.locator('.post-address button').count()
    code.fill('〒１００－０００１')
    code.press('Enter')
    panel.locator('.post-address button').wait_for()
    panel.locator('.post-import summary').click()
    csv=panel.locator('input[type=file]')
    sample='00000,100,1000001,,,,東京都,千代田区,甲区画\n00000,100,1000001,,,,東京都,千代田区,乙区画'
    csv.set_input_files(dict(name='sample.csv',mimeType='text/csv',buffer=sample.encode()))
    panel.locator('.post-address button').nth(1).wait_for()
    assert panel.locator('.post-address').count()==2
    no_overflow(p)
    csv.set_input_files(dict(name='error.csv',mimeType='text/csv',buffer=b'no rows'))
    panel.locator('.post-import .post-status',has_text='UTF-8').wait_for()
    assert panel.locator('.post-address').count()==2
    panel.locator('.post-import button').click()
    panel.locator('.post-address',has_text='千代田区 千代田').wait_for()
    submit(p,'夢')
    p.locator('[data-search-key="lookup:han"] button').last.click()
    p.locator('.han-batch-glyph').first.wait_for()
    assert p.locator('.han-input input').first.input_value()=='夢'
    p.reload()
    submit(p,'房东不退押金怎么办')
    p.locator('.v172-problem-card').first.wait_for()
    no_overflow(p)
    for query in ['续签','七年级 语文','床前明月光']:
        field=p.locator('.v141-search-input')
        field.fill(query)
        field.press('Enter')
        no_overflow(p)
    poem=p.locator('[data-search-key="poem:quiet-night"]')
    poem.wait_for()
    assert p.evaluate("!V25Data.loaded('books')&&!V25Data.loaded('poetry')")
    poem.locator('button').last.click()
    p.locator('.v2100-title h2').wait_for()
    assert p.locator('.v2100-title h2').inner_text()=='静夜思'
    submit(p,'七年级 语文')
    p.locator('[data-search-key="textbook:7-upper-chinese-pep"] button').last.click()
    p.locator('.v2300-book-detail[open]').wait_for()
    assert p.evaluate("V25Data.loaded('books')")
    print('Multilingual queries, related links, filters, search and deep links passed',flush=True)

def offline(browser, errors):
    context=browser.new_context(viewport=dict(width=390,height=860))
    p=context.new_page()
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'zh-CN#home')
    p.wait_for_function('!!navigator.serviceWorker.controller',timeout=60000)
    cached=r"""async()=> (await Promise.all((await caches.keys()).map(async n=>(await (await caches.open(n)).keys())
        .filter(r=>/v(2100-poems|2300-textbooks|2500-verses|2500-readings|2820-vocabulary)\.js/.test(r.url)).map(r=>r.url)))).flat()"""
    assert not p.evaluate(cached)
    # Browser offline emulation may leave the worker connected to localhost.
    # Fail the first request at the origin and verify the actual failure before retrying.
    deny_bundles.set()
    p.evaluate("location.hash='classical-poetry'")
    retry=p.locator('#v15-page button',has_text='重新加载')
    retry.wait_for()
    assert '/v2100-poems.js' in denied and not p.evaluate(cached), denied
    denied.clear()
    deny_bundles.clear()
    retry.click()
    p.locator('.v2100-detail').wait_for()
    p.evaluate("()=>Promise.all([V25Data.load('lines'),V25Data.load('lines'),V25Data.load('books')])")
    assert len(p.evaluate(cached))==3
    if p.evaluate('!!globalThis.LSJ_READING_REV'):
        p.select_option('#locale-select','ja')
        p.locator('#folio-trigger').click();p.locator('#reading-mode').select_option('hira');p.keyboard.press('Escape')
        p.wait_for_function("V25Data.loaded('readings')")
        assert len(p.evaluate(cached))==4
        p.locator('#folio-trigger').click();p.locator('#reading-mode').select_option('off');p.keyboard.press('Escape')
        p.select_option('#locale-select','zh')
    assert p.evaluate("!V25Data.loaded('contrast') && searchResults('スマホ').some(x=>x.id==='word-contrast')")
    deny_bundles.set()
    p.evaluate("location.hash='word-contrast'")
    retry.wait_for()
    assert '/v2820-vocabulary.js' in denied
    denied.clear()
    deny_bundles.clear()
    retry.click()
    p.locator('.wc-entry').first.wait_for()
    assert any('v2820-vocabulary.js?v=' in r for r in p.evaluate(cached))
    p.evaluate("location.hash='classical-poetry'")
    p.locator('.v2100-detail').wait_for()
    # Turn off the browser network and also refuse all origin bundle requests.
    deny_bundles.set()
    context.set_offline(True)
    p.reload()
    p.locator('.v2100-detail').wait_for()
    submit(p,'床前明月光')
    p.locator('[data-search-key="poem:quiet-night"]').wait_for()
    p.goto(base+'zh-CN#textbook-library')
    p.locator('.v2300-book').first.wait_for()
    p.goto(base+'zh-CN#word-contrast')
    p.locator('.wc-entry').first.wait_for()
    p.locator('.wc .pp-tabs button').last.click()
    assert p.locator('.wc-abbr').count()==100
    assert not denied, denied
    context.close()
    print('Deferred downloads, first-use retry and offline reopening passed',flush=True)

try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
        p=browser.new_page(service_workers='block',reduced_motion='reduce')
        p.set_default_timeout(9500)
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        layout(p)
        search(p)
        p.close()
        offline(browser,errors)
        browser.close()
        assert not errors,errors
finally:
    server.shutdown()
