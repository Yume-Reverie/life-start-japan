'use strict';
/* v1.10.1: shared information hierarchy; reuse existing nodes, state and handlers. */
const v111T=(z,j,e,k,v,m)=>v172L([z,j,e,k||e,v||e,m||e]);
const V111_LABEL={tools:()=>v111T('全部生活工具','生活ツール一覧','All life tools','생활 도구 전체','Tất cả công cụ','လူနေမှု ကိရိယာအားလုံး'),categories:()=>v111T('资源分类','リソース分類','Resource categories','자료 분류','Danh mục tài nguyên','ရင်းမြစ် အမျိုးအစား'),related:()=>v111T('相关指南与生活服务','関連ガイド・生活サービス','Related guides & services','관련 안내 및 생활 서비스','Hướng dẫn và dịch vụ liên quan','ဆက်စပ်လမ်းညွှန်နှင့် ဝန်ဆောင်မှုများ'),sections:()=>v111T('本页导航','ページ内ナビゲーション','On this page','이 페이지의 목차','Mục lục trang này','ဤစာမျက်နှာ၏ မာတိကာ'),systems:()=>v111T('制度专题','制度別ガイド','System guides','제도 안내','Hướng dẫn chế độ','စနစ်ဆိုင်ရာ လမ်းညွှန်များ')};
function v111Fold(nodes,title,open=false,kind=''){const items=Array.from(nodes).filter(Boolean);if(!items.length||!items[0].parentNode)return null;const d=el('details','v111-fold '+kind),s=el('summary','',title),b=el('div','v111-fold-body');d.open=open;d.append(s,b);items[0].before(d);for(const n of items)b.append(n);return d;}
// Reveal targets inside disclosures before applying the existing focus/scroll routine.
const v111RevealOld=ls163Reveal;ls163Reveal=function(target){const n=typeof target==='string'?document.getElementById(target):target;if(n){for(let p=n.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;if(n.matches('.v161-tool-nav')){const d=n.querySelector(':scope > details');if(d)d.open=true;}}v111RevealOld(target);};
const v111ResourceOld=ls13Directory;ls13Directory=function(){v111ResourceOld();if(page!=='apps')return;const grid=document.querySelector('#ls13-directory .ls13-category-grid');if(grid&&!grid.closest('.v111-fold'))v111Fold([grid],V111_LABEL.categories(),false,'v111-category-fold');};
function v111Jumps(root,items,anchor){const rows=items.filter(x=>x[0]&&x[1]);if(rows.length<2||!anchor)return;const nav=el('nav','v111-section-nav');nav.setAttribute('aria-label',V111_LABEL.sections());nav.append(el('span','v111-nav-label',V111_LABEL.sections()));const grid=el('div','v111-section-links');for(const [node,label] of rows){const b=el('button','v111-jump',label);b.type='button';b.sectionTarget=node;b.onclick=()=>{
  ls163Reveal(node);
  const target=node.querySelector('h2,h3')||node;
  if(!target.hasAttribute('tabindex'))target.tabIndex=-1;
  target.focus({preventScroll:true});
 };grid.append(b);}nav.append(grid);anchor.before(nav);
 const sectionCount=Array.from(root.children).slice(Array.from(root.children).indexOf(nav)+1).length;
 nav.style.setProperty('--section-count',String(Math.max(1,sectionCount)));
 const label=nav.querySelector('.v111-nav-label');
 const button=el('button','chapter-switch',label.textContent);
 button.type='button';
 const expand=open=>{
  button.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('chapter-open',open);
 };
 expand(false);
 button.onclick=()=>expand(!nav.classList.contains('chapter-open'));
 nav.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&button.offsetWidth&&nav.classList.contains('chapter-open')){
   e.preventDefault();expand(false);button.focus();
  }
 });
 nav.insertBefore(button,grid);
 grid.addEventListener('click',e=>{
  if(e.target.closest('.v111-jump')&&button.offsetWidth)expand(false);
 },true);}
function v111Sections(root){return [...root.querySelectorAll(':scope > section.v15-panel')];}
function v111Name(node){return node?.querySelector(':scope > h2')?.textContent?.trim()||'';}
/* Bulk controls only operate on the named disclosure group, never on forms or dialogs. */
function v2330DisclosureTools(root,selector,anchor,group){
 if(!root||!anchor||root.querySelector('[data-fold-group="'+group+'"]'))return;
 const bar=el('div','v2330-disclosure-tools'),status=el('span','muted');bar.dataset.foldGroup=group;status.setAttribute('role','status');
 const list=()=>[...root.querySelectorAll(selector)].filter(n=>n.isConnected&&!n.hidden&&!n.closest('[hidden]'));
 const update=()=>{const nodes=list();status.textContent=nodes.filter(n=>n.open).length+' / '+nodes.length;open.disabled=!nodes.some(n=>!n.open);close.disabled=!nodes.some(n=>n.open);};
 const open=v15Btn(v111T('展开全部','すべて開く','Expand all','모두 펼치기','Mở tất cả','အားလုံး ဖွင့်ရန်'),()=>{list().forEach(n=>n.open=true);update();});
 const close=v15Btn(v111T('收起全部','すべて閉じる','Collapse all','모두 접기','Thu gọn tất cả','အားလုံး ပိတ်ရန်'),()=>{list().forEach(n=>n.open=false);update();});
 bar.append(open,close,status);anchor.before(bar);const handlers=root.v2330FoldHandlers||(root.v2330FoldHandlers=new Map());const previous=handlers.get(group);if(previous)root.removeEventListener('toggle',previous,true);const handler=e=>{if(list().includes(e.target))update();};handlers.set(group,handler);root.addEventListener('toggle',handler,true);update();
}
function v111Rights(root){const body=root.querySelector('.v17-rights'),oldNav=root.querySelector(':scope > .v17-card-grid');if(!body||body.querySelector('.v111-fold'))return;
 // Each subject is one disclosure; original IDs and source links remain intact.
 for(const p of [...body.querySelectorAll(':scope > section')]){const label=v111Name(p);if(label){const fold=v111Fold([p],label,false,'v111-topic');if(fold){
   const key=p.id.slice('v17-right-'.length);
   const glyph={income:'wallet','resident-tax':'office',insurance:'health',labor:'work','housing-rights':'home',consumer:'safety',children:'family',residence:'card'}[key];
   const summary=fold.querySelector('summary');
   summary.replaceChildren(V27.icon(glyph),el('span','',label));
   fold.dataset.topic=key;
   p.classList.add('v111-topic-content');p.querySelector(':scope > h2')?.classList.add('v111-sr');}}}
 const title=el('h2','v111-subhead',V111_LABEL.systems());body.prepend(title);v2330DisclosureTools(body,'.v111-topic',body.querySelector('.v111-topic'),'rights');
 const tools=body.querySelector('[data-fold-group="rights"]');
 const head=el('div','journey-topic-head');
 body.prepend(head);head.append(title,tools);
 if(oldNav)oldNav.remove();const docs=root.querySelector('#v18-docs'),wage=root.querySelector('#v19-wage');const others=v111Sections(root).filter(p=>p!==docs&&p!==wage);v111Jumps(root,[[body,V111_LABEL.systems()],[docs,v111Name(docs)],...others.map(p=>[p,v111Name(p)]),[wage,v111Name(wage)]],body);
}
const taskLabels={
 budget:['wallet','月度预算|月の予算|Budget|월 예산|Ngân sách|လစဉ်ဘတ်ဂျက်'],
 schedule:['schedule','近期日程|今後の予定|Upcoming|다가오는 일정|Sắp tới|အချိန်ဇယား'],
 checklist:['safety','防灾准备|防災準備|Supplies|재해 대비|Dự phòng|ကြိုတင်ပြင်ဆင်မှု'],
 card:['card','求助卡|緊急カード|Help card|긴급 카드|Thẻ khẩn cấp|အရေးပေါ်ကတ်'],
 review:['clock','定期复查|定期点検|Review|정기 점검|Kiểm tra|ပြန်စစ်ရန်'],
 income:['wallet','所得税|所得税|Income tax|소득세|Thuế thu nhập|ဝင်ငွေခွန်'],
 pension:['office','国民年金|国民年金|Pension|국민연금|Lương hưu|ပင်စင်'],
 insurance:['health','社会保险|社会保険|Insurance|사회보험|Bảo hiểm|လူမှုအာမခံ'],
 resident:['home','住民税|住民税|Resident tax|주민세|Thuế cư trú|နေထိုင်ခွန်'],
 wage:['work','最低工资|最低賃金|Min. wage|최저임금|Lương tối thiểu|အနည်းဆုံးလုပ်ခ'],
 history:['book','历年数据|過去の資料|Past rates|연도별 자료|Theo năm|နှစ်အလိုက်']
};
function taskDesk(root,items){
 const rows=items.filter(([,node])=>node);
 if(rows.length<2||root.querySelector('.task-desk'))return;
 const desk=el('div','task-desk'),nav=el('div','task-choices');
 desk.dataset.count=rows.length;
 nav.setAttribute('role','group');
 nav.setAttribute('aria-label',V111_LABEL.sections());
 rows[0][1].before(desk);desk.append(nav);
 let active;
 const previous=SiteUI.panelState(desk,()=>({task:active}));
 function show(key){
  active=key;
  rows.forEach(([id,node],i)=>{
   const selected=id===key;
   node.hidden=!selected;
   nav.children[i].setAttribute('aria-pressed',String(selected));
  });
 }
 for(const [id,node] of rows){
  const [icon,title]=taskLabels[id],button=el('button','task-choice');
  node.id||='task-'+id;
  node.classList.add('task-sheet');
  button.type='button';
  button.append(V27.icon(icon),el('span','',v26L(title)));
  button.setAttribute('aria-controls',node.id);
  button.onclick=()=>show(id);
  nav.append(button);desk.append(node);
 }
 const sheets=new Map(rows);
 const kit=sheets.get('checklist'),card=sheets.get('card');
 if(kit&&card){
  const open=(key,focus)=>{
   show(key);
   focus.focus({preventScroll:true});
   focus.scrollIntoView({block:'center',behavior:'instant'});
  };
  const edit=v15Btn(v26L('填写避难地点与联系人|避難先・連絡先を編集|Edit shelter & contact|대피소와 연락처 편집|Sửa nơi sơ tán và liên hệ|ခိုလှုံရာနှင့် ဆက်သွယ်ရန် ပြင်ဆင်ပါ'),()=>{
   open('checklist',kit.querySelector('.v2310-kit-fields input'));
  });
  const preview=v15Btn(v26L(taskLabels.card[1])+' →',()=>open('card',edit));
  kit.querySelector('.v2300-actions').append(preview);
  const actions=el('div','v2300-actions');
  actions.append(edit,card.querySelector('button'));
  card.append(actions);
 }
 show(rows.find(([id])=>id===previous?.task)?.[0]||rows[0][0]);
}
function v111Personal(root){
 if(page!=='smart-life')return;
 taskDesk(root,[['budget',root.querySelector('.v2310-budget-panel')],['schedule',root.querySelector('.v18-schedule')],
   ['checklist',root.querySelector('.v2310-kit-panel')],['card',root.querySelector('.v2310-print-panel')]]);
}
function v111Tax(root){
 if(root.querySelector('.task-desk'))return;
 const panels=v111Sections(root);
 if(!panels.length)return;
 const items=panels.map(node=>[node.dataset.calculator||({'v19-wage':'wage','v110-history':'history'})[node.id],node]).filter(([id])=>id);
 for(const [,node] of items){
  const fields=node.querySelectorAll(':scope > label');
  if(fields.length){
   const body=el('div','estimate-fields');
   fields[0].before(body);body.append(...fields);
  }
  const links=node.querySelectorAll(':scope > a');
  if(links.length){
   const foot=el('div','estimate-sources');
   foot.append(...links);node.append(foot);
  }
 }
 taskDesk(root,items);
 const links=root.querySelector(':scope > .v17-links');
 if(links)SiteUI.jumpList(links);
}
function v111Guide(root){if(!root)return;const panels=v111Sections(root);if(panels.length>2&&!root.querySelector('.v111-section-nav'))v111Jumps(root,panels.map(p=>[p,v111Name(p)]),panels[0]);}
function v111Auxiliary(){if(page==='guide'){const slot=$('career-entry-slot');if(slot&&!slot.querySelector(':scope > .v111-fold'))v111Fold([...slot.children],V111_LABEL.related(),false,'v111-guide-extras');}if(page==='planner'){const planner=$('planner');if(!planner)return;for(const fold of planner.querySelectorAll(':scope > .v111-guide-extras'))if(!fold.querySelector('.v15-hub'))fold.remove();const hub=planner.querySelector(':scope > .v15-hub');if(hub)v111Fold([hub],V111_LABEL.related(),false,'v111-guide-extras');}}
function v111Enhance(){const root=$('v15-page');if(root&&!root.hidden){if(page==='life-rights')v111Rights(root);if(['my-life','smart-life'].includes(page))v111Personal(root);if(page==='tax-tools')v111Tax(root);if(page==='knowledge'&&location.hash.startsWith('#knowledge-'))v111Guide(root);
 if(page==='money-tools'){const grid=root.querySelector(':scope > .v15-grid');grid?.classList.add('v111-jobs');}
 if(page==='local-life'){const directory=root.querySelector('.v110-directory');if(directory&&!directory.closest('.v111-fold')){const name=v111Name(directory);if(name)v111Fold([directory],name,false,'v111-secondary');}const shelter=[...root.querySelectorAll(':scope > section.v18-panel')].find(p=>p.querySelector('input[type=file]'));if(shelter&&!shelter.closest('.v111-fold')){const name=v111Name(shelter);if(name)v111Fold([shelter],name,false,'v111-secondary');}}
 // Existing direct-tool content retains the original heading for assistive technology.
 if(root.querySelector('#ls163-v15-content'))root.querySelector(':scope > h1')?.classList.add('v111-sr');
 }v111Auxiliary();if(page==='support-0'){const r=$('support-page'),entry=r?.querySelector(':scope > .v17-local-entry'),hero=r?.querySelector(':scope > .support-hero');if(entry&&hero)hero.after(entry);}}
// Keep long reference pages usable without removing any searchable entries.
function v111LongPages(){let root=null,items=[];if(page.startsWith('career-')){root=$('career-page');items=[...root.querySelectorAll(':scope > section')];}else if(page==='housing-guide'){root=$('housing-page');items=[...root.querySelectorAll(':scope > .housing-layout,:scope > section')];}else if(['schools','privacy-policy','disclaimer'].includes(page)){root=$('project-page')?.querySelector('.project-body');items=root?[...root.querySelectorAll(':scope > section')]:[];}if(!root||root.querySelector(':scope > .v111-section-nav'))return;const rows=items.map(n=>[n,n.querySelector('h2,h3')?.textContent.trim()]);if(rows.filter(x=>x[1]).length>=3)v111Jumps(root,rows,items[0]);}
const v111SceneOld=renderScenes;
renderScenes=function(){
 v111SceneOld();
 const root=$('phrase-page'),input=root.querySelector('.word-search');
 function fold(){
  const cards=[...root.querySelectorAll('.scene-card')];
  for(const card of cards){
   if(card.querySelector('.v111-scene-fold'))continue;
   const top=card.querySelector('.result-top');
   const d=v111Fold([...card.children].filter(n=>n!==top),'',!!input.value.trim(),'v111-scene-fold');
   if(!d)continue;
   d.querySelector('summary').append(top.querySelector('h3'));
   card.append(top.querySelector('.bookmark-btn'));
   top.remove();
  }
  root.querySelector('[data-fold-group="scenes"]')?.remove();
  v2330DisclosureTools(root,'.v111-scene-fold',cards[0],'scenes');
 }
 fold();
 input?.addEventListener('input',fold);
};
const v111ShowOld=showEntry;showEntry=function(r){if(r.kind==='scene'){sceneQuery='';goWithFocus('phrases',()=>{const n=$('scene-'+r.id);const d=n?.querySelector('.v111-scene-fold');if(d)d.open=true;ls163Reveal(n);});return;}return v111ShowOld(r);};

const v111RenderOld=v15Render;v15Render=function(){v111RenderOld();v111Enhance();};
const v111ChromeOld=renderReleaseChrome;renderReleaseChrome=function(){v111ChromeOld();v111Enhance();v111LongPages();};
