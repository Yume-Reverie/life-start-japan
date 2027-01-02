'use strict';
// Municipality codes, guide IDs and requested facts are stable across locales.
// These are topics to review, never determinations of eligibility or due dates.
const V27Plan=(()=>{
  const scenarios={arrival:'初到日本|来日|Arriving in Japan|일본 입국|Mới đến Nhật|ဂျပန်သို့ ရောက်ခါစ',moving:'跨市区搬家|他の市区町村から転入|New municipality|다른 지역에서 전입|Đến thành phố mới|အခြားမြို့မှ ပြောင်းလာခြင်း',within:'市区内搬家|市区町村内の転居|Moving locally|관내 이사|Chuyển trong thành phố|မြို့တွင်းပြောင်း',graduation:'毕业|卒業|Graduation|졸업|Tốt nghiệp|ဘွဲ့ရ',employment:'开始工作|就職|Starting work|취업|Đi làm|အလုပ်စတင်',leaving:'离职|退職|Leaving a job|퇴직|Nghỉ việc|အလုပ်မှထွက်ခြင်း'};
  const routes={
    moving:['moveout','movein','nhi','copy'],
    within:['moveinside','nhi','copy'],
    graduation:['schoolchange','change','renew'],
    employment:['contract','change','employee','leave','schoolchange'],
    leaving:['continuation','nhi','pension','unemployment','schoolchange'],
    arrival:['arrival','nhi','copy']
  };
  const fields={
    moving:['previousArea','destinationArea','moveDate','insurance'],
    within:['destinationArea','moveDate','insurance'],
    graduation:['graduationDate','status','nextActivity','insurance'],
    employment:['startDate','status','insurance'],
    leaving:['endDate','nextActivity','insurance','status'],
    arrival:['arrivalDate','status','insurance']
  };
  for(const [key,steps] of Object.entries(ProcedurePlan.extra)){
    scenarios[key]=V26Index.rows.find(r=>r.id===key).title.join('|');
    routes[key]=steps;
    fields[key]=['reviewDate'];
  }
  function area(pref,city){
    const exact=V27Index.rows.find(r=>r.pref===pref&&r.city===city);
    if(exact||!city||!/^.+市.+区$/.test(city)||!Object.hasOwn(V17_CITY_HOME,pref+'|'+city))return exact;
    return V27Index.rows.find(r=>r.pref===pref&&r.city===city.replace(/市.+区$/,'市'));
  }
  const topic=id=>({movein:'address',moveout:'address',moveinside:'address',arrival:'address',copy:'copy',resident:'tax',assessment:'tax',paid:'tax',nhi:'nhi',leave:'nhi',student:'pension',pension:'pension',relief:'pension'})[id]||null;
  function draft(scenario,pref,city){
    if(!Object.hasOwn(routes,scenario))return null;
    const code=area(pref,city)?.code||null;
    return {schema:1,scenario,areaCode:code,questions:[...fields[scenario]],steps:routes[scenario].map(id=>{
      const guide=V26Index.rows.find(r=>r.id===id);
      if(!guide)throw Error('Missing guide '+id);
      return {id,topic:topic(id),route:v26URL(id),areaCode:scenario==='moving'&&id==='moveout'?null:code,needsConfirmation:true};
    })};
  }
  async function prepare(scenario,pref,city){
    const plan=draft(scenario,pref,city);
    if(!plan)return null;
    await V25Data.load('database');
    return {...plan,steps:plan.steps.map(step=>{
      const guide=V26DB.records.find(r=>r.id===step.id);
      if(!guide)throw Error('Missing guide data '+step.id);
      return {...step,guide};
    })};
  }
  return {area,topic,draft,prepare,scenarios};
})();

const V27=(()=>{
  const L=v26L, rows=V27Index.rows;
  const title=()=>L('我的城市|わたしのまち|My city|내 지역|Thành phố của tôi|ကျွန်ုပ်၏မြို့');
  const failed=()=>L('保存失败，请检查浏览器存储设置。|保存できません。ブラウザーの設定を確認してください。|Could not save. Check browser storage.|저장 설정을 확인하세요.|Kiểm tra cài đặt lưu trữ.|ဘရောက်ဇာသိုလှောင်မှု စစ်ပါ။');
  const saved=()=>L('已保存到本机|この端末に保存しました|Saved on this device|이 기기에 저장됨|Đã lưu trên thiết bị|ဤစက်တွင် သိမ်းပြီး');
  const topics={
    access:'交通与地图|交通・地図|Directions|오시는 길|Đường đi|လမ်းညွှန်',
    hours:'开放时间|開庁時間|Office hours|업무 시간|Giờ mở cửa|ရုံးချိန်',
    waste:'垃圾分类|ごみ分別|Sorting waste|분리배출|Phân loại rác|အမှိုက်ခွဲခြားရန်',
    calendar:'分区收集日|地区別収集日|Collection by area|동네별 수거일|Lịch theo khu|ရပ်ကွက်အလိုက် သိမ်းရက်',
    bulk:'大件垃圾与预约|粗大ごみ・申込|Bulky waste & booking|대형 폐기물 신청|Đặt lịch rác cồng kềnh|အမှိုက်ကြီး စာရင်းပေးရန်',
    health:'当地急救与假日医疗|地域の救急・休日診療|Local emergency & holiday care|지역 응급·휴일 진료|Cấp cứu và khám ngày nghỉ|ဒေသဆိုင်ရာ အရေးပေါ်နှင့် ပိတ်ရက်ဆေးခန်း',
    advice:'外国居民服务|外国人向け情報|Foreign residents|외국인 주민 정보|Cư dân nước ngoài|နိုင်ငံခြားသား ဝန်ဆောင်မှု',
    disaster:'当地防灾资料|地域の防災情報|Local disaster information|지역 방재 정보|Phòng chống thiên tai tại địa phương|ဒေသ ဘေးအန္တရာယ် အချက်အလက်',
    address:'搬家与住址|引越し・住所|Moving|이사·주소|Chuyển nhà|အိမ်ပြောင်း',
    copy:'住民票|住民票|Residence records|주민표|Phiếu cư trú|နေထိုင်သူမှတ်တမ်း',
    nhi:'国民健康保险|国民健康保険|National health insurance|국민건강보험|Bảo hiểm y tế quốc dân|အမျိုးသားကျန်းမာရေးအာမခံ',
    pension:'国民年金|国民年金|National pension|국민연금|Nenkin quốc dân|အမျိုးသားပင်စင်',
    tax:'地方税|地方税|Local taxes|지방세|Thuế địa phương|ဒေသအခွန်'
  };
  const label=k=>L(topics[k]);
  const searchRows=()=>rows.map(r=>({
    id:'local-life',key:'city:'+r.code,cityCode:r.code,kind:'knowledge',direct:true,
    z:r.city+' · '+title(),area:aliases(r),hay:Object.values(topics).join(' ').replaceAll('|',' ')+' 区役所 市役所 回收 回収 ごみ ゴミ 垃圾 避难所 避難所 医疗 医療 相談 市政厅 city hall recycling hospital shelter'
  }));
  function aliases(r){
    return [r.pref+r.city,r.city,r.kana,r.en,...r.aliases].sort((a,b)=>b.length-a.length);
  }
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s〒・\-ー]/g,'').replace(/[ァ-ヶ]/g,a=>String.fromCharCode(a.charCodeAt(0)-96));
  function results(raw){
    const q=normalize(raw).replace(/^东京$/,'東京');
    if(!q)return rows;
    const matches=rows.filter(r=>aliases(r).some(n=>normalize(n).includes(q))||r.code===q||normalize(r.zip)===q);
    const rank=r=>aliases(r).some(n=>normalize(n)===q)?0:normalize(r.city).startsWith(q)?1:2;
    return matches.sort((a,b)=>rank(a)-rank(b));
  }
  function openCity(r){
    goWithFocus('local-life',()=>{const ps=$('v110-pref'),ci=$('v110-city');if(!ps||!ci)return;
      ps.value=r.pref;ps.onchange();ci.value=r.city;ci.onchange();
      document.querySelector('.v27-selector')?.showEditor?.();ci.focus();});
  }
  const name=r=>r.pref+' · '+r.city;
  const paths={
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
    saved:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z',
    checklist:'M4 6l2 2 3-4m3 2h8M4 13l2 2 3-4m3 2h8M4 20h5m3 0h8',
    train:'M5 5q0-3 7-3t7 3v10q0 3-3 3H8q-3 0-3-3ZM5 11h14M12 4v7M8 14h1m6 0h1M9 18l-3 4m9-4 3 4',
    bag:'M5 7h14l2 14H3ZM9 9V6q0-4 3-4t3 4v3',
    spark:'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6',
    arrow:'M4 12h16m-6-6 6 6-6 6',
    wifi:'M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-3 4a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
    screen:'M3 4h18v13H3ZM12 17v4m-5 0h10M9 8l-3 3 3 3m6-6 3 3-3 3',
    sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
    plane:'M2 10 22 3 15 22 11 14 2 10Zm9 4L22 3',
    home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z',
    work:'M3 7h18v13H3ZM9 7V4h6v3M3 11q9 5 18 0M12 12v3',
    study:'M2 9 12 4 22 9 12 14 2 9Zm4 3v5q6 5 12 0v-5m4-3v7',
    backup:'M4 15v5h16v-5M12 16V3m-5 5 5-5 5 5',
    wallet:'M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7m18 6h-5v3h5',
    exit:'M11 3H4v18h7M10 12h12m-5-5 5 5-5 5',
    card:'M3 5h18v14H3ZM6 15c0-3 5-3 5 0m-1-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Zm4 0h4m-4 4h4',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
    office:'M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
    family:'M8 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0Zm12 4a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0ZM2 20v-4q0-4 4-4t5 4v4m2 0v-1q0-3 4-3t5 3v1',
    book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
    link:'M6 18 18 6M7 6h11v11',
    city:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    waste:'M3 7h18M9 7V4h6v3M5 7l1.5 14h11L19 7M10 11v6m4-6v6',
    safety:'M12 2 3.5 5v6c0 4 3.5 8.5 8.5 11 5-2.5 8.5-7 8.5-11V5L12 2ZM8 12l3 3 5-6',
    health:'M12 21 3.7 13C-2 5 7-1 12 6c5-7 14-1 8.3 7L12 21Zm-3-9h6m-3-3v6',
    support:'M21 11c0 5-4 8-9 8l-3-.4L3 21l1.7-5.4A8 8 0 0 1 3 11a9 8 0 0 1 18 0ZM8 10h8m-8 4h5',
    guides:'M6 3h9l4 4v14H5V3Zm8 0v5h5M9 12h6m-6 4h5',
    schedule:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m-7 3h2'
  };
  function icon(k){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('class','v27-icon');svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 24 24');
    path.setAttribute('d',paths[k]);svg.append(path);return svg;
  }
  const quick={
    waste:'垃圾回收|ごみ収集|Waste|쓰레기|Thu gom rác|အမှိုက်',
    health:'医疗|医療|Healthcare|의료|Y tế|ဆေးရုံ',
    guides:'办手续|手続き|Procedures|절차|Thủ tục|လုပ်ထုံးလုပ်နည်း',
    schedule:'地区日程|地域の予定|Local calendar|지역 일정|Lịch địa phương|ဒေသပြက္ခဒိန်'
  };
  function jumps(){
    const bar=el('div','v27-jumps');
    for(const [k,text] of Object.entries(quick)){
      const b=v15Btn('',()=>goWithFocus('local-life',()=>{
        const host=document.querySelector('.v27-active .v27');
        if(!host)return;
        const reveal=()=>{
          if(!host.isConnected)return;
          const dest=host.querySelector('[data-service="'+k+'"]')||host;
          dest.tabIndex=-1;dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'});
        };
        V25Data.load('city').then(()=>requestAnimationFrame(reveal),reveal);
      }),'v27-jump');
      b.dataset.jump=k;
      b.append(icon(k),el('span','',L(text)));bar.append(b);
    }
    return bar;
  }
  function shortcut(home=false){
    const {pref,city}=v15State.smart;
    const box=el('div','v27-shortcut'),a=v15A('local-life','');
    const visible=pref&&city&&(!home||v15State.center.homeSummary);
    a.append(icon('city'),el('strong','',title()));
    if(visible)a.append(el('span','city-address',home?pref+' '+city:name({pref,city})));
    if(!pref||!city)a.append(el('span','city-setup',L('设置居住地区|居住地域を設定|Set your area|거주 지역 설정|Chọn nơi ở|နေထိုင်ရာဒေသရွေးပါ')));
    a.append(el('span','v27-chevron','›'));box.append(a);
    const code=V27Plan.area(pref,city)?.code;
    if(code){
      box.append(jumps());
      const next=upcoming(code)[0];
      if(next&&!home)box.append(v15A('my-life-calendar',next.date+' · '+next.title));
    }
    return box;
  }
  function fromPostal(addresses){
    const byName=new Map();
    for(const address of addresses){
      const [pref,city]=address.split(/\s+/);
      if(!pref||!city)continue;
      const match=V27Index.rows.find(r=>r.pref===pref&&r.city===city);
      const r=match||{pref,city};
      byName.set(name(r),r);
    }
    return [...byName.values()];
  }
  function postalLinks(target,addresses){
    const places=fromPostal(addresses);
    for(const r of places){
      const b=v15Btn(title()+(places.length>1?' · '+name(r):'')+' →',()=>openCity(r));
      b.setAttribute('aria-label',title()+' · '+name(r));target.after(b);
    }
  }
  function selector(form,ps,ci,msg,save,draw){
    const data=v15State.smart,box=el('div','v27-selector'),input=el('input'),output=el('div','v27-picks'),line=el('div','v27-find');
    const hint=L('找城市或输入邮编|地名・郵便番号で探す|Find by city or postcode|도시·우편번호 검색|Tên thành phố hoặc mã bưu điện|မြို့ သို့မဟုတ် စာပို့ကုဒ်ရှာပါ');
    input.type='search';input.id='v27-find';input.maxLength=60;input.autocomplete='off';
    const cap=el('label','',hint);cap.htmlFor=input.id;
    input.placeholder='新宿 · 160-0001';
    const clear=v15Btn(L('清除已存地区|保存した地域を解除|Forget area|저장 지역 삭제|Xóa khu vực đã lưu|ဒေသဖျက်ရန်'),()=>commit('',''));
    function reset(){output.replaceChildren();input.value='';more.setAttribute('aria-expanded','false');}
    function commit(pref,city){
      const old={pref:data.pref,city:data.city};
      Object.assign(data,{pref,city});
      if(!v15Save()){Object.assign(data,old);msg.textContent=failed();return;}
      if(!pref){ps.value='';ps.onchange();reset();}
      clear.hidden=!pref;
      edit.hidden=!pref;
      setEditing(!pref);
      msg.textContent=pref?saved():L('已清除地区，保留已有日程。|地域を解除しました。予定は残ります。|Area removed. Existing tasks kept.|지역을 삭제했습니다. 일정은 유지됩니다.|Đã xóa nơi ở, giữ lại lịch.|ဒေသဖျက်ပြီး အစီအစဉ်များ ဆက်ထားသည်။');
      draw();
    }
    save.onclick=()=>{
      const city=ci.value.trim();
      if(!ps.value||!city||![...$('v17-cities').options].some(o=>o.value===city)){
        msg.textContent=L('请从候选中选择完整地名。|候補から市区町村を選んでください。|Select the full municipality from the list.|목록에서 지역을 선택하세요.|Chọn địa danh đầy đủ trong danh sách.|စာရင်းမှ မြို့အမည်ရွေးပါ။');
        (ps.value?ci:ps).focus();return;
      }
      commit(ps.value,city);
    };
    function choose(r){
      reset();ps.value=r.pref;ps.onchange();ci.value=r.city;ci.onchange();
      save.focus({preventScroll:true});
      form.scrollIntoView({block:'nearest'});
    }
    const more=v15Btn(L('地区一览 (50)|地域一覧 (50)|Areas (50)|50개 지역|Xem 50 khu vực|ဒေသ ၅၀ ကြည့်ရန်'),()=>{
      if(output.dataset.mode==='browse'&&output.childElementCount)return reset();
      input.value='';display(rows);
    });
    more.setAttribute('aria-expanded','false');more.setAttribute('aria-controls','v27-results');output.id='v27-results';
    function display(list){
      output.dataset.mode=list===rows?'browse':'matches';
      output.replaceChildren();more.setAttribute('aria-expanded','true');
      for(const r of list){
        const b=v15Btn(name(r),()=>choose(r));if(r.en)b.append(el('small','',r.en));output.append(b);
      }
      if(!list.length)output.append(el('span','muted',L('无匹配，请用下方全国目录。|該当なし。下の全国一覧から選択してください。|No match. Use the national list below.|아래 전국 목록을 이용하세요.|Không tìm thấy. Dùng danh mục bên dưới.|အောက်ပါ နိုင်ငံလုံးဆိုင်ရာစာရင်း သုံးပါ။')));
    }
    input.oninput=async()=>{
      output.dataset.mode='matches';
      const q=normalize(input.value);
      if(!q)return reset();
      if(!/^\d{7}$/.test(q))return display(results(q));
      const offices=results(q);
      if(offices.length)return display(offices);
      output.replaceChildren(el('span','muted','…'));
      try{
        const response=await fetch('assets/postal/'+q.slice(0,3)+'.json');
        if(!response.ok&&response.status!==404)throw Error();
        const data=response.ok?await response.json():{};
        if(normalize(input.value)===q)display(fromPostal(data[q]||[]));
      }catch{
        if(normalize(input.value)===q)output.replaceChildren(el('span','muted',L('邮编库未载入，请按地名查找。|郵便番号を取得できません。地名を入力してください。|Postcodes unavailable. Search by city.|우편번호를 불러올 수 없습니다. 지역명으로 검색하세요.|Không tải được mã bưu điện. Thử tên thành phố.|စာပို့ကုဒ် မရပါ။ မြို့အမည်ဖြင့်ရှာပါ။')));
      }
    };
    input.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Escape')reset();
      if(e.key==='Enter'&&output.firstElementChild?.matches('button')){e.preventDefault();output.firstElementChild.click();}
    };
    const edit=v15Btn(L('切换地区|地域を変更|Change area|지역 변경|Đổi khu vực|ဒေသပြောင်းရန်'),()=>{
      if(!box.hidden){
        reset();ps.value=data.pref;ps.onchange();ci.value=data.city;ci.onchange();
      }
      setEditing(box.hidden);
      if(!box.hidden)input.focus();
      else {draw();edit.focus({preventScroll:true});}
    });
    edit.hidden=!data.pref;edit.classList.add('v27-edit');
    const intro=form.parentNode.querySelector('h1 + p');
    const fields=el('div','v27-fields');
    fields.append(...form.children);
    save.classList.add('v27-save');
    const privacy=el('small','v27-privacy');
    privacy.append(icon('safety'),el('span','',L('仅保存在本机，无需定位或详细地址。|この端末にのみ保存。位置情報や番地は不要です。|Saved on this device. No GPS or street address needed.|기기에만 저장합니다. 위치 정보나 상세 주소가 필요 없습니다.|Chỉ lưu trên thiết bị. Không cần định vị hay địa chỉ cụ thể.|စက်တွင်သာသိမ်းသည်။ တည်နေရာနှင့် လိပ်စာအပြည့် မလိုပါ။')));
    if(intro)intro.remove();
    fields.append(privacy);
    const changeLabel=edit.textContent;
    const setEditing=on=>{
      edit.textContent=on?L('取消更改|キャンセル|Cancel|취소|Hủy|မပြောင်းတော့ပါ'):changeLabel;
      if(on)form.before(bar);
      clear.hidden=!on||!data.pref;
      box.hidden=form.hidden=!on;edit.setAttribute('aria-expanded',String(on));
      if(!on&&form.contains(document.activeElement))edit.focus({preventScroll:true});
    };
    box.showEditor=()=>setEditing(true);
    const bar=el('div','v27-toolbar');
    msg.className='v27-feedback';
    bar.append(edit,msg);form.before(bar);
    form.placeRegionToolbar=heading=>{
      if(box.hidden)heading.after(bar);
    };
    setEditing(!data.pref||!data.city);
    clear.hidden=!data.pref||box.hidden;
    form.addEventListener('input',()=>msg.textContent='');
    const presets=el('div','v27-presets');
    for(const city of ['新宿区','横浜市','大阪市','京都市','名古屋市','福岡市']){
      const r=rows.find(x=>x.city===city);
      if(r)presets.append(v15Btn(city,()=>choose(r),'v27-preset'));
    }
    const search=el('div','v27-searchbox');
    search.append(icon('search'),input);
    line.append(search,more);
    box.append(cap,line,output,presets);
    clear.classList.add('v27-clear');bar.append(clear);
    form.append(box,fields);
  }
  const upcoming=(code,today=v15Today())=>v15State.tasks.filter(t=>t.id.startsWith('city-'+code+'-')&&!t.done&&t.date>=today).sort((a,b)=>a.date.localeCompare(b.date));
  function showCollections(host,r,tasks,today){
    const dates=new Map(), prefix='city-'+r.code+'-', place=r.city+' · ';
    for(const task of tasks){
      if(!/^(burn|nonburn|recycle|bulk)-/.test(task.id.slice(prefix.length)))continue;
      if(!dates.has(task.date)){
        if(dates.size===2)break;
        dates.set(task.date,[]);
      }
      dates.get(task.date).push(task.title.startsWith(place)?task.title.slice(place.length):task.title);
    }
    host.replaceChildren();
    if(!dates.size)return;
    const fmt=new Intl.DateTimeFormat(document.documentElement.lang||'ja',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric',weekday:'short'});
    host.append(el('strong','',L('我的回收日程|自分のごみ出し予定|My collection reminders|내 수거 일정|Lịch thu gom của tôi|ကျွန်ုပ်၏ အမှိုက်သိမ်းရက်များ')));
    let first=true;
    for(const [date,names] of dates){
      const when=date===today?L('今天|今日|Today|오늘|Hôm nay|ယနေ့'):
        first||dates.has(today)?L('下次|次回|Next|다음|Lần tới|နောက်တစ်ကြိမ်'):L('再下次|その次|Following|그다음|Lần kế tiếp|ထို့နောက်');
      const row=el('div','v27-pickup'), time=el('time','',fmt.format(new Date(date+'T00:00:00+09:00')));
      time.dateTime=date;
      row.append(el('span','',when),time,el('b','',names.join(' / ')));
      host.append(row);
      first=false;
    }
  }
  function schedule(r,collections){
    const box=el('div','v27-schedule'),form=el('form','v27-find'),date=el('input'),kind=el('select'),freq=el('select'),msg=el('div','muted'),list=el('div','v27-dates');
    const types=[
      ['burn',L('可燃垃圾|燃やすごみ|Burnable waste|가연 쓰레기|Rác cháy được|မီးရှို့နိုင်သောအမှိုက်')],
      ['nonburn',L('不可燃垃圾|燃やさないごみ|Non-burnable waste|불연 쓰레기|Rác không cháy|မီးမရှို့နိုင်သောအမှိုက်')],
      ['recycle',L('资源回收|資源回収|Recycling|재활용|Tái chế|ပြန်သုံးပစ္စည်း')],
      ['bulk',label('bulk')],['office',L('窗口预约|窓口予約|Office visit|방문 예약|Hẹn tại quầy|ရုံးချိန်း')]];
    for(const [id,t] of types)kind.add(new Option(t,id));
    kind.setAttribute('aria-label',L('提醒事项|予定|Reminder|알림|Lời nhắc|သတိပေးချက်'));
    freq.setAttribute('aria-label',L('重复|繰り返し|Repeat|반복|Lặp lại|ထပ်ရန်'));
    freq.add(new Option(L('仅一次|1回のみ|Once|한 번|Một lần|တစ်ကြိမ်'),'0'));
    freq.add(new Option(L('每周，共4次|毎週・計4回|Weekly × 4|매주 4회|Hàng tuần × 4|အပတ်စဉ် ၄ ကြိမ်'),'7'));
    freq.add(new Option(L('隔周，共4次|隔週・計4回|Every 2 weeks × 4|격주 4회|Hai tuần/lần × 4|နှစ်ပတ်ခြား ၄ ကြိမ်'),'14'));
    date.type='date';date.required=true;date.min=v15Today();date.max='9998-12-31';
    date.setAttribute('aria-label',L('已确认的日期|確認済みの日付|Confirmed date|확인한 날짜|Ngày đã xác nhận|အတည်ပြုရက်'));
    const submit=el('button','primary',L('加入日程|予定に追加|Add to calendar|일정 추가|Thêm lịch|ပြက္ခဒိန်ထည့်မည်'));submit.type='submit';
    msg.setAttribute('role','status');
    function render(){
      const today=v15Today(),tasks=upcoming(r.code,today);
      list.replaceChildren(...tasks.slice(0,3).map(t=>el('span','',t.date+' · '+t.title)));
      showCollections(collections,r,tasks,today);
    }
    form.onsubmit=e=>{
      e.preventDefault();
      const day=date.value,step=Number(freq.value),tasks=v15State.tasks;
      if(!LifeData.validDate(day)||day<v15Today())return;
      const prefix='city-'+r.code+'-'+kind.value+'-',pending=[];
      for(let n=0;n<(step?4:1);n++){
        const d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+step*n);
        const when=d.toISOString().slice(0,10);
        if(!LifeData.validDate(when)||when>'9998-12-31'||tasks.some(t=>t.id.startsWith(prefix)&&t.date===when&&!t.done)){
          msg.textContent=L('日期重复或超出范围，未添加。|日付が重複または範囲外です。未登録。|Duplicate or invalid date. Nothing added.|날짜 중복 또는 범위 초과로 추가되지 않았습니다.|Ngày trùng hoặc ngoài phạm vi. Chưa thêm.|ရက်ထပ်နေသည် သို့မဟုတ် မမှန်ပါ။ မထည့်ရသေးပါ။')+' '+when;return;
        }
        pending.push({id:prefix+when+'-'+Date.now(),date:when,title:r.city+' · '+kind.selectedOptions[0].text,done:false});
      }
      if(tasks.length+pending.length>300){msg.textContent=L('待办已满|予定が上限です|Task limit reached|할 일 한도 초과|Đã đầy|စာရင်းပြည့်နေသည်');return;}
      tasks.push(...pending);
      if(!v15Save()){tasks.splice(-pending.length);msg.textContent=failed();return;}
      msg.textContent=saved()+' · '+pending.map(t=>t.date).join(' / ');render();
    };
    for(const control of [kind,freq,date]){
      const field=el('label','local-field');
      field.append(el('span','',control.getAttribute('aria-label')),control);form.append(field);
    }
    form.append(submit);render();
    box.append(el('h3','',L('地区日程|地域の予定|Local calendar|지역 일정|Lịch địa phương|ဒေသပြက္ခဒိန်')),
      el('p','muted',L('请按所在街区的官方日历确认每个日期，节假日可能调整。仅写入本站待办，不会预约或推送。|町名別の公式カレンダーで祝日を含む各日を確認。サイト内の予定のみで、予約・通知は行いません。|Check each date against the official neighbourhood calendar, including holidays. Local tasks only, no bookings or push alerts.|공휴일을 포함한 날짜를 동네 일정표에서 확인하세요. 할 일에만 추가되며 예약·푸시 알림은 없습니다.|Kiểm tra từng ngày theo lịch khu phố, kể cả ngày lễ. Chỉ thêm việc, không đặt hẹn hay gửi thông báo.|ပိတ်ရက်အပါအဝင် ရက်တိုင်းကို ရပ်ကွက်ပြက္ခဒိန်ဖြင့် စစ်ပါ။ စာရင်းသာထည့်ပြီး ကြိုတင်မှာခြင်း၊ အသိပေးခြင်း မရှိပါ။')),
      form,msg,list,v15A('my-life-calendar',L('查看日程|カレンダー|Calendar|일정|Lịch|ပြက္ခဒိန်')+' →'),v15A('my-life-tasks',L('管理待办|予定の管理|Manage tasks|할 일 관리|Quản lý việc|စာရင်းပြင်ရန်')+' →'));
    const links=el('div','local-links');links.append(...box.querySelectorAll(':scope > a'));box.append(links);
    return box;
  }


  const searchTag=()=>L('外部搜索|外部検索|Web search|외부 검색|Tìm bên ngoài|ပြင်ပရှာဖွေ');
  function service(r,d,k){
    const area=v26Region(r.pref,r.city);
    const old=area&&({copy:area[1][1],nhi:area[1][3]})[k];
    const url=d.links[k]||(old&&V26Index.links[old].url),q={access:'市役所 区役所 交通アクセス',hours:'開庁時間',advice:'外国人 相談',health:'休日夜間 診療',address:'転入 転出',copy:'住民票 写し',nhi:'国民健康保険',pension:'国民年金',tax:'住民税'}[k];
    const a=v17External(url||v110Search(r.pref,r.city,q,d.url),label(k)+(url?'':' · '+searchTag()));
    a.dataset.topic=k;
    if(!url)a.classList.add('v27-search-link');
    return a;
  }
  function telephone(tel){
    const a=el('a','v27-phone',tel);a.href='tel:'+tel.replace(/-/g,'');return a;
  }
  function panel(box,r){
    const d=V27Data.details[r.code],office=el('div','v27-office'),grid=el('div','v27-grid'),address=el('div',''),nav=el('div','v27-links');
    address.append(el('h3','',r.city+'役所'),el('div','','〒'+r.zip+'  '+d.address),telephone(d.tel));
    const time=el('div','');
    time.append(el('strong','',L('平日|平日|Weekdays|평일|Ngày thường|ရုံးဖွင့်ရက်')+' '+d.hours+(d.desk?' · '+d.desk:'')),
      el('small','',L('各窗口、区役所及节假日安排可能不同，请先确认。|窓口・区役所・祝日で異なります。来庁前に確認してください。|Counters, ward offices and holidays may differ. Check before visiting.|창구·구청·공휴일별 시간이 다를 수 있습니다.|Giờ từng quầy, văn phòng quận và ngày lễ có thể khác.|ကောင်တာ၊ ရပ်ကွက်ရုံးနှင့် ပိတ်ရက်အလိုက် ကွာနိုင်သည်။')));
    const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.pref+d.address+' '+r.city+'役所');
    nav.append(d.links.access?v17External(d.links.access,label('access')):v17External(map,'Google Maps'));
    const ref=d.links.hours||d.url;
    if(ref!==d.links.access&&ref!==d.url)nav.append(v17External(ref,label('hours')));
    nav.append(v17External(d.source,'J-LIS · '+r.code));
    office.append(address,time,nav);
    const info=el('div','v27-note');info.append(v26SourcesDate([{checked:V27Data.checked}]));
    if(!d.links.health||!d.links.address||!d.links.tax||!d.links.pension||(!v26Region(r.pref,r.city)&&(!d.links.nhi||!d.links.copy)))info.append(' · ',L('外部搜索会发送地区和关键词，具体页面未核实。|外部検索は地域と検索語を送信します。検索結果は未確認です。|Web searches send the area and keywords. Results are unverified.|외부 검색 시 지역과 검색어가 전송됩니다. 결과는 미확인입니다.|Tìm bên ngoài gửi tên nơi và từ khóa. Kết quả chưa kiểm chứng.|ပြင်ပရှာလျှင် ဒေသနှင့် စကားလုံး ပို့သည်။ ရလဒ်များ မစစ်ရသေးပါ။'));
    function section(k,t,items,note){
      const block=el('div','v27-card'),links=el('div','v27-links');
      links.append(...items);
      block.dataset.service=k;
      const heading=el('h3','');heading.append(icon(k),el('span','',t));block.append(heading,links);
      if(note)block.append(el('small','muted',note));
      grid.append(block);return block;
    }
    const waste=section('waste',L('垃圾与回收|ごみ・資源|Waste & recycling|쓰레기·재활용|Rác và tái chế|အမှိုက်နှင့် ပြန်လည်အသုံးပြုမှု'),
      ['waste','calendar','bulk'].map(k=>service(r,d,k)),L('按町名或收集点查询。大件请先确认收费和申请方式。|町名・集積所で確認。粗大ごみは料金と申込方法も確認。|Look up your street or collection point. Check bulky item fees and booking rules.|동네·수거장을 확인하고 대형 폐기물 비용과 신청법을 확인하세요.|Tra tên khu hoặc điểm thu gom. Xem phí và cách đặt lịch rác lớn.|လမ်း သို့မဟုတ် သိမ်းနေရာကို စစ်ပါ။ ပစ္စည်းကြီးအတွက် အခနှင့် လျှောက်နည်းစစ်ပါ။'));
    const collections=el('div','v27-collections');
    waste.querySelector('h3').after(collections);
    const lookup=v17External('https://xn--38j9d.com/','ごみ.com · '+L('按町名查询（第三方）|町名で検索（外部サイト）|Find by area (third party)|동네별 검색(외부 사이트)|Tra theo khu phố (trang ngoài)|ရပ်ကွက်အလိုက် ရှာရန် (ပြင်ပဝဘ်ဆိုက်)'));
    collections.before(v15A('waste-tools',WasteCalendar.title()+' →'));
    waste.append(lookup);
    section('safety',L('防灾与避难|防災・避難|Hazards & evacuation|방재·대피|Thiên tai và sơ tán|ဘေးကင်းရေးနှင့် ရွှေ့ပြောင်းမှု'),[
      service(r,d,'disaster'),v17External('https://disaportal.gsi.go.jp/',L('风险地图|ハザードマップ|Hazard maps|위험 지도|Bản đồ rủi ro|အန္တရာယ်မြေပုံ')),
      v17External('https://hinanmap.gsi.go.jp/index.html',L('指定避难地点|指定緊急避難場所|Designated evacuation sites|지정 긴급 대피 장소|Điểm sơ tán|သတ်မှတ်ထားသော ဘေးလွတ်ရာ'))],
      L('按灾害类型查看。实时开放情况请以当地公告为准。|災害の種類を選択。開設状況は自治体発表で確認。|Select the hazard type. Check local notices for current openings.|재난 유형을 선택하고 개방 여부는 지역 공지를 확인하세요.|Chọn loại thiên tai và xem thông báo mở cửa tại địa phương.|ဘေးအမျိုးအစားရွေးပြီး ဖွင့်မဖွင့် ဒေသကြေညာချက်ကို စစ်ပါ။'));
    section('health',L('就医与药局|受診・薬局|Healthcare & pharmacies|진료·약국|Khám bệnh và nhà thuốc|ဆေးရုံနှင့် ဆေးဆိုင်'),[
      v17External('https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2300/initialize',L('附近医院与药局|近くの病院・薬局|Nearby clinics & pharmacies|주변 병원·약국|Bệnh viện và nhà thuốc gần đây|အနီးရှိ ဆေးရုံနှင့် ဆေးဆိုင်')),service(r,d,'health')],
      L('在「医療情報ネット」选择地区、夜间或外语条件，出发前电话确认。|医療情報ネットで地域・夜間・外国語を選び、受診前に電話で確認。|In Medical Information Net select area, night hours or language. Call before visiting.|지역·야간·언어 선택 후 전화로 확인하세요.|Chọn khu vực, ban đêm hoặc ngôn ngữ và gọi trước.|ဒေသ၊ ညချိန် သို့မဟုတ် ဘာသာစကားရွေးပြီး မသွားမီ ဖုန်းဆက်ပါ။'));
    const [center,phone,url,langs,rule]=V27Data.support[r.pref];
    const note={
      law:'法律咨询需预约。|法律相談は要予約。|Book legal consultations ahead.|법률 상담은 예약 필수입니다.|Tư vấn luật cần đặt trước.|ဥပဒေဆွေးနွေးရန် ကြိုတင်ချိန်းပါ။',
      special:'专业咨询请事先预约。|専門相談は事前予約を。|Book specialist advice ahead.|전문 상담은 먼저 예약하세요.|Đặt lịch tư vấn chuyên môn trước.|ကျွမ်းကျင်သူနှင့် ကြိုချိန်းပါ။',
      general:'一般生活咨询免预约，法律咨询需预约。|生活相談は予約不要、法律相談は要予約。|Walk in for daily life advice. Book legal advice ahead.|생활 상담은 예약 불필요, 법률 상담은 예약 필수입니다.|Tư vấn đời sống không cần hẹn, tư vấn luật cần hẹn.|နေ့စဉ်ကိစ္စအတွက် ချိန်းရန်မလိုပါ။ ဥပဒေအတွက် ကြိုချိန်းပါ။'
    }[rule];
    section('support',L('多语言咨询|多言語相談|Multilingual advice|다국어 상담|Tư vấn đa ngôn ngữ|ဘာသာစုံ ဆွေးနွေးမှု'),[
      v17External(url,center),...(phone?[telephone(phone)]:[]),...(d.links.advice?[service(r,d,'advice')]:[])],
      langs+' … · '+(note?L(note)+' ':'')+L('请确认语言服务日期和预约条件。|言語別の曜日・予約条件を確認。|Check language days and booking terms.|언어별 요일과 예약 조건을 확인하세요.|Xem lịch ngôn ngữ và điều kiện đặt hẹn.|ဘာသာအလိုက် ရက်နှင့် ချိန်းရန် စစ်ပါ။'));
    const guides=section('guides',L('办理手续|手続き|Municipal services|행정 절차|Thủ tục|လုပ်ငန်းစဉ်များ'),['address','copy','nhi','pension','tax'].map(k=>service(r,d,k)));
    guides.classList.add('v27-guides');
    const choices=el('div','v27-links'),pick=el('select');
    pick.setAttribute('aria-label',L('选择场景查看相关指南|場面別ガイド|Guides by situation|상황별 안내|Hướng dẫn theo tình huống|အခြေအနေအလိုက် လမ်းညွှန်'));
    const scenarios=V27Plan.scenarios;
    for(const [k,t] of Object.entries(scenarios))pick.add(new Option(L(t),k));
    pick.onchange=()=>choices.replaceChildren(...V27Plan.draft(pick.value,r.pref,r.city).steps.map(s=>v26Link(s.id,v26Name(s.id))));
    pick.onchange();
    guides.append(el('small','muted',L('相关指南，按个人情况核对适用条件。|関連ガイド。対象条件は個別に確認。|Related guides. Check applicability for your situation.|관련 안내입니다. 해당 조건을 확인하세요.|Hướng dẫn liên quan. Xem điều kiện áp dụng.|သက်ဆိုင်ရာ လမ်းညွှန်များ။ ကိုယ်တိုင် အခြေအနေကို စစ်ပါ။')),pick,choices,v15Btn(V28.t('procedure-planner')+' →',()=>V28.open(pick.value,r.pref,r.city)));
    const calendar=schedule(r,collections);calendar.dataset.service='schedule';
    calendar.querySelector('h3').prepend(icon('schedule'));
    // Merge the previously verified local references into the procedure section.
    const region=box.parentNode.querySelector('.v26-region');
    if(region){
      const sheet=region.querySelector('.v26-local');
      const fee=v110Service(v110D.fees||{},r.pref,r.city);
      const direct=guides.querySelector('.v27-links');
      if(Array.isArray(fee)){
        const feeText=L('住民票窗口 · 每份|住民票の窓口交付・1通|Residence record at counter, each|주민표 창구 발급 1통|Mỗi bản cư trú tại quầy|ရုံးတွင် နေထိုင်စာရင်း တစ်စောင်');
        const existing=[...region.querySelectorAll('a'),...direct.querySelectorAll('a')].find(a=>a.href===fee[1]);
        const feeLink=existing||v17External(fee[1],feeText+' ¥'+fee[0]);
        if(existing)existing.textContent=feeText+' ¥'+fee[0]+' ↗';
        else direct.append(feeLink);
        feeLink.classList.add('v27-fee');
      }
      if(sheet){
        // The dedicated references include copies, tax certificates and NHI enrolment.
        const refs=new Set([...sheet.querySelectorAll('a')].map(a=>a.href));
        for(const link of direct.querySelectorAll('a')){
          if(refs.has(link.href)||(link.dataset.topic==='copy'&&!link.classList.contains('v27-fee')))link.remove();
        }
      }
      const database=region.querySelector(':scope > a');
      if(database)guides.append(database);
      if(region.childElementCount)direct.after(region);else region.remove();
    }
    const actions=el('div','local-actions');
    actions.append(guides,calendar);
    box.replaceChildren(office,info,grid,actions);
    // Keep the full fallback when the profile cannot load. After loading, retain
    // extra sources, but do not repeat a direct link or offer a weaker search.
    const more=box.parentNode.querySelector('.v27-more');
    if(more){
      const linked=new Set([...box.querySelectorAll('a')].map(a=>a.href));
      for(const card of more.querySelectorAll('.v110-service-card')){
        const key=card.dataset.service;
        const covered=['waste','support','health','safety'].includes(key)||
          (key==='guides'&&!!(d.links.copy||v26Region(r.pref,r.city)));
        if(linked.has(card.href)||(covered&&card.dataset.search))card.remove();
      }
    }
  }
  function mount(out,pref,city){
    const r=V27Plan.area(pref,city);
    out.classList.toggle('v27-active',!!r);
    const heading=out.querySelector('.v110-region-header h2');
    const place=el('span','',heading.textContent);
    heading.replaceChildren(icon('city'),place);
    if(!r)return;
    const box=el('div','v27');out.append(box);
    function load(){
      box.textContent='…';
      V25Data.load('city').then(()=>{
        if(box.isConnected)panel(box,r);
      },()=>box.replaceChildren(v15Btn(L('重新加载地区资料|地域情報を再読込|Retry local data|지역 정보 다시 로드|Tải lại dữ liệu|ပြန်တင်ရန်'),load)));
    }
    load();
  }
  return {selector,mount,shortcut,searchRows,openCity,postalLinks,title,service,icon};
})();
