/* LifeStart Japan 1.5 — local personal dashboard, knowledge base and practical tools. */
'use strict';
const V15_KEY='lifestart-personal-v1';
const v15T=(z,j,e)=>ls13Label(z,j,e),v15L=a=>v15T(...a);
const V15_ROUTES=[['my-life','我的日本生活','マイ生活管理','My life'],['knowledge','生活知识库','生活ナレッジ','Life knowledge'],['money-tools','工资与实发估算','給与・手取り試算','Pay & take-home'],['date-tools','日期与期间计算','日付・期間計算','Date calculator'],['address-tools','邮寄地址格式','郵送先の書式','Postal address'],['document-tools','日语文书助手','日本語文例','Japanese templates'],['waste-tools','垃圾分类与收集日历','ごみ分別・収集カレンダー','Waste sorting & collection calendar']];
const V15_SMART=()=>({pref:'',city:'',income:null,variable:null,costs:[],kit:[],shelter:'',contact:'',review:''});
const V15_DEFAULT=()=>({schema:2,contrast:[],plans:[],arrival:ArrivalModel.normalize(),center:LifeData.defaults(),expiry:'',tasks:[],hours:[],pins:[],recent:[],smart:V15_SMART()});
function v15NormalizeSmart(raw){const r=raw&&typeof raw==='object'?raw:{},o=V15_SMART();const n=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1e9?Math.round(v):null;for(const k of ['income','variable'])o[k]=n(r[k]);for(const k of ['pref','city','shelter','contact'])o[k]=v15String(r[k],k==='pref'||k==='city'?80:200);o.review=v15Date(r.review);o.kit=[...new Set((Array.isArray(r.kit)?r.kit:[]).filter(x=>Number.isInteger(x)&&((x>=0&&x<5)||(x>=100&&x<=110))))];o.costs=(Array.isArray(r.costs)?r.costs:[]).slice(0,100).filter(x=>x&&typeof x.name==='string'&&x.name.trim()&&n(x.amount)!==null).map(x=>({name:x.name.trim().slice(0,80),amount:n(x.amount),day:Number.isInteger(x.day)&&x.day>=1&&x.day<=31?x.day:0}));return o;}
const v15String=(x,n)=>typeof x==='string'?x.slice(0,n):'';
const v15Date=x=>typeof x==='string'&&parseDay(x)?x:'';
function v15Normalize(raw){const r=raw&&typeof raw==='object'?raw:{},o=V15_DEFAULT();o.center=LifeData.normalize(r.center);if(Array.isArray(r.contrast))o.contrast=[...new Set(r.contrast.filter(x=>typeof x==='string'&&/^\p{Script=Han}{1,12}$/u.test(x)))].slice(0,600);o.arrival=ArrivalModel.normalize(r.arrival);if(Array.isArray(r.plans))o.plans=ProcedurePlan.normalize(r.plans);o.expiry=v15Date(r.expiry);o.smart=v15NormalizeSmart(r.smart);const ids=new Set();o.tasks=(Array.isArray(r.tasks)?r.tasks:[]).slice(0,300).filter(t=>t&&typeof t==='object').map((t,i)=>({id:v15String(t.id,80)||'task-'+i,title:v15String(t.title,160).trim(),date:v15Date(t.date),done:t.done===true})).filter(t=>t.title&&!ids.has(t.id)&&ids.add(t.id));o.hours=(Array.isArray(r.hours)?r.hours:[]).slice(0,1500).filter(h=>h&&v15Date(h.date)&&Number.isInteger(h.minutes)&&h.minutes>0&&h.minutes<=1440).map(h=>({date:h.date,minutes:h.minutes}));const total={};o.hours=o.hours.filter(h=>{total[h.date]=(total[h.date]||0)+h.minutes;return total[h.date]<=1440;});for(const k of ['pins','recent'])o[k]=[...new Set((Array.isArray(r[k])?r[k]:[]).filter(x=>typeof x==='string'&&x.length<=120))].slice(0,k==='pins'?12:8);return o;}
let v15State=V15_DEFAULT(),v15Storage=true;try{const raw=LifeRecords.read(V15_KEY);
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||raw.schema>2)throw Error('Unrecognized personal data');
 v15State=v15Normalize(raw);
}catch{v15Storage=false;}
let v2400Locked=!v15Storage;
function v15Save(){try{if(v2400Locked)throw Error('Storage locked');LifeRecords.write(V15_KEY,v15State);v15Storage=true;}catch{v15Storage=false;}const s=$('v15-storage');if(s)s.textContent=v15Storage?'':v15T('无法保存：请检查浏览器存储设置。','保存できません。ブラウザーの設定を確認。','Unable to save. Check browser storage settings.');return v15Storage;}
function v15Today(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function v15Shift(d,n){const x=parseDay(d);return x&&new Date(+x+n*86400000).toISOString().slice(0,10);}
function v15Diff(a,b){const x=parseDay(a),y=parseDay(b);return x&&y?Math.round((+y-+x)/86400000):null;}
function v15Btn(t,fn,cls='secondary'){const b=el('button',cls,t);b.type='button';b.onclick=fn;return b;}
const V220_FORM_LABELS={
  "renew": [
    "在留更新指南",
    "在留更新指南",
    "更新ガイド",
    "Renewal guide",
    "체류기간 갱신 안내",
    "Hướng dẫn gia hạn",
    "သက်တမ်းတိုး လမ်းညွှန်"
  ],
  "import": [
    "导入 JSON",
    "匯入 JSON",
    "JSON読込",
    "Import JSON",
    "JSON 가져오기",
    "Nhập JSON",
    "JSON ထည့်သွင်းရန်"
  ],
  "export": [
    "导出 JSON",
    "匯出 JSON",
    "JSON出力",
    "Export JSON",
    "JSON 내보내기",
    "Xuất JSON",
    "JSON ထုတ်ယူရန်"
  ],
  "none": [
    "未选择备份文件",
    "未選擇備份檔案",
    "ファイルが選択されていません",
    "No backup file selected",
    "선택된 백업 파일 없음",
    "Chưa chọn tệp sao lưu",
    "အရန်ဖိုင် မရွေးရသေးပါ"
  ],
  "clear": [
    "清除生活管理数据",
    "清除生活管理資料",
    "生活管理データ消去",
    "Clear dashboard data",
    "생활 관리 데이터 삭제",
    "Xóa dữ liệu quản lý",
    "ဘဝစီမံမှု ဒေတာ ဖျက်ရန်"
  ],
  "save": [
    "保存日期",
    "儲存日期",
    "保存",
    "Save date",
    "저장",
    "Lưu ngày",
    "ရက်စွဲ သိမ်းရန်"
  ],
  "calendar": [
    "导出日历",
    "匯出行事曆",
    "カレンダー出力",
    "Export calendar",
    "캘린더 내보내기",
    "Xuất lịch",
    "ပြက္ခဒိန် ထုတ်ယူရန်"
  ],
  "docs": [
    "材料检查清单",
    "文件檢查清單",
    "書類チェック",
    "Document checklist",
    "서류 체크리스트",
    "Danh sách giấy tờ",
    "စာရွက်စာတမ်း စစ်ဆေးရန်"
  ],
  "fail": [
    "无法导入，请确认文件格式与存储空间。",
    "無法匯入，請確認檔案格式與儲存空間。",
    "読込に失敗。形式・保存容量を確認。",
    "Import failed. Check format and storage capacity.",
    "가져오지 못했습니다. 파일 형식과 저장 공간을 확인하세요.",
    "Không thể nhập. Hãy kiểm tra định dạng và dung lượng lưu trữ.",
    "ဖိုင်ထည့်သွင်း၍ မရပါ။ ဖိုင်ပုံစံနှင့် သိုလှောင်နေရာကို စစ်ဆေးပါ။"
  ]
};
function v220Label(k){const a=V220_FORM_LABELS[k],l=activeLocale();return a[['zh-CN','zh-Hant','ja','en','ko','vi','my'].indexOf(l==='zh'?'zh-CN':l)]||a[3];}
function v15ActionLink(id,label){const a=el('a','secondary v220-action-link',label);a.href='#'+id;return a;}
function v15A(id,label){const a=el('a','v15-link',label);a.href='#'+id;return a;}
function v15Panel(title,intro){const s=el('section','v15-panel');s.append(el('h2','',title));if(intro)s.append(el('p','muted',intro));return s;}
function v15Field(label,type='text',value=''){const w=el('label','v15-field'),i=el('input');i.type=type;i.value=value;i.maxLength=200;w.append(el('span','',label),i);return [w,i];}
function v15Download(name,data,type){const url=URL.createObjectURL(new Blob([data],{type})),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
function v15DaysLabel(n){return n===null?v111T('未设置','未設定','Not set','미설정','Chưa đặt','မသတ်မှတ်ရသေး'):n<0?v15T(`已过 ${-n} 天`,`${-n}日経過`,`${-n} days overdue`):v15T(`${n} 天`,`${n}日`,`${n} days`);}
function v15Clock(m){
 const hours=Math.floor(m/60),minutes=m%60;
 const h=v111T('小时','時間','h','시간',' giờ',' နာရီ'),min=v111T('分钟','分','min','분',' phút',' မိနစ်');
 return [hours?hours+h:'',minutes||!hours?minutes+min:''].filter(Boolean).join(' ');
}
function v15Weekly(hours,today){const start=v15Shift(today,-6);return hours.filter(h=>h.date>=start&&h.date<=today).reduce((s,h)=>s+h.minutes,0);}
function v15Tool(tab,label){const a=v15A('tools-'+tab,label);a.onclick=e=>{e.preventDefault();toolState.tab=tab;goWithFocus('tools');};return a;}
function v15ItemLabel(key){if(key==='waste-tools')return WasteCalendar.title();if(key==='tool:wifi')return Wifi.title();if(typeof DiscoveryLab!=='undefined'&&DiscoveryLab.routes.includes(key))return DiscoveryLab.label(key);if(typeof Science!=='undefined'&&Science.routes.includes(key))return Science.t(key);if(key==='arrival-prep')return Arrival.t('title');if(['procedure-planner','word-contrast'].includes(key))return V28.t(key);if(key==='life-db')return v26Title();if(key.startsWith('tool:')){const r=TOOL_INDEX.find(t=>t[0]===key.slice(5));return r?loc(r[1],r[2]):key;}const r=V15_ROUTES.find(x=>x[0]===key);if(r)return v15T(r[1],r[2],r[3]);const g=V15_GUIDES.find(x=>'knowledge-'+x[1]===key);return g?v15T(g[2],g[3],g[4]):key;}
function v15KnownKey(k){return V15_ROUTES.some(r=>r[0]===k)||V15_GUIDES.some(g=>'knowledge-'+g[1]===k)||TOOL_INDEX.some(t=>'tool:'+t[0]===k);}
function v15ItemLink(k){return k.startsWith('tool:')?v15Tool(k.slice(5),v15ItemLabel(k)):v15A(k,v15ItemLabel(k));}
function v15Record(){const raw=location.hash.slice(1),k=page==='tools'?'tool:'+toolState.tab:raw;if(!v15KnownKey(k)||k==='my-life'||v15State.recent[0]===k)return;v15State.recent=[k,...v15State.recent.filter(x=>x!==k)].slice(0,8);v15Save();}
function v15RenderDashboard(root){const today=v15Today(),h=el('div','v15-hero');h.append(el('span','eyebrow','MY LIFE'),el('h1','',v15T('我的日本生活','マイ生活管理','My life in Japan')));root.append(h);const status=el('p','tool-note');status.id='v15-storage';status.setAttribute('role','status');root.append(status);if(!v15Storage)status.textContent=v15T('本地存储不可用。','ローカル保存不可。','Local storage unavailable.');const module=v2330Module(v2320PersonalRoute());if(module.kind==='overview'){const cards=el('div','v15-metrics'),scope=state.profile?TASKS.filter(included):TASKS,n=scope.filter(t=>state.done.has(t.id)).length;for(const [label,value,href] of [[v15T('在留期限','在留期限','Residence expiry'),v15DaysLabel(v15Diff(today,v15State.expiry)),'#v15-expiry'],[v15T('最近7天已登记工时','直近7日の登録勤務','Logged hours: last 7 days'),v15Clock(v15Weekly(v15State.hours,today)),'#v15-hours'],[v15T('路线图进度','ロードマップ進捗','Roadmap progress'),`${n} / ${scope.length}`,'#planner'],[v15T('收藏项目','お気に入り','Bookmarks'),String(state.favorites.length),'#favorites']]){const a=el('a','v15-metric');a.href=href;if(href.startsWith('#v15-'))a.href='#'+v2320PersonalTarget(href.slice(1));a.append(el('span','muted',label),el('strong','',value));cards.append(a);}root.append(cards);}
 if(module.kind==='expiry')v2330ExpiryPanel(root,today);
 if(module.kind==='tasks')v2330TasksPanel(root,today);
 if(module.kind==='hours')v2330HoursPanel(root,today);
 if(module.kind==='settings')v2330SettingsPanel(root,today);
}
function v2330ExpiryPanel(root,today){const date=v15Panel(v15T('在留期限','在留期限','Residence expiry'),v15T('可选填，只在本机保存。不自动发送通知或判断在留资格。','任意入力。自動通知・資格判定は行いません。','Optional local date. No automatic notification or status determination.'));date.id='v15-expiry';const [df,di]=v15Field(v15T('在留卡到期日','満了日','Expiry date'),'date',v15State.expiry);const expiryActions=el('div','v220-actions v2310-expiry-actions'),expiryBody=el('div','v2310-expiry-body'),expirySummary=el('div','v2310-expiry-summary');expirySummary.append(el('span','muted',v15T('当前记录','現在の記録','Current record')),el('strong','',v15DaysLabel(v15Diff(today,v15State.expiry))));expiryBody.append(df,expirySummary);date.append(expiryBody,expiryActions);expiryActions.append(v15Btn(v220Label('save'),()=>{v15State.expiry=v15Date(di.value);v15Save();v15Render();},'primary'),v15Btn(v220Label('calendar'),()=>{if(v15Date(di.value))v15Download('lifestart-expiry.ics',icsEvent(di.value,'在留期限 / Residence expiry'),'text/calendar;charset=utf-8');}),v15ActionLink('knowledge-renew',v220Label('renew')+' →'),v15Btn(v220Label('docs')+' →',()=>{supportTask='renew';navigate('support-4');}));const record=el('section','desk-log');record.append(...date.childNodes);
 record.querySelector('h2').textContent=v111T('登记到期日','満了日の登録','Set expiry date','만료일 등록','Đặt ngày hết hạn','သက်တမ်းကုန်ရက် ထည့်ရန်');
 date.append(record);root.append(date);
}
// Select a deadline without opening the native date picker. Use Japan civil dates.
function taskWeek(today,input){
 const week=el('div','task-week');
 const language=activeLocale();
 const weekday=new Intl.DateTimeFormat(language==='zh'?'zh-CN':language,{weekday:'short',timeZone:'UTC'});
 const dates=Array.from({length:7},(_,i)=>v15Shift(today,i));
 const sync=()=>{for(const b of week.children)b.setAttribute('aria-pressed',String(b.dataset.date===input.value));};
 for(const date of dates){
   const label=weekday.format(new Date(date));
   const b=v15Btn('',()=>{input.value=input.value===date?'':date;sync();},'task-date');
   b.dataset.date=date;
   b.setAttribute('aria-label',date+' '+label);
   b.append(el('span','',label),el('strong','',String(Number(date.slice(-2)))));
   if(date===today)b.setAttribute('aria-current','date');
   week.append(b);
 }
 input.addEventListener('input',sync);
 sync();
 return week;
}
let v2330TaskFilter='all';
function v2330TasksPanel(root,today){const ts=v15Panel(v15T('待办与重要日期','予定・重要日','Tasks & dates'));ts.id='v1700-tasks';const form=el('form','v15-inline'),[tf,ti]=v15Field(v15T('事项','予定','Task')),[dd,dt]=v15Field(v15T('截止日（可选）','期限（任意）','Due date (optional)'),'date');ti.required=true;ti.maxLength=160;const add=el('button','primary',v15T('添加','追加','Add'));add.type='submit';add.prepend(Folio.mark('add'));form.append(tf,dd,add);form.onsubmit=e=>{e.preventDefault();if(!ti.value.trim()){ti.focus();return;}if(v15State.tasks.length>=300){$('v15-storage').textContent=LifeCenter.label('limit');return;}v15State.tasks.push({id:Date.now()+'-'+Math.random().toString(36).slice(2),title:ti.value.trim(),date:v15Date(dt.value),done:false});if(v2330TaskFilter==='done')v2330TaskFilter='active';v15Save();v15Render();};const composer=el('div','task-composer');const week=taskWeek(today,dt);
 const picker=el('div','task-picker');
 const caption=el('span','',v26L('未来七天|今日から7日間|Next seven days|앞으로 7일|Bảy ngày tới|လာမည့် ခုနစ်ရက်'));
 caption.prepend(Folio.mark('dates'));
 picker.append(caption,week);add.before(picker);composer.append(form);ts.append(composer);const rows=[...v15State.tasks].sort((a,b)=>Number(a.done)-Number(b.done)||(a.date||'9999').localeCompare(b.date||'9999'));const filters=el('div','v2330-list-controls'),status=el('span','muted'),list=el('div','v2330-task-list');status.setAttribute('role','status');const empty=el('p','muted',v15T('没有符合条件的事项。','該当する予定はありません。','No matching tasks.'));const options=[['all',v15T('全部','すべて','All')],['active',v15T('未完成','未完了','Open')],['done',v15T('已完成','完了','Done')]];for(const [k,label] of options){const b=v15Btn(label,()=>{v2330TaskFilter=k;draw();});b.dataset.taskFilter=k;filters.append(b);}filters.append(status);
 if(!rows.length)empty.textContent=v111T('还没有待办。','まだ予定はありません。','No tasks yet.','아직 할 일이 없습니다.','Chưa có việc cần làm.','လုပ်စရာ မရှိသေးပါ။');
 else {
  const done=rows.filter(t=>t.done).length;
  const progress=el('progress','task-progress');
  progress.max=rows.length;progress.value=done;
  progress.setAttribute('aria-label',options[2][1]);
  const heading=el('div','task-summary');
  heading.append(el('strong','',options[2][1]+'  '+done+' / '+rows.length),progress);
  ts.append(heading,filters,list);
  const showAll=v15Btn(v26L('查看全部待办|すべての予定を見る|Show all tasks|모든 할 일 보기|Xem mọi việc|အားလုံးကြည့်ရန်'),()=>{
   const first=filters.querySelector('[data-task-filter=all]');
   first.click();first.focus();
  });
  empty.append(showAll);
 }
 empty.setAttribute('role','status');
 ts.append(empty);
 function draw(){let count=0;for(const row of list.children){row.hidden=v2330TaskFilter!=='all'&&row.dataset.taskState!==v2330TaskFilter;if(!row.hidden)count++;}for(const b of filters.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.taskFilter===v2330TaskFilter));status.textContent=rows.length?count+' / '+rows.length:'';empty.hidden=count>0;}
 for(const t of rows){const row=el('div','v15-row');row.dataset.taskState=t.done?'done':'active';if(t.date&&!t.done&&t.date<today)row.classList.add('past-due');const l=el('label','v15-task'),check=el('input');check.type='checkbox';check.checked=t.done;check.onchange=()=>{
    // Keep an unfinished new task and keyboard focus when a row changes group.
    const draft=ti.value,date=dt.value;
    const position=[...list.querySelectorAll('.v15-row:not([hidden]) input')].indexOf(check);
    t.done=check.checked;v15Save();v15Render();
    const panel=$('v1700-tasks');
    if(!panel)return;
    panel.querySelector('form input').value=draft;
    const due=panel.querySelector('form input[type=date]');
    due.value=date;due.dispatchEvent(new Event('input'));
    const visible=panel.querySelectorAll('.v15-row:not([hidden]) input');
    (visible[Math.min(position,visible.length-1)]||panel.querySelector('[data-task-filter][aria-pressed=true]'))?.focus({preventScroll:true});
   };
   l.append(check,el('span',t.done?'v15-done':'',t.title));
   const date=el('span','muted',t.date?(t.date===today?v26L('今天|今日|Today|오늘|Hôm nay|ယနေ့'):t.done?t.date:t.date+' · '+v15DaysLabel(v15Diff(today,t.date))):'');
   if(t.date&&!t.done)date.classList.toggle('due-soon',t.date<=today);
   const edit=v15Btn(LifeCenter.label('edit'),()=>LifeCenter.editTask(t));
   const more=el('button','task-options'),actions=el('div','task-commands');
   more.type='button';
   const expand=open=>{
     actions.hidden=!open;
     more.setAttribute('aria-expanded',String(open));
   };
   expand(false);more.onclick=()=>expand(actions.hidden);
   more.setAttribute('aria-label',v26L('更多操作|その他の操作|More actions|더보기|Thêm thao tác|နောက်ထပ်')+' · '+t.title);
   if(t.date)actions.append(v15Btn(v26L('导出日历|カレンダーに書き出す|Export calendar|캘린더 내보내기|Xuất lịch|ပြက္ခဒိန်ထုတ်ရန်')+' (.ics)',()=>{
     v15Download('lifestart-task.ics',icsEvent(t.date,t.title),'text/calendar;charset=utf-8');
     expand(false);more.focus({preventScroll:true});
   }));
   actions.append(v15Btn(v15T('删除','削除','Delete'),()=>{
     if(!LifeCenter.confirmDelete())return;
     v15State.tasks=v15State.tasks.filter(x=>x.id!==t.id);v15Save();v15Render();
   }));
   row.onkeydown=e=>{if(e.key==='Escape'&&!actions.hidden){expand(false);more.focus();}};
   row.append(l,date,edit,more,actions);
   list.append(row);}draw();root.append(ts);
}
function v2330HoursPanel(root,today){const hs=v15Panel(v15T('兼职工时记录','勤務時間の記録','Work-hour log'),v15T('登记所有工作地点合计实际工时（扣除休息）；按日本日期拆分跨午夜班次。最近7天仅统计已登记记录，不是合法性判定。','全勤務先の実働合計（休憩除く）。日をまたぐ勤務は分割。直近7日は記録のみで適法性判定ではありません。','Log actual hours across jobs excluding breaks, splitting overnight shifts by date. Logged totals are not a legal determination.'));hs.id='v15-hours';const hf=el('form','v15-inline'),[hd,hi]=v15Field(v15T('工作日期','勤務日','Date'),'date',today),[hm,mi]=v15Field(v15T('实际分钟','実働分','Minutes'),'number');mi.min=1;mi.max=1440;mi.step=1;hi.required=true;mi.required=true;const hb=el('button','primary',v15T('登记','記録','Log'));hb.type='submit';
 const note=el('p','shift-feedback');
 note.id='shift-feedback';note.setAttribute('role','status');
 hi.max=today;mi.inputMode='numeric';
 for(const field of [hi,mi])field.setAttribute('aria-describedby',note.id);
 const choices=el('div','shift-lengths');
 choices.setAttribute('role','group');
 choices.setAttribute('aria-label',v26L('常用工时|よく使う勤務時間|Common shift lengths|자주 쓰는 근무 시간|Thời lượng ca|အလုပ်ချိန်'));
 for(const hours of [3,4,5,6,8]){
   const label=new Intl.NumberFormat(LSJLocale.html(activeLocale()),{style:'unit',unit:'hour',unitDisplay:'short'}).format(hours);
   const option=v15Btn(label,()=>{
     mi.value=String(hours*60);
     mi.dispatchEvent(new Event('input',{bubbles:true}));
   });
   option.type='button';option.dataset.minutes=String(hours*60);
   option.setAttribute('aria-pressed','false');choices.append(option);
 }
 hf.append(hd,hm,choices,hb);
 function validateShift(){
  const d=v15Date(hi.value),m=mi.valueAsNumber;
   for(const option of choices.children)option.setAttribute('aria-pressed',String(+option.dataset.minutes===m));
  const sum=v15State.hours.filter(x=>x.date===d).reduce((s,x)=>s+x.minutes,0);
  const format=n=>v26L('{h} 小时 {m} 分钟|{h} 時間 {m} 分|{h} h {m} min|{h}시간 {m}분|{h} giờ {m} phút|{h} နာရီ {m} မိနစ်').replace('{h}',Math.floor(n/60)).replace('{m}',n%60);
  let problem='',field;
  if(!d||d>today){
   field=hi;
   problem=v26L('请选择今天或之前的日期。|今日以前の日付を選んでください。|Choose today or an earlier date.|오늘 또는 이전 날짜를 선택하세요.|Chọn hôm nay hoặc ngày trước đó.|ယနေ့ သို့မဟုတ် အစောပိုင်းရက်ကို ရွေးပါ။');
  }else if(mi.validity.badInput||mi.value&&!mi.validity.valid){
   field=mi;
   problem=v26L('请填写 1 到 1440 之间的整数分钟。|1～1440 の整数で分数を入力してください。|Enter 1–1440 whole minutes.|1~1440 사이의 정수로 입력하세요.|Nhập số phút nguyên từ 1 đến 1440.|မိနစ် 1 မှ 1440 အထိ ကိန်းပြည့်ထည့်ပါ။');
  }else if(sum+m>1440){
   field=mi;
   problem=v26L('当天已登记 {n} 分钟，合计不能超过 24 小时。|この日は {n} 分登録済みです。合計24時間を超えています。|Already logged {n} minutes. The daily total cannot exceed 24 hours.|이미 {n}분을 기록했습니다. 하루 합계는 24시간 이내입니다.|Đã ghi {n} phút. Tổng trong ngày không được quá 24 giờ.|{n} မိနစ် မှတ်ပြီးပါပြီ။ တစ်နေ့ 24 နာရီ မကျော်ရပါ။').replace('{n}',sum);
  }else if(v15State.hours.length>=1500)problem=LifeCenter.label('limit');
  for(const input of [hi,mi])input.setAttribute('aria-invalid',String(input===field));
  note.classList.toggle('field-hint',!!problem);
  note.textContent=problem||(!mi.value?'':format(m)+(sum?' · '+v26L('当天合计|日計|Day total|하루 합계|Tổng ngày|နေ့စဉ်စုစုပေါင်း')+' '+format(sum+m):''));
  if(problem||!mi.value)return null;
  return {date:d,minutes:m};
 }
 hf.oninput=validateShift;
 hf.onsubmit=e=>{
  e.preventDefault();
  const entry=validateShift();
  if(!entry){hf.querySelector('[aria-invalid=true]')?.focus();return;}
  v15State.hours.push(entry);
  if(!v15Save()){v15State.hours.pop();note.textContent=$('v15-storage').textContent;return;}
  v15Render();
 };
 hf.insertBefore(note,hb);hs.append(hf);
 const log=el('section','desk-log'),past=el('section','desk-history');
 log.append(...hs.childNodes);
 log.querySelector('h2').textContent=v111T('登记工时','勤務を追加','Log a shift','근무 등록','Ghi ca làm','အလုပ်ချိန် မှတ်ရန်');
 past.append(el('h2','',v111T('工时明细','勤務履歴','Shift history','근무 내역','Lịch sử ca làm','အလုပ်ချိန် မှတ်တမ်း')));
 hs.append(log,past);
 const entries=v15State.hours.map((x,i)=>({...x,i})).sort((a,b)=>b.date.localeCompare(a.date));const history=el('div','v2330-hours-history'),summary=el('div','v2330-list-controls'),count=el('span','muted');count.setAttribute('role','status');let limit=30;const more=v15Btn(v15T('显示更多记录','さらに表示','Show more records'),()=>{limit+=30;drawHistory();});summary.append(count,more);function drawHistory(){history.replaceChildren();for(const x of entries.slice(0,limit)){const r=el('div','v15-row');r.append(el('span','',x.date),el('strong','',v15Clock(x.minutes)),v15Btn(v15T('删除','削除','Delete'),()=>{if(!LifeCenter.confirmDelete())return;v15State.hours.splice(x.i,1);v15Save();v15Render();}));history.append(r);}count.textContent=Math.min(limit,entries.length)+' / '+entries.length;more.hidden=limit>=entries.length;if(!entries.length)history.append(el('p','muted',v15T('还没有工时记录。','勤務記録はまだありません。','No logged hours yet.')));}past.append(history,summary);summary.hidden=entries.length<=30;drawHistory();past.append(v15Btn(v15T('将最近14天导入工时检查器','直近14日を時間チェッカーへ','Copy last 14 days to checker'),()=>{if(toolState.work.rows.some(r=>r.some(Boolean))&&!confirm(v15T('覆盖当前检查器中的临时工时？','現在の入力を上書きしますか？','Replace current checker inputs?')))return;toolState.work.rows=Array.from({length:14},(_,i)=>{const d=v15Shift(today,i-13),m=v15State.hours.filter(h=>h.date===d).reduce((s,h)=>s+h.minutes,0);return [m?Math.floor(m/60)+':'+String(m%60).padStart(2,'0'):'','',''];});toolState.work.mode='mixed';toolState.tab='work';goWithFocus('tools');},'secondary'));root.append(hs);
}
function v2400Pins(root){
 const pinText=v26L('置顶|固定|Pin|고정|Ghim|ပင်ထိုးရန်');
 const remove=v26L('取消置顶|固定を解除|Unpin|고정 해제|Bỏ ghim|ပင်ဖြုတ်ရန်');
 const recent=v26L('最近使用|最近使った項目|Recently used|최근 사용|Gần đây|မကြာသေးမီ');
 const all=v26L('选择工具|ツールを選ぶ|Choose a tool|도구 선택|Chọn công cụ|ကိရိယာရွေးရန်');
 const full=v26L('已置顶 12 项，请先取消一项。|上限は12件です。先に1件解除してください。|Unpin one of your 12 shortcuts first.|최대 12개입니다. 하나를 먼저 해제하세요.|Bỏ ghim một mục trước khi thêm mục mới.|၁၂ ခု ပြည့်နေပါသည်။ တစ်ခုဖြုတ်ပါ။');
 const ps=v15Panel(LifeCenter.label('pins')),pins=el('div','pin-grid'),history=el('div','pin-grid');
 ps.id='v2320-pinned';
 const count=el('small'),status=el('span','pin-status');
 ps.firstChild.prepend(Folio.mark('pin'));ps.firstChild.append(count);
 status.setAttribute('role','status');
 const q=el('input','pin-search'),select=el('select');
 q.type='search';q.placeholder=v26L('输入工具名筛选|ツール名で検索|Find a tool|도구 이름 검색|Tìm tên công cụ|ကိရိယာရှာရန်');
 q.setAttribute('aria-label',q.placeholder);select.setAttribute('aria-label',all);
 const keys=[...new Set([...V15_ROUTES.map(r=>r[0]).filter(k=>k!=='my-life'),...TOOL_INDEX.map(r=>'tool:'+r[0])])];
 const items=keys.map(k=>[k,v15ItemLabel(k)]);
 const pending=el('div','tool-options');
 const save=v15Btn(pinText,()=>toggle(select.value),'primary');
 const pinned=()=>v15State.pins.filter(v15KnownKey);
 function filter(){
   const previous=select.value,term=searchNorm(q.value.trim());
   const available=items.filter(([k,name])=>!v15State.pins.includes(k)&&searchNorm(name).includes(term));
   select.replaceChildren(...available.map(([k,name])=>new Option(name,k)));
   if(available.some(([k])=>k===previous))select.value=previous;
   select.disabled=!available.length;
   save.disabled=select.disabled||v15State.pins.length>=12;
   if(!available.length)select.add(new Option(v15State.pins.length>=12?full:v26L('没有匹配的工具|該当なし|No matches|일치하는 도구 없음|Không có kết quả|မတွေ့ပါ'),''));
   pending.replaceChildren();
   pending.hidden=!term;
   save.hidden=select.hidden=!!term;
   if(term&&!available.length)pending.append(el('p','muted',select.options[0].textContent));
   if(term)for(const [k,name] of available){
     const b=v15Btn(name,()=>toggle(k));
     b.prepend(Folio.mark('add'));b.setAttribute('aria-label',pinText+' · '+name);
     pending.append(b);
   }
 }
 function toggle(key){
   const last=v15State.pins,off=last.includes(key);
   if(!v15KnownKey(key))return;
   if(!off&&last.length>=12){status.textContent=full;return;}
   v15State.pins=off?last.filter(k=>k!==key):[...last,key];
   if(!v15Save()){v15State.pins=last;status.textContent=UI[state.lang].storageFail;return;}
   q.value='';draw();
   status.textContent=v15State.pins.length>=12?full:(off?remove:pinText)+' · '+v15ItemLabel(key);
   q.focus({preventScroll:true});
 }
 function item(key,on){
   const r=el('div','tool-pin'),b=v15Btn('',()=>toggle(key));
   const label=(on?remove:pinText)+' · '+v15ItemLabel(key);
   b.append(Folio.mark('pin'));b.title=label;b.setAttribute('aria-label',label);
   b.setAttribute('aria-pressed',String(on));
   r.append(v15ItemLink(key),b);return r;
 }
 const h=el('h3','',recent);h.prepend(Folio.mark('hours'));
 function draw(){
   const list=pinned(),rest=v15State.recent.filter(k=>v15KnownKey(k)&&!list.includes(k));
   count.textContent=list.length+' / 12';
   pins.replaceChildren(...list.map(k=>item(k,true)));
   pins.hidden=!list.length;
   history.replaceChildren(...rest.map(k=>item(k,false)));
   h.hidden=history.hidden=!rest.length;
   filter();
 }
 q.oninput=filter;
 q.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing&&select.options.length===1&&!save.disabled){e.preventDefault();save.click();}
 };
 const label=el('label','pin-label',all);q.id='pin-search';label.htmlFor=q.id;
 ps.append(pins,label,q,pending,select,save,status,h,history);root.append(ps);draw();if(v15State.pins.length>=12)status.textContent=full;
}
function v2330SettingsPanel(root,today){const backup=v15Panel(v15T('本地数据备份','ローカルデータのバックアップ','Local backup'),v15T('JSON 包含个人日期、待办、工时、预算、账本、防灾、地区、路线图、收藏、材料清单、生字本和学习计划；请私下保存。导入会替换相应本地数据。临时材料清单、计算器输入与外部数据库不包含在备份中。更换网站域名之前请导出 JSON，在新网址导入；不同域名的端末数据不会自动同步。','JSONには期限・予定・勤務・予算・防災・地域・計画・お気に入り・単語帳が含まれます。安全に保管。読込時は上書き。一時チェック、計算入力、外部辞書は対象外。ドメイン変更前にJSONを出力し、新しいURLで読み込んでください。異なるドメイン間で端末内データは自動同期されません。 ','JSON contains dates, tasks, hours, budget, preparedness, area, roadmap, bookmarks and notebook. Keep it private. Import replaces corresponding local data. Temporary checklists, calculator inputs and external dictionaries are excluded. Before changing domains, export JSON and import it at the new address; local data does not sync across origins.'));backup.id='v220-backup';
 const scope=el('details','backup-scope');
 scope.append(el('summary','',v26L('备份范围与换机说明|対象と移行手順|Contents and transfer|백업 범위 및 이전|Nội dung và chuyển máy|အရန်သိမ်းခြင်း')),backup.querySelector('p'));
 const stats=el('dl','record-stats');
 for(const [label,count] of LifeRecords.counts(v15State,state)){
   const entry=el('div');
   entry.append(el('dt','',label),el('dd','',String(count)));
   stats.append(entry);
 }
 backup.append(stats,el('p','backup-hint',v26L('备份包含个人信息，请妥善保管。导入前可核对记录数量。|個人情報を含みます。読込前に件数を確認できます。|Keep your backup private. Review record counts before replacing data.|개인정보가 포함됩니다. 가져오기 전 건수를 확인하세요.|Giữ tệp riêng tư. Kiểm tra số mục trước khi nhập.|ကိုယ်ရေးအချက်အလက် ပါဝင်သည်။ မသွင်းမီ စစ်ဆေးပါ။')),scope);
 const input=el('input');
 input.type='file';
 input.accept='.json,application/json';
 input.setAttribute('aria-label',v220Label('import'));
 input.hidden=true;
 const importButton=v15Btn(v220Label('import'),()=>input.click());
 const fileName=el('p','tool-note v220-file-name',v220Label('none'));
 fileName.setAttribute('role','status');
 const msg=el('p','tool-note');
 msg.setAttribute('role','status');
 const backupActions=el('div','v220-actions');backup.append(backupActions,input,fileName,msg);
 fileName.hidden=true;
 backupActions.append(v15Btn(v220Label('export'),()=>{const data={format:'LifeStart Japan backup',version:2,exportedAt:new Date().toISOString(),reading:LifeCenter.readingBackup(),personal:v15State,site:{...state,reading:readingPreference,readingChosen,done:[...state.done]},notebook:hanNotebook()};
 v15Download('lifestart-backup-'+today+'.json',JSON.stringify(data,null,2),'application/json');},'primary'),importButton,v15Btn(v220Label('clear'),()=>{if(confirm(LifeCenter.label('clear')+'\n'+v15T('删除个人中心日期、工时、待办、预算、地区与防灾记录？','生活管理の期限・勤務・予定を削除？','Delete dashboard dates, hours, tasks, budget, area and preparedness?'))){const empty=V15_DEFAULT();try{LifeRecords.write(V15_KEY,empty);}catch{msg.textContent=v220Label('fail');return;}v15State=empty;v15Storage=true;v15Render();}},'secondary v220-danger'));
 const [download,,remove]=backupActions.children;
 if(v2400Locked||!storageOK){remove.disabled=true;
 if(v2400Locked)download.disabled=true;}
 input.onchange=async()=>{const f=input.files[0];
 if(!f)return;
 fileName.hidden=false;
 fileName.textContent=f.name;
 input.value='';
 msg.textContent='';try{if(f.size>12e6)throw Error('size');
 const d=JSON.parse(await f.text());
 const personal=LifeData.validateImport(d);
 const reading=LifeCenter.readingRestore(d);
 if(!confirm(LifeRecords.preview(f.name,personal,d.site)+(d.version===2?LifeCenter.label('replace'):LifeCenter.label('legacy'))+'\n'+v15T('导入会覆盖当前个人中心、路线图、收藏及生字本，继续？','現在の管理・計画・お気に入り・単語帳を上書きしますか？','Replace dashboard, roadmap, bookmarks and notebook?')))return;
 const s=d.site,p={readingChosen:s.readingChosen!==false,reading:s.readingChosen!==false&&['hira','kata'].includes(s.reading)?s.reading:'off',locale:LOCALE_CODES.includes(s.locale)?s.locale:'zh',stage:STAGES.some(x=>x.id===s.stage)?s.stage:'before',done:s.done.filter(id=>TASKS.some(t=>t.id===id)),favorites:Array.isArray(s.favorites)?s.favorites.filter(x=>typeof x==='string').slice(0,1000):[],profile:s.profile?normalizeProfile(s.profile):null,view:s.view==='personal'?'personal':'all',overrides:Object.fromEntries(Object.entries(s.overrides||{}).filter(([k,v])=>TASKS.some(t=>t.id===k)&&typeof v==='boolean'))};
 const words=[...new Set(d.notebook.filter(x=>typeof x==='string'&&[...x].length===1&&isHan(x)))].slice(0,500);
 LifeRecords.commit([[KEY,JSON.stringify(p)],[HAN_NOTEBOOK_KEY,JSON.stringify(words)],
 ...Object.entries(reading).map(([key,value])=>[key,JSON.stringify(value)]),[V15_KEY,JSON.stringify(personal)]]);
 location.reload();
 }catch(err){
 msg.textContent=err.message==='partial'?v15T('恢复中断，部分数据可能已更改，请保留原备份。','復元が中断されました。元のバックアップを保管してください。','Restore interrupted. Some records may have changed. Keep the original backup.'):
 err.message==='stale'?v15T('其他页面已更新记录，请刷新后再导入。','別タブに更新があります。再読込してください。','Records changed in another tab. Reload before importing.'):v220Label('fail');}};
 root.append(backup);}
function v15GuidePage(root){const raw=location.hash.slice(1),g=V15_GUIDES.find(x=>raw==='knowledge-'+x[1]);if(g){if(g[1]==='wifi')return Wifi.knowledge(root,g);const [cat,id,z,j,en,when,prep,steps,warn,phrase,url,related]=g;root.append(v15A('knowledge',v15T('← 全部生活知识','← 生活ナレッジ一覧','← All guides')),el('h1','',v15T(z,j,en)),el('p','eyebrow',v15L(V15_CATS.find(x=>x[0]===cat).slice(1))));for(const [title,value] of [[v15T('适用对象与时间','対象・時期','Who & when'),when],[v15T('材料、费用与准备','書類・費用・準備','Documents, fees & preparation'),prep],[v15T('办理步骤','手順','Steps'),steps],[v15T('容易忽略的问题','注意点','Common pitfalls'),warn]]){const s=v15Panel(title);if(value===steps){const list=el('ol');const stepsText=v15L(value);if(stepsText===value[2])list.lang='en';for(const t of stepsText.split(/[；;]/))list.append(el('li','',t.trim()));s.append(list);}else s.append(el('p','',v15L(value)));root.append(s);}const s=v15Panel(v15T('实用日语','使える日本語','Useful Japanese'));const p=el('p','',phrase);p.lang='ja';s.append(p);root.append(s,link(url,v15T('官方资料与最新条件 ↗','公式情報・最新条件 ↗','Official source & current conditions ↗'),'guide-link'),el('p','muted',v15T('具体材料、费用和地方规则以办理机关现行说明为准。','書類・費用・地域ルールは窓口の最新案内を確認。','Verify documents, fees and local rules with the authority.')));const actions=el('div','v15-links');const r=portalIndex().find(x=>x.key===related);if(r)actions.append(v15Btn(v15T('打开相关指南或工具','関連ガイド・ツール','Related guide or tool'),()=>showEntry(r)));else if(related.startsWith('tool:'))actions.append(v15Tool(related.slice(5),v15ItemLabel(related)));else if(!related.startsWith('task:'))actions.append(v15A(related,v15T('打开相关功能','関連機能へ','Related feature')));actions.append(v15Btn(v15T('加入个人待办','マイ予定に追加','Add to my tasks'),()=>{if(v15State.tasks.length>=300)return;const title=v15T(z,j,en);if(!v15State.tasks.some(t=>t.title===title&&!t.done)){v15State.tasks.push({id:Date.now()+'-'+id,title,date:'',done:false});v15Save();}navigate('my-life');},'primary'),bookmarkButton('knowledge:'+id));root.append(actions);return;}root.append(el('h1','',v15T('生活知识库','生活ナレッジ','Life knowledge')));const [f,i]=v15Field(v15T('搜索指南','ガイド検索','Search guides'),'search');v15GuideDirectory(root,f,i);
}
function v15GuideDirectory(root,field,input){
 const bar=el('div','journey-catalog'),filters=el('div','journey-filters');
 const body=el('div','v15-knowledge'),count=el('span','journey-count');
 const all=v26L('全部|すべて|All|전체|Tất cả|အားလုံး');
 const icons={admin:'office',education:'study',housing:'home',employment:'work',health:'health',family:'family'};
 let selected='';
 count.setAttribute('role','status');
 input.placeholder=field.querySelector('span').textContent;
 field.classList.add('journey-search');field.prepend(V27.icon('search'));
 filters.setAttribute('role','group');filters.setAttribute('aria-label',input.placeholder);
 bar.append(field,count);root.append(bar,filters,body);
 const categories=V15_CATS.map(([id,...names])=>[id,v15L(names)]);
 for(const [id,name] of [['',all],...categories]){
   const button=v15Btn('',()=>{selected=id;paint();});
   button.append(el('span','',name));button.dataset.category=id;
   filters.append(button);
 }
 function paint(){
   const query=input.value.trim();
   for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.category===selected));
   body.replaceChildren();let n=0;
   for(const [id,name] of categories){
     if(selected&&selected!==id)continue;
     const rows=V15_GUIDES.filter(g=>g[0]===id&&(!query||v141Matches(query,g.flat(2).join(' ')+(g[1]==='wifi'?' wifi 机场网络 免费上网':''))));
     if(!rows.length)continue;
     n+=rows.length;
     const section=v15Panel(name);section.dataset.category=id;
     const h=section.querySelector('h2');
     h.replaceChildren(V27.icon(icons[id]),el('span','',name),el('small','',String(rows.length)));
     for(const g of rows){
       const row=el('div','v15-guide-row');
       row.append(v15A('knowledge-'+g[1],v15T(g[2],g[3],g[4])),bookmarkButton('knowledge:'+g[1]),el('p','muted',v15L(g[5])));
       section.append(row);
     }
     body.append(section);
   }
   count.textContent=n+' / '+V15_GUIDES.length;
   if(!n){
     const empty=el('div','journey-empty');
     empty.append(el('p','muted',v15T('没有匹配指南','該当なし','No matching guides')),v15Btn(v26L('重置|リセット|Reset|초기화|Đặt lại|ပြန်စမည်'),()=>{input.value='';selected='';paint();input.focus();}));
     body.append(empty);
   }
 }
 input.oninput=paint;paint();
}
function v15PayCalc(rows){if(!rows.length)return null;let gross=0,transport=0,deductions=0;for(const r of rows){if(r.some(x=>!Number.isFinite(x)||x<0)||r[2]>r[1]||r[3]>r[1]||r[4]+r[3]>r[1])return null;gross+=r[0]*(r[1]+r[2]*r[5]/100+r[3]*r[6]/100+r[4]*r[7]/100);transport+=r[8];deductions+=r[9];}return {gross,transport,deductions,net:gross+transport-deductions};}
function v15Money(root){
 root.append(el('h1','',v15ItemLabel('money-tools')));
 const defaults=[0,0,0,0,0,25,25,35,0,0],rows=[];
 const labels=[['基础时薪（円）','基本時給（円）','Base hourly yen'],['总实际小时','実働総時間','Total hours'],['深夜小时','深夜時間','Night hours'],['法定加班小时','法定時間外時間','Statutory overtime hours'],['法定休日小时','法定休日時間','Statutory holiday hours'],['深夜额外加成 %','深夜割増 %','Night premium %'],['加班额外加成 %','時間外割増 %','Overtime premium %'],['休日额外加成 %','休日割増 %','Holiday premium %'],['交通费等（円）','交通費等（円）','Travel/other pay (yen)'],['实际扣款（円）','実際の控除額（円）','Actual deductions (yen)']];
 const sheet=el('div','pay-sheet'),jobs=el('div','lsj-pay-input'),body=el('div','pay-jobs'),out=el('div','lsj-pay-result');
 const add=v15Btn('+ '+v15T('添加工作地点','勤務先追加','Add job'),()=>appendJob(true));
 const hint=el('p','muted',v15T('每个工作地点输入同一结算周期的税前时薪和实际小时。加成小时为总工时的子集，深夜可与加班或法定休日重叠。','同じ給与期間の時給・実働時間を勤務先ごとに入力。割増時間は総時間の内数、深夜は時間外・休日と重複可。','Use the same pay period for each job. Premium hours are included in total hours; night may overlap overtime or statutory holidays.'));
 out.setAttribute('aria-live','polite');
 out.setAttribute('aria-atomic','true');
 function refresh(){
  const r=v15PayCalc(rows);
  out.replaceChildren();
  if(!r){
   out.append(el('p','',v15T('请检查金额及工时，子项不能超过总工时。','金額・時間の内数を確認。','Check figures and premium-hour subsets.')));
   return;
  }
  for(const [label,num] of [
   [v15T('预计实发','手取り目安','Estimated take-home'),r.net],
   [v15T('税前工资','給与額面','Gross wages'),r.gross],
   [v15T('额外支付','追加支給','Other pay'),r.transport],
   [v15T('扣款','控除','Deductions'),r.deductions]
  ]){
   const c=el('div','pay-amount');
   c.append(el('span','',label),el('strong','',yen(Math.round(num))));
   out.append(c);
  }
 }
 function sync(){
  add.disabled=rows.length>=8;
  Array.from(body.children).forEach((s,i)=>{
   s.querySelector('h2').textContent=v15T('工作地点','勤務先','Job')+' '+(i+1);
   s.querySelector('button').hidden=rows.length===1;
  });
  refresh();
 }
 function appendJob(focus){
  const row=defaults.slice();
  rows.push(row);
  const panel=el('section','pay-job'),head=el('div','tool-row'),basic=el('div','tool-fields');
  const remove=v15Btn(v15T('删除此工作','削除','Remove'),()=>{
   const index=rows.indexOf(row);
   rows.splice(index,1);
   panel.remove();
   sync();
   (body.children[index]||body.lastElementChild).querySelector('input').focus();
  },'tool-action');
  head.append(el('h2'),remove);
  const fold=el('details','pay-premiums'),title=el('summary'),extra=el('div','tool-fields');
  const active=el('span','');
  title.append(el('span','',v26L('深夜、加班与休日|深夜・時間外・休日|Night, overtime & holidays|야간·연장·휴일|Ca đêm, tăng ca và ngày nghỉ|ညပိုင်း၊ အချိန်ပိုနှင့် ရုံးပိတ်ရက်')),active);
  fold.append(title,extra);
  for(const k of [0,1,8,9,2,5,3,6,4,7]){
   const [field,input]=v15Field(v15L(labels[k]),'number',row[k]?String(row[k]):'');
   input.min=0;
   input.step='any';
   input.placeholder='0';
   input.inputMode='decimal';
   input.oninput=()=>{
    row[k]=input.validity.badInput?NaN:input.value===''?0:input.valueAsNumber;
    active.textContent=row.slice(2,8).some((value,i)=>value!==defaults[i+2])?v26L('已设置|設定済み|Set|설정됨|Đã đặt|သတ်မှတ်ပြီး'):'';
    refresh();
   };
   (k<2||k>=8?basic:extra).append(field);
  }
  panel.append(head,basic,fold);
  body.append(panel);
  sync();
  if(focus)basic.querySelector('input').focus();
 }
 jobs.append(body,add);
 sheet.append(out,jobs);
 const notes=el('div','tool-notes');
 notes.append(hint,el('p','muted',v15T('默认25/25/35仅为常见法定最低加成的参考；月超60小时法定加班等适用更高加成时请调整或分行。此工具不判断哪些时段属于法定加班，也不自动计算税率、保险或扶养资格。扣款请按工资单或已确认金额输入。','25/25/35は一般的な最低割増の目安。月60時間超の法定時間外等は率を調整・行を分ける。時間外区分・税・保険・扶養は自動判定しない。控除は明細等の確認額を入力。','25/25/35 are common statutory minimum premiums; adjust or separate rows when higher rates apply (e.g. statutory overtime beyond 60 hours/month). No automatic legal classification, tax, insurance or dependent calculation. Enter known deductions.')));
 const resources=el('div','tool-resources');
 resources.append(link('https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudouseisaku/chushoukigyou/joken_kankyou_rule.html',v15T('厚生劳动省：劳动条件 ↗','厚労省：労働条件 ↗','MHLW labour rules ↗'),'guide-link'),link('https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1400.htm',v15T('国税厅：給与所得 ↗','国税庁：給与所得 ↗','NTA employment income ↗'),'guide-link'),v15A('knowledge-tax',v15T('工资单与报税指南','給与・申告ガイド','Payslip & tax guide')),v15Tool('work',v15ItemLabel('tool:work')));
 notes.append(resources);
 root.append(sheet,notes);
 appendJob(false);
}
function v15Dates(root){
 root.append(el('h1','',v15ItemLabel('date-tools')));
 const today=v15Today(),[af,a]=v15Field(v15T('起始日期','開始日','Start date'),'date',today),
  [bf,b]=v15Field(v15T('结束日期','終了日','End date'),'date',today),
  [nf,n]=v15Field(v26L('天数|日数|Days|일수|Số ngày|ရက်ပေါင်း'),'number','30');
 const direction=el('select'),dirLabel=el('label','v15-field');
 for(const [val,text] of [['1','往后|後|After|이후|Sau|ပြီးနောက်'],['-1','往前|前|Before|이전|Trước|မတိုင်မီ']]){
  const option=el('option','',v26L(text));option.value=val;direction.append(option);
 }
 dirLabel.append(el('span','',v26L('从起始日|開始日から|From start date|시작일에서|Từ ngày bắt đầu|စရက်မှ')),direction);
 n.step=1;n.min=-36500;n.max=36500;n.inputMode='numeric';
 const workspace=el('div','lsj-secondary-workspace date-calc'),inputs=el('section','lsj-secondary-input'),
  out=el('div','lsj-secondary-result'),interval=el('strong'),offset=el('strong');
 for(const [label,amount] of [[v15T('日期差（不含起始日）','日数差（開始日を含まない）','Day difference (excludes start)'),interval],
  [v26L('推算日期|計算後の日付|Calculated date|계산한 날짜|Ngày tính được|တွက်ထားသောရက်စွဲ'),offset]]){
  const line=el('div','date-line');
  line.append(el('span','',label),amount);out.append(line);
 }
 function update(){
  const d=v15Diff(a.value,b.value),days=n.valueAsNumber;
  const shift=Number.isInteger(days)&&Math.abs(days)<=36500?v15Shift(a.value,Math.abs(days)*Number(direction.value)):null;
  interval.textContent=d===null?'—':String(d);
  offset.textContent=shift&&parseDay(shift)?shift:'—';
 }
 for(const i of [a,b,direction])i.oninput=update;
 n.oninput=()=>{
  if(n.valueAsNumber<0){direction.value='-1';n.value=String(-n.valueAsNumber);}
  update();
 };
 inputs.append(af,bf,dirLabel,nf);
 out.setAttribute('aria-live','polite');workspace.append(inputs,out);
 root.append(workspace,el('p','tool-note',v15T('仅日历日计算，不排除周末、祝日，不自动认定法律截止日。','暦日計算。土日祝日除外や法定期限判定はしません。','Calendar days only; no exclusion of holidays or legal deadline determination.')),v15Tool('deadline',v15ItemLabel('tool:deadline')));
 update();
}
function v15CopyText(area,label=v15T('复制','コピー','Copy')){
 const copy=v15Btn(label,async()=>{
  const value=area.value;
  if(!value.trim())return;
  let ok=false;
  try{
   await navigator.clipboard.writeText(value);
   ok=true;
  }catch{
   if(value!==area.value||!area.isConnected)return;
   area.select();
   try{ok=document.execCommand('copy');}catch{}
  }
  if(value===area.value)copy.textContent=ok?v15T('已复制','コピー済み','Copied'):v15T('请手动复制','手動でコピー','Copy manually');
 },'tool-copy');
 copy.setAttribute('aria-live','polite');
 copy.resetText=()=>{
  copy.textContent=label;
  copy.disabled=!area.value.trim();
 };
 return copy;
}

function v15Address(root){
 root.append(el('h1','',v15ItemLabel('address-tools')));
 const fields=[['收件人','宛名','Recipient'],['邮编','郵便番号','Postal code'],['都道府县','都道府県','Prefecture'],['市区町村','市区町村','Municipality'],['町名、丁目番地','町名・番地','Street / block'],['建筑、房间','建物・部屋','Building / room']].map(x=>v15Field(v15L(x)));
 const [,postal,pref,city,street]=fields.map(pair=>pair[1]);
 const workspace=el('div','lsj-secondary-workspace mail-sheet'),inputs=el('section','lsj-secondary-input'),result=el('section','lsj-secondary-result');
 const format=el('div','tool-modes'),hint=el('p','muted',v26L('请用英文或罗马字填写，地址保留原文。|英字で入力してください。自動変換はありません。|Use Latin letters. Addresses are not transliterated.|영문이나 로마자로 입력하세요. 자동 변환되지 않습니다.|Nhập bằng chữ Latinh. Địa chỉ không được tự động chuyển tự.|လက်တင်အက္ခရာဖြင့် ရေးပါ။ အလိုအလျောက် ဖလှယ်မည် မဟုတ်ပါ။'));
 const grid=el('div','tool-fields'),preview=el('textarea'),copy=v15CopyText(preview);
 const matches=el('div','mail-matches'),status=el('span','muted');
 status.setAttribute('role','status');
 let domestic=true,request,filledTown='';
 const normalize=()=>postal.value.normalize('NFKC').trim().replace(/^〒/,'').trim();
 const digits=()=>normalize().replace(/[\s‐‑–−ー-]/g,'');
 function update(){
  const [name,,region,place,line,building]=fields.map(pair=>pair[1].value.trim());
  const code=digits(),zip=/^\d{7}$/.test(code)?code.slice(0,3)+'-'+code.slice(3):normalize();
  const parts=domestic?[zip?'〒'+zip:'',region+place+line,building,name?name+' 様':'']:[name,building,line,[place,region,zip].filter(Boolean).join(', ')];
  preview.value=parts.some(Boolean)?(domestic?parts:parts.concat('JAPAN')).filter(Boolean).join('\n'):'';
  copy.resetText();
 }
 function resetMatches(){
  request?.abort();
  matches.replaceChildren();
  status.textContent='';
  find.disabled=false;
 }
 function setMode(local){
  domestic=local;
  resetMatches();
  localBtn.setAttribute('aria-pressed',String(local));
  overseas.setAttribute('aria-pressed',String(!local));
  find.hidden=!local;
  hint.hidden=local;
  postal.inputMode=local?'numeric':'text';
  update();
 }
 const localBtn=v15Btn(v26L('日本国内|日本国内|Within Japan|일본 국내|Trong Nhật Bản|ဂျပန်ပြည်တွင်း'),()=>setMode(true));
 const overseas=v15Btn(v26L('海外寄往日本|海外から日本へ|To Japan|해외에서 일본으로|Gửi đến Nhật Bản|ဂျပန်သို့'),()=>setMode(false));
 format.append(localBtn,overseas);
 postal.placeholder='100-0001';
 const find=v15Btn(v26L('查地址|住所検索|Find address|주소 검색|Tìm địa chỉ|လိပ်စာရှာရန်'),async()=>{
  resetMatches();
  const code=digits();
  if(!/^\d{7}$/.test(code)){
   status.textContent=v26L('请输入 7 位数字|7桁の数字を入力してください|Enter 7 digits|숫자 7자리를 입력하세요|Nhập 7 chữ số|ဂဏန်း ၇ လုံး ထည့်ပါ');
   postal.focus();
   return;
  }
  find.disabled=true;
  status.textContent=v26L('查询中…|検索中…|Searching…|검색 중…|Đang tìm…|ရှာဖွေနေသည်…');
  request=new AbortController();
  const {signal}=request;
  try{
   const rows=await ls13PostalRows(code,signal);
   if(signal.aborted||!workspace.isConnected)return;
   status.textContent=rows?.length?'':v26L('未找到地址，请核对邮编。|該当なし。郵便番号を確認してください。|No match. Check the postal code.|주소가 없습니다. 우편번호를 확인하세요.|Không tìm thấy. Hãy kiểm tra mã bưu điện.|လိပ်စာမတွေ့ပါ။ စာပို့သင်္ကေတကို စစ်ဆေးပါ။');
   for(const row of new Set(rows)){
    const [region,place,...rest]=row.split(' ');
    const town=rest.join(' ').replace(/（.*?）/g,'').replace(/^以下に掲載がない場合$/,'');
    const choose=v15Btn(region+place+town,()=>{
     pref.value=region;
     city.value=place;
     if(!street.value.trim()||street.value===filledTown){
      street.value=town;
      filledTown=town;
     }
     resetMatches();
     update();
     street.focus();
     street.setSelectionRange(street.value.length,street.value.length);
    },'tool-action');
    choose.lang='ja';
    choose.dataset.rubyExclude='true';
    matches.append(choose);
   }
  }catch{
   if(!signal.aborted)status.textContent=v26L('邮编数据暂不可用，请手动填写。|検索できません。手入力してください。|Lookup unavailable. Enter the address manually.|검색할 수 없습니다. 직접 입력하세요.|Không tra được. Vui lòng nhập địa chỉ thủ công.|ရှာမရပါ။ လိပ်စာကို ကိုယ်တိုင်ဖြည့်ပါ။');
  }finally{if(!signal.aborted)find.disabled=false;}
 },'tool-action');
 for(const [,input] of fields)input.oninput=()=>{if(input===postal)resetMatches();update();};
 postal.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&domestic){e.preventDefault();find.click();}};
 const line=el('div','mail-lookup');
 line.append(fields[1][0],find);
 grid.append(fields[0][0],line,status,matches,...fields.slice(2).map(pair=>pair[0]));
 inputs.append(format,hint,grid);
 preview.rows=5;
 preview.readOnly=true;
 preview.setAttribute('aria-label',v15T('格式化地址','整形した住所','Formatted address'));
 preview.placeholder=v15T('邮寄地址','宛先','Mailing address');
 const head=el('div','tool-row');
 head.append(el('h2','',v15T('邮寄格式预览','宛名書式プレビュー','Address preview')),copy);
 result.append(head,preview);
 workspace.append(inputs,result);
 const notes=el('div','tool-notes');
 notes.append(v15A('extra-tools-postal',v15T('全国邮编查询','郵便番号検索','Postal code lookup')),link('https://www.post.japanpost.jp/service/send/oversea/use/label/howto.html',v15T('日本邮便：国际邮寄官方格式 ↗','日本郵便：国際郵便の宛名 ↗','Japan Post international addressing ↗'),'guide-link'));
 root.append(workspace,notes);
 setMode(true);
}
const V15_DOCS=[['申请学校证明','証明書申請','Request a school certificate','お世話になっております。\n〇〇証明書を発行していただきたいのですが、申請方法と受取可能日を教えていただけますでしょうか。\nよろしくお願いいたします。'],['兼职请假','勤務の休み相談','Request time off','お疲れ様です。\n〇月〇日の勤務について、都合によりお休みをいただくことは可能でしょうか。\nご迷惑をおかけしますが、よろしくお願いいたします。'],['设备报修','設備修理の依頼','Request a repair','お世話になっております。\n室内の〇〇が故障し、使用できない状態です。修理についてご相談したく、ご連絡いたしました。\nご確認をお願いいたします。'],['退租咨询','解約手続の確認','Ask about ending a lease','お世話になっております。\n〇月〇日頃の退去を検討しております。解約通知の方法、必要な書類及び退去立会いについて教えていただけますでしょうか。'],['面试时间确认','面接日程確認','Confirm interview','お世話になっております。\n面接の日程につきまして、〇月〇日〇時からでお間違いないでしょうか。\n何卒よろしくお願いいたします。'],['工资单咨询','給与明細の確認','Ask about payslip','お疲れ様です。\n〇月分の給与明細について確認したい点がございます。勤務時間と支給額の内訳をご教示いただけますでしょうか。']];
function v15Docs(root){
 root.append(el('h1','',v15ItemLabel('document-tools')));
 const editor=el('section','lsj-document-editor letter-editor'),actions=el('div','lsj-editor-actions');
 const drafts=V15_DOCS.map(item=>item[3]);
 const select=el('select'),text=el('textarea'),bar=el('div','tool-row'),label=el('label','',v15T('文书模板','文例','Template'));
 select.id='letter-template';
 label.htmlFor=select.id;
 V15_DOCS.forEach((item,i)=>{
  const option=el('option','',v15L(item.slice(0,3)));
  option.value=i;
  select.append(option);
 });
 text.lang='ja';
 text.rows=8;
 text.setAttribute('aria-label',v15T('编辑日语文书','日本語文例を編集','Edit Japanese template'));
 const notice=el('p','muted',v26L('退租咨询不能代替正式解约通知。|解約文例は相談用で正式通知ではありません。|The lease inquiry does not constitute formal notice.|임대차 해지 문의는 정식 해지 통보를 대신할 수 없습니다.|Thư hỏi về việc chấm dứt hợp đồng không thay thế thông báo chính thức.|အိမ်ငှားစာချုပ် ဖျက်သိမ်းရေး စုံစမ်းစာသည် တရားဝင်အကြောင်းကြားစာ မဟုတ်ပါ။'));
 const copy=v15CopyText(text,v15T('复制文书','コピー','Copy'));
 const download=v15Btn(v15T('下载 TXT','TXT保存','Download TXT'),()=>v15Download('lifestart-japanese.txt',text.value,'text/plain;charset=utf-8'));
 const next=v15Btn('',()=>{
  const slots=Array.from(text.value.matchAll(/〇+/g));
  const match=slots.find(slot=>slot.index>=text.selectionEnd)||slots[0];
  if(!match)return;
  text.focus();
  text.setSelectionRange(match.index,match.index+match[0].length);
 },'tool-action');
 function refresh(){
  const count=(text.value.match(/〇+/g)||[]).length;
  next.hidden=!count;
  next.textContent=v26L('跳到待填处|未入力箇所へ|Next blank|빈칸으로|Đến chỗ trống|ကွက်လပ်သို့')+' · '+count;
  copy.resetText();
  download.disabled=copy.disabled;
 }
 text.oninput=()=>{drafts[select.selectedIndex]=text.value;refresh();};
 select.onchange=()=>{
  text.value=drafts[select.selectedIndex];
  text.setSelectionRange(0,0);
  text.scrollTop=0;
  notice.hidden=V15_DOCS[select.selectedIndex][0]!=='退租咨询';
  refresh();
 };
 bar.append(label,next);
 actions.append(copy,download);
 editor.append(bar,select,notice,text,actions);
 root.append(editor);
 select.onchange();
}
function v15Waste(root){WasteCalendar.render(root);}
function v15Render(){const root=$('v15-page');if(!root)return;DiscoveryLab.stop();root.replaceChildren();if(DiscoveryLab.routes.includes(page))DiscoveryLab.mount(root);else if(Science.routes.includes(page))Science.mount(root);else if(page==='arrival-prep')Arrival.mount(root);else if(page==='procedure-planner')V28.mount(root);else if(page==='word-contrast')WordContrast.mount(root);else if(page==='life-db')v26Render(root);else if(page==='my-life')v15RenderDashboard(root);else if(page==='knowledge')v15GuidePage(root);else if(page==='money-tools')v15Money(root);else if(page==='date-tools')v15Dates(root);else if(page==='address-tools')v15Address(root);else if(page==='document-tools')v15Docs(root);else if(page==='waste-tools')v15Waste(root);}
function v15Hub(){const s=el('section','v15-hub');const head=el('div','v15-hub-head');head.append(el('h2','',v15T('生活助手','生活アシスタント','Life assistant')),v15A('my-life',v15T('打开我的日本生活 →','マイ生活管理 →','Open My life →')));s.append(head);const grid=el('div','v15-hub-grid');for(const [id,z,j,e] of V15_ROUTES){if(id==='life-db'||Science.routes.includes(id)||DiscoveryLab.routes.includes(id))continue;if(page==='home'&&['life-events','local-life','life-rights','smart-life'].includes(id))continue;const a=v15A(id,v15T(z,j,e));grid.append(a);}for(const id of ['budget','rent','work','deadline'])grid.append(v15Tool(id,v15ItemLabel('tool:'+id)));s.append(grid);return s;}
// Add new routes to existing router without changing original navigation indices.
KINDS.knowledge=['生活知识库','生活ナレッジ'];
const v15OldIndex=portalIndex;portalIndex=function(){const rows=v15OldIndex();return [...rows,...V15_ROUTES.map(([id,z,j,e])=>({key:'v15:'+id,id,kind:'tool',z,j,zdesc:e,jdesc:e,hay:[z,j,e,id,id==='money-tools'?'兼职工资 时薪 深夜 加班 税费 手取り salary':id==='my-life'?'个人 待办 工时记录 备份 dashboard':id==='waste-tools'?'垃圾 粗大垃圾 回收 ごみ':id==='address-tools'?'地址 邮寄 英文 宛名':id==='document-tools'?'文书 请假 报修 履历书 文例':id==='date-tools'?'日期 倒计时 期间':id].join(' ')})),...V15_GUIDES.map(g=>({key:'knowledge:'+g[1],id:'knowledge-'+g[1],kind:'knowledge',z:g[2],j:g[3],zdesc:g[5][0],jdesc:g[5][1],hay:g.flat(2).join(' ')}))];};
const v15OldShow=showEntry;showEntry=function(r){if(r.kind==='knowledge'||r.key.startsWith('v15:')){navigate(r.id);return;}return v15OldShow(r);};
const v15OldResult=resultCard;resultCard=function(r){if(r.kind==='knowledge'||r.key.startsWith('v15:')){const c=el('article','result-card'),top=el('div','result-top');top.append(el('span','eyebrow',r.kind==='knowledge'?v15T('生活知识库','生活ナレッジ','Knowledge'):v15T('生活助手','生活アシスタント','Life assistant')),bookmarkButton(r.key));c.append(top,el('h3','',r.kind==='knowledge'?v15ItemLabel(r.id):v15ItemLabel(r.id)),el('p','muted',r.kind==='knowledge'?v15L(V15_GUIDES.find(g=>'knowledge-'+g[1]===r.id)[5]):r.zdesc),v15A(r.id,v15T('打开 →','開く →','Open →')));return c;}return v15OldResult(r);};
const v15OldTools=renderTools;renderTools=function(){v15OldTools();if(page==='tools')v15Record();};
const v15OldChrome=renderReleaseChrome;renderReleaseChrome=function(){v15OldChrome();v15Record();const utilities=document.querySelector('.header-inner .languages');if(utilities){utilities.querySelector('.v15-header-link')?.remove();const a=v15A('my-life',v15T('我的生活','マイ生活','My life'));a.classList.add('v15-header-link');if(page==='my-life')a.setAttribute('aria-current','page');utilities.prepend(a);}if(page==='home'){const anchor=$('home-links').querySelector('.v141-tools-bar');if(anchor)anchor.before(v15Hub());}if(page==='guide')$('career-entry-slot').prepend(v15Hub());if(page==='tools'||page==='planner'){const root=page==='tools'?$('life-tools'):$('planner');root.querySelector('.v15-hub')?.remove();root.prepend(v15Hub());}v15Render();if(activeLocale()==='zh-Hant')translateTraditionalDOM(document.body);};
