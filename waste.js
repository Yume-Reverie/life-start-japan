'use strict';
// Collection days are Japan civil dates. Use UTC only for arithmetic on the date strings.
const WasteCalendar = (() => {
  const L = s => v26L(s);
  const title = () => L('垃圾分类与收集日历|ごみ分別・収集カレンダー|Waste sorting & collection calendar|분리배출·수거 달력|Phân loại và lịch thu gom rác|အမှိုက်ခွဲခြားမှုနှင့် သိမ်းရက်ပြက္ခဒိန်');
  const prefectures = {'練馬区':'東京都','新宿区':'東京都','文京区':'東京都','横浜市':'神奈川県','川崎市':'神奈川県','大阪市':'大阪府'};
  const guide = {
    '文京区':'https://www.city.bunkyo.lg.jp/b039/p000928.html',
    '川崎市':'https://www.city.kawasaki.jp/300/page/0000040087.html',
    '練馬区':'https://www.city.nerima.tokyo.jp/kurashi/gomi/wakekata/bunbetsu/index.html',
    '新宿区':'https://www.city.shinjuku.lg.jp/content/000419966.pdf',
    '大阪市':'https://www.city.osaka.lg.jp/kankyo/page/0000009337.html',
    '横浜市':'https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/gomi/dashikata.html'
  };
  const labels = {
    bunkyo:'废纸、瓶罐、PET 瓶|古紙・びん・缶・ペットボトル|Paper, bottles, cans & PET|폐지·병·캔·페트병|Giấy, chai, lon và PET|စက္ကူ၊ ပုလင်း၊ ဘူးနှင့် PET',
    kawasaki:'瓶罐、PET 瓶、废干电池|びん・缶・ペットボトル・使用済み乾電池|Bottles, cans, PET & used dry cells|병·캔·페트병·폐건전지|Chai, lon, PET và pin khô đã dùng|ပုလင်း၊ ဘူး၊ PET နှင့် ဓာတ်ခဲဟောင်း',
    mixedPaper:'混合废纸|ミックスペーパー|Mixed paper|혼합 폐지|Giấy hỗn hợp|စက္ကူရော',
    smallMetal:'小件金属|小物金属|Small metal items|소형 금속|Kim loại nhỏ|သတ္တုပစ္စည်းငယ်များ',
    burn:'可燃垃圾|燃やすごみ|Burnable|가연성|Rác đốt được|မီးရှို့နိုင်သောအမှိုက်',
    normal:'普通垃圾|普通ごみ|General waste|일반 쓰레기|Rác thường|သာမန်အမှိုက်',
    nonburn:'不可燃垃圾|不燃ごみ|Non-burnable|불연성|Rác không đốt được|မီးမရှို့နိုင်သောအမှိုက်',
    metal:'金属、陶瓷、玻璃|金属・陶器・ガラス|Metal, ceramics, glass|금속·도기·유리|Kim loại, gốm, thủy tinh|သတ္တု၊ ကြွေ၊ ဖန်',
    plastic:'可回收塑料|プラスチック資源|Plastics|플라스틱|Nhựa|ပလတ်စတစ်',
    osaka:'资源垃圾|資源ごみ|Recyclables|재활용품|Rác tái chế|ပြန်သုံးနိုင်ပစ္စည်း',
    resource:'资源回收|資源|Recyclables|재활용품|Rác tái chế|ပြန်သုံးနိုင်ပစ္စည်း',
    pack:'塑料包装、废纸|容器包装プラスチック・古紙|Plastic packaging & paper|플라스틱 포장·폐지|Bao bì nhựa và giấy|ပလတ်စတစ်ထုပ်ပိုးနှင့် စက္ကူ',
    paper:'废纸、旧衣|古紙・衣類|Paper & clothing|폐지·의류|Giấy và quần áo|စက္ကူနှင့် အဝတ်',
    bottle:'玻璃瓶、罐|びん・缶|Glass bottles & cans|병·캔|Chai thủy tinh và lon|ဖန်ပုလင်း၊ ဘူး',
    pet:'PET 瓶|ペットボトル|PET bottles|페트병|Chai PET|ပလတ်စတစ်ပုလင်း',
    bcp:'罐、玻璃瓶、PET 瓶|缶・びん・ペットボトル|Cans, glass & PET bottles|캔·병·페트병|Lon, chai thủy tinh và PET|ဘူး၊ ဖန်ပုလင်းနှင့် PET',
    misc:'杂类垃圾|雑ごみ|Mixed waste|혼합 쓰레기|Rác hỗn hợp|အမှိုက်စုံ'
  };
  // Cabinet Office, https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html
  // A holiday label does not imply that municipal collection stops.
  const holidays = {
    '2027-01-01':'元日','2027-01-11':'成人の日','2027-02-11':'建国記念の日',
    '2027-02-23':'天皇誕生日','2027-03-21':'春分の日','2027-03-22':'振替休日'
  };
  const iso = d => d.toISOString().slice(0,10);
  function shift(day,n) {
    const d=new Date(day+'T00:00:00Z');
    d.setUTCDate(d.getUTCDate()+n);
    return iso(d);
  }
  function collect(table,city,rule,day) {
    if (!rule || day<table.start || day>table.end) return null;
    const date=new Date(day+'T00:00:00Z');
    const ordinal=String(Math.ceil(date.getUTCDate()/7)), weekday=String(date.getUTCDay());
    const scheduled=Object.keys(rule).filter(k=>{
      const [days,nth]=rule[k].split(':');
      return days.includes(weekday) && (!nth || nth.includes(ordinal));
    });
    const closed=city.closed.some(([from,to])=>day>=from && day<=to);
    return {day,closed,scheduled,items:closed?[]:scheduled};
  }
  function weekdays(){
    if(activeLocale()==='my')return ['နွေ','လာ','ဂါ','ဟူး','တေး','ကြာ','စနေ'];
    const fmt=new Intl.DateTimeFormat(document.documentElement.lang,{weekday:'short',timeZone:'UTC'});
    return Array.from({length:7},(_,i)=>fmt.format(new Date(Date.UTC(2027,0,3+i))));
  }
  const action = (label,run,cls='') => {
    const b=el('button','wc-btn '+cls,label);
    b.type='button';
    b.onclick=run;
    return b;
  };
  const label = key => L(labels[key]);
  const item = key => {
    const tag=el('span','wc-item',label(key));
    tag.dataset.kind=key;
    return tag;
  };
  const official = () => L('官方收集表|自治体の収集表|Official timetable|공식 수거표|Lịch chính thức|တရားဝင်ဇယား');
  const lookup = () => L('官方分类指南|分別ガイド|Official sorting guide|공식 분리배출 안내|Hướng dẫn phân loại|တရားဝင်ခွဲခြားလမ်းညွှန်');
  const holiday = () => L('节假日调整|祝日・年末年始|Holiday changes|공휴일 변경|Thay đổi dịp lễ|ပိတ်ရက်အပြောင်းအလဲ');
  const cancelled = () => L('停收|収集休み|Suspended|수거 휴무|Tạm ngừng|မသိမ်းပါ');
  const todayText = () => L('今天|今日|Today|오늘|Hôm nay|ယနေ့');
  const saveFailed = () => L('无法保存，请检查存储空间和待办数量。|保存できません。空き容量と予定件数をご確認ください。|Could not save. Check storage and your task limit.|저장 공간과 일정 수를 확인하세요.|Kiểm tra bộ nhớ và số công việc.|သိုလှောင်မှုနှင့် အလုပ်အရေအတွက်ကို စစ်ပါ။');
  const regionLabel = () => L('市区町村|市区町村|Municipality|시구정촌|Thành phố, quận|မြို့နယ်');
  function addButton(entry,city) {
    const code=V27Plan.area(prefectures[city],city)?.code;
    if(!code || !entry.items.length || entry.day<v15Today())return null;
    const kind=entry.items.includes('burn')||entry.items.includes('normal')?'burn':entry.items.some(k=>k==='metal'||k==='nonburn')?'nonburn':'recycle';
    const id='city-'+code+'-'+kind+'-'+entry.day+'-waste';
    const exists=()=>v15State.tasks.some(t=>t.id===id);
    const calendar=()=>v15A('my-life-calendar',L('已加入日程|予定を確認|View in calendar|일정 보기|Xem lịch|ပြက္ခဒိန်ကြည့်ရန်')+' →');
    if(exists())return calendar();
    const button=action('＋ '+L('加入日程|予定に追加|Add to calendar|일정 추가|Thêm vào lịch|ပြက္ခဒိန်ထည့်ရန်'),()=>{
      if(!exists()){
        if(v15State.tasks.length>=300){button.textContent=saveFailed();return;}
        v15State.tasks.push({id,date:entry.day,title:city+' · '+entry.items.map(label).join(' / '),done:false});
        if(!v15Save()){v15State.tasks.pop();button.textContent=saveFailed();return;}
      }
      button.replaceWith(calendar());
    });
    return button;
  }

  function renderCalendar(host,city,rule,table,today) {
    const area=table.cities[city], at=day=>collect(table,area,rule,day);
    let selected=today;
    for(let d=shift(today,1);d<=table.end;d=shift(d,1)){
      if(at(d).items.length){selected=d;break;}
    }
    const next=selected;
    const week=weekdays();
    const dateLabel=day=>Number(day.slice(5,7))+'/'+Number(day.slice(8))+' '+week[new Date(day).getUTCDay()];
    const agenda=el('div','wc-agenda');
    const none=()=>L('无收集安排|収集なし|No collection|수거 없음|Không thu gom|သိမ်းရန်မရှိ');
    function entryCard(entry,caption) {
      const card=el('div','wc-entry');
      card.append(el('strong','wc-caption',caption),el('b','wc-date',dateLabel(entry.day)));
      if(!entry.items.length)card.append(el('span','wc-empty',entry.closed?cancelled():none()));
      else card.append(...entry.items.map(item));
      return card;
    }
    agenda.append(entryCard(at(today),todayText()));
    if(next!==today)agenda.append(entryCard(at(next),L('下次收集|次の収集|Next collection|다음 수거|Lần tiếp theo|နောက်တစ်ကြိမ်')));
    const month=el('div','wc-month'), detail=el('div','wc-detail');
    function draw(focus=false){
      month.replaceChildren();
      const first=selected.slice(0,7)+'-01';
      const firstWeekday=new Date(first).getUTCDay();
      const last=iso(new Date(Date.UTC(+first.slice(0,4),+first.slice(5,7),0)));
      const top=el('div','wc-month-bar');
      const prev=action('‹',()=>{selected=shift(first,-1);draw(true);});
      const forward=action('›',()=>{selected=shift(last,1);draw(true);});
      prev.disabled=first<=table.start;
      forward.disabled=last>=table.end;
      prev.setAttribute('aria-label',L('上个月|前月|Previous month|지난달|Tháng trước|ယခင်လ'));
      forward.setAttribute('aria-label',L('下个月|翌月|Next month|다음 달|Tháng sau|နောက်လ'));
      top.append(el('strong','',first.slice(0,7).replace('-',' / ')),action(todayText(),()=>{selected=today;draw(true);}),prev,forward);
      const grid=el('div','wc-grid');
      grid.append(...week.map(name=>el('span','wc-dow',name)));
      for(let i=0;i<firstWeekday;i++)grid.append(el('span'));
      for(let day=first;day<=last;day=shift(day,1)){
        const entry=at(day), btn=action(String(+day.slice(8)),()=>{selected=day;draw(true);},'wc-day');
        btn.disabled=!entry;
        btn.dataset.day=day;
        if(holidays[day]){btn.classList.add('wc-holiday');btn.title=holidays[day];}
        btn.setAttribute('aria-pressed',String(day===selected));
        if(day===today)btn.setAttribute('aria-current','date');
        const marks=el('span','wc-marks');
        marks.setAttribute('aria-hidden','true');
        if(entry?.closed){marks.textContent='×';btn.classList.add('wc-closed');}
        for(const k of entry?.items||[]){const dot=el('i');dot.dataset.kind=k;marks.append(dot);}
        btn.setAttribute('aria-label',day+' '+(holidays[day]||'')+' '+(!entry?'':entry.closed?cancelled():entry.items.map(label).join('、')||none()));
        btn.append(marks);
        grid.append(btn);
      }
      month.append(top,grid);
      const event=at(selected), add=addButton(event,city);
      detail.replaceChildren(el('strong','',dateLabel(selected)+(holidays[selected]?' · '+holidays[selected]:'')),...event.items.map(item));
      if(!event.items.length)detail.append(el('span','',event.closed?cancelled():none()));
      if(add)detail.append(add);
      if(focus)grid.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    }
    draw();
    const left=el('div','wc-panel');
    left.append(agenda,month,detail);
    const right=el('div','wc-aside');
    const changes=el('section','wc-changes');
    changes.append(el('h3','',holiday()));
    for(const [from,to] of area.closed){
      changes.append(el('strong','',from.slice(5).replace('-','/')+' – '+to.slice(5).replace('-','/')+' · '+cancelled()));
      for(let d=from;d<=to;d=shift(d,1)){
        const entry=at(d);
        if(entry?.scheduled.length)changes.append(el('div','wc-skip',dateLabel(d)+'　'+entry.scheduled.map(label).join('、')));
      }
    }
    if(city==='川崎市'){
      changes.append(el('p','wc-holiday-note',L('小件金属与大件垃圾 12/29 至 1/3 停收。大件垃圾需另行预约。|小物金属・粗大ごみは12/29〜1/3休止。粗大ごみは事前申込制です。|No small metal or bulky waste Dec 29–Jan 3. Book bulky waste separately.|12/29~1/3 소형 금속·대형 쓰레기 수거 중지. 대형 쓰레기는 별도 예약하세요.|Không thu kim loại nhỏ và rác cồng kềnh từ 29/12 đến 3/1. Cần hẹn riêng cho rác cồng kềnh.|၁၂/၂၉ မှ ၁/၃ ထိ သတ္တုအသေးနှင့် အမှိုက်ကြီး မသိမ်းပါ။ အမှိုက်ကြီးကို သီးသန့်ကြိုတင်မှာပါ။')));
    }
    const nextHoliday=Object.keys(holidays).find(day=>day>=today&&at(day)?.items.length);
    if(nextHoliday){
      changes.append(el('p','wc-holiday-note',dateLabel(nextHoliday)+' · '+holidays[nextHoliday]+'　'+L('按常规收集|通常収集|Regular collection|정상 수거|Thu gom như thường|ပုံမှန်သိမ်းရက်')));
    }
    if(city==='大阪市' && today<='2027-01-09')changes.append(el('p','',L('12/25 至 1/9，收集日请在早上 8:30 前投放。|12/25～1/9は収集日の朝8時30分までに。|Dec 25–Jan 9, put waste out by 8:30 am on collection days.|12/25~1/9 수거일 오전 8:30까지 배출.|25/12–9/1, bỏ rác trước 8:30 sáng ngày thu gom.|12/25 မှ 1/9 အထိ နံနက် 8:30 မတိုင်မီ ထုတ်ပါ။')));
    changes.append(v17External(area.notice,L('年末年初公告|年末年始のお知らせ|New Year notice|연말연시 안내|Thông báo năm mới|နှစ်သစ်ကြေညာချက်')));
    const sorting=el('section','wc-sorting');
    sorting.append(el('h3','',L('分类与常规收集日|分別と通常の収集日|Sorting & regular days|분리배출과 정기 수거|Phân loại và lịch thường kỳ|အမျိုးအစားနှင့် ပုံမှန်ရက်')));
    for(const [key,value] of Object.entries(rule)){
      if(!value)continue;
      const row=el('div','wc-rule');
      const [d,nth]=value.split(':');
      const tag=item(key),jp=labels[key].split('|')[1];
      const nthText=nth?L('每月第|毎月第|Monthly #|매월 |Tuần |လစဉ် ')+nth.split('').join('、')+' ':'';
      row.append(tag,el('strong','',nthText+d.split('').map(x=>week[x]).join(' / ')));
      const examples={bcp:'缶・びん・ペットボトル',osaka:'空き缶・空きびん・ペットボトル',resource:'古紙・びん・缶・ペットボトル・資源プラスチック',burn:'生ごみ',normal:'生ごみ',paper:'新聞・段ボール・古着',pack:'容器包装プラスチック・古紙'};
      const hint=examples[key]||jp;
      if(tag.textContent!==hint)row.append(el('small','',hint));
      sorting.append(row);
    }
    if(city==='大阪市'&&!rule.paper)sorting.append(el('p','',L('废纸、旧衣请查社区回收安排。|古紙・衣類は地域の回収案内を確認してください。|Check community dates for paper and clothing.|폐지·의류는 지역 안내를 확인하세요.|Xem lịch địa phương cho giấy và quần áo.|စက္ကူနှင့် အဝတ်အတွက် ဒေသကြေညာချက်စစ်ပါ။')));
    if(city==='横浜市')sorting.append(el('p','',L('废纸、旧布按社区日程回收。|古紙・古布は地域の集団回収日を確認。|Check community schedules for paper and textiles.|폐지·헌 천은 지역 일정 확인.|Xem lịch khu phố cho giấy và vải.|စက္ကူနှင့် အဝတ်အတွက် ဒေသဇယားကို စစ်ပါ။')));
    sorting.append(v17External(guide[city],lookup()));
    right.append(changes,sorting);
    host.append(left,right);
  }

  function fallback(host){
    const panel=el('details','wc-more');
    const form=el('form','wc-fields');
    function field(caption,example){
      const wrapper=el('label','',caption), input=el('input');
      input.placeholder=example;input.maxLength=50;
      wrapper.append(input);form.append(wrapper);
      return input;
    }
    const city=field(regionLabel(),'京都市');
    city.value=v15State.smart.city||'';
    city.required=true;
    const thing=field(L('物品（日文）|品目|Item (Japanese)|품목(일본어)|Vật dụng (tiếng Nhật)|ပစ္စည်း (ဂျပန်ဘာသာ)'),'電池');
    const search=el('button','wc-btn',L('用 Google 查自治体网站|Google で自治体サイトを検索|Search municipal sites via Google|Google로 지자체 검색|Tìm trang địa phương qua Google|Google ဖြင့် မြို့နယ်ရှာရန်')+' ↗');
    search.type='submit';
    form.append(search);
    form.onsubmit=e=>{
      e.preventDefault();
      if(city.value.trim())window.open('https://www.google.com/search?q='+encodeURIComponent('site:lg.jp '+city.value.trim()+' ごみ '+(thing.value.trim()?'分別 '+thing.value.trim():'収集日 カレンダー')),'_blank','noopener,noreferrer');
    };
    panel.append(el('summary','',L('其他地区与物品查询|その他の地域・品目検索|Other areas & item lookup|다른 지역·품목 검색|Khu vực khác và tra đồ vật|အခြားနေရာနှင့် ပစ္စည်းရှာရန်')), form,
      v15A('support-0',L('查找自治体网站|自治体のサイト|Municipality websites|지자체 홈페이지|Trang web địa phương|မြို့နယ်ဝက်ဘ်ဆိုက်များ')+' →'));
    host.append(panel);
  }

  function townFinder(table,selectTown){
    const box=el('div','wc-finder'),field=el('input'),results=el('div','wc-matches'),note=el('small');
    const prompt=L('搜索町名，如小石川、浅田|町名を検索（小石川、浅田など）|Search towns, e.g. 小石川, 浅田|동네 검색 (小石川, 浅田 등)|Tìm tên khu phố, ví dụ 小石川|ရပ်ကွက်ရှာရန် ဥပမာ 小石川');
    results.lang='ja';
    field.type='search';field.placeholder=prompt;field.setAttribute('aria-label',prompt);
    field.autocomplete='off';field.maxLength=60;
    note.setAttribute('role','status');
    const normalize=s=>s.normalize('NFKC').replace(/\s/g,'').toLowerCase();
    const placeKey=activeLocale()==='zh-Hant'?s=>traditional(normalize(s)):normalize;
    const towns=[];
    for(const [city,area] of Object.entries(table.cities)){
      for(const [ward,w] of Object.entries(area.wards)){
        const place=ward===city?city:city+' '+ward;
        for(const town of Object.keys(w.towns))towns.push({city,ward,town,place,key:placeKey(place+town)});
      }
    }
    function find(){
      results.replaceChildren();note.textContent='';
      const q=placeKey(field.value);
      if(!q)return;
      const matches=towns.filter(t=>t.key.includes(q)).sort((a,b)=>Number(placeKey(b.town)===q)-Number(placeKey(a.town)===q));
      note.textContent=matches.length?Math.min(8,matches.length)+' / '+matches.length:
        L('未找到町名，可按地区选择或查下方其他地区。|該当なし。地域を選ぶか下の他地域検索をご利用ください。|No match. Select an area or try other areas below.|지역을 선택하거나 다른 지역을 검색하세요.|Không tìm thấy. Chọn khu vực bên dưới.|မတွေ့ပါ။ အောက်ရှိဒေသကို ရွေးပါ။');
      for(const t of matches.slice(0,8)){
        const b=action('',()=>{
          reset();
          selectTown(t.city,t.ward,t.town);
        },'wc-match');
        b.append(el('strong','',t.town),el('span','',t.place),V27.icon('arrow'));results.append(b);
      }
    }
    function reset(){field.value='';find();}
    field.oninput=find;
    field.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Escape')reset();
      if(e.key==='ArrowDown'){e.preventDefault();results.firstElementChild?.focus();}
      if(e.key==='Enter'&&results.childElementCount===1)results.firstElementChild.click();
    };
    const wrap=el('div','wc-lookup');
    wrap.append(V27.icon('search'),field);
    box.append(wrap,note,results);
    return {box,reset};
  }
  function mount(host,table){
    const address=el('div','wc-address'),fields=el('div','wc-fields'),info=el('div','wc-info');
    const results=el('div','wc-results'),status=el('div','wc-status');
    status.setAttribute('role','status');
    const finder=townFinder(table,(city,ward,town)=>{
      values.splice(0,values.length,city,ward,town);
      update();
      const next=fields.querySelector('[data-area="3"],[data-area="4"]');
      if(next)next.focus();
      else {status.tabIndex=-1;status.focus();}
    });
    address.append(finder.box,fields,info,status);
    host.replaceChildren(address,results);
    fallback(host);
    const cities=Object.fromEntries(Object.keys(prefectures).filter(c=>table.cities[c]).map(c=>[c,table.cities[c]]));
    const home=v15State.smart.city||'';
    const initial=Object.keys(cities).find(c=>home.startsWith(c));
    const saved=v15State.center.wasteArea||[];
    const values=saved.length?[...saved]:initial?[initial,home.slice(initial.length)]:[];
    const empty=L('请选择|選択してください|Select|선택|Chọn|ရွေးပါ');
    const pick=(idx,name,options,display=x=>x,auto=false)=>{
      const keys=Object.keys(options);
      if(!keys.includes(values[idx]))values.length=idx;
      if(auto && keys.length===1){values[idx]=keys[0];return keys[0];}
      const wrapper=el('label','',name);
      const select=el('select');
      select.dataset.area=String(idx);
      select.add(new Option(empty,''));
      for(const k of keys){
        const option=new Option(display(k),k);
        option.lang='ja';select.add(option);
      }
      select.value=values[idx]||'';
      select.onchange=()=>{
        values.length=idx;values.push(select.value);
        update();
        fields.querySelector('[data-area="'+idx+'"]').focus({preventScroll:true});
      };
      wrapper.append(select);fields.append(wrapper);
      return select.value;
    };
    function choose(city,area){
      const ward=pick(1,L('区|区|Ward|구|Quận|ခရိုင်'),area.wards,x=>x,true);
      if(!ward)return;
      const sub=area.wards[ward];
      info.append(v17External(sub.url,official()));
      const town=pick(2,L('町名|町名|Town|동네|Khu phố|ရပ်ကွက်'),sub.towns);
      if(!town)return;
      const townData=sub.towns[town];
      const chome=pick(3,L('丁目|丁目|Chōme|초메|Chōme|လမ်းပိုင်း'),townData,x=>x,Object.hasOwn(townData,'全域'));
      if(!chome)return;
      let rid=townData[chome];
      if(typeof rid==='object'){
        const part=pick(4,L('番地或楼栋|番地・建物|Block or building|번지·건물|Số nhà hoặc tòa nhà|လမ်း သို့မဟုတ် အဆောက်အအုံ'),rid);
        if(!part)return;
        rid=rid[part];
      }
      const rule=table.rules[rid],today=v15Today();
      if(!rule||!Object.values(rule).length||Object.values(rule).some(s=>!s)||today<table.start||today>table.end){
        status.textContent=L('该范围或日期的日程需向当地确认。|この地域・期間は自治体にご確認ください。|Confirm this area or date with the municipality.|해당 지역·기간은 지자체에 확인하세요.|Hỏi địa phương về khu vực hoặc ngày này.|ဒေသ သို့မဟုတ် နေ့ရက်ကို မြို့နယ်တွင် စစ်ပါ။');
        info.append(v17External(guide[city],lookup()),v17External(area.notice,holiday()));
        return;
      }
      status.replaceChildren(el('span','',values.filter((v,i)=>!(i===1&&v===city)&&v!=='全域').join(' ')),el('span','',L('日程截至|収集予定は|Schedule through|일정 종료|Lịch đến|သိမ်းရက်ဇယား နောက်ဆုံးရက်')+' '+table.end));
      status.firstElementChild.lang='ja';
      const remember=action('',()=>{
        const before=v15State.center.wasteArea;
        v15State.center.wasteArea=same()?[]:[...values];
        if(!v15Save()){v15State.center.wasteArea=before;status.textContent=saveFailed();return;}
        sync();
      });
      const same=()=>JSON.stringify(v15State.center.wasteArea)===JSON.stringify(values);
      function sync(){
        remember.textContent=same()?L('取消记住|保存を解除|Forget area|지역 삭제|Bỏ ghi nhớ|မှတ်ထားမှုဖယ်ရန်'):L('在本机记住地区|この端末に保存|Remember on device|기기에 저장|Lưu trên thiết bị|စက်တွင်မှတ်ရန်');
      }
      sync();info.prepend(remember);
      renderCalendar(results,city,rule,table,today);
    }
    function update(){
      finder.reset();fields.replaceChildren();info.replaceChildren();results.replaceChildren();status.textContent='';
      const city=pick(0,regionLabel(),cities,c=>prefectures[c]+' '+c);
      if(city)choose(city,table.cities[city]);
      else {
        const groups={};
        for(const [name,c] of Object.entries(cities)){
          const n=Object.keys(c.wards).length;
          (groups[prefectures[name]]??=[]).push(n>1?name+' '+n+'区':name);
        }
        for(const [pref,names] of Object.entries(groups)){
          const line=el('div','wc-coverage');
          line.lang='ja';
          line.append(el('strong','',pref),el('span','',names.join(' · ')));
          status.append(line);
        }
      }
      if(!results.childElementCount){
        const list=el('div','wc-places');
        for(const [c,area] of Object.entries(cities)){
          if(city&&city!==c)continue;
          const entry=el('section','wc-place');
          const name=el(city?'strong':'button','wc-name',c);
          name.lang='ja';
          if(!city){
            name.type='button';
            name.onclick=()=>{
              values.splice(0,values.length,c);
              update();
              fields.querySelector('select[data-area]:not([data-area="0"])')?.focus();
            };
          }
          entry.append(name,v17External(guide[c],lookup()),v17External(area.notice,holiday()));
          list.append(entry);
        }
        if(!info.childElementCount||!status.textContent)results.append(list);
      }
    }
    update();
    if(home&&!initial&&!saved.length)host.querySelector('details').open=true;
  }

  let loading;
  function render(root){
    const host=el('div','wc-app');
    root.append(el('h1','',title()),host);
    if(window.WasteData){mount(host,window.WasteData);return;}
    if(!loading)loading=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.onload=()=>window.WasteData?resolve(window.WasteData):reject();
      script.onerror=reject;
      script.src='waste-data.js';
      document.head.append(script);
    });
    host.setAttribute('aria-busy','true');
    loading.then(data=>{
      if(host.isConnected){host.removeAttribute('aria-busy');mount(host,data);}
    },()=>{
      loading=null;host.removeAttribute('aria-busy');
      host.append(el('p','',L('收集表尚未下载，请联网重试。|収集表を読み込めません。再接続してください。|Reconnect to load the timetable.|연결 후 다시 시도하세요.|Kết nối lại để tải lịch.|ဇယားအတွက် ပြန်ချိတ်ပါ။')));
      fallback(host);
    });
  }
  return {title,render,collect,shift};
})();
