'use strict';
const V18_ROUTES=[['width-tools','全半角转换','全角・半角変換','Full/half-width converter'],['tax-tools','税务与社会保障计算','税・社会保険の試算','Tax & social insurance estimates']];
V15_ROUTES.push(...V18_ROUTES);
V17_SOURCES.lost=V18_SOURCES.lost;
for(const [pref,cities] of Object.entries(V18_CITY_HOSTS))for(const [city,host] of Object.entries(cities))V17_CITY_HOME[pref+'|'+city]??='https://'+host+'/';
const v18T=v15T;
function v18Width(text,mode,kana=true){if(mode==='half'){let s=text.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).replace(/　/g,' ');if(kana){const map=new Map();for(let i=0xff61;i<=0xff9f;i++){const c=String.fromCharCode(i);map.set(c.normalize('NFKC'),c);for(const m of ['ﾞ','ﾟ']){const a=(c+m).normalize('NFKC');if(a.length===1)map.set(a,c+m);}}s=Array.from(s).map(c=>map.get(c)||c).join('');}return s;}let s=text.replace(/[!-~]/g,c=>String.fromCharCode(c.charCodeAt(0)+0xfee0)).replace(/ /g,'　');return kana?s.replace(/[\uFF61-\uFF9F]+/g,c=>c.normalize('NFKC')):s;}
function v18Tax(taxable){if(!Number.isFinite(taxable)||taxable<0||taxable>1e10)return null;const x=Math.floor(taxable/1000)*1000;const table=[[1950000,.05,0],[3300000,.10,97500],[6950000,.20,427500],[9000000,.23,636000],[18000000,.33,1536000],[40000000,.40,2796000],[Infinity,.45,4796000]];const [,rate,deduct]=table.find(([cap])=>x<cap);const base=Math.round(x*rate-deduct),extra=Math.floor(base*21/1000);return {taxable:x,base,extra,total:base+extra};}
function v18Pension(year,months){return [2026,2027].includes(year)&&Number.isInteger(months)&&months>=0&&months<=12?months*(year===2026?17920:18290):null;}
function v18Num(i,max=1e10){return i.value.trim()!==''&&Number.isFinite(Number(i.value))&&Number(i.value)>=0&&Number(i.value)<=max?Number(i.value):null;}
function v18Field(label,max=1e10){const [w,i]=v15Field(label,'number');i.min=0;i.max=max;i.step='any';i.inputMode='decimal';return [w,i];}
function v18Link(key,label){return v17External(V18_SOURCES[key],label||v18T('官方资料','公式資料','Official source'));}
function v18Section(title,intro){const p=v15Panel(title,intro);p.classList.add('v18-panel');return p;}
function v18Output(label){
 const box=el('div','v17-number estimate-result');
 box.setAttribute('role','status');
 box.setAttribute('aria-atomic','true');
 box.append(el('span','',v26L(label)),el('strong'),el('small'));
 box.show=(value,detail='')=>{
  box.classList.toggle('pending',!value);
  box.querySelector('strong').textContent=value||v26L('填写后自动计算|入力すると自動計算|Fill in the fields to calculate|입력 후 자동 계산|Nhập để tính|ဖြည့်ပြီးလျှင် တွက်ပေးမည်');
  box.querySelector('small').textContent=detail;
 };
 box.check=(inputs,message='')=>{
  const issue=inputs.find(i=>!i.validity.valid);
  if(issue||message){
   box.show('',message||issue.validationMessage);
   box.querySelector('strong').textContent=v26L('请检查输入|入力内容を確認|Check your entries|입력 확인|Kiểm tra thông tin|အချက်အလက် ပြန်စစ်ပါ');
   return false;
  }
  return true;
 };
 box.show();
 return box;
}
function v18WidthPage(root){
 v17Head(root,'width-tools');
 const panel=el('section','v18-panel width-sheet');
 const [mode,direction]=v17Select(v18T('转换方向','変換方向','Direction'),[
  ['half',v18T('全角 → 半角','全角 → 半角','Full → half')],
  ['full',v18T('半角 → 全角','半角 → 全角','Half → full')]
 ],'half');
 const options=el('div','width-options'),label=el('label'),kana=el('input');
 kana.type='checkbox';
 kana.checked=true;
 label.append(kana,el('span','',v18T('同时转换片假名及日文标点','カタカナ・和文記号も変換','Include katakana and Japanese punctuation')));
 options.append(mode,label);
 const pair=el('div','lsj-text-workspace lsj-width-workspace');
 const source=el('textarea'),result=el('textarea');
 source.maxLength=100000;
 result.readOnly=true;
 const copy=v15CopyText(result,v18T('复制结果','結果をコピー','Copy result'));
 const clear=v15Btn(v18T('清空','クリア','Clear'),()=>{source.value='';update();source.focus();},'tool-action');
 function column(area,title,action){
  const col=el('div','lsj-text-column'),bar=el('div','tool-row'),count=el('span','');
  area.rows=4;
  area.setAttribute('aria-label',title);
  area.spellcheck=false;
  bar.append(el('h3','',title),count,action);
  col.append(bar,area);
  pair.append(col);
  return count;
 }
 const a=column(source,v18T('原文','入力','Input'),clear);
 const b=column(result,v18T('转换结果','変換結果','Result'),copy);
 function update(){
  result.value=v18Width(source.value,direction.value,kana.checked);
  a.textContent=Array.from(source.value).length;
  b.textContent=Array.from(result.value).length;
  clear.disabled=!source.value;
  copy.resetText();
  source.placeholder=direction.value==='half'?'ＡＢＣ　１２３':'ABC 123';
  result.placeholder=direction.value==='half'?'ABC 123':'ＡＢＣ　１２３';
 }
 source.oninput=direction.onchange=kana.onchange=update;
 panel.append(options,pair,el('p','muted',v26L('仅转换字符宽度，原文不上传。|文字幅だけ変換。原文は送信しません。|Only character width changes. Text stays on this device.|문자 폭만 변환하며 원문은 전송하지 않습니다.|Chỉ đổi độ rộng ký tự. Văn bản được xử lý trên thiết bị.|စာလုံးအကျယ်သာ ပြောင်းပြီး မူရင်းစာကို မပို့ပါ။')));
 root.append(panel);
 update();
}
function v18TaxPage(root){v17Head(root,'tax-tools',v18T('按明确的年度和输入条件估算。不是申报、资格认定或实际工资单。','年度と入力条件を明示した試算です。申告・資格判定・給与明細ではありません。','Estimates for stated years and inputs, not a tax return, eligibility ruling or payslip.'));
const tax=v18Section(v18T('2026年所得税试算','令和8年分 所得税試算','2026 income tax estimate'),v18T('输入扣除后的课税所得（不是税前工资）；按累进税率计算所得税及2.1%复兴特别所得税。显示最终申报百元舍入前的估算；不包含税额抵免、住民税、预扣税精算、特殊所得或非居民规则。','所得控除後の課税所得（額面給与ではない）を入力。累進税率と復興特別所得税2.1%を試算。申告時の100円未満切捨て前の試算。税額控除・住民税・源泉税精算・特殊所得・非居住者は対象外。','Enter taxable income after deductions, not gross salary. Progressive national income tax plus 2.1% reconstruction surtax; before final filing rounding to 100 yen; excludes credits, residence tax, withholding settlement, special income and nonresident rules.'));const [tw,ti]=v18Field(v18T('课税所得（円）','課税所得（円）','Taxable income (JPY)')),to=v18Output('预计合计|合計見込額|Estimated total|예상 합계|Tổng dự tính|ခန့်မှန်းစုစုပေါင်း');ti.oninput=()=>{if(!to.check([ti]))return;const n=v18Num(ti),r=n===null?null:v18Tax(n);to.show(r&&'¥'+r.total.toLocaleString(),r?`${v18T('所得税','所得税','Income tax')} ¥${r.base.toLocaleString()} + ${v18T('附加税','復興特別所得税','Surtax')} ¥${r.extra.toLocaleString()}`:'');};tax.append(tw,to,v18Link('tax'),v18Link('taxChange',v18T('2026年度税改及工资所得扣除','令和8年度税制改正','2026 tax reform')));tax.dataset.calculator='income';root.append(tax);
const pension=v18Section(v18T('国民年金保费预算','国民年金保険料の予算','National pension budget'),v18T('仅按第1号被保险者全额月费计算；不判断加入、免除、学生特例、追纳或前纳折扣。','第1号被保険者の定額保険料のみ。加入・免除・学生特例・追納・前納割引は判定しません。','Full Category 1 monthly contributions only; no eligibility, exemption, student postponement, back payment or prepayment discount.'));const [yw,ys]=v17Select(v18T('日本财政年度（4月至翌年3月）','年度（4月〜翌3月）','Fiscal year (Apr–Mar)'),[['2026','2026 / 令和8'],['2027','2027 / 令和9']],'2026'),[mw,mi]=v18Field(v18T('需支付月数','納付月数','Months to pay'),12),po=v18Output('预计保费合计|保険料合計|Total contributions|보험료 합계|Tổng phí|စုစုပေါင်းကြေး');mi.value='12';mi.step=1;function pu(){if(!po.check([mi]))return;const n=v18Num(mi,12),r=n===null?null:v18Pension(+ys.value,n);po.show(r===null?'':'¥'+r.toLocaleString(),r===null?'':`¥${v18Pension(+ys.value,1).toLocaleString()} × ${n}`);}mi.oninput=ys.onchange=pu;pu();pension.append(yw,mw,po,v18Link('pension'),v18Link('pensionNext',v18T('次年度及前纳资料','翌年度・前納資料','Next-year & prepayment source')),v18Link('student',v18T('学生纳付特例','学生納付特例','Student postponement')),v18Link('exemption',v18T('免除与缴费猶予','免除・納付猶予','Exemption & postponement')));pension.dataset.calculator='pension';root.append(pension);
const social=v18Section(v18T('社会保险月扣款估算','社会保険の月額控除試算','Monthly social insurance estimate'),v18T('输入官方保费表确认的标准报酬月额和本人负担费率（%），不要输入劳资合计费率。用于预算，不含奖金、特殊减轻、就业保险或实际端数处理。','保険料額表で標準報酬月額と本人負担率（%）を確認して入力。労使合計率ではない。賞与・特例軽減・雇用保険・実際の端数処理は対象外。','Use the official table’s standard monthly remuneration and employee-only rates (%), not combined rates. Excludes bonuses, special reductions, employment insurance and actual rounding.'));const fields=[v18Field(v18T('标准报酬月额（円）','標準報酬月額（円）','Standard monthly remuneration (JPY)')),v18Field(v18T('健康保险本人费率（%）','健康保険本人負担率（%）','Employee health rate (%)'),100),v18Field(v18T('厚生年金本人费率（%）','厚生年金本人負担率（%）','Employee pension rate (%)'),100),v18Field(v18T('其他适用保费本人费率（%，不适用填0）','その他適用保険料の本人負担率（%・なければ0）','Other applicable employee rate (%; 0 if none)'),100)],so=v18Output('每月预计扣款|月額控除の目安|Monthly deduction|월 공제액|Khấu trừ hằng tháng|လစဉ်နုတ်ငွေ');function su(){const a=fields.map(([,i],j)=>v18Num(i,j?100:1e10));const over=a.slice(1).reduce((s,x)=>s+x,0)>100;
 if(!so.check(fields.map(([,field])=>field),over?v26L('各项费率合计不能超过 100%。|負担率の合計は100%以内です。|Rates cannot total more than 100%.|합계는 100% 이하여야 합니다.|Tổng tỷ lệ không quá 100%.|စုစုပေါင်း ၁၀၀% မကျော်ရပါ။'):''))return;
 so.show(a.some(x=>x===null)?'':'≈ ¥'+Math.round(a[0]*(a[1]+a[2]+a[3])/100).toLocaleString());}for(const [w,i] of fields){i.oninput=su;social.append(w);}social.append(so,v18Link('insurance',v18T('协会社保各都道府县保费表','協会けんぽ都道府県別保険料額表','Kyokai Kenpo prefectural rate tables')));social.dataset.calculator='insurance';root.append(social);const resident=v18Section(v18T('住民税缴费计划','住民税の納付計画','Residence tax payment plan'),v18T('按自治体通知书填写年度税额和已缴金额，分期金额仅为预算平均值；实际期别与期限以通知书为准。','自治体の通知書にある年税額・納付済額を入力。分割額は予算上の平均で、実際の期別・期限は通知書を確認。','Enter the annual amount and paid amount from your municipality’s notice. Installments are budget averages, not actual due amounts or dates.'));const [aw,ai]=v18Field(v18T('年度税额（円）','年税額（円）','Annual tax (JPY)')),[bw,bi]=v18Field(v18T('已缴金额（円）','納付済額（円）','Paid amount (JPY)')),[nw,ni]=v18Field(v18T('剩余计划付款次数','残りの支払回数','Remaining planned payments'),12),ro=v18Output('每次预留约|1回の予算目安|Budget per payment|회당 예산|Mỗi lần|တစ်ကြိမ်စာ');ni.step=1;ni.min=1;function ru(){const a=v18Num(ai),b=v18Num(bi),n=v18Num(ni,12);if(!ro.check([ai,bi,ni],a!==null&&b>a?v26L('已缴金额不能超过年度税额。|納付済額が年税額を超えています。|Paid amount exceeds annual tax.|납부액이 연세액을 초과합니다.|Số đã nộp vượt thuế năm.|ပေးပြီးငွေက နှစ်စဉ်ခွန်ထက် များနေသည်။'):''))return;
 const ok=a!==null&&b!==null&&n!==null;ro.show(ok?'¥'+Math.ceil((a-b)/n).toLocaleString():'',ok?v18T('剩余金额','残額','Remaining')+' ¥'+(a-b).toLocaleString():'');}ai.oninput=bi.oninput=ni.oninput=ru;resident.append(aw,bw,nw,ro,v15A('local-life',v15ItemLabel('local-life')));resident.dataset.calculator='resident';root.append(resident);v17Links(root,[['life-rights'],['knowledge-tax'],['knowledge-pension'],['money-tools'],['smart-life']]);}
function v18Docs(root){const p=v18Section(v18T('文件栏目与核对方法','書類の項目と確認方法','Document fields & checks'),v18T('栏目随文件版本而异。请勿公开个人编号。','アップロード不要。一般的な項目例で、様式は異なる場合があります。番号の公開に注意。','No upload. Typical fields; forms vary. Do not disclose personal numbers.'));p.id='v18-docs';const input=el('input');input.type='search';input.setAttribute('aria-label',v18T('搜索文件名称','書類名を検索','Find document'));input.placeholder=v18T('例如：住民票、纳税、工资','例：住民票、納税、給与','Example: tax, salary, residence');p.append(input);const rows=el('div');p.append(rows);function draw(){const q=v172Normalize(input.value);rows.replaceChildren();for(const d of V18_DOCS){const title=documentTitle(d[0]);
 if(q&&!v172Normalize(d.join(' ')+' '+title+' '+v18T(d[3],d[4],d[5])).includes(q))continue;
 const box=el('details','v17-document'),s=el('summary'),original=el('span');
 if(title&&title!==d[0])s.append(el('span','',title+' · '));
 original.lang='ja';s.append(original);original.append(annotated(`[${d[0]}/${d[1]}]`));const fields=el('p','',d[2]);fields.lang='ja';box.append(s,el('h3','',v18T('重点栏目','主な項目','Key fields')),fields,el('p','',v18T(d[3],d[4],d[5])),v18Link(d[6]));rows.append(box);}if(!rows.children.length)rows.append(el('p','muted',v18T('没有匹配文件','該当書類なし','No matching document')));}input.oninput=draw;draw();const old=root.querySelector('.v17-document')?.closest('.v15-panel');if(old)old.replaceWith(p);else root.append(p);}
function v18Local(root){const p=v18Section(v18T('地区官方服务查询','地域の公式サービス検索','Official local service finder'),v18T('全国地区索引来自既有邮编库。下面是官方全国查询与服务入口，不是各自治体完整资料库。','地域索引は既存の郵便番号データ。下記は全国の公式検索・サービス入口で、各自治体の完全なデータベースではありません。','The locality index comes from existing postal data. These are official national directories and services, not a complete local-service database.'));for(const [k,z,j,e] of [['municipal','全国自治体官方网站目录','全国自治体マップ','Municipality website directory'],['codes','地方公共团体代码','地方公共団体コード','Municipality codes'],['medical','全国医疗机构与药局','全国医療機関・薬局','Medical and pharmacy finder'],['hazard','灾害风险地图','ハザードマップ','Hazard map'],['myp','行政网上服务','マイナポータル','Online government services'],['move','搬家手续服务','引越し手続','Moving services'],['child','家庭及儿童支援','子育て支援','Family support'],['hello','就业服务','ハローワーク','Employment services']])p.append(v18Link(k,v18T(z,j,e)));const checklist=v18Section(v18T('地区办理前确认','地域の手続き前に確認','Before visiting a local office'),v18T('确认住所对应窗口、预约、受理时间、节假日及语言支持；不同证明的手续费和所需材料以自治体为准。','住所を管轄する窓口、予約、受付時間、休庁日、言語対応、証明手数料と必要書類を確認。','Confirm jurisdiction, booking, opening days, language assistance, certificate fees and required documents.'));v17Links(checklist,[['extra-tools-postal'],['life-events'],['support-2'],['waste-tools']]);p.append(v17External('https://www.metro.tokyo.lg.jp/sitemap/link/link04',v18T('东京62个区市町村官方目录','都内62区市町村の公式一覧','Tokyo’s 62 municipal sites')),v17External('https://www.metro.tokyo.lg.jp/sitemap/link/link01',v18T('政令指定都市官方目录','政令指定都市の公式一覧','Designated city directory')));root.append(p,checklist);}
function v18Smart(root){const p=v18Section(v18T('未来30天的待办与付款','今後30日の予定・支払い','Next 30 days: tasks & payments'),v18T('仅使用个人中心已保存的记录；这是计划视图，不表示已经付款。','保存済み記録のみ。予定表示で、支払済みを意味しません。','Uses saved records only; a planning view, not evidence of payment.'));const list=el('div','desk-upcoming');function draw(){list.replaceChildren();const today=v15Today(),end=v15Shift(today,30),items=[];for(const t of v15State.tasks)if(!t.done&&t.date&&t.date<=end)items.push({title:t.title,date:t.date,amount:null});for(const c of v15State.smart.costs){if(!c.day)continue;let date=v17NextPayment(today,c.day);while(date&&date<=end){items.push({title:c.name,date,amount:c.amount});date=v17NextPayment(v15Shift(date,1),c.day);if(items.length>500)break;}}items.sort((a,b)=>a.date.localeCompare(b.date));const sum=items.reduce((s,x)=>s+(x.amount??0),0);list.append(el('p','v18-payment-total',v18T('计划固定付款合计','固定費支払い予定額','Planned fixed payments')+': ¥'+sum.toLocaleString('ja-JP')));for(const x of items){const row=el('div','v15-row');row.append(el('span','',x.title),el('span','muted',x.date+(x.amount===null?'':' · ¥'+x.amount.toLocaleString())+(x.date<today?' · '+v18T('逾期','期限超過','Overdue'):'')));list.append(row);}if(!items.length)list.append(el('p','muted',v18T('暂无到期事项','期限付きの予定なし','No dated items')));}p.append(list,v15Btn(v18T('刷新计划','予定を更新','Refresh schedule'),draw));p.classList.add('v18-schedule');p.refreshSchedule=draw;draw();v17Links(p,[['my-life'],['tax-tools']]);root.querySelector('h1')?.nextElementSibling?.after(p);}
const v18OldRender=v15Render;v15Render=function(){if(V18_ROUTES.some(r=>r[0]===page)){const root=$('v15-page');root.replaceChildren();(page==='width-tools'?v18WidthPage:v18TaxPage)(root);return;}v18OldRender();const root=$('v15-page');if(!root)return;if(page==='local-life')v18Local(root);if(page==='life-rights'){v18Docs(root);root.append(v15A('tax-tools',v15ItemLabel('tax-tools')));}if(page==='smart-life')v18Smart(root);if(page==='knowledge'){const id=location.hash.slice(11),g=V18_GUIDE_DEPTH[id];if(g&&id!=='wifi'){const p=v18Section(v18T('办理核对与常见误区','手続きの確認ポイント','Practical verification checklist'));p.append(el('p','',v15L(g)),el('p','muted',v18T('链接核对日期 2026-12-10','参照日：2026年12月10日。具体的な要件は窓口で確認。','Reference date: 10 Dec 2026. Confirm requirements with the responsible office.')));if(['tax','pension','career','parttime'].includes(id))v17Links(p,[['tax-tools'],['life-rights']]);root.append(p);}}};
const v18OldIndex=portalIndex;portalIndex=function(){return v18OldIndex().map(r=>r.id==='width-tools'?{...r,hay:r.hay+' 全角 半角 全半角 文字幅 ｶﾀｶﾅ 全角変換 半角変換 fullwidth halfwidth'}:r.id==='tax-tools'?{...r,hay:r.hay+' 所得税 住民税 年金 国民年金 厚生年金 社会保险 保费 税金 課税所得 保険料 pension income tax social insurance'}:r);};
// Keep one persistent form: move it into the hero on home, and let the existing navigation move it back elsewhere.
const v18OldChrome=renderReleaseChrome;renderReleaseChrome=function(){
 const prev=document.querySelector('.v18-unified');if(prev){const f=$('site-search-form');if(f&&prev.contains(f))$('hero-search-slot').append(f);prev.remove();}
 document.querySelector('main>.v18-more-problems')?.remove();
 v18OldChrome();
 if(page==='home'){
  const block=$('home-links').querySelector('.v172-problems');if(block){
   const form=$('site-search-form'),slot=$('hero-search-slot');
   const label=v172L(['搜索生活信息','生活情報を検索','Search life information','생활 정보 검색','Tìm thông tin đời sống','လူနေမှုအချက်အလက် ရှာရန်']);
   const placeholder=v172L(['手续、工具、网站、生活问题','手続き・ツール・困りごと','Search guides, tools, sites or everyday problems','절차, 도구, 사이트, 생활 문제 검색','Tìm thủ tục, công cụ, trang web hoặc vấn đề đời sống','လုပ်ထုံးလုပ်နည်း၊ ကိရိယာ၊ ဝက်ဘ်ဆိုက် သို့မဟုတ် ပြဿနာ ရှာရန်']);
   const searchText=v172L(['搜索','検索','Search','검색','Tìm kiếm','ရှာရန်']);
   const title=el('label','v181-search-label',label);title.htmlFor='site-search';
   block.replaceChildren(title,form);block.classList.add('v18-unified');form.classList.add('v18-search-form');
   const input=form.querySelector('input');input.placeholder=placeholder;input.setAttribute('aria-label',label);form.querySelector('button').textContent=searchText;
   slot.append(block);
  }
 }else $('site-search-form').classList.remove('v18-search-form');
 if(V18_ROUTES.some(r=>r[0]===page)){const root=$('v15-page');const nav=v161ToolNav();root.querySelector('h1')?.after(nav);ls163ToolTitle(nav);v172Mark(root);}};

const v18Index2=portalIndex;portalIndex=function(){return [...v18Index2(),...V18_DOCS.slice(8).map((d,i)=>({key:'v18:doc:'+(i+8),id:'life-rights',kind:'v18doc',z:d[0],j:d[0],zdesc:d[3],jdesc:d[4],hay:d.join(' '),doc18:i+8}))];};
KINDS.v18doc=['文件解读','書類の解説'];const v18Card=resultCard;resultCard=function(r){if(r.kind!=='v18doc')return v18Card(r);const c=el('article','result-card'),top=el('div','result-top');top.append(el('span','eyebrow',v18T('文件解读','書類の解説','Documents')),bookmarkButton(r.key));const h=el('h3','',r.z);h.lang='ja';c.append(top,h,el('p','',v15L(V18_DOCS[r.doc18].slice(3,6))),v15Btn(v18T('打开','開く','Open'),()=>showEntry(r)));return c;};
const v18Show=showEntry;showEntry=function(r){if(r.kind!=='v18doc')return v18Show(r);navigate('life-rights');setTimeout(()=>{const n=document.querySelectorAll('#v18-docs .v17-document')[r.doc18];if(n){n.open=true;ls163Reveal(n);}},250);};

const v18Save=v15Save;v15Save=function(){const ok=v18Save();if(ok&&typeof document!=='undefined')document.querySelector('.v18-schedule')?.refreshSchedule?.();return ok;};
