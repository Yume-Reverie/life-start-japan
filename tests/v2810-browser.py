"""Run after generating the site data and localized pages."""
import functools
import http.server
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_):
        pass

root=Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/?lang='

def check(p):
    q,ev=p.locator,p.evaluate
    p.set_default_timeout(6500)
    p.goto(url+'zh-CN#home')
    q('#flower-intro').wait_for()
    q('.front-other summary').press('Enter')
    assert q('.v141-small-category:visible').count()==15
    assert not q('#flower-intro').count()
    ev("localStorage.removeItem('lsj-flower-intro')")
    p.goto(url+'ja#home')
    q('#flower-intro').wait_for()
    p.keyboard.press('Escape')
    p.reload()
    assert not q('#flower-intro').count()
    p.goto(url+'en#home')
    assert not q('#flower-intro').count()
    ev("localStorage.removeItem('lsj-flower-intro')")
    p.emulate_media(reduced_motion='reduce')
    p.goto(url+'ja#home')
    assert not q('#flower-intro').count()
    p.emulate_media(reduced_motion='no-preference')
    p.goto(url+'zh-CN#arrival-prep')
    assert not q('#flower-intro').count()
    assert ev("searchResults('行李清单').some(x=>x.id==='arrival-prep')")
    assert ev("Object.values(ArrivalText).every(s=>s.split('|').length===6)")
    assert q('.ap-stage').count()==8
    q('.ap-date input').fill('2096-08-31')
    assert q('.ap-stage time').first.text_content()=='2096-02-29'
    q('.ap-stage').first.locator('.ap-task button').first.click()
    assert ev("v15State.tasks[0].date==='2096-02-29'")
    q('.ap-date input').fill('2096-09-30')
    assert ev("v15State.tasks.length===1&&v15State.tasks[0].date==='2096-02-29'")
    def tab(k):q('.ap-switch[data-tab='+k+']').click()
    def field(k):return q('.ap [name='+k+']')
    tab('money')
    for k,n in dict(tuition=400000,dormFee=10000,dormRent=40000,foodCost=30000,buffer=20000,advance=10000,rate=5).items():
        field(k).fill(str(n))
    assert q('.ap-big').text_content()=='¥500,000'
    assert '25,000' in q('.ap-totals').inner_text()
    assert q('.ap-sum strong').all_inner_texts()==['¥410,000','¥70,000','¥20,000','¥70,000']
    field('stay').select_option('private')
    field('rent').fill('60000')
    assert q('.ap-big').text_content()=='¥510,000'
    field('rent').fill('-1')
    assert not q('.ap-big').count()
    field('rent').fill('60000')
    tab('pack')
    field('region').select_option('north')
    field('season').select_option('winter')
    field('boots').select_option('ready')
    field('bath').select_option('skip')
    p.reload()
    tab('pack')
    assert field('boots').input_value()=='ready' and field('bath').input_value()=='skip'
    assert field('stay').input_value()=='private'
    assert ev("""()=>LifeData.validateImport({format:'LifeStart Japan backup',version:2,
      personal:JSON.parse(JSON.stringify(v15State)),site:{done:[]},notebook:[],reading:LifeCenter.readingBackup()}).arrival.items.boots==='ready'""")
    field('season').select_option('summer')
    assert not field('boots').count()
    tab('money')
    assert field('rent').input_value()==''
    p.goto(url+'zh-CN#tools-han')
    q('.jp-readings summary').click()
    q('.jp-reading').first.wait_for()
    assert q('.jp-reading').count()==32
    for query in ['辻','ツジ','tsuji','shí']:
        q('.jp-readings input').fill(query)
        assert '辻' in q('.jp-list').inner_text()
    q('.jp-reading').first.click()
    q('.jp-note').first.wait_for()
    assert 'shí' in q('.jp-note').first.inner_text()
    assert ev("searchResults('日制汉字').length>0")
    print('Opening, checklist, backup, calendar, budget and kanji readings passed',flush=True)
    p.emulate_media(reduced_motion='reduce')
    for i,lang in enumerate(['zh-CN','zh-Hant','ja','en','ko','vi','my']):
        p.goto(url+lang+'#arrival-prep')
        themes=q('#ds-theme-select option').evaluate_all('a=>a.map(n=>n.value)')
        q('#ds-theme-select').select_option(themes[i % len(themes)])
        for width in [320,390,768,1024,1440]:
            p.set_viewport_size({'width':width,'height':850})
            for k in ['timeline','money','pack']:
                tab(k)
                assert ev("document.documentElement.scrollWidth<=innerWidth+2"),(lang,width,k)
            if width<=390:
                assert ev("""()=>[...document.querySelectorAll('#mobile-dock a')].every(a=>{
                  const s=getComputedStyle(a.querySelector('svg'));
                  return s.fill==='none'&&s.stroke===getComputedStyle(a).color})"""),lang
    print('7 locale/theme pairs, 5 screen widths and dock colors passed')

try:
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
        page=b.new_page(service_workers='block',viewport={'width':390,'height':850})
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        check(page)
        b.close()
        assert not errors,errors
finally:
    server.shutdown()
