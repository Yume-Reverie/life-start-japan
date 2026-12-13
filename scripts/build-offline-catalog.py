#!/usr/bin/env python3
"""Generate offline inventory from the actual published database files (not sample data)."""
import json, re, pathlib, hashlib, datetime, sys
ROOT=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
def read_index(path):
    if not path.exists(): return {}
    text=path.read_text(encoding='utf-8'); raw=text.split('=',1)[1].strip().rstrip(';'); return json.loads(re.sub(r'([{,])([A-Za-z_][A-Za-z0-9_]*):',r'\1"\2":',raw)) if raw.startswith('{version:') else json.loads(raw)
def read_json(p):
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else {}
def entries(paths,query=None):
    out=[]
    for p in sorted(set(paths)):
        if not p.is_file(): raise ValueError(f'Missing indexed file: {p}')
        name=p.relative_to(ROOT).as_posix(); out.append({'url':name+(query(p) if query else ''),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
    return out
packs=[]
def add(name,paths,meta,query=None):
    files=entries(paths,query)
    if files: packs.append({'id':name,'bytes':sum(x['bytes'] for x in files),'files':files,'meta':{k:v for k,v in meta.items() if k in ('version','builtUTC','builtAt','buildId','count','postalCodes','rows','guangyunCharacters','guangyunRecords','coverage','guangyunSha256','sourceSHA256','guangyunCommit','source')}})
a=ROOT/'assets/postal';m=read_json(a/'SOURCES.json');p=list(a.glob('[0-9][0-9][0-9].json'))
if m.get('postalCodes',0)>0 and p:
    if m.get('shards')!=len(p): raise ValueError('Postal shard count mismatch')
    add('postal',p,m)
a=ROOT/'assets/han';m=read_index(a/'unihan-index.js')
if m.get('count',0)>0: add('han',[a/'unihan-index.js']+[a/f'unihan-{k}.js' for k in m['shards']],m)
a=ROOT/'assets/han-extra';m=read_index(a/'index.js')
if m.get('count',0)>0: add('extra',[a/'index.js']+[a/f'extra-{k}.js' for k in m['shards']],m,lambda p:'?v=141' if p.name=='index.js' else '?v='+str(m.get('buildId') or m['count']))
a=ROOT/'assets/han-baxter';m=read_index(a/'index.js')
if m.get('count',0)>0:
    if m.get('guangyunSha256')!=read_index(ROOT/'assets/han/unihan-index.js').get('guangyunSha256'):
        print('Baxter mismatch: omitted pending rebuild',file=sys.stderr)
    else: add('baxter',[a/'index.js']+[a/f'baxter-{k}.js' for k in m['shards']],m,lambda p:'?v=141' if p.name=='index.js' else '?v='+m['guangyunSha256'])
version=read_json(ROOT/'version.json')['version'];result={'version':version,'generatedUTC':datetime.datetime.now(datetime.timezone.utc).isoformat(),'packs':packs}
(ROOT/'offline-catalog.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8');print('Offline packs:',[(p['id'],len(p['files']),p['bytes']) for p in packs])

# Change worker cache generation whenever actual app shell bytes change.
sw=ROOT/'sw.js'
if sw.exists():
    src=sw.read_text(encoding='utf-8'); match=re.search(r'const CORE_PLACEHOLDER=(\[.*?\]);',src)
    core=json.loads(match.group(1)); digest=hashlib.sha256()
    # Worker logic changes must also create a fresh atomic shell generation.
    digest.update(re.sub(r"const BUILD='[^']*';", "const BUILD='';",src).encode('utf-8'))
    for f in core: digest.update(f.encode()); digest.update((ROOT/f).read_bytes())
    sw.write_text(re.sub(r"const BUILD='[^']*';", "const BUILD='"+digest.hexdigest()[:16]+"';",src),encoding='utf-8')
