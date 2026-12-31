"""Interaction regression. Run from the built site with Python and Playwright."""
import functools
import http.server
import os
import pathlib
import threading
from playwright.sync_api import sync_playwright, expect

root = pathlib.Path(__file__).resolve().parents[1]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError):
            pass


def check(p):
    q, ev = p.locator, p.evaluate
    errors = []
    p.on("pageerror", lambda exc: errors.append(str(exc)))
    p.set_default_timeout(9000)
    p.goto(base + "zh-CN#favorites")
    q("#saved-page .ui-empty").wait_for()
    q("#primary-menu").click()
    expect(q(".section-sheet a")).to_have_count(7)
    expect(q(".section-sheet a[href='#discovery-lab']")).to_have_count(1)
    p.keyboard.press("Escape")
    expect(q("#primary-menu")).to_be_focused()
    q(".section-more").click()
    expect(q(".section-sheet a[aria-current]")).to_be_focused()
    q(".section-sheet a[href='#my-life-tasks']").click()
    q('[data-personal-workspace="my-life-tasks"]').wait_for()
    p.go_back()
    q("#saved-page .ui-empty").wait_for()
    p.keyboard.press("Control+k")
    query = q("#v1401-dialog-query")
    query.fill("在留")
    query.press("ArrowDown")
    expect(q(".v1700-suggestions button").first).to_be_focused()
    p.keyboard.press("ArrowDown")
    expect(q(".v1700-suggestions button").nth(1)).to_be_focused()
    p.keyboard.press("ArrowUp")
    p.keyboard.press("ArrowUp")
    expect(query).to_be_focused()
    query.press("Enter")
    guides = q('.v25-tabs [data-scope="guides"]')
    guides.click()
    stars = q("#search-page [data-bookmark]")
    stars.first.click()
    stars.nth(1).click()
    q(".saved-only").click()
    expect(stars).to_have_count(2)
    q(".saved-only").click()
    action = q("#search-page .result-card button.secondary").first
    action.click()
    q("#task-list").wait_for()
    p.go_back()
    expect(guides).to_have_attribute("aria-pressed", "true")
    expect(q(".v141-search-input")).to_have_value("在留")
    expect(action).to_be_focused()
    assert "在留" not in ev("JSON.stringify(history.state)")
    q("#mobile-dock a[href='#favorites']").click()
    saved = q("#saved-page [data-bookmark]")
    expect(saved).to_have_count(2)
    q(".saved-controls select").last.select_option("order")
    q(".saved-controls input").fill("确认在留卡")
    expect(saved).to_have_count(1)
    saved.click()
    expect(saved).to_have_count(0)
    q("#saved-note button").click()
    expect(saved).to_have_count(1)
    expect(q(".saved-controls input")).to_have_value("确认在留卡")
    q(".saved-controls input").fill("")
    expect(saved).to_have_count(2)
    p.goto(base + "zh-CN#life-rights")
    chapter = q(".v111-section-nav .chapter-switch").first
    chapter.click()
    chapter.press("Escape")
    expect(chapter).to_have_attribute("aria-expanded", "false")
    item = q(".v17-rights details").nth(2)
    item.locator("summary").first.click()
    ev("scrollTo(0,500)")
    pos = ev("scrollY")
    assert pos > 0
    q("#mobile-dock a[href='#favorites']").click()
    q("#saved-page").wait_for()
    p.go_back()
    expect(item).to_have_attribute("open", "")
    p.wait_for_function("y=>Math.abs(scrollY-y)<3", arg=pos)
    p.go_forward()
    expect(q(".saved-controls select").last).to_have_value("order")
    p.set_viewport_size({"width": 1366, "height": 900})
    expect(q(".section-more")).to_be_hidden()
    current = q(".section-index a[aria-current]")
    current.focus()
    p.keyboard.press("ArrowUp")
    expect(current).not_to_be_focused()
    p.keyboard.press("ArrowDown")
    expect(current).to_be_focused()
    q("#skip-link").focus()
    p.keyboard.press("Enter")
    expect(q("#page-heading h1")).to_be_focused()
    print("Keyboard, modal focus, filtering, undo, history and disclosures passed", flush=True)
    p.goto(base + "zh-CN#tools")
    tools = q("#life-tools .tool-filter")
    tools.fill("汉字")
    matches = q("#life-tools .v161-tool-entry:visible")
    expect(matches).to_have_count(2)
    matches = matches.first
    tools.press("ArrowDown")
    expect(matches).to_be_focused()
    matches.press("Enter")
    # This is a same-document navigation. Match the hash, not a version-specific URL glob.
    p.wait_for_function("location.hash === '#tools-han' && toolState.tab === 'han'")
    expect(q("#tools-content .jp-readings summary")).to_be_visible()
    p.go_back()
    expect(tools).to_have_value("汉字")
    tools.press("Escape")
    expect(tools).to_have_value("")
    p.goto(base + "zh-CN#word-contrast")
    q(".wc .pp-tabs button").last.click()
    q(".wc-bar input").fill("SNS")
    p.goto(base + "zh-CN#service-compare")
    q(".lsj-service-tabs button").nth(1).click()
    q(".v2020-tags button").nth(1).click()
    q(".v2020-comparison summary").click()
    p.go_back()
    expect(q(".wc-bar input")).to_have_value("SNS")
    expect(q(".wc .pp-tabs button").last).to_have_attribute("aria-pressed", "true")
    p.go_forward()
    expect(q(".lsj-service-tabs button").nth(1)).to_have_attribute("aria-pressed", "true")
    expect(q(".v2020-tags button").nth(1)).to_have_attribute("aria-pressed", "true")
    expect(q(".v2020-comparison")).to_have_attribute("open", "")
    p.set_viewport_size({"width": 390, "height": 800})
    table = q(".v2020-table")
    table.focus()
    table.press("ArrowRight")
    p.wait_for_function("document.querySelector('.v2020-table').scrollLeft>0")
    print("Tool filters, comparison table and vocabulary history passed", flush=True)
    themes = q("#ds-theme-select option").evaluate_all("a=>a.map(n=>n.value)")
    for i, lang in enumerate(["zh-CN", "zh-Hant", "ja", "en", "ko", "vi", "my"]):
        p.set_viewport_size({"width": 320, "height": 810})
        p.goto(base + lang + "#favorites")
        q("#ds-theme-select").select_option(themes[i % len(themes)])
        if lang == "ja":
            q("#folio-trigger").click()
            q("#reading-mode").select_option("hira")
            expect(q("#reading-label rt:visible")).to_have_count(0)
        assert ev("document.querySelector('#reading-label').scrollWidth<=document.querySelector('#reading-label').clientWidth+1"),lang
        if lang == "ja":
            p.keyboard.press("Escape")
        q(".section-more").click()
        assert ev("""()=>[...document.querySelectorAll('.sheet-links a')].every(a=>
            a.offsetHeight>=44&&a.scrollWidth<=a.clientWidth+2)"""), lang
        p.keyboard.press("Escape")
        q("#primary-menu").click()
        q(".section-sheet a[href='#life-journey']").click()
        q(".v1701-journey-hub").wait_for()
        assert ev("document.documentElement.scrollWidth<=innerWidth+2"), lang
        assert ev("""()=>document.querySelector('#primary-menu').getBoundingClientRect().right
             <=document.querySelector('header #locale-select').getBoundingClientRect().left+1"""), lang
        assert ev("document.querySelectorAll('.section-index').length===0")
        assert ev("getComputedStyle(document.querySelector('.v1700-head')).backgroundImage.includes('folio/atlas.svg')"),lang
    assert not errors, errors
    print("Seven mobile language/theme pairs passed")

    for width in (390, 1440):
        p.set_viewport_size({"width": width, "height": 900})
        for route, count, sprite in (("life-journey", 8, "journey"), ("language-learning", 8, "study")):
            p.goto(base + "ja#" + route)
            q("#ds-theme-select").select_option("washi")
            q("#folio-trigger").click()
            q("#reading-mode").select_option("hira")
            p.keyboard.press("Escape")
            marks = q(".v1700-hub > a > .d2-icon")
            expect(marks).to_have_count(count)
            positions = marks.evaluate_all("""async nodes => Promise.all(nodes.map(async n => {
              const style = getComputedStyle(n);
              const image = new Image();
              if (!style.backgroundImage.startsWith('url(')) return null;
              image.src = style.backgroundImage.slice(5,-2);
              await image.decode();
              if (!n.offsetHeight || Math.abs(n.offsetWidth-n.offsetHeight)>1) return null;
              return [image.src, style.backgroundPositionX];
            }))""")
            assert all(v and v[0].endswith(sprite+"-marks.svg") for v in positions), positions
            assert len({v[1] for v in positions}) == count, positions
            assert ev("document.documentElement.scrollWidth<=innerWidth+2")
    assert not errors, errors
    print("Illustrated category links and Japanese readings passed")


class LocalServer(http.server.ThreadingHTTPServer):
    request_queue_size = 128


with LocalServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(root))) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/?lang="
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
            check(browser.new_page(viewport={"width": 390, "height": 850}, reduced_motion="reduce", service_workers="block"))
            browser.close()
    finally:
        server.shutdown()
