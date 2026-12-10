#!/usr/bin/env python3
import concurrent.futures, urllib.request, urllib.error, urllib.parse, re, json, pathlib, datetime
root=pathlib.Path('.')
urls=set()
for p in root.glob('*.js'):
    # Nationwide municipal snapshot has a separate directory review; do not flood weekly link checks.
    if p.name=='v19-regions.js': continue
    for u in re.findall(r'https?://[^\s\'"`<>\\]+',p.read_text(encoding='utf-8')):
        u=u.rstrip('),.;]}');x=urllib.parse.urlsplit(u)
        if x.scheme=='https' and x.hostname and '.' in x.hostname and not any(c in u for c in ['${','{','|','+','[','%s']) and not x.username:
            urls.add(u)
# Check public static links only; avoid concurrent overload and report 403/429 as manual review.
def check(u):
    try:
        req=urllib.request.Request(u,headers={'User-Agent':'LifeStartJapan-LinkCheck/1.0'},method='HEAD')
        try:
            r=urllib.request.urlopen(req,timeout=12)
        except urllib.error.HTTPError as e:
            if e.code not in (403,405,501): raise
            r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'LifeStartJapan-LinkCheck/1.0','Range':'bytes=0-1023'}),timeout=12)
        with r: return {'url':u,'status':r.status,'final':r.geturl(),'classification':'redirect' if r.geturl()!=u else 'ok'}
    except urllib.error.HTTPError as e: return {'url':u,'status':e.code,'classification':'broken_candidate' if e.code in (404,410) else 'review'}
    except Exception as e: return {'url':u,'classification':'review','error':str(e)[:160]}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool: rows=list(pool.map(check,sorted(urls)))
counts={k:sum(r['classification']==k for r in rows) for k in ['ok','redirect','broken_candidate','review']}
report={'checkedUTC':datetime.datetime.now(datetime.timezone.utc).isoformat(),'counts':counts,'results':rows}
pathlib.Path('link-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(counts));print('403/429, timeouts, redirects and 404/410 require human review; no automatic deletion.')
