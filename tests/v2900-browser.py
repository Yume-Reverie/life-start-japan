"""Washi seasons, catalog shortcuts and reader preferences. Only use local fixtures."""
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
    button = q("#landscape-button")
    expect(button).to_be_visible()
    times = p.evaluate("""()=>['2026-01-01T20:59Z','2026-04-01T21:00Z',
        '2026-06-20T08:59Z','2026-10-14T09:00Z'].map(d=> {
            const s=Seasons.resolve(new Date(d),{season:'auto',light:'auto',paper:'auto'});
            return [s.season,s.light,s.paper];
        })""")
    assert times == [['winter','night','dark'],['spring','day','theme'],
                     ['summer','day','theme'],['autumn','night','dark']], times
    holidays = p.evaluate("""()=>['01-01','05-05','07-07'].map(day=>
        Seasons.resolve(new Date('2026-'+day+'T03:00Z'),{season:'auto',light:'auto',paper:'auto'}).scene)""")
    assert holidays == ['winter-day','summer-day-children','summer-day-tanabata'], holidays
    assert p.evaluate("""()=>Seasons.resolve(new Date('2027-01-02T13:00Z'),
        {season:'auto',light:'auto',paper:'auto'}).scene""")=='winter-night'
    done = q(".view-options button:not(.view-close)")
    for season in ("spring", "summer", "autumn", "winter"):
        for light in ("night", "day"):
            button.click()
            q("#view-season").select_option(season)
            q("#view-light").select_option(light)
            done.click()
            expect(q("html")).to_have_attribute("data-scene", season + "-" + light)
            expect(q("html")).to_have_attribute("data-washi-season", season)
            image = p.evaluate("getComputedStyle(document.body, '::before').backgroundImage")
            assert "paper-lakes.webp" in image, image
            assert f'lake-seasons.svg#{season}"' in image and f'lake-seasons.svg#{season}-bank"' in image, image
            size = p.evaluate("getComputedStyle(document.body, '::before').backgroundSize.split(',').at(-1).trim()")
            assert size in ('100% 100%', 'auto 100%'), size
            glow = p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--season-glow').trim()")
            assert glow == {"spring":"#eeaebd", "summer":"#88be9e", "autumn":"#e8b761", "winter":"#92b3cb"}[season],glow
            expect(button).to_be_focused()
    button.click()
    q("#view-season").select_option("summer")
    p.keyboard.press("Escape")
    p.reload()
    expect(q("html")).to_have_attribute("data-scene", "winter-day")
    expect(q("html")).to_have_attribute("data-paper","theme")
    for lang, theme in zip(["en","my","ja","ko","vi","zh-Hant","zh-CN"],
                           ["frost","editorial","washi","aurora","editorial","seiran","washi"]):
        p.goto(base+"?lang="+lang+"#home")
        q("#ds-theme-select").select_option(theme)
        assert button.is_visible() == (theme=="washi")
        assert q(".hero").evaluate("n=>n.scrollWidth<=n.clientWidth+2"),(lang,theme)
        p.evaluate("location.hash='apps-ai'")
        q(".ls13-search").fill("可灵4.5")
        kling = q(".ls13-card").filter(has_text="Kling 4.5 Preview")
        expect(kling).to_have_count(1)
        expect(kling.locator("a.guide-link")).to_have_attribute("href","https://klingai.com/")
        expect(kling).to_contain_text("2D")
        p.evaluate("location.hash='textbook-library'")
        q(".v2300-book").first.wait_for()
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"), (lang,theme)
        q(".v2300-head .view-reader").click()
        assert q(".view-options").evaluate("n=>n.scrollWidth<=n.clientWidth+2"), lang
        p.keyboard.press("Escape")
    math = q(".library-picks [data-subject=math]")
    math.click()
    expect(math).to_have_attribute("aria-pressed", "true")
    assert q(".v2300-book").evaluate_all("ns=>ns.length>0&&ns.every(n=>n.dataset.subject==='math')")
    q(".library-clear").click()
    expect(q("#v2300-subject")).to_have_value('all')
    q("#v2300-query").fill("xyz-unmatched-123")
    q(".v2300-results button").click()
    expect(q("#v2300-query")).to_have_value("")
    q(".v2300-detail-open").first.click()
    q("#v2300-progress-page").fill("32")
    q("#v2300-progress-save").click()
    q("#v2300-detail-close").click()
    p.reload()
    q(".library-return button").click()
    expect(q("#v2300-progress-page")).to_have_value("32")
    p.keyboard.press("Escape")
    q(".library-shortcut").click()
    expect(q("#v2300-personal-shelf")).to_be_visible()
    q(".library-shortcut").click()
    expect(q("#v2300-query")).to_be_visible()
    q(".v2300-head .view-reader").click()
    q("#view-paper").select_option("dark")
    q("#view-size").select_option("larger")
    done.click()
    p.goto(base+"?lang=ja#classical-poetry")
    q(".v2100-detail").wait_for()
    expect(q("html")).to_have_attribute("data-paper", "dark")
    expect(q("html")).to_have_attribute("data-typesize", "larger")
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
    p.evaluate("location.hash='guide'")
    q(".roadmap .view-reader").wait_for()
    p.evaluate("location.hash='home'")
    expect(button).to_be_visible()
    expect(q(".roadmap .view-reader")).to_have_count(0)
    p.goto(base+"?lang=zh-CN#my-life-hours")
    expect(q(".desk-total")).to_contain_text("当月暂无工时")
    q(".desk-log input[type=number]").fill("90")
    q(".desk-log button[type=submit]").click()
    q(".desk-estimate input[type=number]").fill("1200")
    expect(q(".desk-total")).to_contain_text("1,800")
    for width in (320, 1440):
        p.set_viewport_size({"width":width,"height":820})
        log,estimate = [q(sel).bounding_box() for sel in (".desk-log",".desk-estimate")]
        if width == 320:
            assert log["y"]+log["height"] <= estimate["y"]
        else:
            assert log["x"]+log["width"] <= estimate["x"]
    p.evaluate("location.hash='smart-life'")
    expect(q(".v2310-budget-stat[data-kind=balance] strong")).to_have_text("待计算")
    for n in q(".v2310-budget-fields input").all():
        n.fill("0")
    q(".v2310-budget-actions button").click()
    expect(q(".v2310-budget-stat[data-kind=balance] strong")).to_have_text("¥0")
    assert not errors, errors
    print("v1.29.0 JST, 8 scenes, preferences, mobile themes, catalog, reading records, Kling AI and personal workspaces passed")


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
