import functools,http.server,threading,pathlib,os,json,re
from playwright.sync_api import sync_playwright
from reading_text import base_text
root=pathlib.Path(__file__).resolve().parent.parent
# Read the release dataset independently of the rendered catalog.
source=(root/'v2100-poems.js').read_text(encoding='utf-8')
works=[]
for name in ('V2100_POEMS','V2100_LITERATURE'):
    match=re.search(r'const '+name+r'\s*=\s*(\[[\s\S]*?\n\]);',source)
    assert match is not None,name
    works.extend(json.loads(match.group(1)))
def local_pdf_fixture():
    # Original synthetic two-page fixture. No textbook material or network requests.
    def stream(text):
        payload=f'BT /F1 24 Tf 40 200 Td ({text}) Tj ET'.encode('ascii')
        return b'<< /Length '+str(len(payload)).encode()+b' >>\nstream\n'+payload+b'\nendstream'
    objects=[
        b'<< /Type /Catalog /Pages 2 0 R /Outlines 8 0 R >>',
        b'<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>',
        b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 300] /Resources << /Font << /F1 5 0 R >> >> /Contents 6 0 R >>',
        b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 300] /Resources << /Font << /F1 5 0 R >> >> /Contents 7 0 R >>',
        b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
        stream('Local reader page one'),stream('Local reader page two'),
        b'<< /Type /Outlines /First 9 0 R /Last 9 0 R /Count 1 >>',
        b'<< /Title (Second chapter) /Parent 8 0 R /Dest [4 0 R /Fit] >>']
    pdf=b'%PDF-1.4\n';offsets=[0]
    for i,obj in enumerate(objects,1):
        offsets.append(len(pdf))
        pdf+=str(i).encode()+b' 0 obj\n'+obj+b'\nendobj\n'
    start=len(pdf)
    pdf+=b'xref\n0 '+str(len(offsets)).encode()+b'\n0000000000 65535 f \n'
    for offset in offsets[1:]:
        pdf+=f'{offset:010d} 00000 n \n'.encode()
    return pdf+b'trailer\n<< /Size '+str(len(offsets)).encode()+b' /Root 1 0 R >>\nstartxref\n'+str(start).encode()+b'\n%%EOF\n'

total=len(works)
shared=sum(bool(w.get('cn') and w.get('jp')) for w in works)
text_only=sum(w['level']=='text' for w in works)
index_only=sum(w['level']=='index' for w in works)
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        exe=os.environ.get('CHROMIUM_EXECUTABLE')
        b=p.chromium.launch(headless=True,**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
        for width in (320,390,1440):
            ctx=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce')
            page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            for lang in ('zh-CN','zh-Hant','ja','en','ko','vi','my'):
                page.goto(base+'?lang='+lang+'#home')
                tiles=page.locator('#ds-quick-slot .ds-quick-tile');tiles.first.wait_for()
                assert tiles.count()==12
                assert page.locator('.d2-quick-grid>.d2-quick-link').count()==6
                assert page.locator('#home-links .v141-tools-bar').count()==0
                assert page.locator('#ds-quick-slot a[href="#classical-poetry"]').count()==1
                assert len(set(tiles.evaluate_all('(ns)=>ns.map(n=>n.getAttribute("href"))')))==12
                boxes=tiles.evaluate_all('(ns)=>ns.map(n=>n.getBoundingClientRect().height)')
                assert max(boxes)-min(boxes)<=2,(lang,width,boxes)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
                page.goto(base+'?lang='+lang+'#language-learning')
                assert page.locator('.v1701-language-hub a[href="#classical-poetry"]').is_visible()
                page.locator('.v1701-language-hub a[href="#classical-poetry"]').click()
                page.locator('.v2100-detail').wait_for()
                assert page.locator('.v2100-poem-choice').count()==20
                assert page.locator('.v2100-result-count').inner_text()==f'{total} / {total}'
                assert page.locator('.v2100-reading ruby').count()>0
                assert page.locator('.v2100-reading[data-reading-kind="ja"] ruby').count()>0
                # The two actions must stay inside the banner with room to tap,
                # even after long translations wrap or the disclosure opens.
                banner=page.locator('.v213-head')
                toggle=banner.locator('summary')
                for expanded in (False,True):
                    if expanded:toggle.click()
                    assert banner.locator('details').evaluate('n=>n.open')==expanded
                    assert banner.evaluate('''head=>{
                        const box=head.getBoundingClientRect();
                        const controls=[...head.querySelectorAll('a,summary')].map(n=>n.getBoundingClientRect());
                        return controls.length===2 && controls.every(r=>r.height>=43.9 &&
                            r.left>=box.left+8 && r.right<=box.right-8 && r.bottom<=box.bottom-8) &&
                            (controls[0].right<=controls[1].left || controls[0].bottom<=controls[1].top);
                    }'''),(lang,width,expanded)
                toggle.click()
                expected_author={'zh-CN':'名家专题','zh-Hant':'名家專題','ja':'名家特集','en':'Author collections','ko':'작가별 작품','vi':'Tác phẩm theo tác giả','my':'စာရေးသူအလိုက် လက်ရာများ'}[lang]
                assert base_text(page.locator('.v220-knowledge-card').first.locator('summary')).strip()==expected_author,(lang,width)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
            page.goto(base+'?lang=zh-CN#classical-poetry')
            page.locator('.v2100-controls input[type=search]').fill('登高')
            assert page.locator('.v2100-poem-choice[data-poem-id="climbing"]').count()==1
            assert page.locator('.v2100-title h2').inner_text()=='登高'
            page.locator('.v2100-controls input[type=search]').fill('')
            page.locator('.v2100-controls select').first.select_option('shared')
            assert page.locator('.v2100-result-count').inner_text()==f'{shared} / {total}'
            assert page.locator('.v2100-poem-choice').count()==min(20,shared)
            page.locator('.v2100-controls select').first.select_option('all')
            page.locator('.v2100-controls input[type=search]').fill('春晓')
            page.locator('.v2100-poem-choice[data-poem-id="spring-dawn"]').click()
            page.locator('.v2100-check input').first.uncheck()
            assert page.locator('.v2100-reading ruby').count()==0
            page.locator('.v2100-check input').last.check()
            assert page.locator('.v2100-char').count()==0
            page.locator('.v2100-original button').click()
            assert page.locator('.v2100-char').count()==20
            assert page.locator('#portal-nav a[href="#language-learning"]').get_attribute('aria-current')=='page'
            page.locator('.v2100-controls input[type=search]').fill('')
            assert page.locator('.v2100-summary').count()==0
            assert page.locator('.v213-library-controls select').count()==4
            assert page.locator('.v213-library-controls option[value="study"]').count()==0
            assert page.locator('.v2100-result-count').inner_text()==f'{total} / {total}'
            assert page.locator('.v2100-pager button').last.is_enabled()
            first_ids=page.locator('.v2100-poem-choice').evaluate_all('(ns)=>ns.map(n=>n.dataset.poemId)')
            page.locator('.v2100-pager button').last.click()
            assert page.locator('.v2100-pager span').inner_text().startswith('2 /')
            second_ids=page.locator('.v2100-poem-choice').evaluate_all('(ns)=>ns.map(n=>n.dataset.poemId)')
            assert len(second_ids)==min(20,total-20) and not set(first_ids).intersection(second_ids)
            page.locator('.v2100-pager button').first.click()
            assert page.locator('.v2100-pager span').inner_text().startswith('1 /')
            page.locator('.v213-library-controls input').fill('zzzz-no-such-classic-xxxx')
            assert page.locator('.v2100-result-count').inner_text()==f'0 / {total}'
            assert page.locator('.v2100-poem-choice').count()==0
            assert page.locator('.v2100-reading').count()==0
            assert not page.locator('.v2100-pager button').last.is_enabled()
            page.locator('.poem-clear').click()
            assert page.locator('.v213-search').input_value()==''
            assert page.locator('.v2100-result-count').inner_text()==f'{total} / {total}'
            assert page.locator('.poem-clear').count()==0
            page.locator('.v213-library-controls select').nth(3).select_option('prose')
            page.locator('.v2100-controls input[type=search]').fill('陋室铭')
            assert page.locator('.v213-parallel-prose').is_visible()
            assert '山不在高' in page.locator('.v213-pair-original').first.inner_text()
            page.locator('.v213-library-controls select').nth(3).select_option('all')
            page.locator('.v213-library-controls input').fill('短歌行')
            page.locator('.v2100-poem-choice[data-poem-id="short-song"]').click()
            page.wait_for_function("() => {const e=document.querySelector('.v2100-title');const r=e.getBoundingClientRect();return r.top>=0&&r.top<innerHeight-120;}")
            assert page.locator('.v213-pair').count()==32
            assert '对酒当歌' in page.locator('.v213-pair').first.locator('[data-reading-kind="original"]').inner_text()
            for layer in ('pinyin','kun','ja','zh'):
                assert page.locator('.v213-pair').first.locator(f'[data-reading-kind="{layer}"]').count()==1
            page.locator('.v2100-check input').first.check()
            assert page.locator('.v213-pair').first.locator('[data-reading-kind="ja"] ruby').count()>0
            if width<760:
                page.locator('.v213-back').click()
                page.wait_for_function("() => {const r=document.querySelector('.v2100-poem-choice[aria-pressed=true]').getBoundingClientRect();return r.top>=0&&r.bottom<innerHeight;}")
            page.locator('.v2102-reader-controls select').nth(1).select_option('sections')
            assert page.locator('.v2100-original').count()==1
            page.locator('.v2102-reader-controls select').nth(1).select_option('all')
            assert page.locator('.v213-pair').count()==32
            page.locator('.v213-library-controls input').fill('矛盾')
            page.locator('.v213-library-controls select').first.select_option('japan')
            assert page.locator('.v2100-title h2').inner_text()=='矛盾'
            assert page.locator('.v213-parallel-prose').count()==1
            page.locator('.v213-library-controls input').fill('漱石枕流')
            assert page.locator('.v2100-title h2').inner_text()=='漱石枕流'
            assert page.locator('.v213-pair').count()==3
            assert page.locator('.v2100-sources a[href*="100000036/103"]').count()==1
            boxes=page.locator('.v213-library-controls select').evaluate_all('(ns)=>ns.map(n=>n.getBoundingClientRect().top)')
            assert (max(boxes)-min(boxes)<2) if width==1440 else (abs(boxes[0]-boxes[1])<2)
            page.goto(base+'?lang=zh-CN#classical-poetry')
            page.locator('.v220-knowledge-card').first.locator('summary').click()
            page.locator('.v220-author-filter').filter(has_text='苏轼').click()
            assert page.locator('.v213-library-controls select').nth(2).input_value()=='苏轼'
            assert page.locator('.v220-work-knowledge').count()==1
            page.locator('.v213-library-controls select').nth(2).select_option('all')
            page.locator('.v213-library-controls input').fill('赤壁赋')
            assert page.locator('.v2100-title h2').inner_text()=='赤壁赋'
            assert page.locator('.v213-parallel-prose').count()==1
            assert page.locator('.v213-pair').count()==5
            assert page.locator('.v220-partial-pair').count()==0
            for kind in ['original','pinyin','kun','ja','zh']:
                assert page.locator('.v213-pair [data-reading-kind="'+kind+'"]').count()==5,kind
            assert '拼音、训读与假名尚待补齐' not in page.locator('.v2100-detail').inner_text()
            page.locator('.v220-work-knowledge summary').click()
            assert '苏轼' in page.locator('.v220-profile').inner_text()
            page.locator('.v220-work-knowledge .v220-related').filter(has_text='短歌行').click()
            assert page.locator('.v2100-title h2').inner_text()=='短歌行'
            assert page.locator('.v213-pair').count()==32
            page.locator('.v220-knowledge-card').nth(1).locator('summary').click()
            assert page.locator('.v220-grammar-item').count()==27
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            for title,work_id,rows in [('过秦论','qin-essay',5),('谏逐客书','expulsion',5),('滕王阁序','teng-pavilion',7),('上枢密韩太尉书','han-letter',4)]:
                page.locator('.v213-library-controls input').fill(title)
                page.locator(f'.v2100-poem-choice[data-poem-id="{work_id}"]').click()
                assert page.locator('.v213-pair').count()==rows,work_id
                for layer in ('original','pinyin','kun','ja','zh'):
                    assert page.locator(f'.v213-pair [data-reading-kind="{layer}"]').count()==rows,(work_id,layer)
                assert page.locator('.v213-pair [data-reading-kind="ja"] ruby').count()>0,work_id
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(work_id,width)
                mode=page.locator('.v2102-reader-controls select').nth(1)
                mode.select_option('sections')
                assert page.locator('.v2103-prose').evaluate('''n=>{
                    const title=n.parentElement.querySelector('.v2100-title');
                    const line=n.querySelector('.v2100-line');
                    return n.clientWidth>=title.clientWidth-2 && parseFloat(getComputedStyle(n).paddingLeft)>=12 &&
                        line.clientWidth>=title.clientWidth*.86 && n.scrollWidth<=n.clientWidth+1 &&
                        [...n.querySelectorAll('.v2100-line')].every(p=>p.scrollWidth<=p.clientWidth+1);
                }'''),(work_id,width)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(work_id,width)
                mode.select_option('all')
            page.goto(base+'?lang=ja#my-life-expiry')
            assert base_text(page.locator('#v15-expiry .v220-action-link'))=='更新ガイド →'
            page.goto(base+'?lang=ja#my-life-settings')
            assert page.locator('#v220-backup .v220-actions button').count()==3
            assert base_text(page.locator('#v220-backup .v220-actions button').nth(1))=='JSON読込'
            assert page.locator('#v220-backup input[type=file]').is_hidden()
            assert base_text(page.locator('#v220-backup .v220-file-name'))=='ファイルが選択されていません'
            page.locator('#v220-backup input[type=file]').set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':b'{}'})
            assert 'invalid.json' in base_text(page.locator('#v220-backup .v220-file-name'))
            page.locator('#v220-backup p[role=status]').last.wait_for(state='visible')
            assert '読込に失敗' in base_text(page.locator('#v220-backup p[role=status]').last)
            for theme in ('editorial','washi','frost','aurora','seiran'):
                page.locator('#ds-theme-select').select_option(theme)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(theme,width)
                page.locator('.v1700-subnav a[href="#my-life-expiry"]').click()
                page.locator('#v15-expiry').wait_for()
                assert all(h>=44 for h in page.locator('#v15-expiry .v220-actions>*').evaluate_all('(ns)=>ns.map(n=>n.getBoundingClientRect().height)'))
                page.locator('.v1700-subnav a[href="#my-life-settings"]').click()
                page.locator('#v220-backup').wait_for()
                assert all(h>=44 for h in page.locator('#v220-backup .v220-actions>*').evaluate_all('(ns)=>ns.map(n=>n.getBoundingClientRect().height)'))
            page.goto(base+'?lang=ja#extra-tools-calendar')
            year=page.locator('#ls13-calendar-year');year.select_option('2027')
            page.locator('#ls13-calendar-month').select_option('3')
            assert '春分の日' in base_text(page.locator('.ls13-calendar [data-date="2027-03-21"]'))
            assert '振替休日' in base_text(page.locator('.ls13-calendar [data-date="2027-03-22"]'))
            assert page.locator('.v2102-holiday-row').count()==17
            page.goto(base+'?lang=ja#home')
            entry=page.locator('#ds-quick-slot a[href="#extra-tools-kana"]')
            assert 'ふりがな' in base_text(entry)
            entry.click()
            panel=page.locator('#ls13-tool-kana')
            panel.wait_for()
            assert 'ふりがな振り' in base_text(panel.locator('h3'))
            old_input=panel.locator('textarea').first
            old_input.fill('コンニチハ')
            panel.get_by_role('button',name='→ ひらがな',exact=True).click()
            assert panel.locator('textarea').nth(1).input_value()=='こんにちは'
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            page.locator('#lsj-article-tab').click()
            assert page.locator('#lsj-kana-basic').is_hidden()
            article=page.locator('#lsj-furigana-input')
            result=page.locator('#lsj-furigana-output')
            preview=page.locator('#lsj-furigana-preview')
            mode=page.locator('#lsj-furigana-mode')
            article.fill('こんにちは\nコンニチハ')
            mode.select_option('all-hira')
            page.locator('#lsj-furigana-convert').click()
            assert result.input_value()=='こんにちは\nこんにちは'
            if width==390:
                article.fill('今日は日本語を勉強します。\n明日、図書館へ行きます。 <b>')
                mode.select_option('ruby-hira')
                page.locator('#lsj-furigana-convert').click()
                page.wait_for_function("document.querySelector('#lsj-furigana-preview ruby') !== null",timeout=60000)
                assert preview.locator('ruby').count()>=5
                assert '日本語（にほんご）' in result.input_value()
                assert preview.locator('b').count()==0
                page.locator('#lsj-furigana-format').select_option('html')
                assert '<ruby>' in result.input_value() and '&lt;b&gt;' in result.input_value()
                mode.select_option('all-hira')
                assert 'にほんご' in result.input_value() and '図書館' not in result.input_value()
                mode.select_option('ruby-kata')
                assert 'ニホンゴ' in preview.inner_text()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                article.fill('新しい文章')
                assert result.input_value()=='' and preview.is_hidden()
            page.goto(base+'?lang=zh-CN#language-learning')
            page.locator('.v1701-language-hub a[href="#textbook-library"]').click()
            page.locator('.v2300-book').first.wait_for()
            assert page.locator('.v2300-book').count()==(6 if width<=760 else 12)
            def section(key,tab=page):
                select=tab.locator('.library-select')
                if select.is_visible():select.select_option(key)
                else:tab.locator(f'.lsj-library-jumps [data-section="{key}"]').click()
                assert tab.locator(f'.lsj-library-jumps [data-section="{key}"]').get_attribute('aria-pressed')=='true'
                assert tab.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            assert page.locator('.v2300-count').inner_text().startswith('327 / 327')
            initial_layout=page.evaluate("({viewport:innerWidth,width:document.documentElement.scrollWidth})")
            assert initial_layout['width']<=width+2,(width,initial_layout)

            section('courses')
            courses=page.locator('#v2300-open-courses')
            assert courses.locator('.lsj-open-course-card').count()==10
            courses.locator('#v2300-course-subject').select_option('physics')
            assert courses.locator('.lsj-open-course-card').count()==1
            assert courses.locator('a[href^="https://zh.wikibooks.org/wiki/"]').count()==1
            courses.locator('#v2300-course-stage').select_option('primary')
            assert courses.locator('.lsj-open-course-card').count()==0
            courses.locator('#v2300-course-stage').select_option('all')
            courses.locator('#v2300-course-subject').select_option('all')
            community=page.locator('#v2300-community-catalog')
            section('volumes')
            assert community.locator('.v2300-community-card').count()==12
            community.locator('#v2300-community-subject').select_option('语文')
            community.locator('#v2300-community-grade').select_option('1')
            assert community.locator('.v2300-community-card').count()==2
            assert community.locator('.v2300-community-official').count()==2
            assert community.locator('.v2300-community-thirdparty').count()==2
            assert community.locator('.v2300-community-thirdparty').first.get_attribute('href').startswith('https://www.kebiao.org/textbooks/ed_')
            community.locator('#v2300-community-term').select_option('上册')
            assert community.locator('.v2300-community-card').count()==1
            community.locator('#v2300-community-revision').select_option('current')
            assert community.locator('.v2300-community-card').count()==0
            community.locator('#v2300-community-revision').select_option('all')
            community.locator('#v2300-community-term').select_option('all')
            assert community.locator('.v2300-community-card').count()==2
            assert community.locator('.v2300-community-official').first.get_attribute('href').endswith('subCatalog=dzjc')
            assert community.locator('.v2300-frame-open').count()==0
            # Exact volume favorites use a stable edition key, separate from school adoption.
            volume=community.locator('.v2300-community-card').first
            volume_id=volume.get_attribute('data-community-id')
            volume_mark=volume.locator('[data-bookmark]')
            volume_key=volume_mark.get_attribute('data-bookmark')
            assert volume_key.startswith('textbook-volume:')
            volume_mark.click()
            # Bookmark updates must not replace the current navigation with its legacy version.
            assert page.locator('#portal-nav a[href="#language-learning"]').get_attribute('aria-current')=='page'
            assert page.locator('#mobile-dock a[href="#life-journey"]').count()==1
            assert page.locator('#mobile-dock a[href="#favorites"]').count()==1
            section('shelf')
            shelf=page.locator('#v2300-personal-shelf')
            assert shelf.locator('.lsj-shelf-card-head [data-bookmark]').count()==1
            assert shelf.locator('.lsj-shelf-card-head [data-bookmark]').get_attribute('data-bookmark')==volume_key
            page.locator('#v2300-shelf-kind').select_option('adoption')
            assert shelf.locator('.lsj-shelf-card-head [data-bookmark]').count()==0
            page.locator('#v2300-shelf-kind').select_option('volume')
            assert shelf.locator('.lsj-shelf-card-head [data-bookmark]').count()==1
            page.goto(base+'?lang=zh-CN#my-life')
            page.locator('#lsj-personal-library-summary button').click()
            page.locator('#v2300-personal-shelf .lsj-shelf-card-head [data-bookmark]').wait_for()
            assert page.locator('#v2300-personal-shelf .lsj-shelf-card-head [data-bookmark]').get_attribute('data-bookmark')==volume_key
            page.locator('#v2300-personal-shelf .lsj-shelf-card button.secondary').click()
            assert page.locator('#v2300-community-catalog').evaluate('(n)=>n.open')
            assert page.locator('#v2300-community-catalog .v2300-community-card').count()==1
            assert page.locator('#v2300-community-catalog .v2300-community-card').get_attribute('data-community-id')==volume_id
            page.goto(base+'?lang=zh-CN#favorites')
            saved_volume=page.locator('#saved-page [data-bookmark]').filter(has_text='★')
            assert saved_volume.count()==1
            assert saved_volume.get_attribute('data-bookmark')==volume_key
            page.locator('#saved-page .result-card button.secondary').click()
            community=page.locator('#v2300-community-catalog')
            assert community.evaluate('(n)=>n.open')
            community.locator('.v2300-community-card [data-bookmark]').click()
            assert page.locator('#portal-nav a[href="#language-learning"]').get_attribute('aria-current')=='page'
            assert page.locator('#mobile-dock a[href="#life-journey"]').count()==1
            assert page.locator('#v2300-personal-shelf .lsj-shelf-card-head [data-bookmark]').count()==0
            community.locator(':scope > summary').click()
            if width==390:
                # Test the actual local OER renderer with the committed attributed seed.
                seed=(root/'assets/oer/libremath-seed.json').read_text(encoding='utf-8')
                page.route('**/assets/oer/libremath.json',lambda route:route.fulfill(status=200,content_type='application/json',body=seed))
                section('courses')
                page.locator('#v2300-oer-load').click()
                page.locator('.v2300-oer-card').first.wait_for()
                assert page.locator('.v2300-oer-card').count()==3
                page.locator('#v2300-oer-query').fill('凑十法')
                assert page.locator('.v2300-oer-card').count()==1
                page.locator('.v2300-oer-read').click()
                assert page.locator('#v2300-oer-detail').is_visible()
                assert 'CC BY 4.0' in page.locator('#v2300-oer-detail').inner_text()
                assert page.locator('#v2300-oer-detail a[href^="https://basic.smartedu.cn/"]').count()>0
                assert page.evaluate("!v2300EmbedAllowed('https://basic.smartedu.cn/tchMaterial/detail?contentId=test','official')")
                assert page.evaluate("!v2300EmbedAllowed('https://libremath.cn.evil.example/','open')")
                # Playwright's service_workers='block' init script reads navigator.serviceWorker
                # in every frame. A sandbox without allow-same-origin throws SecurityError
                # even on an empty document. Isolate the iframe test in a fresh context and
                # block registration only in the top-level site, without changing its sandbox.
                frame_ctx=b.new_context(viewport={'width':width,'height':900},service_workers='allow',reduced_motion='reduce')
                try:
                    frame_ctx.add_init_script("""if (window === window.top && navigator.serviceWorker) {
                        navigator.serviceWorker.register = async () => undefined;
                    }""")
                    frame_ctx.route('**/assets/oer/libremath.json',lambda route:route.fulfill(status=200,content_type='application/json',body=seed))
                    # Context-level routing also covers cross-origin child frames.
                    # This fixture is not proof of the external site's real framing headers.
                    frame_ctx.route('https://libremath.cn/**',lambda route:route.fulfill(status=200,content_type='text/html',body='<html><body>OER frame fixture</body></html>'))
                    frame_page=frame_ctx.new_page()
                    frame_errors=[]
                    frame_page.on('pageerror',lambda e:frame_errors.append(str(e)))
                    frame_page.goto(base+'?lang=zh-CN#textbook-library')
                    section('courses',frame_page)
                    frame_page.locator('#v2300-oer-load').click()
                    frame_page.locator('.v2300-oer-card').first.wait_for()
                    frame_page.locator('#v2300-oer-query').fill('凑十法')
                    frame_page.locator('.v2300-oer-read').click()
                    frame_page.locator('#v2300-oer-detail .v2300-frame-open').click()
                    frame=frame_page.locator('#v2300-embedded-reader iframe')
                    assert frame.is_visible() and frame.get_attribute('sandbox')=='allow-scripts'
                    assert frame.get_attribute('src').startswith('https://libremath.cn/')
                    frame.scroll_into_view_if_needed()
                    frame_page.frame_locator('#v2300-embedded-reader iframe').get_by_text('OER frame fixture',exact=True).wait_for()
                    assert frame_page.locator('#v2300-embedded-reader a[href^="https://libremath.cn/"]').count()==1
                    frame_page.locator('#v2300-embedded-reader button').click()
                    assert frame_page.locator('#v2300-embedded-reader').is_hidden()
                    assert frame_page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                    assert not frame_errors,frame_errors
                finally:
                    frame_ctx.close()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')

            if width==390:
                assert page.locator('.v2300-open-lesson-button').count()==4
                page.locator('.v2300-open-lesson-button[data-lesson-id="number-line"]').click()
                lesson=page.locator('#v2300-open-lesson')
                assert lesson.is_visible() and lesson.get_attribute('data-lesson-id')=='number-line'
                page.locator('#v2300-number-slider').fill('-4')
                assert lesson.locator('.v2300-number-axis .selected').inner_text()=='-4'
                assert lesson.locator('a[href^="https://basic.smartedu.cn/"]').count()>0
                page.locator('.v2300-open-lesson-button[data-lesson-id="practice"]').click()
                assert lesson.locator('.v2300-open-quiz section').count()==3
                lesson.locator('.v2300-open-quiz section').first.get_by_role('button',name='−3 米',exact=True).click()
                assert '回答正确' in lesson.locator('.v2300-open-quiz section').first.inner_text()
                assert lesson.locator('a[href$="/LICENSE"]').count()==1
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            section('index')
            platform=page.locator('#v2300-platform-index')
            assert platform.locator('.v2300-platform-card').count()==12
            platform.locator('#v2300-platform-stage').select_option('小学（五•四学制）')
            platform.locator('#v2300-platform-subject').select_option('语文')
            platform.locator('#v2300-platform-grade').select_option('一年级')
            platform.locator('#v2300-platform-volume').select_option('上册')
            assert platform.locator('.v2300-platform-card').count()==1
            assert platform.locator('.v2300-platform-reader').get_attribute('href')=='https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=7775818d-f3ac-4f53-b43d-af3918a8634a&catalogType=tchMaterial&subCatalog=tchMaterial'
            platform.locator('#v2300-platform-query').fill('zzzz-no-candidate')
            assert platform.locator('.v2300-platform-card').count()==0
            # Preserve the original no-overflow assertion, reporting the exact elements
            # and viewport when a regression is caused by a dynamic catalog state.
            layout=page.evaluate("""()=>({viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('#v15-page, #v15-page *')].filter(n=>{if(!n.getClientRects().length)return false;const r=n.getBoundingClientRect();return r.right>innerWidth+2||r.left<-2;}).slice(0,30).map(n=>({tag:n.tagName,id:n.id,cls:String(n.className).slice(0,160),left:Math.round(n.getBoundingClientRect().left),right:Math.round(n.getBoundingClientRect().right),width:Math.round(n.getBoundingClientRect().width)}))})""")
            assert layout['documentWidth']<=width+2,(width,layout)

            series=page.locator('#v2300-national-series')
            series.locator('summary').click()
            assert series.locator('.v2300-series-card').count()==12
            series.locator('#v2300-series-subject').select_option('math')
            series.locator('#v2300-series-query').fill('苏教版')
            assert series.locator('.v2300-series-card').count()==1
            assert '江苏凤凰教育出版社' in series.locator('.v2300-series-card').inner_text()
            assert series.locator('.v2300-series-card a[href$="#page=2"]').count()==1
            series.locator('#v2300-series-query').fill('')
            series.locator('#v2300-series-scheme').select_option('54')
            assert series.locator('.v2300-series-card').count()==5
            series.locator('#v2300-series-subject').select_option('english')
            assert series.locator('.v2300-series-card').count()==5
            series.locator('#v2300-series-stage').select_option('middle')
            assert series.locator('.v2300-series-card').count()==3
            series.locator('#v2300-series-subject').select_option('science')
            assert series.locator('.v2300-series-card').count()==1
            assert '上海科学技术出版社' in series.locator('.v2300-series-card').inner_text()
            series.locator('#v2300-series-stage').select_option('primary')
            assert series.locator('.v2300-series-card').count()==2
            series.locator('#v2300-series-subject').select_option('film')
            series.locator('#v2300-series-stage').select_option('middle')
            assert series.locator('.v2300-series-card').count()==2
            assert series.locator('.v2300-series-card a[href$="#page=33"]').count()==2
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            series.locator('summary').click()


            if width==390:
                section('reader')
                pdf=page.locator('#v2300-pdf-file')
                pdf_messages=[]
                page.on('console',lambda msg:pdf_messages.append(msg.text) if msg.type in ('warning','error') else None)
                page.on('requestfailed',lambda req:pdf_messages.append(f'{req.url}: {req.failure}'))
                page.on('response',lambda res:pdf_messages.append(f'{res.status}: {res.url}') if res.status>=400 else None)
                pdf.set_input_files({'name':'local-reader-test.pdf','mimeType':'application/pdf','buffer':local_pdf_fixture()})
                canvas=page.locator('#v2300-pdf-viewport canvas')
                try:
                    page.wait_for_function("""()=>{const s=document.querySelector('#v2300-pdf-status')?.textContent||'';return document.querySelector('#v2300-pdf-viewport canvas')||s.includes('无法打开PDF')||s.includes('此页无法显示')}""",timeout=60000)
                    assert canvas.is_visible(),page.locator('#v2300-pdf-status').inner_text()
                except Exception:
                    print('PDF reader diagnostics:',page.locator('#v2300-pdf-status').inner_text(),pdf_messages,errors,flush=True)
                    raise
                assert page.locator('#v2300-pdf-total').inner_text()=='/ 2'
                assert page.locator('#v2300-pdf-prev').is_disabled()
                page.locator('#v2300-pdf-spread').select_option('double')
                page.wait_for_function("document.querySelectorAll('#v2300-pdf-viewport canvas').length===2 && document.querySelector('#v2300-pdf-status').textContent.includes('1–2')")
                assert page.locator('#v2300-pdf-next').is_disabled()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                page.locator('#v2300-pdf-spread').select_option('single')
                page.wait_for_function("document.querySelectorAll('#v2300-pdf-viewport canvas').length===1 && document.querySelector('#v2300-pdf-status').textContent.includes('第 1 页')")
                page.locator('#v2300-pdf-extras summary').click()
                page.locator('#v2300-pdf-outline button',has_text='Second chapter').wait_for()
                page.locator('#v2300-pdf-search').fill('page two')
                page.locator('#v2300-pdf-search-go').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-search-status').textContent.includes('1 个匹配页')")
                assert page.locator('#v2300-pdf-search-results button').count()==1
                page.locator('#v2300-pdf-search-results button').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 2 页')")
                page.locator('#v2300-pdf-prev').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 1 页')")
                page.locator('#v2300-pdf-outline button',has_text='Second chapter').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 2 页')")
                page.locator('#v2300-pdf-prev').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 1 页')")
                page.locator('#v2300-pdf-extras summary').click()
                assert page.evaluate("localStorage.getItem('lsj-open-pdf-progress-v1')===null")
                assert page.locator('#v2300-pdf-page').input_value()=='1'
                page.locator('#v2300-pdf-next').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 2 页')")
                assert page.locator('#v2300-pdf-next').is_disabled()
                page.locator('.v2300-pdf-text summary').click()
                page.wait_for_function("document.querySelector('.v2300-pdf-text pre').textContent.includes('Local reader page two')")
                page.locator('#v2300-pdf-page').fill('1')
                page.locator('#v2300-pdf-jump').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 1 页')")
                page.locator('#v2300-pdf-zoom').select_option('2')
                page.wait_for_function("document.querySelector('#v2300-pdf-viewport canvas')?.style.width==='600px'")
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                page.locator('#v2300-pdf-close').click()
                assert page.locator('#v2300-pdf-viewport').is_hidden()
                assert pdf.input_value()==''
                # Exercise a same-origin hosted PDF and a failed mirror independently of network.
                import hashlib
                mirror_bytes=local_pdf_fixture()
                mirror_metadata={'license':'CC BY 3.0','licenseUrl':'https://creativecommons.org/licenses/by/3.0/','level':1,'pages':2,'author':'Test author','illustrator':'Test illustrator','translator':'Test translator','attribution':'Fixture'}
                manifest={'schema':1,'entries':[
                    dict(mirror_metadata,id='sbc-0087',title='Mirror fixture',source='https://storybookscanada.ca/stories/zh/0087/',available=True,bytes=len(mirror_bytes),sha256=hashlib.sha256(mirror_bytes).hexdigest()),
                    dict(mirror_metadata,id='sbc-0327',title='Unavailable fixture',source='https://storybookscanada.ca/stories/zh/0327/',available=False),
                    dict(mirror_metadata,id='sbc-0027',title='Level two fixture',source='https://storybookscanada.ca/stories/zh/0027/',level=2,license='CC BY 4.0',licenseUrl='https://creativecommons.org/licenses/by/4.0/',available=False),
                    dict(mirror_metadata,id='sbc-0158',title='Invalid license fixture',source='https://storybookscanada.ca/stories/zh/0158/',license='CC BY-NC 3.0',available=False)]}
                page.route('**/assets/oer/pdf-mirrors/index.json',lambda route:route.fulfill(json=manifest))
                page.route('**/assets/oer/pdf-mirrors/sbc-0087.pdf',lambda route:route.fulfill(status=200,content_type='application/pdf',body=mirror_bytes))
                section('pdf')
                page.locator('#v2300-mirror-load').click()
                page.locator('.v2300-mirror-card').first.wait_for()
                assert page.locator('.v2300-mirror-card').count()==3
                assert page.locator('.v2300-mirror-read').count()==1
                assert page.locator('#v2300-mirror-status').inner_text().startswith('1 / 3')
                page.locator('#v2300-mirror-level').select_option('2')
                assert page.locator('.v2300-mirror-card').count()==1
                assert page.locator('.v2300-mirror-card').first.get_attribute('data-mirror-id')=='sbc-0027'
                page.locator('#v2300-mirror-level').select_option('all')
                page.locator('#v2300-mirror-query').fill('Unavailable')
                assert page.locator('.v2300-mirror-card').count()==1
                page.locator('#v2300-mirror-query').fill('')
                page.locator('#v2300-mirror-available').check()
                assert page.locator('.v2300-mirror-card').count()==1
                page.locator('#v2300-mirror-available').uncheck()
                assert page.locator('.v2300-mirror-card a[download]').get_attribute('href')=='assets/oer/pdf-mirrors/sbc-0087.pdf'
                page.locator('.v2300-mirror-read').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 1 页')",timeout=60000)
                assert canvas.is_visible() and page.locator('#v2300-pdf-total').inner_text()=='/ 2'
                page.locator('#v2300-pdf-next').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 2 页')")
                page.locator('#v2300-pdf-close').click()
                assert page.locator('#v2300-pdf-viewport').is_hidden()
                assert page.locator('#v2300-shelf-pdf-history .lsj-pdf-shelf-card').count()==1
                section('shelf')
                assert '第2页' in page.locator('#v2300-shelf-pdf-history').inner_text()
                page.locator('#v2300-shelf-pdf-history .lsj-pdf-shelf-card button').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 2 页')",timeout=60000)
                assert page.locator('#v2300-pdf-page').input_value()=='2'
                page.locator('#v2300-pdf-extras summary').click()
                page.locator('#v2300-pdf-forget').click()
                assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('lsj-open-pdf-progress-v1'))).length===0")
                assert page.locator('#v2300-shelf-pdf-history .lsj-pdf-shelf-card').count()==0
                page.locator('#v2300-pdf-close').click()
                assert page.locator('#v2300-pdf-viewport').is_hidden()
                section('pdf')
                page.locator('.v2300-mirror-read').click()
                page.wait_for_function("document.querySelector('#v2300-pdf-status').textContent.includes('第 1 页')",timeout=60000)
                page.locator('#v2300-pdf-close').click()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            assert page.locator('#portal-nav a[href="#language-learning"]').get_attribute('aria-current')=='page'
            section('catalog')
            if width<=760:page.locator('.library-filter-toggle').click()
            page.locator('#v2300-reader-only').check()
            assert page.locator('.v2300-count').inner_text().startswith('256 / 327')
            first=page.locator('.v2300-book[data-book-id="1-upper-ethics-pep"]')
            assert first.locator('.v2310-national').get_attribute('href').startswith('https://basic.smartedu.cn/tchMaterial/detail?')
            assert first.locator('.v2310-kebiao').get_attribute('href')=='https://www.kebiao.org/textbooks/ed_f7992bf9ce09b3760ce8'
            assert first.locator('.v2310-card-sources a[href="https://book.pep.com.cn/1284001101241/"]').count()==1
            assert not first.locator('.v2310-card-sources').evaluate('(e)=>e.open')
            assert first.locator('.v2310-card-sources a[href="https://book.pep.com.cn/1284001101241/"]').is_hidden()
            page.locator('#v2300-reader-only').uncheck()
            page.locator('#v2300-scheme').select_option('54')
            assert page.locator('.v2300-count').inner_text().startswith('166 / 327')
            page.locator('#v2300-grade').select_option('6')
            assert page.locator('#v2300-stage').input_value()=='middle'
            assert page.locator('.v2300-book[data-book-id="54-6-upper-chinese-pep"]').count()==1
            page.locator('#v2300-scheme').select_option('63')
            assert page.locator('#v2300-stage').input_value()=='primary'
            page.locator('#v2300-grade').select_option('7')
            assert page.locator('#v2300-stage').input_value()=='middle'
            page.locator('#v2300-term').select_option('lower')
            page.locator('#v2300-subject').select_option('chinese')
            assert page.locator('.v2300-book').count()==1
            card=page.locator('.v2300-book').first
            assert card.get_attribute('data-book-id')=='7-lower-chinese-pep'
            card.locator('.v2300-detail-open').click()
            detail=page.locator('#v2300-book-detail')
            assert detail.is_visible() and detail.get_attribute('data-book-id')=='7-lower-chinese-pep'
            assert detail.evaluate('(e)=>e.open && e.matches(":modal")')
            assert detail.locator('.v2310-national').count()==1
            assert detail.locator('.v2310-kebiao').count()==1
            detail.locator('.v2300-personal-link > summary').click()
            personal=page.locator('#v2300-personal-url')
            personal.fill('https://book.pep.com.cn.evil.example/1284001101241/')
            page.locator('#v2300-personal-save').click()
            assert page.locator('#v2300-personal-open').count()==0
            personal.fill('https://basic.smartedu.cn/tchMaterial/detail?contentId=00000000-0000-4000-8000-000000000001&token=discard-this-test')
            page.locator('#v2300-personal-save').click()
            assert page.locator('#v2300-personal-open').count()==1
            assert 'discard-this-test' not in personal.input_value()
            assert 'discard-this-test' not in page.evaluate("localStorage.getItem('lsj-textbook-official-links-v1')")
            page.locator('#v2300-progress-page').fill('23')
            page.locator('#v2300-progress-save').click()
            assert '已保存' in page.locator('#v2300-progress-message').inner_text()
            assert '23' in page.locator('.v2300-recent-book').inner_text()
            assert '23' in page.locator('#v2300-personal-shelf .lsj-shelf-card').inner_text()
            page.locator('#v2300-detail-close').click()
            assert detail.is_hidden()
            page.reload(wait_until='load')
            page.locator('.v2300-recent-book').click()
            assert page.locator('#v2300-progress-page').input_value()=='23'
            assert page.locator('#v2300-book-detail').get_attribute('data-book-id')=='7-lower-chinese-pep'
            assert detail.evaluate('(e)=>e.open')
            assert detail.locator('.v2300-personal-link').evaluate('(e)=>e.open')
            assert page.locator('#v2300-personal-open').count()==1
            assert '00000000-0000-4000-8000-000000000001' in page.locator('#v2300-personal-url').input_value()
            page.locator('#v2300-personal-clear').click()
            assert page.locator('#v2300-personal-open').count()==0
            page.locator('#v2300-progress-clear').click()
            assert page.locator('.v2300-recent-book').count()==0
            page.locator('#v2300-detail-close').click()
            if width<=760:page.locator('.library-filter-toggle').click()
            page.locator('#v2300-scheme').select_option('63')
            page.locator('#v2300-grade').select_option('7')
            page.locator('#v2300-term').select_option('lower')
            page.locator('#v2300-subject').select_option('chinese')
            assert card.get_attribute('data-book-id')=='7-lower-chinese-pep'
            card.locator('.v2300-detail-open').click()
            page.keyboard.press('Escape')
            assert detail.is_hidden()
            assert card.locator('.v2300-detail-open').evaluate('(e)=>document.activeElement===e')
            assert card.locator('a[href^="https://jc.pep.com.cn/"]').count()==1
            card.locator('[data-bookmark]').click()
            page.locator('#v2300-saved-only').check()
            assert card.count()==1
            card.locator('[data-bookmark]').click()
            page.locator('#v2300-saved-only').uncheck()
            page.locator('#v2300-query').fill('zzzz-no-book-xxxx')
            assert page.locator('.v2300-book').count()==0
            page.locator('#v2300-query').fill('')
            card.locator('a[href="#classical-poetry"]').click()
            page.locator('.v2100-detail').wait_for()
            assert page.locator('.v2300-classics-link').count()==1
            page.locator('.v2300-classics-link').click()
            page.locator('.v2300-book').first.wait_for()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
            for lang in ('ja','en','zh-Hant','ko','vi','my'):
                page.goto(base+'?lang='+lang+'#textbook-library')
                page.locator('.v2300-book').first.wait_for()
                assert page.locator('#v2300-grade').count()==1
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(lang,width)
            page.goto(base+'?lang=zh-CN#home')
            assert page.locator('#ds-quick-slot a[href="#tools-han"]').count()==1
            assert page.locator('#ds-quick-slot a[href="#extra-tools-renewal"]').count()==0
            page.goto(base+'?lang=zh-CN#releases')
            entries=page.locator('.release-entry')
            # Older releases move into a collapsed year group as new versions ship.
            page.locator('.archive-controls button').click()
            assert page.locator('.release-entry:visible').count()==page.evaluate('RELEASES.length')
            for version, expected in [('1.26.0','日本生活数据库'),('1.25.0','全站检索'),('1.24.1','智能个人生活中心'),
                                      ('1.23.3','学习管理'),('1.23.2','254'),('1.23.1','211'),('1.23.0','1054'),('1.23.0','143')]:
                entry=entries.filter(has=page.get_by_role('heading',name='v'+version,exact=True))
                assert entry.is_visible() and expected in entry.inner_text(),(version,expected)
            page.goto(base+'?lang=zh-CN#privacy-policy')
            keys=['lsj-textbook-progress-v1','lsj-textbook-official-links-v1','lsj-open-pdf-progress-v1']
            page.evaluate("(keys)=>keys.forEach(k=>localStorage.setItem(k,'{}'))",keys)
            page.once('dialog',lambda dialog:dialog.accept())
            with page.expect_navigation(wait_until='load'):
                page.get_by_role('button',name='删除本站本地数据',exact=True).click()
            assert page.evaluate("(keys)=>keys.every(k=>localStorage.getItem(k)===null)",keys)
            assert not errors,errors
            ctx.close()
        b.close()
finally:server.shutdown()
print('v1.22.0 homepage, seven languages, parallel reading, knowledge links, dashboard actions, ruby and recitation passed.')
