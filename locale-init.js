/* Language selection before first render; URL override does not erase a saved choice. */
(function(g){
 const key='study-start-japan-v01',codes=['zh','zh-Hant','ja','en','ko','vi','my'];
 function match(value){const s=String(value||'').trim().replace(/_/g,'-').toLowerCase();if(!s)return null;if(/^zh(?:-|$)/.test(s)){if(/(?:^|-)hant(?:-|$)/.test(s))return 'zh-Hant';if(/(?:^|-)hans(?:-|$)/.test(s))return 'zh';return /(?:^|-)(tw|hk|mo)(?:-|$)/.test(s)?'zh-Hant':'zh';}const b=s.split('-')[0];return codes.includes(b)?b:null;}
 function choose(query,saved,languages){return match(query)||(codes.includes(saved?.locale)?saved.locale:null)||(['zh','ja'].includes(saved?.lang)?saved.lang:null)||Array.from(languages||[]).map(match).find(Boolean)||'en';}
 g.LSJLocale={match,choose,html:c=>c==='zh'?'zh-CN':c};
 if(typeof document==='undefined')return;
 let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
 const homeLang=document.querySelector('base')?.dataset.locale;
 // A language-specific URL overrides local preferences for this visit only.
 const q=match(new URL(location.href).searchParams.get('lang'))||homeLang;
 if(homeLang){
  // <base> points at the asset root. Keep fragment links on the current document.
  const resolveFragment=event=>{
   const a=event.target.closest?.('a[href^="#"]');
   if(!a||event.defaultPrevented||a.hasAttribute('download'))return;
   // Use native navigation, including skip links and opening a route in a new tab.
   const fragment=a.getAttribute('href');
   const target=new URL(fragment,location.href).href;
   a.href=target;
   setTimeout(()=>{if(a.getAttribute('href')===target)a.setAttribute('href',fragment);},0);
  };
  window.addEventListener('click',resolveFragment);
  window.addEventListener('auxclick',resolveFragment);
 }
 const locale=choose(q,saved,[...(navigator.languages||[]),navigator.language]);g.LSJInitialLocale=locale;g.LSJLocaleOverride=match(q);g.LSJSavedLocale=codes.includes(saved.locale)?saved.locale:(['zh','ja'].includes(saved.lang)?saved.lang:null);document.documentElement.lang=g.LSJLocale.html(locale);
})(typeof window==='undefined'?globalThis:window);
