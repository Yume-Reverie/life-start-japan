'use strict';
const V26_TITLE=['日本生活数据库','日本生活データベース','Japan life database','일본 생활 데이터베이스','Dữ liệu đời sống Nhật Bản','ဂျပန်လူနေမှု အချက်အလက်'];
const v26Title=()=>v172L(V26_TITLE);
V15_ROUTES.push(['life-db',...V26_TITLE.slice(0,3)]);
const V26_GROUPS={
  address:'住址与搬家|住所・引越し|Address & moving|주소·이사|Địa chỉ và chuyển nhà|လိပ်စာနှင့်အိမ်ပြောင်း',
  status:'在留与签证|在留手続き|Residence status|체류 자격|Tư cách lưu trú|နေထိုင်ခွင့်',
  health:'医保与医疗|健康保険・医療|Health coverage|건강보험·의료|Bảo hiểm y tế|ကျန်းမာရေးအာမခံ',
  pension:'年金|年金|Pensions|연금|Lương hưu|ပင်စင်',
  tax:'税务申报|税の申告|Tax returns|세금 신고|Khai thuế|အခွန်',
  proof:'行政证明|証明書|Certificates|증명서|Giấy chứng nhận|အထောက်အထား',
  work:'就业与住房|仕事・住宅|Jobs & housing|취업·주거|Việc làm và nhà ở|အလုပ်နှင့်အိမ်ရာ',
  family:'育儿与教育|子育て・教育|Family & school|육아·교육|Gia đình và giáo dục|မိသားစုနှင့်ပညာရေး'
};
const v26L=s=>v172L(typeof s==='string'?s.split('|'):s);
const v26Group=k=>v26L(V26_GROUPS[k]);
const v26URL=id=>'life-db'+(id?'-'+id:'');
const v26Link=(id,t)=>v15A(v26URL(id),t);
const v26Name=id=>v26L(V26Index.rows.find(r=>r.id===id).title);
const v26Regions=Object.entries(V26Index.local);
const v26Regional=([,a])=>v26URL('area-'+a[0].toLowerCase());
const v26Office={
  city:'市区町村窗口|市区町村窓口|Municipal office',isa:'地方出入国在留管理官署|地方出入国在留管理官署|Regional immigration office',
  employer:'单位人事或工资部门|勤務先の人事・給与担当|Employer or payroll',
  insurer:'对应的医保机构|加入先の保険者|Your health insurer',pension:'当地年金窗口或年金事务所|市区町村の年金窓口・年金事務所|Local pension desk or pension office',
  net:'ねんきんネット|ねんきんネット|Nenkin Net',tax:'税务署或 e-Tax|税務署・e-Tax|Tax office or e-Tax',
  hello:'住所地管辖的 Hello Work|住所地管轄のハローワーク|Local Hello Work',landlord:'管理公司或房东|管理会社・貸主|Agent or landlord',
  education:'当地教育委员会|市区町村の教育委員会|Local board of education'
};
const v26Fees={
  check:'请核对官方页面的费用及办理方式。|費用と申請方法は窓口の案内を確認。|Check fees and channels with the office.',
  example:'新宿区窗口示例，每份 300 日元。其他地区或渠道请另查。|新宿区の窓口例は1通300円。他地域・方法は要確認。|Shinjuku counter example, ¥300 per copy. Other places or channels vary.',
  permit:'按申请受理日、许可期间和渠道查入管费表，线上另查支付手续费。|受付日・許可期間・申請方法で手数料を確認。オンラインは決済手数料も確認。|Check the filing date, period granted, channel and online processing charges.',
  free:'申请手续费免费。|申請手数料なし。|No application fee.',
  premium:'保费和缴费情况请向经办机构核对。|保険料・納付状況は担当窓口で確認。|Confirm contributions with the provider.',
  taxcert:'按证明种类、份数和领取方式核对国税厅收费。|種類・枚数・受取方法別に手数料を確認。|Check national fees by type, number of copies and delivery method.',
  contract:'按合同和结算明细逐项核对。|契約と精算明細を照合。|Compare the contract with the itemized bill.'
};
function v26Aliases([key,[en]]){
  const city=key.split('|')[1],aliases=[city,city.slice(0,-1),en];
  if(en==='Yokohama')aliases.push('横滨','橫濱');
  if(en==='Kobe')aliases.push('神户','神戶');
  return aliases;
}
function v26SearchRows(){
  const rows=V26Index.rows.map(r=>({
    id:v26URL(r.id),key:'db:'+r.id,kind:'knowledge',direct:true,database:true,
    translatedTitles:r.title,z:v26L(r.title),j:r.title[1],jdesc:v26Title()+' · '+v26Group(r.group),
    hay:[...r.title,r.terms,...V26_GROUPS[r.group].split('|')].join(' ')
  }));
  for(const area of v26Regions){
    const [key,[en]]=area,city=key.split('|')[1];
    const topics=['住民票','課税証明書','国民健康保険'];
    const aliases=v26Aliases(area);
    rows.push({id:v26Regional(area),key:'db:area-'+en,kind:'knowledge',database:true,direct:true,
      area:aliases,z:city+' · '+v26L('自治体办事页|自治体窓口|Municipal services'),j:city,jdesc:topics.join(' · '),
      hay:[key,...aliases,...topics,'国保 课税证明 医保 tax insurance residence certificate'].join(' ')});
  }
  return rows;
}
function v26Region(pref,city){
  const key=v110AreaKey(pref,city);
  return v26Regions.find(([k])=>k===key||k.endsWith('市')&&key.startsWith(k)&&/^.+区$/.test(key.slice(k.length))&&Object.hasOwn(V17_CITY_HOME,key));
}
function v26SourcesDate(refs){
  const oldest=refs.map(r=>r.checked).sort()[0];
  const stale=(Date.parse(v15Today())-Date.parse(oldest))>180*86400000;
  return el('small','v26-date',v26L(stale?'建议复核 · |再確認推奨 · |Recheck · ':'资料核对 · |資料確認 · |Reviewed · ')+oldest);
}
function v26AreaLinks([key,[, ...ids]]){
  const wrap=el('div','v26-local'),refs=ids.map(id=>V26Index.links[id]);
  const heading=el('div','v26-line');
  heading.append(el('strong','',key.split('|')[1]),v26SourcesDate(refs));
  const nav=el('div','v26-links');
  for(const [i,ref] of refs.entries()){
    const text=[v26L('住民票|住民票|Residence record'),v26L('税务证明|税証明|Tax records'),v26L('国保加入|国保加入|Join NHI')][i];
    nav.append(v17External(ref.url,text+(ref.label.includes('郵送')?' ('+v26L('邮寄|郵送|Post')+')':'')));
  }
  wrap.append(heading,nav);
  return wrap;
}
function v26LocalPanel(pref,city){
  const area=v26Region(pref,city);
  const panel=el('div','v26 v26-region');
  if(area)panel.append(v26AreaLinks(area));
  panel.append(v26Link('',v26Title()+' →'));
  return panel;
}
function v26AreaPicker(row,area){
  const box=el('details','v26-box v26-picker'),select=el('select'),out=el('div','');
  box.open=!!(area||row)||matchMedia('(min-width:851px)').matches;
  const label=v26L('地区窗口|自治体の公式窓口|Municipal services|지자체 공식 창구|Trang địa phương|ဒေသဆိုင်ရာဌာန');
  select.setAttribute('aria-label',label);
  select.append(new Option(v26L('选择地区查看办事页|地域を選択|Select a municipality'), ''));
  for(const [key,[en]] of v26Regions)select.append(new Option(key.replace('|',' · ')+' / '+en,key));
  const {pref,city}=v15State.smart;
  const saved=v26Region(pref,city);
  const current=area||saved;
  if(current)select.value=current[0];
  function draw(){
    out.replaceChildren();
    const choice=v26Regions.find(([key])=>key===select.value);
    if(choice)out.append(v26AreaLinks(choice));
    else if(pref&&city&&!saved){
      const url=v110URL(pref,city);
      if(url&&v19RegionURL(url))out.append(v17External(url,city+' · '+v26L('自治体官网|自治体公式サイト|Official site')));
    }
    if(row&&['assessment','paid','resident'].includes(row.id))out.append(el('small','muted',v26L('先核对征税年度和当时住址。|年度・当時の住所を確認。|Check the fiscal year and address at that time.')));
  }
  select.onchange=draw;
  box.append(el('summary','',label),select,out,v15A('local-life',v26L('全国目录与地区设置 →|全国一覧・地域を保存 →|Other municipalities and saved area →')));
  draw();
  return box;
}

const v26Filters={group:'all',query:''};
function v26Coverage(){
  const section=el('details','v26-box v26-info');
  section.append(el('summary','',v26L('收录范围与核对方式|収録範囲と確認方法|Coverage and review')));
  const refs=Object.values(V26DB.sources);
  const data=[V26DB.records.length,v26Regions.length,refs.length];
  const cells=['事项|手続き|Guides','地区专题|地域別案内|Local profiles','官方资料|公式資料|Sources'];
  const metrics=el('div','v26-line');
  cells.forEach((k,i)=>metrics.append(el('strong','',v26L(k)+' '+data[i])));
  section.append(metrics,v26SourcesDate(refs),el('p','muted',v26L('日期表示资料核对日。超过 180 天会提示复核。地方示例仅供对照，办理前请确认当地要求和最新公告。|日付は資料の確認日。180日経過後に再確認を推奨します。地域例は参考です。最新の条件は窓口へ。|Dates show when sources were reviewed. A recheck is flagged after 180 days. Verify current rules with the responsible office.')));
  return section;
}
function v26Finder(){
  const box=el('details','v26-box v26-finder');
  box.open=matchMedia('(min-width:851px)').matches;
  box.append(el('summary','',v26L('按用途选证明|目的から証明書を選ぶ|Choose a certificate|용도별 증명서|Chọn giấy tờ|အထောက်အထားရွေးရန်')));
  for(const [id,label] of Object.entries({
    copy:'证明住址或家庭成员|住所・世帯の証明|Address or household',
    assessment:'证明所得或非课税|所得・非課税の証明|Income or non-taxation',
    paid:'证明住民税缴纳情况|住民税の納付状況|Resident tax paid',
    national:'税务署出具的国税证明|国税の納付等|National tax status',
    seal:'确认实印|登録印を証明|Registered seal',
    withholding:'确认单位扣缴的所得税|給与からの源泉徴収|Tax withheld by employer'
  })){
    const a=v26Link(id,v26L(label));
    a.append(el('small','',v26Name(id)+' →'));box.append(a);
  }
  return box;
}
function v26Directory(root,area){
  const form=el('div','v26-bar'),input=el('input'),reset=v15Btn(v26L('重置|リセット|Reset|초기화|Đặt lại|ပြန်စမည်'),()=>{
    v26Filters.group='all';v26Filters.query=input.value='';draw();input.focus();
  });
  input.type='search';input.id='v26-search';input.maxLength=100;
  input.placeholder=v26L('搜索手续、材料或日语名称|手続き・書類を検索|Search procedures or documents|절차·서류 검색|Tìm thủ tục hoặc giấy tờ|လုပ်ထုံးလုပ်နည်း ရှာရန်');
  input.setAttribute('aria-label',input.placeholder);input.value=v26Filters.query;form.append(input,reset);
  const filters=el('div','v26-tabs'),count=el('p','muted'),list=el('div','v26-results');
  count.setAttribute('role','status');
  const labels={all:v26L('全部|すべて|All|전체|Tất cả|အားလုံး')};
  for(const k of Object.keys(V26_GROUPS))labels[k]=v26Group(k);
  for(const [group,label] of Object.entries(labels)){
    const b=v15Btn(label,()=>{v26Filters.group=group;draw();});b.dataset.group=group;filters.append(b);
  }
  const body=el('div','v26-layout'),left=el('div',''),side=el('aside','');
  const local=v26AreaPicker(null,area),finder=v26Finder();
  if(area)root.append(local);else side.append(local,finder);
  if(area)side.append(finder);
  side.append(v26Coverage());
  body.classList.add('v26-directory');body.append(left,side);root.append(form,filters,body);left.append(count,list);
  const cities=v26Regions.flatMap(region=>v26Aliases(region).map(alias=>({region,alias:alias.toLowerCase()})))
    .sort((a,b)=>b.alias.length-a.alias.length);
  const hay=new Map(V26DB.records.map(r=>[r.id,v141Norm([...r.title,r.terms,...r.materials.flat(),...r.steps,...r.audience,...r.timing,r.phrase,v26Group(r.group)].join(' '))]));
  function draw(){
    for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.group===v26Filters.group));
    const raw=v26Filters.query.trim().toLowerCase();
    const match=cities.find(({alias})=>raw.includes(alias));
    const q=match?raw.replace(match.alias,' ').trim():raw;
    const terms=v141Terms(q).map(v141Options);
    const rows=V26DB.records.filter(r=>(v26Filters.group==='all'||v26Filters.group===r.group)&&terms.every(group=>group.some(t=>hay.get(r.id).includes(t))));
    if(q){
      const rank=r=>v141Norm(r.title.join(' ')).includes(v141Norm(q))?0:r.terms.includes(q)?1:2;
      rows.sort((a,b)=>rank(a)-rank(b));
    }
    count.textContent=labels[v26Filters.group]+' · '+rows.length+' / '+V26DB.records.length;
    list.replaceChildren();
    if(match)list.append(v26AreaLinks(match.region));
    if(!rows.length)list.append(el('p','',v26L('没有匹配的手续。试试更短的关键词或重置分类。|該当なし。短い語か別の分類をお試しください。|No matches. Try a shorter term or reset the category.')));
    for(const row of rows){
      const a=v26Link(row.id,''),copy=el('span',''),tag=el('small','',v26Group(row.group));
      const name=el('strong','',v26L(row.title));
      copy.append(name,el('span','muted',v26L(row.timing)));
      a.append(tag,copy,el('span','v26-arrow','→'));list.append(a);
    }
  }
  input.oninput=()=>{v26Filters.query=input.value;draw();};
  draw();
}

function v26Plan(row){
  const section=el('section','v26-box v26-plan'),header=el('div','v26-line'),progress=el('strong','');
  progress.setAttribute('role','status');
  header.append(el('h2','',v26L('准备清单|準備リスト|Preparation checklist|준비물|Cần chuẩn bị|ပြင်ဆင်ရန်')),progress);
  section.append(header);
  const checks=[];
  const update=()=>progress.textContent=checks.filter(c=>c.checked).length+' / '+checks.length;
  const i=['zh','zh-Hant'].includes(activeLocale())?0:activeLocale()==='ja'?1:2;
  for(const value of row.materials[i]){
    const label=el('label',''),check=el('input');
    check.type='checkbox';checks.push(check);check.onchange=update;
    label.append(check,el('span','',activeLocale()==='zh-Hant'?traditional(value):value));section.append(label);
  }
  update();
  section.append(el('small','muted',v26L('勾选仅本页有效。完整要求以官方清单为准。|チェックはこの画面のみ。全要件は公式情報で確認。|Checks are temporary. Consult the full official list.')));
  const form=el('form',''),date=el('input'),submit=el('button','primary',v26L('加入日程|予定に追加|Add to calendar|일정 추가|Thêm lịch|ပြက္ခဒိန်ထည့်မည်'));
  date.type='date';date.required=true;date.id='v26-reminder';date.min=v15Today();date.max='9998-12-31';
  const label=el('label','',v26L('准备提醒日（自行选择）|準備のリマインダー（日付を選択）|Preparation reminder date|준비 알림 날짜|Ngày nhắc chuẩn bị|သတိပေးရက်'));
  label.htmlFor=date.id;submit.type='submit';
  const feedback=el('p','v26-feedback');feedback.setAttribute('role','status');
  form.append(label,date,submit,feedback);
  form.onsubmit=e=>{
    e.preventDefault();
    const day=date.value,tasks=v15State.tasks,id='db-'+row.id+'-'+day;
    if(!LifeData.validDate(day)||day<v15Today())return date.reportValidity();
    if(tasks.some(t=>t.id.startsWith('db-'+row.id+'-')&&t.date===day&&!t.done)){
      feedback.textContent=v26L('该日已有此提醒。|登録済みです。|Already scheduled.');return;
    }
    if(tasks.length>=300){feedback.textContent=v26L('待办已满，请先整理。|予定が上限です。|Task limit reached.');return;}
    const task={id:tasks.some(t=>t.id===id)?id+'-'+Date.now():id,title:v26L('准备|準備|Prepare|준비|Chuẩn bị|ပြင်ဆင်ရန်')+' · '+v26L(row.title),date:day,done:false};
    tasks.push(task);
    if(!v15Save()){
      tasks.pop();feedback.textContent=v26L('保存失败，请检查浏览器存储设置。|保存できません。|Could not save. Check browser storage.');return;
    }
    feedback.textContent=v26L('已保存到本机日程|端末の予定に保存済み|Saved on this device')+' · '+day;
  };
  section.append(form,v15A('my-life-tasks',v26L('查看我的待办 →|予定一覧 →|My tasks →')));
  return section;
}
function v26Detail(root,row){
  const body=el('div','v26-layout'),left=el('div',''),side=el('aside',''),facts=el('dl','v26-facts');
  const pairs=[
    ['适用对象|対象者|Who',row.audience],['办理时间|時期|When',row.timing],
    ['办理窗口|窓口|Where',v26Office[row.office]],['费用与缴费|費用|Costs',v26Fees[row.fee]]
  ];
  for(const [label,value] of pairs)facts.append(el('dt','',v26L(label)),el('dd','',v26L(value)));
  const guide=el('section','v26-box');
  guide.append(facts,el('h2','',v26L('办理要点|手続きのポイント|How to proceed')),el('p','',v26L(row.steps)));
  const phrase=el('blockquote','',row.phrase);phrase.lang='ja';
  guide.append(el('h2','',v26L('窗口日语|窓口での一言|At the counter')),phrase);
  const sources=el('section','v26-box'),refs=row.refs.map(k=>V26DB.sources[k]);
  sources.append(el('h2','',v26L('官方依据|公式情報|Official references|공식 자료|Nguồn chính thức|တရားဝင်အချက်အလက်')));
  for(const ref of refs){
    const line=el('div','v26-source'),a=v17External(ref.url,ref.agency+' · '+ref.label);a.lang='ja';
    line.append(a,v26SourcesDate([ref]));sources.append(line);
  }
  if(refs.some(r=>r.agency==='新宿区')){
    sources.append(el('small','muted',v26L('新宿区资料为地方示例。请核对实际办理地的规定。|新宿区は地域例です。手続き先の案内を確認。|Shinjuku is a local example. Verify rules at your own office.')));
  }
  const related=el('section','v26-box');
  related.append(el('h2','',v26L('相关事项|関連手続き|Related procedures')));
  for(const k of row.related)related.append(v26Link(k,v26Name(k)+' →'));
  const route=row.route;
  const dest=route==='family-school'?v26L('家庭与学校|家庭と学校|Family and school'):route==='tools-work'?v15ItemLabel('tool:work'):route==='my-life-expiry'?v26L('在留期限|在留期限|Residence expiry'):v15ItemLabel(route);
  related.append(v15A(route,dest+' →'));
  left.append(guide,sources);
  side.append(v26Plan(row),related);
  if(['city','education','pension'].includes(row.office))side.append(v26AreaPicker(row));
  body.append(left,side);root.append(body);
}
function v26Render(root){
  const id=location.hash.slice('#life-db-'.length),row=V26DB.records.find(r=>r.id===id);
  const area=v26Regions.find(a=>location.hash==='#'+v26Regional(a));
  const view=el('div','v26'),head=el('div','v26-head');
  const back=row||area?v26Link('','← '+v26Title()):v15A('life-journey','← '+v1700L('journey'));
  const title=row?v26L(row.title):area?area[0].split('|')[1]+' · '+v26Title():v26Title();
  head.append(back,el('h1','',title));
  if(row){
    const line=el('div','v26-line');
    line.append(el('strong','',v26Group(row.group)),v26SourcesDate(row.refs.map(k=>V26DB.sources[k])));
    head.append(line);
    if(activeLocale()!=='ja'){const jp=el('p','muted',row.title[1]);jp.lang='ja';head.append(jp);}
  }else{
    head.append(el('p','muted',v26L('查办理时间、准备材料和受理窗口。地方示例请与当地官网核对。|時期・持ち物・窓口を確認。地域例はお住まいの自治体でご確認ください。|Check timing, documents and offices. Verify local examples with your municipality.')));
  }
  if(['ko','vi','my'].includes(activeLocale()))head.append(el('small','muted',v26L('|||상세 안내는 영어로 제공됩니다.|Nội dung chi tiết bằng tiếng Anh.|အသေးစိတ်အချက်အလက်များကို အင်္ဂလိပ်လို ဖော်ပြထားသည်။')));
  const art=el('img','v26-art');art.src='assets/scene-town.svg';art.alt='';head.append(art);
  view.append(head);
  if(row)v26Detail(view,row);else v26Directory(view,area);
  root.append(view);
}
function v26Gateway(root){
  const related=v26ContextLinks(location.hash.slice(1));
  const nav=el('nav','v26 v26-gateway');
  nav.setAttribute('aria-label',v26Title());
  const a=v26Link('',v26Title()+' →');
  a.prepend(d2Icon('guide'));nav.append(a);
  if(related.length)for(const id of related.slice(0,3))nav.append(v26Link(id,v26Name(id)));
  else nav.append(el('span','muted',v26L('查材料与办理时间|必要書類・手続き時期|Documents and deadlines')));
  const anchor=root.querySelector(':scope > .v1700-head,:scope > h1,:scope > .v15-hero,:scope > .v1700-subnav:last-child');
  if(anchor)anchor.after(nav);else root.append(nav);
}
function v26ContextLinks(route){
  return ({
    'knowledge-arrival':['arrival','copy','nhi'],'knowledge-renew':['renew','paid','assessment'],
    'knowledge-change':['change','schoolchange'],'knowledge-parttime':['permission','contract'],
    'knowledge-pension':['pension','student','relief'],'knowledge-medical':['medical','nhi','deduction'],
    'knowledge-tax':['resident','filing','yearend'],'knowledge-rent':['copy','seal','deposit'],
    'knowledge-moveout':['moveout','movein','deposit'],'knowledge-career':['employee','contract','change'],
    'life-rights':['nhi','pension','resident']
  })[route]||[];
}
const v26BaseRender=v15Render;
v15Render=function(){
  v26BaseRender();
  const root=$('v15-page');
  if(root&&['knowledge','life-journey','life-rights'].includes(page)&&!root.querySelector('.v26-gateway'))v26Gateway(root);
};
