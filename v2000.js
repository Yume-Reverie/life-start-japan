'use strict';
// Optional theme-only hero actions. No new search form or duplicated home link strip.
const v2000ChromeOld=renderReleaseChrome;
renderReleaseChrome=function(){
 v2000ChromeOld();
 if(page!=='home')return;
 const h=document.querySelector('.hero>div:first-child');if(!h)return;
 h.querySelector('.v2000-cta')?.remove();
 const row=el('div','v2000-cta');
 const a=v15A('life-journey',v172L(['开始探索','暮らしを始める','Explore life in Japan','생활 탐색','Khám phá cuộc sống','စတင် လေ့လာရန်'])+' →');
 const b=v15A('life-check',v1700L('check'));a.classList.add('v2000-primary');row.append(a,b);h.append(row);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(row);
};
