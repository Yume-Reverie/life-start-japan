"""Check local records and the 2.0 desks in an isolated browser context."""
import functools
import http.server
import os
import pathlib
import threading

from playwright.sync_api import expect, sync_playwright


class Local(http.server.ThreadingHTTPServer):
    request_queue_size = 128


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(page, base):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(6000)
    q = page.locator

    page.goto(base+'?lang=zh-CN#my-life-tasks')
    q('.task-date').nth(1).click()
    assert q('#v1700-tasks input[type=date]').input_value()==page.evaluate("v15Shift(v15Today(),1)")
    q('#v1700-tasks input').first.fill('First record')
    q('#v1700-tasks button[type=submit]').click()
    expect(q('.task-progress')).to_have_attribute('max', '1')
    # The second tab starts from the same snapshot. No later navigation or
    # background save in that tab may discard an edit made in the first.
    other=page.context.new_page()
    other.goto(base+'?lang=zh-CN#my-life-tasks')
    other.wait_for_selector('.task-date')
    q('.v15-task input').first.check()
    assert not other.evaluate('v15Save()')
    expect(other.locator('#record-alert')).to_be_visible()
    assert other.evaluate('JSON.parse(localStorage.getItem(V15_KEY)).tasks[0].done')
    other.close()
    page.evaluate("location.hash='my-life-settings'")
    page.on('dialog',lambda d:d.accept())
    q('#v220-backup .v220-danger').wait_for()
    page.evaluate("""()=>{
      const set=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){
        if(k===V15_KEY)throw new DOMException('Full','QuotaExceededError');
        return set.call(this,k,v);
      };
      window.resumeStorage=()=>Storage.prototype.setItem=set;
    }""")
    q('#v220-backup .v220-danger').click()
    assert page.evaluate("v15State.tasks.length===1 && JSON.parse(localStorage.getItem(V15_KEY)).tasks.length===1")
    assert page.evaluate("""()=>{
      const before=localStorage.getItem(KEY);
      try{LifeRecords.commit([[KEY,'{"stage":"test"}'],[V15_KEY,'{}']]);}
      catch(e){return e.name==='QuotaExceededError' && before===localStorage.getItem(KEY);}
      return false;
    }""")
    page.evaluate("resumeStorage();v15Save()")
    expect(q('#record-alert')).to_have_count(0)
    page.evaluate("location.hash='life-journey'")
    q('.route-options button').nth(1).click()
    expect(q('.route-links a').first).to_have_attribute('href','#life-db-moveout')
    print('Calendar, conflict, quota, rollback and moving links passed',flush=True)
    for i,lang in enumerate(['zh-CN','zh-Hant','ja','en','ko','vi','my']):
        page.goto(base+'?lang='+lang+'#language-learning')
        expect(q('.v1701-language-hub')).to_be_visible()
        expect(q('.practice')).to_have_count(0)
        for route in ['phrases','words']:
            expect(q(f'.v1701-language-hub a[href="#{route}"]')).to_be_visible()
        q('#ds-theme-select').select_option(['washi','seiran','editorial','aurora','frost','liquid','aero'][i])
        for route,sel in [('language-learning','.v1701-language-hub'),('life-journey','.route-menu'),
                          ('my-life-settings','.record-stats'),('my-life-tasks','.task-week'),
                          ('my-life-finance','.statement')]:
            page.evaluate('r=>location.hash=r', route)
            expect(q(sel)).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(lang,route)
        print(lang,page.evaluate('activeLocale()'),flush=True)
    page.evaluate("""localStorage.setItem(V15_KEY,'{invalid')""")
    page.reload()
    expect(q('#record-alert')).to_be_visible()
    assert page.evaluate("""!v15Save() && localStorage.getItem(V15_KEY)==='{invalid'""")
    assert not errors,errors
    print('Localized views and corrupt-data guard passed')


root = pathlib.Path(__file__).resolve().parents[1]
with Local(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root))) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'))
            try:
                run(browser.new_context(viewport={'width':390,'height':860},
                    reduced_motion='reduce',service_workers='block').new_page(),f'http://127.0.0.1:{server.server_port}/')
            finally:
                browser.close()
    finally:
        server.shutdown()
