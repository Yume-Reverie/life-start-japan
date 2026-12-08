#!/usr/bin/env python3
"""Optional full dictionary builder. Offline: python scripts/import-unihan.py /path/Unihan.zip
Online (when network available): python scripts/import-unihan.py --download
Outputs local JS data shards + manifest. No queries or names are uploaded.
"""
import argparse, json, pathlib, zipfile, urllib.request, io, re
P=pathlib.Path(__file__).resolve().parents[1]/'assets'/'han'
a=argparse.ArgumentParser();a.add_argument('zip',nargs='?');a.add_argument('--download',action='store_true');args=a.parse_args()
if args.download:
    z=zipfile.ZipFile(io.BytesIO(urllib.request.urlopen('https://www.unicode.org/Public/17.0.0/ucd/Unihan.zip',timeout=90).read()))
elif args.zip:z=zipfile.ZipFile(args.zip)
else:a.error('Provide Unihan.zip or --download')
fields=set('kMandarin kHanyuPinyin kCantonese kJapaneseOn kJapaneseKun kJapanese kHangul kKorean kVietnamese kFanqie kTang kTraditionalVariant kSimplifiedVariant kZVariant kSemanticVariant kTotalStrokes kDefinition kZhuang'.split())
rows={}; version='Unihan (user-supplied)'
for n in z.namelist():
    if not pathlib.Path(n).name.startswith('Unihan_') or not n.endswith('.txt'):continue
    for l in z.read(n).decode('utf-8-sig').splitlines():
        if l.startswith('#'):
            if 'Version' in l and len(l)<100:version=l.lstrip('# ').strip()
            continue
        bits=l.split('\t',2)
        if len(bits)!=3 or bits[1] not in fields:continue
        c,k,v=bits;rows.setdefault(chr(int(c[2:],16)),{})[k]=v
shards={}
for c,row in rows.items():shards.setdefault(f'{ord(c)//256:x}',{})[c]=row
for k,d in shards.items():(P/f'unihan-{k}.js').write_text(f'window.LS_UNIHAN_SHARDS[{json.dumps(k)}]='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
(P/'unihan-index.js').write_text('window.LS_UNIHAN_INDEX='+json.dumps({'version':version,'shards':sorted(shards),'count':len(rows)},ensure_ascii=False)+';\n',encoding='utf-8')
print(f'{len(rows)} entries in {len(shards)} shards. Upload assets/han/ including index and shards. Include Unicode license.')
