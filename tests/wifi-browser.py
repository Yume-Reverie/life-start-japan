"""Check site entry points, offline availability, guest credentials and reading preferences."""
import functools
import http.server
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright, expect


class Local(http.server.ThreadingHTTPServer):
    request_queue_size = 64


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def check(page, origin):
    page.set_default_timeout(7000)
    page.context.grant_permissions(["clipboard-read", "clipboard-write"], origin=origin)
    q = page.locator
    page.goto(origin + "/?lang=zh-CN#home")
    page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=60000)
    q("#v1401-global-search").click()
    for term in ["WiFi", "免费上网", "机场网络", "Wi-Fi"]:
        q("#v1401-dialog-query").fill(term)
        expect(q("dialog:visible")).to_contain_text("免费 Wi-Fi 查询")
    q("dialog:visible").get_by_text("免费 Wi-Fi 查询", exact=True).first.click()
    expect(q(".wf-place")).to_have_count(77)
    assert page.evaluate("location.hash") == "#tools-wifi"
    q(".wf-place").evaluate_all("rows=>rows.forEach(d=>d.open=true)")
    expect(q(".wf-method")).to_have_count(77)
    assert q(".wf-method").evaluate_all("items=>items.every(x=>x.textContent.trim().length>0)")
    expect(q(".wf-instructions .wf-source")).to_have_count(77)
    expect(q(".wf-submitted")).to_have_count(22)
    assert q(".wf-origin").evaluate_all("rows=>rows.length===22&&rows.every(n=>n.textContent==='来源网络未确认')")
    note=q(".wf-submitted").first
    trigger=note.locator("summary")
    expect(trigger).to_have_accessible_name("查看网名和密码 来源网络未确认")
    expect(note.locator(".wf-pair")).to_be_hidden()
    assert trigger.bounding_box()["height"]>=44
    trigger.press("Enter")
    expect(note.locator(".wf-pair")).to_be_visible()
    expect(trigger).to_have_accessible_name("收起网名和密码 来源网络未确认")
    expect(note.locator(".wf-check")).to_contain_text("未核实")
    trigger.press("Space")
    expect(note.locator(".wf-pair")).to_be_hidden()
    listings = page.evaluate("WIFI_PLACES.filter(x=>x.submitted).map(x=>[x.submitted.name,x.submitted.password])")
    assert all(name and password for name,password in listings)
    assert q(".wf-pair").evaluate_all("ns=>ns.map(n=>[...n.querySelectorAll('code')].map(c=>c.textContent))") == listings
    q(".wf-place").evaluate_all("rows=>rows.forEach(d=>d.open=false)")
    assert page.evaluate("WIFI_PLACES.filter(x=>x.submitted).length") == 22
    assert page.evaluate("WIFI_PLACES.every(x=>x.url.startsWith('https://')&&(!x.password||['pass','mito'].includes(x.how)))")
    expect(q(".wf-info")).to_contain_text("可离线查询")
    q(".wf-known input").check()
    assert 0 < q(".wf-place").count() < 77
    expect(q(".wf-ssid")).to_have_count(q(".wf-place").count())
    expect(q(".wf-ssid").first).to_have_text("FreeWiFi-NARITA")
    assert not q(".wf-unavailable,.wf-old,.wf-visitor").count()
    q(".wf-known input").uncheck()
    q(".wf-search input").fill("来源网络未确认")
    expect(q(".wf-place")).to_have_count(22)
    q(".wf-search input").fill("非公式")
    expect(q(".wf-place")).to_have_count(4)
    q(".wf-summary").first.click()
    expect(q(".wf-body")).to_contain_text("Wireless@Blog")
    for place, network in [("成田空港_Free", "FreeWiFi-NARITA"), ("HND", "HANEDA-FREE-WIFI"), ("松屋", "matsuyaguest")]:
        q(".wf-search input").fill(place)
        q(".wf-summary").first.click()
        expect(q(".wf-body > .wf-field code").first).to_have_text(network)
        expect(q(".wf-body > .wf-field code")).to_have_count(1)
    for term in ["7SPOT", "东京地铁", "吉野家", "涩谷十字路口"]:
        q(".wf-search input").fill(term)
        q(".wf-summary").first.click()
        q(".wf-method").wait_for()
        expect(q(".wf-body > .wf-field code")).to_have_count(0)
    q(".wf-search input").fill("NRT")
    q(".wf-filter[data-filter=shop]").click()
    q(".wf-empty button").click()
    expect(q(".wf-place")).to_have_count(77)
    page.evaluate("location.hash='apps-mobile'")
    q(".wf-directory").click()
    q(".wf-guide-link").click()
    expect(q(".wf-article")).to_contain_text("证书")
    q(".wf-actions a").click()
    expect(q(".wf-place")).to_have_count(77)
    page.context.set_offline(True)
    page.reload()
    expect(q(".wf-info")).to_contain_text("离线查询中")
    q(".wf-search input").fill("成田空港_Free")
    q(".wf-summary").first.click()
    expect(q(".wf-submitted")).to_have_attribute("open","")
    expect(q(".wf-pair code").first).to_have_text("成田空港_Free")
    for i,expected in enumerate(("成田空港_Free",dict(listings)["成田空港_Free"])):
        q(".wf-pair button").nth(i).click()
        expect(q(".wf-pair button").nth(i)).to_contain_text("已复制")
        assert page.evaluate("navigator.clipboard.readText()") == expected
    q(".wf-search input").fill("新宿伊势丹")
    q(".wf-summary").click()
    q(".wf-field button").last.click()
    expect(q(".wf-field button").last).to_contain_text("已复制")
    assert page.evaluate("navigator.clipboard.readText()") == page.evaluate("WIFI_PLACES.find(x=>x.cn==='新宿伊势丹').password")
    q(".wf-bar > button").click()
    expect(q("dialog.wf-modal .wf-card")).to_have_count(3)
    zoom=q(".wf-modal .wf-card").nth(1)
    zoom.press("Enter")
    expect(q(".wf-modal .wf-card:visible")).to_have_count(1)
    expect(zoom.locator(".wf-ja")).to_contain_text("パスワード")
    zoom.press("Enter")
    expect(q(".wf-modal .wf-card:visible")).to_have_count(3)
    page.keyboard.press("Escape")
    expect(q(".wf-bar > button")).to_be_focused()
    page.context.set_offline(False)
    page.evaluate("location.hash='home'")
    q("#ds-theme-select").select_option("washi")
    q("#landscape-button").click()
    for light in ["day", "night"]:
        q("#view-light").select_option(light)
        for season in ["spring", "summer", "autumn", "winter"]:
            q("#view-season").select_option(season)
            css = q(".view-sample").evaluate("n=>getComputedStyle(n).backgroundImage")
            assert ("sun-"+season if light=="day" else "moon-") in css, css
    page.keyboard.press("Escape")
    q("#locale-select").select_option("ja")
    expect(q("#reading-mode")).to_have_value("off")
    expect(q("#main [data-v161-ruby]")).to_have_count(0)
    q("#folio-trigger").click()
    q("#reading-mode").select_option("hira")
    page.keyboard.press("Escape")
    page.wait_for_function("document.querySelectorAll('#main rt').length>10")
    for mode in ["kata", "off"]:
        q("#folio-trigger").click()
        q("#reading-mode").select_option(mode)
        page.keyboard.press("Escape")
        q("#locale-select").select_option("zh")
        page.reload()
        q("#locale-select").select_option("ja")
        expect(q("#reading-mode")).to_have_value(mode)
        if mode=="off":
            expect(q("#main [data-v161-ruby]")).to_have_count(0)
        else:
            page.wait_for_function("Array.from(document.querySelectorAll('#main rt')).some(n=>n.textContent.includes('セイカツ'))")
    print("Wi-Fi entry points, offline search, public copy, phrase cards, eight scenes and Japanese preferences passed")


root = Path(__file__).resolve().parent.parent
with Local(("127.0.0.1", 0), functools.partial(Quiet, directory=str(root))) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
    try:
        tab = browser.new_page(viewport={"width":390, "height":844}, reduced_motion="reduce")
        errors = []
        tab.on("pageerror", lambda e: errors.append(str(e)))
        check(tab, "http://127.0.0.1:" + str(server.server_port))
        assert not errors, errors
    finally:
        browser.close()
        server.shutdown()
