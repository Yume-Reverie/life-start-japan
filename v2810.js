'use strict';
const Arrival=(()=>{
  const M=ArrivalModel,t=k=>v26L(ArrivalText[k]),id='arrival-prep';
  V1700_TX[id]=ArrivalText.title.split('|');
  V15_ROUTES.push([id,...V1700_TX[id].slice(0,3)]);
  V1700_J.splice(1,0,[id,id,'planner']);
  const draft={tab:'timeline',date:'',money:{},currency:'CNY',rates:{},stage:null};
  const links=()=>el('div','arrival-links');
  const office='https://www.studyinjapan.go.jp/en/',customs='https://www.customs.go.jp/english/summary/passenger.htm';
  function link(tab='timeline',caption=t('title')){
    const a=v15A(id,caption+' →');
    a.onclick=()=>{draft.tab=tab;if(!draft.date)draft.date=v1400Date;};return a;
  }
  function save(next,msg){
    const old=v15State.arrival;
    v15State.arrival=next;
    if(v15Save()){msg.textContent='';return true;}
    v15State.arrival=old;msg.textContent=V28.t('fail');return false;
  }
  function choice(key,msg,change){
    const [label,s]=v17Select(t(key),M.choices[key].map(x=>[x,t(x)]),v15State.arrival[key]);
    s.name=key;s.onchange=()=>{
      if(save({...v15State.arrival,[key]:s.value},msg))change();
      else s.value=v15State.arrival[key];
    };
    return label;
  }
  function mount(root){
    const view=el('section','ap'),head=el('div','ap-head'),copy=el('div'),art=el('img');
    art.src='assets/journey.svg';art.alt='';
    copy.append(el('h1','',t('title')),el('p','',t('intro')));head.append(copy,art);
    const tabs=el('div','ap-tabs'),panel=el('div','ap-panel');
    const sections={timeline, money, pack};
    function select(k){
      draft.tab=k;
      for(const b of tabs.children)b.setAttribute('aria-pressed',String(k===b.dataset.tab));
      panel.replaceChildren();panel.setAttribute('aria-label',t(k));panel.setAttribute('role','region');
      sections[k](panel,select);
    }
    for(const [key,icon] of [['timeline','schedule'],['money','wallet'],['pack','work']]){
      const b=v15Btn('',()=>select(key),'ap-switch');b.dataset.tab=key;
      b.append(V27.icon(icon),el('span','',t(key)));tabs.append(b);
    }
    const next=links();
    for(const [r,k] of [['life-check','check'],['life-start','stages'],['planner','roadmap'],['my-life','personal']])
      next.append(v15A(r,v1700L(k)+' →'));
    view.append(head,tabs,panel,next);root.append(view);select(draft.tab);
  }
  function timeline(panel,select){
    const [field,date]=v15Field(t('date'),'date',draft.date);
    date.min='1900-01-01';date.max='9998-12-31';
    const intro=el('div','ap-date'),list=el('div','ap-line');
    intro.append(field,el('small','muted',t('note')));panel.append(intro,list);
    const stamps=[];
    const focusStep=k=>{select(k);panel.previousElementSibling.querySelector('[data-tab='+k+']').focus();};
    M.stages.forEach((stage,i)=>{
      const box=el('details','ap-stage'),summary=el('summary'),stamp=el('time');
      stamps.push(stamp);
      summary.append(el('span','ap-num',String(i+1).padStart(2,'0')),el('strong','',t(stage.key)),stamp);
      const inner=el('div','ap-inner'),msg=el('small');msg.setAttribute('role','status');
      inner.append(el('p','',t('hint'+i)));
      for(const key of stage.ids){
        const task=TASKS.find(x=>x.id===key),title=task?localTask(task):t(key);
        const row=el('div','ap-task'),name=task?d2Action(key,true):el('span');
        name.textContent=title+(task?' →':'');
        const tid='journey-'+key,existing=v15State.tasks.find(x=>x.id===tid);
        const done=existing?.done||state.done.has(key);
        const btn=v15Btn(done?v1400L('completed'):existing?t('added'):t('add'),()=>{
          if(v15State.tasks.length>=300){msg.textContent=t('full');return;}
          if(!date.reportValidity())return;
          const due=M.dateAt(draft.date,stage);
          const count=v1400Add([{id:key,title,date:due}]);
          if(count<0){msg.textContent=V28.t('fail');return;}
          btn.textContent=t('added');btn.disabled=true;
          msg.textContent=[title,t('added'),due].filter(Boolean).join(' · ');
        });
        btn.disabled=!!existing||done;btn.setAttribute('aria-description',title);
        row.append(name,btn);inner.append(row);
      }
      const actions=links();
      if(i<=2)actions.append(v15Btn(t('money')+' →',()=>focusStep('money')));
      if(i===0)actions.append(v17External(office+'planning/flow-chart/','JASSO'));
      if(i===1)actions.append(v17External(office+'planning/immigration-procedures/','JASSO'));
      if(i===2||i===3)actions.append(v15Btn(t('pack')+' →',()=>focusStep('pack')));
      if(i===3)actions.append(v17External(customs,t('customs')));
      if(i===4||i===5)actions.append(v15Btn(V28.t('procedure-planner')+' →',()=>V28.open('arrival')),v15A('local-life',v15ItemLabel('local-life')+' →'));
      if(i===6)actions.append(v15A('tools-budget',JourneySteps.t('budget')+' →'));
      if(i===7)actions.append(v15A('planner',v1700L('roadmap')+' →'));
      inner.append(msg,actions);box.append(summary,inner);list.append(box);
      box.ontoggle=()=>{if(box.open)draft.stage=i;};
    });
    function refresh(){
      draft.date=date.validity.valid?date.value:'';
      const today=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
      let idx=0;
      stamps.forEach((stamp,i)=>{
        const d=M.dateAt(draft.date,M.stages[i]);stamp.textContent=d;
        if(d&&d<=today)idx=i;
      });
      const current=draft.stage??idx;
      [...list.children].forEach((box,i)=>{box.open=i===current;});
    }
    date.onchange=()=>{draft.stage=null;refresh();};refresh();
  }
  function pack(panel){
    const options=el('div','ap-fields'),status=el('p','ap-progress'),body=el('div','ap-pack'),msg=el('small');
    status.setAttribute('role','status');msg.setAttribute('role','alert');
    for(const k of Object.keys(M.choices))options.append(choice(k,msg,draw));
    panel.append(options,el('small','muted',t('saved')),msg,status,body);
    function draw(){
      body.replaceChildren();
      const ids=[];
      function count(){
        const n=k=>ids.filter(id=>v15State.arrival.items[id]===k).length;
        status.textContent=t('ready')+' '+n('ready')+' / '+(ids.length-n('skip'))+'　·　'+t('skip')+' '+n('skip');
      }
      for(const [group,keys] of Object.entries(M.groups)){
        const section=el('section');section.append(el('h2','',t(group)));
        if(group==='check')section.append(v17External(customs,t('customs')));
        for(const key of keys.filter(k=>M.included(v15State.arrival,k))){
          ids.push(key);
          const [label,input]=v17Select(t(key),['todo','ready','skip'].map(x=>[x,t(x)]),v15State.arrival.items[key]||'todo');
          input.name=key;label.dataset.state=input.value;
          input.onchange=()=>{
            const items={...v15State.arrival.items};
            if(input.value==='todo')delete items[key];else items[key]=input.value;
            if(!save({...v15State.arrival,items},msg))input.value=v15State.arrival.items[key]||'todo';
            label.dataset.state=input.value;count();
          };
          section.append(label);
        }
        body.append(section);
      }
      count();
    }
    draw();
  }
  function money(panel){ArrivalBudget.mount(panel,{draft,t,choice,office});}
  return {t,link,mount};
})();
