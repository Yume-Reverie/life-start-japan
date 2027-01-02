'use strict';
// v1.18–1.19: source-based comparisons, policy/directory, names and emergency guides.
const V1900_ROUTES=[
 ['service-compare','生活服务比较','生活サービス比較','Service comparison'],
 ['policy-updates','制度更新','制度の更新情報','Policy updates'],
 ['content-directory','内容目录','コンテンツ一覧','Content directory'],
 ['surname-rankings','中日姓氏排名','日中の姓・名字ランキング','China & Japan surnames'],
 ['medical-help','医疗与咨询','医療・相談','Medical care & advice'],
 ['disaster-guide','防灾指南','防災ガイド','Disaster guide']
];
V15_ROUTES.push(...V1900_ROUTES);
const V1900_LABELS={
 'service-compare':['生活服务比较','生活サービス比較','Service comparison','생활 서비스 비교','So sánh dịch vụ','ဝန်ဆောင်မှု နှိုင်းယှဉ်မှု'],
 'policy-updates':['制度更新','制度の更新情報','Policy updates','제도 변경','Cập nhật chính sách','မူဝါဒ အပြောင်းအလဲ'],
 'content-directory':['内容目录','コンテンツ一覧','Content directory','콘텐츠 목록','Danh mục nội dung','အကြောင်းအရာ စာရင်း'],
 'surname-rankings':['中日姓氏排名','日中の姓・名字ランキング','China & Japan surnames','중일 성씨 순위','Xếp hạng họ Trung–Nhật','တရုတ်နှင့် ဂျပန် မျိုးရိုးနာမည်'],
 'medical-help':['医疗与咨询','医療・相談','Medical care & advice','의료·상담','Y tế và tư vấn','ဆေးကုသမှုနှင့် အကြံပေး'],
 'disaster-guide':['防灾指南','防災ガイド','Disaster guide','방재 안내','Hướng dẫn phòng chống thiên tai','ဘေးအန္တရာယ် လမ်းညွှန်'],
 feedback:['意见反馈','ご意見・情報提供','Feedback','의견 보내기','Góp ý','အကြံပြုချက်'],
 search:['搜索','検索','Search','검색','Tìm kiếm','ရှာဖွေပါ'],
 all:['全部','すべて','All','전체','Tất cả','အားလုံး'],
 source:['官方／原始资料','公式・原資料','Official / original source','공식·원자료','Nguồn chính thức','တရားဝင် ရင်းမြစ်'],
 language:['反馈语言','意見の言語','Feedback language','의견 언어','Ngôn ngữ góp ý','အကြံပြု ဘာသာစကား'],
 category:['问题类别','種類','Category','유형','Loại vấn đề','အမျိုးအစား'],
 target:['涉及页面或功能','該当ページ・機能','Page or feature','관련 페이지','Trang hoặc tính năng','သက်ဆိုင်ရာ စာမျက်နှာ'],
 description:['问题描述','気づいた点','Description','설명','Mô tả','ဖော်ပြချက်'],
 suggestion:['建议修改','改善案','Suggested correction','수정 제안','Đề xuất sửa','ပြင်ဆင်ရန် အကြံပြုချက်'],
 reference:['参考链接（可选）','参考URL（任意）','Reference URL (optional)','참고 링크','Liên kết tham khảo','ရင်းမြစ် လင့်ခ်'],
 preview:['生成反馈文本','意見文を作成','Prepare feedback','의견 문서 작성','Tạo nội dung góp ý','အကြံပြု စာသား ပြင်ဆင်ရန်'],
 public:['前往公开 Issues（自行提交）','公開 Issues へ（自分で投稿）','Open public Issues (submit yourself)','공개 Issues에서 직접 제출','Mở Issues công khai (tự gửi)','အများမြင် Issues တွင် ကိုယ်တိုင် တင်ရန်'],
 copy:['复制','コピー','Copy','복사','Sao chép','ကူးယူရန်'],
 privacy:['不自动发送或保存；公开 Issues 可被任何人查看。请勿填写个人资料、医疗记录、证件号码。','自動送信・保存はしません。公開 Issues は誰でも閲覧できます。個人情報・診療情報・証明書番号を記入しないでください。','Nothing is sent or saved automatically. Public Issues can be viewed by anyone. Do not include personal details, medical records or ID numbers.','자동 전송·저장하지 않습니다. 공개 Issues에는 개인정보·진료정보·증명서 번호를 쓰지 마세요.','Không tự gửi hay lưu. Issues công khai; không nhập thông tin cá nhân, hồ sơ y tế hoặc số giấy tờ.','အလိုအလျောက် မပို့၊ မသိမ်းပါ။ အများမြင် Issues တွင် ကိုယ်ရေး၊ ဆေးမှတ်တမ်း၊ စာရွက်စာတမ်းနံပါတ် မထည့်ပါနှင့်။']
};
const v1900L=k=>v172L(V1900_LABELS[k]);
function v1900T(z,j,e){const l=activeLocale();return l==='zh'?z:l==='zh-Hant'?traditional(z):l==='ja'?j:localizedEnglish(e,l);}
function v1900Head(root,key,z,j,e){const h=el('div','v1900-head');h.append(el('h1','',v1900L(key)));if(z)h.append(el('p','muted',v1900T(z,j,e)));root.append(h);}
function v1900Ext(url,label){const a=el('a','v1900-source',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function v1900Section(root,title,body,links=[]){const s=el('section','v1900-panel');s.append(el('h2','',v1900T(...title)));for(const p of body)s.append(el('p','',v1900T(...p)));const row=el('div','v1900-links');for(const [url,z,j,e] of links)row.append(v1900Ext(url,v1900T(z,j,e)));if(links.length)s.append(row);root.append(s);return s;}
function v1900LinkStrip(ids){const n=el('nav','v1900-links v1900-related');for(const id of ids)n.append(v15A(id,v1900L(id)));return n;}
const V1900_COMPARE=[
 ['sim',['手机与SIM','携帯・SIM','Mobile & SIM'],['低流量／大流量／按需充值，比较实际数据量、语音短信、eSIM与设备兼容、本人确认、支付方式及解约。','少量・大容量・トッピング型。容量、通話SMS、eSIM・端末、本人確認、決済、解約を確認。','Compare data allowance, voice/SMS, eSIM/device compatibility, identity checks, payment and cancellation.'],[['ahamo','https://ahamo.com/'],['povo','https://povo.jp/'],['LINEMO','https://www.linemo.jp/']]],
 ['bank',['银行账户','銀行口座','Bank accounts'],['比较开户条件、在留期限、居住者判定、工资收款、ATM、转账费用及语言支持；符合条件不等于保证通过审查。','口座開設条件、在留期限、居住者区分、給与受取、ATM、振込手数料、言語を比較。審査結果は保証されません。','Check eligibility, residence status, salary deposits, ATM/transfer fees and languages. Approval is not guaranteed.'],[['ゆうちょ銀行','https://www.jp-bank.japanpost.jp/kaisetu/kat_gaikokujin.html'],['セブン銀行','https://www.sevenbank.co.jp/personal/account/application/atmkaisetsu-foreignnational.html'],['金融庁 / FSA','https://www.fsa.go.jp/user/livinginjapan.html']]],
 ['housing',['住房','住まい','Housing'],['普通租赁、合租及带家具住房，比较押金礼金、中介费、保证费、月租管理费、家具、退租费用、是否允许住址登记及续约。','一般賃貸・シェアハウス・家具付き。敷礼、仲介・保証料、賃料・管理費、家具、退去、住民登録、更新を比較。','Compare ordinary rentals, shared housing and furnished units: deposits, key money, agent/guarantor fees, rent, utilities, address registration and move-out costs.'],[['国土交通省 / MLIT','https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html'],['日本賃貸住宅管理協会','https://www.jpm.jp/foreign/']]],
 ['utilities',['电气燃气与网络','電気・ガス・ネット','Utilities & internet'],['确认地区及住房可用服务、基础费、用量单价、燃料调整、工事费、合约期限、撤销及解约费用；不能只看宣传首月优惠。','供給地域・設備、基本料、従量単価、燃料費調整、工事費、契約期間・解約費を確認。初月割引だけで判断しない。','Check availability, base fees, usage rates, fuel adjustments, installation, contract term and cancellation. Do not rely only on introductory discounts.'],[['電力・ガス取引監視等委員会','https://www.egc.meti.go.jp/info/liberalization/index.html'],['国民生活センター','https://www.kokusen.go.jp/soudan_topics/data/electricity_gas.html']]],
 ['remit',['跨境汇款','海外送金','International transfers'],['比较同一金额、同一时点的实际到账金额、汇率差、手续费、中转行扣费、到账时间、退款条件及身份验证。','同一金額・時点の受取額、為替差、手数料、中継銀行費用、所要時間、返金、本人確認を比較。','Compare recipient amount at the same time and principal, FX spread, fees, intermediary charges, delivery, refunds and identity checks.'],[['金融庁 / FSA','https://www.fsa.go.jp/user/livinginjapan.html'],['Wise','https://wise.com/jp/'],['SBIレミット','https://www.remit.co.jp/']]],
 ['payment',['支付与信用卡','決済・クレジットカード','Payments & cards'],['借记、预付、信用卡适用条件不同，核对年费、海外费用、分期与循环利息、审核要求、失卡冻结及自动扣款。','デビット・プリペイド・クレジットの条件、年会費、海外手数料、分割・リボ、審査、紛失停止、引落を比較。','Compare debit, prepaid and credit cards: annual/foreign fees, instalment and revolving interest, eligibility, lost-card controls and automatic payments.'],[['金融庁 / FSA','https://www.fsa.go.jp/user/livinginjapan.html'],['消費者庁 / CAA','https://www.caa.go.jp/about_us/about/contact/']]]
];
function v1900Compare(root){
 v1900Head(root,'service-compare');
 const tabs=el('nav','v1900-links lsj-service-tabs'),out=el('div','v1900-panel lsj-service-workspace');root.append(tabs,out);
 const prior=SiteUI.panelState(out,()=>({
  category:tabs.querySelector('[aria-pressed=true]')?.dataset.category,
  filter:out.querySelector('.v2020-tags [aria-pressed=true]')?.dataset.filter
 }));
 tabs.setAttribute('aria-label',v1900L('category'));
 const jump=v15Btn(v26L('比较总费用|総費用を比較|Compare costs|총비용 비교|So sánh chi phí|ကုန်ကျစရိတ် နှိုင်းယှဉ်ရန်')+' ↓',()=>{
  const heading=calc.querySelector('h2');
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  calc.scrollIntoView({block:'start'});
 },'service-jump');
 function draw(id,filter){
  const x=V1900_COMPARE.find(r=>r[0]===id);
  const head=el('div','service-head'),details=el('details','service-info');
  details.append(el('summary','',v1900T(...x[1])+' · '+v26L('比较要点|比較のポイント|What to compare|비교 항목|Điểm cần so sánh|နှိုင်းယှဉ်ရန်အချက်များ')),el('p','',v1900T(...x[2])));
  head.append(details,jump);
  out.setAttribute('aria-label',v1900T(...x[1]));
  out.replaceChildren(head);
  v2020ServiceDetails(out,id,x[3],filter);
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.category===id));
 }
 for(const x of V1900_COMPARE){const b=el('button','secondary',v1900T(...x[1]));b.type='button';b.dataset.category=x[0];b.onclick=()=>draw(x[0]);tabs.append(b);}draw(prior?.category||'sim',prior?.filter);
 const calc=v1900Section(root,['自定义总费用比较（两方案）','総費用の比較（2案）','Compare total cost (two options)'],[['输入实际报价；总费用＝一次性费用＋每月费用×月数＋其他费用。返现、折扣及变量费用请按自己的保守估计填写。','見積額を入力。総額＝初期費用＋月額×月数＋その他。割引や変動費は条件を確認して入力。','Enter actual quotes: total = upfront + monthly × months + other charges. Use conservative estimates for discounts and variable costs.']]);
 calc.classList.add('service-cost');
 const [mw,m]=v15Field(v1900T('使用月数','利用月数','Months'),'number','12');m.min=1;m.max=120;calc.append(mw);
 const g=el('div','v1900-compare-grid'),plans=[];for(const label of ['A','B']){const p=el('div','v1900-plan');p.append(el('h3','',v1900T('方案','プラン','Plan')+' '+label));const fields=[['一次性费用（円）','初期費用（円）','Upfront (JPY)'],['每月费用（円）','月額（円）','Monthly (JPY)'],['其他费用（円）','その他（円）','Other (JPY)']].map(x=>v15Field(v1900T(...x),'number',''));for(const [w,i] of fields){i.min=0;i.max=1000000000;i.step=1;i.inputMode='numeric';i.setAttribute('aria-label',label+' · '+w.textContent);p.append(w);}const result=el('strong','v1900-total','—');result.setAttribute('aria-live','polite');p.append(result);g.append(p);plans.push({fields,result});}
 calc.append(g);const diff=el('p','muted');diff.setAttribute('role','status');calc.append(diff);
 function recalc(){
  const months=Number(m.value);
  const totals=plans.map(plan=>{
   const inputs=plan.fields.map(pair=>pair[1]);
   const valid=Number.isInteger(months)&&months>=1&&months<=120&&inputs.every(i=>i.value!==''&&i.validity.valid);
   const [initial,monthly,other]=inputs.map(i=>Number(i.value));
   const total=valid?initial+monthly*months+other:null;
   plan.result.textContent=valid?'¥'+total.toLocaleString('ja-JP'):'—';
   return total;
  });
  const ready=!totals.includes(null);
  diff.classList.toggle('cost-ready',ready);
  if(!ready){
   diff.textContent=v1900T('填写所有金额（没有费用时填0）。','すべて入力（費用なしは0）。','Enter all amounts (0 for no charge).');
   return;
  }
  const gap=totals[0]-totals[1],plan=gap<0?'A':'B',amount='¥'+Math.abs(gap).toLocaleString('ja-JP');
  diff.textContent=gap===0
   ?v26L('两个方案总费用相同|総費用は同額です|Both plans cost the same|총비용이 같습니다|Hai phương án có cùng tổng chi phí|အစီအစဉ်နှစ်ခုလုံး စုစုပေါင်း ကုန်ကျငွေတူသည်')
   :v26L('方案 {p} 总共少花 {n}|プラン {p} が合計 {n} 安くなります|Plan {p} costs {n} less in total|{p}안이 총 {n} 저렴합니다|Phương án {p} tiết kiệm tổng cộng {n}|အစီအစဉ် {p} က စုစုပေါင်း {n} သက်သာသည်').replace('{p}',plan).replace('{n}',amount);
 }
 calc.addEventListener('input',recalc);recalc();
 calc.append(v15Btn(v26L('返回服务列表|一覧に戻る|Back to services|목록으로|Về danh sách|စာရင်းသို့ပြန်ရန်')+' ↑',()=>{
  tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  tabs.scrollIntoView({block:'start'});
 },'service-jump'));
 root.append(v1900LinkStrip(['medical-help','policy-updates','content-directory']));
}
const V1900_POLICY=[
 ['2026-06-14','residence',['特定在留卡启用','特定在留カード運用開始','Integrated residence card introduced'],['在留卡与个人编号卡功能可一体化。原有卡片不因新制度自动失效；申请方式和适用条件以入管公告为准。','在留カードとマイナンバーカード機能を一体化。既存カードが自動的に無効になるわけではない。申請条件は入管の案内で確認。','Residence and My Number card functions can be combined. Existing cards do not automatically become invalid. Confirm eligibility and procedure with immigration.'],'https://www.moj.go.jp/isa/tokutei'],
 ['2026-05-29','safety',['新防灾气象信息启用','新たな防災気象情報の運用開始','New weather warning system'],['防灾气象信息改为更直观地对应警戒级别。危险地区不要等到5级才行动；查看自治体避难信息和气象厅危险度。','警戒レベルとの対応を明確化。危険な場所ではレベル5を待たず、自治体の避難情報と気象庁の危険度を確認。','Warnings align more clearly with alert levels. Do not wait for level 5 in a dangerous location; check local evacuation orders and JMA risk maps.'],'https://www.jma.go.jp/jma/kishou/know/bosai/keiho-update2026/']
];
function v1900Policy(root){v1900Head(root,'policy-updates','资料核对至 2026-12-12，仅收录部分变更。','施行日・分野別の収録情報。追加資料確認日：2026-12-12。リアルタイム通知や全法令一覧ではありません。','Selected changes by effective date and topic. New sources consulted 2026-12-12; not a live alert or exhaustive legal index.');
 const rows=[...V1900_POLICY,...v110D.changes.map(([date,title,z,j,e,url])=>[date,'other',[title,title,title],[z,j,e],url])].sort((a,b)=>b[0].localeCompare(a[0]));const [w,q]=v15Field(v1900L('search'),'search');const select=el('select');select.setAttribute('aria-label',v1900L('category'));for(const [k,l] of [['all',v1900L('all')],['residence',v1900T('在留','在留','Residence')],['safety',v1900T('防灾','防災','Safety')],['other',v1900T('其他已收录制度','その他の収録制度','Other recorded policies')]]){const o=el('option','',l);o.value=k;select.append(o);}const out=el('div','v1900-stack policy-list');
 const controls=el('div','policy-tools'),filter=el('label','v15-field'),count=el('output','muted');
 const category=v26L('制度分类|分野|Category|분야|Lĩnh vực|အမျိုးအစား');
 select.setAttribute('aria-label',category);
 filter.append(el('span','',category),select);
 controls.append(w,filter);
 const reset=v15Btn(v26L('清除筛选|絞り込みを解除|Clear filters|필터 지우기|Xóa bộ lọc|စစ်ထုတ်မှုဖယ်ရန်'),()=>{
  select.value='all';q.value='';draw();q.focus();
 });
 const meta=el('div','policy-meta');meta.append(count,reset);
 root.append(controls,meta,out);
 function draw(){
  const needle=q.value.normalize('NFKC').trim().toLowerCase();
  const hits=rows.filter(r=>(select.value==='all'||select.value===r[1])&&r.flat(2).join(' ').normalize('NFKC').toLowerCase().includes(needle));
  count.textContent=v26L('更新记录|更新履歴|Updates|변경 기록|Cập nhật|ပြင်ဆင်ချက်များ')+'  '+hits.length+' / '+rows.length;
  reset.hidden=!q.value&&select.value==='all';
  out.replaceChildren();
  let last,group;
  for(const [date,,title,description,url] of hits){
   if(date!==last){
    last=date;group=el('section','policy-day');
    const time=el('time','',date);time.dateTime=date;group.append(time);out.append(group);
   }
   const article=el('article','policy-item');
   article.append(el('h2','',v1900T(...title)),el('p','',v1900T(...description)),v1900Ext(url,v1900L('source')));
   group.append(article);
  }
  if(!hits.length)out.append(el('p','muted',v1900T('无匹配记录','該当なし','No matching records')));
 }
 q.oninput=select.onchange=draw;draw();
 root.append(v1900LinkStrip(['disaster-guide','content-directory']));}
function v1900Directory(root){v1900Head(root,'content-directory');
 const [w,q]=v15Field(v1900L('search'),'search'),filter=el('select');filter.setAttribute('aria-label',v1900L('category'));const rows=portalIndex(),kinds=[...new Set(rows.map(r=>r.kind))];for(const k of ['all',...kinds]){const o=el('option','',k==='all'?v1900L('all'):k);o.value=k;filter.append(o);}const out=el('div','v1900-directory'),more=el('button','secondary',v1900T('显示更多','さらに表示','Show more'));more.type='button';let limit=48;root.append(w,filter,out,more);
 function draw(){const lang=activeLocale(),needle=q.value.trim().toLowerCase(),hits=rows.filter(r=>(filter.value==='all'||r.kind===filter.value)&&[r.z,r.j,r.zdesc,r.jdesc,r.hay,r.id].join(' ').toLowerCase().includes(needle));out.replaceChildren();for(const r of hits.slice(0,limit)){const b=el('button','v1900-directory-row',(V1900_LABELS[r.id]?v1900L(r.id):(lang==='zh'||lang==='zh-Hant'?r.z:lang==='ja'?r.j:r.e||r.j))||r.id);b.type='button';b.onclick=()=>showEntry(r);b.append(el('small','muted',r.kind));out.append(b);}more.hidden=hits.length<=limit;if(!hits.length)out.append(el('p','muted',v1900T('无匹配内容','該当なし','No matching content')));}q.oninput=filter.onchange=()=>{limit=48;draw();};more.onclick=()=>{limit+=48;draw();};draw();root.append(v1900LinkStrip(['surname-rankings','service-compare','policy-updates','medical-help','disaster-guide']));}
const V1900_MEDICAL=[
 [['紧急情况：119','緊急時：119','Emergency: 119'],[['突然严重呼吸困难、意识障碍、胸部剧痛、大量出血或其他危及生命的情况，直接拨119。先告知「救急です」、地址或附近地标、症状与意识状态；不要因语言或费用问题延误。','突然の強い呼吸困難、意識障害、激しい胸痛、大量出血など命に関わる場合は119。救急であること、住所・目印、症状・意識を伝える。言語や費用のために遅らせない。','Call 119 for potentially life-threatening symptoms such as severe breathing difficulty, loss of consciousness, severe chest pain or major bleeding. State ambulance, location, symptoms and consciousness. Do not delay because of language or cost.']], [['https://www.fdma.go.jp/publication/portal/post2.html','消防厅多语言救护车手册','消防庁 救急車利用マニュアル','FDMA ambulance guide']]],
 [['不确定是否紧急：#7119 / #8000','判断に迷う：#7119 / #8000','Unsure about urgency: #7119 / #8000'],[['#7119是急病或受伤时的专业电话建议，实施地区、接通号码、时间及语言有所不同。儿童病情可查询当地#8000服务。明显危急时直接119。','#7119は急病・けがの相談。実施地域、番号、時間、言語は地域で異なる。子どもは地域の#8000。明らかな緊急時は119。','#7119 offers urgent-care advice where available; regions, numbers, hours and languages vary. For children, check local #8000. Call 119 directly in an obvious emergency.']], [['https://www.fdma.go.jp/mission/enrichment/appropriate/appropriate007.html','#7119 全国实施地区','#7119 実施地域','#7119 coverage'],['https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html','#8000 各地时间','#8000 実施時間','#8000 local hours']]],
 [['如何寻找医院和药局','医療機関・薬局の探し方','Find clinics and pharmacies'],[['一般疾病先考虑诊所（クリニック）或家庭医生；急症另按紧急程度处理。使用全国医療情報ネット按地区、科室、开放时间和外语服务筛选，出发前电话确认能否接诊、预约和翻译。','一般的な症状は診療所・かかりつけ医へ。緊急度に応じて救急対応。医療情報ネットで地域・診療科・診療時間・外国語対応を検索し、予約・受診・通訳を事前確認。','For routine illness consider a clinic or primary-care doctor; urgent symptoms need appropriate urgent care. Search Nabii by location, specialty, hours and language, then confirm availability and interpretation.']], [['https://kakarikata.mhlw.go.jp/kakaritsuke/nabii.html','全国医疗信息网（导航）','全国 医療情報ネット（ナビイ）','National medical information network']]],
 [['就诊流程与准备','受診の流れ・持ち物','Visit preparation'],[['携带可确认保险资格的证件（如有效的マイナ保険証或資格確認書）、身份证明、既往病史、用药及过敏记录、支付方式；提前准备症状开始日期、体温等。挂号后填写问诊表，诊疗结束后结算，拿处方去药局。','保険資格を確認できるもの（有効なマイナ保険証・資格確認書等）、身分証、病歴、服薬・アレルギー情報、支払手段を用意。症状の開始日や体温を整理。受付・問診・診察・会計、処方箋は薬局へ。','Bring proof of insurance eligibility (e.g. valid My Number insurance card or eligibility certificate), ID, history, medicines, allergies and payment. Note onset and temperature. Register, complete the questionnaire, consult, pay and take the prescription to a pharmacy.'],['可使用日语句子：「日本語があまり話せません。中国語の通訳はありますか。」「いつから症状がありますか？」「薬のアレルギーがあります。」告诉医护人员实际情况，不自行停药。','日本語が難しい場合は「通訳はありますか」「症状は〇日前からです」「薬のアレルギーがあります」などを伝える。自己判断で処方薬を中止しない。','Useful Japanese: 通訳はありますか (Is interpretation available?), 症状は〇日前からです (Symptoms began X days ago), 薬のアレルギーがあります (I have a drug allergy). Do not stop prescribed medicine without advice.']], [['https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/jushin.html','厚生劳动省受诊说明','厚生労働省 受診案内','MHLW care guidance']]],
 [['外语医疗咨询','外国語の医療相談','Multilingual medical advice'],[['AMDA国际医疗信息中心可协助寻找能用外语沟通的医疗机构、说明制度；并非急救服务。语言和受理时间以机构官网为准。','AMDA国際医療情報センターは外国語対応医療機関や制度を案内。救急サービスではない。言語・受付時間は公式サイトで確認。','AMDA helps locate language-compatible medical institutions and explains the system. It is not an emergency service; confirm languages and hours.']], [['https://www.amdamedicalcenter.com/consaltant','AMDA 电话医疗咨询','AMDA 電話医療相談','AMDA telephone consultation']]],
 [['医疗费用与保险','医療費・保険','Medical costs and insurance'],[['保险覆盖比例因年龄、收入、保险状态等而异；未参保或保险外诊疗可能需自费。费用困难时向医院医务社工、保险者或自治体询问高额疗养费、支付安排及适用支援；不要假定一定免费。','自己負担割合は年齢・所得・保険資格等で異なる。未加入や保険外診療は自費の場合がある。高額療養費、支払方法、支援は医療ソーシャルワーカー・保険者・自治体へ相談。','Copay depends on age, income and coverage; uninsured or non-covered care may be self-pay. Ask a medical social worker, insurer or municipality about high-cost benefits, payment options and support.']], [['https://www.moj.go.jp/isa/support/portal/','外国人生活支援：医疗与社会保险','外国人生活支援 医療・社会保険','Foreign resident support: medical and insurance']]],
 [['在留、劳动、消费与生活困难','在留・労働・消費生活の相談','Residence, labor, consumer and daily-life advice'],[['在留手续找入管综合咨询或FRESC；工资、解雇、工时等找厚生劳动省外籍劳动者咨询；租房、通信、合同纠纷可拨188连接当地消费咨询（可能有通话费）。生活困窘、住房、心理及家庭问题向所在自治体或国际交流协会咨询。遇暴力、犯罪或即时危险拨110。','在留は入管・FRESC、賃金・解雇・勤務時間は外国人労働者相談、契約トラブルは188（通話料がかかる場合）。生活困窮・住まい・心身や家庭の相談は自治体・国際交流協会へ。犯罪・切迫した危険は110。','Use immigration/FRESC for residence, MHLW foreign-worker advice for wages or dismissal, and 188 for consumer disputes (call charges may apply). Ask local government/international associations about hardship, housing, mental health or family support. Call 110 for immediate danger or crime.']], [['https://www.moj.go.jp/isa/support/fresc/fresc_4.html','FRESC','FRESC','FRESC'],['https://www.check-roudou.mhlw.go.jp/soudan/foreigner.html','劳动咨询（多语言）','外国人労働者相談','Foreign worker consultation'],['https://www.caa.go.jp/about_us/about/contact/','消费者咨询188','消費者相談188','Consumer advice 188'],['https://www.moj.go.jp/isa/support/portal/','自治体及生活支援','自治体・生活支援','Local & daily-life support']]]
];
const V1900_DISASTER=[
 [['日常准备：先了解居住地风险','日頃の備え：地域の危険を確認','Before disaster: local risks'],[['使用国土地理院灾害地图确认住所及学校、工作地点的洪水、内涝、土砂、津波风险；查自治体指定紧急避难场所和指定避难所，两者目的不同。规划步行路线、替代路线、家人会合地点。','ハザードマップで自宅・学校・職場の洪水、内水、土砂、津波を確認。指定緊急避難場所と指定避難所の違いを理解し、徒歩経路・代替経路・集合場所を決める。','Check flood, inland flooding, landslide and tsunami risk for home, school and work. Identify designated emergency evacuation places and shelters, which serve different purposes. Plan walking and alternate routes and meeting points.']], [['https://disaportal.gsi.go.jp/','灾害风险地图','ハザードマップ','Hazard map'],['https://www.moj.go.jp/isa/01_00469.html','多语言防灾信息','多言語の防災情報','Multilingual disaster information']]],
 [['地震：先保护生命','地震：まず身の安全','Earthquake: protect yourself'],[['室内地震时保护头部、躲到坚固桌下或远离坠落物，不急着冲出室外。摇晃停止后确认火灾、玻璃、电梯等危险；安全时关闭火源，穿鞋后按指示避难。不要使用电梯。室外远离玻璃、外墙和倒塌危险物。','屋内では頭を守り、丈夫な机の下や落下物の少ない場所へ。揺れの最中に飛び出さない。揺れが収まってから火災、ガラス、出口を確認し、安全に火元を確認。靴を履き、指示に従い避難。エレベーターは使わない。屋外は落下・倒壊物から離れる。','Protect your head under sturdy furniture or away from falling objects; do not rush outside during shaking. After shaking, check hazards and exits; turn off heat only if safe, wear shoes and follow instructions. Avoid elevators and unstable walls/glass.']], [['https://www.mlit.go.jp/river/bousai/bousai-portal/prepare01/','国交省防灾准备','国交省 防災ポータル','MLIT preparedness portal']]],
 [['津波：迅速向高处撤离','津波：すぐ高い場所へ','Tsunami: evacuate uphill immediately'],[['沿海地区感到强烈或长时间摇晃，或收到津波警报，立即向高地或指定津波避难设施移动，不要去海边确认，也不要等进一步通知。警报解除前不返回。','海岸付近で強い・長い揺れや津波警報があれば、すぐ高台または指定津波避難施設へ。海を見に行かず、追加情報を待たない。警報解除まで戻らない。','Near the coast, strong or prolonged shaking or a tsunami warning means move immediately to high ground or a designated tsunami evacuation facility. Do not go to the shore or wait for further alerts. Stay away until the warning is lifted.']], [['https://www.jma.go.jp/bosai/','气象厅实时警报','気象庁 防災情報','JMA live alerts']]],
 [['台风、暴雨、洪水与土砂灾害','台風・大雨・洪水・土砂災害','Typhoon, heavy rain, flood and landslide'],[['2026年5月29日起使用新防灾气象信息。警戒级别3：需要更多时间的人从危险处撤离；4：危险处所有人撤离；5：已发生或迫近灾害，应尽可能保障生命，不能等到5级才避难。即使未有自治体避难指示，也要结合气象厅警报、危险度和当地风险提前行动。','2026年5月29日から新防災気象情報。レベル3は避難に時間がかかる人、4は危険な場所から全員避難、5は命の安全確保。5を待たない。自治体の指示がなくても気象情報、キキクル、地域の危険から早めに判断。','New weather warnings started May 29, 2026. Level 3: people needing extra time evacuate dangerous places; level 4: everyone in dangerous places evacuates; level 5: secure life immediately. Do not wait for level 5. Use JMA risk maps and local information even before an evacuation order.'],['不要涉水穿越积水道路、地下通道或河道；室外撤离已危险时，根据灾害类型选择附近安全建筑或较高楼层等紧急保命措施。土砂风险地带尽量提前离开。','冠水道路・地下道・河川に入らない。屋外避難が危険になったら災害に応じて近くの安全な建物や上階等で命を守る。土砂災害危険箇所は早めに離れる。','Never cross flooded roads, underpasses or rivers. If outside evacuation is already dangerous, use a nearby safe building or higher floor where appropriate for the hazard. Leave landslide risk zones early.']], [['https://www.jma.go.jp/jma/kishou/know/bosai/keiho-update2026/','2026新警报体系','2026年 新防災気象情報','2026 warning system'],['https://www.jma.go.jp/bosai/risk/','キキクル危险度','キキクル','JMA risk map']]],
 [['火灾、停电与断水','火災・停電・断水','Fire, power and water outage'],[['火灾先撤离、报警119，不为取物返回；烟雾中尽量低姿态离开，关门阻隔烟火但不要锁住逃生路径。停电时用电池灯，避免室内使用炭炉或发电机。断水时关注自治体供水点及卫生公告。','火災時は避難・119、物を取りに戻らない。煙の中では低い姿勢で退出し、可能なら扉を閉める。停電は電池式照明、屋内で炭・発電機を使わない。断水時は自治体の給水・衛生情報を確認。','Evacuate and call 119 in a fire; never return for belongings. Stay low under smoke and close doors if safe. Use battery lights during outages; never use charcoal or generators indoors. Check municipal water and sanitation notices.']], [['https://www.fdma.go.jp/','消防厅','消防庁','Fire and Disaster Management Agency']]],
 [['家庭储备与避难包','家庭備蓄と持ち出し品','Supplies and evacuation bag'],[['建议至少准备3天、尽可能一周的饮水及食品（饮水通常按每人每天约3升规划），另备常用药、口罩、卫生用品、便携厕所、手电、收音机、充电宝、现金、证件复印件、衣物及儿童／宠物用品。定期检查有效期。','水・食品は最低3日、できれば1週間。飲料水は1人1日約3Lを目安に、常用薬、衛生用品、携帯トイレ、ライト、ラジオ、充電器、現金、書類の写し、衣服、子ども・ペット用品を準備し期限を点検。','Prepare at least three days and preferably a week of water and food (about 3 L water/person/day for planning), medicines, hygiene supplies, portable toilets, lights, radio, battery pack, cash, document copies, clothing and child/pet needs. Rotate supplies.']], [['https://www.mlit.go.jp/river/bousai/bousai-portal/prepare01/','日常储备资料','日頃の備え','Preparedness resources']]],
 [['避难后的信息与联系','避難後の連絡・情報','After evacuation'],[['向避难所说明需要语言帮助、用药、过敏、残障等必要支援；尊重当地管理。不要传播未经证实的消息。安全后用灾害留言服务或事先约定方式联系家人。关注气象厅、自治体、入管及所属使领馆信息。Safety tips可提供多语言通知，但不能代替官方避难指示。','避難所で通訳・薬・アレルギー・障害等の必要な配慮を伝え、運営ルールに従う。未確認情報を広めない。安全確保後、災害用伝言サービスや事前の方法で連絡。自治体、気象庁、入管・大使館の情報を確認。Safety tipsは補助であり避難指示の代替ではない。','Tell shelter staff about language, medication, allergy or disability needs and follow rules. Avoid unverified rumors. After securing safety, use disaster messaging or prearranged contacts. Check authorities and consular information. Safety tips supplements, not replaces, evacuation orders.']], [['https://www.moj.go.jp/isa/01_00469.html','入管多语言防灾资源','入管 多言語防災資料','Immigration multilingual resources'],['https://www.mlit.go.jp/kankocho/seisaku_seido/kihonkeikaku/jizoku_kankochi/anzenkakuho/inbound/tool.html','Safety tips 官方说明','Safety tips 公式案内','Safety tips official guide']]]
];
function v1900Safety(root,medical){const key=medical?'medical-help':'disaster-guide';v1900Head(root,key,medical?'本页不提供诊断或个别医疗建议。':'实时警报和避难指示以当地官方发布为准。',medical?'緊急・非緊急の受診と多言語相談。診断・個別医療助言ではありません。':'災害別・警戒レベル別の備え。リアルタイム警報と避難指示は公式発表を確認。',medical?'Emergency and non-emergency care, procedures and multilingual advice. Not a diagnosis.':'Prepare by hazard and alert level. Follow live official warnings and evacuation orders.');
 const emergency=el('div','v1900-emergency');for(const [n,z,j,e] of [['119','消防与救护','消防・救急','Fire & ambulance'],['110','警察','警察','Police'],['118','海上事故','海の事故','Maritime emergencies']]){const a=el('a','',n+' · '+v1900T(z,j,e));a.href='tel:'+n;emergency.append(a);}root.append(emergency);
 const sections=medical?V1900_MEDICAL:V1900_DISASTER;const toc=el('nav','v1900-links v1900-toc');root.append(toc);for(const [i,[title,body,links]] of sections.entries()){const s=v1900Section(root,title,body,links);s.id='v1900-safety-'+i;if(medical&&i===4){const a=el('a','v1900-source','AMDA · 0120-339-266');a.href='tel:0120339266';s.append(a,el('p','muted',v1900T('官方咨询时间：周一至周五10:00–16:00（语言按日期，节假日等以官网为准）。','公式相談時間：月〜金10:00–16:00（言語・休業日は公式サイト確認）。','Published consultation hours: weekdays 10:00–16:00; confirm language schedule and closures.')));}const b=el('button','secondary',v1900T(...title));b.type='button';b.onclick=()=>s.scrollIntoView({block:'start'});toc.append(b);}
 const original=el('a','v1900-source',v1900T('查看原有路线图任务','従来のロードマップ項目','Open original roadmap task'));original.href='#guide';original.onclick=ev=>{ev.preventDefault();d2OpenTask(medical?'health':'disaster');};root.append(original);root.append(el('p','muted',v1900T('资料查阅：2026-12-12。外部服务时间及地区有变化，请以官网为准。','資料確認：2026-12-12。地域・受付時間は公式サイトをご確認ください。','Sources consulted 2026-12-12. Confirm regional availability and hours on official sites.')),v1900LinkStrip(medical?['disaster-guide','content-directory']:['medical-help','policy-updates']),v15A('local-life',v15ItemLabel('local-life')),v15A('smart-life',v15ItemLabel('smart-life')),v15A('support-1',supportT(3)),v15A('support-2',supportT(4)));
}
function v1900Feedback(){const root=document.querySelector('#project-page .project-body');if(!root||root.querySelector('#v1900-feedback'))return;const s=el('section','v1900-panel');s.id='v1900-feedback';s.append(el('h2','',v1900L('feedback')),el('p','tool-note',v1900L('privacy')));
 const form=el('form','v1900-feedback-form'),lang=el('select'),cat=el('select');lang.setAttribute('aria-label',v1900L('language'));cat.setAttribute('aria-label',v1900L('category'));
 for(const [id,name] of [['zh','简体中文'],['zh-Hant','繁體中文'],['ja','日本語'],['en','English'],['ko','한국어'],['vi','Tiếng Việt'],['my','မြန်မာဘာသာ']]){const o=el('option','',name);o.value=id;lang.append(o);}lang.value=activeLocale();
 const cats=[['content',['内容错误','内容の誤り','Content error','내용 오류','Lỗi nội dung','အကြောင်းအရာ အမှား']],['translation',['翻译问题','翻訳の問題','Translation','번역 문제','Lỗi dịch','ဘာသာပြန် အမှား']],['function',['功能问题','機能の問題','Function','기능 문제','Lỗi chức năng','လုပ်ဆောင်ချက် အမှား']],['design',['界面设计','デザイン','Design','디자인','Thiết kế','ဒီဇိုင်း']],['idea',['功能建议','機能提案','Suggestion','기능 제안','Đề xuất','အကြံပြုချက်']]];
 for(const [id,l] of cats){const o=el('option','',v172L(l));o.value=id;cat.append(o);}
 const label=(k,n)=>{const l=el('label','v1900-field');l.append(el('span','',v1900L(k)),n);return l;};form.append(label('language',lang),label('category',cat));const fields={};for(const k of ['target','description','suggestion','reference']){const n=el(k==='description'||k==='suggestion'?'textarea':'input');n.maxLength=k==='description'||k==='suggestion'?1500:300;if(k==='description')n.required=true;if(n.tagName==='TEXTAREA')n.rows=3;fields[k]=n;form.append(label(k,n));}
 const prepare=el('button','primary',v1900L('preview'));prepare.type='submit';form.append(prepare);const out=el('textarea');out.readOnly=true;out.rows=7;out.setAttribute('aria-label',v1900L('preview'));const copy=el('button','secondary',v1900L('copy'));copy.type='button';copy.onclick=async()=>{out.focus();out.select();try{await navigator.clipboard.writeText(out.value);}catch{}};const issue=el('a','v1900-source',v1900L('public'));issue.target='_blank';issue.rel='noopener noreferrer';issue.href='https://github.com/Yume-Reverie/life-start-japan/issues';const result=el('div','v1900-panel');result.hidden=true;result.append(out,copy,issue);
 form.onsubmit=ev=>{ev.preventDefault();const title='['+cat.value+']['+lang.value+'] '+(fields.target.value.trim()||'LifeStart Japan');const body=['Version: v'+LSJ_VERSION,'Language: '+lang.value,'Category: '+cat.value,'Page / feature: '+fields.target.value,'Description: '+fields.description.value,'Suggestion: '+fields.suggestion.value,'Source: '+fields.reference.value].join('\n\n');out.value=title+'\n\n'+body;issue.href='https://github.com/Yume-Reverie/life-start-japan/issues/new?title='+encodeURIComponent(title)+'&body='+encodeURIComponent(body);result.hidden=false;};s.append(form,result);root.prepend(s);}
const v1900OldRender=v15Render;
v15Render=function(){v1900OldRender();const root=$('v15-page');if(!root)return;const render={'service-compare':v1900Compare,'policy-updates':v1900Policy,'content-directory':v1900Directory,'surname-rankings':v1900Surnames,'medical-help':r=>v1900Safety(r,true),'disaster-guide':r=>v1900Safety(r,false)}[page];if(render){root.replaceChildren();render(root);}else if(page==='life-journey'){root.append(v1900LinkStrip(['service-compare','policy-updates','content-directory','medical-help','disaster-guide']));}else if(page==='life-rights'){root.prepend(v1900LinkStrip(['policy-updates']));}else if(page==='my-life'){root.append(v1900LinkStrip(['policy-updates','content-directory']));}};
const v1900IndexOld=portalIndex;
portalIndex=function(){return v1900IndexOld().map(r=>{const id=r.id;const route=V1900_ROUTES.find(x=>x[0]===id);if(!route)return r;const extra={'service-compare':'SIM 手机 银行 住房 电气 汇款 比较','policy-updates':'制度 改正 法律 2026 更新','content-directory':'目录 索引 sitemap','surname-rankings':'姓氏 排名 苗字 中国 日本 名字 surname','medical-help':'医疗 医院 看病 相談 119 7119','disaster-guide':'防灾 避难 地震 津波 洪水 2026'}[id];return {...r,hay:r.hay+' '+extra};});};
// The home help buttons previously opened individual roadmap tasks. Keep those tasks
// reachable from the new comprehensive guides, and route the two buttons directly.
const v1900D2Action=d2Action;d2Action=function(target,isTask){if(isTask&&['health','disaster'].includes(target))return v15A(target==='health'?'medical-help':'disaster-guide','');return v1900D2Action(target,isTask);};
const v1900Chrome=renderReleaseChrome;
renderReleaseChrome=function(){v1900Chrome();if(page==='home'){const h=$('home-links');h.querySelector('.v1900-related')?.remove();/* Home shortcuts consolidated into quick tools and their centers. */}if(page==='tools'){const h=$('life-tools');h.querySelector('.v1900-related')?.remove();const links=v1900LinkStrip(['service-compare','surname-rankings','content-directory']);const postal=v141DirectTool('postal',dsText('日本邮编','郵便番号','Postal code'));postal.className='v15-link';links.append(postal,v15A('chem-calculator',Science.t('chem-calculator')));h.append(links);}if(['support-1','support-2'].includes(page)){const h=$('support-page');h.querySelector('.v1900-related')?.remove();h.querySelector('.support-body').after(v1900LinkStrip(['medical-help','disaster-guide']));}if(page==='feedback')v1900Feedback();if(activeLocale()==='zh-Hant')translateTraditionalDOM($('main'));};
