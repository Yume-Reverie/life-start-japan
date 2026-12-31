"""Validate the actual Pages output (after both generators), including all localized subject pages."""
import json, pathlib, re, struct, xml.etree.ElementTree as ET
from html.parser import HTMLParser
from collections import Counter
from urllib.parse import urljoin

root=pathlib.Path(__file__).resolve().parents[1]
brand=json.loads((root/'scripts/brand.json').read_text(encoding='utf8'))
base=json.loads((root/'discovery-index.json').read_text(encoding='utf8'))['base']
urls=[x.text for x in ET.parse(root/'sitemap.xml').findall('.//{*}loc')]
assert len(set(urls))==len(urls)==612
class Head(HTMLParser):
    def __init__(self):
        super().__init__();self.meta={};self.alt={};self.links=[];self.canon=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='meta':self.meta[a.get('property',a.get('name'))]=a.get('content')
        if tag=='base':self.base=urljoin(self.base,a['href'])
        if tag=='link' and a.get('rel')=='canonical':self.canon.append(a['href'])
        if tag=='link' and a.get('rel')=='alternate':self.alt[a['hreflang']]=a['href']
        if tag=='a' and a.get('href'):self.links.append(urljoin(self.base,a['href']))
counts=Counter()
for u in urls:
    assert u.startswith(base)
    path=u[len(base):]
    html=(root/(path+('index.html' if u.endswith('/') else ''))).read_text(encoding='utf8')
    h=Head();h.base=u;h.feed(html)
    assert h.canon==[u] and h.meta['og:url']==u and h.meta['og:site_name']=='LifeStart Japan',u
    assert h.meta['description']==h.meta['og:description'] and h.meta['description'].strip(),u
    assert h.meta['og:image']==base+'assets/share.png' and h.meta['twitter:card']=='summary_large_image',u
    assert 'noindex' not in h.meta.get('robots',''),u
    for link in h.links:
        if link.startswith(base+'about/'):assert link in urls,(u,link)
    scripts=re.findall('<script type="application/ld\\+json">(.*?)</script>',html,re.S)
    assert len(scripts)==1,u
    ld=json.loads(scripts[0])
    if not path:
        graph={x['@type']:x for x in ld['@graph']}
        assert graph['WebSite']['name']=='LifeStart Japan' and graph['WebSite']['url']==base
        assert graph['WebApplication']['isAccessibleForFree']
        ld=graph['WebPage']
    assert ld['url']==u and ld['inLanguage'] in brand,u
    if path.startswith('about/'):
        assert h.alt=={**{l:base+'about/'+l+'.html' for l in brand},'x-default':base+'about/'},u
        assert ld['@type']==('CollectionPage' if path=='about/' else 'AboutPage')
    if path.startswith(('about/','discover/')):
        items=ld['breadcrumb']['itemListElement']
        assert len(items)>=2 and items[-1]['item']==u and all(v['item'] in urls and v['position']==i for i,v in enumerate(items,1)),u
    if path.startswith('languages/') or not path:
        assert 'id="portal-nav"' in html and 'id="locale-select"' in html and 'class="go"' not in html
        assert h.meta['description']==brand[ld['inLanguage']]['desc']
        assert base+'about/'+ld['inLanguage']+'.html' in h.links
    counts[ld.get('mainEntity',{}).get('@type',ld['@type'])]+=1
assert counts['Dataset']==7 and counts['Article']==105 and counts['AboutPage']==7,counts
for asset,size in [('share',(1200,630)),('github-cover',(1280,640))]:
    assert struct.unpack('>II',(root/'assets'/(asset+'.png')).read_bytes()[16:24])==size
print('Brand SEO',len(urls),dict(counts))
