'use strict';
// Design-only layer. Reuses existing routing, task data, locale and storage.
const D2_TEXT={
 zh:['在日本，开启新的生活。','生活手续、留学与日常实用信息。','探索生活','按自己的情况规划来日与生活','41项手续与生活指南','常用功能','推荐指南','查看全部','遇到困难？','就医、求助与避难信息','医疗与咨询','防灾指南','日本生活指南','行政手续','住房与生活','留学与升学','工作与打工','情景日语','生活工具','生活辞典','实用资源','快捷导航'],
 'zh-Hant':['在日本，開啟新的生活。','生活手續、留學與日常實用資訊。','探索生活','依自己的情況規劃赴日與生活','41項手續與生活指南','常用功能','推薦指南','查看全部','遇到困難？','醫療、生活諮詢與防災指南','醫療與諮詢','防災指南','日本生活指南','行政手續','住房與生活','留學與升學','工作與打工','情境日語','生活工具','生活辭典','實用資源','快捷導覽'],
 ja:['日本で、新しい暮らしを。','生活の手続き、留学、日常の情報をひとつに。','暮らしを知る','自分の状況に合った準備を進める','41件の手続き・生活ガイド','よく使う機能','おすすめガイド','すべて見る','困ったときは','医療・生活相談・防災の案内','医療・相談','防災ガイド','日本の生活ガイド','行政手続き','住まい・生活','留学・進学','仕事・アルバイト','場面別日本語','便利ツール','生活用語','アプリ・サイト','クイックナビ'],
 en:['A new life in Japan starts here.','Practical guidance for daily life, procedures and study.','Explore life in Japan','Plan your next steps at your own pace','41 guides to procedures and daily life','Quick access','Recommended guides','View all','Need help?','Health, everyday support and disaster information','Health & advice','Disaster guide','Life in Japan guide','Procedures','Housing & living','Study & education','Work & jobs','Practical Japanese','Life tools','Dictionary','Resources','Quick navigation'],
 ko:['일본에서 새로운 생활을 시작하세요.','생활 절차, 유학과 일상 정보를 한곳에서.','생활 정보 보기','나의 상황에 맞춰 준비하기','41개 절차 및 생활 안내','자주 쓰는 기능','추천 가이드','전체 보기','도움이 필요하신가요?','의료, 생활 상담 및 재난 안내','의료·상담','재난 안내','일본 생활 가이드','행정 절차','주거·생활','유학·진학','일·아르바이트','상황별 일본어','생활 도구','생활 용어','유용한 자료','빠른 이동'],
 vi:['Bắt đầu cuộc sống mới tại Nhật Bản.','Thủ tục, du học và thông tin thiết thực hằng ngày.','Khám phá cuộc sống','Lập kế hoạch phù hợp với hoàn cảnh của bạn','41 hướng dẫn thủ tục và sinh hoạt','Truy cập nhanh','Hướng dẫn đề xuất','Xem tất cả','Bạn cần trợ giúp?','Y tế, tư vấn cuộc sống và phòng chống thiên tai','Y tế và tư vấn','Phòng chống thiên tai','Hướng dẫn sống tại Nhật','Thủ tục','Nhà ở và sinh hoạt','Du học và học tập','Việc làm','Tiếng Nhật thực tế','Công cụ','Từ điển','Tài nguyên','Điều hướng nhanh'],
 my:['ဂျပန်တွင် ဘဝသစ် စတင်လိုက်ပါ။','နေ့စဉ်နေထိုင်မှု၊ လုပ်ထုံးလုပ်နည်းနှင့် ပညာသင်ကြားရေး အချက်အလက်များ။','နေထိုင်မှု လေ့လာရန်','မိမိအခြေအနေအလိုက် အစီအစဉ်ဆွဲပါ','လုပ်ထုံးလုပ်နည်းနှင့် နေထိုင်မှုလမ်းညွှန် ၄၁ ခု','အမြန်သုံးရန်','အကြံပြု လမ်းညွှန်များ','အားလုံးကြည့်ရန်','အကူအညီ လိုပါသလား။','ကျန်းမာရေး၊ နေထိုင်မှု အကြံပေးနှင့် ဘေးအန္တရာယ် လမ်းညွှန်','ကျန်းမာရေးနှင့် အကြံပေး','ဘေးအန္တရာယ် လမ်းညွှန်','ဂျပန် နေထိုင်မှု လမ်းညွှန်','လုပ်ထုံးလုပ်နည်း','အိမ်ရာနှင့် နေထိုင်မှု','ပညာသင်ကြားရေး','အလုပ်အကိုင်','လက်တွေ့သုံး ဂျပန်စကား','အသုံးဝင် ကိရိယာ','အဘိဓာန်','အသုံးဝင် အရင်းအမြစ်','အမြန်သွားရန်']
};
function d2t(i){return (D2_TEXT[activeLocale()]||D2_TEXT.en)[i];}
const D2_ICONS={admin:'<rect x="4" y="7" width="6" height="14" rx="1"/><path d="M10 21h10V3h-8v4M14 7h2m-2 4h2m-2 4h2M7 11v1m0 3v1"/>',housing:LS_ICONS.home,study:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 3v5c4 4 8 4 12 0v-5m4-3v7"/>',work:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V4h8v3M3 13h18m-11 0v2h4v-2"/>',help:'<path d="M12 21S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13Z"/><path d="M12 9v6m-3-3h6"/>'};
function d2Icon(id){const n=lsIcon(id,'d2-icon');if(D2_ICONS[id])n.firstChild.innerHTML=D2_ICONS[id];return n;}
function renderDesignChrome(){const dock=$('mobile-dock');dock.setAttribute('aria-label',d2t(21));const search=$('site-search-form');const slot=$('hero-search-slot');if(page==='home'){if(search.parentElement!==slot)slot.append(search);}else if(search.parentElement!==document.querySelector('.portal-utilities'))document.querySelector('.portal-utilities').append(search);}
function renderDesignHero(){if(page!=='home')return;$('hero-title').textContent=d2t(0);$('hero-description').textContent=d2t(1);$('start-link').textContent=d2t(2)+' →';$('tools-jump').hidden=true;}
function d2Task(id){return TASKS.find(x=>x.id===id);}
function d2OpenTask(id){const item=portalIndex().find(r=>r.key==='task:'+id);if(item)showEntry(item);}
function d2Action(target,isTask){const a=el('a');a.href='#'+(isTask?'guide':target);if(isTask)a.addEventListener('click',e=>{e.preventDefault();d2OpenTask(target);});return a;}
function d2Head(title,all){const h=el('div','d2-section-head');h.append(el('h2','',title));if(all){const a=el('a','d2-all',d2t(7)+' →');a.href='#guide';h.append(a);}return h;}
const D2_TOPICS={admin:{title:13,ids:['address','card','insurance','pension','gakutoku','mynumber','renew','cardfollow','lostcard','schoolchange','reentry']},housing:{title:14,ids:['housing','rentcontract','electric','gas','water','internet','moving','rules','phone','bank','commute','bicycle','payment','disaster','hospital']},study:{title:15,ids:['school','attendance','scholarship','exam','tests','status','withdrawal','visa']},work:{title:16,ids:['work','workcontract','tax','job','status']}};
let d2Topic=null;
function renderDesignTopic(){const root=$('search-page'),topic=D2_TOPICS[d2Topic];const rows=portalIndex().filter(r=>r.kind==='task'&&topic.ids.includes(r.id));const grid=el('div','result-grid');grid.append(...rows.map(resultCard));const back=el('a','d2-all',d2t(7)+' →');back.href='#guide';root.replaceChildren(el('h2','',d2t(topic.title)),back,grid);if(d2Topic==='work')root.insertBefore(careerLinks(),grid);if(d2Topic==='housing'){root.insertBefore(housingCard(),grid);const resources=el('section','career-section');resources.append(el('h2','',housingCopy().resources),housingResourceGrid());root.append(resources);}}
function renderDesignHome(){const root=$('home-links');const major=el('div','d2-major-grid');for(const [id,n,desc] of [['planner',1,3],['guide',2,4]]){const a=d2Action(id,false);a.className='d2-major '+id;const b=el('div','d2-major-text');b.append(el('h2','',id==='planner'?loc('我的路线图','マイ計画'):d2t(12)),el('p','',d2t(desc)));a.append(d2Icon(id),b,el('span','d2-chevron','→'));major.append(a);}
const quick=el('section','d2-quick');quick.append(d2Head(d2t(5)));
const grid=el('div','d2-quick-grid');
for(const [icon,idx] of [['admin',13],['housing',14],['study',15],['work',16]]){
 const a=el('a','d2-quick-link '+icon);a.href='#search';
 a.addEventListener('click',e=>{e.preventDefault();d2Topic=icon;siteQuery='';$('site-search').value='';siteFilter='task';navigate('search');});
 a.append(d2Icon(icon),el('span','',d2t(idx)));grid.append(a);
}
for(const [route,icon,label] of [['language-learning','words',v1700L('language')],['knowledge','apps',v172L(['生活知识','生活ガイド','Life guides','생활 정보','Kiến thức đời sống','နေထိုင်မှု လမ်းညွှန်'])]]){
 const a=v15A(route,'');a.className='d2-quick-link '+icon;
 a.append(d2Icon(route==='knowledge'?'knowledge':icon),el('span','',label));grid.append(a);
}
quick.append(grid);
const help=el('section','d2-help');const copy=el('div');copy.append(el('h2','',d2t(8)),el('p','',d2t(9)));const buttons=el('div','d2-help-links');for(const [id,i] of [['health',10],['disaster',11]]){const a=d2Action(id,true);a.textContent=d2t(i)+' →';buttons.append(a);}help.append(d2Icon('help'),copy,buttons);$('d2-major-slot').replaceChildren(major);root.replaceChildren(quick,help);}

// Interior pages share the homepage's icon language, with a low-contrast tinted header.
function renderDesignInterior(){
 const head=$('page-heading'); head.replaceChildren();head.className='inner-hero';head.hidden=true;
 document.querySelectorAll('.inner-heading-repeat').forEach(n=>n.classList.remove('inner-heading-repeat'));
 if(page==='home'||PROJECT_PAGES.some(x=>x[0]===page))return;
 const nav=PAGES.find(x=>x[0]===page);const selectors={planner:'#planner-title',tools:'#tools-title',words:'#tools-title',phrases:'#phrase-page > h2',apps:'#apps-title',favorites:'#saved-page > h2'};
 const existing=selectors[page]?document.querySelector(selectors[page]):null;
 const label=existing?.textContent|| (page==='guide'?d2t(12):page==='search'?loc('全站搜索','サイト内検索'):nav?loc(nav[1],nav[2]):'');
 if(!label)return; if(existing)existing.classList.add('inner-heading-repeat');
 const copy=el('div','inner-hero-copy');const title=el('h1','',label);copy.append(title);
 // Do not repeat body copy, or hide the topic/search heading (which changes dynamically).
 head.append(d2Icon(page==='search'?'guide':page),copy);head.hidden=false;
}
