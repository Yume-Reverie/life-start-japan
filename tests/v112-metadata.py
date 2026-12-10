"""Check metadata generation for both supported URLs, including rollback and invalid input."""
import pathlib, tempfile, subprocess, sys, shutil, xml.etree.ElementTree as ET
from html.parser import HTMLParser
ROOT=pathlib.Path(__file__).resolve().parent.parent
LEGACY='https://yume-reverie.github.io/life-start-japan/'
CUSTOM='https://lifestartjapan.com/'
LANGS=['ja','zh-CN','zh-Hant','en','ko','vi','my']
class Tags(HTMLParser):
    def __init__(self): super().__init__(); self.canon=[]; self.alt={}; self.og=[]; self.refs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='link' and a.get('rel')=='canonical': self.canon.append(a['href'])
        if tag=='link' and a.get('rel')=='alternate': self.alt[a['hreflang']]=a['href']
        if tag=='meta' and a.get('property')=='og:url': self.og.append(a['content'])
        if tag in ('script','img') and a.get('src'): self.refs.append(a['src'])
        if tag=='link' and a.get('rel') in ('stylesheet','manifest','icon','apple-touch-icon'): self.refs.append(a['href'])
def check(root,base):
    expected={lang:base+'languages/'+lang+'.html' for lang in LANGS}; expected['x-default']=base
    for path in ['index.html']+['languages/'+c+'.html' for c in LANGS]:
        p=Tags();p.feed((root/path).read_text(encoding='utf-8'))
        assert p.canon==[base if path=='index.html' else base+path],path
        assert p.alt==expected,(path,p.alt)
        assert all(not s.startswith(('/', 'http:', 'https:')) for s in p.refs),(path,p.refs)
        if path=='index.html':assert p.og==[base]
    doc=ET.parse(root/'sitemap.xml');assert {x.text for x in doc.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')}==set(expected.values())
with tempfile.TemporaryDirectory() as t:
    root=pathlib.Path(t);shutil.copy(ROOT/'index.html',root/'index.html')
    cmd=[sys.executable,str(ROOT/'scripts/build-language-pages.py'),'--root',t,'--site-url']
    for base in [LEGACY,CUSTOM,LEGACY]:
        subprocess.run(cmd+[base],check=True);check(root,base)
    assert subprocess.run(cmd+['https://invalid.example/'],capture_output=True).returncode!=0
print('v1.10.2 canonical, hreflang, OG, sitemap, relative assets and rollback metadata tests passed',flush=True)
