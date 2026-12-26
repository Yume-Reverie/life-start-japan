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

    expect(q('header #theme-guide')).to_have_count(0)
    expect(q('#ds-theme-select option[value=seiran]')).to_have_text('青岚松影')
    p.goto(base+'?lang=zh-CN#about')
    p.click('.theme-directory summary')
    expect(q('.theme-choice')).to_have_count(8)
    p.click('.theme-choice[data-sample=aero]')
    expect(q('.theme-choice[aria-pressed=true]')).to_have_count(1)
    p.goto(base+'?lang=zh-CN#home')
    expect(q('html')).to_have_attribute('data-aero-motion','off')
    expect(q('.aero-scene')).to_have_count(1)
    expect(q('#hero-description')).to_be_hidden()
    p.click('#aero-poem')
    expect(q('#hero-description')).to_be_visible()
    p.click('#aero-poem')
    expect(q('.v1701-info-link:visible')).to_have_count(4)
    q('.aero-more').first.press('Enter')
    expect(q('.v1701-info-link:visible')).to_have_count(6)
    p.click('#aero-settings')
    p.select_option('.aero-controls select','night')
    p.keyboard.press('Escape')
    p.reload()
    expect(q('html')).to_have_attribute('data-aero-time','night')
    p.click('.aero-actions button:first-child')
    expect(q('#v1401-search-dialog')).to_be_visible()
    p.keyboard.press('Escape')
    p.emulate_media(reduced_motion='no-preference')
    expect(q('html')).to_have_attribute('data-aero-motion','on')
    p.click('#aero-settings')
    p.check('.aero-controls input')
    p.select_option('.aero-controls select','day')
    p.keyboard.press('Escape')
    expect(q('html')).to_have_attribute('data-aero-motion','off')
    for lang in ['zh-CN','ja','en','my','vi','ko','zh-Hant']:
        p.goto(base+'?lang='+lang+'#home')
        expect(q('#aero-settings')).to_be_visible()
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),lang
    p.set_viewport_size(dict(width=1280,height=900))
    expect(q('.v1701-info-link:visible')).to_have_count(8)
    height=q('.v1700-personal').bounding_box()['height']
    p.click('#aero-poem')
    assert abs(q('.v1700-personal').bounding_box()['height']-height)<1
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
    dataset.select_option('jp')
    field.fill('1000')
    expect(table).to_contain_text('倉橋')
    p.goto(base+'?lang=ja#apps')
    expect(q('.resource-example').first).to_be_attached()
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
