"""Local smoke test for the three 2.0 layouts, without access to a real profile."""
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


def run(page, base):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(6000)
    q = page.locator

    def visit(route, selector):
        page.evaluate('r=>location.hash=r', route)
        expect(q(selector).first).to_be_visible()

    def theme(key):
        q('#ds-theme-select').select_option(key)

    page.goto(base + '?lang=zh-CN#home')
    trigger = q('#folio-editions')
    samples = q('#folio-samples')
    trigger.click()
    expect(samples.locator('button[data-sample]')).to_have_count(6)
    expect(samples.locator('[aria-pressed=true]')).to_be_focused()
    page.keyboard.press('End')
    expect(samples.locator('[data-sample=aero]')).to_be_focused()
    page.keyboard.press('Escape')
    expect(samples).not_to_be_visible()
    expect(trigger).to_be_focused()
    q('#folio-trigger').click()
    q('#folio-options .view-reader').click()
    expect(q('dialog[open]')).to_be_visible()
    page.keyboard.press('Escape')
    page.keyboard.press('Escape')
    expect(q('.folio-find, .folio-suggestions')).to_have_count(0)
    q('#v1401-global-search').click()
    expect(q('#v1401-search-dialog')).to_be_visible()
    q('#v1401-dialog-query').fill('住民票')
    expect(q('.v1700-suggestions button small').first).to_have_text('词汇与情景')
    expect(q('.v1700-suggestions button small').nth(1)).to_have_text('生活指南')
    expect(q('.v1401-dialog-links')).not_to_be_visible()
    page.keyboard.press('Escape')
    expect(q('#v1401-global-search')).to_be_focused()
    q('.week-add').click()
    draft = q('.lc-dialog input[type=text]')
    draft.fill('Private task')
    page.keyboard.press('Escape')
    assert page.evaluate('v15State.tasks.length') == 0
    q('.week-add').click()
    draft.fill('Private task')
    q('.lc-dialog button[type=submit]').click()
    expect(q('.folio-week a.scheduled[aria-current=date]')).to_be_visible()
    expect(q('.week-add')).to_be_focused()
    assert 'Private task' not in q('main').inner_text()
    page.reload()
    expect(q('.folio-week a.scheduled[aria-current=date]')).to_be_visible()
    assert page.evaluate('v15State.tasks.length') == 1
    expect(q('.v141-hub input[type=search]')).to_have_count(0)
    q('#v1401-global-search').click()
    lookup=q('#v1401-dialog-query')
    lookup.fill('seichi')
    q('.search-scopes button').last.click()
    expect(lookup).to_have_value('seichi')
    site=q('.search-site .front-site').first
    expect(site).to_have_attribute('href','https://www.seichi-map.com/')
    q('.search-site [data-bookmark]').first.click()
    expect(q('.search-site [aria-pressed=true]')).to_have_count(1)
    lookup.press('Enter')
    expect(q('.ls13-search').first).to_have_value('seichi')
    q('.directory-entry [data-bookmark][aria-pressed=true]').first.click()
    visit('my-life-tools','#pin-search')
    q('#pin-search').fill('日期')
    q('.tool-options button').first.click()
    expect(q('.tool-pin [aria-pressed=true]')).to_have_count(1)
    page.reload()
    q('.tool-pin [aria-pressed=true]').first.click()
    expect(q('.tool-pin [aria-pressed=true]')).to_have_count(0)
    visit('life-check', '.v1400-form')
    expect(q('#v1400-home')).to_be_hidden()
    before = page.evaluate('v15State.tasks.length')
    q('.v1400-form select').first.select_option('student')
    q('.v1400-form select').nth(1).select_option('week')
    q('.v1400-form button').click()
    q('.v1400-task input').nth(1).check()
    q('.v1400-form input[type=date]').fill('2027-03-09')
    expect(q('.v1400-task input:checked')).to_have_count(2)
    q('.check-selection button').click()
    expect(q('.v1400-task input:not(:checked)')).to_have_count(0)
    q('.check-selection button').click()
    expect(q('.v1400-task input:checked')).to_have_count(0)
    visit('life-events', '.lsj-event-workspace')
    q('[data-event=moving]').click()
    date = q('.lsj-event-workspace input[type=date]')
    kind = q('.lsj-event-workspace select')
    date.fill('2027-03-09')
    kind.select_option('cross')
    q('.v17-plan-row input').first.uncheck()
    q('[data-event=arrival]').click()
    q('[data-event=moving]').click()
    expect(date).to_have_value('2027-03-09')
    expect(kind).to_have_value('cross')
    expect(q('.v17-plan-row input').first).not_to_be_checked()
    assert page.evaluate('v15State.tasks.length') == before
    visit('phrases', '.scene-card')
    scene=q('.scene-card').first
    scene.locator('summary h3').click()
    expect(scene.locator('.lsj-dialogue-original').first).to_be_visible()
    scene.locator('summary').press('Enter')
    expect(scene.locator('.dialogue').first).not_to_be_visible()
    scene.locator('.bookmark-btn').click()
    expect(scene.locator('.bookmark-btn')).to_have_attribute('aria-pressed','true')
    expect(scene.locator('details[open]')).to_have_count(0)
    scene.locator('.bookmark-btn').click()
    visit('language-learning', '.language-lookup')
    q('.language-lookup input').fill('しききん')
    q('.language-lookup button.primary').click()
    expect(q('#tools-content .word-search')).to_have_value('しききん')
    expect(q('.word-card h4').first).to_contain_text('敷金')
    q('.word-options button').last.click()
    q('.word-options button[aria-expanded]').click()
    q('#tools-content .word-search').fill('在留')
    expect(q('.word-card details[open]').first).to_be_visible()
    expect(q('.word-card details:not([open])')).to_have_count(0)
    q('.word-options button').last.click()
    expect(q('.word-card details[open]')).to_have_count(0)
    visit('life-journey', '.folio-procedures')
    q('.folio-procedures input').fill('住民票')
    q('.folio-procedures button').click()
    expect(q('#v26-search')).to_have_value('住民票')
    q('.v26-results a[href="#life-db-copy"]').first.click()
    q('.v26-plan input[type=checkbox]').first.check()
    assert q('.v26-meter').evaluate('n=>n.value') == 1
    q('.counter-actions .show-phrase').click()
    phrase=q('.counter-card p')
    expect(phrase).to_have_text(q('.v26-layout blockquote').inner_text())
    old_size=phrase.evaluate('n=>parseFloat(getComputedStyle(n).fontSize)')
    q('.counter-size button').nth(1).click()
    assert phrase.evaluate('n=>parseFloat(getComputedStyle(n).fontSize)')>old_size
    page.keyboard.press('Escape')
    expect(q('.counter-actions .show-phrase')).to_be_focused()
    expect(q('.v26-plan input[type=checkbox]').first).to_be_checked()
    visit('tools', '.tool-filter')
    if page.viewport_size['width'] < 1080:
        categories=q('.tool-categories button')
        categories.last.click()
        expect(q('.v161-tool-entry:visible')).to_have_count(4)
        q('.tool-filter').fill('工资')
        expect(q('.v161-tool-entry:visible')).to_have_count(1)
        q('.tool-filter').press('Escape')
        expect(categories.last).to_have_attribute('aria-pressed','true')
        expect(q('.v161-tool-entry:visible')).to_have_count(4)
    visit('tools-budget', '#tool-label-food')
    rent = q('input[data-amount=rent]')
    rent.fill('70000')
    expect(q('.tool-total')).to_contain_text('70,000')
    q('input[data-amount=tuition]').fill('360000')
    expect(q('.cost-share strong')).to_have_text(['70%', '30%'])
    trigger.click()
    samples.locator('[data-sample=frost]').click()
    expect(samples).not_to_be_visible()
    expect(q('html')).to_have_attribute('data-theme','frost')
    expect(rent).to_have_value('70000')
    visit('tools-rent', '#tool-label-deposit')
    rent.fill('80000')
    q('input[data-amount=deposit]').fill('2')
    expect(q('.tool-total')).to_contain_text('240,000')
    expect(q('.tool-results')).to_contain_text('160,000')
    visit('home', '.folio-week')
    q('.folio-week a:not([aria-current])').first.click()
    expect(q('.lc-day[aria-pressed=true]')).to_be_visible()
    assert not q('.lc-day[aria-pressed=true][aria-current=date]').count()
    visit('apps', '.ls13-filters input')
    picks = q('.ls13-res-grid > [data-pick]')
    expect(picks).to_have_count(5)
    assert picks.evaluate_all("nodes=>nodes.map(n=>n.dataset.pick)") == ['neighborhood','travel','noise','coupon','blog']
    assert q('.directory-entry').evaluate_all('''cards=>new Set(cards.slice(0,5).map(card=>
        [card,card.querySelector('.resource-visit')].map(n=>getComputedStyle(n).backgroundColor).join('|'))).size===1''')
    picks.first.locator('[data-bookmark]').click()
    q('.ls13-type').select_option('saved')
    expect(q('.directory-entry')).to_have_count(1)
    q('.directory-entry [data-bookmark]').click()
    expect(q('.directory-entry')).to_have_count(0)
    q('#saved-note button').click()
    expect(q('.directory-entry')).to_have_count(1)
    q('.ls13-type').select_option('all')
    expect(picks.nth(3).locator('.resource-visit')).to_have_attribute('href','https://otokuban.jp/')
    may = 'https://may-money.com/zh/'
    expect(picks.nth(4).locator('.resource-visit')).to_have_attribute('href',may)
    guide = picks.nth(4).locator('.resource-help')
    guide.scroll_into_view_if_needed()
    bounds = "nodes=>nodes.map(n=>[n.offsetTop,n.offsetHeight])"
    cards = picks.evaluate_all(bounds)
    guide.click()
    expect(q('.resource-guide .resource-visit')).to_have_attribute('href',may)
    expect(q('.resource-guide h2')).to_have_text('May 的日本情报屋')
    assert picks.evaluate_all(bounds)==cards
    page.keyboard.press('Escape')
    expect(guide).to_be_focused()
    assert picks.evaluate_all(bounds)==cards
    q('.ls13-filters input').first.fill('seichi')
    expect(q('a.resource-visit:visible').first).to_have_attribute('href','https://www.seichi-map.com/')
    visit('support-4', '.material-desk')
    first = q('.material-desk .support-check input').first
    sel = q('.material-desk select')
    initial = sel.input_value()
    first.check()
    meter = q('.material-status progress')
    expect(meter).to_have_js_property('value',1)
    sel.select_option('renew' if initial != 'renew' else 'address')
    expect(meter).to_have_js_property('value',0)
    expect(q('.material-desk .support-actions')).to_be_visible()
    if sel.input_value() == 'renew':
        expect(q('.material-desk a[href*="moj.go.jp"]')).to_be_visible()
    sel.select_option(initial)
    expect(first).to_be_checked()
    visit('apps-blogger', '.ls13-filters input')
    q('.ls13-filters input').first.fill('May 的日本情报屋')
    expect(q('a.resource-visit:visible').first).to_have_attribute('href',may)
    visit('lab-lever', '.lab-stats')
    old = q('.lab-stats').inner_text()
    q('.lab-controls input').first.press('ArrowLeft')
    expect(q('.lab-stats')).not_to_have_text(old)
    visit('home', '.v1700-journey-main')
    def shortcut_color():
        return q('.d2-quick-grid .d2-icon svg').first.evaluate('n=>getComputedStyle(n).color')

    theme('washi')
    page.set_viewport_size({'width':1440, 'height':900})
    theme('frost')
    for link in q('#portal-nav a').evaluate_all('links=>links.map(a=>a.hash)'):
        q(f'#portal-nav a[href="{link}"]').click()
        expect(q(f'#portal-nav a[href="{link}"]')).to_have_attribute('aria-current','page')
        expect(q('#portal-nav')).to_have_css('width','114px')
        expect(q('#portal-nav a').first).to_have_css('flex-direction','column')
    visit('home','.v1700-journey-main')
    theme('washi')
    q('.paper-week .folio-week a:not([aria-current])').first.click()
    expect(q('.lc-day[aria-pressed=true]')).to_be_visible()
    expect(q('.paper-week')).not_to_be_visible()
    visit('home','.v1700-journey-main')
    page.evaluate("()=>{Object.assign(v15State.smart,{pref:'東京都',city:'練馬区'});v15State.center.homeSummary=false;v15Save()}")
    page.reload()
    expect(q('#v27-home .city-address')).to_have_count(0)
    theme('frost')
    for width in (390, 820, 1440):
        page.set_viewport_size({'width':width, 'height':860})
        assert q('#v27-home').evaluate("""city=>{
            const a=city.firstElementChild, pin=a.querySelector('svg'), label=a.querySelector('strong');
            const jump=city.querySelector('.v27-jump');
            const rect=n=>n.getBoundingClientRect(), x=n=>rect(n).left+rect(n).width/2, y=n=>rect(n).top+rect(n).height/2;
            return [label,pin,a.querySelector('.v27-chevron')].every(el=>Math.abs(y(el)-y(a))<1)
                && (innerWidth>960 || (Math.abs(x(pin)-x(jump.firstElementChild))<1
                    && Math.abs(rect(label).left-rect(jump.lastElementChild).left)<1));
        }"""),width
    theme('aero')
    expect(q('#v27-home .city-address')).to_have_text('東京都 練馬区')
    theme('washi')
    expect(q('#v27-home')).not_to_contain_text('練馬区')
    page.evaluate("()=>{v15State.center.homeSummary=true;v15Save()}")
    page.reload()
    theme('aero')
    expect(q('#v27-home .city-address')).to_have_count(1)
    expect(q('#v27-home .city-address')).to_have_text('東京都 練馬区')
    theme('washi')
    expect(q('#v27-home')).to_contain_text('練馬区')
    original = shortcut_color()
    q('#folio-trigger').click()
    q('#ds-palette-select').select_option('violet')
    assert shortcut_color() != original
    q('#ds-palette-select').select_option('auto')
    assert shortcut_color() == original
    page.keyboard.press('Escape')
    for width in (360, 1440):
        page.set_viewport_size({'width': width, 'height': 870})
        for name in ('washi', 'seiran', 'editorial', 'frost', 'aurora', 'aero'):
            trigger.click()
            expect(samples).to_be_visible()
            opened=trigger.evaluate('n=>getComputedStyle(n).backgroundColor')
            assert opened!='rgba(0, 0, 0, 0)',(name,opened)
            assert samples.evaluate('n=>n.getBoundingClientRect().right <= innerWidth && n.scrollWidth<=n.clientWidth+1')
            samples.locator(f'[data-sample={name}]').click()
            expect(q('html')).to_have_attribute('data-theme',name)
            page.mouse.move(2,2)
            expect(trigger).to_have_css("background-color","rgba(0, 0, 0, 0)")
            assert '#'+name in q('.brand img').first.evaluate("n=>getComputedStyle(n).content")
            assert q('.shop-sign').count()==12
            if name in ('washi','seiran','editorial'):
                assert q('.home-spread .v1701-info>.desk-link').evaluate_all("""links=>links.length===2 &&
                    links.every(a=>getComputedStyle(a,'::before').content==='none')""")
            if name=='frost':
                assert q('main > .hero').evaluate('n=>parseFloat(getComputedStyle(n).borderBottomRightRadius)>0')
            assert q('#v27-home').evaluate("""city=>{
              const a=city.getBoundingClientRect(),b=document.querySelector('.v1700-journey').getBoundingClientRect();
              return city.nextElementSibling.matches('.v1700-journey') && Math.abs(a.bottom-b.top)<1;
            }"""),(name,width,'split city bar')
            if name in ('washi','seiran'):
                for art in ('.d2-help','.v2300-home'):
                    expected='brush.webp'
                    assert expected in q(art).first.evaluate("n=>getComputedStyle(n,':before').backgroundImage"),(name,art)
            expect(samples.locator('[aria-pressed=true]')).to_have_attribute('data-sample',name)
            for selector, side in [('#v27-home>a','after'),('.v1700-journey-main','before')]:
                art = q(selector).first.evaluate("(n,side)=>getComputedStyle(n,'::'+side).backgroundImage", side)
                assert art=='none',(name,selector,art)
            if name=='washi':
                paint = q('main > .hero').evaluate("n=>getComputedStyle(n,innerWidth>760?'::before':'::after').backgroundImage")
                prefix = 'moon-' if q('html').get_attribute('data-light') == 'night' else 'sun-'
                assert 'assets/folio/'+prefix in paint,paint
            expect(q('#v1401-global-search')).to_be_visible()
            expect(q('.folio-strip')).to_have_count(int(name in ('frost','aurora')))
            expect(q('#main .d2-featured')).to_have_count(0)
            assert q('.d2-quick-link').evaluate_all('''ns=>ns.length===6 && ns.every(n=>{
                const [icon,label]=[n.querySelector("svg"),n.lastChild].map(x=>x.getBoundingClientRect());
                return Math.abs(icon.y+icon.height/2-label.y-label.height/2)<1;
            })'''), (width,name)
            expect(q('#ds-quick-slot .ds-quick-tile')).to_have_count(12)
            assert q('.tool-shelf .ds-section-title').evaluate_all('''heads=>heads.length===2&&heads.every(n=>{
              const centre=el=>el.getBoundingClientRect().top+el.offsetHeight/2;
              return Math.abs(centre(n.querySelector('a'))-centre(n.querySelector('h2')))<1;
            })'''),(width,name)
            has_week = name != 'aero'
            expect(q('.v1700-core a[href="#life-check"]')).to_have_count(1)
            expect(q('.paper-week')).to_have_count(int(has_week))
            if has_week:
                expect(q('.paper-week > a[href="#my-life-calendar"]')).to_be_visible()
                expect(q('.paper-week .folio-week a')).to_have_count(7)
                expect(q('.paper-week [aria-current=date]')).to_have_count(1)
                assert q('.home-spread .desk-link').evaluate_all('ns=>ns.map(n=>n.hash)') == [
                    '#my-life','#tools','#life-journey']
                expect(q('.home-spread .lc-guides > a')).to_have_count(4)
                expect(q('.home-spread .v1700-tools .v1701-info-links > a')).to_have_count(4)
                assert q('.home-spread .v1700-personal .v1701-info-links > a').evaluate_all('ns=>ns.map(n=>n.hash)') == [
                    '#my-life-tasks','#my-life-hours','#my-life-finance','#waste-tools','#my-life-expiry','#smart-life']
                assert q('.home-spread').evaluate('''n=>{
                    const [daily,calc,route]=[...n.querySelectorAll(':scope > article')].map(e=>e.getBoundingClientRect());
                    const links=n.querySelectorAll(':is(.lc-guides,.v1701-info-links)>a');
                    const marks=n.querySelectorAll('.daily-mark');
                    return daily.bottom<route.top && calc.bottom<route.top &&
                      (innerWidth<=760 ? daily.bottom<calc.top : daily.top===calc.top && daily.right<calc.left) &&
                      marks.length===10 && [...marks].every(m=>m.clientWidth>=32 && m.clientWidth===m.clientHeight) &&
                      [...links].every(a=>a.offsetHeight>=44 && a.scrollWidth<=a.clientWidth+1);
                }'''),(width,name)
            else:
                expect(q('.v1700-personal a[href="#my-life-calendar"]')).to_be_visible()
                expect(q('.v1700-core .daily-mark:visible')).to_have_count(10)
                expect(q('.aero-stack .v1700-journey')).to_be_visible()
            assert q('.home-spread').evaluate('''node=>{
                const pos=sel=>Array.from(document.querySelectorAll(sel),e=>e.getBoundingClientRect().left);
                const links=pos('.lc-guides > a > svg'), jumps=pos('#v27-home .v27-jump > svg');
                return links.length===4 && jumps.length===4 && links.every((x,i)=>Math.abs(x-jumps[i])<1);
            }'''), (name,width)
            assert q('.d2-help').evaluate('''node=>{
                const fonts=['h2','p','a'].map(tag=>getComputedStyle(node.querySelector(tag)).fontFamily);
                return new Set(fonts).size===1 && getComputedStyle(node.querySelector('h2')).borderLeftWidth==='0px';
            }''')
            for tag in ('h2','p','a'):
                pair = [q(f'#home-links .{card} {tag}').first.evaluate('''n=>{
                  const css=getComputedStyle(n);
                  return [Math.round(n.getBoundingClientRect().x),css.fontFamily,css.fontSize,css.lineHeight];
                }''') for card in ('v2300-home','d2-help')]
                assert pair[0] == pair[1], (width, name, tag, pair)
            assert q('.v1700-journey > .v2000-cta:first-child').count() == 1
            if name=='frost':
                map_icon = q('.v1701-journey-head .d2-icon svg')
                expect(map_icon).to_be_visible()
                expect(map_icon).not_to_have_css('color', 'rgb(255, 255, 255)')
            links = q('a.folio-more')
            expect(links).to_have_count(3)
            expect(links.last).to_have_attribute('href','#apps')
            assert links.evaluate_all("""ns=>ns.every(n=>n.offsetHeight>=44 && n.querySelector('svg') &&
                getComputedStyle(n).fontSize===getComputedStyle(ns[0]).fontSize)""")
            if name in ('washi','editorial'):
                assert q('#main').evaluate("""root=>{
                    const headings=['.tool-shelf h2','.v141-hub h2','.d2-quick h2','.support-home h2','.v2300-home h2','.d2-help h2'].map(k=>root.querySelector(k))
                    return new Set(headings.map(h=>getComputedStyle(h).fontSize)).size===1 &&
                        (innerWidth>760 || new Set(headings.map(h=>Math.round(h.getBoundingClientRect().x))).size===1)
                }"""),(name,width)
            summary = q('.front-other>summary')
            expect(summary).to_have_css('color', shortcut_color())
            summary.click()
            expect(q('.front-other')).to_have_attribute('open', '')
            expect(q('.front-other .v141-small-category')).to_have_count(15)
            assert q('.front-other').evaluate('n=>n.scrollWidth<=n.clientWidth+1')
            expect(summary.locator('.category-count')).not_to_have_css('color', 'rgba(0, 0, 0, 0)')
            summary.click()
            page.evaluate('window.scrollTo(0,0)')
            a = q('.v1700-journey').bounding_box()
            b = q('.v1700-personal').bounding_box()
            a,b=b,a
            assert a and b and (a['y']+a['height'] <= b['y']+1 or a['x']+a['width'] <= b['x']+1), name
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), name
    page.set_viewport_size({'width': 390, 'height': 856})
    toggles = q('.front-toggle')
    for i in (0, 1):
        toggle = toggles.nth(i)
        before = toggle.bounding_box()['x']
        toggle.click()
        links = q('.v141-resource-preview:visible')
        expect(links).to_have_count(1)
        assert toggle.bounding_box()['x'] == before
        assert links.bounding_box()['width'] >= 300
        toggle.press('Escape')
        expect(links).to_have_count(0)
        expect(toggle).to_be_focused()
    page.set_viewport_size({'width': 1440, 'height': 870})
    expect(q('.aero-scene canvas')).to_have_count(3)
    # Check the actual painted train in the arch, on the stone and during the turnaround.
    assert page.evaluate('''()=>{
        const scene=document.createElement("div"),draw=createBay(scene);
        const rail=scene.querySelector(".bay-rail").getContext("2d");
        const painted=(x,w)=>rail.getImageData(x*2,0,w*2,rail.canvas.height).data
            .some((value,index)=>index%4===3 && value>220);
        for(const light of ["dawn","day","dusk","night"]){
            for(const seconds of [22.6,26.8]){
                draw(light,false,seconds);
                if(painted(160,21)||!painted(182,10))return false;
            }
            draw(light,false,24.6);
            if(painted(160,220))return false;
        }
        return true;
    }''')
    expect(q('html')).to_have_attribute('data-aero-motion','off')
    page.emulate_media(reduced_motion='no-preference')
    expect(q('html')).to_have_attribute('data-aero-motion','on')
    q('#aero-settings').click()
    for phase in ('dawn','day','dusk','night'):
        q('.aero-controls select').select_option(phase)
        assert phase+'.webp' in q('.aero-scene').evaluate('n=>getComputedStyle(n).backgroundImage')
    q('.aero-controls input').check()
    expect(q('html')).to_have_attribute('data-aero-motion','off')
    page.keyboard.press('Escape')
    for route in ('tools-budget','my-life','my-life-calendar','my-life-tasks','my-life-tools','apps'):
        header = '#page-heading' if route in ('tools-budget','apps') else '#v15-page[data-personal-workspace="'+route+'"] .v15-hero'
        visit(route,header+' h1')
        expect(q('#v1400-home')).to_be_hidden()
        ink = 'rgb(255, 255, 255)' if route in ('my-life-tools','apps') else 'rgb(8, 54, 80)'
        expect(q(header+' h1')).to_have_css('color',ink)
    visit('my-life-finance','#life-finance')
    for key,width in [('washi',390),('editorial',1440),('seiran',1440),('aurora',1440),('frost',390),('aero',390)]:
        page.set_viewport_size({'width':width,'height':860})
        theme(key)
        q('#life-finance .lc-content button.primary').click()
        q('.lc-dialog input[type=number]').fill('520')
        q('.lc-dialog [type=submit]').click()
        q('.lc-record').first.scroll_into_view_if_needed()
        feedback = q('.lc-saved')
        expect(feedback).to_be_in_viewport(ratio=1)
        expect(feedback).to_have_css('pointer-events','none')
    assert not errors, errors
    print('Folio navigation, guide, cost comparisons, week, resource, lab, six themes and bay passed')


root = pathlib.Path(__file__).resolve().parents[1]
with Local(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root))) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'))
            try:
                run(browser.new_page(viewport={'width':390,'height':860},
                    reduced_motion='reduce',service_workers='block'),f'http://127.0.0.1:{server.server_port}/')
            finally:
                browser.close()
    finally:
        server.shutdown()
