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
  city:'市区町村窗口|市区町村窓口|Municipal office|시구정촌 창구|Quầy hành chính địa phương|ဒေသရုံး',isa:'地方出入国在留管理官署|地方出入国在留管理官署|Regional immigration office|지방 출입국재류관리관서|Cơ quan quản lý xuất nhập cảnh khu vực|ဒေသလူဝင်မှုရုံး',
  employer:'单位人事或工资部门|勤務先の人事・給与担当|Employer or payroll|인사·급여 담당|Nhân sự hoặc kế toán lương|ဝန်ထမ်းရေးရာ သို့မဟုတ် လစာဌာန',
  insurer:'对应的医保机构|加入先の保険者|Your health insurer|가입한 건강보험 기관|Đơn vị bảo hiểm y tế|ကျန်းမာရေးအာမခံအဖွဲ့',pension:'当地年金窗口或年金事务所|市区町村の年金窓口・年金事務所|Local pension desk or pension office|지역 연금 창구 또는 연금사무소|Quầy hoặc văn phòng hưu trí địa phương|ဒေသပင်စင်ဌာန သို့မဟုတ် ပင်စင်ရုံး',
  net:'ねんきんネット|ねんきんネット|Nenkin Net|넨킨넷|Nenkin Net|Nenkin Net',tax:'税务署或 e-Tax|税務署・e-Tax|Tax office or e-Tax|세무서 또는 e-Tax|Cơ quan thuế hoặc e-Tax|အခွန်ရုံး သို့မဟုတ် e-Tax',
  hello:'住所地管辖的 Hello Work|住所地管轄のハローワーク|Local Hello Work|관할 헬로워크|Hello Work nơi cư trú|ဒေသ Hello Work',landlord:'管理公司或房东|管理会社・貸主|Agent or landlord|관리 회사 또는 임대인|Công ty quản lý hoặc chủ nhà|စီမံခန့်ခွဲရေး သို့မဟုတ် အိမ်ရှင်',
  education:'当地教育委员会|市区町村の教育委員会|Local board of education|지역 교육위원회|Hội đồng giáo dục địa phương|ဒေသပညာရေးအဖွဲ့'
};
const v26Fees={
  check:'请核对官方页面的费用及办理方式。|費用と申請方法は窓口の案内を確認。|Check fees and channels with the office.|공식 사이트에서 비용과 방법을 확인하세요.|Xem phí và cách làm trên trang chính thức.|တရားဝင်စာမျက်နှာတွင် ကြေးနှင့်နည်းလမ်းစစ်ပါ။',
  example:'新宿区窗口示例，每份 300 日元。其他地区或渠道请另查。|新宿区の窓口例は1通300円。他地域・方法は要確認。|Shinjuku counter example, ¥300 per copy. Other places or channels vary.|신주쿠구 창구는 1통 300엔입니다. 지역·방식별로 확인하세요.|Ví dụ tại quầy Shinjuku là 300 yên mỗi bản. Nơi và cách khác có thể khác.|ဥပမာ Shinjuku ရုံးတွင် တစ်စောင် ယန်း ၃၀၀။ နေရာနှင့် နည်းလမ်းအလိုက် စစ်ပါ။',
  permit:'按申请受理日、许可期间和渠道查入管费表，线上另查支付手续费。|受付日・許可期間・申請方法で手数料を確認。オンラインは決済手数料も確認。|Check the filing date, period granted, channel and online processing charges.|접수일·허가 기간·방식별 입관 수수료와 온라인 결제 비용을 확인하세요.|Tra phí theo ngày nhận, thời hạn, cách nộp và phí thanh toán trực tuyến.|တင်ရက်၊ ကာလ၊ နည်းလမ်းအလိုက် လူဝင်မှုကြေးနှင့် အွန်လိုင်းပေးချေခ စစ်ပါ။',
  free:'申请手续费免费。|申請手数料なし。|No application fee.|신청 수수료 무료|Miễn phí nộp đơn|လျှောက်ခ အခမဲ့',
  premium:'保费和缴费情况请向经办机构核对。|保険料・納付状況は担当窓口で確認。|Confirm contributions with the provider.|보험료와 납부 내역은 담당 기관에 문의하세요.|Hỏi nơi phụ trách về phí và tình trạng đóng.|ကြေးနှင့် ပေးပြီးမှုကို သက်ဆိုင်ရာဌာနတွင် စစ်ပါ။',
  taxcert:'按证明种类、份数和领取方式核对国税厅收费。|種類・枚数・受取方法別に手数料を確認。|Check national fees by type, number of copies and delivery method.|증명 종류, 부수와 수령 방법별 국세청 수수료를 확인하세요.|Tra phí theo loại giấy, số bản và cách nhận.|အမျိုးအစား၊ အရေအတွက်၊ လက်ခံနည်းအလိုက် အခွန်ရုံးကြေးစစ်ပါ။',
  contract:'按合同和结算明细逐项核对。|契約と精算明細を照合。|Compare the contract with the itemized bill.|계약서와 정산 명세를 항목별로 비교하세요.|Đối chiếu từng khoản với hợp đồng và bảng quyết toán.|စာချုပ်နှင့် ငွေရှင်းစာရင်း တစ်ခုချင်းစစ်ပါ။'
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
      area:aliases,z:city+' · '+v26L('自治体办事页|自治体窓口|Municipal services|지역 행정 서비스|Thủ tục địa phương|ဒေသဝန်ဆောင်မှု'),j:city,jdesc:topics.join(' · '),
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
  return el('small','v26-date',v26L(stale?'建议复核 · |再確認推奨 · |Recheck · |재확인 권장 · |Nên kiểm tra lại · |ပြန်စစ်ရန် · ':'资料核对 · |資料確認 · |Reviewed · |자료 확인 · |Đã kiểm tra · |စစ်ဆေးရက် · ')+oldest);
}
function v26AreaLinks([key,[, ...ids]]){
  const wrap=el('div','v26-local'),refs=ids.map(id=>V26Index.links[id]);
  const heading=el('div','v26-line');
  heading.append(el('strong','',key.split('|')[1]),v26SourcesDate(refs));
  const nav=el('div','v26-links');
  for(const [i,ref] of refs.entries()){
    const text=[v26L('住民票|住民票|Residence record|주민표|Phiếu cư trú|နေထိုင်သူစာရင်း'),v26L('税务证明|税証明|Tax records|세금 증명|Giấy thuế|အခွန်စာ'),v26L('国保加入|国保加入|Join NHI|국보 가입|Tham gia bảo hiểm quốc dân|အမျိုးသားအာမခံဝင်ရန်')][i];
    nav.append(v17External(ref.url,text+(ref.label.includes('郵送')?' ('+v26L('邮寄|郵送|Post|우편|Bưu điện|စာတိုက်')+')':'')));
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
  select.append(new Option(v26L('选择地区查看办事页|地域を選択|Select a municipality|지역 선택|Chọn địa phương|ဒေသရွေးပါ'), ''));
  const groups=new Map();
  for(const r of V27Index.rows){
    if(!groups.has(r.pref)){
      const group=el('optgroup');group.label=r.pref;groups.set(r.pref,group);select.append(group);
    }
    groups.get(r.pref).append(new Option(r.city+' / '+r.en,r.pref+'|'+r.city));
  }
  const {pref,city}=v15State.smart;
  const saved=v26Region(pref,city);
  const current=area||saved;
  if(current)select.value=current[0];
  else if(V27Plan.area(pref,city))select.value=pref+'|'+V27Plan.area(pref,city).city;
  function draw(){
    out.replaceChildren();
    const choice=v26Regions.find(([key])=>key===select.value);
    if(choice)out.append(v26AreaLinks(choice));
    else if(select.value){
      const r=V27Plan.area(...select.value.split('|'));
      const key=V27Plan.topic(row?.id);
      const button=v15Btn(r.city+' · '+V27.title()+' →',()=>V27.openCity(r));
      out.append(button);
      if(key)V25Data.load('city').then(()=>{
        if(button.isConnected&&V27Data.details[r.code].links[key])out.prepend(V27.service(r,V27Data.details[r.code],key));
      },()=>{});
    }
    else if(pref&&city&&!saved&&!V27Plan.area(pref,city)){
      const url=v110URL(pref,city);
      if(url&&v19RegionURL(url))out.append(v17External(url,city+' · '+v26L('自治体官网|自治体公式サイト|Official site|지자체 공식 사이트|Trang chính quyền địa phương|ဒေသရုံးဆိုက်')));
    }
    if(row&&['assessment','paid','resident'].includes(row.id))out.append(el('small','muted',v26L('先核对征税年度和当时住址。|年度・当時の住所を確認。|Check the fiscal year and address at that time.|과세 연도와 당시 주소를 먼저 확인하세요.|Xem năm thuế và địa chỉ lúc đó trước.|အခွန်နှစ်နှင့် ထိုစဉ်လိပ်စာ အရင်စစ်ပါ။')));
  }
  select.onchange=draw;
  const header=el('summary','');
  header.append(V27.icon('city'),el('span','',label));
  out.className='v27-picker-results';
  box.append(header,select,out,v15A('local-life',v26L('全国目录与地区设置 →|全国一覧・地域を保存 →|Other municipalities and saved area →|전국 목록과 지역 설정 →|Danh mục toàn quốc và cài đặt →|တစ်နိုင်ငံလုံးစာရင်းနှင့် ဒေသရွေးရန် →')));
  draw();
  return box;
}

const v26Filters={group:'all',query:''};
function v26Coverage(){
  const section=el('details','v26-box v26-info');
  section.append(el('summary','',v26L('收录范围与核对方式|収録範囲と確認方法|Coverage and review|수록 범위와 확인 방법|Phạm vi và cách kiểm tra|ပါဝင်မှုနှင့် စစ်နည်း')));
  const refs=Object.values(V26DB.sources);
  const data=[V26DB.records.length,v26Regions.length,refs.length];
  const cells=['事项|手続き|Guides|절차|Thủ tục|လုပ်ငန်းစဉ်','地区专题|地域別案内|Local profiles|지역 안내|Địa phương|ဒေသ','官方资料|公式資料|Sources|공식 자료|Nguồn chính thức|တရားဝင်ရင်းမြစ်'];
  const metrics=el('div','v26-line');
  cells.forEach((k,i)=>metrics.append(el('strong','',v26L(k)+' '+data[i])));
  section.append(metrics,v26SourcesDate(refs),el('p','muted',v26L('日期表示资料核对日。超过 180 天会提示复核。地方示例仅供对照，办理前请确认当地要求和最新公告。|日付は資料の確認日。180日経過後に再確認を推奨します。地域例は参考です。最新の条件は窓口へ。|Dates show when sources were reviewed. A recheck is flagged after 180 days. Verify current rules with the responsible office.|자료 확인일로부터 180일이 지나면 재확인을 권합니다. 지역 예시는 참고용입니다. 최신 공지를 확인하세요.|Ngày ghi là ngày kiểm tra. Sau 180 ngày sẽ có nhắc kiểm tra lại. Ví dụ địa phương chỉ để tham khảo. Xem thông báo mới nhất.|ဖော်ပြရက်သည် စစ်ဆေးရက်ဖြစ်သည်။ ရက် ၁၈၀ ကျော်လျှင် ထပ်စစ်ရန် သတိပေးမည်။ ဒေသနမူနာသာဖြစ်၍ နောက်ဆုံးကြေညာချက် စစ်ပါ။')));
  return section;
}
function v26Finder(){
  const box=el('details','v26-box v26-finder');
  box.open=matchMedia('(min-width:851px)').matches;
  box.append(el('summary','',v26L('按用途选证明|目的から証明書を選ぶ|Choose a certificate|용도별 증명서|Chọn giấy tờ|အထောက်အထားရွေးရန်')));
  for(const [id,label] of Object.entries({
    copy:'证明住址或家庭成员|住所・世帯の証明|Address or household|주소·세대원 증명|Chứng minh địa chỉ hoặc thành viên hộ|လိပ်စာ သို့မဟုတ် အိမ်ထောင်စု',
    assessment:'证明所得或非课税|所得・非課税の証明|Income or non-taxation|소득·비과세 증명|Chứng minh thu nhập hoặc miễn thuế|ဝင်ငွေ သို့မဟုတ် ကင်းလွတ်စာ',
    paid:'证明住民税缴纳情况|住民税の納付状況|Resident tax paid|주민세 납부 증명|Xác nhận nộp thuế cư trú|နေထိုင်သူခွန် ပေးပြီးစာ',
    national:'税务署出具的国税证明|国税の納付等|National tax status|세무서 국세 증명|Giấy thuế quốc gia|နိုင်ငံတော်အခွန်စာ',
    seal:'确认实印|登録印を証明|Registered seal|실인 확인|Xác nhận con dấu|တံဆိပ်အတည်ပြု',
    withholding:'确认单位扣缴的所得税|給与からの源泉徴収|Tax withheld by employer|급여 원천징수 확인|Xác nhận thuế lương đã khấu trừ|လစာဖြတ်ခွန်စစ်ရန်'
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
  const category=el('select','v26-category'),counter=el('div','v26-counter');
  category.setAttribute('aria-label',v26L('手续分类|手続きの分類|Procedure category|절차 분류|Nhóm thủ tục|လုပ်ငန်းစဉ် အမျိုးအစား'));
  category.onchange=()=>{v26Filters.group=category.value;draw();};
  for(const [group,label] of Object.entries(labels)){
    category.append(new Option(group==='all'?v26L('全部分类|すべての分類|All categories|모든 분류|Tất cả danh mục|အမျိုးအစားအားလုံး'):label,group));
    const b=v15Btn(label,()=>{v26Filters.group=group;draw();});b.dataset.group=group;filters.append(b);
  }
  const body=el('div','v26-layout'),left=el('div',''),side=el('aside','');
  const local=v26AreaPicker(null,area),finder=v26Finder();
  if(area)root.append(local);else side.append(local,finder);
  if(area)side.append(finder);
  // Respond to rotation without overriding panels opened or closed by the reader.
  if(typeof ResizeObserver==='function'){
    const wide=matchMedia('(min-width:851px)');
    let wasWide=wide.matches;
    const panels=new Set(side.children);
    for(const panel of panels){
      panel.querySelector('summary').addEventListener('click',()=>panels.delete(panel),{once:true});
    }
    const observer=new ResizeObserver(()=>{
      if(!body.isConnected){observer.disconnect();return;}
      if(wasWide===wide.matches)return;
      wasWide=wide.matches;
      for(const panel of panels){
        if(panel.contains(document.activeElement))panels.delete(panel);
        else panel.open=wasWide;
      }
    });
    observer.observe(body);
  }
  body.classList.add('v26-directory');body.append(left,side);root.append(form,filters,body,v26Coverage());counter.append(category,count);left.append(counter,list);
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
    // Keep search relevance intact. Only browse mode groups adjacent procedures.
    const grouped=!q && v26Filters.group==='all';
    if(grouped){
      const order=Object.keys(V26_GROUPS);
      rows.sort((a,b)=>order.indexOf(a.group)-order.indexOf(b.group));
    }
    category.value=v26Filters.group;
    const total=rows.length===V26DB.records.length?String(rows.length):rows.length+' / '+V26DB.records.length;
    count.replaceChildren(el('span','',labels[v26Filters.group]+' · '),v26L('{n} 项|{n} 件|{n}|{n}건|{n} mục|{n} ခု').replace('{n}',total));
    list.classList.toggle('by-topic',grouped || v26Filters.group!=='all');
    list.replaceChildren();
    if(match)list.append(v26AreaLinks(match.region));
    if(!rows.length){
      const empty=el('div','directory-empty');
      empty.append(el('p','muted',v26L('没有匹配的手续|該当する手続きはありません|No matching procedures|일치하는 절차가 없습니다|Không có thủ tục phù hợp|ကိုက်ညီသည့် လုပ်ငန်းစဉ် မရှိပါ')),
        v15Btn(reset.textContent,()=>reset.click()));
      list.append(empty);
    }
    let lastGroup;
    for(const row of rows){
      if(grouped && lastGroup!==row.group){
        const heading=el('h2','v26-group-title',v26Group(row.group));
        heading.prepend(Folio.mark({address:'house',status:'expiry',health:'safety',pension:'living',tax:'pay',proof:'todo',work:'hours',family:'book'}[row.group]));
        list.append(heading);
        lastGroup=row.group;
      }
      const a=v26Link(row.id,''),copy=el('span','');
      if(!grouped && v26Filters.group==='all')a.append(el('small','',v26Group(row.group)));
      const name=el('strong','',v26L(row.title));
      copy.append(name,el('span','muted',v26L(row.timing)));
      const arrow=Folio.mark('arrow');arrow.classList.add('v26-arrow');
      a.append(copy,arrow);list.append(a);
    }
  }
  input.oninput=()=>{v26Filters.query=input.value;draw();};
  draw();
}

function v26Plan(row){
  const section=el('section','v26-box v26-plan'),header=el('div','v26-line'),progress=el('strong','');
  progress.setAttribute('role','status');
  header.append(el('h2','',v26L('准备清单|準備リスト|Preparation checklist|준비물|Cần chuẩn bị|ပြင်ဆင်ရန်')),progress);
  const meter=el('progress','v26-meter');
  meter.setAttribute('aria-hidden','true');
  section.append(header,meter);
  const checks=[];
  const update=()=>{
    meter.max=checks.length;
    meter.value=checks.filter(c=>c.checked).length;
    section.classList.toggle('prepared',checks.length>0&&meter.value===checks.length);
    progress.textContent=meter.value+' / '+checks.length;
  };
  const i=({zh:0,'zh-Hant':0,ja:1,en:2,ko:3,vi:4,my:5})[activeLocale()]??2;
  for(const value of row.materials[i]){
    const label=el('label',''),check=el('input');
    check.type='checkbox';checks.push(check);check.onchange=update;
    label.append(check,el('span','',activeLocale()==='zh-Hant'?traditional(value):value));section.append(label);
  }
  update();
  section.append(el('small','muted',v26L('勾选仅本页有效。完整要求以官方清单为准。|チェックはこの画面のみ。全要件は公式情報で確認。|Checks are temporary. Consult the full official list.|체크는 이 화면에서만 유지됩니다. 전체 요건은 공식 목록을 보세요.|Dấu chọn chỉ giữ ở trang này. Xem đầy đủ yêu cầu trong danh sách chính thức.|ဤစာမျက်နှာတွင်သာ မှတ်ထားသည်။ လိုအပ်ချက်အပြည့်ကို ရုံးစာရင်းတွင်ကြည့်ပါ။')));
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
      feedback.textContent=v26L('该日已有此提醒。|登録済みです。|Already scheduled.|이 날짜에 이미 등록되어 있습니다.|Đã có lời nhắc cho ngày này.|ဤရက်တွင် ထည့်ပြီးပါပြီ။');return;
    }
    if(tasks.length>=300){feedback.textContent=v26L('待办已满，请先整理。|予定が上限です。|Task limit reached.|할 일이 가득 찼습니다. 먼저 정리하세요.|Danh sách việc đã đầy. Hãy dọn bớt.|လုပ်စရာပြည့်နေသည်။ အရင်ရှင်းပါ။');return;}
    const task={id:tasks.some(t=>t.id===id)?id+'-'+Date.now():id,title:v26L('准备|準備|Prepare|준비|Chuẩn bị|ပြင်ဆင်ရန်')+' · '+v26L(row.title),date:day,done:false};
    tasks.push(task);
    if(!v15Save()){
      tasks.pop();feedback.textContent=v26L('保存失败，请检查浏览器存储设置。|保存できません。|Could not save. Check browser storage.|저장하지 못했습니다. 브라우저 저장 설정을 확인하세요.|Không lưu được. Kiểm tra cài đặt lưu trữ của trình duyệt.|မသိမ်းနိုင်ပါ။ ဘရောက်ဇာသိမ်းဆည်းမှု စစ်ပါ။');return;
    }
    feedback.textContent=v26L('已保存到本机日程|端末の予定に保存済み|Saved on this device|이 기기에 저장됨|Đã lưu trên thiết bị này|စက်တွင်သိမ်းပြီး')+' · '+day;
  };
  section.append(form,v15A('my-life-tasks',v26L('查看我的待办 →|予定一覧 →|My tasks →|내 할 일 →|Việc của tôi →|လုပ်စရာများ →')));
  return section;
}
function v26ShowPhrase(row,host){
  const dialog=el('dialog','counter-card'),title=el('h2','',row.title[1]),phrase=el('p','',row.phrase);
  title.id='counter-title';title.lang=phrase.lang='ja';
  dialog.setAttribute('aria-labelledby',title.id);
  const close=v15Btn(v26L('关闭|閉じる|Close|닫기|Đóng|ပိတ်ရန်'),()=>dialog.close());
  const step=el('div','counter-size');
  const adjust=(sign,label,delta)=>{
    const b=v15Btn(sign,()=>{
      size+=delta;phrase.style.setProperty('--size',size+'rem');
      smaller.disabled=size<=1.5;larger.disabled=size>=3.5;
    });
    b.setAttribute('aria-label',v26L(label));return b;
  };
  let size=2;
  const smaller=adjust('A−','缩小|縮小|Smaller|축소|Thu nhỏ|သေးရန်',-.25);
  const larger=adjust('A+','放大|拡大|Larger|확대|Phóng to|ကြီးရန်',.25);
  step.append(smaller,larger,close);
  dialog.append(step,title,phrase);
  host.append(dialog);
  dialog.onclose=()=>dialog.remove();
  dialog.showModal();close.focus({preventScroll:true});
}
function v26Detail(root,row){
  const body=el('div','v26-layout'),left=el('div',''),side=el('aside',''),facts=el('dl','v26-facts');
  const pairs=[
    ['适用对象|対象者|Who|대상|Đối tượng|သက်ဆိုင်သူ',row.audience],['办理时间|時期|When|신청 시기|Thời điểm|အချိန်',row.timing],
    ['办理窗口|窓口|Where|접수처|Nơi làm|နေရာ',v26Office[row.office]],['费用与缴费|費用|Costs|비용·납부|Chi phí|ကုန်ကျစရိတ်',v26Fees[row.fee]]
  ];
  pairs.forEach(([label,value],i)=>{
    const term=el('dt','',v26L(label));
    term.prepend(Folio.mark(['person','dates','place','living'][i]));
    facts.append(term,el('dd','',v26L(value)));
  });
  const guide=el('section','v26-box');
  guide.append(facts,el('h2','',v26L('办理要点|手続きのポイント|How to proceed|절차 안내|Cách thực hiện|လုပ်နည်း')),el('p','',v26L(row.steps)));
  const phrase=el('blockquote','',row.phrase);phrase.lang='ja';
  guide.append(el('h2','',v26L('窗口日语|窓口での一言|At the counter|창구 일본어|Tiếng Nhật tại quầy|ရုံးသုံးဂျပန်စကား')),phrase);
  const sources=el('section','v26-box'),refs=row.refs.map(k=>V26DB.sources[k]);
  sources.append(el('h2','',v26L('官方依据|公式情報|Official references|공식 자료|Nguồn chính thức|တရားဝင်အချက်အလက်')));
  for(const ref of refs){
    const line=el('div','v26-source'),a=v17External(ref.url,ref.agency+' · '+ref.label);a.lang='ja';
    line.append(a,v26SourcesDate([ref]));sources.append(line);
  }
  if(refs.some(r=>r.agency==='新宿区')){
    sources.append(el('small','muted',v26L('新宿区资料为地方示例。请核对实际办理地的规定。|新宿区は地域例です。手続き先の案内を確認。|Shinjuku is a local example. Verify rules at your own office.|신주쿠구는 지역 예시입니다. 신청할 곳의 규정을 확인하세요.|Shinjuku là ví dụ. Hãy xem quy định nơi nộp.|Shinjuku သည် ဥပမာဖြစ်သည်။ သက်ဆိုင်ရာရုံး စည်းကမ်းစစ်ပါ။')));
  }
  const related=el('section','v26-box');
  related.append(el('h2','',v26L('相关事项|関連手続き|Related procedures|관련 절차|Thủ tục liên quan|ဆက်စပ်လုပ်ငန်း')));
  for(const k of row.related)related.append(v26Link(k,v26Name(k)+' →'));
  const route=row.route;
  const dest=route==='family-school'?v26L('家庭与学校|家庭と学校|Family and school|가족과 학교|Gia đình và trường học|မိသားစုနှင့် ကျောင်း'):route==='tools-work'?v15ItemLabel('tool:work'):route==='my-life-expiry'?v26L('在留期限|在留期限|Residence expiry|체류 기한|Hạn cư trú|နေထိုင်ခွင့်သက်တမ်း'):v15ItemLabel(route);
  related.append(v15A(route,dest+' →'));
  guide.append(v15A('procedure-planner',V28.t('procedure-planner')+' →'));
  left.append(guide,sources);
  const plan=v26Plan(row),planHeading=plan.querySelector('h2');
  const actions=el('div','counter-actions');
  const show=()=>v26ShowPhrase(row,root);
  const label=v26L('出示日语|日本語を見せる|Show in Japanese|일본어 보여주기|Hiện tiếng Nhật|ဂျပန်လို ပြရန်');
  const showButton=()=>{
    const b=v15Btn(label,show,'show-phrase');b.setAttribute('aria-haspopup','dialog');
    b.prepend(Folio.mark('show'));return b;
  };
  const inline=showButton();phrase.previousElementSibling.append(inline);
  const jump=v15Btn(planHeading.textContent,()=>{
    planHeading.focus({preventScroll:true});
    plan.scrollIntoView({block:'start'});
  });
  planHeading.tabIndex=-1;
  jump.classList.add('v26-jump');
  jump.prepend(Folio.mark('todo'));
  actions.append(jump,showButton());
  root.querySelector('.v26-head').append(actions);
  side.append(plan,related);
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
    head.append(el('p','muted',v26L('各地要求可能不同，请核对当地官网。|手続きの詳細は自治体の公式サイトでご確認ください。|Check local requirements on your municipality’s website.|지역별 요건은 지자체 공식 사이트에서 확인하세요.|Kiểm tra yêu cầu trên trang chính thức của địa phương.|ဒေသအလိုက် စည်းကမ်းများကို ဒေသဆိုင်ရာ တရားဝင်ဝက်ဘ်ဆိုက်တွင် စစ်ဆေးပါ။')));
  }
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
  if(page==='life-journey'){
    const search=el('form','folio-procedures'),input=el('input');
    search.setAttribute('role','search');
    input.type='search';input.maxLength=100;
    input.placeholder=v26L('搜索手续、材料或日语名称|手続き・書類を検索|Search procedures or documents|절차·서류 검색|Tìm thủ tục hoặc giấy tờ|လုပ်ထုံးလုပ်နည်း ရှာရန်');
    input.setAttribute('aria-label',input.placeholder);
    const button=el('button','primary',v26L('查询|検索|Search|검색|Tìm|ရှာရန်'));
    button.type='submit';
    search.append(input,button);
    search.onsubmit=e=>{
      e.preventDefault();
      v26Filters.group='all';v26Filters.query=input.value.trim();
      location.hash=v26URL('');
    };
    nav.append(search);
    const links=el('div','folio-topics');
    for(const id of ['copy','renew','nhi','permission'])links.append(v26Link(id,v26Name(id)));
    nav.append(links);
  }else if(related.length)for(const id of related.slice(0,3))nav.append(v26Link(id,v26Name(id)));
  else nav.append(el('span','muted',v26L('查材料与办理时间|必要書類・手続き時期|Documents and deadlines|준비물과 신청 시기|Hồ sơ và thời điểm|စာရွက်နှင့်အချိန်')));
  if(page==='life-journey')nav.append(v15A('procedure-planner',V28.t('procedure-planner')+' →'));
  if(page==='life-rights'){
    const related=root.querySelector(':scope > .v1900-related');
    if(related){nav.append(...related.children);related.remove();}
  }
  const anchor=root.querySelector(':scope > .v1700-head,:scope > h1,:scope > .v15-hero,:scope > .v1700-subnav:last-child');
  if(anchor)anchor.after(nav);else root.append(nav);
  if(page==='life-journey'){
    const desk=el('div','route-desk');
    nav.before(desk);
    if(anchor?.matches('.v1700-head')){
      const [search,topics]=nav.querySelectorAll('.folio-procedures,.folio-topics');
      const prep=anchor.querySelector('a');
      if(prep)nav.append(prep);
      anchor.append(search,topics,nav);
    }else desk.append(nav);
    desk.append(Folio.routes());
  }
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
