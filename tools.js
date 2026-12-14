'use strict';
// Only in-memory input state. No new localStorage keys, requests or tracking.
const toolState={tab:'budget',budget:{rent:0,food:0,transport:0,utilities:0,phone:0,health:0,other:0,tuition:0,wage:0,hours:0,support:0},rent:{rent:0,management:0,deposit:0,key:0,broker:0,guarantor:0,insurance:0,lock:0,cleaning:0,other:0,advance:1,prorated:0,extraManagement:0},work:{mode:'regular',rows:Array.from({length:14},()=>['','',''])},deadline:{date:'',kind:'general',lead:30},words:{query:'',category:'all'}};
const yen=n=>new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY',maximumFractionDigits:0}).format(n);
const nonneg=n=>Number.isFinite(Number(n))&&Number(n)>=0?Number(n):0;
function budgetCalc(b){const costs=['rent','food','transport','utilities','phone','health','other'].reduce((s,k)=>s+nonneg(b[k]),0)+nonneg(b.tuition)/12;const job=nonneg(b.wage)*nonneg(b.hours)*52/12;return {costs,job,income:job+nonneg(b.support),balance:job+nonneg(b.support)-costs};}
function rentCalc(b){const r=nonneg(b.rent);return {monthly:r+nonneg(b.management),total:r*(nonneg(b.deposit)+nonneg(b.key)+nonneg(b.advance))+nonneg(b.management)*nonneg(b.advance)+['broker','guarantor','insurance','lock','cleaning','other','prorated','extraManagement'].reduce((s,k)=>s+nonneg(b[k]),0)};}
function parseMinutes(s){if(!s.trim())return 0;const m=/^(\d{1,2}):([0-5]\d)$/.exec(s);if(!m)return null;const n=+m[1]*60+ +m[2];return n<=1440?n:null;}
function workCalc(rows,mode){const daily=rows.map(r=>{const a=r.map(parseMinutes);return a.includes(null)?null:a.reduce((s,n)=>s+n,0);});if(daily.some(n=>n===null||n>1440))return null;const windows=daily.slice(0,8).map((_,i)=>daily.slice(i,i+7).reduce((a,b)=>a+b,0));return {daily,windows,total:daily.reduce((a,b)=>a+b,0),max:Math.max(...windows),over:mode==='mixed'?[]:mode==='holiday'?daily.map((v,i)=>v>480?i+1:0).filter(Boolean):windows.map((v,i)=>v>1680?i+1:0).filter(Boolean)};}
function parseDay(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;const d=new Date(s+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s?d:null;}
const isoDay=d=>d.toISOString().slice(0,10);
function addDays(d,n){return new Date(+d+n*86400000);}
function subtractMonths(d,n){const x=new Date(+d),day=x.getUTCDate();x.setUTCDate(1);x.setUTCMonth(x.getUTCMonth()-n);const end=new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate();x.setUTCDate(Math.min(day,end));return x;}
function todayLocal(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function deadlineCalc(s,kind,lead,today=todayLocal()){const d=parseDay(s),t=parseDay(today);if(!d||!t)return null;return {days:Math.round((d-t)/86400000),prepare:isoDay(addDays(d,-nonneg(lead))),window:kind==='renew'?isoDay(subtractMonths(d,3)):null};}
const zhTool=()=>state.lang==='zh'; const tr=(z,j)=>translated(z,j);
function toolField(key,z,j,obj,change,{step=1,max=100000000,unit='円'}={}){const l=el('label','tool-field'),title=el('span','',tr(z,j)),wrap=el('span','tool-input-wrap'),i=el('input');i.type='number';i.min='0';i.max=String(max);i.step=String(step);i.value=Number.isFinite(obj[key])?String(obj[key]):'';if(!Number.isFinite(obj[key])){i.setAttribute('aria-invalid','true');i.placeholder=tr('请重新输入','再入力');}i.placeholder='0';i.inputMode='decimal';i.addEventListener('input',()=>{const v=i.valueAsNumber;const valid=i.validity.valid;obj[key]=valid?(Number.isFinite(v)?v:0):NaN;i.setAttribute('aria-invalid',String(!valid));change();});wrap.append(i,el('small','',unit));l.append(title,wrap);return l;}
function stats(out,items){out.replaceChildren(...items.map(([label,value])=>{const c=el('div','tool-stat');c.append(el('small','',label),el('strong','',value));return c;}));}
function toolNote(z,j){return el('p','tool-note',tr(z,j));}
function toolGrid(){return el('div','tool-fields');}
function toolReset(fn){const b=el('button','secondary',tr('清空本工具输入','入力をクリア'));b.type='button';b.onclick=()=>{fn();renderTools();};return b;}
function renderBudget(root){const b=toolState.budget,out=el('div','tool-results');out.setAttribute('aria-live','polite');const refresh=()=>{if(Object.values(b).some(v=>!Number.isFinite(v))){out.textContent=tr('请修正无效金额或工时。','無効な金額・時間を修正してください。');return;}const r=budgetCalc(b);stats(out,[[tr('月均支出','月平均支出'),yen(r.costs)],[tr('兼职税前月收入','バイト月収（額面）'),yen(r.job)],[tr('月均总收入','月平均収入'),yen(r.income)],[tr('月均结余','月平均収支'),yen(r.balance)]]);};root.append(el('h3','',tr('每月生活费模拟','月々の生活費シミュレーター')),toolNote('所有金额由你输入，默认不预设地区均价。学费按年输入，兼职收入按52周÷12估算。','金額は自分で入力します。地域の平均値は初期設定しません。学費は年額、バイト収入は52週÷12で試算します。'));const g=toolGrid();for(const [k,z,j] of [['rent','房租及管理费','家賃・管理費'],['food','饮食','食費'],['transport','交通','交通費'],['utilities','水电燃气','水道光熱費'],['phone','手机及网络','通信費'],['health','保险及医疗','保険・医療費'],['other','其他支出','その他の支出'],['tuition','年度学费','年間学費'],['wage','兼职时薪（税前）','時給（額面）'],['hours','每周平均工作时长','週平均労働時間'],['support','每月汇款、奖学金等收入','月々の仕送り・奨学金等']])g.append(toolField(k,z,j,b,refresh,k==='hours'?{step:.25,max:168,unit:tr('小时','時間')}:{unit:k==='wage'?'円/h':'円'}));root.append(g,out,toolNote('未自动扣除所得税、住民税等；如有需要请将其计入其他支出。兼职工时是否合法需另行核实。','所得税・住民税等は自動控除しません。必要に応じてその他の支出に含め、就労の適法性は別途確認してください。'),link(zhTool()?'https://www.studyinjapan.go.jp/sc/life/cost-of-living/':'https://www.studyinjapan.go.jp/ja/life/cost-of-living/',tr('Study in Japan：生活费及物价 ↗','Study in Japan：生活費・物価 ↗'),'guide-link'),toolReset(()=>Object.keys(b).forEach(k=>b[k]=0)));refresh();}
function renderRent(root){const b=toolState.rent,out=el('div','tool-results');out.setAttribute('aria-live','polite');const refresh=()=>{if(Object.values(b).some(v=>!Number.isFinite(v))){out.textContent=tr('请修正无效金额或月数。','無効な金額・月数を修正してください。');return;}const r=rentCalc(b);stats(out,[[tr('初期费用合计','初期費用の合計'),yen(r.total)],[tr('每月房租及管理费','月額賃料・管理費'),yen(r.monthly)]]);};root.append(el('h3','',tr('租房初期费用模拟','賃貸初期費用シミュレーター')),toolNote('按照房源报价输入，已包含税费的金额直接填写。押金、礼金用房租月数填写，其余费用按日元填写。','見積書を見ながら入力してください。税込額を使用し、敷金・礼金は家賃の月数、その他は円で入力します。'));const g=toolGrid();for(const [k,z,j] of [['rent','月租','家賃'],['management','月管理费','管理費・共益費'],['deposit','押金（月数）','敷金（月数）'],['key','礼金（月数）','礼金（月数）'],['advance','预付整月房租及管理费（月数）','前払い賃料・管理費（月数）'],['prorated','按日计算的房租','日割り家賃'],['extraManagement','按日管理费','日割り管理費'],['broker','中介费（含税）','仲介手数料（税込）'],['guarantor','保证公司费用','保証会社初回費用'],['insurance','火灾保险','火災保険料'],['lock','换锁费','鍵交換費'],['cleaning','清洁费','クリーニング費'],['other','其他初期费用','その他']])g.append(toolField(k,z,j,b,refresh,['deposit','key','advance'].includes(k)?{step:.1,max:36,unit:tr('个月','か月')}:{}));root.append(g,out,toolNote('预付月份已经包含在初期费用中，不要重复计算。押金是否退还、更新费及保证公司的后续费用以合同为准。','前払い分を二重計上しないでください。敷金の返還、更新料、保証会社の継続費用等は契約を確認してください。'),link('https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html',tr('国土交通省：外国人租房指南 ↗','国土交通省：部屋探しのガイドブック ↗'),'guide-link'),toolReset(()=>{Object.keys(b).forEach(k=>b[k]=0);b.advance=1;}));refresh();}
// A duration, not a clock time. The separator is fixed; each numeric part is editable.
function workDurationInput(value,label,change){
  const group=el('div','duration-input');group.setAttribute('role','group');group.setAttribute('aria-label',label);
  const h=el('input','duration-hour'),m=el('input','duration-minute');
  const parts=value?value.split(':'):['',''];if(parts.length>2){parts.splice(0,parts.length,value,'');}
  for(const [input,placeholder,partLabel,initial] of [[h,'0',tr('小时','時間'),parts[0]],[m,'00',tr('分钟','分'),parts[1]]]){
    input.type='text';input.inputMode='numeric';input.autocomplete='off';input.placeholder=placeholder;input.value=initial||'';
    input.setAttribute('aria-label',label+' / '+partLabel);
    input.addEventListener('focus',()=>input.select());
    input.addEventListener('input',update);
    input.addEventListener('paste',e=>{
      const text=e.clipboardData.getData('text').normalize('NFKC').trim(), match=/^(\d{1,2}):(\d{1,2})$/.exec(text);
      if(match){e.preventDefault();h.value=match[1];m.value=match[2].padStart(2,'0');update();}
    });
  }
  function update(){
    for(const input of [h,m]){const normalized=input.value.normalize('NFKC');if(input.value!==normalized)input.value=normalized;}
    const hourOK=/^\d{0,2}$/.test(h.value)&&Number(h.value)<=24;
    const minuteOK=/^\d{0,2}$/.test(m.value)&&Number(m.value)<60;
    const value=h.value||m.value?(h.value||'0')+':'+(m.value||'0').padStart(2,'0'):'';
    const valid=hourOK&&minuteOK&&parseMinutes(value)!==null;
    group.classList.toggle('duration-invalid',!valid);
    h.setAttribute('aria-invalid',String(!hourOK||(!valid&&minuteOK)));
    m.setAttribute('aria-invalid',String(!minuteOK||(!valid&&hourOK)));
    // Preserve invalid entries across language/tab changes; never silently truncate a number.
    change(value);
  }
  h.addEventListener('keydown',e=>{if(e.key===':'||e.key==='Enter'||e.key==='：'){e.preventDefault();m.focus();}});
  m.addEventListener('blur',()=>{if(/^\d$/.test(m.value)){m.value=m.value.padStart(2,'0');update();}});
  const colon=el('span','duration-colon',':');colon.setAttribute('aria-hidden','true');group.append(h,colon,m);
  if(value&&parseMinutes(value)===null){group.classList.add('duration-invalid');h.setAttribute('aria-invalid','true');m.setAttribute('aria-invalid','true');}
  return group;
}
function renderWork(root){const b=toolState.work,out=el('div','tool-results'),msg=el('p','tool-note');msg.setAttribute('aria-live','polite');root.append(el('h3','',tr('兼职工时检查（连续14天）','アルバイト時間チェッカー（連続14日）')),toolNote('适用于在学中、持留学资格且获得通常的资格外活动包括许可的人。输入连续14天所有兼职的实际工作时间（扣除休息），同一天的跨午夜班次应按实际日期拆分。','在学中の「留学」の在留資格で包括的な資格外活動許可を受けている方を想定。連続14日間の全勤務先の実働時間（休憩を除く）を入力し、日をまたぐ勤務は日付ごとに分けてください。'));const label=el('label','tool-field');label.append(el('span','',tr('这14天全部属于','14日間すべてが')));const sel=el('select');for(const [v,z,j] of [['regular','通常学习期间','通常の授業期間'],['holiday','学校规定的长期休业期间','学則で定めた長期休業期間'],['mixed','跨越假期或不确定','期間が混在・不明']]){const o=el('option','',tr(z,j));o.value=v;sel.append(o);}sel.value=b.mode;sel.onchange=()=>{b.mode=sel.value;refresh();};label.append(sel);root.append(label);const table=el('table','work-table'),thead=el('thead'),head=el('tr');for(const t of [tr('日期','日'),tr('兼职 A','勤務先 A'),tr('兼职 B','勤務先 B'),tr('其他合计','その他合計'),tr('日合计','日計')])head.append(el('th','',t));thead.append(head);table.append(thead);const body=el('tbody'),cells=[];for(let day=0;day<14;day++){const r=el('tr');r.append(el('th','',String(day+1)));for(let job=0;job<3;job++){const td=el('td');td.append(workDurationInput(b.rows[day][job],`${tr('第','日')} ${day+1} / ${tr('兼职','勤務先')} ${job+1}`,v=>{b.rows[day][job]=v;refresh();}));r.append(td);}const td=el('td');cells.push(td);r.append(td);body.append(r);}table.append(body);const wrap=el('div','work-scroll');wrap.append(table);root.append(toolNote('直接填写小时和分钟，冒号已固定；例如 4 : 30。分钟留空按00计算，两个框均留空按0计算。Tab键可切换输入框。请录入全部工时。','時間と分を直接入力します（例：4 : 30）。コロンは固定です。分が空欄なら00分、両方空欄なら0として計算します。Tabキーで移動できます。すべての実働時間を入力してください。'),wrap,out,msg,link('https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html',tr('入管官方：留学资格外活动许可 ↗','出入国在留管理庁：留学の資格外活動許可 ↗'),'guide-link'),toolNote('通常期间检查窗口内每个连续7天（28小时）；长假检查每日8小时。窗口之外的工时、劳动法上的限制及许可条件未检查。普通周末或节假日不等于学校长期休业。','通常期は入力範囲内の連続7日（28時間）、長期休業期は日ごと（8時間）を確認します。範囲外の勤務、労働法上の制限、許可条件は判定しません。土日祝日は長期休業とは限りません。'),toolReset(()=>{b.rows=Array.from({length:14},()=>['','','']);b.mode='regular';}));function fmt(n){return `${Math.floor(n/60)}h ${String(n%60).padStart(2,'0')}m`;}function refresh(){const r=workCalc(b.rows,b.mode);if(!r){stats(out,[]);cells.forEach(c=>{c.textContent='—';c.classList.remove('over-limit');});msg.classList.remove('over-limit');msg.textContent=tr('请检查格式，单日合计不能超过24小时。','入力形式と1日の合計（24時間以内）を確認してください。');return;}cells.forEach((c,i)=>{c.textContent=fmt(r.daily[i]);c.classList.toggle('over-limit',b.mode==='holiday'&&r.daily[i]>480);});stats(out,[[tr('14天合计','14日合計'),fmt(r.total)],[tr('最高连续7天','最大連続7日'),fmt(r.max)],[tr('最高单日','最大1日'),fmt(Math.max(...r.daily))]]);msg.textContent=b.mode==='mixed'?tr('期间混合，无法自动判断。请分开核对并向学校或入管咨询。','期間混在のため判定しません。期間を分け、学校または入管に確認してください。'):r.over.length&&extraIndex()>=0?(localPick('Reference limit exceeded: ','기준 상한 초과: ','Vượt giới hạn tham chiếu: ','ရည်ညွှန်း ကန့်သတ်ချက်ကျော်လွန်သည်: ')+r.over.join(', ')+ (b.mode==='holiday'?localPick(' (days)',' (일)',' (ngày)',' (ရက်)'):localPick(' (start days of 7-day windows)',' (연속 7일 시작일)',' (ngày bắt đầu khoảng 7 ngày)',' (၇ ရက်ကာလ စတင်ရက်)'))):r.over.length?tr('发现超出参考上限：'+(b.mode==='holiday'?'第'+r.over.join('、')+'天':'从第'+r.over.join('、')+'天开始的7天窗口'),'目安の上限超過：'+(b.mode==='holiday'?r.over.join('、')+'日目':r.over.join('、')+'日目からの7日間')):tr('在已输入范围内未发现超过该参考上限；不代表整体合法。','入力範囲内で目安の上限超過は検出されません。適法性を保証するものではありません。');msg.classList.toggle('over-limit',b.mode!=='mixed'&&r.over.length>0);}refresh();}
function icsEvent(date,title){const d=parseDay(date);if(!d)return '';const day=s=>s.replaceAll('-','');const safe=title.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m);return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//LifeStart Japan//Deadline//JA','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+Date.now()+'-'+Math.random().toString(36).slice(2)+'@lifestart.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z'),'DTSTART;VALUE=DATE:'+day(date),'DTEND;VALUE=DATE:'+day(isoDay(addDays(d,1))),'SUMMARY:'+safe,'END:VEVENT','END:VCALENDAR',''].join('\r\n');}
function renderDeadline(root){const b=toolState.deadline,out=el('div','tool-results'),msg=el('p','tool-note');root.append(el('h3','',tr('手续期限检查','手続き期限チェッカー')),toolNote('手动输入日期，仅在页面内计算；不会保存到浏览器存储。日历文件由你主动下载和导入，不会自动发送提醒。','日付を入力すると画面内だけで計算し、保存しません。カレンダーファイルは自分でダウンロード・登録します。自動通知はありません。'));const grid=toolGrid(),label=el('label','tool-field'),kind=el('select');label.append(el('span','',tr('手续类型','手続きの種類')));for(const [v,z,j] of [['general','一般手续截止日','一般の締切日'],['renew','在留期限（已获6个月以上在留期间）','在留期限（在留期間6か月以上）']]){const o=el('option','',tr(z,j));o.value=v;kind.append(o);}kind.value=b.kind;kind.onchange=()=>{b.kind=kind.value;refresh();};label.append(kind);const dl=el('label','tool-field'),date=el('input');date.type='date';date.value=b.date;date.oninput=()=>{b.date=date.value;refresh();};dl.append(el('span','',tr('截止日期','期限日')),date);grid.append(label,dl,toolField('lead','自定提前准备天数','準備開始の目安（日数）',b,()=>refresh(),{max:3650,unit:tr('天','日')}));const download=el('button','primary',tr('下载日历文件 (.ics)','カレンダーファイルを保存 (.ics)'));download.type='button';download.onclick=()=>{if(!parseDay(b.date))return;const url=URL.createObjectURL(new Blob([icsEvent(b.date,b.kind==='renew'?'在留期限・LifeStart':'手続き期限・LifeStart')],{type:'text/calendar;charset=utf-8'}));const a=el('a');a.href=url;a.download='lifestart-deadline.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};root.append(grid,out,msg,download,link('https://www.moj.go.jp/isa/applications/procedures/16-3.html',tr('入管官方：在留期间更新许可申请 ↗','出入国在留管理庁：在留期間更新許可申請 ↗'),'guide-link'),toolNote('已获6个月以上在留期间者，通常可从到期前3个月申请更新；月末日期按日历月近似计算，实际受理日期、短期在留期间及特殊情况请咨询入管。','在留期間6か月以上の場合、通常は満了の3か月前から申請できます。月末の日付は暦月での目安です。実際の受付日・短い在留期間・例外は入管に確認してください。'),toolReset(()=>{b.date='';b.kind='general';b.lead=30;}));function refresh(){const r=Number.isFinite(b.lead)?deadlineCalc(b.date,b.kind,b.lead):null;download.disabled=!r;if(!r){stats(out,[]);msg.textContent=tr('请选择有效日期及准备天数。','有効な日付と準備日数を指定してください。');return;}const items=[[tr('距截止日','期限まで'),r.days<0?(extraIndex()>=0?`${-r.days} ${localPick('days overdue','일 경과','ngày quá hạn','ရက် ကျော်လွန်')}`:tr(`已过 ${-r.days} 天`,`${-r.days}日経過`)):`${r.days} ${tr('天','日')}`],[tr('自定准备日','準備開始目安'),r.prepare]];if(r.window)items.push([tr('通常申请开始日（参考）','通常の申請開始日（目安）'),r.window]);stats(out,items);msg.textContent=r.days<0?tr('日期已经过去，请立即确认实际手续状态。','期限日を過ぎています。実際の手続き状況を速やかに確認してください。'):tr('以设备当地日期为基准。','端末の現地日付を基準に計算しています。');}refresh();}
function normalizeWord(s){return s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s+/g,'');}
function renderWords(root){
 const b=toolState.words,L=v111T;
 const filters=el('div','word-filters'),search=el('input','word-search'),sel=el('select','word-category');
 search.type='search';search.placeholder=tr('搜索：押金、しききん、シキキン…','検索：敷金、しききん、シキキン…');
 search.setAttribute('aria-label',L('搜索词汇','用語検索','Search words'));search.value=b.query;
 sel.setAttribute('aria-label',L('词汇分类','カテゴリー','Category'));
 for(const [id,z,j] of WORD_CATEGORIES){const o=el('option','',tr(z,j));o.value=id;sel.append(o);}
 sel.value=b.category;filters.append(search,sel);
 const bar=el('div','word-options'),saved=el('button','secondary'),clear=el('button','secondary',L('重置','リセット','Reset','초기화','Đặt lại','ပြန်ထားရန်'));
 const count=el('span','muted'),grid=el('div','word-grid'),actions=el('div','v111-word-actions');
 const more=el('button','secondary'),all=el('button','secondary',L('显示全部','すべて表示','Show all','모두 보기','Xem tất cả','အားလုံး ပြသရန်'));
 for(const n of [saved,clear,more,all])n.type='button';
 count.setAttribute('role','status');bar.append(saved,clear,count);actions.append(more,all);root.append(filters,bar,grid,actions);
 const size=12;
 let limit=size,rows=[];
 function sync(){
  const n=LIFE_WORDS.filter(r=>state.favorites.includes('word:'+r[1])).length;
  saved.textContent=L('只看收藏','保存のみ','Saved only','저장만','Đã lưu','သိမ်းထားသည်')+' · '+n;
  saved.setAttribute('aria-pressed',String(!!b.saved));
 }
 function card([cat,word,kana,cn,ja,zh]){
 const c=el('article','word-card'),h=el('h4');const markup={'在留カード':'[在留/ざいりゅう]カード','住居地の届出':'[住居地/じゅうきょち]の[届出/とどけで]','みなし再入国許可':'みなし[再入国許可/さいにゅうこくきょか]','立ち会い':'[立/た]ち[会/あ]い','日割り家賃':'[日割/ひわ]り[家賃/やちん]','都市ガス':'[都市/とし]ガス','LPガス':'LPガス','マイナ保険証':'マイナ[保険証/ほけんしょう]','お薬手帳':'お[薬/くすり][手帳/てちょう]','引き落とし':'[引/ひ]き[落/お]とし','乗換案内':'[乗換案内/のりかえあんない]'}[word]||(kana?`[${word}/${kana}]`:word);h.append(annotated(markup));const category=WORD_CATEGORIES.find(x=>x[0]===cat);if(category)c.append(el('span','lsj-word-category',tr(category[1],category[2])));c.append(h);c.append(el('strong','',extraIndex()>=0?(WORD_TRANSLATIONS.get(word)?.[extraIndex()]||word):activeLocale()==='zh-Hant'?traditional(cn):cn));const meaning=el('p','',b4WordDefinition(word,zh,ja));const description=b4WordFallback(word,meaning);
 if(description.tagName==='DETAILS')c.append(description);
 else{
  const d=el('details','word-original');d.append(el('summary','',v111T('释义','意味','Meaning','뜻','Nghĩa','အဓိပ္ပာယ်')),description);c.append(d);
 }
 const button=el('button','secondary',tr('复制日语词汇','日本語をコピー'));button.type='button';button.onclick=async()=>{try{await navigator.clipboard.writeText(word);button.textContent=tr('已复制','コピー済み');}catch{button.textContent=tr('请手动选中文字复制','文字を選択してコピーしてください');}};
 const mark=bookmarkButton('word:'+word);
 mark.addEventListener('click',()=>{
  if(b.saved){
   const i=[...grid.children].indexOf(c);refresh(false);
   (grid.children[Math.min(i,grid.children.length-1)]?.querySelector('.bookmark-btn')||saved).focus({preventScroll:true});
  }else sync();
 });
 c.append(button,mark);return c;
 }
 function refresh(reset=true){
  if(reset)limit=size;
  const q=normalizeWord(b.query),terms=b.query.trim().split(/\s+/).map(normalizeWord);
  const rank=([,w,k,z])=>!q?0:[w,k,z].some(v=>normalizeWord(v)===q)?2:[w,k,z].some(v=>normalizeWord(v).startsWith(q))?1:0;
  rows=LIFE_WORDS.filter(([cat,w,k,z,ja,zh])=>{
   if(b.category!=='all'&&cat!==b.category||b.saved&&!state.favorites.includes('word:'+w))return false;
   const hay=normalizeWord([w,k,z,ja,zh,traditional(z),traditional(zh),...(WORD_TRANSLATIONS.get(w)||[]),...Object.values(B4_WORD_DEFS.get(w)||{})].join(' '));
   return terms.every(t=>hay.includes(t));
  }).sort((a,b)=>rank(b)-rank(a));
  grid.replaceChildren(...rows.slice(0,limit).map(card));
  if(!rows.length)grid.append(el('p','muted',b.saved?L('没有匹配的收藏。重置筛选后，点星标收藏词汇。','該当なし。条件を解除して☆で保存できます。','No matches. Reset filters and use the star to save words.'):L('没有找到，请尝试其他关键词。','見つかりません。別のキーワードを試してください。','No matches. Try another keyword.')));
  count.textContent=Math.min(limit,rows.length)+' / '+rows.length;
  more.textContent=L('显示更多','もっと表示','Show more','더 보기','Xem thêm','ပိုမိုပြသရန်');
  actions.hidden=limit>=rows.length;sync();
 }
 function extend(n){const i=limit;limit=n;refresh(false);if(grid.children[i])ls163Reveal(grid.children[i]);}
 more.onclick=()=>extend(limit+size);all.onclick=()=>extend(Infinity);
 saved.onclick=()=>{b.saved=!b.saved;refresh();};
 clear.onclick=()=>{b.category=sel.value='all';b.saved=false;b.query=search.value='';refresh();search.focus();};
 search.oninput=()=>{b.query=search.value;refresh();};sel.onchange=()=>{b.category=sel.value;refresh();};refresh();
}
function renderTools(){const defs=[['budget','生活费','生活費',renderBudget],['rent','租房初期费用','賃貸初期費用',renderRent],['work','兼职工时','バイト時間',renderWork],['deadline','手续期限','手続き期限',renderDeadline],['han','汉字古今中外','漢字音比較',renderHanTool],['name','中文姓名读音','中国語氏名の読み方',renderNameTool],['words','生活词汇','生活用語',renderWords]];$('tools-title').textContent=tr('生活实用工具','生活便利ツール');$('tools-intro').textContent=tr('按需计算和查询，不计入任务进度。工具输入仅保留在当前页面内，刷新后清除；不上传、不保存。','必要なときに利用できます。進捗に含めず、入力値は画面内だけで保持し、再読み込みで消去。送信・保存しません。');$('tools-jump').textContent=tr('实用工具 ↓','便利ツール ↓');$('tools-tabs').replaceChildren(...defs.filter(d=>d[0]!=='words').map(([id,z,j])=>{const b=el('button',id===toolState.tab?'active':'',(id==='han'||id==='name')?hanT(id):tr(z,j));b.type='button';b.dataset.tool=id;b.setAttribute('aria-pressed',String(id===toolState.tab));b.onclick=()=>{toolState.tab=id;renderTools();document.querySelector(`[data-tool="${id}"]`).focus();};return b;}));const panel=$('tools-content');panel.replaceChildren();defs.find(d=>d[0]===toolState.tab)[3](panel);if(toolState.tab!=='words'){const bar=el('div','tool-bookmark-bar');bar.append(el('span','muted',tr('收藏这个工具','このツールを保存')),bookmarkButton('tool:'+toolState.tab));panel.prepend(bar);}}
