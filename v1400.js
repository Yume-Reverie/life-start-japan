'use strict';
// Combined v1.13.0 / v1.14.0. Existing routes, guides and personal storage remain the source of truth.
const V1400_ROUTES=[['life-start','来日阶段导航','来日前後の生活ナビ','Life stages'],['life-check','日本生活快速诊断','3問の生活ナビ','Quick life check']];
V15_ROUTES.push(...V1400_ROUTES);
const V1400_TX={
 subtitle:['日本生活・学习・工作综合支援平台','日本での暮らし・学び・仕事を支える総合生活ナビ','A guide to living, learning and working in Japan','일본 생활·학습·취업 종합 지원 플랫폼','Nền tảng hỗ trợ cuộc sống, học tập và làm việc tại Nhật','ဂျပန်တွင် နေထိုင်မှု၊ ပညာသင်ယူမှုနှင့် အလုပ်အကိုင် လမ်းညွှန်'],
 dream:['开启新的生活，追寻自己的梦想。','新しい暮らしを始め、自分の夢を追いかけよう。','Start your life. Follow your dreams.','새로운 삶을 시작하고 꿈을 향해 나아가세요.','Bắt đầu cuộc sống mới, theo đuổi ước mơ của bạn.','ဘဝသစ်ကို စတင်ပြီး အိပ်မက်များကို လိုက်လံပါ။'],
 next:['从这里开始你的下一步','次の一歩を、ここから','Your next step starts here','다음 한 걸음, 여기서 시작','Bước tiếp theo bắt đầu từ đây','နောက်တစ်ဆင့်ကို ဤနေရာမှ စတင်ပါ'],
 steps:['来日前・抵达当天・首周・首月・长期生活','来日前・到着日・最初の1週間・1か月・長期生活','Before arrival, arrival day, first week, first month and long-term life','입국 전·도착일·첫 주·첫 달·장기 생활','Trước khi đến, ngày đến, tuần đầu, tháng đầu và lâu dài','မရောက်မီ၊ ရောက်သည့်နေ့၊ ပထမအပတ်၊ ပထမလနှင့် ရေရှည်နေထိုင်မှု'],
 need:['今天想解决什么问题？','何をお探しですか？','What do you need today?','오늘 무엇이 필요하신가요?','Hôm nay bạn cần gì?','ယနေ့ ဘာလိုအပ်ပါသလဲ။'],
 start:['来日阶段导航','来日前後の生活ナビ','Life stages','생활 단계 안내','Hướng dẫn theo giai đoạn','နေထိုင်မှု အဆင့်များ'],
 check:['三问生活诊断','3問の生活ナビ','Quick life check','세 가지 질문으로 생활 안내','Ba câu hỏi định hướng','မေးခွန်းသုံးခုဖြင့် လမ်းညွှန်'],
 personal:['我的生活','マイ生活','My life','내 생활','Cuộc sống của tôi','ကျွန်ုပ်၏ ဘဝ'],
 personaldesc:['待办、期限、工时、预算','予定・期限・勤務時間・予算','Tasks, dates, hours and budget','일정·기한·근무시간·예산','Việc cần làm, thời hạn, giờ làm và ngân sách','လုပ်စရာ၊ သတ်မှတ်ရက်၊ အလုပ်ချိန်နှင့် ဘတ်ဂျက်'],
 guidance:['生活指南','生活ガイド','Life guides','생활 가이드','Hướng dẫn cuộc sống','နေထိုင်မှု လမ်းညွှန်'],
 utilities:['实用工具','便利ツール','Useful tools','생활 도구','Công cụ hữu ích','အသုံးဝင် ကိရိယာများ'],
 more:['探索更多服务','さらに暮らしを知る','Explore more services','더 많은 서비스','Khám phá thêm dịch vụ','ဝန်ဆောင်မှုများ ထပ်မံရှာဖွေပါ'],
 role:['你的当前身份或情况','現在の立場・状況','Your current situation','현재 상황','Hoàn cảnh hiện tại','လက်ရှိ အခြေအနေ'],
 stage:['你目前处于哪个阶段？','今はどの段階ですか？','Which stage are you in?','현재 어느 단계인가요?','Bạn đang ở giai đoạn nào?','မည်သည့်အဆင့်တွင် ရှိပါသလဲ။'],
 priority:['当前最想解决的需求','今いちばん知りたいこと','Your main need','가장 필요한 정보','Nhu cầu chính','အဓိက လိုအပ်ချက်'],
 student:['留学生／准备留学','留学生・留学予定','Student / prospective student','유학생·유학 예정','Du học sinh / dự định du học','ကျောင်းသား / ပညာသင်ရန် စီစဉ်သူ'],
 worker:['工作／准备就业','就労中・就職予定','Worker / job seeker','취업 중·취업 예정','Người đi làm / tìm việc','အလုပ်လုပ်သူ / အလုပ်ရှာသူ'],
 family:['家庭／陪同家属','家族・帯同','Family / accompanying family','가족·동반 가족','Gia đình / người đi cùng','မိသားစု / လိုက်ပါသူ'],
 other:['其他／不确定','その他・未定','Other / unsure','기타·미정','Khác / chưa rõ','အခြား / မသေချာ'],
 all:['综合准备','全般的な準備','General preparation','종합 준비','Chuẩn bị tổng quát','အထွေထွေ ပြင်ဆင်မှု'],
 procedures:['行政与在留手续','行政・在留手続き','Residence & procedures','행정·체류 절차','Thủ tục hành chính và cư trú','နေထိုင်ခွင့်နှင့် လုပ်ထုံးလုပ်နည်း'],
 housing:['住房与搬家','住まい・引越し','Housing & moving','주거·이사','Nhà ở và chuyển nhà','အိမ်ရာနှင့် ပြောင်းရွှေ့မှု'],
 money:['银行、税金与生活费用','銀行・税金・生活費','Banking, taxes & costs','은행·세금·생활비','Ngân hàng, thuế và chi phí','ဘဏ်၊ အခွန်နှင့် အသုံးစရိတ်'],
 work:['工作与学习','仕事・学び','Work & study','일·학업','Việc làm và học tập','အလုပ်နှင့် ပညာသင်ယူမှု'],
 health:['医疗、防灾与求助','医療・防災・相談','Health, safety & support','의료·방재·상담','Y tế, an toàn và hỗ trợ','ကျန်းမာရေး၊ ဘေးကင်းရေးနှင့် အကူအညီ'],
 before:['来日前30天左右','来日前 約30日','About 30 days before arrival','입국 약 30일 전','Khoảng 30 ngày trước khi đến','မရောက်မီ ရက် ၃၀ ခန့်'],
 day:['抵达当天','到着日','Arrival day','도착일','Ngày đến','ရောက်သည့်နေ့'],
 week:['抵达后首周','来日後 最初の1週間','First week','입국 후 첫 주','Tuần đầu tiên','ပထမအပတ်'],
 month:['抵达后首月','来日後 最初の1か月','First month','입국 후 첫 달','Tháng đầu tiên','ပထမလ'],
 settled:['长期生活','長期の暮らし','Long-term life','장기 생활','Cuộc sống lâu dài','ရေရှည်နေထိုင်မှု'],
 anchor:['预计或实际抵达日（可选）','到着予定日・実際の到着日（任意）','Planned or actual arrival date (optional)','예정 또는 실제 도착일(선택)','Ngày đến dự kiến hoặc thực tế (không bắt buộc)','ရောက်မည့်နေ့ သို့မဟုတ် ရောက်ခဲ့သည့်နေ့ (ရွေးချယ်နိုင်)'],
 notice:['法定期限和在留条件以官方说明为准。','法定期限と在留条件は公式情報をご確認ください。','Check official deadlines and residence requirements.','법정 기한과 체류 요건은 공식 안내를 확인하세요.','Đối chiếu thời hạn và điều kiện lưu trú với nguồn chính thức.','သတ်မှတ်ရက်နှင့် နေထိုင်ခွင့်စည်းကမ်းကို တရားဝင်အချက်အလက်တွင် စစ်ဆေးပါ။'],
 result:['建议优先查看','優先して確認する項目','Suggested next steps','우선 확인할 항목','Việc nên ưu tiên','ဦးစားပေး စစ်ဆေးရန်'],
 generate:['查看我的建议','おすすめを見る','Show my suggestions','추천 보기','Xem gợi ý','အကြံပြုချက် ကြည့်ရန်'],
 add:['将选中事项加入我的生活','選んだ項目をマイ生活に追加','Add selected to My life','선택한 항목을 내 생활에 추가','Thêm mục đã chọn vào cuộc sống của tôi','ရွေးထားသော လုပ်စရာများ ထည့်ရန်'],
 noDate:['未设置提醒日','予定日未設定','No reminder date','알림 날짜 미설정','Chưa đặt ngày nhắc','သတိပေးရက် မသတ်မှတ်ရသေး'],
 added:['已加入我的生活','マイ生活に追加済み','Already in My life','내 생활에 추가됨','Đã thêm vào cuộc sống','ထည့်ပြီးသား'],
 completed:['路线图中已勾选','ロードマップでチェック済み','Checked in roadmap','로드맵에서 체크됨','Đã đánh dấu trong lộ trình','လမ်းညွှန်တွင် အမှတ်ခြစ်ပြီး'],
 openGuide:['查看相关指南','関連ガイドを見る','Open guide','관련 안내 보기','Xem hướng dẫn','လမ်းညွှန် ကြည့်ရန်'],
 reminder:['建议提醒日','予定日の目安','Suggested reminder','추천 알림 날짜','Ngày nhắc gợi ý','အကြံပြု သတိပေးရက်'],
 saved:['新增事项','追加した項目','Added tasks','추가 항목','Việc đã thêm','ထည့်ထားသော လုပ်စရာများ'],
 limit:['重复项会跳过；最多300项。','重複は除外。上限300件。','Duplicates skipped; limit 300.','중복 제외, 최대 300개.','Bỏ qua mục trùng; tối đa 300 mục.','ထပ်နေသည်ကို ကျော်မည်။ အများဆုံး ၃၀၀။'],
 failure:['浏览器保存失败，未新增事项。','保存できなかったため追加していません。','Storage failed; no tasks added.','저장 실패로 추가하지 않았습니다.','Lưu thất bại; chưa thêm việc.','သိမ်းဆည်းမှု မအောင်မြင်၍ မထည့်ပါ။'],
 related:['其他相关入口','関連する機能','Related services','관련 기능','Dịch vụ liên quan','ဆက်စပ် ဝန်ဆောင်မှုများ'],
 event:['已有搬家、毕业、就职等事件计划？','引越し・卒業・就職などの予定は？','Planning a move, graduation or new job?','이사·졸업·취업 계획이 있나요?','Bạn sắp chuyển nhà, tốt nghiệp hoặc đi làm?','အိမ်ပြောင်း၊ ဘွဲ့ရ သို့မဟုတ် အလုပ်အစီအစဉ် ရှိပါသလား။'],
 eventlink:['生活场景中心','生活場面ガイド','Life events','생활 상황 안내','Sự kiện cuộc sống','ဘဝ အဖြစ်အပျက်များ'],
 route:['原有路线图','従来のロードマップ','Existing roadmap','기존 로드맵','Lộ trình hiện có','ရှိပြီးသား လမ်းညွှန်'],
 explore:['开始探索','確認を始める','Get started','시작하기','Bắt đầu','စတင်ရန်']
};
const V1400_STAGES=[
 ['before',-30,['visa','housing','travel','school','rentcontract']],
 ['day',0,['card','housing','commute','health']],
 ['week',7,['address','insurance','pension','phone','school','electric','gas','water','rules']],
 ['month',30,['bank','mynumber','internet','payment','gakutoku','work','workcontract','hospital']],
 ['settled',null,['renew','tax','health','disaster','moving','exam','job','status','attendance','workcontract']]
];
const V1400_NEEDS=[
 ['procedures','admin','life-rights',['card','address','insurance','renew','mynumber']],
 ['housing','housing','housing-guide',['housing','rentcontract','moving','electric','gas','water']],
 ['money','tools','tools-budget',['rentcontract','housing','payment','bank','pension','tax']],
 ['work','work','career-job',['work','workcontract','exam','job','status']],
 ['health','help','support-2',['health','hospital','disaster']]
];
const V1400_ROLE={student:['school','gakutoku','work','attendance','exam','job','status'],worker:['workcontract','tax'],family:['health','insurance'],other:[]};
const V1400_STUDENT_ONLY=new Set(['school','gakutoku','work','attendance','exam','job','status']);
function v1400L(key){const row=V1400_TX[key];if(!row)return key;const l=activeLocale(),i=({zh:0,'zh-Hant':0,ja:1,en:2,ko:3,vi:4,my:5})[l]??2;return l==='zh-Hant'?traditional(row[0]):localizedEnglish(row[i],l);}
function v1400Recommendations(stage,role,need){
 const s=V1400_STAGES.find(x=>x[0]===stage);if(!s||!Object.hasOwn(V1400_ROLE,role))return [];
 const focus=V1400_NEEDS.find(x=>x[0]===need);
 const relevant=focus?focus[3].filter(id=>s[2].includes(id)):[];
 if(focus&&!relevant.length){
   const fallback={procedures:['visa','card','address'],housing:['rentcontract','housing'],money:['payment','bank'],work:['school','workcontract'],health:['health']};
   relevant.push(...fallback[need].filter(id=>role==='student'||!V1400_STUDENT_ONLY.has(id)).slice(0,1));
 }
 const roleIds=V1400_ROLE[role].filter(id=>s[2].includes(id));
 return [...new Set([...relevant,...roleIds,...s[2]])].filter(id=>(role==='student'||!V1400_STUDENT_ONLY.has(id))&&TASKS.some(t=>t.id===id));
}
function v1400Add(items){
 const original=v15State.tasks.slice(),keys=new Set(original.map(t=>t.id));let n=0;
 for(const item of items){const task=TASKS.find(t=>t.id===item.id);if((!task&&!['documents','bags','keys','transfers'].includes(item.id))||v15State.tasks.length>=300)continue;const id='journey-'+item.id;if(keys.has(id))continue;
  v15State.tasks.push({id,title:item.title.slice(0,160),date:v15Date(item.date)||'',done:false});keys.add(id);n++;
 }
 if(n&&!v15Save()){v15State.tasks=original;return -1;}return n;
}
function v1400Link(route,label,cls=''){const a=el('a',cls,label);a.href='#'+route;return a;}
function v1400Icon(id){return d2Icon(id);}
function v1400Home(){
 const root=$('v1400-home');if(!root)return;
 HomeVerses.render(activeLocale());
 const brand=el('div','v1400-brandline');brand.append(el('span','v1400-slogan','Start your life. Follow your dreams.'));
 if(activeLocale()!=='en')brand.append(el('span','v1400-dream',v1400L('dream')));
 if(['zh','zh-Hant'].includes(activeLocale())){const jp=el('span','v1400-jp',V1400_TX.subtitle[1]);jp.lang='ja';brand.append(jp);}
 const layout=el('div','v1400-home-grid'),feature=v1400Link('life-start','','v1400-feature');
 const featureText=el('div','v1400-feature-copy');featureText.append(el('span','v1400-kicker','LIFE JOURNEY'),el('h2','',v1400L('next')),el('p','',v1400L('steps')),el('span','v1400-cta',v1400L('explore')+' →'));feature.append(featureText);
 const art=el('div','v1400-feature-art');art.setAttribute('aria-hidden','true');art.innerHTML='<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg"><circle cx="172" cy="49" r="31" fill="currentColor" opacity=".18"/><path d="M-8 160C44 154 42 89 105 98S164 138 239 47" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 7" opacity=".7"/><path d="m136 79 29-25 30 25v44h-59z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M157 123V98h15v25M22 157l10-10 10 10-10 10zM229 39v16m-8-8h16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';feature.append(art);
 const list=el('section','v1400-needs');list.append(el('h2','',v1400L('need')));
 for(const [key,ico,route] of V1400_NEEDS){const a=v1400Link(route,'','v1400-need');a.append(v1400Icon(ico),el('span','',v1400L(key)),el('span','v1400-arrow','→'));list.append(a);}
 const bento=el('div','v1400-bento');
 for(const [route,ico,key,desc] of [['life-check','planner','check','checkdesc'],['my-life','home','personal','personaldesc'],['guide','guide','guidance',null],['tools','tools','utilities',null]]){
 const a=v1400Link(route,'','v1400-tile v1400-'+key);const copy=el('div');copy.append(el('h3','',v1400L(key)));if(desc)copy.append(el('p','',v1400L(desc)));a.append(v1400Icon(ico),copy,el('span','v1400-arrow','→'));bento.append(a);}
 layout.append(feature,list,bento);root.replaceChildren(brand,layout);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(root);
}
let v1400Stage='before',v1400Role='other',v1400Need='all',v1400Date='';
function v1400Select(label,keys,value){return v17Select(v1400L(label),keys.map(k=>[k,v1400L(k)]),value);}
function v1400Plan(root,diagnosis){
 const choices=new Map();
 const header=el('div','v1400-page-head');header.append(el('span','v1400-kicker',diagnosis?'LIFE CHECK':'LIFE JOURNEY'),el('h1','',v1400L(diagnosis?'check':'start')));root.append(header,el('p','v1400-note',v1400L('notice')));
 const form=el('form','v1400-form'),result=el('section','v1400-result'),[rw,role]=v1400Select('role',Object.keys(V1400_ROLE),v1400Role),[dw,date]=v15Field(v1400L('anchor'),'date',v1400Date);
 let stage=null,need=null;const stageButtons=el('div','v1400-stages');
 if(diagnosis){const [sw,si]=v1400Select('stage',V1400_STAGES.map(x=>x[0]),v1400Stage),[nw,ni]=v1400Select('priority',['all',...V1400_NEEDS.map(x=>x[0])],v1400Need);stage=si;need=ni;form.append(rw,sw,nw,dw);const submit=el('button','primary',v1400L('generate'));submit.type='submit';form.append(submit);}
 else{for(const [key] of V1400_STAGES){const b=el('button','v1400-stage',v1400L(key));b.type='button';b.dataset.stage=key;b.onclick=()=>{v1400Stage=key;draw();};stageButtons.append(b);}form.append(rw,dw);root.append(stageButtons);}
 if(diagnosis){
   for(const [i,label] of [...form.querySelectorAll('label')].slice(0,3).entries()){
     const number=el('b','check-number',String(i+1).padStart(2,'0'));
     number.setAttribute('aria-hidden','true');
     label.firstElementChild.prepend(number);
   }
 }
 result.classList.add('arrival-plan');
 root.append(form,result);
 const linkrow=el('div','v1400-related');if(diagnosis)linkrow.append(v15A('procedure-planner',V28.t('procedure-planner')+' →'));linkrow.append(el('p','muted',v1400L('event')),v1400Link('life-events',v1400L('eventlink'),'v15-link'),v1400Link('planner',v1700L('roadmap'),'v15-link'),v1400Link(diagnosis?'life-start':'life-check',v1400L(diagnosis?'start':'check'),'v15-link'));root.append(linkrow);
 function draw(){
  if(diagnosis)JourneySteps.diagnosed=true;
  v1400Role=role.value;v1400Date=v15Date(date.value)||'';if(stage)v1400Stage=stage.value;if(need)v1400Need=need.value;
  for(const b of stageButtons.children)b.setAttribute('aria-pressed',String(b.dataset.stage===v1400Stage));
  const s=V1400_STAGES.find(x=>x[0]===v1400Stage)||V1400_STAGES[0],ids=v1400Recommendations(s[0],v1400Role,diagnosis?v1400Need:'all'),rows=[];
  result.replaceChildren(el('h2','',v1400L('result')+' · '+v1400L(s[0])));
  const list=el('div','v1400-tasklist');
  const focus=diagnosis?v1400Need:'all';
  const context=JourneySteps.context(s[0],v1400Role,focus);
  // Dates affect reminders only. Keep explicit choices for each set of answers.
  const scenario=[s[0],v1400Role,focus].join('/');
  const previous=choices.get(scenario);
  result.append(context);
  const first=ids.find(id=>!state.done.has(id)&&!v15State.tasks.some(task=>task.id==='journey-'+id));
  const due=v1400Date&&s[1]!==null?(v15Shift(v1400Date,s[1])||''):'';

  for(const id of ids){const task=TASKS.find(t=>t.id===id),title=localTask(task),exists=v15State.tasks.some(t=>t.id==='journey-'+id),done=state.done.has(id);

   const row=el('div','v1400-task'),label=el('label'),c=el('input');c.type='checkbox';c.disabled=exists||done;c.checked=!c.disabled&&(previous?previous.has(id):id===first);label.append(c,el('span','',title));
   const details=el('div','v1400-task-main');details.append(label);
   if(exists||done||id===first)details.append(el('small','muted',done?v1400L('completed'):exists?v1400L('added'):JourneySteps.t('first')+(due?' · '+v1400L('reminder')+' '+due:'')));
   const guide=d2Action(id,true);guide.className='v1400-guide';guide.textContent=v1400L('openGuide')+' →';row.append(details,guide);list.append(row);rows.push({id,title,date:due,c});
  }
  result.append(list);
  const msg=el('p','v1400-status');msg.setAttribute('role','status');const save=v15Btn(v1400L('add'),()=>{const n=v1400Add(rows.filter(x=>x.c.checked&&!x.c.disabled));draw();const status=result.querySelector('.v1400-status');status.textContent=n<0?v1400L('failure'):v1400L('saved')+': '+n+' · '+v1400L('limit');},'primary');
  const selected=()=>rows.filter(x=>x.c.checked&&!x.c.disabled);
  const counter=el('output','check-count');
  const sync=(remember=true)=>{
   const picked=selected();
   if(remember)choices.set(scenario,new Set(picked.map(row=>row.id)));
   save.disabled=!picked.length;
   save.textContent=v1400L('add')+' · '+picked.length;
   counter.textContent=v26L('已选|選択済み|Selected|선택|Đã chọn|ရွေးထားသည်')+' '+picked.length+' / '+rows.filter(r=>!r.c.disabled).length;
  };
  list.onchange=()=>sync();sync(false);
  const toggle=v15Btn('',()=>{const on=rows.some(x=>!x.c.disabled&&!x.c.checked);for(const {c} of rows)if(!c.disabled)c.checked=on;sync();});
  const updateToggle=()=>toggle.textContent=JourneySteps.t(rows.some(x=>!x.c.disabled&&!x.c.checked)?'select':'clear');
  toggle.addEventListener('click',updateToggle);list.addEventListener('change',updateToggle);updateToggle();
  if(rows.some(x=>!x.c.disabled)){
   const selectRow=el('div','check-selection');
   selectRow.append(counter,toggle);result.insertBefore(selectRow,list);
  }
  const actions=el('div','v1400-actions');actions.append(save,v1400Link('my-life',v1400L('personal')+' →','v15-link'));result.append(actions,msg);
  if(diagnosis){const related=el('div','v1400-related');related.append(el('h3','',v1400L('related')));const chosen=V1400_NEEDS.find(x=>x[0]===v1400Need);if(chosen)related.append(v1400Link(chosen[2],v1400L(chosen[0]),'v15-link'));if(v1400Role==='family')related.append(v1400Link('family-school',v1400L('family'),'v15-link'));related.append(v1400Link('local-life',v15ItemLabel('local-life'),'v15-link'));result.append(related);}
  if(v1400Role==='student')linkrow.querySelector('a[href="#planner"]').onclick=()=>JourneySteps.handoff(s[0]);
  else linkrow.querySelector('a[href="#planner"]').onclick=null;
  if(activeLocale()==='zh-Hant')translateTraditionalDOM(result);
 }
 form.onsubmit=ev=>{ev.preventDefault();draw();result.tabIndex=-1;result.focus({preventScroll:true});result.scrollIntoView({block:'start'});};
 if(diagnosis)form.onchange=()=>{if(result.querySelector('.v1400-tasklist'))draw();};
 if(!diagnosis){role.onchange=date.onchange=draw;draw();}else if(JourneySteps.diagnosed)draw();
}
const v1400OldRender=v15Render;
v15Render=function(){v1400OldRender();const root=$('v15-page');if(!root)return;
 if(page==='life-start'||page==='life-check'){root.replaceChildren();v1400Plan(root,page==='life-check');}
 if(page==='my-life'){const box=el('section','v1400-dashboard');box.append(el('h2','',v1400L('next')),v1400Link('life-start',v1400L('start'),'v15-link'),v1400Link('life-check',v1400L('check'),'v15-link'));root.querySelector('.v15-metrics')?.after(box);}
};
const v1400OldChrome=renderReleaseChrome;
renderReleaseChrome=function(){v1400OldChrome();if(page==='home')v1400Home();if(activeLocale()==='zh-Hant'&&['home','life-start','life-check','my-life'].includes(page))translateTraditionalDOM($('main'));};
