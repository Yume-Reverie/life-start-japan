'use strict';
const LifeCenter=(()=>{
  const D=LifeData, S=()=>v15State.center, today=v15Today, L=v111T, btn=v15Btn, link=v15A;
  const words={
    edit:['编辑','編集','Edit',"편집", "Sửa", "ပြင်ရန်"],save:['保存','保存','Save',"저장", "Lưu", "သိမ်းရန်"],cancel:['取消','キャンセル','Cancel',"취소", "Hủy", "ပယ်ဖျက်ရန်"],
    del:['删除','削除','Delete',"삭제", "Xóa", "ဖျက်ရန်"],remove:['删除这条记录？','この記録を削除しますか？','Delete this entry?',"이 기록을 삭제할까요?", "Xóa mục này?", "ဤမှတ်တမ်းကို ဖျက်မလား။"],
    add:['添加','追加','Add',"추가", "Thêm", "ထည့်ရန်"],newTask:['添加日程','予定を追加','Add event',"일정 추가", "Thêm lịch", "အစီအစဉ်ထည့်ရန်"],task:['待办','予定','Task',"할 일", "Việc cần làm", "လုပ်စရာ"],
    date:['日期','日付','Date',"날짜", "Ngày", "ရက်စွဲ"],today:['今天','今日','Today',"오늘", "Hôm nay", "ယနေ့"],week:['周','週','Week',"주", "Tuần", "အပတ်"],month:['月','月','Month',"월", "Tháng", "လ"],
    prev:['上一期','前へ','Previous',"이전", "Trước", "ရှေ့သို့"],next:['下一期','次へ','Next',"다음", "Sau", "နောက်သို့"],all:['全部','すべて','All',"전체", "Tất cả", "အားလုံး"],
    no:['这一天没有安排。','この日の予定はありません。','Nothing scheduled for this date.',"이날은 일정이 없습니다.", "Ngày này chưa có lịch.", "ဤနေ့အတွက် အစီအစဉ်မရှိပါ။"],
    expiry:['在留期限','在留期限','Residence expiry',"체류 기한", "Hạn lưu trú", "နေထိုင်ခွင့်သက်တမ်း"],prepare:['开始准备更新','更新準備の開始','Start renewal preparation',"갱신 준비 시작", "Bắt đầu chuẩn bị gia hạn", "သက်တမ်းတိုးရန် စပြင်ဆင်မည်"],
    kit:['防灾','防災','Safety',"재난 대비", "Phòng thiên tai", "ဘေးအန္တရာယ်ပြင်ဆင်မှု"],check:['检查防灾物资','備蓄点検','Check supplies',"비상용품 점검", "Kiểm tra đồ dự phòng", "အရေးပေါ်ပစ္စည်းများ စစ်ရန်"],bill:['计划付款','支払予定','Planned bill',"결제 예정", "Dự chi", "ပေးချေရန်"],
    study:['学习','学習','Study',"학습", "Học tập", "လေ့လာမှု"],review:['生字复习','漢字の復習','Character review',"한자 복습", "Ôn chữ Hán", "ခန်းဂျီး ပြန်လေ့ကျင့်ရန်"],work:['工时','勤務','Hours',"근무 시간", "Giờ làm", "အလုပ်ချိန်"],
    clear:['这会一并清除账本、学习计划、准备清单、提醒和自定义布局。','家計・学習計画・リスト・通知・配置も削除します。','Includes ledger, study plans, checklists, reminders and layout.'],
    replace:['会同时替换教材进度、PDF页码和个人教材链接。','教科書記録、PDFのページ、リンクも置き換えます。','Also replaces textbook records, PDF positions and saved book links.'],
    legacy:['旧备份不含新版计划和账本，恢复后这些数据将清空。','旧形式のため新しい計画と家計簿は消去されます。','Older backup. Restoring clears newer plans and ledger entries.'],
    metrics:['生活概况','生活の概要','At a glance',"생활 요약", "Tổng quan", "ခြုံငုံကြည့်ရန်"],agenda:['近期日程','直近の予定','Up next',"다가오는 일정", "Lịch sắp tới", "လာမည့်အစီအစဉ်"],
    shortcuts:['快捷操作','クイック操作','Quick actions',"바로가기", "Thao tác nhanh", "အမြန်လုပ်ဆောင်ချက်များ"],library:['教材与阅读','教科書・閲覧','Reading',"교과서와 독서", "Sách và đọc", "ဖတ်စာအုပ်များ"],
    pins:['固定工具','固定ツール','Pinned tools',"고정 도구", "Công cụ đã ghim", "ပင်ထိုးထားသော ကိရိယာများ"],layout:['自定义总览','概要を編集','Customize',"화면 편집", "Tùy chỉnh", "ပြင်ဆင်ရန်"],
    compact:['紧凑布局','コンパクト表示','Compact layout',"간결하게 표시", "Hiển thị gọn", "အကျဉ်းပြရန်"],empty:['还没有记录','記録はありません','No entries yet',"기록 없음", "Chưa có dữ liệu", "မှတ်တမ်းမရှိပါ"],
    limit:['已达到保存上限。请先整理旧记录。','上限に達しました。古い記録を整理してください。','Limit reached. Remove older entries first.'],
    food:['餐饮','食費','Food',"식비", "Ăn uống", "အစားအသောက်"],home:['居住','住居','Housing',"주거", "Nhà ở", "အိမ်ရာ"],travel:['交通','交通','Transit',"교통", "Đi lại", "သွားလာမှု"],pay:['工资','給与','Pay',"급여", "Lương", "လစာ"],
    other:['其他','その他','Other',"기타", "Khác", "အခြား"],in:['收入','収入','Income',"수입", "Thu nhập", "ဝင်ငွေ"],out:['支出','支出','Expense',"지출", "Chi tiêu", "အသုံးစရိတ်"],
    balance:['实际结余','収支差額','Net balance',"실제 잔액", "Số dư thực tế", "လက်ကျန်ငွေ"],amount:['金额（円）','金額（円）','Amount (JPY)',"금액(엔)", "Số tiền (yên)", "ငွေပမာဏ (ယန်း)"],
    category:['分类','分類','Category',"분류", "Danh mục", "အမျိုးအစား"],note:['备注','メモ','Note',"메모", "Ghi chú", "မှတ်ချက်"],ledger:['记一笔','記録を追加','New entry',"거래 추가", "Thêm giao dịch", "စာရင်းထည့်ရန်"],
    target:['目标页数或次数','目標ページ・回数','Target page or count',"목표 페이지 또는 횟수", "Số trang hoặc số lần mục tiêu", "စာမျက်နှာ သို့မဟုတ် အကြိမ်ရေ"],goal:['学习计划','学習計画','Study plan',"학습 계획", "Kế hoạch học", "သင်ယူမှု အစီအစဉ်"],
    due:['目标日期','目標日','Target date',"목표일", "Ngày mục tiêu", "သတ်မှတ်ရက်"],name:['名称','名前','Name',"이름", "Tên", "အမည်"],progress:['当前进度','現在の進捗','Progress',"현재 진도", "Tiến độ", "တိုးတက်မှု"],
    complete:['已完成','完了','Complete',"완료", "Hoàn thành", "ပြီးပါပြီ"],undo:['重新打开','再開','Reopen',"다시 열기", "Mở lại", "ပြန်ဖွင့်ရန်"],more:['显示更多','さらに表示','Show more',"더 보기", "Xem thêm", "ထပ်ကြည့်ရန်"],
    saved:['已保存到本机','端末に保存しました','Saved locally',"기기에 저장됨", "Đã lưu trên thiết bị", "စက်တွင် သိမ်းပြီးပါပြီ"],late:['已过期','期限超過','Overdue',"기한 초과", "Quá hạn", "ရက်ကျော်ပြီ"],
    reminder:['站内提醒','ページ内の通知','On-site reminders',"사이트 내 알림", "Nhắc trên trang", "ဆိုက်အတွင်း သတိပေးချက်"],calendar:['日程中心','カレンダー','Calendar','일정','Lịch','ပြက္ခဒိန်']
  };
  const T=k=>L(...words[k]),yen=n=>'¥'+n.toLocaleString('ja-JP'),confirmDelete=()=>confirm(T('remove'));
  const dateLabel=(d,opts)=>new Intl.DateTimeFormat(document.documentElement.lang,{timeZone:'UTC',...opts}).format(parseDay(d));
  const section=(title,hint)=>{const s=el('section','lc-block');s.append(el('h2','',title));if(hint)s.append(el('p','muted',hint));return s;};
  const row=(...nodes)=>{const r=el('div','lc-row');r.append(...nodes);return r;};
  const small=t=>el('span','muted',t);
  const strong=t=>el('strong','',String(t));
  const events=(a,b)=>D.agenda(v15State,a,b,T,hanNotebook(),v2300ReadProgress());
  let selected='',mode='month',filter='all',period='',visible=20;
  function field(key,type,value='',opt={}){
    const [label,input]=v15Field(key,type,value);
    if(type==='number')Object.assign(input,{min:0,max:1e9,step:1,required:true});
    if(type==='date')Object.assign(input,{min:'1000-01-01',max:'9998-12-31'});
    Object.assign(input,opt);
    input.oninput=()=>input.setCustomValidity('');
    return {label,input};
  }
  function choice(text,opts,value){
    const label=el('label','v15-field'),input=el('select');
    for(const [id,name] of opts){const o=el('option','',name);o.value=id;input.append(o);}
    input.value=value;label.append(el('span','',text),input);return {label,input};
  }
  function check(text,on,fn){
    const l=el('label','lc-check'),i=el('input');i.type='checkbox';i.checked=on;
    i.onchange=()=>fn(i.checked);l.append(i,el('span','',text));return l;
  }
  function notice(message){
    const node=$('v15-storage');if(node){node.textContent=message;node.classList.add('lc-status');}
  }
  function save(redraw=v15Render){
    const ok=v15Save();if(redraw)redraw();
    const root=$('v15-page');
    root.querySelector('.lc-saved')?.remove();
    if(ok){
      const feedback=el('output','lc-saved');
      feedback.popover='manual';
      root.append(feedback);
      feedback.showPopover?.();
      feedback.textContent=T('saved');
      setTimeout(()=>feedback.remove(),2200);
    }else notice(L('保存失败，刷新后会丢失更改。','保存できません。再読込で変更が失われます。','Storage failed. Changes will be lost on reload.'));
    reminder();
  }
  function erase(list,item,redraw){
    if(confirmDelete()){list.splice(list.indexOf(item),1);save(redraw);}
  }
  function dialog(title,fields,commit,extra=[],{homeHost,redraw}={}){
    const trigger=document.activeElement;
    const d=el('dialog','lc-dialog'),f=el('form','lc-form'),id='lc-dialog-title',h=el('h2','',title);
    h.id=id;d.setAttribute('aria-labelledby',id);const submit=el('button','primary',T('save'));submit.type='submit';
    f.append(h,...fields.map(x=>x.label),...extra,row(btn(T('cancel'),()=>d.close()),submit));
    f.onsubmit=e=>{
      e.preventDefault();
      for(const {input:i} of fields)if(i.required&&i.type==='text'&&!i.value.trim()){
        i.setCustomValidity(T('name'));i.reportValidity();return;
      }
      if(commit(...fields.map(x=>x.input.value.trim()))===false)return;
      if(homeHost){
        d.close();
        trigger?.focus({preventScroll:true});
        return;
      }
      const cls=trigger?.closest('[id]')?.id, name=trigger?.textContent;
      d.close();save(redraw);
      const replacement=cls&&Array.from($(cls)?.querySelectorAll('button')||[]).find(b=>b.textContent===name);
      (replacement||$('main')).focus({preventScroll:true});
    };
    d.append(f);(homeHost||$('v15-page')).append(d);d.onclose=()=>d.remove();d.showModal();fields[0]?.input.focus();
  }
  function quickAdd(){
    const label=T('newTask'),add=btn('',open,'week-add');
    add.append(Folio.mark('add'),el('span','',label));
    add.title=label;add.setAttribute('aria-label',label);add.setAttribute('aria-haspopup','dialog');
    function open(){
      const host=add.parentElement;
      const status=host.querySelector('.week-feedback')||el('span','week-feedback');
      status.setAttribute('role','status');
      if(!status.parentNode)host.append(status);
      clearTimeout(status.timer);
      status.textContent='';
      if(v15State.tasks.length>=300){status.textContent=T('limit');return;}
      const error=el('p','week-error');error.setAttribute('role','alert');
      dialog(label,taskFields(),(title,date)=>{
        v15State.tasks.push(newTask(title,date));
        if(!v15Save()){
          v15State.tasks.pop();
          error.textContent=UI[state.lang].storageFail;
          return false;
        }
        selected=date;mode='month';filter='all';
        host.querySelector('.folio-week').replaceWith(weekStrip());
        const caption=document.querySelector('.home-spread .v1700-personal .desk-link small');
        if(caption)caption.textContent=v1701L('todo')+' · '+v15State.tasks.filter(t=>!t.done).length;
        status.textContent=T('saved')+' · '+date;
        status.timer=setTimeout(()=>{status.textContent='';},3400);
        reminder();
      },[error],{homeHost:host});
    }
    return add;
  }
  function newTask(title,date){
    return {id:'lc-'+Date.now()+'-'+Math.random().toString(36).slice(2),title,date,done:false};
  }
  function taskFields(item,day=today()){
    return [field(T('task'),'text',item?.title||'',{required:true,maxLength:160}),
      field(T('date'),'date',item?item.date:day,{required:!item})];
  }
  function editTask(item=null){
    if(!item&&v15State.tasks.length>=300)return notice(T('limit'));
    dialog(item?T('edit'):T('newTask'),taskFields(item,selected||today()),(title,date)=>{
      if(item)Object.assign(item,{title,date});
      else v15State.tasks.push(newTask(title,date));
      if(date)selected=date;filter='all';
    },item?[btn(T('del'),e=>{if(confirmDelete()){v15State.tasks.splice(v15State.tasks.indexOf(item),1);e.target.closest('dialog').close();save();}})]:[]);
  }
  function navButton(text,fn,active){
    const a=btn(text,fn);if(active!==undefined)a.setAttribute('aria-pressed',String(active));return a;
  }
  function eventRow(e,interactive=false){
    const title=el('span','lc-event-title',e.title),tag=small(T(e.kind)),line=el('div','lc-item');
    line.dataset.kind=e.kind;
    if(e.done)line.classList.add('is-done');
    const a=e.source&&interactive?btn('',()=>editTask(e.source),'lc-event-link'):link(interactive?e.route:'my-life-calendar','');
    if(!interactive)a.onclick=()=>{selected=e.date;mode='month';filter='all';};
    a.className='lc-event-link';a.append(tag,title);
    if(!interactive){
      const stamp=el('time','muted',e.date.slice(5).replace('-','/'));
      stamp.dateTime=e.date;
      if(e.date===today())stamp.setAttribute('aria-current','date');
      line.append(stamp);
    }
    line.append(a);
    if(!e.done&&e.date<today())line.append(el('span','lc-overdue',T('late')));
    if(e.source){
      const done=btn(e.done?T('undo'):L('完成','完了にする','Mark done','완료 처리','Hoàn tất','ပြီးပြီ'),()=>{
        e.source.done=!e.source.done;save();
        if(!interactive){
          const undo=btn(T('undo'),()=>{e.source.done=false;save();});
          const msg=row(small(e.title+' · '+T('complete')),undo);
          msg.setAttribute('role','status');document.querySelector('.v2330-agenda')?.append(msg);undo.focus({preventScroll:true});
        }
      });
      done.setAttribute('aria-label',done.textContent+' '+e.title);line.append(done);
    }
    return line;
  }
  function calendar(box){
    if(!D.validDate(selected)||selected>'9998-12-31')selected=today();
    const change=d=>{if(d>='1000-01-01'&&d<='9998-12-31'){selected=d;draw();}};
    function draw(){
      const weekly=mode==='week',start=weekly?D.week(selected):D.week(D.month(selected));
      const length=weekly?7:Math.ceil(v15Diff(start,D.month(selected,1))/7)*7;
      const list=events(start,v15Shift(start,length-1)).filter(e=>filter==='all'||filter===e.kind);
      const go=n=>change(weekly?v15Shift(selected,7*n):D.move(selected,n));
      const arrows=[-1,1].map(n=>{const b=btn(n<0?'‹':'›',()=>go(n));b.setAttribute('aria-label',T(n<0?'prev':'next'));return b;});
      const month=field(T('month'),'month',selected.slice(0,7),{min:'1000-01',max:'9998-12'});
      month.input.onchange=()=>{if(month.input.value&&month.input.validity.valid)change(month.input.value+'-01');};
      const controls=row(arrows[0],month.label,arrows[1],btn(T('today'),()=>change(today())),
        ...['month','week'].map(k=>navButton(T(k),()=>{mode=k;draw();},mode===k)));
      const kind=choice(L('筛选','絞り込み','Filter'),['all','task','bill','expiry','prepare','kit','work','study'].map(k=>[k,T(k)]),filter);
      kind.input.onchange=()=>{filter=kind.input.value;draw();};
      controls.append(kind.label);controls.classList.add('lc-controls');
      const grid=el('div','lc-grid');
      for(let i=0;i<7;i++)grid.append(small(dateLabel(v15Shift(start,i),{weekday:'narrow'})));
      for(let i=0;i<length;i++){
        const d=v15Shift(start,i),entries=list.filter(e=>e.date===d);
        const day=navButton('',()=>change(d),d===selected);
        day.append(el('span','lc-number',String(+d.slice(-2))));
        day.onkeydown=e=>{
          const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
          if(step){e.preventDefault();change(v15Shift(d,step));}
        };
        day.tabIndex=d===selected?0:-1;
        day.dataset.day=d;day.className='lc-day';day.setAttribute('aria-label',d+' · '+entries.length);
        if(d===today())day.setAttribute('aria-current','date');
        if(!weekly&&d.slice(0,7)!==selected.slice(0,7))day.classList.add('outside');
        if(entries.length){
          day.append(el('span','lc-count',String(entries.length)));
          if(entries.every(e=>e.done))day.classList.add('lc-finished');
        }
        grid.append(day);
      }
      const detail=el('section','lc-block lc-detail'),date=el('h2','lc-selected');
      const stamp=el('time','',String(Number(selected.slice(-2))));
      stamp.dateTime=selected;
      date.append(stamp,el('span','',dateLabel(selected,{month:'long'})+' · '+dateLabel(selected,{weekday:'long'})));
      date.setAttribute('aria-label',dateLabel(selected,{month:'long',day:'numeric',weekday:'long'}));
      const add=btn(T('newTask'),()=>editTask(),'primary');
      add.prepend(Folio.mark('add'));
      detail.append(date,add);
      const rows=list.filter(e=>e.date===selected);
      if(rows.length)detail.append(...rows.map(e=>eventRow(e,true)));
      else detail.append(small(filter==='all'?T('no'):L('当天没有这类安排。','この種類の予定はありません。','No events of this type.','해당 유형의 일정이 없습니다.','Không có lịch thuộc loại này.','ဤအမျိုးအစား အစီအစဉ် မရှိပါ။')));
      // Keep the preview in sync with the visible period and the active filter.
      const ahead=list.filter(e=>!e.done&&e.date>selected).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
      if(ahead.length){
        const upcoming=el('div','lc-upcoming');
        upcoming.append(el('h3','',L('接下来的安排','この後の予定','Coming up','다가오는 일정','Sắp tới','လာမည့်အစီအစဉ်')));
        for(const e of ahead){
          const jump=btn('',()=>change(e.date),'lc-jump');
          const when=el('time','',dateLabel(e.date,{month:'short',day:'numeric'}));
          when.dateTime=e.date;
          jump.append(when,el('span','',e.title));
          upcoming.append(jump);
        }
        detail.append(upcoming);
      }
      const split=el('div','lc-split');split.append(grid,detail);
      const active=document.activeElement;
      const focus=active?.matches('[data-day],.lc-jump')?'[aria-pressed=true].lc-day':null;
      const index=[...box.querySelectorAll('button,input,select')].indexOf(active);
      box.replaceChildren(controls,split);
      if(index>=0)(focus?box.querySelector(focus):box.querySelectorAll('button,input,select')[index])?.focus({preventScroll:true});
    }
    draw();
  }
  function customize(){
    const current=S(),options=[...current.layout,...D.groups.filter(k=>!current.layout.includes(k))];
    const list=el('div','lc-sort'),chosen=new Set(current.layout);let compact=current.compact,homeSummary=current.homeSummary;
    function draw(){
      list.replaceChildren();
      options.forEach((k,i)=>{
        const up=btn('↑',()=>swap(-1)),down=btn('↓',()=>swap(1));
        function swap(n){options.splice(i,1);options.splice(i+n,0,k);draw();list.children[i+n].querySelector('input').focus();}
        up.disabled=i===0;down.disabled=i===options.length-1;
        up.setAttribute('aria-label',T(k)+' ↑');down.setAttribute('aria-label',T(k)+' ↓');
        list.append(row(check(T(k),chosen.has(k),v=>{list.querySelector('input').setCustomValidity('');if(v)chosen.add(k);else chosen.delete(k);}),up,down));
      });
    }
    draw();
    dialog(T('layout'),[],()=>{if(!chosen.size){list.querySelector('input').focus();list.querySelector('input').setCustomValidity(L('至少保留一个模块','1つ以上選択','Choose at least one module'));list.querySelector('input').reportValidity();return false;}
      current.layout=options.filter(k=>chosen.has(k));current.compact=compact;current.homeSummary=homeSummary;},
      [small(L('至少保留一个模块。','1つ以上選択してください。','Keep at least one module.')),list,check(T('compact'),compact,v=>compact=v),
       check(L('首页显示城市名和常用工具','ホームに地域名とよく使うツールを表示','Show city and frequent tools on the homepage','홈에 지역명과 자주 쓰는 도구 표시','Hiện thành phố và công cụ thường dùng ở trang chủ','ပင်မတွင် မြို့နှင့် အသုံးများသော ကိရိယာများကို ပြရန်'),homeSummary,v=>homeSummary=v)]);
  }
  function recentTools(){
    return v15State.recent.filter(k=>v15KnownKey(k)&&!v15State.pins.includes(k)&&!k.startsWith('my-life'));
  }
  function homeSummary(){
    $('personal-glance')?.remove();
    $('v27-home')?.remove();
    if(page!=='home')return;
    const hero=document.querySelector('#v1400-home .v1700-core');
    if(!hero)return;
    if(v15State.smart.pref&&v15State.smart.city){
      const region=V27.shortcut(true);
      region.id='v27-home';
      hero.append(region);
    }
    if(!S().homeSummary)return;
    const box=el('section','');box.id='personal-glance';
    const seen=new Set([...document.querySelectorAll('main a[href]')].map(a=>a.hash));
    const entries=[];
    for(const key of [...v15State.pins,...recentTools()]){
      if(!v15KnownKey(key))continue;
      const a=v15ItemLink(key);
      if(!a.hash||seen.has(a.hash))continue;
      seen.add(a.hash);entries.push(a);if(entries.length===3)break;
    }
    if(!entries.length)return;
    box.append(el('strong','',L('常用工具','よく使うツール','Frequent tools')), ...entries);
    hero.after(box);
  }
  function overview(root){
    const c=S(),h=root.querySelector('.v15-hero'),d=today();
    h.querySelector('.eyebrow').textContent=dateLabel(d,{month:'long',day:'numeric',weekday:'long'});
    h.append(btn(T('layout'),customize));root.classList.toggle('lc-compact',c.compact);
    const box=$('v2330-overview'),agenda=box.querySelector('.v2330-agenda'),shortcuts=box.querySelector('.v2330-quick');
    const items=events(d,v15Shift(d,30)).filter(e=>!e.done);
    const past=D.agenda(v15State,'0001-01-01',v15Shift(d,-1),T,hanNotebook(),v2300ReadProgress(),false).filter(e=>!e.done).reverse();
    items.unshift(...past.slice(0,3));
    if(past.length>3)items.push(...past.slice(3));
    const due=items.filter(e=>e.date<=d);
    const lead=due.length?L('今天及逾期','本日・期限超過','Due or overdue')+' '+due.length:L('未来 30 天','今後30日','Next 30 days');
    const title=el('div','agenda-title');
    title.append(el('h2','',T('agenda')),small(lead));
    const calendarLink=link('my-life-calendar',T('calendar'));
    calendarLink.prepend(Folio.mark('events'));
    agenda.replaceChildren(title,...items.slice(0,5).map(e=>eventRow(e)));
    agenda.classList.toggle('free-day',!items.length);
    if(!items.length)agenda.append(el('p','lc-empty',L('暂无日程。','予定はありません。','No events yet.')));
    const add=btn(T('newTask'),()=>{selected=today();editTask();},'primary');
    add.prepend(Folio.mark('add'));
    const actions=row(add,calendarLink,link('my-life-tasks',T('task')));
    actions.classList.add('agenda-actions');
    agenda.append(actions);
    const pins=section(T('pins'));pins.classList.add('v15-panel','desk-pins');
    const manage=link('my-life-tools',v1700L('tools24'));
    const head=row(pins.firstChild,manage);head.classList.add('desk-pin-head');pins.append(head);
    const pinned=v15State.pins.filter(k=>v15KnownKey(k)&&k!=='my-life-tools');
    if(pinned.length)pins.append(SiteUI.jumpList(row(...pinned.map(v15ItemLink)),'saved'));
    const permanent=new Set(['life-journey','life-check','planner','policy-updates','content-directory','support-0','support-1']);
    const recent=recentTools().filter(k=>!permanent.has(k)).slice(0,4);
    if(recent.length)pins.append(el('h3','',L('最近使用','最近使った項目','Recently used','최근 사용','Gần đây','မကြာသေးမီ')),SiteUI.jumpList(row(...recent.map(v15ItemLink)),'clock'));
    const metrics=root.querySelector('.v15-metrics');
    const symbols={'my-life-expiry':'card','my-life-hours':'clock',planner:'plane',favorites:'saved',
      'my-life-tasks':'checklist','smart-life':'wallet'};
    for(const a of metrics.querySelectorAll('a.v15-metric')){
      const key=symbols[a.hash.slice(1)];
      if(key&&!a.querySelector('svg'))a.prepend(V27.icon(key));
    }
    const modules={metrics,agenda,shortcuts,library:$('lsj-personal-library-summary'),pins};
    const nodes=c.layout.map(k=>modules[k]);for(const n of Object.values(modules))n.remove();
    box.replaceChildren(...nodes);
    if(box.contains(agenda))agenda.before(weekStrip());
    // Keep a user-arranged dashboard in its chosen order.
    const standard=c.layout.join()===D.groups.join()&&!c.compact;
    if(standard&&items.length&&box.contains(metrics)&&box.contains(agenda)){
      const split=el('div','agenda-spread'),totals=el('section','agenda-totals');
      totals.append(el('h2','',L('生活概览','暮らしの概要','Life overview','생활 개요','Tổng quan','ခြုံငုံကြည့်ရန်')),metrics);
      agenda.before(split);split.append(agenda,totals);
    }
    if(!items.length&&box.contains(metrics)&&box.contains(agenda)){
      const fold=el('details','folio-summary');
      fold.append(el('summary','',L('生活概览','暮らしの概要','Life overview','생활 개요','Tổng quan','ခြုံငုံကြည့်ရန်')));
      metrics.replaceWith(fold);fold.append(metrics);
      if(c.layout.join()===D.groups.join())agenda.after(fold);
    }
    for(const n of [...root.children])if(!n.matches('.v1700-subnav,.v15-hero,#v15-storage,#v2330-overview'))n.remove();
    const journey=el('section','v1400-dashboard desk-directory');
    const heading=el('h2','');
    heading.append(link('life-journey',v1700L('journey')));
    const links=v1900LinkStrip(['policy-updates','content-directory']);
    links.prepend(link('life-check',v1700L('check')),link('planner',v1700L('roadmap')));
    links.setAttribute('aria-label',v1700L('journey'));
    journey.append(heading,SiteUI.jumpList(links));
    const services=el('div','overview-services');
    services.append(V27.shortcut(),V28.dashboard());
    box.after(services);
    root.append(journey);
    if(c.layout.includes('agenda')&&!c.compact){
      const next=el('div','lc-next'),text=el('span','');
      const todo=items.find(e=>e.date===d)||items[0];
      const later=v15State.tasks.filter(t=>!t.done&&!items.some(e=>e.source===t)).sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'))[0];
      const action=todo?link('my-life-calendar',T('calendar')):later?link('my-life-tasks',T('task')):link('life-check',v1700L('check'));
      text.append(small(todo?.date||later?.date||L('下一步','次のステップ','Next step')),
        strong(todo?.title||later?.title||L('暂无待办','予定はありません','No upcoming tasks')));
      if(todo)action.onclick=()=>{selected=todo.date;mode='month';filter='all';};
      next.append(text,action);
      if(!todo||!standard){if(todo||later)box.before(next);else services.after(next);}
    }
  }

  function monthBar(draw){
    const start=period||today().slice(0,7);
    const date=field(T('month'),'month',start,{min:'1000-01',max:'9998-12',required:true});
    date.input.onchange=()=>{if(date.input.validity.valid){period=date.input.value;visible=20;draw();}};
    return row(date.label,btn(L('本月','今月','This month','이번 달','Tháng này','ယခုလ'),()=>{period='';visible=20;draw();}));
  }
  const ym=()=>period||today().slice(0,7);
  function stats(values){
    const list=el('div','lc-stats');
    for(const [text,value] of values){const node=el('div');node.append(small(text),strong(value));list.append(node);}
    return list;
  }
  function ledgerEntry(e=null,preset=null,redraw){
    if(!e&&S().ledger.length>=3000)return notice(T('limit'));
    const data=e||preset||{date:today(),type:'out',category:'food'};
    dialog(T('ledger'),[field(T('date'),'date',data.date,{required:true}),
      choice(L('收支类型','種類','Type'),['out','in'].map(k=>[k,T(k)]),data.type),
      choice(T('category'),D.categories.map(k=>[k,T(k)]),data.category),
      field(T('amount'),'number',data.amount??'',{min:1}),field(T('note'),'text',data.note||'',{maxLength:80})],
      (date,type,category,amount,note)=>{
        const item={date,type,category,amount:+amount,note};
        if(e)Object.assign(e,item);else S().ledger.unshift(item);
        period=date.slice(0,7);visible=20;
      },[],{redraw});
  }
  function statement(total){
    const overview=el('div','statement');
    const summary=stats([[T('in'),yen(total.in)],[T('out'),yen(total.out)],[T('balance'),yen(total.in-total.out)]]);
    overview.append(summary);
    const categories=el('div','expense-chart');
    categories.append(strong(L('支出分布','支出の内訳','Spending by category','지출 내역','Cơ cấu chi tiêu','သုံးစွဲမှု')));
    for(const [key,value] of Object.entries(total.byCategory).sort((a,b)=>b[1]-a[1])){
      const item=el('div','expense-item');
      const amount=strong(yen(value)),portion=el('span','expense-track');
      const pct=value/total.out;
      portion.style.setProperty('--spent',pct*100+'%');
      item.append(el('span','',T(key)),portion,small(Math.round(pct*100)+'%'),amount);
      categories.append(item);
    }
    if(!total.out)categories.append(small(L('本月尚未记录支出','今月の支出記録はありません','No spending recorded this month','이번 달 지출 기록 없음','Tháng này chưa có chi tiêu','ယခုလ အသုံးစရိတ်မရှိပါ')));
    overview.append(categories);
    return overview;
  }
  function finance(box){
    const ledger=section(L('月度账本','月の家計簿','Monthly ledger'),
      L('预算与固定费用不计入实际收支。','記録した収支のみ集計。予算と固定費は計画です。','Only recorded amounts are counted. Budgets and bills below are plans.'));
    const content=el('div','lc-content');
    const draw=()=>{
      const data=S().ledger,month=ym(),total=D.totals(data,month);
      const rows=data.filter(e=>e.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date));
      const trend=section(L('近六月收支','直近6か月の収支','Six-month history'));
      const series=Array.from({length:6},(_,i)=>D.month(month+'-01',i-5).slice(0,7)).map(m=>[m,D.totals(data,m)]);
      const max=Math.max(1,...series.flatMap(([,x])=>[x.in,x.out]));
      for(const [m,x] of series){
        const bars=el('div','lc-bars');
        for(const key of ['in','out']){
          const bar=el('span','lc-bar');bar.style.setProperty('--size',100*x[key]/max+'%');
          bar.title=T(key)+' '+yen(x[key]);bars.append(bar);
        }
        const line=row(small(m),bars,small('+'+yen(x.in)+' / −'+yen(x.out)));line.classList.add('lc-trend');trend.append(line);
      }
      const toolbar=monthBar(draw);
      toolbar.classList.add('statement-tools');
      toolbar.append(btn(T('ledger'),()=>ledgerEntry(null,null,draw),'primary'));
      const transactions=el('div','transaction-head');
      transactions.append(strong(L('收支明细','入出金明細','Transactions','거래 내역','Giao dịch','ငွေစာရင်း')),link('my-life-hours',v1700L('personalHours')));
      content.replaceChildren(toolbar,statement(total),transactions);
      if(!rows.length)content.append(small(T('empty')));
      for(const e of rows.slice(0,visible)){
        const actions=el('div','lc-record-actions');
        actions.append(btn(T('edit'),()=>ledgerEntry(e,null,draw)),btn(T('del'),()=>erase(data,e,draw)));
        const line=row(small(e.date.slice(5)),strong(T(e.category)+(e.note?' · '+e.note:'')),
          strong((e.type==='in'?'+':'−')+yen(e.amount)),actions);
        line.classList.add('lc-record');line.dataset.flow=e.type;content.append(line);
      }
      if(rows.length>visible)content.append(btn(T('more'),()=>{visible+=20;draw();}));
      if(series.some(([,x])=>x.in||x.out))content.append(trend);
    };
    draw();ledger.append(content);box.append(ledger);v2400Budget(box);
    const plan=box.querySelector('.v2310-budget-panel');
    const transfer=btn(L('带入生活费计算结果','生活費の試算を反映','Use cost calculator results'),()=>{
      const values=Object.values(toolState.budget);
      const {income,costs}=budgetCalc(toolState.budget);
      if(!values.some(Boolean)||values.some(n=>!Number.isFinite(n)||n<0)||Math.max(income,costs)>1e9){
        notice(L('请先在生活费计算器中填写有效金额。','先に生活費を試算してください。','Enter valid amounts in the cost calculator first.'));return;
      }
      const fixed=v15State.smart.costs.reduce((n,x)=>n+x.amount,0);
      const [incomeField,otherField]=plan.querySelectorAll('.v2310-budget-fields input');
      incomeField.value=Math.round(income);
      otherField.value=Math.max(0,Math.round(costs)-fixed);
      info.textContent=L('已填入估算收入和扣除已有固定费用后的支出。请核对税前收入及重复费用，确认后再保存预算。','固定費を除いた支出と見込収入を入力しました。額面・二重計上を確認して保存してください。','Proposed income and costs less existing fixed bills. Check gross pay and overlaps before saving.');
      incomeField.focus();
    });
    const info=el('p','muted');info.setAttribute('role','status');
    plan.querySelector('.v2310-budget-fields').before(row(link('tools-budget',L('生活费计算器','生活費試算','Cost calculator')),transfer),info);
  }
  function hours(box){
    const panel=section(L('工时与工资估算','勤務・給与試算','Hours and pay estimate'),
      L('按登记分钟和时薪估算，不包含加成或扣款。入账前请核对实际到账金额。','記録時間と時給による概算。割増・控除なし。入金額を確認してください。','Logged minutes at the base rate only. Check the actual payment before recording income.'));
    const body=el('div','lc-content');
    function draw(){
      const d=today(),start=D.week(d),month=ym()+'-01',h=v15State.hours;
      const min=D.minutes(h,month,v15Shift(D.month(month,1),-1));
      const rate=field(L('时薪（円）','時給（円）','Hourly rate (JPY)'),'number',S().rate||'',{max:1e6,min:1});
      const preview=el('output','lc-amount');
      const caption=L('当月预计工资','月の給与見込','Estimated monthly pay','월 예상 급여','Lương tháng dự kiến','လစဉ် ခန့်မှန်းလစာ');
      const result=el('div','desk-total');
      preview.setAttribute('aria-label',caption);
      result.append(small(caption),preview);
      const est=()=>Math.round(v15PayCalc([[+rate.input.value,min/60,0,0,0,0,0,0,0,0]])?.net||0);
      const transfer=btn(L('记为收入','収入に記録','Record as income'),()=>{
        const note=T('pay')+' '+ym();
        if(S().ledger.some(e=>e.type==='in'&&e.note===note)&&!confirm(L('已有同月工资记录，继续添加？','同月の記録があります。追加しますか？','Pay already recorded for this month. Add another?')))return;
        ledgerEntry(null,{date:today(),amount:est(),type:'in',category:'pay',note});
      });
      const update=()=>{const ok=rate.input.validity.valid&&min>0;result.classList.toggle('is-empty',!ok);
        preview.textContent=ok?yen(est()):min?L('请输入有效时薪','時給を入力してください','Enter a valid hourly rate','시급을 입력하세요','Nhập mức lương theo giờ','တစ်နာရီလုပ်ခ ထည့်ပါ'):L('当月暂无工时','この月は勤務記録なし','No shifts this month','이번 달 기록 없음','Tháng này chưa có ca làm','ဤလတွင် မှတ်တမ်းမရှိပါ');
        transfer.disabled=!ok||est()<=0;};
      rate.input.oninput=update;update();
      const saveRate=btn(T('save'),()=>{if(rate.input.reportValidity()){S().rate=+rate.input.value;save(false);}});
      body.replaceChildren(monthBar(draw),stats([[L('本周（周一起）','今週（月曜から）','This week (Mon–Sun)'),v15Clock(D.minutes(h,start,v15Shift(start,6)))],[dateLabel(month,{year:'numeric',month:'long'}),v15Clock(min)]]),
        row(rate.label,saveRate),row(result,transfer),SiteUI.jumpList(row(link('my-life-finance',v1700L('finance24')),link('money-tools',v15ItemLabel('money-tools')))));
    }
    draw();panel.classList.add('desk-estimate');panel.append(body);box.append(panel);
  }
  function prepare(box){
    const c=S(),s=section(L('更新准备清单','更新準備リスト','Renewal checklist'),
      L('准备日由你设定，不能替代法定期限。','準備日と必要書類を自分で設定。法定期限ではありません。','Choose a personal start date and list your documents. This is not a legal deadline.'));
    const start=field(T('prepare'),'date',c.prepare);
    s.append(row(start.label,btn(T('save'),()=>{if(start.input.reportValidity()){c.prepare=start.input.value;save();}},'primary')));
    const n=field(L('材料或步骤','書類・手順','Document or step'),'text','',{maxLength:80,required:true});
    const add=()=>{if(!n.input.reportValidity()||!n.input.value.trim())return;if(c.papers.length>=80)return notice(T('limit'));
      c.papers.push({name:n.input.value.trim(),done:false});save();};
    n.input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();add();}};
    s.append(row(n.label,btn(T('add'),add)));
    if(c.papers.length)s.append(strong(c.papers.filter(x=>x.done).length+' / '+c.papers.length));
    for(const p of c.papers)s.append(row(check(p.name,p.done,v=>{p.done=v;save();}),btn(T('del'),()=>erase(c.papers,p))));
    s.append(link('my-life-calendar',T('calendar')));box.append(s);
  }
  function safety(box){
    v2400Kit(box);
    const panel=section(L('定期复查','定期点検','Periodic review'));
    const interval=choice(L('复查间隔（天）','点検間隔（日）','Interval (days)'),[30,60,90,180,365].map(n=>[n,String(n)]),S().interval);
    const next=small('');
    function update(){next.textContent=L('下次检查 ','次回点検 ','Next check ')+v15Shift(today(),+interval.input.value);}
    interval.input.onchange=update;update();
    panel.append(row(interval.label,next,btn(L('今天已检查，安排下次','点検済み・次回を設定','Checked today · schedule next'),()=>{
      const date=v15Shift(today(),+interval.input.value);
      if(!confirm(T('check')+' → '+date+'?'))return;
      S().interval=+interval.input.value;v15State.smart.review=date;save();
    })),link('my-life-calendar',T('calendar')));
    taskDesk(box,[['checklist',box.querySelector('.v2310-kit-panel')],['review',panel],['card',box.querySelector('.v2310-print-panel')]]);
  }
  function goalDialog(g){
    if(!g&&S().goals.length>=100)return notice(T('limit'));
    const options=[['',L('手动记录','手動記録','Manual')],...v25Books().rows.map(b=>[b.id,b.title])];
    const book=choice(L('关联教材（同步已读页码）','教科書の読書ページと連動','Link textbook page progress'),options,g?.book||'');
    const name=field(T('name'),'text',g?.name||'',{maxLength:80,required:true});
    book.input.onchange=()=>{if(book.input.value&&!name.input.value)name.input.value=book.input.selectedOptions[0].text.slice(0,80);};
    const target=field(T('target'),'number',g?.target??'',{min:1});
    const done=field(T('progress'),'number',g?.done??0);
    target.input.oninput=()=>done.input.max=target.input.value||1e9;target.input.oninput();
    dialog(T('goal'),[book,name,target,done,field(T('due'),'date',g?.date||'')],(book,name,target,done,date)=>{
      const v={book,name,target:+target,done:+done,date};if(g)Object.assign(g,v);else S().goals.push(v);
    });
  }
  function learning(box){
    const c=S(),s=section(T('goal')),reading=v2300ReadProgress();
    s.append(row(btn(T('add'),()=>goalDialog(null),'primary'),link('my-life-calendar',T('calendar'))));
    for(const g of c.goals){
      const n=D.progress(g,reading),p=el('progress','lc-progress');p.max=g.target;p.value=n;p.setAttribute('aria-label',g.name);
      const add=btn('+1',()=>{g.done=n+1;save();});add.disabled=n>=g.target;
      const name=g.book?btn(g.name,()=>showEntry({key:'textbook:'+g.book})):strong(g.name);
      s.append(row(name,small(g.date),strong(n+' / '+g.target),add,btn(T('edit'),()=>goalDialog(g)),btn(T('del'),()=>erase(c.goals,g))),p);
    }
    const review=section(T('review'),L('标记「记住了」会延长复习间隔。','単語帳から復習。「覚えた」で間隔が延びます。','Review notebook entries. Remembered characters return at longer intervals.'));
    const all=hanNotebook(),due=all.filter(x=>!c.words[x]||c.words[x].due<=today());
    review.append(row(strong(all.length?T('review')+' · '+due.length+' / '+all.length:T('empty')),link('tools-han',L('汉字工具','漢字ツール','Character tools'))));
    for(const ch of due.slice(0,10)){
      const reviewWord=ok=>{
        const level=ok?Math.min(5,(c.words[ch]?.level||0)+1):0;
        c.words[ch]={level,due:v15Shift(today(),[1,2,4,7,14,30][level])};
        c.words=Object.fromEntries(all.filter(k=>c.words[k]).map(k=>[k,c.words[k]]));save();
      };
      review.append(row(strong(ch),btn(L('明天再看','明日もう一度','Tomorrow'),()=>reviewWord(false)),btn(L('记住了','覚えた','Remembered'),()=>reviewWord(true))));
    }
    box.prepend(s,review);
  }

  function readingBackup(){return {manual:v2300ReadProgress(),pdf:v2300PdfProgress(),links:v2300ReadLinks()};}
  function readingRestore(d){
    if(d.version===1)return {};
    const r=d.reading,result={};
    for(const [key,raw,validate] of [[V2300_PROGRESS_KEY,r.manual,v2300ReadProgress],
      [V2300_PDF_PROGRESS,r.pdf,v2300PdfProgress],[V2300_LINK_KEY,r.links,v2300ReadLinks]]){
      const data=validate(raw);
      if(Object.keys(data).length!==Object.keys(raw).length)throw Error('Invalid reading backup');
      result[key]=data;
    }
    return result;
  }
  function settings(box){
    const c=S(),settings=section(T('reminder'),L('仅在浏览本站时显示数量，不会向系统发送通知。恢复备份后需重新开启。','サイト内に件数のみ表示。システム通知なし。復元後は再設定してください。','Counts appear while browsing this site only. No push notifications. Enable again after restore.'));
    const lead=choice(L('提前天数','何日前から','Days ahead'),[0,1,3,7].map(n=>[n,String(n)]),c.lead);
    lead.input.onchange=()=>{c.lead=+lead.input.value;save(false);};
    settings.append(row(check(T('reminder'),c.reminders,v=>{c.reminders=v;save(false);}),lead.label,btn(T('layout'),customize)));
    box.prepend(settings);box.append(small(L('版本 2 · 含账本、计划、教材进度和链接，不含 PDF 文件。清除个人中心不会清除书架、生字本或教材阅读记录。','形式2・家計、計画、教科書記録とリンクを含む。PDF本体は含みません。生活管理の削除後も書棚・単語帳・読書記録は残ります。','Version 2 includes the ledger, plans, reading progress and links, not PDF files. Clearing the dashboard keeps books, notebook and reading records.')));
  }
  function toolbox(box){
    v2400Pins(box);
    box.append(row(link('my-life-hours',v1700L('personalHours')),link('my-life-finance',v1700L('finance24')),link('my-life-calendar',T('calendar'))));
  }
  function workspace(root,module){
    root.classList.remove('lc-compact');
    const render={calendar,finance,safety,toolbox,hours,learning,expiry:prepare,settings}[module.kind];
    if(module.kind==='overview')overview(root);
    else if(render){
      let panel=$(module.panel);
      if(!panel){panel=el('section','lc-panel');panel.id=module.panel;root.append(panel);}
      if(module.kind==='learning')panel.querySelector('p.muted')?.remove();
      render(panel);
    }
    if(module.kind!=='overview'){
      const h=root.querySelector('.v15-hero');
      h.querySelector('.eyebrow').textContent=v1700L('personal');
    }
    if(module.kind==='tasks')$(module.panel).querySelector('h2').textContent=L('添加待办','予定を追加','Add task','할 일 추가','Thêm việc','လုပ်စရာ ထည့်ရန်');
    if(module.kind==='settings'){
      const box=$(module.panel),files=el('section','desk-files');
      const note=box.lastElementChild;
      box.querySelector('.backup-scope').append(note);
      files.append(...Array.from(box.children).filter(n=>!n.matches('.lc-block')));
      box.append(files);
    }
    v161Connect();
    reminder();
  }
  function reminder(){
    $('lc-reminder')?.remove();
    if(!S().reminders)return;
    const d=today(),n=events(d,v15Shift(d,S().lead)).filter(e=>!e.done).length;
    if(!n)return;
    const a=link('my-life-calendar',T('reminder')+' · '+n);a.id='lc-reminder';a.onclick=()=>{mode='month';selected=events(d,v15Shift(d,S().lead)).find(e=>!e.done)?.date||d;filter='all';if(location.hash==='#my-life-calendar')v15Render();};
    $('main')?.prepend(a);
  }
  // Keep the current section visible to keyboard and screen reader users.
  let sections=[],frame=0;
  function updateSections(){
    frame=0;
    const active=sections.filter(b=>b.isConnected&&b.sectionTarget?.getClientRects().length);
    const top=innerHeight*.28;
    const current=active.filter(b=>b.sectionTarget.getBoundingClientRect().top<=top).pop()||active[0];
    for(const b of active){
      if(b===current)b.setAttribute('aria-current','location');
      else b.removeAttribute('aria-current');
    }
  }
  function onRead(){
    if(sections.length&&!frame)frame=requestAnimationFrame(updateSections);
  }
  globalThis.addEventListener?.('scroll',onRead,{passive:true});
  globalThis.addEventListener?.('resize',onRead,{passive:true});
  function chrome(){
    homeSummary();
    const reading=$('reading-label');
    if(reading)reading.dataset.short=L('注音','読み','Ruby','독음','Âm đọc','အသံ');
    sections=Array.from(document.querySelectorAll('main .v111-jump')).filter(b=>b.sectionTarget);
    onRead();
    reminder();
    for(const wrap of document.querySelectorAll('.v2020-table,.work-scroll,.v1900-surname-table')){
      wrap.tabIndex=0;wrap.setAttribute('role','region');
      wrap.setAttribute('aria-label',L('表格，可左右滚动','表を横にスクロール','Scrollable table'));
    }
    if(page==='tools'&&toolState.tab==='budget'){
      const panel=$('tools-content');
      if(panel&&!panel.querySelector('.lc-budget-link')){
        const a=link('my-life-finance',L('前往收支管理，核对并带入试算','家計で試算を確認・反映','Review estimate in Finance'));
        a.classList.add('lc-budget-link');panel.append(a);
      }
    }
    const footer=document.querySelector('main footer');
    if(footer){
      footer.querySelector('.lc-top')?.remove();
      const top=btn('↑ '+L('返回顶部','ページの先頭','Back to top','맨 위로','Về đầu trang','အပေါ်သို့'),()=>{
        $('main').focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      });
      top.classList.add('lc-top');footer.querySelector('.release-notice').after(top);
    }

  }
  function weekStrip(){
    const d=today(),start=D.week(d),row=el('nav','folio-week');
    row.setAttribute('aria-label',dateLabel(d,{month:'long',year:'numeric'}));
    const busy=new Set(events(start,v15Shift(start,6)).filter(e=>!e.done).map(e=>e.date));
    for(let i=0;i<7;i++){
      const date=v15Shift(start,i),day=link('my-life-calendar','');
      day.append(el('small','',dateLabel(date,{weekday:'narrow'})),el('strong','',String(Number(date.slice(-2)))));
      if(date===d)day.setAttribute('aria-current','date');
      if(busy.has(date))day.classList.add('scheduled');
      day.setAttribute('aria-label',dateLabel(date,{month:'long',day:'numeric',weekday:'long'})+(busy.has(date)?' · '+T('task'):''));
      day.onclick=()=>{selected=date;mode='month';filter='all';};
      row.append(day);
    }
    return row;
  }
  return {weekStrip,quickAdd,workspace,chrome,reminder,editTask,label:T,confirmDelete,readingBackup,readingRestore};
})();
