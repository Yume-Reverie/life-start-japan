'use strict';
// Saved answers contain municipality names, never street addresses or identity numbers.
const ProcedurePlan=(()=>{
  // Additional review paths use existing sourced guides. Single-topic paths
  // intentionally don't presume eligibility for other benefits or documents.
  const extra={
    deposit:['deposit'],copy:['copy'],seal:['seal'],
    permission:['permission','contract'],schoolchange:['schoolchange'],renew:['renew'],change:['change'],
    student:['student'],relief:['relief'],record:['record'],
    nhi:['nhi'],leave:['leave'],medical:['medical'],continuation:['continuation'],
    unemployment:['unemployment'],yearend:['yearend'],withholding:['withholding'],
    filing:['filing'],resident:['resident'],refund:['refund'],deduction:['deduction','filing'],
    assessment:['assessment'],paid:['paid'],national:['national'],
    school:['school'],child:['child']
  };
  const events=['arrival','moving','within','graduation','leaving','employment',...Object.keys(extra)];
  const when={arrival:'arrivalDate',moving:'moveDate',within:'moveDate',graduation:'graduationDate',employment:'startDate',leaving:'endDate'};
  const options={insurance:['unknown','public','company','dependent'],status:['unknown','student','work','other'],nextActivity:['unknown','job','study','seeking','other']};
  const exclusive=['arrival','moving','within'];
  const str=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'';
  const list=x=>Array.isArray(x)?x:[];
  const ids=x=>[...new Set(list(x).filter(k=>typeof k==='string'&&/^[a-z][a-z0-9-]{0,45}$/.test(k)))].slice(0,120);
  const date=x=>LifeData.validDate(x)&&x<='9998-12-31'?x:'';
  function normalize(rows){
    const used=new Set(),out=[];
    for(const p of list(rows).slice(0,50)){
      if(!p||typeof p.id!=='string'||!/^pl[a-z0-9]{5,26}$/.test(p.id)||used.has(p.id))continue;
      const scenes=events.filter(k=>list(p.scenes).includes(k));
      if(!scenes.length||scenes.filter(k=>exclusive.includes(k)).length>1)continue;
      const a=p.answers||{},answers={};
      for(const key of ['pref','city','oldPref','oldCity'])answers[key]=str(a[key],32);
      for(const k of new Set(Object.values(when)))answers[k]=date(a[k]);
      if(scenes.some(k=>extra[k]))answers.reviewDate=date(a.reviewDate);
      for(const [k,choices] of Object.entries(options))answers[k]=choices.includes(a[k])?a[k]:'unknown';
      const dates={};
      for(const k of ids(Object.keys(p.dates||{})))if(date(p.dates[k]))dates[k]=p.dates[k];
      used.add(p.id);
      out.push({id:p.id,scenes,answers,dates,done:ids(p.done),omitted:ids(p.omitted),packed:ids(p.packed),archived:p.archived===true});
    }
    return out;
  }
  function questions(scenes){
    return [...new Set(scenes.flatMap(s=>V27Plan.draft(s,'','').questions))];
  }
  // Review dates are planning hints. The statutory text is always read from the cited guide.
  function build(plan){
    const {scenes,answers:a}=plan,combined=new Map();
    const job=scenes.includes('employment')||a.nextActivity==='job';
    const add=(id,event)=>{
      const anchor=a[when[event]||'reviewDate'],early=!extra[event]&&['moveout','contract','change','renew','continuation'].includes(id);
      const day=anchor?(early?v15Shift(anchor,-7):anchor):'';
      if(!combined.has(id))combined.set(id,{id,events:[],day,early});
      const step=combined.get(id);
      if(day&&(!step.day||day<step.day))step.day=day;
      if(!step.events.includes(event))step.events.push(event);
    };
    for(const event of scenes){
      for(const {id} of V27Plan.draft(event,a.pref,a.city).steps){
        if(extra[event]){add(id,event);continue;}
        if(id==='nhi'&&event!=='leaving'&&['company','dependent'].includes(a.insurance))continue;
        if(id==='leave'&&['company','dependent'].includes(a.insurance))continue;
        if(id==='continuation'&&['public','dependent'].includes(a.insurance))continue;
        if(id==='unemployment'&&job)continue;

        if(id==='change'&&event==='graduation'&&!job&&a.nextActivity==='study'&&a.status==='student')continue;
        if(id==='renew'&&job)continue;
        add(id,event);
      }
      if(event==='graduation'&&job)add('contract',event);
      if(event==='arrival'&&a.status==='student')add('student',event);
      if(['graduation','leaving'].includes(event)&&a.nextActivity==='study')add('student',event);
      if(event==='leaving'&&job)add('yearend',event);
      if(event==='graduation'&&!job&&['company','unknown'].includes(a.insurance))add('nhi',event);
    }
    const steps=[...combined.values()];
    for(const s of steps){
      s.date=plan.dates[s.id]||s.day;
      if(typeof V26DB!=='undefined')s.row=V26DB.records.find(r=>r.id===s.id);
      s.before=({movein:'moveout',copy:['arrival','movein','moveinside'].find(id=>combined.has(id)),employee:'contract',leave:'employee',filing:combined.has('withholding')?'withholding':'deduction',yearend:'withholding',school:'copy',child:'arrival'})[s.id];
      if(!combined.has(s.before))s.before=null;
    }
    return ordered(steps,s=>s.date);
  }
  // Advisory prerequisites take precedence over dates, without moving any saved task.
  function ordered(steps,day){
    const pending=[...steps].sort((x,y)=>(day(x)||'z').localeCompare(day(y)||'z')||Number(y.early)-Number(x.early));
    const out=[];
    while(pending.length){
      const i=pending.findIndex(s=>!pending.some(other=>other.id===s.before));
      out.push(...pending.splice(Math.max(0,i),1));
    }
    return out;
  }
  function packing(steps){
    const items=new Map();
    // Index by source meaning, not translated spelling. Keep conditional variants separate.
    for(const {row} of steps)row.materials[0].forEach((name,i)=>{
      const key=name==='身份证明'?'identity':name==='个人编号卡（持有时）'?'number-card':['护照和在留卡','在留卡和护照'].includes(name)?'passport-card':row.id+'-'+i;
      if(!items.has(key))items.set(key,{key,row,i,uses:[]});
      items.get(key).uses.push(row.id);
    });
    return [...items.values()];
  }
  const taskId=(p,k)=>p.id+'-'+k;
  function linked(p,k){return v15State.tasks.find(t=>t.id===taskId(p,k));}
  function complete(p,k){return linked(p,k)?.done??p.done.includes(k);}
  function closed(d){
    return [0,6].includes(parseDay(d).getUTCDay())||
      [LS13_HOLIDAYS,LS13_HOLIDAY_EXTRA].some(table=>table[d.slice(0,4)]?.includes(d.slice(5)));
  }
  return {events,extra,ordered,exclusive,options,when,normalize,build,questions,packing,linked,taskId,complete,closed};
})();
