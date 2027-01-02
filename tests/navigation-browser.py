"""Check jump rows, palette persistence, and localized poetry on the real SPA."""
import functools
import http.server
import os
import pathlib
import threading
from playwright.sync_api import sync_playwright, expect


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(p, base):
    q = p.locator
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.set_default_timeout(12000)

    def go(route, selector):
        p.evaluate("h=>location.hash=h", route)
        q(selector).first.wait_for()

    def layout():
        return p.evaluate("""()=> {
          const rows=[...document.querySelectorAll('#main .desk-jumps>a')].filter(n=>n.offsetHeight);
          return [document.documentElement.scrollWidth-innerWidth,
            rows.filter(a=>a.offsetHeight<44||a.scrollWidth>a.clientWidth+2||!a.querySelector('.jump-name')||
              a.getBoundingClientRect().right>innerWidth+1).map(a=>a.hash)]
        }""")

    themes = ['washi','frost','washi','aero','aurora','editorial','seiran']
    for i, lang in enumerate(['ja','zh-CN','en','my','ko','vi','zh-Hant']):
        width = [390,1440,320,360,768,1024,430][i]
        p.set_viewport_size({'width':width, 'height':900})
        p.goto(base+'?lang='+lang+'#home')
        q('#folio-trigger').click()
        if lang=='ja':
            q('#reading-mode').select_option('hira')
        q('#ds-theme-select').select_option(themes[i])
        colors = set()
        for option in ['auto','indigo','jade','rose','amber','violet','slate']:
            q('#ds-palette-select').select_option(option)
            colors.add(q('.d2-quick-grid .d2-icon svg').first.evaluate('n=>getComputedStyle(n).color'))
        assert len(colors)==7, (lang, colors)
        p.reload()
        q('#folio-trigger').click()
        expect(q('#ds-palette-select')).to_have_value('slate')
        q('#ds-palette-select').select_option('auto')
        p.keyboard.press('Escape')
        q('.verse-next').focus()
        p.keyboard.press('Enter')
        assert q('.verse-line').inner_text()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),lang
        go('my-life','#v15-page .desk-directory')
        expect(q('#v15-page .v161-related-links.desk-jumps>a')).to_have_count(3)
        for sel in ['.desk-directory nav','#v15-page .v161-related-links']:
            assert q(sel).evaluate("n=>n.offsetWidth>=n.parentNode.clientWidth-4"),(lang,sel)
        diff, bad = layout()
        assert diff<=2 and not bad,(lang,diff,bad)
        if lang=='ja':
            q('#v15-page .v161-related-links a[href="#support-1"]').click()
            expect(p).to_have_url(base+'?lang=ja#support-1')
            go('my-life','#v15-page .desk-directory')
            p.evaluate('v15Render()')
            expect(q('#v15-page .v161-related-links.desk-jumps>a')).to_have_count(3)
        go('smart-life','.task-choice'); q('.task-choice').last.click()
        diff, bad = layout()
        assert diff<=2 and not bad,(lang,diff,bad)
        nums=q('.emergency-numbers strong')
        assert nums.all_text_contents()==['119','110']
        assert nums.evaluate_all("ns=>ns.every(n=>n.offsetHeight<40&&n.clientWidth>=n.scrollWidth-1)")
        if lang=='ja':
            for dest,sel in [('my-life-settings','#v220-backup'),('my-life-tasks','#v1700-tasks'),('my-life-calendar','#life-calendar')]:
                q('#v15-page>.desk-jumps a[href="#'+dest+'"]').click()
                q(sel).wait_for()
                go('smart-life','.task-choice'); q('.task-choice').last.click()
        print(lang, width, themes[i], 'passed',flush=True)
    assert not errors,errors


root=pathlib.Path(__file__).resolve().parents[1]
with Server(('127.0.0.1',0), functools.partial(Quiet,directory=str(root))) as server:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'))
            check(browser.new_page(reduced_motion='reduce',service_workers='block'),f'http://127.0.0.1:{server.server_port}/')
            browser.close()
    finally:
        server.shutdown()
