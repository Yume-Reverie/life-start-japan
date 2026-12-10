#!/usr/bin/env python3
"""Record source fingerprints for human review; never alter legal text automatically."""
import json,pathlib,hashlib,datetime,urllib.request,re
from html.parser import HTMLParser
SOURCES={
 'minimum-wage':'https://saiteichingin.mhlw.go.jp/table/page_list_nationallist.html',
 'income-tax':'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm',
 'tax-reform':'https://www.nta.go.jp/users/gensen/2026kiso/index.htm',
 'national-pension':'https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html',
 'student-pension':'https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html',
 'health-insurance':'https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/',
 'immigration':'https://www.moj.go.jp/isa/support/portal/',
 'moving':'https://www.digital.go.jp/policies/moving_onestop_service',
 'housing':'https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000021.html',
 'childcare':'https://www.cfa.go.jp/',
 'labor':'https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html',
 'historical-minimum-wage':'https://saiteichingin.mhlw.go.jp/table/page_list_past.html',
 'health-rates-2025':'https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r07/',
 'health-rates-2026':'https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/',
 'pension-history':'https://www.nenkin.go.jp/service/kokunen/hokenryo/hensen.html',
 'clair-consultation':'https://www.clair.or.jp/j/multiculture/association/consultation_list.html',
 'gsi-shelter-data':'https://hinanmap.gsi.go.jp/index.html',
 'municipal-directory':'https://www.j-lis.go.jp/spd/map-search/cms_1069.html'}
class Text(HTMLParser):
 def __init__(self):super().__init__();self.parts=[];self.skip=0
 def handle_starttag(self,tag,attrs):
  if tag in ('script','style'):self.skip+=1
 def handle_endtag(self,tag):
  if tag in ('script','style'):self.skip=max(0,self.skip-1)
 def handle_data(self,s):
  if not self.skip:self.parts.append(s)
def fingerprint(text):
 p=Text();p.feed(text);return hashlib.sha256(re.sub(r'\s+',' ',' '.join(p.parts)).strip().encode()).hexdigest()
if __name__=='__main__':
 baseline=pathlib.Path('maintenance/policy-baseline.json');previous=json.loads(baseline.read_text()) if baseline.exists() else {};old=previous.get('sources',{});report={};next_baseline=dict(old)
 for k,u in SOURCES.items():
  try:
   req=urllib.request.Request(u,headers={'User-Agent':'LifeStartJapan-source-review/1.0'});r=urllib.request.urlopen(req,timeout=20)
   with r:
    raw=r.read(5_000_001)
    if len(raw)>5_000_000:raise ValueError('response too large')
    h=fingerprint(raw.decode(r.headers.get_content_charset() or 'utf-8',errors='replace'));final=r.geturl()
   prev=old.get(k,{});status='baseline-needed' if not prev else 'unchanged' if prev.get('hash')==h and prev.get('final')==final else 'review-change'
   report[k]={'url':u,'final':final,'hash':h,'status':status};next_baseline[k]={'url':u,'final':final,'hash':h}
  except Exception as e:report[k]={'url':u,'status':'review-error','error':str(e)}
 out=pathlib.Path('policy-review');out.mkdir(exist_ok=True);now=datetime.datetime.now(datetime.timezone.utc).isoformat();(out/'policy-report.json').write_text(json.dumps({'checkedUTC':now,'sources':report,'scope':'Text fingerprint only, not legal verification.'},ensure_ascii=False,indent=2));(out/'policy-baseline.json').write_text(json.dumps({'checkedUTC':now,'sources':next_baseline},ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False,indent=2))
