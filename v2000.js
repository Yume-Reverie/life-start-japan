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
 // Japanese local date, independent of a visitor's device time zone.
 const date=v15Today();
 const map=el('img','route-map');map.src='assets/folio/wayfinder.svg';map.alt='';
 const stamp=el('time','route-calendar',String(Number(date.slice(-2))));
 stamp.dateTime=date;stamp.setAttribute('aria-hidden','true');
 const day=el('small','',new Intl.DateTimeFormat(document.documentElement.lang,{month:'long',day:'numeric',weekday:'long',timeZone:'UTC'}).format(parseDay(date)));
 check.prepend(map);calendar.prepend(stamp);
 calendar.append(day);
 row.append(check,calendar);h.querySelector('.lc-guides').before(row);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(row);
};
