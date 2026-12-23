'use strict';
const ArrivalBudget=(()=>{
  function mount(panel,{draft,t,choice,office}){
    const model=ArrivalModel,amounts=draft.money;
    const layout=el('div','ap-budget'),form=el('div','ap-form'),side=el('aside','ap-totals');
    const msg=el('small'),out=el('div'),housing=el('div'),advanced=el('div');
    const yen=v=>'¥'+v.toLocaleString('ja-JP');
    msg.setAttribute('role','alert');out.setAttribute('role','status');out.setAttribute('aria-atomic','true');
    function input(key,values=amounts){
      const [w,n]=v15Field(key==='tuition'?JourneySteps.t('tuition'):key==='flight'?JourneySteps.t('travel'):t(key),'number',values[key]||'');
      n.min='0';n.max='999999999';n.step='1';n.name=key;n.placeholder='¥';n.inputMode='numeric';
      n.oninput=()=>{values[key]=n.value;draw();};
      return w;
    }
    function fields(key,keys=model.costs[key]){
      const section=el('section'),grid=el('div','ap-fields');
      for(const k of keys)grid.append(input(k));
      section.append(el('h2','',t(key)),grid);return section;
    }
    const [ccy,unit]=v17Select(t('unit'),['CNY','USD','EUR','HKD','TWD','KRW','VND','MMK'].map(x=>[x,x]),draft.currency);
    const [rateLabel,rate]=v15Field(t('rate'),'number',draft.rates[draft.currency]||'');
    unit.name='unit';rate.name='rate';rate.step='any';rate.min='0.000001';rate.max='100000000';rate.inputMode='decimal';
    function setRate(){rate.placeholder=draft.currency;rateLabel.firstChild.textContent=t('rate')+' ('+draft.currency+')';}
    unit.onchange=()=>{draft.currency=unit.value;rate.value=draft.rates[unit.value]||'';setRate();draw();};
    rate.oninput=()=>{draft.rates[draft.currency]=rate.value;draw();};setRate();
    const pick=choice('stay',msg,switchStay);
    const stay=()=>v15State.arrival.stay;
    function switchStay(){
      housing.replaceChildren(fields(stay()));
      advanced.replaceChildren(input('advance',draft[stay()]??={}));
      draw();
    }
    function line(k,v){
      const row=el('div','ap-sum');row.append(el('span','',t(k)),el('strong','',yen(v)));out.append(row);
    }
    function draw(){
      const h=stay(),sum=model.total(amounts,h),advance=advanced.querySelector('input');
      const pre=Number(advance.value);advance.max=String(sum.after);
      const inputs=[...form.querySelectorAll('input')];
      out.replaceChildren();
      if(!rate.validity.valid||inputs.some(n=>!n.validity.valid)){out.append(el('p','',t('invalid')));return;}
      if(!inputs.some(n=>n.value!=='')){out.append(el('p','',t('empty')));return;}
      out.append(el('strong','ap-big',yen(sum.total)));
      if(rate.value){
        const style={style:'currency',currency:draft.currency,currencyDisplay:'code'};
        out.append(el('p','','≈ '+(sum.total*Number(rate.value)/100).toLocaleString('en-US',style)));
      }
      line('before',sum.before+pre);line('after',sum.after-pre);line('buffer',sum.buffer);
      out.append(el('hr'));line('monthly',sum.monthly);
      if(model.choices.stay.every(k=>model.costs[k].some(key=>amounts[key])&&model.costs[k].every(key=>!amounts[key]||(/^\d{1,9}$/).test(amounts[key])))){
        out.append(el('h3','',t('compare')));
        for(const k of model.choices.stay)line(k,model.total(amounts,k).total);
      }
    }
    const housingRow=el('div','ap-stay');housingRow.append(pick,v17External(office+'life/accomodation/','JASSO'));
    const fx=el('div','ap-fields');fx.append(ccy,rateLabel);
    const misc=fields('after',model.costs.after);
    misc.lastChild.append(input('buffer'));
    form.append(fields('before'),housingRow,msg,housing,fields('living',model.costs.monthly),misc,advanced);
    side.append(el('h2','',t('total')),out,fx,el('small','muted',t('estimate')));
    const refs=el('div','arrival-links');
    refs.append(v15A('tools-rent',JourneySteps.t('rent')+' →'),v15A('tools-budget',JourneySteps.t('budget')+' →'));
    side.append(refs);layout.append(form,side);panel.append(layout);switchStay();
  }
  return {mount};
})();
