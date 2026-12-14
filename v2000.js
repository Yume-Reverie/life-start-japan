'use strict';
// One pair of destinations across all themes. The personal overview stays in the navigation.
const v2000ChromeOld=renderReleaseChrome;
renderReleaseChrome=function(){
 v2000ChromeOld();
 if(page!=='home')return;
 const h=document.querySelector('.hero>div:first-child');if(!h)return;
 h.querySelector('.v2000-cta')?.remove();
 const row=el('div','v2000-cta');
 const check=v15A('life-check',v1700L('check'));
 const calendar=v15A('my-life-calendar',LifeCenter.label('calendar'));
 check.classList.add('v2000-primary');
 check.append(el('span','lc-forward','→'));
 const icon=dsIcon('era');icon.className='d2-icon';calendar.prepend(icon);
 row.append(check,calendar);h.append(row);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(row);
};
