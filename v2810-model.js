'use strict';
// Dates are suggestions for checking a task, never statutory due dates.
const ArrivalModel=(()=>{
  const stages=[
    [-6,0,'school scholarship exam'],[-3,0,'visa housing rentcontract'],
    [-1,0,'travel payment phone'],[0,-7,'documents bags transfers'],
    [0,0,'card keys commute'],[0,1,'address insurance pension rules'],
    [0,8,'bank mynumber internet work'],[1,0,'attendance renew tax disaster']
  ].map(([months,days,ids],i)=>({months,days,ids:ids.split(' '),key:'when'+i}));
  function dateAt(date,{months,days}){
    const d=parseDay(date);
    if(!d||date<'1900-01-01'||date>'9998-12-31')return '';
    const day=d.getUTCDate();
    d.setUTCMonth(d.getUTCMonth()+months+1,0);
    d.setUTCDate(Math.min(day,d.getUTCDate())+days);
    return d.toISOString().slice(0,10);
  }
  const groups={
    carry:['passport','letters','contacts','cards'],
    bring:['adapter','layers','boots','coat','rain','sun','cool'],
    buy:['bedding','kitchen','bath','laundry','dormkit','homekit'],
    check:['meds','food','plants']
  };
  const choices={season:['spring','summer','autumn','winter'],region:['temperate','north','south'],stay:['dorm','private']};
  function normalize(raw){
    const o={items:{}};
    for(const [k,options] of Object.entries(choices))o[k]=options.includes(raw?.[k])?raw[k]:options[0];
    for(const id of Object.values(groups).flat()){
      const v=raw?.items?.[id];
      if(v==='ready'||v==='skip')o.items[id]=v;
    }
    return o;
  }
  function included({season:s,region:r,stay:h},id){
    return ({
      boots:r==='north'&&s==='winter',coat:r!=='south'&&(s==='winter'||r==='north'&&s!=='summer'),
      rain:s==='summer'||r==='south'||s==='spring',sun:r==='south'||s==='summer',
      cool:s==='summer',layers:s!=='summer'||r==='north',
      dormkit:h==='dorm',homekit:h==='private'
    })[id]??true;
  }
  const costs={
    before:['tuition','flight','prepaid'],dorm:['dormFee','dormRent'],
    private:['deposit','keyMoney','agent','guarantor','rent'],
    after:['setup','other'],monthly:['foodCost','utility','transport','mobile','recurring'],reserve:['buffer']
  };
  function total(d,h){
    const n=k=>Number(d[k]||0);
    const sum=keys=>keys.reduce((a,k)=>a+n(k),0);
    const housing=costs[h],rent=n(housing.at(-1)),moveIn=sum(housing)-rent;
    const monthly=sum(costs.monthly)+rent,before=sum(costs.before);
    const after=moveIn+sum(costs.after)+monthly;
    return {before,after,monthly,buffer:n('buffer'),total:before+after+n('buffer')};
  }
  return {stages,dateAt,choices,groups,normalize,included,costs,total};
})();
