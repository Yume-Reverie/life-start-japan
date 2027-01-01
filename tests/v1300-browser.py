"""Regression coverage for v1.30.0."""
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


def run(p, base):
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.set_default_timeout(16000)
    q = p.locator
    p.goto(base + "?lang=zh-CN#home")

    expect(q('#reading-mode')).to_be_hidden()
    p.select_option('#locale-select','ja')
    p.locator('#folio-trigger').click();p.locator('#reading-mode').select_option('kata');p.keyboard.press('Escape')
    p.select_option('#locale-select','zh')
    expect(q('.reading-controls')).to_be_hidden()
    assert p.evaluate('state.reading')=='off'
    p.reload()
    p.select_option('#locale-select','ja')
    expect(q('#reading-mode')).to_have_value('kata')
    p.locator('#folio-trigger').click();p.locator('#reading-mode').select_option('off');p.keyboard.press('Escape')
    p.select_option('#locale-select','zh')
    expect(q('header #theme-guide')).to_have_count(0)
    expect(q('#ds-theme-select option[value=seiran]')).to_have_text('青岚松影')
    p.goto(base+'?lang=zh-CN#about')
    p.click('.theme-directory summary')
    expect(q('.theme-choice')).to_have_count(6)
    p.click('.theme-choice[data-sample=aero]')
    expect(q('.theme-choice[aria-pressed=true]')).to_have_count(1)
    p.goto(base+'?lang=zh-CN#home')
    expect(q('html')).to_have_attribute('data-aero-motion','off')
    expect(q('.aero-scene')).to_have_count(1)
    expect(q('.bay-water')).to_be_visible()
    expect(q('.bay-sky')).to_be_visible()
    expect(q('.support-home .v161-disaster-link')).to_have_attribute('href','#my-life-safety')
    expect(q('.bay-rail')).to_be_visible()
    p.evaluate("v15State.smart.pref='東京都';v15State.smart.city='新宿区';v15State.center.homeSummary=true;v15Save()")
    p.reload()
    expect(q('#v27-home .v27-jump svg')).to_have_count(4)
    for width in (320, 390):
        p.set_viewport_size(dict(width=width, height=844))
        daily, tools, city = [q(selector).bounding_box() for selector in ('.v1700-personal', '.v1700-tools', '#v27-home')]
        assert daily['y'] + daily['height'] < tools['y']
        assert abs(daily['x'] - tools['x']) < 1
        assert 0 <= city['y'] - tools['y'] - tools['height'] <= 13
        jumps = q('#v27-home .v27-jump').evaluate_all("items => items.map(n => n.getBoundingClientRect().toJSON())")
        assert jumps[0]['y'] == jumps[1]['y'] < jumps[2]['y'] == jumps[3]['y']
        assert jumps[0]['x'] == jumps[2]['x'] < jumps[1]['x'] == jumps[3]['x']
        assert abs(city['width'] - daily['width']) < 1
    p.set_viewport_size(dict(width=320, height=800))
    assert q('#v27-home .v27-jump svg').evaluate_all("icons=>icons.every(s=>getComputedStyle(s).color==='rgb(255, 255, 255)')")
    expect(q('[data-info=todo] .personal-count')).to_have_count(0)
    if q('#aero-poem').get_attribute('aria-expanded')=='true':p.click('#aero-poem')
    expect(q('#hero-description')).to_be_hidden()
    p.click('#aero-poem')
    expect(q('#hero-description')).to_be_visible()
    p.click('#aero-poem')
    expect(q('.v1701-info-link:visible')).to_have_count(8)
    expect(q('.daily-extra:visible')).to_have_count(2)
    expect(q('.aero-stack .lc-guides > a:visible')).to_have_count(4)
    p.click('#aero-settings')
    p.select_option('.aero-controls select','night')
    p.keyboard.press('Escape')
    p.reload()
    expect(q('html')).to_have_attribute('data-aero-time','night')
    expect(q('.aero-actions button')).to_have_count(2)
    expect(q('#aero-settings')).to_have_text('夜晚')
    expect(q('.v1701-info-link .daily-mark')).to_have_count(8)
    expect(q('.d2-quick-link .aero-glyph')).to_have_count(6)
    p.click('#v1401-global-search')
    expect(q('#v1401-search-dialog')).to_be_visible()
    p.keyboard.press('Escape')
    p.emulate_media(reduced_motion='no-preference')
    expect(q('html')).to_have_attribute('data-aero-motion','on')
    p.wait_for_function("""()=>{const c=document.querySelector('.bay-rail'),v=c.toDataURL();
      if(window.previousTrain&&window.previousTrain!==v)return true;
      window.previousTrain=v;return false}""",polling=160)
    p.click('#aero-settings')
    p.check('.aero-controls input')
    p.select_option('.aero-controls select','day')
    p.keyboard.press('Escape')
    expect(q('html')).to_have_attribute('data-aero-motion','off')
    still=q('.bay-rail').evaluate('c=>c.toDataURL()')
    p.wait_for_timeout(250)
    assert q('.bay-rail').evaluate('c=>c.toDataURL()')==still
    p.goto(base+'?lang=zh-CN#local-life')
    expect(q('.v27-active .v27-office')).to_be_visible()
    for width, columns in [(390, 1), (1420, 2)]:
        p.set_viewport_size(dict(width=width, height=844))
        for grid in ['.v27-grid', '.local-actions']:
            assert q('.v27-active '+grid).evaluate("n=>getComputedStyle(n).gridTemplateColumns.split(' ').length") == columns
        assert q('.v27-active').evaluate('n=>n.scrollWidth<=n.clientWidth+1')
    p.set_viewport_size(dict(width=390, height=844))
    for lang in ['zh-CN','ja','en','my','vi','ko','zh-Hant']:
        p.goto(base+'?lang='+lang+'#home')
        expect(q('#aero-settings')).to_be_visible()
        p.click('#folio-trigger')
        assert q('#reading-mode').is_visible()==(lang=='ja')
        p.keyboard.press('Escape')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),lang
    p.set_viewport_size(dict(width=1280,height=900))
    expect(q('.v1701-info-link:visible')).to_have_count(8)
    # Keep the three utility cards together on the right, even when the verse opens.
    def check_desktop_stack():
        cards = [q(selector).bounding_box() for selector in ('.v1700-tools', '#v27-home', '.v1700-journey')]
        assert cards[0]['x'] > p.viewport_size['width'] / 2, cards
        for upper, lower in zip(cards, cards[1:]):
            assert abs(upper['x'] - lower['x']) < 1, cards
            assert upper['y'] + upper['height'] <= lower['y'], cards
    check_desktop_stack()
    height=q('.v1700-personal').bounding_box()['height']
    p.click('#aero-poem')
    assert abs(q('.v1700-personal').bounding_box()['height']-height)<1
    check_desktop_stack()
    p.select_option('#ds-theme-select','washi')
    expect(q('.v1700-core > .v1701-info')).to_have_count(2)
    expect(q('#hero-description')).to_be_visible()
    p.select_option('#ds-theme-select','aero')
    p.goto(base+'?lang=zh-CN#surname-rankings')
    dataset = q('.surname-controls select')
    for key,count in [('all',4020),('multi',1333),('compound',14),('jp',1000)]:
        expect(dataset.locator(f'option[value="{key}"]')).to_contain_text(f'({count})')
    field=q('.surname-controls input')
    field.fill('歐陽')
    dataset.select_option('compound')
    table=q('.v1900-surname-table')
    expect(table).to_contain_text('1,112,000')
    expect(table).to_contain_text('33.86%')
    p.select_option('#ds-theme-select','washi')
    expect(field).to_have_value('歐陽')
    expect(q('.aero-scene')).to_have_count(0)
    expect(q('.aero-glyph')).to_have_count(0)
    dataset.select_option('jp')
    field.fill('1000')
    expect(table).to_contain_text('倉橋')
    p.goto(base+'?lang=ja#apps')
    expect(q('.resource-help').first).to_be_attached()
    assert p.evaluate('ls13Rows().every(r=>resourceWalkthrough(r)?.trim() && ls13Desc(r)?.trim())')
    assert not errors,errors
    print('Aero, resource walkthroughs and surname directory passed.')


root = pathlib.Path(__file__).resolve().parents[1]
with Local(("127.0.0.1", 0), functools.partial(Quiet, directory=str(root))) as server:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
            run(browser.new_page(viewport={"width":320,"height":800},
                reduced_motion="reduce",service_workers="block"),f"http://127.0.0.1:{server.server_port}/")
            browser.close()
    finally:
        server.shutdown()
