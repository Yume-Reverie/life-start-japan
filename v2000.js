'use strict';
// Shared by the weekly strip and the compact calendar link in the bay theme.
function v2000Calendar(){
 const calendar=v15A('my-life-calendar','');calendar.append(el('span','',LifeCenter.label('calendar')));
 const icon=dsIcon('era');icon.className='d2-icon';calendar.prepend(icon);
 // Japanese local date, independent of a visitor's device time zone.
 const date=v15Today();
 const stamp=el('time','route-calendar',String(Number(date.slice(-2))));
 stamp.dateTime=date;stamp.setAttribute('aria-hidden','true');
 const day=el('small','',new Intl.DateTimeFormat(document.documentElement.lang,{month:'long',day:'numeric',weekday:'long',timeZone:'UTC'}).format(parseDay(date)));
 calendar.prepend(stamp);
 calendar.append(day);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(calendar);
 return calendar;
}
