"""Exercise all discovery lessons, all themes, keyboard controls and local progress."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/?lang=zh-CN#'
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'))
        p = b.new_page(viewport={'width': 1366, 'height': 900},
                       service_workers='block', reduced_motion='reduce')
        errors = []
        p.on('pageerror', lambda err: errors.append(str(err)))
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(
            ('http://127.0.0.1:', 'blob:', 'data:')) else r.abort())
        q = p.locator
        p.goto(base+'home')
        q('#ds-theme-select').wait_for()
        p.wait_for_function('typeof DiscoveryLab !== "undefined" && !!document.querySelector("#portal-nav [data-destination=discovery-lab]")')
        expect(q('#home-links .resource-map')).to_have_count(2)
        p.evaluate("location.hash = 'guide'")
        q('#career-entry-slot .v141-hub').wait_for(state='attached')
        expect(q('#career-entry-slot .resource-map')).to_have_count(0)
        p.evaluate("location.hash = 'home'")
        expect(q('#home-links .resource-map:visible')).to_have_count(2)
        q('#portal-nav a[href="#discovery-lab"]').click()
        expect(q('.lab-link:visible')).to_have_count(12)
        q('.lab-filters button').nth(2).click()
        expect(q('.lab-link:visible')).to_have_count(3)
        q('.lab-filters button').first.click()
        routes = q('.lab-link').evaluate_all('els => els.map(a => a.hash)')
        themes = q('#ds-theme-select option').evaluate_all('els => els.map(a => a.value)')
        assert len(themes) >= 8
        p.set_viewport_size({'width': 320, 'height': 840})
        for i, route in enumerate(routes):
            p.evaluate('h => { location.hash = h }', route)
            expect(q('.lab h1')).to_have_text(p.evaluate('i => LabData[i].title.split("|")[0]', i))
            q('#ds-theme-select').select_option(themes[i % len(themes)])
            expect(q('.lab-terms span')).to_have_count(9)
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+2'), route
            svg = q('.lab-view svg')
            initial = svg.inner_html()
            slider = q('.lab-controls input').first
            if slider.count():
                slider.press('ArrowRight')
            else:
                q('.lab-controls select').first.select_option(index=0 if i in [8,11] else 1)
            assert svg.inner_html() != initial, route
            q('.lab-actions button').last.click()
            assert svg.inner_html() == initial, route
            if i == 8:
                expect(q('.lab-view circle')).to_have_count(32)
                q('.lab-actions button').first.click()
                expect(q('.lab-actions button').first).to_have_text('暂停')
                q('.lab-actions button').last.click()
                expect(q('.lab-actions button').first).to_have_text('播放')
            q('.lab-path select').select_option('1')
            expect(q('.lab h1')).to_have_text(p.evaluate('i => LabData[i].title.split("|")[1]', i))
            q('.lab-path select').select_option('0')
            right = p.evaluate('i => LabData[i].correct', i)
            answers = q('.lab-answers button')
            answers.nth((right + 1) % 3).click()
            expect(q('.lab-feedback')).not_to_be_empty()
            answers.nth(right).click()
            expect(q('.lab-answers [data-result=yes]')).to_have_count(1)
        p.goto(base+'discovery-lab')
        p.reload()
        expect(q('.lab-done')).to_have_count(12)
        p.goto(base+'apps')
        expect(q('#ls13-directory .resource-map')).to_have_count(0)
        maps = q('.ls13-res-grid .resource-visit')
        expect(maps).to_have_count(12)
        for i, url in enumerate(['https://seikatsu-map.pages.dev/', 'https://www.seichi-map.com/']):
            expect(maps.nth(i)).to_have_attribute('href', url)
        q('.ls13-search').fill('圣地巡礼地图')
        expect(q(".ls13-res-grid .ls13-card").first).to_contain_text("SeichiMap")
        visit = q('.ls13-res-grid .resource-visit').first
        expect(visit).to_have_text('进入网站')
        expect(visit).to_have_attribute('href', 'https://www.seichi-map.com/')
        q('.resource-example summary').first.click()
        expect(visit).to_be_visible()
        for term in ['东京噪音地图', '大阪噪音地图']:
            q('.ls13-search').fill(term)
            expect(visit).to_have_attribute('href', 'https://tenbou.nies.go.jp/arcgis/monitor/?field=8&map_mode=monitoring_map')
        assert not errors, errors
        print('Discovery Lab: 12 interactive lessons, themes, quizzes and local progress passed')
        b.close()
finally:
    server.shutdown()
    server.server_close()
