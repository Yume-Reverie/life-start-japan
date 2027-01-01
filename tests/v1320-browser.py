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
# Allow parallel startup requests for the site scripts on Windows.
ThreadingHTTPServer.request_queue_size = 128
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
        expect(q('#home-links .resource-map')).to_have_count(0)
        p.evaluate("location.hash = 'guide'")
        q('#career-entry-slot .v141-hub').wait_for(state='attached')
        expect(q('#career-entry-slot .resource-map')).to_have_count(0)
        p.evaluate("location.hash = 'home'")
        expect(q('#home-links .v141-hub')).to_be_visible()
        q('#portal-nav a[href="#discovery-lab"]').click()
        expect(q('.lab-link:visible')).to_have_count(12)
        q('.lab-filters button').nth(2).click()
        expect(q('.lab-link:visible')).to_have_count(3)
        q('.lab-filters button').first.click()
        routes = q('.lab-link').evaluate_all('els => els.map(a => a.hash)')
        themes = q('#ds-theme-select option').evaluate_all('els => els.map(a => a.value)')
        assert len(themes) == 6
        p.set_viewport_size({'width': 320, 'height': 840})
        for i, route in enumerate(routes):
            p.evaluate('h => { location.hash = h }', route)
            expect(q('.lab h1')).to_have_text(p.evaluate('i => LabData[i].title.split("|")[0]', i))
            q('#ds-theme-select').select_option(themes[i % len(themes)])
            expect(q('.lab-terms span')).to_have_count(9)
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+2'), route
            svg = q('.lab-view .lab-art svg')
            initial = svg.inner_html()
            slider = q('.lab-controls input').first
            if slider.count():
                slider.press('ArrowRight')
            else:
                q('.lab-controls select').first.select_option(index=0 if i in [8,11] else 1)
            assert svg.inner_html() != initial, route
            q('.lab-actions button').last.click()
            assert svg.inner_html() == initial, route
            if i == 10:
                phases = q('.lab-phases button')
                expect(phases).to_have_count(8)
                phases.nth(4).click()
                expect(slider).to_have_value('4')
                expect(q('.lab-stats')).to_contain_text('满月')
                slider.press('ArrowLeft')
                expect(phases.nth(3)).to_have_attribute('aria-pressed', 'true')
                q('.lab-actions button').last.click()
                expect(phases.nth(2)).to_have_attribute('aria-pressed', 'true')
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
        for i, url in enumerate(['https://seikatsu-map.pages.dev/', 'https://www.seichi-map.com/',
                                 'https://tenbou.nies.go.jp/arcgis/monitor/?field=8&map_mode=monitoring_map']):
            expect(maps.nth(i)).to_have_attribute('href', url)
        q('.directory-shortcuts [data-group=housing]').click()
        expect(maps.nth(1)).to_have_attribute('href','https://tenbou.nies.go.jp/arcgis/monitor/?field=8&map_mode=monitoring_map')
        q('.ls13-type').select_option('app')
        q('.ls13-search').fill('not-a-real-service-888')
        q('.directory-empty button').click()
        expect(q('.ls13-search')).to_be_focused()
        expect(q('.ls13-type')).to_have_value('all')
        expect(maps).to_have_count(12)
        q('.ls13-search').fill('圣地巡礼地图')
        expect(q(".ls13-res-grid .ls13-card").first).to_contain_text("SeichiMap")
        visit = q('.ls13-res-grid .resource-visit').first
        expect(visit).to_have_text('进入网站')
        expect(visit).to_have_attribute('href', 'https://www.seichi-map.com/')
        q('.resource-help').first.click()
        expect(q('.resource-guide')).to_be_visible()
        q('.resource-dismiss').click()
        expect(visit).to_be_visible()
        for term in ['东京噪音地图', '大阪噪音地图']:
            q('.ls13-search').fill(term)
            expect(visit).to_have_attribute('href', 'https://tenbou.nies.go.jp/arcgis/monitor/?field=8&map_mode=monitoring_map')
        p.goto(base+'life-db')
        q('#v26-search').wait_for()
        for width in (1366, 320, 768):
            p.set_viewport_size({'width': width, 'height': 850})
            p.wait_for_function("""() => {
                const nav = document.querySelector('.section-index .v1700-subnav');
                const tab = nav?.querySelector('a[aria-current]')?.getBoundingClientRect();
                const box = nav?.getBoundingClientRect();
                return tab && tab.width > 0 && tab.left >= box.left - 2 && tab.right <= box.right + 2;
            }""", timeout=4500)
        p.set_viewport_size({'width': 390, 'height': 850})
        for route, field, amount, total in [
            ('tools-budget', 'support', '100000', '25,500'),
            ('tools-rent', 'deposit', '1.5', '186,250')
        ]:
            p.goto(base+route)
            rent = q('input[data-amount=rent]')
            rent.fill('74500')
            second = q(f'input[data-amount={field}]')
            second.fill(amount)
            result = q('.tool-results .tool-total:first-child strong')
            expect(result).to_contain_text(total)
            reset = q('.money-reset')
            reset.click()
            expect(rent).to_have_value('0')
            expect(reset).to_have_text('撤销清空')
            reset.click()
            expect(result).to_contain_text(total)
            expect(second).to_have_value(amount)
            reset.click()
            rent.fill('1000')
            expect(reset).to_have_text('清空本工具输入')
            expect(result).to_contain_text('1,000')
        p.goto(base+'tools-budget')
        hours = q('input[data-amount=hours]')
        hours.fill('8.2')
        expect(q('#tool-error-hours')).to_contain_text('8.25')
        q('.money-reset').click()
        expect(q('#tool-error-hours')).to_be_hidden()
        q('.money-reset').click()
        expect(hours).to_have_attribute('aria-invalid','true')
        expect(q('#tool-error-hours')).to_be_visible()
        hours.fill('8.25')
        expect(q('#tool-error-hours')).to_be_hidden()
        p.goto(base+'tools-work')
        q('.duration-hour').first.fill('4')
        q('.duration-minute').nth(3).fill('70')
        expect(q('.shift-error')).to_have_count(1)
        expect(q('.work-table tbody tr').first).to_contain_text('4h')
        q('.duration-minute').nth(3).fill('30')
        expect(q('.shift-error')).to_have_count(0)
        q('.duration-hour').nth(1).fill('21')
        expect(q('.shift-error')).to_contain_text('超过 24')
        q('.duration-hour').nth(1).fill('2')
        expect(q('.tool-results')).to_contain_text('6h 30m')
        expect(q('.shift-bars .worked')).to_have_count(2)
        expect(q('.shift-bars .busiest')).to_have_text('1')
        p.goto(base+'tools-deadline')
        expect(q('.tool-results')).to_be_hidden()
        q('.deadline-fields input[type=date]').fill('2030-06-20')
        expect(q('.tool-total')).to_contain_text('2030-05-21')
        q('input[data-amount=lead]').fill('-1')
        expect(q('.tool-results')).to_be_hidden()
        expect(q('#tool-error-lead')).to_be_visible()
        p.goto(base+'words')
        expect(q('#life-tools .v161-tool-nav')).to_have_count(0)
        q('.word-search').fill('NoSuchWord_9876')
        q('.word-grid .directory-empty button').click()
        expect(q('.word-search')).to_be_focused()
        expect(q('.word-card')).to_have_count(12)
        p.goto(base+'my-life-tasks')
        q('#v1700-tasks form input').first.fill('看房')
        q('#v1700-tasks form button[type=submit]').click()
        q('#v1700-tasks input').first.fill('未提交的事项')
        q('.task-date').nth(2).click()
        date = q('#v1700-tasks input[type=date]').input_value()
        q('.v15-task input').first.check()
        expect(q('#v1700-tasks input').first).to_have_value('未提交的事项')
        expect(q('#v1700-tasks input[type=date]')).to_have_value(date)
        q('.v15-task input').first.uncheck()
        q('[data-task-filter=done]').click()
        q('#v1700-tasks p[role=status] button').click()
        expect(q('[data-task-filter=all]')).to_be_focused()
        expect(q('.v2330-task-list')).to_contain_text('看房')
        assert not errors, errors
        print('Discovery Lab, maps, navigation, calculator undo, dictionary and task filters passed')
        b.close()
finally:
    server.shutdown()
    server.server_close()
