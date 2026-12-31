'use strict';
// Unified navigation over existing route views and storage; no data migration.
V15_ROUTES.push(['life-journey','生活导航','生活ナビ','Life journey'],['language-learning','语言学习','ことば・日本語','Language learning']);
const V1700_TX={
 calendar24:['日程','カレンダー','Calendar','일정','Lịch','ပြက္ခဒိန်'],
 finance24:['收支','家計','Finance','가계부','Tài chính','ငွေစာရင်း'],
 safety24:['防灾','防災','Preparedness','재난 대비','Phòng thiên tai','ဘေးအန္တရာယ်'],
 tools24:['我的工具','マイツール','My tools','내 도구','Công cụ của tôi','ကိရိယာများ'],
 journey:['生活导航','生活ナビ','Life journey','생활 안내','Hướng dẫn cuộc sống','နေထိုင်မှု လမ်းညွှန်'],
 title:['日本生活导航','日本の生活ナビ','Your life in Japan','일본 생활 안내','Hướng dẫn sống tại Nhật','ဂျပန် နေထိုင်မှု လမ်းညွှန်'],
 desc:['从来日准备到长期生活，找到适合自己的下一步。','来日前の準備から長期の暮らしまで、自分に合う次の一歩を。','Find your next step, from arrival preparation to long-term life.','입국 준비부터 장기 생활까지 다음 단계를 찾아보세요.','Tìm bước tiếp theo từ chuẩn bị đến sinh sống lâu dài.','မရောက်မီ ပြင်ဆင်မှုမှ ရေရှည်နေထိုင်မှုအထိ လမ်းညွှန်။'],
 overview:['总览','概要','Overview','개요','Tổng quan','ခြုံငုံသုံးသပ်ချက်'],
 stages:['阶段导航','ステージ別案内','Life stages','단계별 안내','Theo giai đoạn','အဆင့်အလိုက်'],
 roadmap:['我的路线图','マイロードマップ','My roadmap','내 로드맵','Lộ trình của tôi','ကိုယ်ပိုင် လမ်းညွှန်'],
 check:['快速生活诊断','3問の生活ナビ','Quick life check','빠른 생활 안내','Định hướng nhanh','အမြန် လမ်းညွှန်'],
 events:['生活场景','生活場面','Life events','생활 상황','Sự kiện cuộc sống','ဘဝ အဖြစ်အပျက်များ'],
 guides:['生活指南','生活ガイド','Life guides','생활 가이드','Hướng dẫn cuộc sống','နေထိုင်မှု လမ်းညွှန်'],
 personal:['我的生活','マイ生活','My life','내 생활','Cuộc sống của tôi','ကျွန်ုပ်၏ ဘဝ'],
 personalTitle:['我的日本生活','日本でのマイ生活','My life in Japan','나의 일본 생활','Cuộc sống tại Nhật của tôi','ဂျပန်ရှိ ကျွန်ုပ်၏ ဘဝ'],
 personalDesc:['待办、在留期限、工时、预算与防灾。','予定・在留期限・勤務時間・予算・防災。','Tasks, residence expiry, work hours, budget and safety.','일정·체류 기한·근무시간·예산·방재.','Việc cần làm, thời hạn, giờ làm, ngân sách và an toàn.','လုပ်စရာ၊ သက်တမ်း၊ အလုပ်ချိန်၊ ဘတ်ဂျက်နှင့် ဘေးကင်းရေး။'],
 tasks:['待办与期限','予定・期限','Tasks & dates','일정과 기한','Việc cần làm và thời hạn','လုပ်စရာနှင့် ရက်စွဲ'],
 management:['预算与防灾','予算・防災','Budget & safety','예산과 방재','Ngân sách và an toàn','ဘတ်ဂျက်နှင့် ဘေးကင်းရေး'],
 budget:['预计月结余','月の見込残額','Projected monthly balance','예상 월 잔액','Số dư tháng dự kiến','ခန့်မှန်း လစဉ် လက်ကျန်'],
 pending:['未完成待办','未完了の予定','Open tasks','미완료 일정','Việc chưa hoàn thành','မပြီးသေးသော လုပ်စရာ'],
 favorites:['收藏','お気に入り','Saved','즐겨찾기','Đã lưu','သိမ်းထားသည်'],
 tools:['实用工具','便利ツール','Useful tools','생활 도구','Công cụ hữu ích','အသုံးဝင် ကိရိယာများ'],
 toolsDesc:['生活查询、计算、日期、文字与行政辅助。','生活の検索・計算・日付・文字・手続き補助。','Lookups, calculations, dates, text and practical helpers.','조회·계산·날짜·문자·절차 도구.','Tra cứu, tính toán, ngày tháng, văn bản và thủ tục.','ရှာဖွေမှု၊ တွက်ချက်မှု၊ ရက်စွဲ၊ စာသားနှင့် လုပ်ထုံးလုပ်နည်း။'],
 language:['语言学习','ことば・日本語','Language learning','언어 학습','Học ngôn ngữ','ဘာသာစကား လေ့လာမှု'],
 words:['生活辞典','生活用語辞典','Life vocabulary','생활 사전','Từ vựng đời sống','နေထိုင်မှု ဝေါဟာရ'],
 phrases:['情景日语','場面別日本語','Situational Japanese','상황별 일본어','Tiếng Nhật theo tình huống','အခြေအနေအလိုက် ဂျပန်စာ'],
 resources:['实用资源','便利な情報源','Resources','생활 자료','Tài nguyên hữu ích','အသုံးဝင် အရင်းအမြစ်များ'],
 home:['首页','ホーム','Home','홈','Trang chủ','ပင်မစာမျက်နှာ'],
 needs:['今天想解决什么问题？','今日は何を解決したいですか？','What do you need today?','오늘 무엇을 해결하고 싶나요?','Hôm nay bạn muốn giải quyết vấn đề gì?','ယနေ့ ဘာကို ဖြေရှင်းလိုပါသလဲ။'],
 categories:['按生活需求探索','目的別に探す','Explore by need','필요별 탐색','Khám phá theo nhu cầu','လိုအပ်ချက်အလိုက် ရှာပါ'],
 questions:['常见生活问题','よくある生活の困りごと','Common life questions','자주 묻는 생활 문제','Câu hỏi thường gặp','အများမေးသော မေးခွန်းများ'],
 suggestions:['相关搜索结果','関連する検索結果','Matching results','관련 검색 결과','Kết quả phù hợp','ကိုက်ညီသော ရလဒ်များ'],
 browse:['浏览相关指南','関連ガイドを見る','Browse related guides','관련 안내 보기','Xem hướng dẫn liên quan','ဆက်စပ် လမ်းညွှန် ကြည့်ရန်'],
 empty:['未找到即时建议；仍可提交完整搜索。','候補がありません。全体検索をお試しください。','No instant suggestions. Submit to search all content.','전체 검색을 이용하세요.','Hãy tìm kiếm toàn bộ nội dung.','အပြည့်အစုံ ရှာနိုင်သည်။']
};
const v1700L=k=>V1700_TX[k]?v172L(V1700_TX[k]):v1401L(k);
const V1700_J=[['life-journey','overview','planner'],['life-start','stages','planner'],['life-check','check','guide'],['planner','roadmap','planner'],['life-events','events','home'],['guide','guides','guide'],['knowledge','knowledge','guide'],['local-life','region','home'],['life-rights','rights','admin']];
const V1700_P=[['my-life','overview','home'],['smart-life','management','tools'],['favorites','favorites','favorites']];
Object.assign(V1700_TX,{
 personalTasks:['待办与重要日期','予定・重要日','Tasks & dates','할 일과 중요 날짜','Việc cần làm và ngày quan trọng','လုပ်စရာနှင့် အရေးကြီးရက်များ'],
 personalExpiry:['在留期限','在留期限','Residence expiry','체류 기한','Thời hạn lưu trú','နေထိုင်ခွင့် သက်တမ်း'],
 personalHours:['兼职工时记录','勤務時間の記録','Work-hour log','근무시간 기록','Ghi giờ làm','အလုပ်ချိန် မှတ်တမ်း'],
 personalSettings:['设置与备份','設定・バックアップ','Settings & backup','설정 및 백업','Cài đặt và sao lưu','ဆက်တင်နှင့် အရန်သိမ်းခြင်း']
});
V1700_TX.personalLearning=['学习管理','学習管理','Learning','학습 관리','Quản lý học tập','သင်ယူမှု စီမံခြင်း'];
const V2330_MODULES=Object.freeze([
 {route:'my-life',label:'overview',icon:'home',kind:'overview'},
 {route:'my-life-calendar',label:'calendar24',icon:'planner',kind:'calendar',panel:'life-calendar'},
 {route:'my-life-tasks',label:'personalTasks',icon:'planner',kind:'tasks',panel:'v1700-tasks'},
 {route:'my-life-expiry',label:'personalExpiry',icon:'admin',kind:'expiry',panel:'v15-expiry'},
 {route:'my-life-hours',label:'personalHours',icon:'work',kind:'hours',panel:'v15-hours'},
 {route:'my-life-finance',label:'finance24',icon:'tools',kind:'finance',panel:'life-finance'},
 {route:'my-life-safety',label:'safety24',icon:'help',kind:'safety',panel:'life-safety'},
 {route:'my-life-tools',label:'tools24',icon:'tools',kind:'toolbox',panel:'life-toolbox'},
 {route:'smart-life',label:'management',icon:'tools',kind:'budget'},
 {route:'my-life-learning',label:'personalLearning',icon:'words',kind:'learning',panel:'v2330-learning'},
 {route:'favorites',label:'favorites',icon:'favorites',kind:'favorites'},
 {route:'my-life-settings',label:'personalSettings',icon:'tools',kind:'settings',panel:'v220-backup'}
]);
function v2330Module(route){return V2330_MODULES.find(x=>x.route===route)||V2330_MODULES[0];}
const V2320_PERSONAL_TABS=V2330_MODULES.map(x=>[x.route,x.label,x.icon]);
function v2320PersonalRoute(){const raw=location.hash.slice(1);return page==='my-life'&&V2320_PERSONAL_TABS.some(r=>r[0]===raw)?raw:page;}
function v2320PersonalTarget(id){return ({'v1700-tasks':'my-life-tasks','v15-expiry':'my-life-expiry','v15-hours':'my-life-hours','v220-backup':'my-life-settings'})[id]||'my-life';}

const V1700_LANG=[['language-learning','overview','words'],['words','words','words'],['phrases','phrases','phrases']];
const V1700_CATS={procedures:['lost','renew','leave'],housing:['deposit','move'],money:['bank','pension','tax'],work:['jobless','wages','quit','child'],health:['sick','disaster','scam'],region:['garbage','move']};
function v1700Group(){
 if(DiscoveryLab.routes.includes(page))return 'discovery-lab';
 if(page==='surname-rankings'||Science.routes.includes(page))return 'language-learning';
 if(page.endsWith('-tools'))return 'tools';
 if(page==='life-db'||V1900_ROUTES.some(([id])=>id===page))return 'life-journey';if(V1700_P.some(r=>r[0]===page))return 'my-life';if(V1700_LANG.some(r=>r[0]===page))return 'language-learning';if(V1700_J.some(r=>r[0]===page)||page.startsWith('career-')||page==='housing-guide'||page==='family-school'||page.startsWith('support-'))return 'life-journey';return page;}
function v1700Label(k){return k==='knowledge'?v15ItemLabel('knowledge'):v1700L(k);}
function journeyIcon(route,fallback){
 const key={'periodic-table':'study','life-journey':'home','life-start':'plane','life-check':'search','life-events':'schedule',guide:'guides',knowledge:'book','local-life':'city','life-rights':'safety'}[route];
 if(!key)return d2Icon(fallback);
 const glyph=el('span','d2-icon');
 glyph.setAttribute('aria-hidden','true');glyph.append(V27.icon(key));return glyph;
}
function v1700NavLink(r,k,i,cls,active){const a=el('a',cls);a.href='#'+r;a.dataset.destination=r;const label=v1700Label(k);a.setAttribute('aria-label',label);a.append(cls==='portal-link'?lsIcon(i,'nav-icon'):cls==='dock-link'?d2Icon(i):journeyIcon(r,i));if(cls==='portal-link')a.append(el('span','nav-label-full',label),el('span','nav-label-short',label));else a.append(el('span','',label));if(active)a.setAttribute('aria-current','page');return a;}
function v1700Nav(){const items=[['home','home','home'],['life-journey','journey','planner'],['my-life','personal','home'],['tools','tools','tools'],['language-learning','language','words'],['discovery-lab','lab','lab'],['apps','resources','apps']],g=v1700Group();$('portal-nav').replaceChildren(...items.map(([r,k,i])=>v1700NavLink(r,k,i,'portal-link',g===r)));$('mobile-dock').replaceChildren(...[...items.slice(0,4),['favorites','favorites','favorites']].map(([r,k,i])=>v1700NavLink(r,k,i,'dock-link',r==='favorites'?page===r:r===g&&page!=='favorites')));document.querySelector('header .languages .v15-header-link')?.remove();}
function v1700Card(r,k,desc,ico,cls=''){const a=el('a','v1700-card '+cls);a.href='#'+r;const c=el('div','v1700-copy');c.append(el('h2','',v1700Label(k)));if(desc)c.append(el('p','',v1700L(desc)));a.append(journeyIcon(r,ico),c,el('span','v1700-arrow','→'));return a;}
// v1.17.1: compact home information columns, independent of the inner hubs.
const V1701_LABELS={
 todo:['待办事项','予定・ToDo','Tasks','할 일','Việc cần làm','လုပ်စရာများ'],
 expiry:['在留期限','在留期限','Residence expiry','체류 기한','Thời hạn lưu trú','နေထိုင်ခွင့် သက်တမ်း'],
 hours:['工时记录','勤務時間の記録','Work-hour log','근무시간 기록','Ghi giờ làm','အလုပ်ချိန် မှတ်တမ်း'],
 budget:['预算与防灾','予算・防災','Budget & safety','예산과 방재','Ngân sách và an toàn','ဘတ်ဂျက်နှင့် ဘေးကင်းရေး'],
 daily:['日常管理','日々の管理','Daily planning','일상 관리','Kế hoạch cá nhân','နေ့စဉ် အစီအစဉ်'],
 calc:['实用计算','計算ツール','Calculators','계산 도구','Công cụ tính','တွက်ချက်ရန်'],
 living:['生活费试算','生活費の試算','Living costs','생활비 계산','Chi phí sống','နေထိုင်စရိတ်'],
 pay:['工资计算','給与計算','Wage calculator','급여 계산','Tính lương','လုပ်ခ တွက်ချက်မှု'],
 dates:['日期间隔计算','日数計算','Days between dates','날짜 간격 계산','Tính số ngày','ရက်အကွာအဝေး'],
 deadline:['手续期限计算','手続き期限の計算','Deadline calculator','절차 기한 계산','Tính thời hạn thủ tục','သတ်မှတ်ရက် တွက်ချက်မှု']
};
function v1701L(k){return v172L(V1701_LABELS[k]);}
function v1701InfoCard(kind){
 const personal=kind==='personal',card=el('article','v1700-card v1700-'+kind+' v1701-info');
 const head=el('div','v1701-info-head');
 head.append(el('h2','',v1701L(personal?'daily':'calc')));card.append(head);
 const list=el('div','v1701-info-links');
 const items=personal?
  [['my-life-tasks','todo','planner'],['my-life-expiry','expiry','admin'],['my-life-hours','hours','work'],['smart-life','budget','help']]:
  [['tools-budget','living','home'],['money-tools','pay','tools'],['date-tools','dates','planner'],['tools-deadline','deadline','admin']];
 for(const [dest,key,ico] of items){
  const a=v15A(dest,'');a.className='v1701-info-link';a.dataset.info=key;
  const glyph=el('span','d2-icon');glyph.append(Folio.mark(key));
  a.append(glyph,el('span','',v1701L(key)));list.append(a);
 }
 card.append(list);return card;
}
function v1700Home(){const root=$('v1400-home'),hero=document.querySelector('.hero>div:first-child');if(!root||!hero)return;hero.querySelector('.v1400-brandline')?.remove();const brand=root.querySelector('.v1400-brandline');if(brand)$('hero-description').after(brand);$('privacy').textContent=v1401L('privacy');
 const f=$('site-search-form');document.querySelector('.portal-utilities').append(f);f.hidden=true;f.classList.remove('v18-search-form');root.replaceChildren();$('hero-search-slot').replaceChildren();$('d2-major-slot').replaceChildren();
 const grid=el('div','v1700-core'),j=el('article','v1700-journey'),main=el('a','v1700-journey-main');main.href='#life-journey';const heading=el('div','v1701-journey-head');heading.append(d2Icon('planner'),el('h2','',v1700L('title')),el('span','v1700-arrow','→'));main.append(heading,el('span','v1700-kicker','LIFE JOURNEY'),el('p','',v1700L('desc')));j.append(main);
 const paths=el('div','lc-guides');
 for(const [route,key] of [['life-start','stages'],['planner','roadmap'],['life-events','events']]){
  const a=v15A(route,'');a.append(Folio.mark(key),el('span','',v1700L(key)));paths.append(a);
 }
 j.append(paths);
 grid.append(j,v1701InfoCard('personal'),v1701InfoCard('tools'));root.append(grid);
 document.querySelectorAll('#home-links .v15-hub,#home-links .v17-home,#home-links .v172-problems,#home-links .v18-unified').forEach(n=>n.remove());if(activeLocale()==='zh-Hant'){translateTraditionalDOM(hero);translateTraditionalDOM(root);}}
v1401Home=v1700Home;
function languageLookup(){
 const form=el('form','language-lookup'),input=el('input'),submit=el('button','primary',v26L('查词|検索|Look up|검색|Tra từ|ရှာရန်'));
 form.setAttribute('role','search');
 input.type='search';
 input.maxLength=120;
 input.placeholder=v26L('查中文、日语或假名|中国語・日本語・かなで検索|Chinese, Japanese or kana|중국어·일본어·가나 검색|Tìm theo tiếng Trung, Nhật hoặc kana|တရုတ်၊ ဂျပန် သို့မဟုတ် ကာနာ');
 input.setAttribute('aria-label',input.placeholder);
 const search=query=>{
   Object.assign(toolState.words,{query,category:'all',saved:false});
   navigate('words');
 };
 submit.type='submit';
 form.onsubmit=e=>{e.preventDefault();search(input.value.trim());};
 const examples=el('div','lookup-terms');
 for(const word of ['在留カード','敷金','引き落とし']){
   const button=v15Btn(word,()=>search(word),'secondary');
   button.lang='ja';button.dataset.rubyExclude='true';
   examples.append(button);
 }
 form.append(input,submit,examples);
 return form;
}
function v1700Hub(root,lang){
 const h=el('div','v1700-head');
 h.append(el('h1','',v1700L(lang?'language':'title')));
 if(!lang){
   const entry=Arrival.link('timeline',Arrival.t('entry'));
   entry.replaceChildren(V27.icon('plane'),el('span','',Arrival.t('entry')),el('span','','→'));
   h.append(entry);
 }
 if(lang)h.append(languageLookup());
 root.append(h);
 const grid=el('nav','v1700-hub '+(lang?'v1701-language-hub':'v1701-journey-hub'));
 grid.setAttribute('aria-label',v1700L(lang?'language':'journey'));
 if(!lang)grid.append(v1700Card('life-check','check',null,'planner','v1700-highlight'));
 for(const [r,k,i] of (lang?V1700_LANG:V1700_J).filter(x=>!['life-journey','life-check','language-learning','procedure-planner','arrival-prep'].includes(x[0])))grid.append(v1700Card(r,k,null,i));
 if(lang){const a=v15Tool('han',v15ItemLabel('tool:han'));a.className='v1700-card';const c=el('div','v1700-copy');c.append(el('h2','',v15ItemLabel('tool:han')));a.replaceChildren(d2Icon('words'),c,el('span','v1700-arrow','→'));const b=v15A('surname-rankings',v1900L('surname-rankings'));b.className='v1700-card';const d=el('div','v1700-copy');d.append(el('h2','',v1900L('surname-rankings')));b.replaceChildren(d2Icon('admin'),d,el('span','v1700-arrow','→'));grid.append(a,b);}root.append(grid);
}
function v1700Personal(root){const m=root.querySelector('.v15-metrics');if(page==='my-life'&&m){const s=v15State.smart,bal=s.income==null||s.variable==null?v111T('待计算','未計算','Pending','계산 전','Chờ tính','မတွက်ရသေး'):'¥'+(s.income-s.variable-s.costs.reduce((a,c)=>a+c.amount,0)).toLocaleString('ja-JP');for(const [k,v,r] of [['pending',String(v15State.tasks.filter(t=>!t.done).length),'my-life'],['budget',bal,'smart-life']]){const a=el('a','v15-metric');a.href='#'+r;a.append(el('span','muted',v1700L(k)),el('strong','',v));if(r==='my-life')a.href='#my-life-tasks';m.append(a);}const box=root.querySelector('.v1400-dashboard');if(box)box.replaceChildren(el('h2','',v1700L('journey')),v15A('life-journey',v1700L('overview')),v15A('life-check',v1700L('check')),v15A('planner',v1700L('roadmap')),v15A('smart-life',v1700L('management')));}else if(page==='smart-life'){const h=root.querySelector('h1');if(h)h.textContent=v1700L('personalTitle')+' · '+v1700L('management');}}
const v1700RenderOld=v15Render;
v15Render=function(){v1700RenderOld();const root=$('v15-page');if(!root)return;if(['life-journey','language-learning'].includes(page)){root.replaceChildren();v1700Hub(root,page==='language-learning');}else if(['my-life','smart-life'].includes(page))v1700Personal(root);v1700CenterNav();};
function v1700CenterNav(){
 document.querySelectorAll('.section-index,.section-sheet').forEach(n=>n.remove());
 const g=v1700Group();
 if(page==='life-journey'||page==='language-learning'||!['life-journey','my-life','language-learning'].includes(g))return;
 const items=g==='life-journey'?V1700_J:g==='my-life'?V2320_PERSONAL_TABS:V1700_LANG;
 const nav=el('nav','v1700-subnav');
 if(Science.routes.includes(page))nav.classList.add('science-nav');
 nav.setAttribute('aria-label',v1700L(g==='life-journey'?'journey':g==='my-life'?'personal':'language'));
 const route=g==='my-life'?v2320PersonalRoute():Science.routes.includes(page)?Science.routes[0]:page;
 for(const [r,k,i] of items)nav.append(v1700NavLink(r,k,i,'v1700-tab',r===route));
 if(!nav.querySelector('[aria-current]')){
   const name=page==='surname-rankings'?v1900L(page):page==='life-db'?v26Title():V1900_ROUTES.some(([id])=>id===page)?v1900L(page):null;
   if(name){
     const a=v15A(page,name);a.className='v1700-tab topic-current';
     a.setAttribute('aria-current','page');a.dataset.destination=page;nav.append(a);
   }else{
     nav.querySelector('[href="#guide"]')?.setAttribute('aria-current','location');
   }
 }
 SiteUI.sectionNav(nav,g);
}
const v1700DialogOld=v1401Dialog;
v1401Dialog=function(){
 v1700DialogOld();
 const d=$('v1401-search-dialog');
 if(!d||d.open)return;
 const form=d.querySelector('.v1401-dialog-form'),input=$('v1401-dialog-query');
 const area=el('section','v1700-search-explore'),cats=el('div','v1700-cats'),qs=el('div','v1700-questions');
 const results=el('div','v1700-suggestions'),tabs=el('div','search-scopes');
 const resourceTitle=v26L('网站与 App|サイトとアプリ|Sites & apps|웹사이트 및 앱|Web và ứng dụng|ဝဘ်နှင့် အက်ပ်');
 const heading=$('v1401-dialog-title');
 const all=v15Btn(v1401L('search'),()=>switchScope(false)),sites=v15Btn(resourceTitle,()=>switchScope(true));
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label',heading.textContent);
 tabs.append(all,sites);heading.classList.add('v1401-sr-only');heading.after(tabs);
 const groups=[...V1400_NEEDS,['region','home','local-life',[]]];
 const symbols={procedures:'expiry',housing:'house',money:'living',work:'hours',health:'safety',region:'place'};
 const label=el('h3','',v1700L('categories'));
 let sel='',timer=0,web=false,resources;
 area.append(label,cats,qs);
 results.hidden=true;results.setAttribute('aria-live','polite');
 form.after(area,results);
 function submit(q){input.value=q;form.requestSubmit();}
 function question(text,fn){return v15Btn(text,fn,'v1700-question');}
 function draw(){
   qs.replaceChildren(el('h3','',v1700L('questions')));
   const ids=sel?V1700_CATS[sel]:['renew','deposit','move','wages'];
   for(const p of V172_PROBLEMS.filter(x=>ids.includes(x[0]))){
     const text=v172L(p[2]);qs.append(question(text,()=>submit(text)));
   }
   if(sel){
     const a=v15A(groups.find(x=>x[0]===sel)[2],v1700L('browse')+' →');
     a.onclick=v1401Close;qs.append(a);
   }
   if(activeLocale()==='zh-Hant')translateTraditionalDOM(qs);
 }
 function explore(){
   cats.replaceChildren();qs.replaceChildren();sel='';
   label.textContent=web?ls13T('title'):v1700L('categories');
   if(web){
     for(const k of V141_CORE){
       const a=v15A('apps-'+k,ls13GroupName(k));a.onclick=v1401Close;cats.append(a);
     }
     const a=v15A('apps',ls13T('all')+' →');a.onclick=v1401Close;qs.append(a);
     return;
   }
   for(const [k] of groups){
     const b=v15Btn('',()=>{
       sel=sel===k?'':k;
       for(const c of cats.children)c.setAttribute('aria-pressed',String(c.dataset.category===sel));
       draw();
     },'v1700-cat');
     b.dataset.category=k;b.setAttribute('aria-pressed','false');
     b.append(Folio.mark(symbols[k]),el('span','',k==='region'?v1401L('region'):v1400L(k)));
     cats.append(b);
   }
   draw();
 }
 const jump=(text,action,icon,category)=>{
   const b=question('',action);
   b.append(Folio.mark(icon),el('span','',text),el('small','',category),Folio.mark('arrow'));
   return b;
 };
 function suggest(){
   clearTimeout(timer);
   const q=input.value.trim();
   area.hidden=!!q;results.hidden=!q;results.replaceChildren();
   if(!q)return;
   if(web){
     resources??=ls13Rows();
     const term=searchNorm(q);
     const hits=resources.filter(r=>matchesResource(term,r)).sort((a,b)=>resourceRelevance(term,b)-resourceRelevance(term,a));
     results.append(el('h3','',resourceTitle+' · '+hits.length));
     for(const row of hits.slice(0,6)){
       const item=el('article','search-site'),name=el('span',''),a=link(row.url,'','front-site');
       name.append(el('strong','',row.name),el('small','',new URL(row.url).hostname));
       a.append(name,Folio.mark('arrow'));a.title=ls13Desc(row);
       const star=bookmarkButton(row.key);item.append(a,star);SiteUI.syncStar(star);
       results.append(item);
     }
     if(hits.length)results.append(question(ls13T('all')+' · '+hits.length+' →',()=>submit(q)));
     else results.append(el('p','muted',v1700L('empty')));
   }else{
     const problems=v172ProblemMatches(q),rows=searchResults(q,'all').slice(0,6);
     results.append(el('h3','',v1700L('suggestions')));
     for(const p of problems)results.append(jump(v172L(p[2]),()=>submit(v172L(p[2])),'faq',v1700L('questions')));
     for(const r of rows){
       const group=V25Search.category(r);
       results.append(jump(v25Title(r)||q,()=>{v1401Close();showEntry(r);},V25Search.icon(group),v172L(V25Search.labels[group])));
     }
     if(!problems.length&&!rows.length)results.append(el('p','muted',v1700L('empty')));
   }
   if(activeLocale()==='zh-Hant')translateTraditionalDOM(results);
 }
 function switchScope(useWeb,focus=true){
   web=useWeb;d.dataset.scope=web?'sites':'all';
   all.setAttribute('aria-pressed',String(!web));sites.setAttribute('aria-pressed',String(web));
   input.placeholder=web?ls13T('search'):v1401L('placeholder');
   input.setAttribute('aria-label',web?resourceTitle:v1401L('search'));
   explore();suggest();d.scrollTop=0;
   if(focus)input.focus();
 }
 const searchAll=form.onsubmit;
 form.onsubmit=e=>{
   if(!web)return searchAll(e);
   e.preventDefault();
   ls13Cat='all';ls13Type='all';ls13Limit=ls13Batch();ls13Q=input.value.trim();
   v1401Close();
   if(page==='apps'){
     history.replaceState(history.state,'','#apps');
     ls13Directory();requestAnimationFrame(()=>ls163Reveal('ls163-resource-results'));
   }else goWithFocus('apps');
 };
 input.oninput=()=>{
   clearTimeout(timer);results.replaceChildren();
   if(!input.value.trim())suggest();
   else timer=setTimeout(suggest,120);
 };
 const choices=()=>[...(input.value.trim()?results:area).querySelectorAll('a,button:not([data-bookmark])')];
 input.onkeydown=ev=>{
   if(!ev.isComposing&&ev.key==='ArrowDown'){
     suggest();const first=choices()[0];
     if(first){ev.preventDefault();first.focus();}
   }
 };
 for(const block of [area,results])block.onkeydown=ev=>{
   if(ev.isComposing||!['ArrowDown','ArrowUp'].includes(ev.key))return;
   const nodes=choices(),i=nodes.indexOf(ev.target);
   if(i<0)return;
   ev.preventDefault();(nodes[i+(ev.key==='ArrowDown'?1:-1)]||input).focus();
 };
 d.v1700Refresh=()=>switchScope(false,false);
 d.onclose=()=>clearTimeout(timer);
};
const v1700OpenOld=v1401Open;v1401Open=function(){const d=$('v1401-search-dialog');if(d?.open)return;v1700OpenOld();if(d?.open){if(page!=='search')$('v1401-dialog-query').value='';d.v1700Refresh?.();}};
const v1700ChromeOld=renderReleaseChrome;
renderReleaseChrome=function(){v1700ChromeOld();const f=$('site-search-form');f.hidden=true;if(page!=='home'&&f.parentElement!==document.querySelector('.portal-utilities'))document.querySelector('.portal-utilities').append(f);v1700Nav();if(page!=='my-life')v1700CenterNav();JourneySteps.roadmap();};
