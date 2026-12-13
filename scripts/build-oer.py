#!/usr/bin/env python3
"""Import only the published CC BY 4.0 structured knowledge data, not textbook scans."""
import json, pathlib, urllib.request, urllib.parse, sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
ASSET=ROOT/'assets/oer'
SOURCE='https://libremath.cn/libremath.json'
FIELDS=('type','typeLabel','slug','url','title','summary','grade','term','concepts','priorConcepts','prerequisites','examples','pitfalls','faq','evidence','curriculum','related')
def normalize(data):
    if not isinstance(data,dict) or data.get('site','').rstrip('/')!='https://libremath.cn':
        raise ValueError('Unexpected source')
    if 'CC BY 4.0' not in json.dumps(data.get('license',{}),ensure_ascii=False):
        raise ValueError('Content license not verified')
    rows=[];seen=set()
    for row in data.get('entries',[]):
        if not isinstance(row,dict) or not isinstance(row.get('grade'),int) or not 1<=row['grade']<=9: continue
        raw=row.get('url','')
        if not isinstance(raw,str): continue
        url=urllib.parse.urljoin('https://libremath.cn/',raw)
        u=urllib.parse.urlparse(url)
        if u.scheme!='https' or u.netloc!='libremath.cn' or not u.path or url in seen: continue
        if not isinstance(row.get('title'),str) or not row['title'].strip(): continue
        # Keep data fields only; display as text, never inject upstream HTML.
        entry={k:row[k] for k in FIELDS if k in row}
        entry['url']=url
        seen.add(url); rows.append(entry)
    if not rows: raise ValueError('No compulsory-education entries')
    return {'source':'https://libremath.cn','license':'CC BY 4.0','generatedAt':data.get('generatedAt','unknown'),'mode':'upstream-structured','entries':rows}
def main():
    ASSET.mkdir(parents=True,exist_ok=True)
    output=ASSET/'libremath.json'
    try:
        with urllib.request.urlopen(urllib.request.Request(SOURCE,headers={'User-Agent':'LifeStartJapan-OER/1.23 (CC BY import)'}),timeout=25) as response:
            if response.geturl()!=SOURCE: raise ValueError('Unexpected redirect')
            raw=response.read(20*1024*1024+1)
        if len(raw)>20*1024*1024: raise ValueError('Source exceeded size limit')
        data=normalize(json.loads(raw))
        output.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
        print('LibreMath licensed structured entries:',len(data['entries']))
    except Exception as exc:
        # Do not fabricate or claim the full upstream import when unavailable.
        output.write_bytes((ASSET/'libremath-seed.json').read_bytes())
        print('::warning::LibreMath upstream unavailable; using 3 attributed adapted starter lessons:',str(exc))
if __name__=='__main__': main()
