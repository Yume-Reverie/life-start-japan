'use strict';
const Science=(()=>{
 const M=ScienceModel;
 const routes=['periodic-table','chem-dictionary','chem-calculator','math-formulas','subject-terms'];
 const copy={
  title:'中日英数理学习|日中英の数学・理科|STEM in Chinese, Japanese & English|중일영 수학·과학|Toán và khoa học Trung–Nhật–Anh|တရုတ် ဂျပန် အင်္ဂလိပ် သင်္ချာနှင့် သိပ္ပံ',
  en:'英语|英語|English|영어|Tiếng Anh|အင်္ဂလိပ်',
  categories:'全部分类|全分野|All topics|전체 분야|Mọi chủ đề|ကဏ္ဍအားလုံး',
  level:'推荐学段|学習段階の目安|Suggested level|권장 단계|Cấp học tham khảo|လေ့လာမှုအဆင့်',
  levels:'全部学段|全段階|All levels|전체 단계|Mọi cấp học|အဆင့်အားလုံး',
  junior:'初中|中学|Junior high|중학교|THCS|အလယ်တန်း',
  senior:'高中|高校|High school|고등학교|THPT|အထက်တန်း',
  college:'大学|大学|University|대학교|Đại học|တက္ကသိုလ်',
  clear:'清除筛选|条件をクリア|Clear filters|필터 초기화|Bỏ bộ lọc|စစ်ထုတ်မှု ရှင်းရန်',
  hint:'学段仅供参考，各地教材的学习顺序可能不同。|学習段階は目安です。教材により学ぶ順序は異なります。|Levels are a guide. Textbooks may cover topics in a different order.|학습 단계는 참고용이며 교재마다 순서가 다릅니다.|Cấp học chỉ để tham khảo, thứ tự tùy giáo trình.|သင်ယူမှုအဆင့်သည် ကိုးကားရန်သာ ဖြစ်သည်။',
  'periodic-table':'元素周期表|元素周期表|Periodic table|주기율표|Bảng tuần hoàn|ဒြပ်စင်ဇယား',
  'chem-dictionary':'化学辞典|化学辞典|Chemistry dictionary|화학 사전|Từ điển hóa học|ဓာတုဗေဒအဘိဓာန်',
  'chem-calculator':'化学计算|化学計算|Chemistry calculator|화학 계산|Tính hóa học|ဓာတုတွက်ချက်မှု',
  'math-formulas':'数学公式|数学の公式|Math formulas|수학 공식|Công thức toán|သင်္ချာပုံသေနည်း',
  'subject-terms':'学科术语|教科の用語|Subject terms|교과 용어|Thuật ngữ môn học|ဘာသာရပ်ဝေါဟာရ',
  search:'搜索名称、读音或符号|名前・読み・記号で検索|Search names, readings or symbols|이름·발음·기호 검색|Tìm tên, cách đọc, ký hiệu|အမည် အသံထွက် သင်္ကေတ ရှာရန်',
  all:'全部|すべて|All|전체|Tất cả|အားလုံး',
  group:'族|族|Group|족|Nhóm|အုပ်စု',
  period:'周期|周期|Period|주기|Chu kỳ|အလှည့်',
  weight:'标准原子量（简表）|標準原子量（簡略値）|Abridged atomic weight|간략 표준 원자량|Nguyên tử khối rút gọn|အက်တမ်အလေးချိန်',
  noWeight:'无标准原子量|標準原子量なし|No standard atomic weight|표준 원자량 없음|Không có nguyên tử khối chuẩn|စံအလေးချိန် မရှိပါ',
  list:'列表|リスト|List|목록|Danh sách|စာရင်း',
  swipe:'左右滑动查看完整周期表|左右にスクロールして全体を表示|Scroll sideways to see all 18 groups|좌우로 밀어 전체 보기|Vuốt ngang để xem đủ 18 nhóm|အုပ်စုအားလုံးကြည့်ရန် ဘေးသို့ဆွဲပါ',
  table:'周期表|周期表|Table|표|Bảng|ဇယား',
  none:'没有匹配项，请换个关键词|別の語で検索してください|No matches. Try another term.|검색 결과 없음|Không có kết quả|မတွေ့ပါ',
  zh:'中文|中国語|Chinese|중국어|Tiếng Trung|တရုတ်',
  ja:'日语|日本語|Japanese|일본어|Tiếng Nhật|ဂျပန်',
  read:'日语读法|日本語の読み方|Japanese reading|일본어 읽기|Cách đọc tiếng Nhật|ဂျပန်အသံထွက်',
  listen:'听日语|日本語を聞く|Listen in Japanese|일본어 듣기|Nghe tiếng Nhật|ဂျပန်အသံ နားထောင်ရန်',
  silent:'设备没有可用的日语语音|日本語音声を利用できません|Japanese voice unavailable|일본어 음성 없음|Không có giọng Nhật|ဂျပန်အသံ မရပါ',
  calc:'计算摩尔质量|モル質量を計算|Calculate molar mass|몰 질량 계산|Tính khối lượng mol|မိုးလ်ဒြပ်ထု တွက်ရန်',
  formula:'化学式|化学式|Formula|화학식|Công thức|ဓာတုဖော်မြူလာ',
  mass:'摩尔质量|モル質量|Molar mass|몰 질량|Khối lượng mol|မိုးလ်ဒြပ်ထု',
  syntax:'请检查化学式的大小写、下标和括号。结晶水用 · 连接。|大文字・小文字、添字、括弧を確認し、結晶水には · を使ってください。|Check case, subscripts and brackets. Use · for hydrates.|대소문자, 아래 첨자, 괄호를 확인하세요. 수화물은 · 사용|Kiểm tra chữ hoa, chỉ số và ngoặc. Dùng · cho muối ngậm nước.|စာလုံးနှင့် ကွင်းကို စစ်ပါ။ ရေမော်လီကျူးအတွက် · သုံးပါ။',
  unknown:'未知元素|未知の元素|Unknown element|알 수 없는 원소|Nguyên tố không rõ|မသိသော ဒြပ်စင်',
  missing:'缺少标准原子量，无法计算|標準原子量がないため計算できません|No standard weight available for calculation|표준 원자량이 없어 계산 불가|Thiếu nguyên tử khối chuẩn|စံအလေးချိန်မရှိ၍ မတွက်နိုင်ပါ',
  convert:'质量与物质的量换算|質量と物質量の換算|Mass and amount|질량과 물질량|Khối lượng và số mol|ဒြပ်ထုနှင့် မိုးလ်',
  qty:'已知量|既知の量|Known value|입력값|Giá trị đã biết|သိပြီးတန်ဖိုး',
  vol:'溶液总体积（mL，选填）|溶液の全体積（mL・任意）|Total solution volume (mL, optional)|용액 전체 부피 (mL, 선택)|Thể tích dung dịch (mL, tùy chọn)|ပျော်ရည်ထုထည် (mL)',
  conc:'物质的量浓度|モル濃度|Molarity|몰 농도|Nồng độ mol|မိုးလ်ပြင်းအား',
  invalid:'数值须非负，体积须大于零|値は0以上、体積は0より大きくしてください|Use a nonnegative quantity and a positive volume|0 이상 값과 양의 부피 입력|Giá trị không âm, thể tích dương|ပမာဏ အနုတ်မဖြစ်ရ၊ ထုထည် သုညထက်ကြီးရမည်',
  composition:'元素质量占比|元素の質量百分率|Mass composition|질량 백분율|Thành phần khối lượng|ဒြပ်ထုရာခိုင်နှုန်း',
  note:'按简表原子量估算。只解析单个中性化学式，不判断物质是否存在。|簡略値による概算です。中性の化学式1つを解析し、物質の実在性は判定しません。|Approximate weights. One neutral formula at a time. Does not verify chemical existence.|간략값 기준이며 중성 화학식 하나만 분석합니다. 물질의 존재는 확인하지 않습니다.|Ước tính cho một công thức trung hòa, không xác nhận chất tồn tại.|လျှပ်စစ်ဓာတ်မဲ့ ဖော်မြူလာတစ်ခုအတွက် ခန့်မှန်းတန်ဖိုး ဖြစ်သည်။',
  more:'显示更多|もっと見る|Show more|더 보기|Xem thêm|ထပ်ကြည့်ရန်',
  sources:'参考资料|参考資料|References|참고 자료|Tài liệu|ကိုးကား',
  family:'分类|分類|Category|분류|Phân loại|အမျိုးအစား'
 };
 const t=k=>v26L(copy[k]);
 V1700_TX.science=copy.title.split('|');
 V1700_LANG.push([routes[0],'science','study']);
 for(const id of routes)V15_ROUTES.push([id,...copy[id].split('|').slice(0,3)]);
 const groups=[
  ['单质','単体','Elements','홑원소 물질','Đơn chất','ဒြပ်စင်'],['氧化物等','酸化物など','Oxides & related','산화물 등','Oxit và khác','အောက်ဆိုဒ်'],['酸与碱','酸と塩基','Acids & bases','산·염기','Axit và bazơ','အက်ဆစ်နှင့် ဘေ့စ်'],['盐类','塩類','Salts','염','Muối','ဆား'],['有机物','有機物','Organic','유기물','Hữu cơ','အော်ဂဲနစ်'],
  ['数与运算','数と計算','Arithmetic','산술','Số học','ဂဏန်း'],['代数','代数','Algebra','대수','Đại số','အက္ခရာသင်္ချာ'],['几何','図形','Geometry','기하','Hình học','ဂျီသြမေတြီ'],['函数与数列','関数と数列','Functions & sequences','함수·수열','Hàm và dãy','ဖန်ရှင်နှင့် ကိန်းစဉ်'],['微积分','微積分','Calculus','미적분','Giải tích','ကဲကုလ'],
  ['向量与线性代数','ベクトルと線形代数','Vectors & linear algebra','벡터와 선형대수','Vectơ và đại số tuyến tính','ဗက်တာနှင့် လီနီယာအက္ခရာသင်္ချာ'],
  ['概率与统计','確率と統計','Probability & statistics','확률과 통계','Xác suất và thống kê','ဖြစ်တန်စွမ်းနှင့် စာရင်းအင်း'],
  ['数学','数学','Math','수학','Toán','သင်္ချာ'],['化学','化学','Chemistry','화학','Hóa học','ဓာတုဗေဒ'],['物理','物理','Physics','물리','Vật lý','ရူပဗေဒ'],['生物','生物','Biology','생물','Sinh học','ဇီဝဗေဒ'],['地学','地学','Earth science','지구과학','Khoa học Trái Đất','ကမ္ဘာသိပ္ပံ'],['课堂与考试','授業と試験','Class & exams','수업·시험','Lớp và thi','အတန်းနှင့်စာမေးပွဲ']
 ];
 const state={z:8,formula:'H2O',value:'18',unit:'g',volume:'',list:null,queries:{},filter:{},levels:{}};
 const btn=(label,fn,cls='s-action')=>v15Btn(label,fn,cls);
 const node=(tag,cls,...kids)=>{const n=el(tag,cls);n.append(...kids);return n};
 const cn=str=>activeLocale()==='zh-Hant'?traditional(str):str;
 const jp=(s,tag='span')=>{const n=el(tag,'s-ja',s);n.lang='ja';n.translate=false;return n};
 const fmt=x=>Number(x.toPrecision(7)).toString();
 function sound(text){
   const b=btn('','', 's-voice');
   b.title=t('listen');b.setAttribute('aria-label',b.title+' · '+text);b.append(V27.icon('sound'));
   b.onclick=()=>{
     const voice=window.speechSynthesis?.getVoices().find(v=>/^ja\b/i.test(v.lang));
     const status=b.closest('.science').querySelector('.s-status');
     status.textContent='';
     const failed=()=>{status.textContent=t('silent');b.title=t('silent')};
     if(!window.speechSynthesis||!voice&&speechSynthesis.getVoices().length)return failed();
     speechSynthesis.cancel();
     const utterance=new SpeechSynthesisUtterance(text);utterance.lang='ja-JP';utterance.rate=.86;
     if(voice)utterance.voice=voice;
     utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))failed()};
     speechSynthesis.speak(utterance);
   };
   return b;
 }
 function input(label,value,mode='search'){
   const n=el('input');n.type=mode;n.value=value;n.placeholder=label;n.setAttribute('aria-label',label);
   n.autocomplete='off';n.spellcheck=false;return n;
 }
 function calcLink(formula){
   const a=v15A(routes[2],t('calc')+' →');
   a.onclick=()=>{state.formula=formula};
   return a;
 }
 function toolbar(root,id,options,draw){
   const query=input(t('search'),state.queries[id]||''),bar=el('div','s-bar'),filter=el('select');
   filter.setAttribute('aria-label',t('family'));
   filter.add(new Option(t('all'),''));
   for(const [key,label] of options)filter.add(new Option(label,key));
   filter.value=state.filter[id]??'';
   const count=el('span','s-count');count.setAttribute('role','status');
   bar.append(query,filter,count);root.append(bar);
   function update(){
     state.queries[id]=query.value;state.filter[id]=filter.value;
     count.textContent=draw(M.norm(query.value.trim()),filter.value);
   }
   query.oninput=filter.onchange=update;
   return {bar,update,query,filter};
 }
 function periodic(root){
   const detail=el('section','s-detail'),box=el('div','s-grid-box');
   detail.setAttribute('aria-live','polite');
   const ui=toolbar(root,page,['s','p','d','f'].map(x=>[x,x]),draw);
   const narrow=matchMedia('(max-width:760px)');
   const asList=()=>state.list??narrow.matches;
   let compact=narrow.matches;
   const size=new ResizeObserver(()=>{
     if(!root.isConnected){size.disconnect();return;}
     if(compact!==narrow.matches){
       compact=narrow.matches;
       ui.update();
     }
   });
   size.observe(root);
   const toggle=btn('',()=>{state.list=!asList();ui.update()});
   ui.bar.append(toggle);
   const hint=el('small','s-hint','↔ '+t('swipe'));root.append(detail,hint,box);
   function draw(q,filter){
     const rows=M.elements.filter(e=>(!filter||e.block===filter)&&(!q||
       [e.symbol,e.zh,e.tw,e.en,e.ja,e.reading,e.py,...(e.symbol==='Pt'?['プラチナ']:[])].some(s=>M.norm(s).includes(q))||String(e.z)===q));
     const list=asList()||!!q||!!filter;
     const inline=list&&narrow.matches;
     if(detail.parentNode!==root)hint.before(detail);
     hint.hidden=list;toggle.hidden=!!q||!!filter;toggle.textContent=t(list?'table':'list');
     box.className=list?'s-grid-box':'s-grid-box s-scroll';box.replaceChildren();
     detail.hidden=!rows.length;
     if(!rows.length){box.append(el('p','',t('none')));return '0 / 118'}
     const grid=el('div',list?'s-list':'s-grid');
     box.append(grid);
     if(!list){
       box.tabIndex=0;box.setAttribute('role','region');box.setAttribute('aria-label',t(page));
       for(let i=1;i<=18;i++)grid.append(el('span','s-axis',i));
       for(const [row,label] of [[6,'57–71'],[7,'89–103']]){
         const stub=el('span','s-series',label);stub.style.gridArea=(row+1)+' / 3';grid.append(stub);
       }
       const legend=el('div','s-key');
       for(const block of 'spdf'){
         const part=el('span','',block);part.dataset.block=block;legend.append(part);
       }
       grid.append(legend);
     }else{box.removeAttribute('tabindex');box.removeAttribute('role');box.removeAttribute('aria-label')}
     const chinese=e=>activeLocale()==='zh-Hant'?e.tw:e.zh;
     function select(e,button){
       const collapse=inline&&button&&button.nextElementSibling===detail;
       if(collapse){
         detail.remove();
         detail.hidden=true;
         button.setAttribute('aria-pressed','false');
         return;
       }
       state.z=e.z;
       for(const n of grid.querySelectorAll('button'))n.setAttribute('aria-pressed',String(n.value===String(e.z)));
       detail.dataset.block=e.block;
       const identity=node('div','s-identity',el('span','',e.z),el('strong','',e.symbol));
       const name=el('b','',chinese(e));name.translate=false;
       const py=el('span','',activeLocale()==='zh-Hant'&&e.tw!==e.zh?e.zh+' '+e.py:e.py);
       py.translate=false;
       const names=node('div','s-names',node('div','',name,py,el('span','',e.en)),
         node('div','',jp(e.ja,'b'),jp(e.reading),sound(e.reading)));
       const facts=node('div','s-facts',el('span','',t('period')+' '+e.period+'　'+(e.group?t('group')+' '+e.group+'　':'')+e.block),
         el('strong','',e.weight?t('weight')+'  '+e.weight:t('noWeight')));
       detail.replaceChildren(identity,names,facts);
       if(e.weight)detail.append(calcLink(e.symbol));
       detail.hidden=false;
       if(inline){
         const selected=button||grid.querySelector('[aria-pressed=true]');
         selected.after(detail);
         if(button){
           const top=button.getBoundingClientRect().top;
           if(top<80||detail.getBoundingClientRect().bottom>innerHeight-88){
             button.scrollIntoView({block:'start',behavior:'instant'});
           }
         }
       }else if(button&&detail.getBoundingClientRect().top<68)detail.scrollIntoView({block:'center'});
     }
     const exact=e=>[e.symbol,e.zh,e.tw,e.en,e.ja,e.reading,e.py,String(e.z)].some(s=>M.norm(s)===q);
     if(q)rows.sort((a,b)=>Number(exact(b))-Number(exact(a)));
     const periods=new Map();
     if(inline&&!q&&!filter){
       for(const number of new Set(rows.map(e=>e.period))){
         const group=el('details','s-period'),line=el('summary');
         const members=rows.filter(e=>e.period===number),first=members[0],last=members[members.length-1];
         line.append(el('b','',t('period')+' '+number),el('span','',first.symbol+' – '+last.symbol),el('small','',first.z+'–'+last.z));
         group.open=number===rows[0].period;
         group.append(line);
         grid.append(group);
         periods.set(number,group);
       }
     }
     for(const e of rows){
       const button=btn('',()=>select(e,button),'s-cell');
       button.dataset.block=e.block;button.value=e.z;
       button.setAttribute('aria-label',[e.z,e.symbol,chinese(e),e.ja].join(' '));
       button.title=[chinese(e),e.ja,e.en].join(' · ');
       if(!list)button.style.gridArea=(e.row+1)+' / '+e.col;
       button.append(el('small','',e.z),el('strong','',e.symbol));
       if(list){
         const ja=node('span','s-list-ja',jp(e.ja),jp(e.reading,'small'));
         button.append(node('span','s-list-zh',el('b','',chinese(e)),el('small','',e.en)),ja);
       }
       (periods.get(e.period)||grid).append(button);
     }
     if(inline&&!q){
       detail.hidden=true;
       for(const cell of grid.querySelectorAll('.s-cell'))cell.setAttribute('aria-pressed','false');
     }else select(q?rows[0]:rows.find(e=>e.z===state.z)||rows[0]);
     if(!list){
       const selected=grid.querySelector('[aria-pressed=true]');
       box.scrollLeft=selected.getBoundingClientRect().left-box.getBoundingClientRect().left+(selected.offsetWidth-box.clientWidth)/2;
     }
     return rows.length+' / 118';
   }
   ui.update();
 }
 // Stack fractions without relying on external fonts or a math renderer.
 const fractions=new Map([
   ['1/3',['','1','3']],
   ['S = ah / 2',['S =','ah','2']],
   ['S = (a + b)h / 2',['S =','(a + b)h','2']],
   ['V = 4πr³ / 3',['V =','4πr³','3']],
   ['Sₙ = n(a₁ + aₙ) / 2',['Sₙ =','n(a₁ + aₙ)','2']],
   ['x = (−b ± √(b² − 4ac)) / (2a)',['x =','−b ± √(b² − 4ac)','2a']]
 ]);
 function notation(f){
   const parts=fractions.get(f);
   if(!parts)return el('strong','',f);
   const [lhs,top,bottom]=parts;
   const result=node('strong','s-equation',lhs,node('span','s-frac',el('span','',top),el('span','',bottom)));
   result.setAttribute('aria-label',f);
   return result;
 }
 function dictionary(root){
   const chem=page===routes[1],math=page===routes[3];
   const data=chem?ScienceData.comp:math?ScienceData.math:ScienceData.terms;
   const cats=groups.slice(chem?0:math?5:12,chem?5:math?12:18).map(a=>v172L(a));
   const levels=['junior','senior','college'].map(t);
   const results=el('div','s-results');
   const ui=toolbar(root,page,cats.map((s,i)=>[String(i),s]),draw);
   const stage=el('select','s-stage');
   stage.setAttribute('aria-label',t('level'));
   stage.add(new Option(t('levels'),''));
   levels.forEach((label,i)=>stage.add(new Option(label,String(i))));
   stage.value=state.levels[page]??'';
   stage.onchange=()=>{state.levels[page]=stage.value;ui.update()};
   ui.filter.after(stage);
   ui.filter.options[0].textContent=t('categories');
   function clearFilters(){
     ui.filter.value=stage.value=ui.query.value=state.levels[page]='';
     ui.update();
     ui.query.focus();
   }
   const reset=btn(t('clear'),clearFilters,'s-reset');
   const guide=el('p','s-guide',t('hint'));
   root.append(node('div','s-caption',guide,reset),results);
   function normalize(s){
     const key=M.norm(s).replace(/[’‘]/g,"'");
     if(chem)return key.replace(/[⋅・]/g,'·');
     if(!math)return key;
     return key.replace(/−/g,'-').replace(/\^/g,'').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/∣/g,'|');
   }
   const index=data.map(([cat,level,...fields])=>{
     const values=new Set(fields.map(normalize));
     values.add(normalize(traditional(fields[chem||math?1:0])));
     return {cat,level,fields,values:[...values]};
   });
   function line(label,title,reading){
     const n=node('div','s-line s-'+label,el('small','s-lang',t(label)),title);
     if(reading)n.append(reading);
     return n;
   }
   function card({cat,level,fields}){
     const item=el('article','s-row');
     const head=el('div','s-form');
     const [f,z,j,r,...notes]=fields;
     if(chem)head.append(el('strong','',M.typeset(f)));
     if(math)head.append(notation(f));
     head.append(el('small','',cats[cat]+' · '+levels[level]));
     const [zh,ja,kana,en,enReading]=chem?[z,j,r,notes[0]]:
       math?[z,j,notes[0],notes[1],notes[2]]:[f,z,j,r];
     const english=line('en',el('b','',en),enReading&&el('span','',enReading));
     english.lang='en';english.translate=false;
     const chinese=line('zh',el('b','',cn(zh)),math&&el('span','',cn(r)));
     const japanese=line('ja',jp(ja,'b'),jp(kana));
     const voice=sound(kana);
     voice.setAttribute('aria-label',voice.getAttribute('aria-label')+' · '+ja);
     item.append(head,chinese,japanese,english,voice);
     if(chem){
       const aliases=notes.slice(1);
       if(aliases.length)chinese.append(el('small','',aliases.map(cn).join(' · ')));
       head.append(calcLink(f));
     }
     return item;
   }
   function draw(query,filter){
     const q=normalize(query);
     const match=index.filter(({cat,level,values})=>
       (!filter||String(cat)===filter)&&(!stage.value||String(level)===stage.value)&&
       (!q||values.some(v=>v.includes(q))));
     if(q)match.sort((a,b)=>Number(b.values.includes(q))-Number(a.values.includes(q)));
     results.replaceChildren();
     reset.hidden=!match.length||!(filter||stage.value||q);
     if(!match.length)results.append(node('div','s-empty',el('p','',t('none')),btn(t('clear'),clearFilters)));
     let next=0;
     const more=btn(t('more'),()=>{const start=next;append();results.children[start]?.querySelector('button')?.focus()});
     function append(){
       more.remove();
       for(const entry of match.slice(next,next+24)){results.append(card(entry));next++}
       if(next<match.length)results.append(more);
     }
     append();return match.length+' / '+data.length;
   }
   ui.update();
 }
 function calculator(root){
   const form=el('section','s-calc'),formula=input('Ca(OH)2',state.formula,'text');
   formula.setAttribute('aria-label',t('formula'));formula.maxLength=180;formula.autocapitalize='off';
   const label=(title,field)=>node('label','',el('span','',title),field);
   const examples=el('div','s-examples'),result=el('div','s-mass'),parts=el('div','s-parts'),answer=el('div','s-answer');
   for(const s of ['H2O','NaCl','Ca(OH)2','CuSO4·5H2O']){
     examples.append(btn(M.typeset(s),()=>{formula.value=s;update()}));
   }
   const amount=input('1',state.value,'number'),volume=input('250',state.volume,'number'),unit=el('select');
   for(const n of [amount,volume]){n.min='0';n.step='any'}
   for(const u of ['g','mol'])unit.add(new Option(u,u));
   unit.value=state.unit;unit.setAttribute('aria-label','g / mol');
   result.setAttribute('role','status');answer.setAttribute('role','status');
   const panel=node('div','s-inputs',label(t('formula'),formula),examples,el('small','',t('note')));
   const convert=node('section','s-convert',el('h2','',t('convert')),
     node('div','s-fields',label(t('qty'),amount),unit,label(t('vol'),volume)),answer);
   form.append(panel,result);
   root.append(form,parts,convert);
   function update(){
     Object.assign(state,{formula:formula.value,value:amount.value,unit:unit.value,volume:volume.value});
     result.replaceChildren();parts.replaceChildren();answer.replaceChildren();convert.hidden=true;
     let analysis;
     try{analysis=M.analyze(formula.value)}
     catch(e){
       if(!e.reason)throw e;
       result.append(el('span','',t(e.reason)+(e.symbol?' · '+e.symbol:'')));return;
     }
     const {mass}=analysis;
     result.append(el('span','',analysis.formula+'　'+t('mass')),node('strong','',fmt(mass),el('small','',' g/mol')));
     parts.append(el('h2','',t('composition')));
     for(const p of analysis.parts){
       const ratio=p.subtotal/mass*100;
       const meter=el('span','s-meter'),fill=el('span');fill.style.width=ratio+'%';meter.append(fill);
       parts.append(node('div','s-part',el('b','',p.symbol),el('span','',p.count+' × '+p.weight+' = '+fmt(p.subtotal)),meter,el('b','',ratio.toFixed(2)+'%')));
     }
     convert.hidden=false;
     const res=M.convert(mass,amount.valueAsNumber,unit.value,volume.value||volume.validity.badInput?volume.valueAsNumber:null);
     if(!res){answer.textContent=t('invalid');return}
     answer.append(el('strong','',fmt(res.g)+' g = '+fmt(res.mol)+' mol'),
       el('span','',unit.value==='g'?'n = m / M':'m = n × M'));
     if(res.concentration!==null)answer.append(el('strong','',t('conc')+'　'+fmt(res.concentration)+' mol/L'),el('span','','c = n / V (L)'));
   }
   for(const n of [formula,amount,unit,volume])n.oninput=update;
   update();
 }
 function mount(root){
   const panel=el('div','science');panel.dataset.course=page;
   const tabs=el('nav','s-tabs');tabs.setAttribute('aria-label',t('title'));
   for(const r of routes){
     const a=v15A(r,t(r));if(page===r)a.setAttribute('aria-current','page');tabs.append(a);
   }
   const status=el('div','s-status');status.setAttribute('role','status');
   const title=el('div','lab-science');title.append(el('h1','',t('title')),v15A('discovery-lab',DiscoveryLab.label('discovery-lab')+' →'));
   panel.append(title,tabs,status);root.append(panel);
   if(page===routes[0])periodic(panel);
   else if(page===routes[2])calculator(panel);
   else dictionary(panel);
   const refs=node('details','s-refs',el('summary','',t('sources')));
   const links=page===routes[3]?[['OpenStax · Calculus','https://openstax.org/books/calculus-volume-2/pages/1-key-equations'],['Penn State · Binomial distribution','https://online.stat.psu.edu/stat414/Lesson10'],['OpenStax · College Algebra','https://openstax.org/books/college-algebra/pages/2-key-equations']]:
    page===routes[4]?[['文部科学省 · 高等学校学習指導要領解説','https://www.mext.go.jp/content/20250311-mxt_kyoiku02-100002620_05.pdf'],['多文化共生センター東京 · 中学理科学習用語集','https://tabunka.or.jp/project/rikayougosyu/']]:
    [['OpenStax · Chemical nomenclature','https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature'],['CIAAW · 2024','https://ciaaw.org/abridged-atomic-weights.htm'],['日本化学会 · 原子量表','https://www.chemistry.or.jp/know/atom_2025_nc.pdf'],['中国科学院 · 新元素','https://isl.cas.cn/kxcbn/kpwz/202306/t20230629_6798114.html'],['OpenStax · Chemistry','https://openstax.org/books/chemistry/pages/3-summary']];
   for(const [title,url] of links){const a=el('a','',title+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}
   panel.append(refs);
 }
 function keywords(route){
   switch(route){
     case routes[0]:return ['中日数理学习 化学 周期表 periodic elements',...ScienceData.elements.flat().filter(Boolean)];
     case routes[1]:return ['化合物 化学式 化學式',...ScienceData.comp.flatMap(row=>row.slice(2))];
     case routes[2]:return ['分子量 摩尔质量 モル質量 化学式 质量分数 物质的量 浓度 molar mass concentration'];
     case routes[3]:return ['公式 読み方 数学 算数',...ScienceData.math.flatMap(row=>row.slice(2))];
     default:return ['学科词汇 物理 数学 化学 生物 地学 术语',...ScienceData.terms.flatMap(row=>row.slice(2))];
   }
 }
 return {mount,routes,t,keywords};
})();
