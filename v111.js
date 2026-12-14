'use strict';
/* v1.10.1: shared information hierarchy; reuse existing nodes, state and handlers. */
const v111T=(z,j,e,k,v,m)=>v172L([z,j,e,k||e,v||e,m||e]);
const V111_LABEL={tools:()=>v111T('全部生活工具','生活ツール一覧','All life tools','생활 도구 전체','Tất cả công cụ','လူနေမှု ကိရိယာအားလုံး'),categories:()=>v111T('资源分类','リソース分類','Resource categories','자료 분류','Danh mục tài nguyên','ရင်းမြစ် အမျိုးအစား'),related:()=>v111T('相关指南与生活服务','関連ガイド・生活サービス','Related guides & services','관련 안내 및 생활 서비스','Hướng dẫn và dịch vụ liên quan','ဆက်စပ်လမ်းညွှန်နှင့် ဝန်ဆောင်မှုများ'),sections:()=>v111T('本页导航','ページ内ナビゲーション','On this page','이 페이지의 목차','Mục lục trang này','ဤစာမျက်နှာ၏ မာတိကာ'),systems:()=>v111T('制度专题','制度別ガイド','System guides','제도 안내','Hướng dẫn chế độ','စနစ်ဆိုင်ရာ လမ်းညွှန်များ')};
function v111Fold(nodes,title,open=false,kind=''){const items=Array.from(nodes).filter(Boolean);if(!items.length||!items[0].parentNode)return null;const d=el('details','v111-fold '+kind),s=el('summary','',title),b=el('div','v111-fold-body');d.open=open;d.append(s,b);items[0].before(d);for(const n of items)b.append(n);return d;}
// Reveal targets inside disclosures before applying the existing focus/scroll routine.
const v111RevealOld=ls163Reveal;ls163Reveal=function(target){const n=typeof target==='string'?document.getElementById(target):target;if(n){for(let p=n.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;if(n.matches('.v161-tool-nav')){const d=n.querySelector(':scope > details');if(d)d.open=true;}}v111RevealOld(target);};
const v111ToolNavOld=v161ToolNav;v161ToolNav=function(){const nav=v111ToolNavOld();const groups=[...nav.querySelectorAll('.v161-tool-grid')];const move=(id,i)=>{const a=nav.querySelector(`a[href="#${id}"]`);if(a&&groups[i])groups[i].append(a);};move('address-tools',1);move('date-tools',1);move('width-tools',1);move('tax-tools',0);move('money-tools',0);move('document-tools',2);move('waste-tools',2);
 // These destinations belong to the service hub, not the calculator directory.
 for(const id of ['life-events','local-life','life-rights','smart-life'])nav.querySelector(`a[href="#${id}"]`)?.remove();
 const sections=[...nav.children];const raw=location.hash.slice(1);v111Fold(sections,V111_LABEL.tools(),raw==='tools'||raw==='extra-tools','v111-tool-fold');return nav;};
const v111ResourceOld=ls13Directory;ls13Directory=function(){v111ResourceOld();if(page!=='apps')return;const grid=document.querySelector('#ls13-directory .ls13-category-grid');if(grid&&!grid.closest('.v111-fold'))v111Fold([grid],V111_LABEL.categories(),ls13Cat==='all','v111-category-fold');};
function v111Jumps(root,items,anchor){const rows=items.filter(x=>x[0]&&x[1]);if(rows.length<2||!anchor)return;const nav=el('nav','v111-section-nav');nav.setAttribute('aria-label',V111_LABEL.sections());nav.append(el('span','v111-nav-label',V111_LABEL.sections()));const grid=el('div','v111-section-links');for(const [node,label] of rows){const b=el('button','v111-jump',label);b.type='button';b.sectionTarget=node;b.onclick=()=>ls163Reveal(node);grid.append(b);}nav.append(grid);anchor.before(nav);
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
 for(const p of [...body.querySelectorAll(':scope > section')]){const label=v111Name(p);if(label){const fold=v111Fold([p],label,false,'v111-topic');if(fold){p.classList.add('v111-topic-content');p.querySelector(':scope > h2')?.classList.add('v111-sr');}}}
 const title=el('h2','v111-subhead',V111_LABEL.systems());body.prepend(title);v2330DisclosureTools(body,'.v111-topic',body.querySelector('.v111-topic'),'rights');if(oldNav)oldNav.remove();const docs=root.querySelector('#v18-docs'),wage=root.querySelector('#v19-wage');const others=v111Sections(root).filter(p=>p!==docs&&p!==wage);v111Jumps(root,[[body,V111_LABEL.systems()],[docs,v111Name(docs)],...others.map(p=>[p,v111Name(p)]),[wage,v111Name(wage)]],body);
}
function v111Personal(root){if(page==='my-life')return;const panels=v111Sections(root);if(!panels.length||root.querySelector('.v111-section-nav'))return;if(page==='my-life'){const extension=root.querySelector(':scope > .v15-metrics + .v15-panel');if(extension&&extension.querySelector('.v17-links')){root.append(extension);v111Fold([extension],V111_LABEL.related(),false,'v111-secondary');}}
 const primary=v111Sections(root);v111Jumps(root,primary.map(p=>[p,v111Name(p)]),primary[0]);}
function v111Tax(root){const panels=v111Sections(root);if(panels.length<2||root.querySelector('.v111-section-nav'))return;v111Jumps(root,panels.map(p=>[p,v111Name(p)]),panels[0]);const calculators=panels.filter(p=>p.classList.contains('v18-panel')&&!p.id);if(calculators.length>=2){const g=el('div','v111-calculator-grid');calculators[0].before(g);for(const p of calculators)g.append(p);}}
function v111Guide(root){if(!root)return;const panels=v111Sections(root);if(panels.length>2&&!root.querySelector('.v111-section-nav'))v111Jumps(root,panels.map(p=>[p,v111Name(p)]),panels[0]);}
function v111Auxiliary(){if(page==='guide'){const slot=$('career-entry-slot');if(slot&&!slot.querySelector(':scope > .v111-fold'))v111Fold([...slot.children],V111_LABEL.related(),false,'v111-guide-extras');}if(page==='planner'){const planner=$('planner');if(!planner)return;for(const fold of planner.querySelectorAll(':scope > .v111-guide-extras'))if(!fold.querySelector('.v15-hub'))fold.remove();const hub=planner.querySelector(':scope > .v15-hub');if(hub)v111Fold([hub],V111_LABEL.related(),false,'v111-guide-extras');}}
function v111Enhance(){const root=$('v15-page');if(root&&!root.hidden){if(page==='life-rights')v111Rights(root);if(['my-life','smart-life'].includes(page))v111Personal(root);if(page==='tax-tools')v111Tax(root);if(page==='knowledge'&&location.hash.startsWith('#knowledge-'))v111Guide(root);
 if(page==='money-tools'){const grid=root.querySelector(':scope > .v15-grid');grid?.classList.add('v111-jobs');}
 if(page==='local-life'){const directory=root.querySelector('.v110-directory');if(directory&&!directory.closest('.v111-fold')){const name=v111Name(directory);if(name)v111Fold([directory],name,false,'v111-secondary');}const shelter=[...root.querySelectorAll(':scope > section.v18-panel')].find(p=>p.querySelector('input[type=file]'));if(shelter&&!shelter.closest('.v111-fold')){const name=v111Name(shelter);if(name)v111Fold([shelter],name,false,'v111-secondary');}}
 // Existing direct-tool content retains the original heading for assistive technology.
 if(root.querySelector('#ls163-v15-content'))root.querySelector(':scope > h1')?.classList.add('v111-sr');
 }v111Auxiliary();if(page==='support-0'){const r=$('support-page'),entry=r?.querySelector(':scope > .v17-local-entry'),hero=r?.querySelector(':scope > .support-hero');if(entry&&hero)hero.after(entry);}}
// Keep long reference pages usable without removing any searchable entries.
function v111LongPages(){let root=null,items=[];if(page.startsWith('career-')){root=$('career-page');items=[...root.querySelectorAll(':scope > section')];}else if(page==='housing-guide'){root=$('housing-page');items=[...root.querySelectorAll(':scope > .housing-layout,:scope > section')];}else if(['about','schools','privacy-policy','disclaimer'].includes(page)){root=$('project-page')?.querySelector('.project-body');items=root?[...root.querySelectorAll(':scope > section')]:[];}if(!root||root.querySelector(':scope > .v111-section-nav'))return;const rows=items.map(n=>[n,n.querySelector('h2,h3')?.textContent.trim()]);if(rows.filter(x=>x[1]).length>=3)v111Jumps(root,rows,items[0]);}
const v111SceneOld=renderScenes;renderScenes=function(){v111SceneOld();const root=$('phrase-page'),input=root.querySelector('.word-search');function fold(){const cards=[...root.querySelectorAll('.scene-card')];for(const card of cards){if(card.querySelector('.v111-scene-fold'))continue;const content=[...card.children].filter(n=>!n.matches('.result-top'));v111Fold(content,v111T('查看对话','会話を見る','View dialogue','대화 보기','Xem hội thoại','စကားပြော ကြည့်ရန်'),!!input.value.trim(),'v111-scene-fold');}root.querySelector('[data-fold-group="scenes"]')?.remove();v2330DisclosureTools(root,'.v111-scene-fold',cards[0],'scenes');}fold();input?.addEventListener('input',fold);};
const v111ShowOld=showEntry;showEntry=function(r){if(r.kind==='scene'){sceneQuery='';goWithFocus('phrases',()=>{const n=$('scene-'+r.id);const d=n?.querySelector('.v111-scene-fold');if(d)d.open=true;ls163Reveal(n);});return;}return v111ShowOld(r);};
const v111WordOld=renderWords;renderWords=function(root){v111WordOld(root);const grid=root.querySelector('.word-grid'),search=root.querySelector('.word-search'),category=root.querySelector('.word-category');if(!grid)return;const actions=el('div','v111-word-actions'),status=el('p','muted');status.setAttribute('role','status');const more=el('button','secondary'),all=el('button','secondary');more.type=all.type='button';more.textContent=v111T('显示更多','もっと表示','Show more','더 보기','Xem thêm','ပိုမိုပြသရန်');all.textContent=v111T('显示全部','すべて表示','Show all','모두 보기','Xem tất cả','အားလုံး ပြသရန်');let limit=24;function draw(){const cards=[...grid.querySelectorAll('.word-card')];cards.forEach((c,i)=>c.hidden=i>=limit);status.textContent=cards.length?`${Math.min(limit,cards.length)} / ${cards.length}`:'';actions.hidden=cards.length<=limit;}more.onclick=()=>{const first=grid.querySelectorAll('.word-card')[limit];limit+=24;draw();if(first)ls163Reveal(first);};all.onclick=()=>{limit=Infinity;draw();};function reset(){limit=24;draw();}search?.addEventListener('input',reset);category?.addEventListener('change',reset);actions.append(status,more,all);grid.after(actions);draw();};
const v111RenderOld=v15Render;v15Render=function(){v111RenderOld();v111Enhance();};
const v111ChromeOld=renderReleaseChrome;renderReleaseChrome=function(){v111ChromeOld();v111Enhance();v111LongPages();};

// v1.12.1: relocate the existing reading control; preserve its ID, listener and saved value.
function v1121ArrangeReading(){
  if(typeof window==='undefined'||typeof window.matchMedia!=='function')return;
  const select=$('reading-mode'),reading=select?.closest('.reading-controls');
  const controls=document.querySelector('header .languages'),utilities=document.querySelector('header .portal-utilities'),locale=$('locale-select');
  if(!reading||!controls||!utilities||!locale)return;
  // The narrow header owns placement below 761px, including direct desktop-to-phone resizes.
  if(controls.closest('header')?.classList.contains('v2020-mobile-header'))return;
  if(window.matchMedia('(min-width: 1000px)').matches){
    if(reading.parentElement!==controls||reading.nextElementSibling!==locale)controls.insertBefore(reading,locale);
  }else if(reading.parentElement!==utilities)utilities.prepend(reading);
}
const v1121OldChrome=renderReleaseChrome;
renderReleaseChrome=function(){v1121OldChrome();v1121ArrangeReading();};
if(typeof window!=='undefined'&&typeof window.matchMedia==='function'){
  const v1121Wide=window.matchMedia('(min-width: 1000px)');
  if(v1121Wide.addEventListener)v1121Wide.addEventListener('change',v1121ArrangeReading);
  else if(v1121Wide.addListener)v1121Wide.addListener(v1121ArrangeReading);
}
