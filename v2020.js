'use strict';
// Keep a single search button and the original controls. Reparent only on narrow viewports.
const v2020OldChrome=renderReleaseChrome;
const v2020Narrow=typeof window!=='undefined'&&typeof window.matchMedia==='function'?window.matchMedia('(max-width:760px)'):null;
function v2020Header(){
 if(!v2020Narrow||typeof document==='undefined')return;
 const header=document.querySelector('header'),row=header?.querySelector('.languages'),reading=header?.querySelector('.reading-controls'),search=$('v1401-global-search');if(!header||!row||!reading||!search)return;
 if(v2020Narrow.matches){
  header.classList.add('v2020-mobile-header');if(search.parentElement!==header)header.append(search);
  if(reading.parentElement!==header||reading.nextElementSibling!==search)header.insertBefore(reading,search);
 }else{
  header.classList.remove('v2020-mobile-header');if(search.parentElement!==row)row.append(search);
  if(typeof v1121ArrangeReading==='function')v1121ArrangeReading();
 }
}
if(v2020Narrow?.addEventListener)v2020Narrow.addEventListener('change',v2020Header);
else if(v2020Narrow?.addListener)v2020Narrow.addListener(v2020Header);
renderReleaseChrome=function(){v2020OldChrome();v2020Header();};
