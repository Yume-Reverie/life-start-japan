#!/usr/bin/env python3
"""Build independent CC BY-SA 4.0 supplemental shards from an enwiktionary XML dump.
Only explicit template fields are extracted. No inferred readings, no rewriting Unihan.
"""
import argparse, bz2, collections, json, re, xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import quote

KEYS=('wu','min','go','kan','song','tang','custom','historical')
REQUIRED_KEYS=('wu','min','go','kan')
LICENSE='https://creativecommons.org/licenses/by-sa/4.0/'
# Unicode Han blocks including extensions and compatibility forms; no surrogate pairs.
def is_han(c):
    return len(c)==1 and any(a<=ord(c)<=b for a,b in ((0x3400,0x4dbf),(0x4e00,0x9fff),(0xf900,0xfaff),(0x20000,0x2ffff),(0x30000,0x3ffff)))

def add(row,key,values):
    for v in values:
        v=v.strip()
        if v and v not in row.setdefault(key,[]): row[key].append(v)

# Conservative extraction: complex nested templates are skipped, not guessed.
TEMPLATE=re.compile(r'\{\{\s*(zh-pron|ja-readings|okn-readings|jpx-hcj-readings)\s*\|([^{}]*)\}\}',re.I)
def kana(v):
    return [m for x in v.split(',') if (m:=x.strip().split('<',1)[0].strip()) and re.fullmatch(r'[ぁ-ゖァ-ヺー]+',m)]

def wu(v):
    out=[]
    for group in v.split(';'):
        group=group.strip()
        if ':' in group:
            loc,readings=group.split(':',1)
            if 'sh' not in [x.strip() for x in loc.split(',')]: continue
        else: readings=group # zh-pron documentation: unlabelled w defaults to Shanghai
        for r in readings.split(','):
            r=r.strip()
            if re.fullmatch(r'[1-8]?[a-zA-Z]+[1-8]?',r) and re.search(r'[1-8]',r): out.append(r)
    return out

def hokkien(v):
    # Preserve source locality prefixes and romanization, e.g. xm,tw:...;
    # do not convert regional readings into a universal Hokkien pronunciation.
    v=v.strip()
    if not v or v in ('-','?','y','n') or len(v)>500 or any(x in v for x in ('[',']','{','}','<','>','&','=')):return []
    if not any(c.isalpha() for c in v):return []
    return [v]

def extract(text):
    row={}
    text=re.sub(r'<!--.*?-->','',text,flags=re.S)
    # Limit to Chinese/Japanese sections, avoid examples elsewhere.
    sections=re.split(r'(?m)^==\s*([^=\n]+?)\s*==\s*$',text)
    for lang,section in zip(sections[1::2],sections[2::2]):
        for m in TEMPLATE.finditer(section):
            template=m[1].lower(); fields={}
            for part in m[2].split('|'):
                if '=' in part:
                    k,v=part.split('=',1);fields[k.strip()]=v.strip()
            if lang=='Chinese' and template=='zh-pron':
                add(row,'wu',wu(fields.get('w','')));add(row,'min',hokkien(fields.get('mn','')))
            elif lang=='Japanese' and template in ('ja-readings','okn-readings','jpx-hcj-readings'):
                for field,key in [('goon','go'),('kanon','kan'),('soon','song'),('toon','tang'),('kanyoon','custom')]:
                    value=fields.get(field,'');add(row,key,kana(value))
                    for entry in value.split(','):
                        parts=[x.strip() for x in entry.split('<')]
                        if len(parts)>1 and all(re.fullmatch(r'[ぁ-ゖァ-ヺー]+',x) for x in parts):
                            add(row,'historical',[key+': '+' ← '.join(parts)])
    return {k:v for k,v in row.items() if v}

def read_dump(path):
    opener=bz2.open if str(path).endswith('.bz2') else open
    result={}; revisions={}
    with opener(path,'rb') as fh:
        it=ET.iterparse(fh,events=('start','end'));_,root=next(it)
        for event,node in it:
            if event!='end' or node.tag.rsplit('}',1)[-1]!='page':continue
            c=node.findtext('{*}title',''); ns=node.findtext('{*}ns','')
            if ns=='0' and is_han(c):
                text=node.findtext('{*}revision/{*}text',''); row=extract(text)
                if row:
                    result[c]=row;revisions[c]=node.findtext('{*}revision/{*}id','')
            root.clear()
    return result,revisions

def build(path,out,allow_small=False,source='local XML dump'):
    data,revisions=read_dump(path)
    cov={k:sum(k in row for row in data.values()) for k in KEYS}
    if not allow_small and (len(data)<1000 or any(cov[k]<100 for k in REQUIRED_KEYS)):raise SystemExit(f'Unexpectedly low coverage: {cov}; refusing to publish.')
    if not data:raise SystemExit('No explicit reading fields found.')
    shards=collections.defaultdict(dict)
    for c,row in data.items():shards[format(ord(c)>>8,'x')][c]=row
    out.mkdir(parents=True,exist_ok=True)
    for old in out.glob('extra-*.js'):old.unlink()
    def dump(x):return json.dumps(x,ensure_ascii=False,separators=(',',':'))
    for key,rows in sorted(shards.items()):
        (out/f'extra-{key}.js').write_text(f'// Adapted from English Wiktionary contributors, CC BY-SA 4.0. See SOURCES.json.\nwindow.LS_HAN_EXTRA_SHARDS[{dump(key)}]={dump(rows)};\n',encoding='utf-8')
    meta={'count':len(data),'coverage':cov,'shards':sorted(shards),'source':source,'license':LICENSE,'attribution':'English Wiktionary contributors; extracted explicit template fields; readings filtered by locale and modern kana; source entries linked per character.'}
    (out/'index.js').write_text('window.LS_HAN_EXTRA_INDEX='+dump(meta)+';\n',encoding='utf-8')
    (out/'SOURCES.json').write_text(json.dumps({**meta,'entries':{c:{'url':'https://en.wiktionary.org/wiki/'+quote(c),'revision':r} for c,r in revisions.items()}},ensure_ascii=False,indent=2),encoding='utf-8')
    (out/'LICENSE.txt').write_text('Derived reading data: English Wiktionary contributors. CC BY-SA 4.0 International\n'+LICENSE+'\nSource dump: '+source+'\nAdaptations: selected template fields, filtering, JSON sharding. See SOURCES.json for per-entry attribution and revisions.\n',encoding='utf-8')
    print(json.dumps(meta,ensure_ascii=False))

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('dump',type=Path);ap.add_argument('--out',type=Path,default=Path('assets/han-extra'));ap.add_argument('--source',default='local XML dump');ap.add_argument('--allow-small',action='store_true',help='Fixtures only; never publish')
    a=ap.parse_args();build(a.dump,a.out,a.allow_small,a.source)
