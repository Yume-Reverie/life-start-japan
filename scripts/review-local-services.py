#!/usr/bin/env python3
"""Discover *candidate* official-domain links in small batches; never publish automatically.
Read installed v19-regions.js. Respect robots.txt; no fallback/proxy for refused sites.
"""
import argparse,datetime,json,pathlib,re,time,urllib.parse,urllib.request,urllib.robotparser
from html.parser import HTMLParser
UA='LifeStartJapan-directory/1.0'
ROOT=pathlib.Path(__file__).resolve().parent.parent
class Links(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.current=None;self.rows=[]
    def handle_starttag(self,tag,attrs):
        if tag=='a': self.current=[dict(attrs).get('href',''),[]]
    def handle_data(self,data):
        if self.current:self.current[1].append(data)
    def handle_endtag(self,tag):
        if tag=='a' and self.current:
            self.rows.append((self.current[0],' '.join(self.current[1]).strip()));self.current=None
PATTERNS={'waste':r'(ごみ|ゴミ|資源).{0,18}(分別|出し方|収集|リサイクル)|ごみ・リサイクル','consult':r'(外国人|外国語|多言語|多文化).{0,18}(相談|窓口)|相談.{0,18}(外国人|外国語|多言語)','certificate':r'(住民票|証明書).{0,15}(交付|手数料|請求)|証明書交付'}
def url_ok(u):
    try:
        x=urllib.parse.urlsplit(u);return x.scheme in ('https','http') and bool(x.hostname) and '.' in x.hostname and not x.username and not x.password
    except ValueError:return False

def candidates(html,base):
    parser=Links();parser.feed(html);result={k:[] for k in PATTERNS};host=urllib.parse.urlsplit(base).hostname
    for href,label in parser.rows:
        url=urllib.parse.urldefrag(urllib.parse.urljoin(base,href)).url
        if not url_ok(url) or urllib.parse.urlsplit(url).hostname!=host or url==base:continue
        for key,pattern in PATTERNS.items():
            if re.search(pattern,re.sub(r'\s+','',label)) and not any(x['url']==url for x in result[key]) and len(result[key])<8:result[key].append({'url':url,'label':label[:160]})
    return result

def fetch(home):
    u=urllib.parse.urlsplit(home);rp=urllib.robotparser.RobotFileParser();rp.set_url(f'{u.scheme}://{u.netloc}/robots.txt')
    # Do not treat an unavailable robots file as permission; conservatively skip 403/5xx.
    try:
        with urllib.request.urlopen(urllib.request.Request(rp.url,headers={'User-Agent':UA}),timeout=12) as r: rp.parse(r.read(200_000).decode('utf-8','replace').splitlines())
    except urllib.error.HTTPError as e:
        if e.code==404:rp.parse([])
        else:raise
    if not rp.can_fetch(UA,home):raise ValueError('robots.txt disallows request')
    delay=rp.crawl_delay(UA) or rp.crawl_delay('*') or 1
    if delay>15:raise ValueError('crawl delay too long for this review run')
    time.sleep(max(1,delay))
    with urllib.request.urlopen(urllib.request.Request(home,headers={'User-Agent':UA}),timeout=15) as r:
        final=r.geturl();raw=r.read(2_000_001)
        if len(raw)>2_000_000:raise ValueError('response too large')
        if urllib.parse.urlsplit(final).hostname!=u.hostname:raise ValueError('cross-host redirect; review manually')
        return raw.decode(r.headers.get_content_charset() or 'utf-8','replace'),final

def main():
    p=argparse.ArgumentParser();p.add_argument('--pref',default='東京都');p.add_argument('--offset',type=int,default=0);p.add_argument('--limit',type=int,default=12);p.add_argument('--self-test',action='store_true');a=p.parse_args()
    if a.self_test:
        r=candidates('<a href="/gomi">ごみの分別</a><a href="https://example.org/a">外国人相談</a><a href="/cert">住民票の交付</a>','https://city.example.jp/')
        assert len(r['waste'])==1 and len(r['certificate'])==1 and not r['consult'];print('candidate parser passed');return
    if not 1<=a.limit<=20 or a.offset<0:raise SystemExit('limit must be 1–20; offset nonnegative')
    text=(ROOT/'v19-regions.js').read_text();m=re.search(r'globalThis\.LSJ_REGION_DIRECTORY\s*=\s*(\{.*\})\s*;',text,re.S)
    if not m:raise SystemExit('installed directory unavailable')
    entries=json.loads(m.group(1)).get('entries',{});seen=set();rows=[]
    for k,u in sorted(entries.items()):
        if k.startswith(a.pref+'|') and url_ok(u) and u not in seen:seen.add(u);rows.append((k,u))
    if not rows:raise SystemExit('no municipality entries for prefecture')
    results=[]
    for key,home in rows[a.offset:a.offset+a.limit]:
        try:
            html,final=fetch(home);results.append({'area':key,'home':home,'status':'candidate-only','links':candidates(html,final)})
        except Exception as e:results.append({'area':key,'home':home,'status':'manual-review','error':str(e)})
    out=ROOT/'local-service-review';out.mkdir(exist_ok=True);report={'checkedUTC':datetime.datetime.now(datetime.timezone.utc).isoformat(),'prefecture':a.pref,'offset':a.offset,'nextOffset':min(len(rows),a.offset+a.limit),'uniqueHomeURLs':len(rows),'rows':results,'note':'Candidate links only; verify content, applicability, fee and languages manually. No automated publication.'};(out/'local-services-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False))
if __name__=='__main__':main()
