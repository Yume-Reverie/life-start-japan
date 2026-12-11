#!/usr/bin/env python3
"""Optional IndexNow submission; never changes the site or sends private data.
Prepare hashes before upload, notify after successful deployment. The key is public
on the website by protocol; activation is an explicit repository variable.
"""
import hashlib,json,os,pathlib,re,sys,urllib.request,urllib.error,urllib.parse,xml.etree.ElementTree as ET
BASE='https://lifestartjapan.com/'
NS='{http://www.sitemaps.org/schemas/sitemap/0.9}'
KEY_RE=re.compile(r'[A-Za-z0-9-]{8,128}\Z')
def get(url):
    req=urllib.request.Request(url,headers={'Cache-Control':'no-cache','User-Agent':'LifeStartJapan-IndexNow/1.0'})
    with urllib.request.urlopen(req,timeout=20) as r:
        if r.geturl()!=url:raise ValueError('Unexpected redirect')
        return r.read(2_000_000)
def page_hashes(site,base):
    urls=[e.text for e in ET.parse(site/'sitemap.xml').findall('.//'+NS+'loc')]
    hashes={}
    for u in urls:
        if not u.startswith(base):raise ValueError('Different URL origin')
        name=u[len(base):] or 'index.html';p=(site/name).resolve()
        if p.parent!=site.resolve() and site.resolve() not in p.parents:raise ValueError('Unsafe path')
        if not p.is_file():raise ValueError('Missing indexable page: '+name)
        hashes[u]=hashlib.sha256(p.read_bytes()).hexdigest()
    return hashes
def changed(old,new):
    prior=old.get('pages',{}) if old.get('base')==new['base'] and old.get('keyId')==new['keyId'] else {}
    return sorted({u for u,h in new['pages'].items() if prior.get(u)!=h}|{u for u in prior if u not in new['pages'] and u.startswith(new['base'])})
def prepare(site,base,key,force=False):
    if not key or base!=BASE:
        print('IndexNow disabled or legacy URL; no submission.');return []
    if not KEY_RE.fullmatch(key):raise ValueError('INDEXNOW_KEY must contain 8–128 letters, digits or hyphens')
    current={'base':base,'keyId':hashlib.sha256(key.encode()).hexdigest(),'pages':page_hashes(site,base)}
    (site/(key+'.txt')).write_text(key,encoding='utf-8')
    (site/'indexnow-manifest.json').write_text(json.dumps(current,separators=(',',':')),encoding='utf-8')
    try:old=json.loads(get(BASE+'indexnow-manifest.json'))
    except urllib.error.HTTPError as ex:
        if ex.code!=404 and not force:print(f'IndexNow previous manifest HTTP {ex.code}; notification skipped. Use manual force to retry.');return []
        old={}
    except Exception as ex:
        if not force:print('IndexNow previous manifest unavailable; notification skipped; use manual force to retry:',type(ex).__name__);return []
        old={}
    if not isinstance(old,dict) or not isinstance(old.get('pages',{}),dict):
        if not force:return []
        old={}
    urls=sorted(set(current['pages'])|set(changed(old,current))) if force else changed(old,current)
    print(f'IndexNow: {len(urls)} changed public URLs eligible after deployment.');return urls

def notify(key,urls):
    if not KEY_RE.fullmatch(key):raise ValueError('Invalid key')
    if not isinstance(urls,list) or len(urls)>10000 or not all(isinstance(u,str) and u.startswith(BASE) and not urllib.parse.urlsplit(u).fragment for u in urls):raise ValueError('Invalid public URL list')
    if not urls:return
    if get(BASE+key+'.txt').decode().strip()!=key:raise ValueError('Published key not verified')
    payload={'host':'lifestartjapan.com','key':key,'keyLocation':BASE+key+'.txt','urlList':urls}
    req=urllib.request.Request('https://api.indexnow.org/indexnow',data=json.dumps(payload).encode(),headers={'Content-Type':'application/json; charset=utf-8','User-Agent':'LifeStartJapan-IndexNow/1.0'},method='POST')
    with urllib.request.urlopen(req,timeout=30) as r:print('IndexNow accepted request:',r.status,'URLs:',len(urls))
if __name__=='__main__':
    key=os.environ.get('INDEXNOW_KEY','').strip()
    if sys.argv[1]=='prepare':
        try:urls=prepare(pathlib.Path(sys.argv[2]),os.environ['SITE_URL'],key,os.environ.get('INDEXNOW_FORCE','').lower()=='true')
        except Exception as ex:print('IndexNow preparation skipped:',type(ex).__name__,str(ex));urls=[]
        if urls:
            with open(os.environ['GITHUB_OUTPUT'],'a',encoding='utf-8') as f:f.write('urls='+json.dumps(urls,separators=(',',':'))+'\n')
    elif sys.argv[1]=='notify':notify(key,json.loads(os.environ.get('INDEXNOW_URLS','[]')))
