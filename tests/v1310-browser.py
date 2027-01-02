"""Bilingual STEM navigation, lookups, calculations and responsive layouts."""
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
    q = p.locator
    p.set_default_timeout(16000)
    p.goto(base+'?lang=zh-CN#language-learning')
    q('a[href="#periodic-table"]:visible').first.click()
    expect(q('.s-cell')).to_have_count(118)
    q('.s-bar input').fill('lv')
    expect(q('.s-detail')).to_contain_text('铝')
    q('.s-bar input').fill('さんそ')
    expect(q('.s-detail')).to_contain_text('酸素')
    q('.s-bar input').fill('118')
    expect(q('.s-detail')).to_contain_text('无标准原子量')
    expect(q('.s-detail a')).to_have_count(0)
    q('.s-bar input').fill('')
    q('.s-bar button').click()
    q('.s-list button[value="26"]').click()
    expect(q('.s-detail')).to_contain_text('てつ')
    q('.s-bar button').click()
    q('.s-tabs a[href="#chem-dictionary"]').click()
    q('.s-bar input').fill('C₆H₁₂O₆')
    expect(q('.s-row')).to_have_count(2)
    q('.s-row a').first.click()
    expect(q('.s-mass')).to_contain_text('180.156')
    q('.s-examples button').last.click()
    expect(q('.s-mass')).to_contain_text('249.677')
    q('.s-fields select').select_option('mol')
    q('.s-fields input').first.fill('0.25')
    q('.s-fields input').last.fill('500')
    expect(q('.s-answer')).to_contain_text('0.5 mol/L')
    q('.s-fields input').last.fill('0')
    expect(q('.s-answer')).to_contain_text('体积须大于零')
    q('.s-inputs input').fill('Tc')
    expect(q('.s-convert')).to_be_hidden()
    expect(q('.s-mass')).to_contain_text('无法计算')
    q('.s-inputs input').fill('H2O')
    q('.s-fields input').last.fill('')
    q('.s-tabs a[href="#math-formulas"]').click()
    q('.s-bar input').fill('勾股')
    expect(q('.s-row')).to_contain_text('三平方')
    q('.s-tabs a[href="#subject-terms"]').click()
    q('.s-results>.s-action').click()
    expect(q('.s-row')).to_have_count(48)
    q('.s-bar select').first.select_option("2")
    q('.s-bar input').fill('うんどうえねるぎー')
    expect(q('.s-row')).to_contain_text('动能')
    q('.s-bar select').first.select_option('')
    q('.s-bar input').fill('分子')
    expect(q('.s-row').first).to_contain_text('numerator')
    expect(q('.s-row').nth(1)).to_contain_text('molecule')
    q('.s-stage').select_option('2')
    q('.s-bar input').fill('eigenvalue')
    expect(q('.s-row')).to_contain_text('固有値')
    q('.s-stage').select_option('0')
    q('.s-empty button').click()
    expect(q('.s-row')).to_have_count(24)
    q('.s-tabs a[href="#math-formulas"]').click()
    q('.s-stage').select_option('2')
    q('.s-bar input').fill('Bayes')
    expect(q('.s-row')).to_contain_text('贝叶斯')
    expect(q('.s-row [lang=en]')).to_contain_text('Likelihood')
    q('.s-tabs a[href="#chem-dictionary"]').click()
    q('.s-bar input').fill('potassium alum')
    expect(q('.s-row')).to_contain_text('明矾')
    q('.s-row a').click()
    expect(q('.s-mass')).to_contain_text('12H₂O')
    p.evaluate("location.hash='tools'")
    q('#life-tools a[href="#chem-calculator"]').click()
    expect(q('.s-calc')).to_be_visible()
    print('Five modules passed',flush=True)
    for name in ['元素周期表','化学计算','学科术语','数学公式','化学辞典']:
        q('#v1401-global-search').click()
        q('#v1401-dialog-query').fill(name)
        q('#v1401-dialog-query').press('Enter')
        expect(q('#search-page .result-card').first).to_be_visible()
        expect(q('#search-page')).to_contain_text(name)
    print('Search passed',flush=True)
    themes=q('#ds-theme-select option').evaluate_all("items=>items.map(x=>x.value)")
    assert len(themes)==6
    for i,theme in enumerate(themes+themes[:2]):
        lang=['zh-CN','ja','en','zh-Hant','ko','vi','my','zh-CN'][i%8]
        width=[1440,390,768,320,430,375,360,390][i%8]
        p.set_viewport_size(dict(width=width,height=860))
        p.goto(base+'?lang='+lang+'#periodic-table')
        q('#ds-theme-select').select_option(theme)
        expect(q('.s-cell')).to_have_count(118)
        if width==390 and lang=='ja':
            expect(q('.s-list .s-period')).to_have_count(7)
            expect(q('.s-list button.s-cell:visible')).to_have_count(2)
            q('.s-period summary').nth(5).click()
            gold=q('.s-list button[value="79"]')
            gold.click()
            expect(q('.s-list button[value="79"] + .s-detail')).to_contain_text('Au')
            assert p.evaluate('scrollY>300')
            gold.click()
            expect(q('.s-detail')).not_to_be_visible()
            q('.s-bar input').fill('O')
            expect(q('.s-list .s-detail')).to_contain_text('酸素')
            q('.s-bar input').fill('')
            p.set_viewport_size(dict(width=1024,height=860))
            expect(q('.s-grid .s-cell')).to_have_count(118)
            p.set_viewport_size(dict(width=width,height=860))
            expect(q('.s-list .s-period')).to_have_count(7)
            q('.s-bar button').click()
            expect(q('.s-grid .s-cell')).to_have_count(118)
        for course in p.evaluate("Science.routes"):
            p.evaluate("r=>location.hash=r",course)
            expect(q('.science[data-course="'+course+'"]')).to_be_visible()
            overflow=p.evaluate("""()=>['.science','.s-fields','.s-calc','.s-row','.s-bar','.s-detail','.s-tabs','.s-parts'].flatMap(s=>Array.from(document.querySelectorAll(s))).filter(n=>n.scrollWidth>n.clientWidth+3).map(n=>[n.className,n.clientWidth,n.scrollWidth])""")
            assert not overflow,(theme,lang,course,overflow[:3])
            assert p.evaluate('document.documentElement.scrollWidth')<=width+1,(theme,lang,course)
    p.set_viewport_size(dict(width=680,height=430))  # 1360 × 860 at 200% browser zoom
    for route in p.evaluate("Science.routes"):
        p.evaluate("r=>location.hash=r",route)
        expect(q('.science[data-course="'+route+'"]')).to_be_visible()
        assert p.evaluate("document.documentElement.scrollWidth <= 680")
    expect(q('.science-nav a:visible')).to_have_count(2)
    q('.section-index .section-more').click()
    expect(q('.section-sheet a[href="#phrases"]')).to_be_visible()
    p.keyboard.press('Escape')
    q('.s-tabs a[href="#math-formulas"]').click()
    q('.s-bar input').fill('求根公式')
    expect(q('.s-frac')).to_contain_text('2a')
    assert not errors, errors
    print('All six themes and seven interface languages passed')


root = pathlib.Path(__file__).resolve().parents[1]
with Local(("127.0.0.1", 0), functools.partial(Quiet, directory=str(root))) as server:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
            run(browser.new_page(viewport={"width":1340,"height":800},
                reduced_motion="reduce",service_workers="block"),f"http://127.0.0.1:{server.server_port}/")
            browser.close()
    finally:
        server.shutdown()
