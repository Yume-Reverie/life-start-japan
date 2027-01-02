'use strict';
/* Focus the selected content only on deliberate navigation, never on typing or re-render. */
function ls163Reveal(target){const node=typeof target==='string'?document.getElementById(target):target;if(!node||!node.isConnected||!node.getClientRects().length)return;const header=document.querySelector('header'),style=header&&getComputedStyle(header);const inset=style&&['sticky','fixed'].includes(style.position)?Math.max(0,header.getBoundingClientRect().bottom):0;const y=node.getBoundingClientRect().top+window.scrollY-inset-12; if(!node.hasAttribute('tabindex'))node.tabIndex=-1;node.focus({preventScroll:true});window.scrollTo({top:Math.max(0,y),left:0,behavior:'instant'});}
function ls163ToolTitle(nav){
 const summary=nav.querySelector(':scope > details > summary');
 if(summary&&['money-tools','date-tools','address-tools','document-tools','width-tools','tax-tools','waste-tools'].includes(page)){
  const label=el('span','',summary.textContent);
  summary.parentElement.id='ls163-v15-content';
  summary.classList.add('tool-title');
  summary.replaceChildren(el('h2','',v15ItemLabel(page)),label);
  return;
 }
 const h=el('div','ls163-tool-head');h.id='ls163-v15-content';h.append(el('h2','',v15ItemLabel(page)),ls163Back(nav));nav.after(h);
}
function ls163Back(target){const b=el('button','ls163-directory-back',ls13Label('工具目录 ↑','ツール一覧 ↑','Tool directory ↑'));b.type='button';b.onclick=()=>ls163Reveal(target);return b;}
const ls163OldChrome=renderReleaseChrome;renderReleaseChrome=function(){ls163OldChrome();
 if(page==='tools'){const root=$('tools-content');const nav=$('life-tools').querySelector('.v161-tool-nav');if(nav&&!root.querySelector('.ls163-tool-head')){const h=el('div','ls163-tool-head');const row=V161_PRIMARY.find(t=>t[0]===toolState.tab);if(row){
   const glyph={wifi:'wifi',budget:'wallet',rent:'home',work:'work',deadline:'schedule',han:'book',name:'card'}[row[0]];
   const title=el('h2',''),name=row[0]==='wifi'?Wifi.title():row[0]==='name'?hanT(1):ls13Label(...row.slice(1));
   const heading=['work','deadline'].includes(row[0])&&root.querySelector(':scope > h3');
   title.append(V27.icon(glyph),el('span','',heading?heading.textContent:name));h.append(title);
   if(heading)heading.hidden=true;
   const bookmark=root.querySelector('.tool-bookmark-bar');
   if(bookmark)h.append(bookmark);
   h.append(ls163Back(nav));
 }root.prepend(h);}}
 if(page==='extra-tools'){const nav=$('extra-tools-page').querySelector('.v161-tool-nav');for(const panel of $('extra-tools-page').querySelectorAll('.ls13-tool:not([hidden])'))if(nav&&!panel.querySelector('.ls163-directory-back'))panel.prepend(ls163Back(nav));}
 if(['money-tools','date-tools','address-tools','document-tools','waste-tools'].includes(page)){const root=$('v15-page'),nav=root.querySelector('.v161-tool-nav');if(nav){ls163ToolTitle(nav);}}
 const share=$('ls162-share');if(share){const button=share.querySelector('button'),landing=share.querySelector('a');if(button&&landing){button.className='ls163-footer-action';landing.className='ls163-footer-action';const divider=el('span','ls163-footer-divider','·');divider.setAttribute('aria-hidden','true');button.after(divider);}}
};
// Only standalone launches; no install prompt, no network dependency or blocking of browser visitors.
if(typeof window!=='undefined'&&typeof document!=='undefined'){
 if((window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const splash=document.createElement('div');splash.className='ls163-splash';splash.setAttribute('aria-hidden','true');splash.innerHTML='<img src="assets/pwa-192.png" alt="" width="68" height="68"><span>LifeStart Japan</span>';document.body.append(splash);
  setTimeout(()=>splash.remove(),700);window.addEventListener('pagehide',()=>splash.remove(),{once:true});
 }
}
