'use strict';
const V17_ROUTES=[['life-events','生活场景中心','生活場面ガイド','Life events'],['local-life','地区生活中心','地域生活センター','Local life'],['life-rights','社会制度与生活权益','制度・生活の権利','Life & rights'],['smart-life','个人生活管理','生活管理','Smart life']];
V15_ROUTES.push(...V17_ROUTES);
const v17T=v15T,v17L=v15L;
function v17External(url,label){const a=el('a','v15-link',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function v17Source(key){return v17External(V17_SOURCES[key],v17T('官方资料与最新要求','公式情報・最新の要件','Official information & current requirements'));}
function v17Select(label,items,value){const w=el('label','v15-field'),s=el('select');w.append(el('span','',label),s);for(const [v,t] of items){const o=el('option','',t);o.value=v;s.append(o);}s.value=value||items[0]?.[0]||'';return [w,s];}
function v17Head(root,id,desc){root.append(el('div','eyebrow','LIFESTART JAPAN / '+id.toUpperCase()),el('h1','',v15ItemLabel(id)));if(desc)root.append(el('p','muted',desc));}
function v17Links(root,items){const row=el('div','v17-links');for(const [id,label] of items)row.append(v15A(id,label||v15ItemLabel(id)));root.append(page==='smart-life'?SiteUI.jumpList(row):row);}
function v17AddTasks(items,eventId,date){let n=0;const keys=new Set(v15State.tasks.map(t=>t.id));for(const item of items){if(v15State.tasks.length>=300)break;const id='event-'+eventId+'-'+date+'-'+item.index;if(keys.has(id))continue;v15State.tasks.push({id,title:item.title.slice(0,160),date:item.date,done:false});keys.add(id);n++;}v15Save();return n;}
function v17Plan(event,date,condition){return event[3].map((a,index)=>({title:v17L(a.slice(0,3)),date:date&&a[3]!==null?v15Shift(date,a[3]):'',route:a[4],condition:a[5],index})).filter(a=>!a.condition||condition==='all'||condition===a.condition);}
function v17Events(root){v17Head(root,'life-events',v26L('提醒日期仅供参考，法定期限请查官方说明。|日付は準備の目安です。法定期限は公式情報をご確認ください。|Check official deadlines separately from these reminders.|알림 날짜와 법정 기한은 다를 수 있습니다.|Ngày nhắc việc có thể khác thời hạn luật định.|သတိပေးရက်များသည် ဥပဒေသတ်မှတ်ရက်များ မဟုတ်ပါ။'));const grid=el('div','v17-card-grid lsj-event-selector'),panel=el('section','v15-panel lsj-event-workspace');const board=el('div','journey-events');
 // Keep unfinished plans in this view only, including dates and conditional choices.
 const drafts=new Map();
 let remember;
 board.append(grid,panel);root.append(v15A('procedure-planner',V28.t('procedure-planner')+' →'),board);let current=V17_EVENTS.find(x=>x[0]===sessionStorageSafe('lsj-v17-event'))||V17_EVENTS[0];function show(event,focus=false){
 remember?.();
 const draft=drafts.get(event[0]);
 current=event;try{sessionStorage.setItem('lsj-v17-event',event[0]);}catch{}for(const b of grid.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.event===event[0]));const title=el('h2','',v17L(event[1])),count=el('small','journey-count');
 count.setAttribute('role','status');title.append(count);
 panel.replaceChildren(title,v17Source(event[2]));const [dw,di]=v15Field(v17T('事件日期（可选）','予定日（任意）','Event date (optional)'),'date');const f=el('div','v15-inline');f.append(dw);let cond=null;if(event[0]==='moving'||event[0]==='lost'){const items=event[0]==='moving'?[['all',v17T('尚不确定','未定','Not sure')],['same',v17T('同一自治体','同一市区町村','Same municipality')],['cross',v17T('跨自治体','別の市区町村','Different municipality')]]:[['all',v17T('多种或不确定','複数・未定','Multiple / unsure')],['card',v17T('在留卡','在留カード','Residence card')],['passport',v17T('护照','旅券','Passport')],['other',v17T('其他','その他','Other')]];const [w,s]=v17Select(v17T('具体情况','状況','Situation'),items);cond=s;f.append(w);}const list=el('div','v17-plan-list'),msg=el('p','tool-note');msg.setAttribute('role','status');let rows=[];
 const selection=draft?.selection||new Map();
 if(draft){di.value=draft.date;if(cond)cond.value=draft.condition;}
 const snapshot=()=>{for(const r of rows)selection.set(r.index,r.c.checked);};
 remember=()=>{snapshot();drafts.set(event[0],{date:di.value,condition:cond?.value,selection});};
 function fill(){snapshot();list.replaceChildren();rows=v17Plan(event,v15Date(di.value),cond?.value||'all').map(a=>{const r=el('div','v17-plan-row'),c=el('input');c.type='checkbox';c.checked=selection.get(a.index)??true;const label=el('label','v17-plan-task');label.append(c,el('span','',a.title));r.append(label,el('small','muted',a.date||v17T('未设置提醒日','日付未設定','No reminder date')),v15A(a.route==='knowledge-address'?'knowledge-arrival':a.route,v17T('相关功能 →','関連機能 →','Related →')));list.append(r);return {...a,c};});
 updateCount();}
 function updateCount(){
   const n=rows.filter(r=>r.c.checked).length;
   panel.querySelector('button.primary').disabled=!n;
   msg.textContent='';
   count.textContent=v26L('已选|選択済み|Selected|선택|Đã chọn|ရွေးထားသည်')+' '+n+' / '+rows.length;
 }
 list.onchange=updateCount;
 di.onchange=fill;if(cond)cond.onchange=fill;panel.append(f,list,v15Btn(v17T('将选中事项加入我的生活','選択した項目をマイ生活に追加','Add selected tasks to My life'),()=>{const n=v17AddTasks(rows.filter(r=>r.c.checked),event[0],di.value||'undated');msg.textContent=v17T(`新增 ${n} 项（重复项不再添加）`,`${n}件追加（重複は除外）`,`${n} added (duplicates skipped)`);},'primary'),v15A('my-life-tasks',v17T('查看我的待办 →','予定を確認 →','Open my tasks →')),msg);if(event[0]==='moving')panel.append(v17External(V17_SOURCES.post,v17T('日本邮便转送','日本郵便の転居届','Japan Post mail redirection')));fill();
 if(focus){
   if(matchMedia('(max-width:850px)').matches)ls163Reveal(panel);
   else if(panel.getBoundingClientRect().top<0)panel.scrollIntoView({block:'start'});
 }}
const glyphs={arrival:'plane',moving:'home',graduation:'study',job:'work',resign:'exit',lost:'card',departure:'city',family:'family',illness:'health'};
 for(const e of V17_EVENTS){const b=el('button','v17-event');b.append(V27.icon(glyphs[e[0]]),el('span','',v17L(e[1])));b.type='button';b.dataset.event=e[0];b.onclick=()=>show(e,true);grid.append(b);}show(current);}
function sessionStorageSafe(key){try{return sessionStorage.getItem(key);}catch{return null;}}
const V17_CITY_HOME={'東京都|練馬区':'https://www.city.nerima.tokyo.jp/','東京都|豊島区':'https://www.city.toshima.lg.jp/','東京都|新宿区':'https://www.city.shinjuku.lg.jp/','神奈川県|横浜市':'https://www.city.yokohama.lg.jp/','神奈川県|川崎市':'https://www.city.kawasaki.jp/','大阪府|大阪市':'https://www.city.osaka.lg.jp/','北海道|札幌市':'https://www.city.sapporo.jp/','京都府|京都市':'https://www.city.kyoto.lg.jp/','愛知県|名古屋市':'https://www.city.nagoya.jp/','福岡県|福岡市':'https://www.city.fukuoka.lg.jp/','兵庫県|神戸市':'https://www.city.kobe.lg.jp/','埼玉県|さいたま市':'https://www.city.saitama.lg.jp/','千葉県|千葉市':'https://www.city.chiba.jp/','宮城県|仙台市':'https://www.city.sendai.jp/','広島県|広島市':'https://www.city.hiroshima.lg.jp/'};
function v17Local(root){v17Head(root,'local-life',v17T('手动选择居住地区，不要求 GPS 或详细住址。地方规则以自治体官方页面为准。','居住地域を手動で選択。GPSや詳細住所は不要。自治体の公式案内を確認。','Choose your area manually; no GPS or street address required. Confirm rules with local authorities.'));const data=v15State.smart, [pw,ps]=v17Select(v17T('都道府县','都道府県','Prefecture'),[['',v17T('请选择','選択してください','Select')],...PREFS.map(p=>[p[0],p[0]+' · '+p[1]])],data.pref),[cw,ci]=v15Field(v17T('市区町村（日语）','市区町村','Municipality (Japanese)'),'text',data.city);ci.setAttribute('list','v17-cities');const dl=el('datalist');dl.id='v17-cities';const p=el('div','v15-inline lsj-local-selector'),out=el('section','v15-panel lsj-local-results'),msg=el('p','tool-note');msg.setAttribute('role','status');p.append(pw,cw,v15Btn(v17T('保存地区','地域を保存','Save area'),()=>{data.pref=ps.value;data.city=ci.value.trim().slice(0,80);const ok=v15Save();msg.textContent=ok?v17T('已保存到本机','端末内に保存しました','Saved on this device'):v172L(['保存失败','保存できません','Save failed','저장 실패','Không lưu được','သိမ်းဆည်းမှု မအောင်မြင်ပါ']);draw();},'primary'));root.append(p,dl,msg,out);function cities(){dl.replaceChildren();const pref=ps.value;const rows=[...new Set([...(globalThis.LSJ_MUNICIPALITIES?.[pref]||[]),...Object.keys(V17_CITY_HOME).filter(k=>k.startsWith(pref+'|')).map(k=>k.split('|')[1])])];for(const city of rows){const o=el('option');o.value=city;dl.append(o);}}function draw(){out.replaceChildren(el('h2','',`${ps.value||v17T('全国','全国','Nationwide')} ${ci.value.trim()}`));const pref=PREFS.find(p=>p[0]===ps.value),city=ci.value.trim(),url=V17_CITY_HOME[ps.value+'|'+city];if(pref)out.append(v17External('https://'+pref[2],v17T('都道府县官网','都道府県公式サイト','Prefecture official site')));if(url)out.append(v17External(url,v17T('市区町村官网','市区町村公式サイト','Municipality official site')));out.append(v17Source('local'));const rows=[['行政窗口','役所・住民票','Municipal offices','役所 住民票'],['垃圾分类与回收日','ごみ分別・収集日','Waste and collection days','ごみ 分別 収集日'],['避难场所','避難場所','Evacuation sites','指定避難所'],['医疗与药局','医療機関・薬局','Medical care & pharmacies','医療 外国語'],['育儿与教育','子育て・教育','Childcare & education','子育て 教育'],['图书馆与公共设施','図書館・公共施設','Libraries & public facilities','図書館 公共施設'],['国际交流与生活咨询','国際交流・生活相談','International & life support','国際交流 外国人 相談']];const g=el('div','v17-card-grid');for(const [z,j,e,q] of rows){const site=url?new URL(url).hostname:pref?.[2];const search='https://www.google.com/search?q='+encodeURIComponent((url?'site:'+site+' ':'')+[ps.value,city,q,'公式'].filter(Boolean).join(' '));g.append(v17External(search,v17T(z,j,e)));}out.append(g,el('p','muted',v17T('分类入口为外部搜索，并非已核实的具体地方服务；搜索将向外部搜索服务发送地区与关键词。','分類は外部検索であり、個々の施設を確認済みとは限りません。地域・検索語を外部検索サービスに送信します。','Category links are external searches, not verified individual services. Area and keywords are sent to the search provider.')),v17External(V17_SOURCES.medical,v17T('全国医疗信息网（ナビイ）','全国医療情報ネット（ナビイ）','National medical information network')),v17External(V17_SOURCES.hazard,v17T('官方灾害风险地图','ハザードマップポータル','Official hazard maps')));v17Links(out,[['waste-tools'],['support-1',v17T('紧急联系','緊急連絡','Emergency')],['support-2',v17T('多语言咨询','多言語相談','Multilingual advice')],['smart-life']]);}ps.onchange=()=>{ci.value='';cities();draw();};ci.onchange=draw;cities();draw();}
function v17Rights(root){v17Head(root,'life-rights',v17T('规则因年度、地区和资格而异。具体法律和税务问题请咨询专业人士。','制度・書類別に確認ポイントを案内。年度・地域・資格によって異なり、個別の法的・税務判断ではありません。','Find key checks by system and document. Rules vary by year, location and eligibility; not individual legal or tax determinations.'));const nav=el('div','v17-card-grid'),body=el('div','v17-rights');root.append(nav,body);for(const r of V17_RIGHTS){const p=el('section','v15-panel');p.id='v17-right-'+r[0];p.append(el('h2','',v17L(r[1])),el('p','',v17L(r[2])),el('p','',v17L(r[3])),v17Source(r[4]));const b=v15Btn(v17L(r[1]),()=>ls163Reveal(p));nav.append(b);body.append(p);}const docs=v15Panel(v17T('常见文件解读','よくある書類の読み方','Understanding common documents'),v17T('无需上传文件。核对文件标题、年度、发件机构和期限。','アップロード不要。書類名・年度・発行元・期限を確認。','No upload needed. Check the title, year, issuer and deadline.'));for(const [name,reading,z,j,e,key] of V17_DOCS){const d=el('details','v17-document'),s=el('summary');s.append(annotated(`[${name}/${reading}]`));d.append(s,el('p','',v17T(z,j,e)),v17Source(key));docs.append(d);}root.append(docs);const calc=v15Panel(v17T('缴费与扣款辅助计算','納付・控除の補助計算','Payment & deduction helper'),v17T('输入通知书或工资单上的实际金额；不会自动判断税率、扶养或保险资格。','通知書や明細の実額を入力。税率・扶養・保険資格は自動判定しません。','Enter actual notice or payslip amounts; no automatic determination of tax rates, dependent or insurance eligibility.'));const [a,ai]=v15Field(v17T('应付总额／税前收入（円）','総額／額面（円）','Total / gross amount (JPY)'),'number'),[b,bi]=v15Field(v17T('已支付／已知扣款（円）','支払済／控除額（円）','Paid / known deductions (JPY)'),'number');ai.min=bi.min=0;const result=el('p','v17-number');result.setAttribute('aria-live','polite');function update(){const x=Number(ai.value),y=Number(bi.value);result.textContent=ai.value&&bi.value&&Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0?(x-y).toLocaleString('ja-JP')+' 円':'—';}ai.oninput=bi.oninput=update;calc.append(a,b,result);update();v17Links(calc,[['money-tools'],['tools-deadline',v17T('手续期限','手続き期限','Deadlines')],['local-life']]);root.append(calc,v17External('https://www.moj.go.jp/isa/support/portal/',v172Text('source')),el('p','muted',v17T('链接核对日期 2026-12-09','資料の参照：2026年12月9日（全制度の法的確認を意味しません）。','Reference review: 9 December 2026; not a comprehensive legal audit.')));}
function v17NextPayment(today,day){const now=parseDay(today);if(!now||!Number.isInteger(day)||day<1||day>31)return '';const y=now.getUTCFullYear(),m=now.getUTCMonth();const date=(month)=>new Date(Date.UTC(y,month,Math.min(day,new Date(Date.UTC(y,month+1,0)).getUTCDate()))).toISOString().slice(0,10);const candidate=date(m);return candidate<today?date(m+1):candidate;}
// IDs 0–4 belong to the original five checks. New IDs are independent of display order.
const KIT_GROUPS=[
 ['居家储备|在宅避難の備蓄|Supplies at home|가정 비축품|Dự trữ tại nhà|အိမ်သုံးအရန်ပစ္စည်းများ',[
  [0,'备好饮用和做饭用水，以及家人能吃的常温食品|飲料・調理用の水と家族が食べられる常温保存食を確保|Store water for drinking and cooking, plus shelf-stable food everyone can eat|마실 물과 조리용 물, 가족이 먹을 수 있는 상온 보관 식품 준비|Trữ nước uống, nước nấu ăn và thực phẩm để được ở nhiệt độ thường cho cả nhà|သောက်ရေနှင့် ချက်ပြုတ်ရေ၊ မိသားစုစားနိုင်သော တာရှည်ခံအစားအစာ စုထားပါ'],
  [1,'试亮手电筒，备好电池并充满移动电源|懐中電灯を試し、予備電池を用意してモバイルバッテリーを充電|Test a torch, set aside batteries and charge a power bank|손전등을 시험하고 여분 건전지 준비 및 보조 배터리 충전|Thử đèn pin, chuẩn bị pin dự phòng và sạc đầy pin di động|ဓာတ်မီးစမ်းပြီး ဓာတ်ခဲအပိုထားပါ။ အားသွင်းဘူးကို အားဖြည့်ပါ'],
  [100,'备好应急厕所、垃圾袋并看懂使用说明|携帯トイレとごみ袋を備え、使い方を確認|Stock emergency toilet kits and waste bags. Check the instructions|휴대용 화장실과 쓰레기봉투를 준비하고 사용법 확인|Chuẩn bị túi vệ sinh khẩn cấp, túi rác và đọc hướng dẫn|အရေးပေါ်အိမ်သာအိတ်နှင့် အမှိုက်အိတ်ထားပြီး သုံးနည်းဖတ်ပါ'],
  [101,'留出不需加热的食品，备好餐具、保鲜膜和湿巾|加熱不要の食品、食器、ラップ、ウェットティッシュを用意|Keep ready-to-eat food, utensils, food wrap and wipes|가열 없이 먹을 음식, 식기, 랩, 물티슈 준비|Chuẩn bị đồ ăn liền, dụng cụ ăn, màng bọc và khăn ướt|ချက်စရာမလိုသော အစားအစာ၊ ပန်းကန်၊ အုပ်စက္ကူနှင့် တစ်ရှူးစို ပြင်ပါ']
 ]],
 ['随身应急包|非常持ち出し袋|Grab bag|비상 배낭|Túi khẩn cấp|အရေးပေါ်ကျောပိုးအိတ်',[
  [2,'装好常用药、用药记录和个人卫生用品|常備薬、お薬手帳、衛生用品を入れる|Pack regular medication, a medication record and personal hygiene supplies|상비약, 복약 기록, 위생용품 챙기기|Mang thuốc thường dùng, sổ thuốc và đồ vệ sinh cá nhân|ပုံမှန်ဆေး၊ ဆေးမှတ်တမ်းနှင့် သန့်ရှင်းရေးပစ္စည်း ထည့်ပါ'],
  [3,'分装现金、必要证件副本和纸质紧急联系卡|現金、必要書類のコピー、緊急連絡カードをまとめる|Pack cash, copies of essential documents and a paper contact card|현금, 필수 서류 사본, 비상 연락 카드 준비|Chuẩn bị tiền mặt, bản sao giấy tờ cần thiết và thẻ liên lạc bằng giấy|ငွေသား၊ လိုအပ်သော စာရွက်မိတ္တူနှင့် ဆက်သွယ်ရန်ကတ် ထည့်ပါ'],
  [102,'带上便携饮水、即食食品、雨具和保暖衣物|持ち歩ける水、すぐ食べられる食品、雨具、防寒着を入れる|Add portable water, snacks, rain gear and warm layers|휴대할 물과 간식, 우비와 방한복 넣기|Mang nước, đồ ăn sẵn, áo mưa và áo ấm|သယ်နိုင်သည့်ရေ၊ အသင့်စားစရာ၊ မိုးကာနှင့် အနွေးထည် ထည့်ပါ'],
  [103,'试背应急包，调整到能轻松步行的重量，放在易取处|背負って歩き、無理のない重さにして取り出しやすい場所へ|Try walking with the bag. Keep it manageable and within reach|직접 메고 걸어 본 뒤 무게를 조절해 꺼내기 쉬운 곳에 두기|Đeo thử và đi bộ, điều chỉnh trọng lượng rồi đặt túi ở nơi dễ lấy|လွယ်ပြီး လမ်းလျှောက်စမ်းပါ။ အလေးချိန်ညှိပြီး ယူရလွယ်သည့်နေရာထားပါ']
 ]],
 ['避难与联络|避難と連絡|Evacuation and contact|대피와 연락|Sơ tán và liên lạc|ရှောင်တိမ်းခြင်းနှင့် ဆက်သွယ်ခြင်း',[
  [4,'与家人或朋友约定避难路线、会合点和失联时的联络方式|家族や友人と避難経路、集合場所、連絡が取れない時の対応を決める|Agree on routes, a meeting point and a backup contact plan with family or friends|가족이나 친구와 대피로, 집결지, 연락 두절 시 대책 정하기|Thống nhất đường đi, điểm hẹn và cách liên lạc dự phòng với gia đình hoặc bạn bè|မိသားစု သို့မဟုတ် မိတ်ဆွေနှင့် လမ်းကြောင်း၊ ဆုံရပ်နှင့် ဆက်သွယ်နည်း သတ်မှတ်ပါ'],
  [104,'在当地风险地图上查住所、学校或工作地点的风险|自治体のハザードマップで自宅・学校・職場の危険を確認|Check local hazard maps for home, school or work|지자체 위험 지도로 집과 학교 또는 직장 주변 위험 확인|Xem bản đồ rủi ro địa phương cho nhà, trường hoặc nơi làm việc|ဒေသမြေပုံတွင် အိမ်၊ ကျောင်း သို့မဟုတ် အလုပ်နေရာ၏ ဘေးအန္တရာယ် စစ်ပါ'],
  [105,'按灾害类型核对指定紧急避难场所，平时走一遍路线|災害ごとの指定緊急避難場所を確認し、平時に経路を歩く|Check designated emergency sites for each hazard and practise the route in normal conditions|재해별 지정 긴급 대피 장소를 확인하고 평소에 걸어 보기|Kiểm tra điểm sơ tán khẩn cấp cho từng loại thiên tai và đi thử khi bình thường|ဘေးအမျိုးအစားအလိုက် သတ်မှတ်ထားသည့် ရှောင်တိမ်းရာကို စစ်ပြီး ပုံမှန်အချိန်တွင် လမ်းလျှောက်ကြည့်ပါ'],
  [106,'确认当地政府发布警报的渠道，准备收音机等备用信息来源|自治体の防災情報の受け取り方を確認し、ラジオなども備える|Check how to receive municipal alerts and keep a backup such as a radio|지자체 경보 수신 방법 확인 및 라디오 등 예비 수단 준비|Kiểm tra cách nhận cảnh báo địa phương và chuẩn bị đài dự phòng|ဒေသသတိပေးချက် ရယူနည်းစစ်ပြီး ရေဒီယိုကဲ့သို့ အရန်ကိရိယာထားပါ']
 ]],
 ['居家安全与复查|住まいの安全と点検|Home safety and review|집 안 안전과 점검|An toàn tại nhà và kiểm tra|အိမ်လုံခြုံရေးနှင့် ပြန်လည်စစ်ဆေးမှု',[
  [107,'检查高柜等家具的防倒固定，床边避开易掉落物品|家具の転倒対策を点検し、寝床の周りから落下物を除く|Check tall furniture is secured and move falling hazards away from beds|가구 고정 상태 확인 및 침대 주변 낙하물 치우기|Kiểm tra tủ cao đã cố định và dọn đồ dễ rơi quanh giường|ဗီရိုမြင့်များ ခိုင်မြဲမှုစစ်ပြီး အိပ်ရာနားမှ ပြုတ်ကျနိုင်သည့်ပစ္စည်း ဖယ်ပါ'],
  [108,'清理通道和出口，把鞋和照明放在伸手可及处|通路や出口を片付け、靴と明かりを手の届く場所に置く|Clear exits and hallways. Keep shoes and a light within reach|통로와 출구를 비우고 신발과 조명을 가까이 두기|Dọn lối đi và cửa ra, để giày và đèn trong tầm tay|ထွက်ပေါက်နှင့် လမ်းရှင်းပြီး ဖိနပ်နှင့် မီးကို လက်လှမ်းမီရာထားပါ'],
  [109,'核对家人特殊需要，如婴儿用品、备用眼镜、护理用品或过敏适用食品|ミルク、予備眼鏡、介護用品、アレルギー対応食など個別の必要品を確認|Check individual needs such as formula, spare glasses, care supplies or allergy-safe food|분유, 여분 안경, 돌봄 용품, 알레르기 대응식 등 개인별 필요 확인|Kiểm tra nhu cầu riêng như sữa, kính dự phòng, đồ chăm sóc hay thức ăn phù hợp dị ứng|နို့မှုန့်၊ အပိုမျက်မှန်၊ ပြုစုရေးပစ္စည်းနှင့် ဓာတ်မတည့်မှုကင်းသည့် အစားအစာလိုမလို စစ်ပါ'],
  [110,'检查有效期，先用临期食品，及时补充并定好下次检查日期|期限の近い食品から使い、補充して次の点検日を決める|Use food nearing expiry first, replace it and set the next review date|유통기한이 가까운 식품부터 쓰고 보충한 뒤 다음 점검일 정하기|Dùng trước đồ sắp hết hạn, mua bù và hẹn ngày kiểm tra tiếp theo|သက်တမ်းနီးအစားအစာကို အရင်သုံးပြီး ပြန်ဖြည့်ပါ။ နောက်စစ်မည့်ရက် သတ်မှတ်ပါ']
 ]]
];
function renderKitChecks(kit,s){
 const head=el('div','kit-summary'),count=el('strong'),meter=el('progress'),list=el('div','v2310-kit-checklist kit-groups');
 const ready=v17T('已准备','準備済み','Prepared');
 meter.max=KIT_GROUPS.reduce((sum,[,rows])=>sum+rows.length,0);
 meter.setAttribute('aria-label',ready);
 count.setAttribute('role','status');
 const counts=[];
 function update(){
  meter.value=s.kit.length;
  count.textContent=ready+' '+meter.value+' / '+meter.max;
  for(const [label,rows] of counts)label.textContent=rows.filter(([id])=>s.kit.includes(id)).length+' / '+rows.length;
 }
 head.append(count,meter);
 const stock=el('div','kit-stock'),people=el('select'),out=el('output'),wrap=el('label');
 wrap.append(el('span','',v26L('家庭人数|世帯人数|Household size|가구원 수|Số người|မိသားစုဝင်ဦးရေ')),people);
 for(let i=1;i<=12;i++)people.add(new Option(String(i),String(i)));
 function calc(){
  const n=Number(people.value);
  out.textContent=v26L('一周居家储备参考|在宅用の1週間の目安|One week at home|일주일 가정 비축 예시|Dự trữ tại nhà cho một tuần|အိမ်တွင် တစ်ပတ်စာ')+' · '+
   v26L('水|水|Water|물|Nước|ရေ')+' '+n*21+' L · '+v26L('应急厕所约 {n} 次|携帯トイレ約{n}回分|About {n} toilet uses|휴대용 화장실 약 {n}회분|Khoảng {n} lần dùng túi vệ sinh|အိမ်သာ {n} ကြိမ်ခန့်').replace('{n}',n*35);
 }
 people.onchange=calc;calc();
 stock.append(wrap,out,el('small','',v26L('饮用与烹饪按每人每天约 3 L，应急厕所按成人每天约 5 次估算。按实际需要调整，随身包只装能携带的量。|飲用・調理水は1人1日約3L、携帯トイレは成人1日約5回を想定。個別に調整し、持ち出す量は無理のない範囲で。|Allow about 3 L per person per day for drinking and cooking and 5 toilet uses per adult per day. Adjust to your needs. Pack only what you can carry.|음용·조리용 물은 하루 1인 약 3L, 휴대용 화장실은 성인 하루 약 5회 기준입니다. 상황에 맞게 조절하고 들 수 있는 만큼만 챙기세요.|Ước tính mỗi người 3 L nước uống và nấu ăn mỗi ngày, mỗi người lớn đi vệ sinh 5 lần mỗi ngày. Điều chỉnh theo nhu cầu và chỉ mang lượng vừa sức.|သောက်သုံးရန်နှင့် ချက်ရန် တစ်ဦးတစ်နေ့ ရေ ၃ လီတာ၊ လူကြီးတစ်ဦး အိမ်သာ ၅ ကြိမ်ခန့် ခန့်မှန်းထားသည်။ လိုအပ်ချက်အလိုက် ညှိပြီး သယ်နိုင်သမျှသာ ယူပါ။')));
 for(const [title,rows] of KIT_GROUPS){
  const group=el('details','kit-group'),h=el('summary','',v26L(title)),done=el('small');
  group.open=!list.childElementCount;
  counts.push([done,rows]);h.append(done);group.append(h);
  for(const [id,text] of rows){
   const l=el('label','v15-task'),c=el('input');c.type='checkbox';c.checked=s.kit.includes(id);
   c.onchange=()=>{
    const before=s.kit;
    s.kit=c.checked?[...new Set([...before,id])]:before.filter(x=>x!==id);
    if(!v15Save()){s.kit=before;c.checked=before.includes(id);}
    update();
   };
   l.append(c,el('span','',v26L(text)));group.append(l);
  }
  list.append(group);
 }
 update();
 kit.append(head,stock,list);
}


function v17Smart(root){v17Head(root,'smart-life');v2400Budget(root);v2400Kit(root);v2400SmartLinks(root);}
function v2400Budget(root){const s=v15State.smart, panel=v15Panel(v17T('月度预算与固定费用','月の予算・固定費','Monthly budget & fixed costs'));const [iw,ii]=v15Field(v17T('月可支配收入（円）','月の手取り収入（円）','Monthly available income (JPY)'),'number',s.income??'');ii.min=0;ii.max=1e9;const [vw,vi]=v15Field(v17T('预计其他月支出（円）','その他月支出の見込（円）','Other planned monthly spending (JPY)'),'number',s.variable??'');vi.min=0;vi.max=1e9;vi.placeholder=v172L(['没有则填 0','なしの場合は 0','0 if none','없으면 0','Không có thì nhập 0','မရှိပါက 0']);const result=el('div','v17-number'),budgetMsg=el('p','muted'),rows=el('div','v17-plan-list');result.setAttribute('role','status');budgetMsg.setAttribute('role','status');
 function recalc(){
  const income=numeric(ii.value),variable=numeric(vi.value),costs=s.costs.reduce((a,b)=>a+b.amount,0);
  const balance=income!==null&&variable!==null?income-variable-costs:null;
  result.replaceChildren();
  for(const [label,value,kind] of [[v17T('月可支配收入','月の手取り収入','Monthly income'),income,'income'],[v17T('固定费用','固定費','Fixed costs'),costs,'fixed'],[v17T('预计其他支出','その他支出の見込','Other planned costs'),variable,'variable'],[v17T('预计结余','見込残額','Projected balance'),balance,'balance']]){const cell=el('div','v2310-budget-stat');cell.dataset.kind=kind;if(kind==='balance'&&value!==null)cell.dataset.negative=String(value<0);cell.append(el('span','muted',label),el('strong',value===null?'is-empty':'',value!==null?'¥'+value.toLocaleString('ja-JP'):kind==='balance'?v111T('待计算','未計算','Pending','계산 전','Chờ tính','မတွက်ရသေး'):v111T('未填写','未入力','Not set','미입력','Chưa nhập','မထည့်ရသေး')));if(kind==='balance'&&income>0&&balance!==null){
   const track=el('div','budget-track');
   track.setAttribute('aria-hidden','true');
   for(const part of [costs,variable,Math.max(0,balance)]){
    const bar=el('i');bar.style.flexGrow=part;track.append(bar);
   }
   cell.append(track);
  }
  result.append(cell);
 }
 }
 function redraw(){rows.replaceChildren();for(const [i,c] of s.costs.entries()){const r=el('div','v17-plan-row');r.append(el('span','v17-personal-text',c.name+' · '+c.amount.toLocaleString('ja-JP')+' 円'),el('small','muted',c.day?v17T('每月计划 ','毎月予定 ','Planned monthly ')+c.day+v17T('日','日',''):''),v15Btn(v17T('删除','削除','Delete'),()=>{if(!LifeCenter.confirmDelete())return;s.costs.splice(i,1);v15Save();redraw();}));if(c.day)r.append(v15Btn(v17T('加入下次付款待办','次の支払予定を追加','Add next payment reminder'),()=>{const today=v15Today(),d=v17NextPayment(today,c.day);if(d){const n=v17AddTasks([{index:0,title:c.name,date:d}],'payment-'+encodeURIComponent(c.name).slice(0,28),d);if(n)navigate('my-life');else r.append(el('small','muted',v17T('已存在或达到上限','登録済み、または上限','Already added or limit reached')));}}));rows.append(r);}recalc();}const numeric=x=>x!==''&&Number.isFinite(Number(x))&&Number(x)>=0&&Number(x)<=1e9?Math.round(Number(x)):null;const [nw,ni]=v15Field(v17T('费用名称','費目','Cost name')),[aw,ai]=v15Field(v17T('月金额（円）','月額（円）','Monthly cost (JPY)'),'number'),[dw,di]=v15Field(v17T('每月付款日（可选）','毎月の支払日（任意）','Monthly payment day (optional)'),'number');ai.min=0;di.min=1;di.max=31;const form=el('form','v15-inline');ni.required=ai.required=true;const add=el('button','primary',v17T('添加固定费用','固定費を追加','Add recurring cost'));add.type='submit';form.append(nw,aw,dw,add);form.onsubmit=e=>{e.preventDefault();const n=numeric(ai.value);if(!ni.value.trim()||n===null||s.costs.length>=100)return;s.costs.push({name:ni.value.trim().slice(0,80),amount:n,day:Math.min(31,Math.max(0,Math.floor(Number(di.value)||0)))});v15Save();form.reset();redraw();};const budgetFields=el('div','v2310-budget-fields'),budgetActions=el('div','v2310-budget-actions');budgetFields.append(iw,vw);
 for(const field of [ii,vi]){
  field.inputMode='numeric';
  field.oninput=()=>{
   budgetMsg.textContent=v111T('试算中，尚未保存','試算中・未保存','Preview · not saved','미리 보기 · 저장 안 됨','Tạm tính · Chưa lưu','အစမ်းတွက်ထားသည်၊ မသိမ်းရသေးပါ');
   recalc();
  };
 }
 budgetActions.append(v15Btn(v17T('保存预算','予算を保存','Save budget'),()=>{if([ii,vi].some(field=>field.validity.badInput||(field.value!==''&&numeric(field.value)===null))){budgetMsg.textContent=v172L(['请输入有效的非负金额。','有効な0以上の金額を入力してください。','Enter valid nonnegative amounts.','0 이상의 유효한 금액을 입력하세요.','Nhập số tiền hợp lệ không âm.','သုညနှင့်အထက် မှန်ကန်သော ပမာဏ ထည့်ပါ။']);return;}s.income=numeric(ii.value);s.variable=numeric(vi.value);const ok=v15Save();budgetMsg.textContent=ok?v17T('已保存到本机','端末内に保存しました','Saved on this device'):v172L(['保存失败','保存できません','Save failed','저장 실패','Không lưu được','သိမ်းဆည်းမှု မအောင်မြင်ပါ']);recalc();},'primary'),budgetMsg);panel.classList.add('v2310-budget-panel');result.classList.add('v2310-budget-result');form.classList.add('v2310-cost-form');
 ai.inputMode=di.inputMode='numeric';
 const inputs=el('div','budget-inputs'),overview=el('div','budget-overview');
 inputs.append(budgetFields,budgetActions);overview.append(inputs,result);
 panel.append(overview,el('h3','desk-costs',v111T('每月固定费用','毎月の固定費','Recurring bills','월 고정비','Chi phí cố định','လစဉ် ပုံမှန်ကုန်ကျစရိတ်')),form,rows);root.append(panel);redraw();}
function v2400Kit(root){const s=v15State.smart;const kit=v15Panel(v17T('个人防灾准备','防災の準備','Personal preparedness'));
 kit.classList.add('v2310-kit-panel');
 renderKitChecks(kit,s);
 const [ew,ei]=v15Field(v17T('避难地点（自行核实）','避難先（要確認）','Evacuation place (verify locally)'),'text',s.shelter),[cw,ci]=v15Field(v17T('紧急联系人（可选）','緊急連絡先（任意）','Emergency contact (optional)'),'text',s.contact),[rw,ri]=v15Field(v17T('物资检查日期','備蓄の点検日','Supply check date'),'date',s.review);const kitFields=el('div','v2310-kit-fields'),kitActions=el('div','v2300-actions');kitFields.append(ew,cw,rw);kitActions.append(v15Btn(v17T('保存防灾记录','防災記録を保存','Save preparedness'),()=>{s.shelter=ei.value.slice(0,200);s.contact=ci.value.slice(0,200);s.review=v15Date(ri.value);const ok=v15Save();
 if(ok){kitFeedback.textContent=LifeCenter.label('saved');LifeCenter.reminder();}},'primary'),v15Btn(v17T('加入检查待办','点検予定を追加','Add check reminder'),()=>{const d=v15Date(ri.value);if(d){v17AddTasks([{index:0,title:v17T('检查防灾物资','備蓄を点検','Check emergency supplies'),date:d}],'kit',d);navigate('my-life');}}),v17External(V17_SOURCES.hazard,v17T('官方灾害风险地图','ハザードマップ','Hazard maps')),v15A('support-1',v17T('紧急联系','緊急連絡','Emergency contacts')));kitActions.append(v17External('https://www.bichiku.metro.tokyo.lg.jp/tool/',v17T('东京备蓄指南 · 家庭所需数量','東京備蓄ナビ・家庭の必要量','Tokyo stockpile guide · household quantities')));kitActions.append(
  v17External('https://www.gov-online.go.jp/tokusyu/bousai/preparation.html',v26L('家庭防灾准备|家庭の防災対策|Household preparedness|가정 방재|Phòng thiên tai tại nhà|အိမ်တွင်း ကြိုတင်ပြင်ဆင်မှု')),
  v17External('https://www.maff.go.jp/j/syokuiku/plan/4_plan/togo/html/part8.html',v26L('水与食物储备|水と食品の備蓄|Water and food reserves|물과 식품 비축|Dự trữ nước và thực phẩm|ရေနှင့် အစားအစာ')),
  v17External('https://www.bousai.go.jp/kohou/kouhoubousai/r06/111/news_08.html',v26L('应急厕所用量|携帯トイレの目安|Emergency toilet supplies|휴대용 화장실 수량|Số túi vệ sinh cần có|အိမ်သာအိတ် အရေအတွက်'))
 );
 const kitFeedback=el('p','muted');kitFeedback.setAttribute('role','status');const resources=el('div','v17-links');resources.append(...kitActions.querySelectorAll('a'));
 kit.append(kitFields,kitActions,kitFeedback,SiteUI.jumpList(resources));root.append(kit);const card=v15Panel(v17T('可打印求助卡','印刷用の緊急カード','Printable emergency card'),v17T('仅打印你愿意携带的信息；不要填写证件号码或密码。','携帯してよい情報だけを印刷。証明書番号や暗証番号は入力しない。','Print only information you are willing to carry; no ID numbers or passwords.'));const print=el('div','v17-print-card');
 function preview(){
  const heading=el('h2','','緊急連絡 / Emergency');
  print.lang='ja';
  const numbers=el('div','emergency-numbers');
  for(const [number,label] of [['119','消防・救急 / Fire & ambulance'],['110','警察 / Police']]){
   const entry=el('div','');entry.append(el('strong','',number),el('span','',label));numbers.append(entry);
  }
  const details=el('dl','');
  for(const [label,value] of [['避難先 / Evacuation',ei.value],['緊急連絡先 / Contact',ci.value]]){
   details.append(el('dt','',label),el('dd','',value||'________'));
  }
  print.replaceChildren(el('small','','LifeStart Japan'),heading,numbers,details,
   el('p','','日本語が十分に話せません。通訳をお願いします。'),el('p','','I need an interpreter.'));
  print.lastChild.lang='en';
 }
 preview();ei.addEventListener('input',preview);ci.addEventListener('input',preview);card.classList.add('v2310-print-panel');card.append(print,v15Btn(v17T('打印求助卡','カードを印刷','Print card'),()=>{document.body.classList.add('v17-printing');window.print();document.body.classList.remove('v17-printing');}));root.append(card);}
function v2400SmartLinks(root){v17Links(root,[['my-life-tasks',v1700L('personalTasks')],['my-life-calendar',v1700L('calendar24')],['my-life-settings',v1700L('personalSettings')],['local-life'],['install-app',v17T('离线保存','オフライン利用','Offline access')],['tools-budget',v17T('详细生活费计算','生活費の詳細計算','Detailed cost calculator')]]);}
const v17OldRender=v15Render;v15Render=function(){if(!V17_ROUTES.some(r=>r[0]===page)){v17OldRender();if(page==='my-life'){const root=$('v15-page');if(root){const s=v15Panel(v17T('生活管理扩展','生活管理の拡張','Extended life management'));v17Links(s,V17_ROUTES.map(r=>[r[0],v17T(...r.slice(1))]));root.querySelector('.v15-metrics')?.after(s);}}return;}const root=$('v15-page');root.replaceChildren();({ 'life-events':v17Events,'local-life':v17Local,'life-rights':v17Rights,'smart-life':v17Smart})[page](root);};
const v17OldIndex=portalIndex;portalIndex=function(){const rows=v17OldIndex();const more=[...V17_EVENTS.map(e=>({key:'v17:event:'+e[0],id:'life-events',kind:'v17',z:e[1][0],j:e[1][1],zdesc:e[1][2],jdesc:e[1][1],hay:e.flat(4).join(' '),event:e[0]})),...V17_RIGHTS.map(r=>({key:'v17:right:'+r[0],id:'life-rights',kind:'v17',z:r[1][0],j:r[1][1],zdesc:r[2][0],jdesc:r[2][1],hay:r.flat(3).join(' '),right:r[0]})),...V17_DOCS.map((r,i)=>({key:'v17:doc:'+i,id:'life-rights',kind:'v17',z:r[0],j:r[0],zdesc:r[2],jdesc:r[3],hay:r.join(' '),doc:i}))];return [...rows,...more];};
KINDS.v17=['生活场景与制度','生活場面・制度'];const v17OldResult=resultCard;resultCard=function(r){if(r.kind!=='v17')return v17OldResult(r);const c=el('article','result-card'),top=el('div','result-top');top.append(el('span','eyebrow',v17T('生活场景与制度','生活場面・制度','Life events & rights')),bookmarkButton(r.key));c.append(top,el('h3','',r.event?v17L(V17_EVENTS.find(e=>e[0]===r.event)[1]):r.right?v17L(V17_RIGHTS.find(e=>e[0]===r.right)[1]):r.z),v15Btn(v17T('打开 →','開く →','Open →'),()=>showEntry(r)));if(r.doc!==undefined)c.querySelector('h3').lang='ja';return c;};const v17OldShow=showEntry;showEntry=function(r){if(r.kind!=='v17')return v17OldShow(r);if(r.event)try{sessionStorage.setItem('lsj-v17-event',r.event);}catch{}navigate(r.id);if(r.right||r.doc!==undefined)setTimeout(()=>{const n=r.right?$('v17-right-'+r.right):document.querySelectorAll('.v17-document')[r.doc];if(n){if(r.doc!==undefined)n.open=true;ls163Reveal(n);}},250);};
function v17Time(value){if(!value)return '—';const d=new Date(value);if(!Number.isFinite(+d))return String(value);return new Intl.DateTimeFormat(LSJLocale.html(activeLocale()),{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(d)+' JST';}
ls162Health=async function(root){const p=el('section','lsj162-panel v17-health');const metrics=el('div','v17-card-grid');function metric(label,value){const c=el('div','v17-metric');c.append(el('span','muted',label),el('strong','',value));metrics.append(c);return c;}metric(v17T('当前版本','現在のバージョン','Current version'),'v'+LSJ_VERSION);metric(v17T('网络连接','ネット接続','Network connection'),navigator.onLine?ls162(23):ls162(22));const ci=metric(v17T('发布前测试','公開前テスト','Pre-deployment checks'),v17T('读取中','確認中','Checking'));const ts=metric(v17T('数据目录生成时间','データ一覧の生成日時','Catalog generated'),'—');p.append(metrics,el('p','muted',ls162(26)));const row=el('div','v17-links');row.append(ls162Button(ls162(33),async()=>{const ok=await ls162Check();notice.textContent=ls162Latest?'v'+ls162Latest:ls162Waiting?ls162(19):ok?v17T('已检查当前版本','確認済み','Version checked'):ls162(32);}));const notice=el('p','tool-note');notice.setAttribute('role','status');p.append(row,notice,el('h2','',ls162(30)));root.append(p);try{const h=await ls162Fetch('health.json');if(h.version!==LSJ_VERSION)throw Error();ci.querySelector('strong').textContent=v17T('通过','合格','Passed');ci.append(el('small','muted',v17Time(h.checkedUTC)));if(h.commit){const value=String(h.commit);ci.append(el('small','muted',/^[a-f0-9]{40}$/i.test(value)?'Commit '+value.slice(0,7):v17T('构建编号：','ビルド番号：','Build: ')+value.slice(0,24)));}}catch{ci.querySelector('strong').textContent=v17T('未取得记录','記録未取得','Unavailable');}const cat=await ls162GetCatalog();if(!p.isConnected)return;if(!cat){p.append(el('p','muted',ls162(24)));return;}ts.querySelector('strong').textContent=v17Time(cat.generatedUTC);for(const pack of cat.packs){const m=pack.meta||{},c=el('div','v17-data-row');c.append(el('h3','',ls162(({postal:8,han:9,extra:10,baxter:11})[pack.id])),el('p','muted',[m.version,m.builtUTC||m.builtAt?v17Time(m.builtUTC||m.builtAt):'',(m.count??m.postalCodes)?.toLocaleString('ja-JP'),ls162Size(pack.bytes)].filter(x=>x!==undefined&&x!=='').join(' · ')));if(m.coverage)c.append(el('small','muted',Object.entries(m.coverage).map(([k,v])=>k+': '+Number(v).toLocaleString('ja-JP')).join(' · ')));p.append(c);}if(!cat.packs.length)p.append(el('p','muted',ls162(24)));};
const v17OldChrome=renderReleaseChrome;renderReleaseChrome=function(){v17OldChrome();if(page==='home'){const root=$('home-links'),block=el('section','v17-home');const head=el('div','ls13-hub-title');head.append(el('h2','',v17T('生活场景与服务','生活場面・サービス','Life events & services')));block.append(head);v17Links(block,V17_ROUTES.map(r=>[r[0],v17T(...r.slice(1))]));root.querySelector('.v17-home')?.remove();root.prepend(block);}if(page==='support-0'){const root=$('support-page');if(root&&!root.querySelector('.v17-local-entry')){const a=v15A('local-life',v17T('打开地区生活中心 →','地域生活センターを開く →','Open local life center →'));a.className='v17-local-entry v15-link';root.prepend(a);}}v161Ruby(document.body);};
