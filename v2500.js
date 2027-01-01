'use strict';
// Keep identifiers available without opening a reader. No private records are indexed.
let v25Metadata;
function v25Books(){
 if(typeof V2300_TEXTBOOKS!=='undefined')return V2300_TEXTBOOKS;
 return v25Metadata??={
  subjects:V25_CATALOG.subjects,publishers:V25_CATALOG.publishers,
  rows:V25_CATALOG.books.map(([id,title,scheme,stage,grade,term,subject,publisher,year,extra])=>
   ({id,title,scheme,stage,grade,term,subject,publisher,year,extra})),
  communityCatalog:{records:V25_CATALOG.editions.map(([editionKey,subject,grade,volume,edition,status])=>
   ({editionKey,subject,grade,volume,edition,status}))}
 };
}
function v25PoetryRows(){
 return V25_CATALOG.works.map(([id,z,t,j,reading,author,authorJ,authorReading,period,genre])=>({
  key:'poem:'+id,id:'classical-poetry',kind:'tool',z,j,zdesc:author,jdesc:authorJ,
  hay:[z,t,j,reading,author,authorJ,authorReading,period,genre].join(' ')
 }));
}
const V25Data=(()=>{
 const files={contrast:'v2820-vocabulary.js',city:'v2700-data.js',database:'v2600-data.js',books:'v2300-textbooks.js',poetry:'v2100-poems.js',lines:'v2500-verses.js',readings:'v2500-readings.js'};
 const pending=new Map();
 function loaded(k){
  if(k==='contrast')return typeof V282Vocabulary!=='undefined';
  if(k==='city')return typeof V27Data!=='undefined';
  if(k==='database')return typeof V26DB!=='undefined';
  if(k==='readings')return !!globalThis.LSJ_READING_PHRASES;
  if(k==='books')return typeof V2300_TEXTBOOKS!=='undefined';
  if(k==='poetry')return V2100_WORKS.length>0;
  return typeof V25_VERSES!=='undefined';
 }
 function load(k){
  if(loaded(k))return Promise.resolve();
  if(pending.has(k))return pending.get(k);
  const file=files[k];
  const task=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=file+'?v='+(k==='city'?V27Index.rev:k==='database'?V26Index.rev:k==='readings'?globalThis.LSJ_READING_REV:V25_CATALOG.revisions[file]);
   script.async=true;script.fetchPriority=k==='lines'?'low':'auto';
   script.onerror=()=>{script.remove();reject(Error(file));};
   script.onload=()=>{
    if(k==='poetry'&&typeof V2100_POEMS!=='undefined'&&typeof V2100_LITERATURE!=='undefined')
     V2100_WORKS=[...V2100_POEMS,...V2100_LITERATURE];
    if(loaded(k))resolve();else reject(Error(file));
   };
   document.head.append(script);
  }).finally(()=>pending.delete(k));
  pending.set(k,task);return task;
 }
 let generation=0;
 const previous=v15Render;
 v15Render=function(){
  const turn=++generation,route=page;
  const key=route==='word-contrast'?'contrast':['life-db','procedure-planner'].includes(route)?'database':route==='classical-poetry'?'poetry':route==='textbook-library'?'books':null;
  $('v15-page').removeAttribute('aria-busy');
  if(!key||loaded(key))return previous();
  const root=$('v15-page'),label=['word-contrast','procedure-planner'].includes(route)?V28.t(route):key==='database'?v26Title():key==='books'?v172L(V2300_TITLE):v2100L('poetry');
  const status=el('p','muted',v111T('加载资料中…','資料を読み込み中…','Loading materials…','자료 불러오는 중…','Đang tải…','တင်နေသည်…'));
  status.setAttribute('role','status');
  root.replaceChildren(el('h1','',label),status);root.setAttribute('aria-busy','true');
  load(key).then(()=>{
   if(turn!==generation||route!==page)return;
   root.removeAttribute('aria-busy');render();
  },()=>{
   if(turn!==generation||route!==page)return;
   root.removeAttribute('aria-busy');
   status.textContent=v111T('暂时无法加载。首次打开需要联网，其他功能仍可使用。','初回は接続が必要です。他の機能は利用できます。','Unable to load. Connect for the first visit or use another section.','처음 열 때는 인터넷 연결이 필요합니다.','Cần kết nối mạng khi mở lần đầu.','ပထမအကြိမ်ဖွင့်ရန် အင်တာနက် လိုအပ်သည်။');
   root.append(v15Btn(v111T('重新加载','再試行','Retry','재시도','Thử lại','ထပ်စမ်းပါ'),()=>render()),key==='database'?v15A('life-journey',v1700L('journey')):v15A('language-learning',v1700L('language')));
  });
 };
 return {load,loaded};
})();

// Preserve fields, focus, and event handlers when the optional contextual readings arrive.
let v25RubyPending=false;
function v25RequestReadings(){
 if(!globalThis.LSJ_READING_REV||V25Data.loaded('readings')||v25RubyPending)return;
 v25RubyPending=true;
 V25Data.load('readings').then(()=>{
  if(state.reading==='off')return;
  v17ClearRuby(document.body);
  v161Ruby(document.body);
 },()=>{}).finally(()=>{v25RubyPending=false;});
}

// Concept groups are matched as phrases before tokenization. Prefer explicit destinations over incidental mentions.
const V25_TOPICS=[
 ['tool:wifi knowledge:wifi','wifi|wi-fi|wi‑fi|wi fi|免费上网|机场网络|机场wifi|免费wifi|免费 wi-fi|无线网络|免费无线网|公共wifi|公共热点|ssid|日本免费 Wi-Fi 指南|無料wifi|フリーwi-fi|ワイファイ|free wifi|free wi-fi|airport wifi|무료 와이파이|wifi miễn phí'],
 ['task:renew knowledge:renew tool:extra-renewal scene:immigration directory:visa','续签|续签证|签证更新|在留更新|在留期间更新|在留期間更新|ビザ更新|visa renewal|renew visa|renew my visa|비자 갱신|체류 기간 연장|gia hạn visa|gia hạn lưu trú|ဗီဇာသက်တမ်းတိုး'],
 ['task:address knowledge:arrival scene:city v17:event:arrival','住址登记|地址登记|登记住址|住民登记|住民登録|転入届|住居地届出|address registration|register address|register my address|전입신고|주소 등록|đăng ký địa chỉ|လိပ်စာမှတ်ပုံတင်'],
 ['task:moving v17:event:moving knowledge:moveout v15:address-tools','搬家|迁出|转出|引越し|引っ越し|転出届|moving house|change address|moving|이사|chuyển nhà|အိမ်ပြောင်း'],
 ['task:rentcontract knowledge:rent tool:rent scene:rent directory:housing','租房|租屋|住房|找房|賃貸|部屋探し|rent|renting|apartment|housing|월세|집 구하기|thuê nhà|အိမ်ငှား'],
 ['word:敷金 knowledge:rent tool:rent task:rentcontract scene:rent','押金|保证金|敷金|しききん|security deposit|rental deposit|deposit|보증금|tiền đặt cọc|tiền cọc|အာမခံငွေ'],
 ['center:my-life-calendar center:my-life-tasks center:my-life-expiry tool:extra-calendar','日程|日历|行事历|予定表|カレンダー|calendar|schedule|일정|lịch trình|ပြက္ခဒိန်'],
 ['center:my-life-hours tool:work knowledge:parttime scene:work','工时|工时记录|勤務時間|労働時間|working hours|work hours|근무 시간|giờ làm việc|အလုပ်ချိန်'],
 ['center:my-life-tasks center:my-life-calendar v15:life-check','待办|待办事项|やること|タスク|todo|to do|tasks|할 일|việc cần làm|လုပ်စရာ'],
 ['task:work knowledge:parttime tool:work scene:work directory:work','打工|兼职|アルバイト|バイト|パート|part time|part-time|parttime|아르바이트|알바|làm thêm|အချိန်ပိုင်း'],
 ['v15:money-tools v15:tax-tools task:workcontract scene:work','薪水|薪资|工资|时薪|給料|給与|時給|wages|salary|paycheck|시급|급여|tiền lương|လစာ'],
 ['v15:medical-help task:hospital knowledge:medical scene:hospital directory:medical','看病|就医|医院|病院|受診|クリニック|clinic|doctor|hospital|medical care|병원|đi khám|bệnh viện|ဆေးရုံ'],
 ['task:insurance knowledge:medical v15:tax-tools','国保|医保|健康保险|国民健康保険|健康保険|health insurance|건강보험|bảo hiểm y tế|ကျန်းမာရေးအာမခံ'],
 ['task:bank scene:bank directory:bank','开户|开账户|银行|口座開設|銀行|bank|bank account|open an account|은행|계좌 개설|ngân hàng|mở tài khoản|ဘဏ်'],
 ['task:pension task:gakutoku knowledge:pension scene:pension','年金|养老金|国民年金|学生納付特例|pension|연금|lương hưu|ပင်စင်'],
 ['v15:tax-tools task:tax knowledge:tax directory:tax','税金|税务|报税|所得税|確定申告|tax|taxes|tax return|세금|thuế|အခွန်'],
 ['tool:extra-postal v15:address-tools','邮编|邮政编码|郵便番号|postcode|postal code|zip code|우편번호|mã bưu điện|စာပို့သင်္ကေတ'],
 ['v15:waste-tools v15:local-life','扔垃圾|垃圾|垃圾分类|收集日历|垃圾日历|垃圾回收|回收日|收集日|ごみカレンダー|収集日|waste calendar|ごみ|ゴミ|粗大ごみ|trash|garbage|recycling|쓰레기|rác|အမှိုက်'],
 ['v15:disaster-guide task:disaster support:1','地震|防灾|避难所|防災|避難所|disaster|earthquake|shelter|지진|재난|động đất|ငလျင်'],
 ['support:1 v15:medical-help v15:disaster-guide','急救|报警|紧急求助|救急|緊急|救急車|emergency|ambulance|긴급|cấp cứu|အရေးပေါ်'],
 ['tool:han tool:extra-forms tool:extra-kana tool:name','汉字|查字|漢字|kanji|hanzi|한자|chữ hán|ခန်းဂျိ'],
 ['v15:textbook-library v15:language-learning','教材|课本|教科书|教科書|textbook|school book|교과서|sách giáo khoa|ဖတ်စာအုပ်'],
 ['v15:classical-poetry v15:language-learning','古诗|古诗文|唐诗|漢詩|詩歌|poetry|poem|한시|thơ cổ|ကဗျာ'],
 ['v15:smart-life tool:budget v15:money-tools','预算|生活费|生活費|家計|budget|living costs|생활비|chi phí sinh hoạt|အသုံးစရိတ်'],
 ['task:phone task:internet directory:mobile v15:service-compare','手机卡|电话卡|手机套餐|携帯電話|格安sim|sim card|phone plan|유심|thẻ sim|ဆင်းမ်ကတ်']
];


function v25NeedsVerses(q){
 const words=searchNorm(q).normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[\s,，、。！？?!:：/·]+/);
 return words.some(w=>{
  if(/[\u3040-\u30ff\u3400-\u9fff]/.test(w))return true;
  return /^[a-z]+$/.test(w)&&Array.from(w.matchAll(/(?=([a-z]{3}))/g),m=>m[1]).every(t=>V25_CATALOG.latin.includes(t));
 });
}
function v25Lookup(q){
 const raw=q.normalize('NFKC').trim(),digits=raw.replace(/^〒\s*/,'');
 if(/^\d{3}[- ]?\d{4}$/.test(digits)){
  const code=digits.replace(/[- ]/,'');
  return {key:'lookup:postal',direct:true,kind:'tool',id:'extra-tools-postal',code,
   z:ls13T('postal')+' · 〒'+code.slice(0,3)+'-'+code.slice(3)};
 }
 if(/^\p{Unified_Ideograph}$/u.test(raw)){
  return {key:'lookup:han',direct:true,kind:'tool',id:'tools-han',char:raw,z:hanT('han')+' · '+raw};
 }
}
function v25Title(r){
 if(r.key==='tool:wifi')return Wifi.title();
 if(r.direct)return r.z;
 if(r.kind==='knowledge'||r.key.startsWith('v15:'))return v15ItemLabel(r.id)||r.z;
 if(activeLocale()==='ja')return r.j||r.z;
 if(activeLocale()==='zh-Hant')return traditional(r.z||r.j);
 if(extraIndex()>=0&&['word','task','app','scene'].includes(r.kind))return localizedEntry(r).z||r.z;
 return r.z||r.j;
}
const V25Search=(()=>{
 const icon=group=>({procedures:'todo',guides:'stages',words:'chat',tools:'adjust',sites:'place',books:'book',poetry:'pen'})[group];
 const norm=s=>traditional(searchNorm(s||'')).normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC')
  .replace(/[đ]/g,'d').replace(/[，、,。！？?!:：/·\s]+/g,' ').trim();
 const groups=V25_TOPICS.map(([keys,names])=>({keys:keys.split(' '),names:names.split('|').map(norm)}));
 const labels={
  all:['全部','すべて','All','전체','Tất cả','အားလုံး'],
  procedures:['办事与证明','手続き・証明','Procedures','행정 절차','Thủ tục','လုပ်ထုံးလုပ်နည်းများ'],
  guides:['生活指南','生活ガイド','Guides','생활 안내','Hướng dẫn','လမ်းညွှန်'],
  tools:['工具与日程','ツール・予定','Tools & plans','도구 및 일정','Công cụ','ကိရိယာများ'],
  words:['词汇与情景','用語・会話','Words & phrases','단어와 회화','Từ và hội thoại','ဝေါဟာရ'],
  sites:['网站与应用','サイト・アプリ','Web & apps','웹과 앱','Trang web và ứng dụng','ဝဘ်နှင့် အက်ပ်'],
  books:['教材','教科書','Textbooks','교과서','Sách giáo khoa','ဖတ်စာအုပ်'],
  poetry:['诗文','漢詩・古典','Literature','고전','Thơ văn','ကဗျာ']
 };
 function category(r){
  if(r.id==='word-contrast')return 'words';
  if(r.database||['life-db','procedure-planner'].includes(r.id))return 'procedures';
  if(r.key.startsWith('poem:'))return 'poetry';
  if(r.key.startsWith('textbook:')||r.key.startsWith('textbook-volume:'))return 'books';
  if(['word','scene'].includes(r.kind))return 'words';
  if(['resource','app'].includes(r.kind))return 'sites';
  return r.kind==='tool'?'tools':'guides';
 }
 let index=[],locale='',byKey,verses=null;
 function init(){
  const lang=activeLocale()+'|'+state.reading;
  if(locale===lang&&index.length)return;
  const personal=V2330_MODULES.filter(m=>m.route.startsWith('my-life-')).map(m=>({
   id:m.route,kind:'tool',key:'center:'+m.route,z:v1700L(m.label),j:v1700L(m.label),
   hay:(V1700_TX[m.label]||[]).join(' '),direct:true
  }));
  const help=['使用说明','使い方','User guide','사용 설명서','Hướng dẫn sử dụng','သုံးစွဲနည်း'];
  const data=[...portalIndex(),...personal,...v26SearchRows(),...V27.searchRows(),{id:'how-to-use',key:'help:manual',kind:'knowledge',direct:true,z:v172L(help),translatedTitles:help,hay:help.join(' ')+' 操作手册 功能使用说明 使用說明 help manual'}];
  const names=I18N_LANGS.map(c=>ML[c][8].split('|'));
  index=[];byKey=new Map();
  for(const r of data){
   if(byKey.has(r.key))continue;
   const extra=[];
   if(r.id==='han'||r.id==='tools-han')extra.push('日本汉字 日制汉字 国字 日本漢字 普通话拟音 '+JapanReadings.title());
   if(r.id==='arrival-prep')extra.push('赴日留学 来日准备 首月预算 行李清单 清單 来日準備 持ち物リスト 渡航費用 arrival packing budget '+Arrival.t('pack')+' '+Arrival.t('money'));
   if(DiscoveryLab.routes.includes(r.id))extra.push(...DiscoveryLab.keywords(r.id));
   if(Science.routes.includes(r.id))extra.push(Science.t('title'),...Science.keywords(r.id));
   if(r.id==='word-contrast')extra.push(WordContrast.keywords);
   if(r.id==='procedure-planner')extra.push('搬家 毕业 入职 离职 材料清单 引越し 手続き 書類 moving paperwork graduation checklist',...Object.values(V27Plan.scenarios));
   if(r.kind==='task')extra.push(...names.map(a=>a[ML_IDS.indexOf(r.id)]),...(LOCAL_GUIDES.get(r.id)||[]));
   if(r.kind==='word')extra.push(...(WORD_TRANSLATIONS.get(r.id)||[]),...Object.values(B4_WORD_DEFS.get(r.id)||{}));
   if(r.kind==='app')extra.push(...(APP_TRANSLATIONS[LIFE_APPS.findIndex(a=>a[2]===r.id)]||[]));
   const titles=[r.z,r.j,...(r.translatedTitles||[]),v25Title(r),cleanRuby(r.ruby||''),readingText(r.ruby||'')].filter(Boolean).map(norm);
   const hay=norm([r.hay,r.zdesc,r.jdesc,...extra].join(' '));
   const item={r,titles,hay,group:category(r),area:r.area?.map(norm)};
   index.push(item);byKey.set(r.key,item);
  }
  locale=lang;
 }
 function query(raw){
  init();
  const value=norm(raw.slice(0,120));if(!value)return {rows:[],related:[]};
  const found=groups.filter(g=>g.names.some(n=>n===value||(/[\u3040-\u9fff\uac00-\ud7af]/u.test(n)?value.includes(n):(' '+value+' ').includes(' '+n+' '))));
  const picks=new Map();
  for(const g of found)g.keys.forEach((k,i)=>{if(!picks.has(k))picks.set(k,90-i*6);});
  const phrase=found.find(g=>g.names.includes(value));
  const parts=phrase?[value]:value.split(' ').slice(0,10);
  const terms=parts.map(t=>{
   const group=groups.find(g=>g.names.includes(t));
   const aliases=V141_ALIASES.find(a=>a.some(v=>norm(v)===t));
   return [...new Set([t,...(group?.names||[]),...(aliases||[]).map(norm)])];
  });
  const searchText=v25NeedsVerses(raw);
  if(searchText&&!verses&&V25Data.loaded('lines'))verses=new Map(Object.entries(V25_VERSES).map(([id,line])=>['poem:'+id,norm(line)]));
  const lookup=v25Lookup(raw);
  const hits=lookup?[{r:lookup,group:'tools',score:180}]:[];
  for(const {r,titles,hay,group,area} of index){
   // A local service record is only relevant when the query actually names that area.
   if(area){
    const place=area.find(a=>value.includes(a));
    if(place){
     const rest=value.replace(place,'').trim();
     if(!rest||rest.split(' ').every(t=>hay.includes(t)))hits.push({r,group,score:160});
    }
    continue;
   }
   let total=0;
   const text=group==='poetry'&&searchText?verses?.get(r.key):'';
   for(const alternatives of terms){
    const term=alternatives[0];
    const exact=titles.some(x=>x===term),prefix=titles.some(x=>x.startsWith(term)),title=titles.some(x=>x.includes(term));
    const points=exact?140:prefix?84:title?62:alternatives.some(k=>titles.some(x=>x.includes(k)))?45:
     text?.includes(term)?38:hay.includes(term)?28:alternatives.some(k=>k.length>1&&hay.includes(k))?12:0;
    if(!points){total=0;break;}
    total+=points;
   }
   const linked=picks.get(r.key)||0;
   if(total||linked)hits.push({r,group,score:Math.max(total/terms.length,linked)+(linked&&total?8:0)});
  }
  hits.sort((a,b)=>b.score-a.score);
  const related=[...picks.keys()].map(k=>byKey.get(k)?.r).filter(r=>r&&r!==hits[0]?.r);
  if(!related.length&&hits.length){
   const first=hits[0].r;
   if(first.key.startsWith('poem:'))related.push(...index.filter(i=>i.r.zdesc===first.zdesc&&i.group==='poetry'&&i.r.key!==first.key).slice(0,3).map(i=>i.r));
   if(category(first)==='books')related.push(...index.filter(i=>i.group==='books'&&i.r.zdesc===first.zdesc&&i.r.key!==first.key).slice(0,3).map(i=>i.r));
   if(first.resource?.cat&&byKey.has('directory:'+first.resource.cat))related.push(byKey.get('directory:'+first.resource.cat).r);
  }
  return {rows:hits,related:related.slice(0,3)};
 }
 return {icon,query,labels,category};
})();
const v25Show=showEntry;
showEntry=function(r){
 if(r.cityCode)return V27.openCity(V27Index.rows.find(x=>x.code===r.cityCode));
 if(r.key==='lookup:postal'){
  return goWithFocus(r.id,()=>{
   const panel=$('ls13-tool-postal');
   if(page==='extra-tools'&&panel)panel.lookupCode?.(r.code);
  });
 }
 if(r.key==='lookup:han')hanMem.char=r.char;
 if(r.direct)return navigate(r.id);
 return v25Show(r);
};
searchResults=function(q,filter='all'){
 return V25Search.query(q).rows.filter(x=>filter==='all'||filter===x.group||filter===x.r.kind).map(x=>x.r);
};
function v25SearchPage(){
 const root=$('search-page'),L=v111T,q=siteQuery;
 const form=el('form','v141-search-refine'),input=el('input','v141-search-input');
 input.placeholder=v1401L('search');input.type='search';input.maxLength=120;input.value=q;input.setAttribute('aria-label',v1401L('search'));
 const submit=el('button','primary',v1401L('submit'));submit.type='submit';form.append(input,submit);
 form.onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.focus();return;}siteQuery=input.value.trim();$('site-search').value=siteQuery;siteFilter='all';renderSearch();root.querySelector('.v141-search-input')?.focus({preventScroll:true});};
 const reset=v15Btn(SiteUI.t('reset'),()=>{
  siteQuery='';siteFilter='all';$('site-search').value='';renderSearch();root.querySelector('input').focus();
 },'secondary search-clear');
 root.dataset.query=q;root.onfavoriteschange=null;
 if(!q){
  const start=el('div','ui-empty'),examples=el('div','ui-actions');
  start.append(el('h3','',v1700L('questions')),examples);
  for(const x of V172_PROBLEMS.filter(x=>['renew','deposit','move','wages'].includes(x[0]))){
   const label=v172L(x[2]);
   examples.append(v15Btn(label,()=>{input.value=label;form.requestSubmit();}));
  }
  root.replaceChildren(form,start);return;
 }
 const tabs=el('div','v25-tabs'),status=el('div','v25-status'),count=el('span',''),progress=el('span','muted');
 status.setAttribute('role','status');status.append(count,progress);
 const related=el('section','v25-related'),grid=el('div','result-grid'),more=el('button','secondary v25-more');
 more.type='button';const problems=v172ProblemMatches(q).length?v172ProblemPanel(q):null;
 const previous=SiteUI.searchState();
 let only=previous?.[2]||false;
 const toggle=v15Btn(SiteUI.t('only'),()=>{only=!only;limit=18;paint();},'secondary saved-only');
 status.append(toggle,reset);
 root.replaceChildren(form,tabs,status,...(problems?[problems]:[]),related,grid,more);
 let limit=previous?.[3]||18,results=V25Search.query(q);
 let postalAddress='';
 function showAddress(){
  const target=grid.querySelector('[data-search-key="lookup:postal"] h3');
  if(target&&postalAddress){V27.postalLinks(target,postalAddress.split(' · '));target.after(el('p','muted',postalAddress));}
 }
 const refresh=()=>{
  const updated=V25Search.query(q);
  if(results.rows.length&&updated.rows.length===results.rows.length&&updated.rows.every((v,i)=>v.r.key===results.rows[i].r.key))return;
  results=updated;paint();
 };
 function paint(){
  const links=results.related,rows=only?results.rows.filter(x=>state.favorites.includes(x.r.key)):results.rows;
  toggle.setAttribute('aria-pressed',String(only));
  Object.assign(root.dataset,{only,limit,scope:siteFilter});
  if(problems)problems.hidden=only||siteFilter!=='all';
  const focused=document.activeElement;
  const card=focused?.closest('[data-search-key]');
  const buttonIndex=card?[...card.querySelectorAll('button,a')].indexOf(focused):-1;
  const active=document.activeElement?.dataset?.scope;
  const items=rows.filter(x=>siteFilter==='all'||siteFilter===x.group);
  count.textContent=L('找到 ','検索結果 ','Results · ','결과 ','Kết quả ','ရလဒ် ')+items.length;
  tabs.replaceChildren();
  for(const [key,label] of Object.entries(V25Search.labels)){
   const n=key==='all'?rows.length:rows.filter(x=>x.group===key).length;
   if(!n&&key!==siteFilter&&key!=='all')continue;
   const b=v15Btn(v172L(label)+' · '+n,()=>{siteFilter=key;limit=18;paint();tabs.querySelector('[data-scope="'+key+'"]').focus({preventScroll:true});});
   b.dataset.scope=key;b.setAttribute('aria-pressed',String(siteFilter===key));tabs.append(b);
  }
  if(active)tabs.querySelector('[data-scope="'+active+'"]')?.focus({preventScroll:true});
  related.hidden=only||!links.length||siteFilter!=='all';
  related.replaceChildren(el('strong','',L('关联内容','関連項目','Related','관련 항목','Liên quan','ဆက်စပ်မှု')));
  for(const r of links)related.append(v15Btn(v25Title(r),()=>showEntry(r)));
  grid.replaceChildren();
  for(const {r,group} of items.slice(0,limit)){
   if(r.direct||group==='poetry'){
    const card=el('article','result-card'),top=el('div','result-top');top.append(el('span','eyebrow',v172L(V25Search.labels[group])));
    if(!r.direct)top.append(bookmarkButton(r.key));
    card.append(top,el('h3','',v25Title(r)));
    if(r.database)card.append(el('p','muted',r.jdesc));
    if(!r.direct)card.append(el('p','muted',activeLocale()==='ja'?r.jdesc:r.zdesc));
    card.append(v15Btn(L('打开 →','開く →','Open →','열기 →','Mở →','ဖွင့်ရန် →'),()=>showEntry(r)));grid.append(card);
   }else grid.append(resultCard(r));
   grid.lastChild.dataset.searchKey=r.key;
   grid.lastChild.dataset.resultGroup=group;
   const type=grid.lastChild.querySelector('.result-top .eyebrow');
   if(type)type.prepend(Folio.mark(V25Search.icon(group)));
  }
  showAddress();
  if(!items.length&&(!progress.textContent||siteFilter!=='all'))grid.append(el('p','muted',L('没有找到匹配内容。试试更短的词或其他语言。','一致する項目がありません。短い語や他の言語をお試しください。','No matches. Try fewer words or another language.','검색어를 줄이거나 다른 언어를 사용해 보세요.','Hãy thử từ ngắn hơn hoặc ngôn ngữ khác.','စကားလုံးတို သို့မဟုတ် အခြားဘာသာဖြင့် ရှာပါ။')));
  if(!items.length&&(only||siteFilter!=='all')){
   grid.replaceChildren(v15Btn(SiteUI.t('clear'),()=>{siteFilter='all';only=false;limit=18;paint();toggle.focus();}));
  }
  grid.querySelectorAll('[data-bookmark]').forEach(SiteUI.syncStar);
  more.hidden=limit>=items.length;more.textContent=ls13T('next')+' · '+Math.min(limit,items.length)+' / '+items.length;
  more.onclick=()=>{const n=limit;limit+=18;paint();if(grid.children[n]){grid.children[n].querySelector('button,a')?.focus({preventScroll:true});ls163Reveal(grid.children[n]);}};
  if(card&&buttonIndex>=0){
   const next=[...grid.children].find(c=>c.dataset.searchKey===card.dataset.searchKey);
   (next?.querySelectorAll('button,a')[buttonIndex]||input).focus({preventScroll:true});
  }
  if(activeLocale()==='zh-Hant')translateTraditionalDOM(root);
 }
 function lines(){
  progress.textContent=L('正在检索诗文正文…','古典の本文を検索中…','Searching literary texts…','고전 본문 검색 중…','Đang tìm trong thơ văn…','ကဗျာစာသားများ ရှာနေသည်…');
  V25Data.load('lines').then(()=>{
   if(!grid.isConnected||page!=='search'||q!==siteQuery)return;
   progress.textContent='';refresh();
  },()=>{
   if(!grid.isConnected)return;
   progress.replaceChildren(v15Btn(L('诗文正文未载入，点击重试','本文の読み込みを再試行','Retry literary text search','본문 검색 재시도','Tìm lại trong thơ văn','စာသားများကို ထပ်ရှာပါ'),lines));
  });
 }
 root.onfavoriteschange=()=>{if(only){paint();toggle.focus({preventScroll:true});}};
 if(!V25Data.loaded('lines')&&v25NeedsVerses(q))lines();
 const postal=results.rows.find(x=>x.r.key==='lookup:postal')?.r;
 if(postal){
  // Only request the public three-digit shard. The complete postcode stays in this tab.
  fetch('assets/postal/'+postal.code.slice(0,3)+'.json').then(r=>r.ok?r.json():null).then(data=>{
   if(!grid.isConnected||q!==siteQuery)return;
   postalAddress=data?.[postal.code]?.join(' · ')||'';
   showAddress();
  }).catch(()=>{}); // The dedicated tool also supports a local CSV.
 }
 paint();
}
