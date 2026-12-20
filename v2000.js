'use strict';
// One pair of destinations across all themes. The personal overview stays in the navigation.
const v2000ChromeOld=renderReleaseChrome;
renderReleaseChrome=function(){
 v2000ChromeOld();
 if(page!=='home')return;
 const h=document.querySelector('#v1400-home .v1700-journey');if(!h)return;
 h.querySelector('.v2000-cta')?.remove();
 const row=el('div','v2000-cta');
 const check=v15A('life-check','');check.append(el('span','',v1700L('check')));
 const calendar=v15A('my-life-calendar','');calendar.append(el('span','',LifeCenter.label('calendar')));
 check.prepend(V27.icon('search'));
 const icon=dsIcon('era');icon.className='d2-icon';calendar.prepend(icon);
 row.append(check,calendar);h.querySelector('.lc-guides').before(row);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(row);
};
