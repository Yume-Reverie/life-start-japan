#!/usr/bin/env python3
"""Convert Japan Post official UTF-8 address CSV/ZIP to lazy-loaded postal shards."""
import argparse,csv,hashlib,io,json,re,zipfile
from collections import defaultdict
from pathlib import Path
from datetime import datetime,timezone
URL='https://www.post.japanpost.jp/service/search/zipcode/download/utf/zip/utf_ken_all.zip'
INFO='https://www.post.japanpost.jp/service/search/zipcode/download/utf-readme.html'
def build(src,out,min_rows=100000):
    data=Path(src).read_bytes()
    if zipfile.is_zipfile(io.BytesIO(data)):
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            members=[i for i in z.infolist() if i.filename.lower().endswith('.csv') and not i.is_dir()]
            if len(members)!=1 or members[0].file_size>50*1024*1024: raise ValueError('Expected one official UTF-8 CSV')
            raw=z.read(members[0])
    else: raw=data
    rows=defaultdict(set); n=0
    for row in csv.reader(io.StringIO(raw.decode('utf-8-sig'))):
        if len(row)<9 or not re.fullmatch(r'\d{7}',row[2]) or not all(row[6:9]): raise ValueError('Invalid Japan Post CSV row')
        rows[row[2]].add(' '.join(row[6:9]));n+=1
    if n<min_rows: raise ValueError(f'Only {n} rows; expected at least {min_rows}')
    groups=defaultdict(dict)
    for code,addresses in sorted(rows.items()): groups[code[:3]][code]=sorted(addresses)
    out=Path(out);out.mkdir(parents=True,exist_ok=True)
    for old in out.glob('*.json'):
        if re.fullmatch(r'\d{3}\.json',old.name): old.unlink()
    for prefix,shard in groups.items(): (out/(prefix+'.json')).write_text(json.dumps(shard,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    info={'source':URL,'documentation':INFO,'builtUTC':datetime.now(timezone.utc).isoformat(),'sourceSHA256':hashlib.sha256(data).hexdigest(),'rows':n,'postalCodes':len(rows),'shards':len(groups),'notice':'日本郵便は郵便番号データの著作権を主張しません。住所の正確性は公式検索でご確認ください。'}
    (out/'SOURCES.json').write_text(json.dumps(info,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');return info
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('--out',default='assets/postal');a=p.parse_args();print(json.dumps(build(a.source,a.out),ensure_ascii=False))
