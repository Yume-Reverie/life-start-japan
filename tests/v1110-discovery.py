"""Verify all generated public pages, both canonical environments, and reciprocal hreflang."""
import json, pathlib, tempfile, shutil, subprocess, sys, urllib.parse, xml.etree.ElementTree as ET
from html.parser import HTMLParser
ROOT=pathlib.Path(__file__).resolve().parent.parent
BASES=['https://lifestartjapan.com/','https://yume-reverie.github.io/life-start-japan/']
LANGS=['ja','zh-CN','zh-Hant','en','ko','vi','my']
INPUTS=['index.html','hant.js','v263-locales.js','support.js','v17.js','v15-guides.js','v18-data.js','v19-data.js','v110-data.js','v19-regions.js','scripts/surnames-data.json','surnames-index.js']
NS='{http://www.sitemaps.org/schemas/sitemap/0.9}'
class Tags(HTMLParser):
    def __init__(self):super().__init__();self.canon=[];self.alt={};self.og=[];self.links=[];self.h1=0;self.lang='';self.ld=[];self.in_ld=False;self.text=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='html':self.lang=a.get('lang')
        if tag=='h1':self.h1+=1
        if tag=='link' and a.get('rel')=='canonical':self.canon.append(a['href'])
        if tag=='link' and a.get('rel')=='alternate':self.alt[a['hreflang']]=a['href']
        if tag=='meta' and a.get('property')=='og:url':self.og.append(a['content'])
        if tag=='a':self.links.append(a.get('href',''))
        if tag=='script' and a.get('type')=='application/ld+json':self.in_ld=True
    def handle_endtag(self,tag):
        if tag=='script':self.in_ld=False
    def handle_data(self,t):
        if self.in_ld:self.ld.append(json.loads(t))
        else:self.text.append(t)
def check(root,base):
    m=json.loads((root/'discovery-index.json').read_text());assert m['base']==base
    assert m['counts']=={'hub':8,'region':329,'guide':105,'document':84,'tool':42,'annual-data':7,'surname':21},m['counts']
    loc=[x.text for x in ET.parse(root/'sitemap.xml').findall('.//'+NS+'loc')]
    assert len(loc)==len(set(loc))==612
    expected={base,base+'about/',*(base+'about/'+l+'.html' for l in LANGS),*(base+'languages/'+l+'.html' for l in LANGS),*(base+f for f in m['pages'])};assert set(loc)==expected
    assert not any('#' in u for u in loc)
    assert (root/'robots.txt').read_text().endswith('Sitemap: '+base+'sitemap.xml\n')
    assert 'noindex,follow' in (root/'404.html').read_text();assert base+'404.html' not in loc
    alltags={}
    for f,r in m['pages'].items():
        t=Tags();t.feed((root/f).read_text());alltags[f]=t
        assert t.canon==[base+f] and t.og==[base+f] and t.h1==1 and t.lang==r['language'],f
        assert len(t.ld)==1 and t.ld[0]['url']==base+f and t.ld[0]['inLanguage']==t.lang,f
        assert len(''.join(t.text).strip())>100,f
        for href in t.links:
            assert href, f
            u=urllib.parse.urlsplit(href)
            if u.scheme:assert u.scheme in ('https','http'),(f,href);continue
            # Every internal link resolves relative to its actual URL, under either deployment base.
            target=urllib.parse.urljoin(base+f,href);assert target.startswith(base),(f,href,target)
            dest=urllib.parse.urlsplit(target[len(base):]).path
            assert dest in m['pages'] or dest=='index.html' or dest=='about/'+t.lang+'.html',(f,href,dest)
        if r['kind']=='region':assert len(t.alt)==7 and all(l in t.alt for l in LANGS),f
        if r['kind'] in ('guide','document','tool','annual-data','surname'):assert set(t.alt)==set(LANGS),f
        if t.alt:assert t.alt[t.lang]==base+f,f
    for f,t in alltags.items():
        for l,url in t.alt.items():
            other=alltags[url[len(base):]];assert other.lang==l and other.alt==t.alt,(f,l,url)
    for l in LANGS:
        f='languages/'+l+'.html';t=Tags();t.feed((root/f).read_text());assert 'discover/'+l+'/index.html' in t.links and t.h1==1
        assert t.lang==l and t.og==t.canon==[base+f]
    assert 'href="discover/index.html"' in (root/'index.html').read_text()
    tokyo=(root/'discover/zh-CN/regions/tokyo.html').read_text();assert '練馬区' in tokyo and '1280' in tokyo and '2026-10-01' in tokyo and '9.85' in tokyo
    for l in LANGS:
        assert base+'languages/'+l+'.html' in (root/'404.html').read_text()
        folder=root/'discover'/l
        hub=alltags[f'discover/{l}/index.html']
        details=[f for f,r in m['pages'].items() if r['language']==l and r['kind'] not in ('hub','region')]
        assert len(details)==37 and f'discover/{l}/guides/wifi.html' in details
        for f in details:
            assert f.split('/',2)[2] in hub.links,(l,f)
            assert any('?lang='+l+'#' in link for link in alltags[f].links),f
        assert '14' in (folder/'guides/arrival.html').read_text(),l
        assert '119' in (folder/'guides/medical.html').read_text(),l
        assert '1000001' in (folder/'tools/postal-code.html').read_text(),l
        assert 'ＡＢＣ１２３ → ABC123' in (folder/'tools/width.html').read_text(),l
    assert m['pages']['discover/ja/tools/postal-code.html']['title']=='郵便番号検索'
    assert m['pages']['discover/zh-CN/tools/postal-code.html']['title']=='日本邮编查询'
    # Re-running the generator must not duplicate URLs or entry links.
    assert (root/'index.html').read_text().count('id="seo-discover-link"')==1
    print(f'SEO: {len(loc)} sitemap URLs, 596 generated pages, reciprocal translations and links: {base}',flush=True)
if __name__=='__main__':
    with tempfile.TemporaryDirectory() as d:
        root=pathlib.Path(d)
        for f in INPUTS:
            (root/f).parent.mkdir(parents=True,exist_ok=True);shutil.copy(ROOT/f,root/f)
        for base in BASES:
            subprocess.run([sys.executable,str(ROOT/'scripts/build-language-pages.py'),'--root',d,'--site-url',base],check=True)
            cmd=['node',str(ROOT/'scripts/build-discovery.cjs'),d,base];subprocess.run(cmd,check=True);check(root,base);subprocess.run(cmd,check=True);check(root,base)
