#!/usr/bin/env python3
"""Collect published J-LIS links, not guessed municipal domains. Run independently from deployment."""
import argparse,datetime,json,pathlib,re,urllib.request,urllib.parse,time
from html.parser import HTMLParser
ROOT='https://www.j-lis.go.jp/spd/map-search/cms_1069.html'
PREFS='北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県'.split()
class Links(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.items=[];self.current=None
    def handle_starttag(self,tag,attrs):
        if tag=='a':self.current=[dict(attrs).get('href',''),[]]
    def handle_data(self,s):
        if self.current is not None:self.current[1].append(s)
    def handle_endtag(self,tag):
        if tag=='a' and self.current is not None:
            url,parts=self.current;self.items.append((''.join(parts).strip(),url));self.current=None

def anchors(html):
    p=Links();p.feed(html);return p.items

def valid_url(u):
    try:
        x=urllib.parse.urlsplit(u);return x.scheme in ('https','http') and x.hostname and '.' in x.hostname and not x.username and not x.password
    except ValueError:return False

def page_links(html):
    pages={p:set() for p in PREFS}
    for label,href in anchors(html):
        name=re.sub(r'\s+','',label);pref=name if name in PREFS else '北海道' if re.match(r'^道[央南北東][（(]',name) else None
        u=urllib.parse.urljoin(ROOT,href);parsed=urllib.parse.urlsplit(u)
        if pref and parsed.hostname=='www.j-lis.go.jp' and parsed.path.startswith('/spd/map-search/') and u!=ROOT and parsed.path.endswith('.html'):pages[pref].add(u)
    return pages

def canonical(name):
    name=re.sub(r'\s+','',name)
    # Japan Post names may include county prefix; never strip 郡 from a city name.
    return re.sub(r'^.+?郡','',name) if name.endswith(('町','村')) and '郡' in name else name

def extract(html,pref,allowed,base):
    out={};conflicts=set()
    for label,href in anchors(html):
        name=re.sub(r'\s+','',label);u=urllib.parse.urljoin(base,href)
        if name not in allowed or not valid_url(u) or urllib.parse.urlsplit(u).hostname=='www.j-lis.go.jp':continue
        key=pref+'|'+name
        if key in out and out[key]!=u:conflicts.add(key)
        else:out[key]=u
    return {k:v for k,v in out.items() if k not in conflicts},sorted(conflicts)

def fetch(u):
    req=urllib.request.Request(u,headers={'User-Agent':'LifeStartJapan-directory/1.0 (official directory link review)'})
    with urllib.request.urlopen(req,timeout=20) as r:
        raw=r.read(4_000_001)
        if len(raw)>4_000_000:raise ValueError('response too large')
        return raw.decode(r.headers.get_content_charset() or 'utf-8',errors='strict')

def selftest():
    fixture='<a href="/spd/map-search/kantou/x.html">埼玉県</a><a href="/spd/map-search/hokkaido/a.html">道央（空知地域）</a>'
    assert len(page_links(fixture)['埼玉県'])==1 and len(page_links(fixture)['北海道'])==1
    rows,conf=extract('<a href="https://city.example.jp/">川越市</a><a href="javascript:bad">所沢市</a><a href="https://other.example.jp">広告</a>','埼玉県',{'川越市','所沢市'},ROOT)
    assert len(rows)==1 and not conf and canonical('入間郡三芳町')=='三芳町' and canonical('郡山市')=='郡山市'
    print('regional parser fixture passed')

def main():
    a=argparse.ArgumentParser();a.add_argument('--self-test',action='store_true');a.add_argument('--root',default='.');a.add_argument('--out',default='regional-review');args=a.parse_args()
    if args.self_test:selftest();return
    root=pathlib.Path(args.root);output=pathlib.Path(args.out);output.mkdir(parents=True,exist_ok=True)
    # Use existing installed postal shards as the allowlist. No dependency on the generated ruby file.
    names={p:set() for p in PREFS};aliases={p:{} for p in PREFS}
    for file in (root/'assets/postal').glob('[0-9][0-9][0-9].json'):
        for addresses in json.loads(file.read_text()).values():
            for addr in addresses:
                parts=addr.split(' ',2)
                if len(parts)!=3 or parts[0] not in names:continue
                pref,name=parts[:2];short=canonical(name);names[pref].add(short);aliases[pref].setdefault(short,set()).add(name)
                m=re.match(r'^(.+?市).+区$',name)
                if m:names[pref].add(m[1])
    if sum(map(len,names.values()))<1500:raise SystemExit('Installed postal index missing/incomplete; no candidate written.')
    pages=page_links(fetch(ROOT));entries={};errors=[];stats={};conflicts=[]
    for pref,links in pages.items():
        if not links:errors.append(pref+': directory page not found')
        combined={}
        for u in sorted(links):
            try:
                rows,bad=extract(fetch(u),pref,names[pref],u);conflicts+=bad
                for k,v in rows.items():
                    if k in combined and combined[k]!=v:conflicts.append(k)
                    else:combined[k]=v
            except Exception as e:errors.append(u+': '+str(e))
            time.sleep(.3)
        for k,v in combined.items():
            if k in conflicts:continue
            entries[k]=v
            for alias in aliases[pref].get(k.split('|',1)[1],[]):entries[pref+'|'+alias]=v
        stats[pref]={'matched':sum(k.startswith(pref+'|') for k in combined if k not in conflicts),'postalNames':len(names[pref])}
    snapshot={'source':ROOT,'retrievedUTC':datetime.datetime.now(datetime.timezone.utc).isoformat(),'entries':dict(sorted(entries.items())),'pages':{k:sorted(v) for k,v in pages.items()}}
    report={'retrievedUTC':snapshot['retrievedUTC'],'counts':stats,'entryKeys':len(entries),'errors':errors,'conflicts':sorted(set(conflicts)),'note':'Candidate only; directory links have not been individually live-probed. Alias keys may refer to the same municipality.'}
    (output/'regional-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False))
    # Require all prefectures, no failed page requests, and substantial coverage; fail closed.
    if errors or any(v['matched']==0 for v in stats.values()) or sum(v['matched'] for v in stats.values())<1500:raise SystemExit('Incomplete collection. Review report; existing data unchanged.')
    (output/'v19-regions.js').write_text('/* Reviewed candidate from J-LIS; validate before publishing. */\nglobalThis.LSJ_REGION_DIRECTORY='+json.dumps(snapshot,ensure_ascii=False,separators=(',',':'))+';\n')
if __name__=='__main__':main()
