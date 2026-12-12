'use strict';
// Keep a single search button and the original controls. Reparent only on narrow viewports.
const v2020OldChrome=renderReleaseChrome;
const v2020Narrow=matchMedia('(max-width:760px)');
function v2020Header(){
 const header=document.querySelector('header'),row=header?.querySelector('.languages'),reading=header?.querySelector('.reading-controls'),search=$('v1401-global-search');if(!header||!row||!reading||!search)return;
 if(v2020Narrow.matches){
  header.classList.add('v2020-mobile-header');if(search.parentElement!==header)header.append(search);
  if(reading.parentElement!==row)row.append(reading);
 }else{
  header.classList.remove('v2020-mobile-header');if(search.parentElement!==row)row.append(search);
  if(innerWidth<1000&&reading.parentElement!==header.querySelector('.portal-utilities'))header.querySelector('.portal-utilities').prepend(reading);
 }
}
v2020Narrow.addEventListener('change',v2020Header);
renderReleaseChrome=function(){v2020OldChrome();v2020Header();};
