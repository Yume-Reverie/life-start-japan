'use strict';
// Keep a single search button and the original controls. Reparent only on narrow viewports.
const v2020OldChrome=renderReleaseChrome;
const v2020Narrow=typeof window!=='undefined'&&typeof window.matchMedia==='function'?window.matchMedia('(max-width:760px)'):null;
function v2020Header(){
 if(!v2020Narrow||typeof document==='undefined')return;
 const header=document.querySelector('header'),row=header?.querySelector('.languages'),reading=header?.querySelector('.reading-controls'),search=$('v1401-global-search'),locale=$('locale-select');if(!header||!row||!reading||!search||!locale)return;
 if(v2020Narrow.matches){
  header.classList.add('v2020-mobile-header');if(search.parentElement!==header)header.append(search);
  if(locale.parentElement!==header||locale.nextElementSibling!==search)header.insertBefore(locale,search);
  if(!reading.closest("#folio-options")&&(reading.parentElement!==row||reading!==row.firstElementChild))row.prepend(reading);
 }else{
  if(locale.parentElement!==row)row.prepend(locale);
  header.classList.remove('v2020-mobile-header');if(search.parentElement!==row)row.append(search);
  if(!reading.closest("#folio-options")&&(reading.parentElement!==row||reading.nextElementSibling!==locale))row.insertBefore(reading,locale);
 }
}
if(v2020Narrow?.addEventListener)v2020Narrow.addEventListener('change',v2020Header);
else if(v2020Narrow?.addListener)v2020Narrow.addListener(v2020Header);
renderReleaseChrome=function(){v2020OldChrome();v2020Header();};
