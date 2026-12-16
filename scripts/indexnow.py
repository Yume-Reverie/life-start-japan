#!/usr/bin/env python3
"""Optional IndexNow submission; never changes the site or sends private data.
Prepare hashes before upload, notify after successful deployment. The key is public
on the website by protocol; activation is an explicit repository variable.
"""
import hashlib,json,os,pathlib,re,sys,time,urllib.request,urllib.error,urllib.parse,xml.etree.ElementTree as ET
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
        name=u[len(base):] or 'index.html'
        if name.endswith('/'):name+='index.html'
        p=(site/name).resolve()
        if p.parent!=site.resolve() and site.resolve() not in p.parents:raise ValueError('Unsafe path')
        if not p.is_file():raise ValueError('Missing indexable page: '+name)
        hashes[u]=hashlib.sha256(p.read_bytes()).hexdigest()
    return hashes
def changed(old,new):
    prior=old.get('pages',{}) if old.get('base')==new['base'] and old.get('keyId')==new['keyId'] else {}
    return sorted({u for u,h in new['pages'].items() if prior.get(u)!=h}|{u for u in prior if u not in new['pages'] and u.startswith(new['base'])})
def prepare(site,base,key,force=False,accepted_path=None):
    if not key or base!=BASE:
        print('IndexNow disabled or legacy URL; no submission.');return []
    if not KEY_RE.fullmatch(key):raise ValueError('INDEXNOW_KEY must contain 8–128 letters, digits or hyphens')
    current={'base':base,'keyId':hashlib.sha256(key.encode()).hexdigest(),'pages':page_hashes(site,base)}
    (site/(key+'.txt')).write_text(key,encoding='utf-8')
    (site/'indexnow-manifest.json').write_text(json.dumps(current,separators=(',',':')),encoding='utf-8')
    # CI compares with the last acknowledged submission, never just the last deployment.
    # No cache (including eviction): resend current URLs rather than lose updates.
    if accepted_path is not None:
        try:old=json.loads(pathlib.Path(accepted_path).read_text(encoding='utf-8'))
        except (OSError,ValueError):old={}
    else:
        # Backwards-compatible local simulation.
        try:old=json.loads(get(BASE+'indexnow-manifest.json'))
        except urllib.error.HTTPError as ex:
            if ex.code!=404 and not force:print(f'IndexNow previous manifest HTTP {ex.code}; notification skipped. Use manual force to retry.');return []
            old={}
        except Exception as ex:
            if not force:print('IndexNow previous manifest unavailable; notification skipped; use manual force to retry:',type(ex).__name__);return []
            old={}
    if not isinstance(old,dict) or not isinstance(old.get('pages',{}),dict):
        if not force and accepted_path is None:return []
        old={}
    urls=sorted(set(current['pages'])|set(changed(old,current))) if force else changed(old,current)
    print(f'IndexNow: {len(urls)} changed public URLs eligible after deployment.');return urls

ENDPOINTS=('https://api.indexnow.org/indexnow','https://www.bing.com/indexnow')

def verify_published(key,expected_digest=None):
    for delay in (0,10,25):
        if delay:time.sleep(delay)
        try:
            if get(BASE+key+'.txt').decode().strip()!=key:
                raise ValueError('Published key does not match')
            if expected_digest:
                data=get(BASE+'indexnow-manifest.json')
                if hashlib.sha256(data).hexdigest()!=expected_digest:
                    raise ValueError('Published manifest not yet current')
                return data
            return None
        except (OSError,ValueError) as ex:
            print('IndexNow publication check:',type(ex).__name__)
    raise ValueError('Published key or manifest could not be verified')

def safe_detail(ex,key):
    try:raw=ex.read(512).decode('utf-8','replace')
    except Exception:raw=''
    return repr(raw.replace(key,'[key]'))

def notify(key,urls,expected_digest=None,accepted_path=None):
    if not KEY_RE.fullmatch(key):raise ValueError('Invalid key')
    if not isinstance(urls,list) or len(urls)>10000 or not all(isinstance(u,str) and u.startswith(BASE) and not urllib.parse.urlsplit(u).fragment for u in urls):raise ValueError('Invalid public URL list')
    if not urls:return False
    if accepted_path and not expected_digest:raise ValueError('Missing expected manifest digest')
    manifest=verify_published(key,expected_digest)
    payload={'host':'lifestartjapan.com','key':key,'keyLocation':BASE+key+'.txt','urlList':urls}
    body=json.dumps(payload).encode()
    # Bounded retry for validation lag or transient server/network errors.
    # Do not bypass rate limiting or invalid payload responses.
    for endpoint in ENDPOINTS:
        for delay in (0,20) if endpoint==ENDPOINTS[0] else (0,):
            if delay:time.sleep(delay)
            req=urllib.request.Request(endpoint,data=body,headers={'Content-Type':'application/json; charset=utf-8','User-Agent':'LifeStartJapan-IndexNow/1.1'},method='POST')
            try:
                with urllib.request.urlopen(req,timeout=30) as r:
                    status=r.status
                if status in (200,202):
                    print('IndexNow accepted request:',status,'URLs:',len(urls),'endpoint:',endpoint)
                    if accepted_path:pathlib.Path(accepted_path).write_bytes(manifest)
                    return True
                print('IndexNow unexpected response:',status)
                return False
            except urllib.error.HTTPError as ex:
                print('IndexNow response:',endpoint,ex.code,safe_detail(ex,key))
                if ex.code in (400,422,429):return False
                if ex.code!=403 and not 500<=ex.code<=599:return False
            except OSError as ex:
                print('IndexNow transport error:',endpoint,type(ex).__name__)
    return False

def summary(message):
    print(message)
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'],'a',encoding='utf-8') as f:f.write(message+'\n')

if __name__=='__main__':
    key=os.environ.get('INDEXNOW_KEY','').strip()
    state=os.environ.get('INDEXNOW_ACCEPTED_PATH') or None
    if sys.argv[1]=='prepare':
        site=pathlib.Path(sys.argv[2])
        try:urls=prepare(site,os.environ['SITE_URL'],key,os.environ.get('INDEXNOW_FORCE','').lower()=='true',state)
        except Exception as ex:print('::warning::IndexNow preparation skipped: '+type(ex).__name__);urls=[]
        if urls:
            digest=hashlib.sha256((site/'indexnow-manifest.json').read_bytes()).hexdigest()
            with open(os.environ['GITHUB_OUTPUT'],'a',encoding='utf-8') as f:
                f.write('urls='+json.dumps(urls,separators=(',',':'))+'\nmanifest_digest='+digest+'\n')
        else:summary('IndexNow: no pending public URLs (or disabled).')
    elif sys.argv[1]=='notify':
        try:
            urls=json.loads(os.environ.get('INDEXNOW_URLS','[]'))
            ok=notify(key,urls,os.environ.get('INDEXNOW_MANIFEST_DIGEST') or None,state)
        except Exception as ex:
            print('IndexNow notification exception:',type(ex).__name__)
            ok=False
        if ok:
            summary('IndexNow: request acknowledged; indexing is not guaranteed.')
            with open(os.environ['GITHUB_OUTPUT'],'a',encoding='utf-8') as f:f.write('accepted=true\n')
        else:
            print('::warning::IndexNow notification not acknowledged; website deployment is unaffected.')
            summary('IndexNow: not acknowledged; retry on a later deployment or use manual full resubmission.')
