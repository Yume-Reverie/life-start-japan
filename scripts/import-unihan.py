#!/usr/bin/env python3
"""Build sharded Unicode + optional CC0 Guangyun data (Python standard library only).
python scripts/import-unihan.py Unihan.zip --guangyun /path/to/廣韻.csv
python scripts/import-unihan.py --download --guangyun-repo /path/to/tshet-uinh-data
Use --download only on a network-enabled machine. No user queries are sent.
"""
import argparse, csv, json, pathlib, zipfile, urllib.request, io, re, hashlib, collections, subprocess
P=pathlib.Path(__file__).resolve().parents[1]/'assets'/'han'
URL='https://www.unicode.org/Public/17.0.0/ucd/Unihan.zip'
LICENSE='https://www.unicode.org/license.txt'
FIELDS=set('kMandarin kHanyuPinyin kCantonese kJapaneseOn kJapaneseKun kJapanese kHangul kKorean kVietnamese kFanqie kTang kTraditionalVariant kSimplifiedVariant kZVariant kSemanticVariant kSpecializedSemanticVariant kTotalStrokes kDefinition kZhuang kRSUnicode kGSR kKarlgren kSBGY kSMSZD2003Readings kTGHZ2013 kXHC1983'.split())
def download(url):
    return urllib.request.urlopen(url,timeout=120).read()
def load_unihan(blob):
    rows={}; coverage=collections.Counter(); version='User supplied Unihan'
    with zipfile.ZipFile(io.BytesIO(blob)) as z:
        for n in z.namelist():
            if not pathlib.Path(n).name.startswith('Unihan_') or not n.endswith('.txt'):continue
            for l in z.read(n).decode('utf-8-sig').splitlines():
                if l.startswith('#'):
                    m=re.search(r'Unicode version\s*[: ]\s*(\d+\.\d+\.\d+)',l,re.I)
                    if m:version='Unicode '+m[1]
                    continue
                bits=l.split('\t',2)
                if len(bits)!=3 or bits[1] not in FIELDS or not re.fullmatch(r'U\+[0-9A-Fa-f]{4,6}',bits[0]):continue
                c,k,v=bits; cp=int(c[2:],16)
                if cp>0x10ffff or 0xd800<=cp<=0xdfff:continue
                r=rows.setdefault(chr(cp),{})
                if k not in r:coverage[k]+=1
                r[k]=v
    if not rows:raise ValueError('No recognized Unihan records; no output written')
    return rows,version,coverage

def add_guangyun(rows,path):
    # preserve source columns verbatim; no invented phonological positions or fanqie normalization.
    records=0; heads=set()
    with path.open(encoding='utf-8-sig',newline='') as f:
        r=csv.DictReader(f)
        if not {'字頭','反切','小韻號'}.issubset(r.fieldnames or []):raise ValueError(f'Unexpected Guangyun CSV columns: {r.fieldnames}')
        for d in r:
            c=(d.get('字頭') or '').strip()
            if len(c)!=1 or not (0x3400<=ord(c)<=0x9fff or 0x20000<=ord(c)<=0x323af or 0xf900<=ord(c)<=0xfaff or 0x2f800<=ord(c)<=0x2fa1f):continue
            keep={k:v.strip() for k,v in d.items() if k in {'反切','小韻號','小韻字號','韻目','聲調','音韻地位','字頭原貌','字頭說明','聲母','等','呼','韻','調','韻部'} and v and v.strip()}
            vals=rows.setdefault(c,{}).setdefault('guangyun',[])
            if keep not in vals: vals.append(keep);records+=1;heads.add(c)
    if not records:raise ValueError('No Guangyun records; no output written')
    return records,len(heads)

def main():
    p=argparse.ArgumentParser();p.add_argument('zip',nargs='?');p.add_argument('--download',action='store_true');p.add_argument('--license-file',type=pathlib.Path);p.add_argument('--guangyun',type=pathlib.Path);p.add_argument('--guangyun-repo',type=pathlib.Path);p.add_argument('--out',type=pathlib.Path,default=P);p.add_argument('--allow-test-fixture',action='store_true',help=argparse.SUPPRESS);a=p.parse_args()
    if bool(a.zip)==a.download:p.error('Specify either Unihan.zip or --download')
    if a.guangyun and a.guangyun_repo:p.error('Specify one Guangyun source')
    blob=download(URL) if a.download else pathlib.Path(a.zip).read_bytes()
    rows,version,coverage=load_unihan(blob); n_unihan=len(rows)
    if not a.allow_test_fixture and (n_unihan<20000 or coverage['kMandarin']<10000 or coverage['kCantonese']<10000):raise ValueError('Unexpectedly small Unicode database: refusing to publish incomplete input')
    if a.download and version=='User supplied Unihan':version='Unicode 17.0.0'
    license_text=a.license_file.read_text(encoding='utf-8') if a.license_file else download(LICENSE).decode('utf-8') if a.download else None
    if not license_text:
        with zipfile.ZipFile(io.BytesIO(blob)) as z:
            candidates=[n for n in z.namelist() if pathlib.Path(n).name.lower() in ('license.txt','license')]
            if candidates:license_text=z.read(candidates[0]).decode('utf-8-sig')
    if not license_text and not a.allow_test_fixture:p.error('Supply Unicode license.txt with --license-file (download from https://www.unicode.org/license.txt)')
    gy_path=a.guangyun; gy_commit=None
    if a.guangyun_repo:
        gy_path=a.guangyun_repo/'韻書'/'廣韻.csv'
        gy_commit=subprocess.check_output(['git','-C',str(a.guangyun_repo),'rev-parse','HEAD'],text=True).strip()
    gy_records=gy_heads=0
    if gy_path:
        gy_records,gy_heads=add_guangyun(rows,gy_path)
        if not a.allow_test_fixture and gy_heads<10000:raise ValueError('Unexpectedly small Guangyun input')
    shards={}
    for c,row in rows.items():shards.setdefault(f'{ord(c)//256:x}',{})[c]=row
    out=a.out;out.mkdir(parents=True,exist_ok=True)
    for stale in out.glob('unihan-*.js'):
        if stale.name!='unihan-index.js':stale.unlink()
    for k,d in shards.items():(out/f'unihan-{k}.js').write_text('// Unicode data; see UNICODE-LICENSE.txt and DATA-SOURCES.json.\nwindow.LS_UNIHAN_SHARDS['+json.dumps(k)+']='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
    meta={'version':version,'shards':sorted(shards),'count':n_unihan,'totalCharacters':len(rows),'coverage':dict(sorted(coverage.items())),'unihanSha256':hashlib.sha256(blob).hexdigest(),'guangyunRecords':gy_records,'guangyunCharacters':gy_heads,'guangyunCommit':gy_commit,'guangyunSha256':hashlib.sha256(gy_path.read_bytes()).hexdigest() if gy_path else None,'sources':{'unihan':URL,'unicodeLicense':LICENSE,'guangyun':'https://github.com/nk2028/tshet-uinh-data','guangyunLicense':'CC0-1.0'}}
    (out/'unihan-index.js').write_text('window.LS_UNIHAN_INDEX='+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
    (out/'DATA-SOURCES.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    if license_text:(out/'UNICODE-LICENSE.txt').write_text(license_text,encoding='utf-8')
    if gy_path:
        lic=a.guangyun_repo/'LICENSE' if a.guangyun_repo else None
        if lic and lic.is_file():(out/'GUANGYUN-LICENSE.txt').write_bytes(lic.read_bytes())
        else:(out/'GUANGYUN-LICENSE.txt').write_text('Source: nk2028/tshet-uinh-data, CC0 1.0: https://creativecommons.org/publicdomain/zero/1.0/\nSource: https://github.com/nk2028/tshet-uinh-data\n',encoding='utf-8')
    print(json.dumps({k:v for k,v in meta.items() if k!='shards'},ensure_ascii=False,indent=2))
if __name__=='__main__':main()
