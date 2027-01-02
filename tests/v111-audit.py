"""Whole-site responsive navigation regression. Called by the existing v18-browser CI."""
import re
from pathlib import Path

ROOT=Path(__file__).resolve().parent.parent
THEMES=['editorial','washi','frost','aurora','seiran']
REPRESENTATIVE=['home','planner','guide','tools','tools-han','apps-bank','my-life','smart-life','life-rights','life-events','local-life','tax-tools','knowledge','support-1','career-job','site-health','schools']
def audit_routes(page):
    raw=(ROOT/'index.html').read_text(encoding='utf-8')
    routes=list(dict.fromkeys(r for s in re.findall(r'data-pages="([^"]+)"',raw) for r in s.split()))
    subs=page.evaluate("()=>[...V161_PRIMARY.map(x=>'tools-'+x[0]),...LS13_GROUPS.map(x=>'apps-'+x[0]),...V15_GUIDES.map(x=>'knowledge-'+x[1]),...V141_TOOLS.map(x=>'extra-tools-'+x[0])]")
    return list(dict.fromkeys(routes+subs))
def expected(route):
    for prefix in ['tools','apps','knowledge','extra-tools']:
        if route.startswith(prefix+'-'): return prefix
    return route

def exercise(page,url=None):
    errors=[]
    def error(e): errors.append(str(e))
    page.on('pageerror',error)
    if url:page.goto(url+'?lang=zh-CN#home',wait_until='load')
    def go(r):
        page.evaluate('(r)=>{location.hash=r}',r)
        page.wait_for_function('(r)=>document.body.dataset.page===r',arg=expected(r))
        # Two animation frames settle synchronous routing and direct-target scrolling.
        page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    def check(r):
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(r,page.evaluate('document.documentElement.scrollWidth-innerWidth'))
        assert page.evaluate('''()=>[...document.querySelectorAll('main [data-pages]')].some(e=>!e.hidden&&e.getBoundingClientRect().height>0)'''),r
        assert not errors,(r,errors)
    page.locator('#ds-theme-select').select_option('editorial')
    routes=audit_routes(page)
    for r in routes:go(r);check(r)
    for theme in THEMES:
        page.locator('#ds-theme-select').select_option(theme)
        for r in REPRESENTATIVE:go(r);check((theme,r))
    page.locator('#ds-theme-select').select_option('editorial')
    go('tools-work')
    fold=page.locator('#life-tools .v111-tool-fold')
    wide=page.evaluate("matchMedia('(min-width:1080px)').matches")
    # v1.23 desktop workspace opens its side directory; mobile remains collapsed.
    assert fold.evaluate('(e)=>e.open')==wide,('tool directory initial state',wide)
    if wide:
        nav=page.locator('#life-tools > .v161-tool-nav')
        content=page.locator('#tools-content')
        assert nav.bounding_box()['x']<content.bounding_box()['x']
        fold.locator(':scope > summary').click()
        assert not fold.evaluate('(e)=>e.open')
    fold.locator(':scope > summary').click()
    assert fold.evaluate('(e)=>e.open')
    assert page.locator('#life-tools .v161-tool-nav a[href="#tax-tools"]').is_visible()
    go('apps-bank');fold=page.locator('.v111-category-fold');assert not fold.evaluate('(e)=>e.open');page.locator('#ls163-resource-results button').click();assert fold.evaluate('(e)=>e.open');assert page.locator('.ls13-category-grid').is_visible()
    go('planner');assert page.locator('#planner .v111-guide-extras').count()==1;assert not page.locator('#planner .v111-guide-extras').evaluate('(e)=>e.open');assert page.locator('#profile-form').is_visible()
    go('guide');assert not page.locator('#career-entry-slot .v111-guide-extras').evaluate('(e)=>e.open');assert page.locator('#stages').is_visible()
    go('life-rights');assert page.locator('.v111-topic').count()==8;assert page.locator('.v111-topic[open]').count()==0;page.locator('.v111-topic summary').first.click();assert page.locator('.v111-topic[open]').count()==1;page.evaluate("ls163Reveal('v17-right-housing-rights')");assert page.locator('#v17-right-housing-rights').is_visible();assert page.locator('#v18-docs').is_visible();page.locator('[data-fold-group=rights] button').first.click();assert page.locator('.v111-topic[open]').count()==8;page.locator('[data-fold-group=rights] button').last.click();assert page.locator('.v111-topic[open]').count()==0
    go('home');page.locator('#v1401-global-search').click();page.locator('#v1401-dialog-query').fill('房东不退押金怎么办');page.locator('#v1401-dialog-query').press('Enter');page.locator('.v172-problem-card button').first.click();page.locator('#v17-right-housing-rights').wait_for(state='visible');assert page.locator('#v17-right-housing-rights').locator('..').locator('..').evaluate('(e)=>e.open')
    def jump_to(index):
        toggle=page.locator('#v15-page .chapter-switch')
        if toggle.is_visible():toggle.click()
        page.locator('#v15-page .v111-jump').nth(index).click()
    go('tax-tools');assert page.locator('.task-sheet[data-calculator]').count()==4;page.locator('.task-choice').last.click();assert page.locator('#v110-history').is_visible();page.locator('.task-choice').first.click();page.locator('.v18-panel').first.locator('input').fill('6500000');assert '890,822' in page.locator('.v18-panel').first.inner_text()
    go('smart-life');page.locator('.task-choice').nth(1).click();assert page.locator('.v18-schedule').is_visible();page.locator('.task-choice').first.click();page.locator('#v15-page input[type=number]').nth(0).fill('180000');page.locator('#v15-page input[type=number]').nth(1).fill('0');page.get_by_role('button',name='保存预算').click();assert page.evaluate('v15State.smart.income')==180000
    go('local-life')
    saved=page.evaluate('v15State.smart.city')
    if saved:
        assert page.locator('.v110-area-controls').is_hidden()
        assert saved in page.locator('.v110-region-header h2').inner_text()
        page.locator('.v27-edit').click()
        assert page.locator('#v110-city').input_value()==saved
    assert page.locator('.v110-area-controls').is_visible()
    assert page.locator('.v111-secondary').count()>=2
    go('phrases');assert page.locator('.v111-scene-fold').count()>0;assert page.locator('.v111-scene-fold[open]').count()==0;page.locator('.v111-scene-fold summary').first.click();assert page.locator('.v111-scene-fold[open] .dialogue').count()>0;page.locator('#phrase-page .word-search').fill('银行');assert page.locator('.v111-scene-fold[open]').count()>0;page.locator('[data-fold-group=scenes] button').last.click();assert page.locator('.v111-scene-fold[open]').count()==0;page.locator('[data-fold-group=scenes] button').first.click();assert page.locator('.v111-scene-fold[open]').count()==page.locator('.v111-scene-fold').count()
    go('words');assert page.locator('.word-card:visible').count()==12;page.locator('.v111-word-actions button').first.click();assert page.locator('.word-card:visible').count()==24;page.locator('#tools-content .word-search').fill('敷金');assert 0<page.locator('.word-card:visible').count()<=24
    go('career-job');assert page.locator('#career-page .v111-section-nav').count()==1;go('disclaimer');assert page.locator('#project-page .v111-section-nav').count()==1
    if url:
        for lang in ['zh-CN','zh-Hant','ja','en','ko','vi','my']:
            page.goto(url+'?lang='+lang+'#life-rights',wait_until='load');check(lang);assert page.locator('.v111-topic').count()==8;assert page.locator('#v15-page .v111-section-nav').is_visible()
    print(f'v1.10.1 layout audit: {len(routes)} routes, {len(THEMES)*len(REPRESENTATIVE)} theme/route combinations, direct-link and interaction checks',flush=True)
    page.remove_listener('pageerror',error)
