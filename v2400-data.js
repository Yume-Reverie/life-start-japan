'use strict';
// Local schema 2 extends the original storage key. All day strings are Japan civil dates.
const LifeData = (() => {
  const groups = ['metrics','agenda','shortcuts','library','pins'];
  const categories = ['food','home','travel','study','pay','other'];
  const defaults = () => ({
    ledger: [], rate: 0, goals: [], words: {}, papers: [], prepare: '', interval: 90,
    reminders: false, lead: 1, layout: [...groups], compact: false, homeSummary: false
  });
  const amount = n => Number.isInteger(n) && n>=0 && n<=1e9;
  const clean = (s,n=80) => typeof s==='string' ? s.trim().slice(0,n) : '';
  const array = a => Array.isArray(a) ? a : [];
  function validDate(s) {
    return typeof s==='string' && s>='1000-01-01' && s<='9999-12-31' && parseDay(s) ? s : '';
  }
  function normalize(x={}) {
    const o=defaults();
    if(!x || typeof x!=='object')return o;
    for(const k of ['compact','reminders','homeSummary'])o[k]=x[k]===true;
    if([0,1,3,7].includes(x.lead))o.lead=x.lead;
    if([30,60,90,180,365].includes(x.interval))o.interval=x.interval;
    if(amount(x.rate))o.rate=x.rate;
    o.prepare=validDate(x.prepare);
    if(Array.isArray(x.wasteArea) && [4,5].includes(x.wasteArea.length))o.wasteArea=x.wasteArea.map(s=>clean(s,160));
    const layout=[...new Set(array(x.layout).filter(k=>groups.includes(k)))];
    if(layout.length)o.layout=layout;
    o.ledger=array(x.ledger).filter(e=>e && validDate(e.date) && amount(e.amount) && e.amount>0 &&
      ['in','out'].includes(e.type) && categories.includes(e.category)).slice(0,3000)
      .map(e=>({date:e.date,amount:e.amount,type:e.type,category:e.category,note:clean(e.note)}));
    o.goals=array(x.goals).filter(g=>g && clean(g.name) && amount(g.target) && g.target>0 && amount(g.done))
      .slice(0,100).map(g=>({name:clean(g.name),target:g.target,done:Math.min(g.target,g.done),
        date:validDate(g.date),book:clean(g.book,120)}));
    o.papers=array(x.papers).filter(p=>p && clean(p.name)).slice(0,80)
      .map(p=>({name:clean(p.name),done:p.done===true}));
    o.words=Object.fromEntries(Object.entries(x.words||{}).filter(([k,v])=>[...k].length===1 && v &&
      validDate(v.due) && Number.isInteger(v.level) && v.level>=0 && v.level<=5).slice(0,500)
      .map(([k,v])=>[k,{due:v.due,level:v.level}]));
    return o;
  }
  function month(date,n=0) {
    const d=parseDay(date.slice(0,7)+'-01');
    d.setUTCMonth(d.getUTCMonth()+n);
    return d.toISOString().slice(0,10);
  }
  const week = d => v15Shift(d,-((parseDay(d).getUTCDay()+6)%7));
  function move(date,n){
    const start=month(date,n),last=v15Shift(month(start,1),-1);
    const day=start.slice(0,8)+date.slice(-2);
    return day>last?last:day;
  }
  function totals(ledger,ym) {
    const result={in:0,out:0,byCategory:{}};
    for(const e of ledger)if(e.date.startsWith(ym)){
      result[e.type]+=e.amount;
      if(e.type==='out')result.byCategory[e.category]=(result.byCategory[e.category]||0)+e.amount;
    }
    return result;
  }
  const minutes=(hours,start,end)=>hours.reduce((n,h)=>n+(h.date>=start&&h.date<=end?h.minutes:0),0);
  // Read models only. Never turn a planned payment into an expense or a deadline into a second task.
  function agenda(p,start,end,L,notebook=[],reading={},recurring=true){
    const events=[],c=p.center,s=p.smart;
    const add=(date,kind,title,route,source=null,done=false)=>{
      if(date && date>=start && date<=end)events.push({date,kind,title,route:'my-life-'+route,source,done});
    };
    p.tasks.forEach(t=>add(t.date,'task',t.title,'tasks',t,t.done));
    add(p.expiry,'expiry',L('expiry'),'expiry');
    add(c.prepare,'prepare',L('prepare'),'expiry');
    if(!p.tasks.some(t=>t.id==='event-kit-'+s.review+'-0'))add(s.review,'kit',L('check'),'safety');
    if(recurring)for(let m=month(start);m<=end;m=month(m,1)){
      const last=v15Shift(month(m,1),-1);
      for(const x of s.costs)if(x.day){
        const day=m.slice(0,8)+String(x.day).padStart(2,'0');
        add(day>last?last:day,'bill',x.name+' · ¥'+x.amount.toLocaleString('ja-JP'),'finance');
      }
    }
    for(const g of c.goals)add(g.date,'study',g.name,'learning',null,progress(g,reading)>=g.target);
    const reviews=new Map();
    for(const word of notebook){
      const date=c.words[word]?.due;
      if(date)reviews.set(date,(reviews.get(date)||0)+1);
    }
    for(const [d,n] of reviews)add(d,'study',L('review')+' × '+n,'learning');
    const hours=new Map();
    for(const h of p.hours)hours.set(h.date,(hours.get(h.date)||0)+h.minutes);
    for(const [d,n] of hours)add(d,'work',v15Clock(n),'hours',null,true);
    return events.sort((a,b)=>a.date.localeCompare(b.date)||Number(a.done)-Number(b.done));
  }
  function progress(g,reading){return Math.min(g.target,Math.max(g.done,reading[g.book]?.page||0));}
  function validateImport(d){
    if(!d || d.format!=='LifeStart Japan backup'||![1,2].includes(d.version)||
        !Array.isArray(d.personal?.tasks)||!Array.isArray(d.personal.hours)||!Array.isArray(d.site?.done)||
        !Array.isArray(d.notebook))throw Error('Invalid backup');
    if(d.personal.schema>2)throw Error('Unsupported data schema');
    const p=v15Normalize(d.personal);
    if(d.version===2){
      if(d.personal.schema!==2 || !d.personal.center || !d.reading ||
         ['manual','pdf','links'].some(k=>!d.reading[k]||typeof d.reading[k]!=='object'||Array.isArray(d.reading[k])))throw Error('Incomplete backup');
      const same=(a,b)=>a===b || (a&&b&&typeof a==='object'&&typeof b==='object'&&
        Array.isArray(a)===Array.isArray(b)&&Object.keys(a).length===Object.keys(b).length&&
        Object.keys(a).every(k=>Object.hasOwn(b,k)&&same(a[k],b[k])));
      if(d.personal.contrast!==undefined&&!same(p.contrast,d.personal.contrast))throw Error('Invalid vocabulary');
      if(d.personal.arrival!==undefined&&!same(p.arrival,d.personal.arrival))throw Error('Invalid arrival checklist');
      if(d.personal.plans!==undefined&&!same(p.plans,d.personal.plans))throw Error('Invalid procedure plans');
      if(!same(p.center,d.personal.center))throw Error('Malformed center data');
      for(const key of ['goals','ledger','papers','layout']){
        if(d.personal.center[key]?.length!==p.center[key].length)throw Error('Invalid record');
      }
      if(p.tasks.length!==d.personal.tasks.length||p.hours.length!==d.personal.hours.length)throw Error('Invalid entries');
    }
    // Consent is local to this browser and must not be transferred.
    p.center.reminders=false;
    return p;
  }
  return {normalize,defaults,agenda,minutes,move,month,week,progress,totals,validateImport,groups,categories,validDate};
})();
