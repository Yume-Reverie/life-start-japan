"""Exercise the standalone collection calendar at a fixed Japan civil date."""
import functools, http.server, os, pathlib, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 96

def check(browser, url):
    page = browser.new_page(viewport={"width":390,"height":850}, reduced_motion="reduce", service_workers="block")
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(9000)
    page.clock.set_fixed_time("2026-12-31T15:10:00Z")
    page.goto(url,wait_until="domcontentloaded",timeout=30000)
    q = page.locator
    def pick(idx,value):
        q(f'[data-area="{idx}"]').select_option(value=value)
    q(".wc-finder input").fill("小石川")
    q(".wc-match").filter(has_text="文京区").click()
    pick(3,"1丁目")
    assert not q(".wc-grid").count()
    pick(4,"17～28番")
    assert "小石川 1丁目 17～28番" in q(".wc-status").inner_text()
    q(".wc-finder input").fill("河原町団地")
    q(".wc-finder input").press("Enter")
    assert not q(".wc-grid").count()
    pick(4,"4～9号棟")
    assert "河原町団地 4～9号棟" in q(".wc-status").inner_text()
    pick(0,"")
    q("button.wc-name").filter(has_text="大阪市").click()
    assert q('[data-area="0"]').input_value()=="大阪市"
    assert q('[data-area="1"]').evaluate("n=>n===document.activeElement")
    pick(1,"中央区")
    pick(2,"安土町")
    pick(3,"2丁目")
    assert q(".wc-grid").count()==0
    pick(4,"4番 シティタワー大阪本町")
    assert q(".wc-closed[aria-current=date]").get_attribute("data-day")=="2027-01-01"
    assert "1/4" in q(".wc-detail").inner_text()
    for width in [320,390,768,1440]:
        page.set_viewport_size({"width":width,"height":900})
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), width
    pick(0,"新宿区")
    pick(2,"新宿")
    pick(3,"3丁目")
    assert not q(".wc-grid").count() and q(".wc-info a").count()>=1
    pick(0,"横浜市")
    pick(1,"青葉区")
    pick(2,"あざみ野")
    pick(3,"1丁目")
    assert "1/4" in q(".wc-detail").inner_text()
    pick(0,"練馬区")
    pick(2,"練馬")
    pick(3,"1丁目")
    q(".wc-info button").click()
    q(".wc-detail button").click()
    page.reload(wait_until="domcontentloaded",timeout=30000)
    q(".wc-detail a").wait_for()
    assert "練馬 1丁目" in q(".wc-status").inner_text()
    assert q(".wc-detail a").get_attribute("href")=="#my-life-calendar"
    q("[data-day='2027-01-02']").click()
    assert not q(".wc-detail button").count()
    q(".wc-month-bar button").last.click()
    assert q("[data-day='2027-02-01']").count()
    q(".wc-info button").click()
    page.reload(wait_until="domcontentloaded",timeout=30000)
    q(".wc-fields select").first.wait_for()
    assert not q(".wc-grid").count()
    for lang,expected in [('my','ဂါ'),('zh-Hant','廢紙')]:
        page.goto(url.replace('zh-CN',lang),wait_until='domcontentloaded',timeout=30000)
        if lang=='zh-Hant':
            q('.wc-finder input').fill('淺田')
            q('.wc-match').filter(has_text='川崎区').first.click()
            assert '浅田' in q('.wc-status').inner_text()
        pick(0,"練馬区")
        pick(2,"練馬")
        pick(3,"1丁目")
        assert expected in q(".wc-detail").inner_text()
    assert not errors, errors
    page.close()

if __name__=="__main__":
    with Server(("127.0.0.1",0),functools.partial(Handler,directory=str(ROOT))) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None)
                try:
                    check(browser,f"http://127.0.0.1:{server.server_port}/?lang=zh-CN#waste-tools")
                    print("Waste calendar, closure, block disambiguation, preferences and reminder passed.")
                finally:
                    browser.close()
        finally:
            server.shutdown()
