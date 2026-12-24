'use strict';
const V28=(()=>{
  const P=ProcedurePlan,L=v26L;
  // Templates only suggest checkboxes. Never insert personal answers or deadlines.
  const presets=[
    ['arrival student','留学生初到日本|留学生の来日|Arriving as a student|유학생 입국|Du học sinh mới đến|ကျောင်းသားအဖြစ်ရောက်ခါစ'],
    ['permission','开始兼职|アルバイトを始める|Starting part-time work|아르바이트 시작|Bắt đầu làm thêm|အချိန်ပိုင်းအလုပ်စတင်'],
    ['schoolchange student','转学后核对手续|転校後の確認|Changing schools|전학 후 확인|Chuyển trường|ကျောင်းပြောင်း'],
    ['graduation employment','毕业后就职|卒業後に就職|Graduating into work|졸업 후 취업|Đi làm sau tốt nghiệp|ဘွဲ့ရပြီးအလုပ်ဝင်'],
    ['leaving employment','更换工作单位|転職する|Changing employers|이직|Chuyển việc|အလုပ်ပြောင်း'],
    ['leaving relief','离职后暂时待业|退職後の求職期間|Between jobs|퇴사 후 구직|Tạm nghỉ giữa hai việc|အလုပ်ရှာနေစဉ်'],
    ['moving deposit','跨区搬家与退房|転出と退去精算|Moving out and changing cities|퇴거 및 타지역 이사|Trả nhà và chuyển tỉnh thành|မြို့ပြောင်းပြီးအိမ်အပ်'],
    ['within deposit','同区换租|同じ市区町村で転居・退去|Switching rentals locally|관내 임대 주택 변경|Đổi nhà thuê cùng địa phương|တစ်မြို့ထဲအိမ်ငှားပြောင်း'],
    ['moving school child','带孩子跨区搬家|子どもと市区町村をまたぐ引越し|Moving cities with children|자녀와 타지역 이사|Chuyển thành phố cùng con|ကလေးနှင့်မြို့ပြောင်း'],
    ['arrival school child','带孩子来日就学|子どもの来日と就学|Arriving with school-age children|학령기 자녀와 입국|Đến Nhật cùng con đi học|ကျောင်းနေကလေးနှင့်လာရောက်'],
    ['employment leave','从国保转入单位医保|国保から勤務先の健康保険へ|Switching to employer insurance|직장 보험 전환|Chuyển sang bảo hiểm công ty|အလုပ်ရှင်အာမခံသို့ပြောင်း'],
    ['medical deduction','整理大额医疗支出|医療費が高額になったら|Reviewing high medical expenses|고액 의료비 정리|Tổng hợp chi phí y tế lớn|ဆေးကုန်ကျစရိတ်များစစ်ရန်'],
    ['assessment paid','准备住民税相关证明|住民税の証明を準備|Resident tax certificates|주민세 증명서 준비|Chứng nhận thuế cư trú|နေထိုင်ခွန်စာရွက်စာတမ်း'],
    ['withholding filing','报税前缺少源泉征收票|確定申告前に源泉徴収票が届かない|Missing a withholding slip before filing|신고 전 원천징수표 미수령|Thiếu phiếu khấu trừ khi khai thuế|အခွန်မတင်မီဖြတ်ပိုင်းပျောက်']
  ];
  const labels={
    quick:'按常见情况勾选（可再调整）|状況に合わせて項目を追加|Add suggested topics by situation|상황별 추천 항목 추가|Thêm mục theo tình huống|အခြေအနေအလိုက် ထည့်ရန်',
    'procedure-planner':'智能手续办理助手|手続きナビ|Personal procedure planner|맞춤형 절차 도우미|Trợ lý thủ tục|လုပ်ငန်းစဉ် အကူအညီ',
    'word-contrast':'中日同形异义词|日中同形異義語|Chinese & Japanese false friends|중일 동형이의어|Từ đồng hình khác nghĩa Trung–Nhật|တရုတ်နှင့်ဂျပန် အရေးတူ အဓိပ္ပာယ်ကွဲ စကားလုံးများ',
    reviewDate:'新增事项核对日（可逐项改期）|追加項目の確認日（個別に変更可）|Review date for extra topics (editable per step)|추가 항목 확인일(개별 변경 가능)|Ngày kiểm tra mục bổ sung (có thể đổi riêng)|ထပ်ထည့်သောအချက်များ စစ်မည့်ရက် (တစ်ခုချင်းပြင်နိုင်)',
    together:'汇总未完成计划的材料|進行中の持ち物をまとめる|Materials across active plans|진행 중인 계획의 준비물|Hồ sơ các kế hoạch đang làm|လက်ရှိအစီအစဉ်များအတွက် စာရွက်စာတမ်း',
    counter:'窗口日语卡片|窓口で見せる日本語|Show at the counter|창구용 일본어|Tiếng Nhật tại quầy|ကောင်တာပြရန် ဂျပန်စာ',
    topic:'选择具体手续|手続きを追加|Add specific topics|개별 업무 추가|Thêm thủ tục cụ thể|အကြောင်းအရာထပ်ထည့်ရန်',
    omit:'不适用|対象外|Not applicable|해당 없음|Không áp dụng|မသက်ဆိုင်ပါ',
    omitted:'已排除|対象外にした項目|Excluded|제외됨|Đã loại|ဖယ်ထားသည်',
    confirm:'请先核对|要確認|Check first|확인 필요|Cần xác nhận|အရင်စစ်ရန်',
    unlink:'排除此项会移除关联日程，继续吗？|連携した予定も削除しますか？|Exclude this step and remove its linked task?|연결 일정도 삭제할까요?|Loại mục và xóa lịch liên kết?|ဆက်စပ်ရက်ကိုပါ ဖျက်မလား။',
    pick:'最近，你的生活有哪些变化？|暮らしにどんな変化がありますか？|What’s changing in your life?|최근 어떤 변화가 있나요?|Bạn sắp có thay đổi gì?|ဘဝမှာ ဘာတွေ ပြောင်းလဲနေလဲ။',
    multi:'可多选。初到日本、跨区搬家和区内搬家三选一。|複数選択可。住所に関する項目は一つまで。|Choose all that apply, with at most one address change.|여러 개 선택 가능. 주소 변경은 하나만 선택하세요.|Chọn nhiều mục, tối đa một loại chuyển nhà.|အများအပြားရွေးနိုင်ပြီး လိပ်စာပြောင်းခြင်းတစ်မျိုးသာ ရွေးပါ။',
    area:'办理地区|手続きの地域|Municipality|신청 지역|Địa phương|ဒေသ',
    old:'原居住地|転出元|Previous municipality|이전 거주지|Nơi ở cũ|ယခင်နေရာ',
    dest:'新居住地|転入先|New municipality|새 거주지|Nơi ở mới|နေရာသစ်',
    pref:'都道府县|都道府県|Prefecture|도도부현|Tỉnh|စီရင်စု',
    city:'市区町村|市区町村|City or ward|시구정촌|Thành phố hoặc quận|မြို့နယ်',
    same:'新旧地区相同，请选区内搬家。|同じ自治体内の転居を選んでください。|Same municipality. Choose a local move.|같은 지역 내 이사를 선택하세요.|Hãy chọn chuyển trong cùng địa phương.|မြို့တူလျှင် မြို့တွင်းပြောင်းကို ရွေးပါ။',
    info:'补充个人情况|状況を確認|Your details|상황 확인|Thông tin của bạn|သင့်အချက်အလက်',
    privacy:'日期和地区可留空。计划仅保存在当前浏览器，导出备份会包含这些信息。|日付と地域は任意。このブラウザーと書き出したバックアップに保存されます。|Dates and locations are optional. Plans stay in this browser and in exported backups.|날짜와 지역은 선택 사항입니다. 이 브라우저와 내보낸 백업에만 저장됩니다.|Ngày và địa phương không bắt buộc. Chỉ lưu trong trình duyệt này và bản sao lưu đã xuất.|ရက်စွဲနှင့် ဒေသမဖြည့်လည်းရသည်။ ဤဘရောက်ဇာနှင့် ထုတ်ထားသည့် အရန်ဖိုင်တွင်သာ သိမ်းပါသည်။',
    startDate:'入职日|入社日|First workday|입사일|Ngày đi làm|အလုပ်စရက်',
    endDate:'离职日|退職日|Last workday|퇴사일|Ngày nghỉ việc|အလုပ်ထွက်ရက်',
    graduationDate:'毕业日|卒業日|Graduation date|졸업일|Ngày tốt nghiệp|ဘွဲ့ရရက်',
    arrivalDate:'入住日|住み始めた日|Move-in date|입주일|Ngày vào ở|အိမ်တက်ရက်',
    moveDate:'搬家日|引越し日|Moving date|이사일|Ngày chuyển nhà|အိမ်ပြောင်းရက်',
    status:'当前在留资格类别|現在の在留資格|Current residence category|현재 체류 자격|Tư cách lưu trú hiện tại|လက်ရှိနေထိုင်ခွင့်',
    student:'留学|留学|Student|유학|Du học|ကျောင်းသား',work:'工作类|就労系|Work-related|취업 계열|Lao động|အလုပ်',
    insurance:'当前医疗保险|現在の健康保険|Current health insurance|현재 건강보험|Bảo hiểm y tế hiện tại|လက်ရှိကျန်းမာရေးအာမခံ',
    public:'国民健康保险|国民健康保険|National health insurance|국민건강보험|Bảo hiểm y tế quốc dân|အမျိုးသားကျန်းမာရေးအာမခံ',
    company:'单位医保|勤務先の健康保険|Employer coverage|직장 건강보험|Bảo hiểm công ty|အလုပ်မှအာမခံ',
    dependent:'家属扶养|被扶養者|Dependent|피부양자|Người phụ thuộc|မှီခိုသူ',
    nextActivity:'接下来的安排|次の予定|What comes next?|이후 계획|Dự định tiếp theo|နောက်အစီအစဉ်',
    job:'入职或转职|就職・転職|Start or change jobs|취업·이직|Đi làm hoặc đổi việc|အလုပ်သစ်',
    study:'继续升学|進学|Further study|진학|Học tiếp|ဆက်လေ့လာ',
    seeking:'求职中|求職中|Job hunting|구직 중|Tìm việc|အလုပ်ရှာနေသည်',
    unknown:'暂不确定|未定・不明|Not sure yet|모름|Chưa rõ|မသေချာပါ',
    other:'其他|その他|Other|기타|Khác|အခြား',
    next:'下一步|次へ|Continue|다음|Tiếp theo|ဆက်ရန်',back:'上一步|戻る|Back|이전|Quay lại|နောက်သို့',
    make:'生成办理计划|プランを作成|Build plan|계획 생성|Lập kế hoạch|အစီအစဉ်ဖန်တီးရန်',
    edit:'修改情况|回答を変更|Edit answers|답변 수정|Sửa câu trả lời|အဖြေပြင်ရန်',
    save:'更新计划|更新する|Update plan|계획 수정|Cập nhật|ပြင်ဆင်ရန်',
    fresh:'新建计划|新規作成|New plan|새 계획|Kế hoạch mới|အစီအစဉ်အသစ်',
    all:'我的计划|プラン一覧|My plans|내 계획|Kế hoạch của tôi|အစီအစဉ်များ',
    actions:'办理事项|手続き|Steps|절차|Thủ tục|အဆင့်များ',
    pack:'材料清单|持ち物|Materials|준비물|Hồ sơ|ယူဆောင်ရန်',
    dates:'安排日程|日程を設定|Schedule|일정 설정|Lên lịch|ရက်သတ်မှတ်ရန်',
    place:'按窗口|窓口別|By office|창구별|Theo cơ quan|ရုံးအလိုက်',
    why:'关联场景|関連する状況|Relevant events|관련 상황|Tình huống liên quan|ဆက်စပ်အဖြစ်အပျက်',
    first:'建议先确认|先に確認|Check first|먼저 확인|Kiểm tra trước|အရင်စစ်ရန်',
    example:'新宿区的资料仅供参考，请核对实际办理地的要求。|新宿区の案内は一例です。手続き先の要件を確認してください。|Shinjuku is a local example. Verify your municipality’s requirements.|신주쿠구는 예시입니다. 실제 지역의 요건을 확인하세요.|Shinjuku là ví dụ. Hãy kiểm tra yêu cầu của địa phương bạn.|Shinjuku သည် ဥပမာဖြစ်သည်။ သက်ဆိုင်ရာဒေသတွင် စစ်ဆေးပါ။',
    check:'请逐项核对适用条件、期限和材料。日期为个人准备建议，具体要求以办理窗口最新说明为准。|対象・期限・書類を各窓口の最新情報で確認してください。表示日は準備の目安です。|Dates are planning suggestions. Check eligibility, deadlines and documents with each office.|날짜는 준비 권장일입니다. 자격, 기한, 서류는 해당 기관에서 확인하세요.|Ngày chỉ để chuẩn bị. Hãy xác nhận điều kiện, hạn và hồ sơ với từng cơ quan.|နေ့ရက်များသည် ပြင်ဆင်ရန် အကြံပြုချက်သာဖြစ်သည်။ အကျုံးဝင်မှု၊ နောက်ဆုံးရက်နှင့် စာရွက်စာတမ်းများကို ရုံးတွင်စစ်ပါ။',
    more:'完整指南与官方依据|ガイドと公式情報|Guide & official sources|안내와 공식 출처|Hướng dẫn và nguồn chính thức|လမ်းညွှန်နှင့် တရားဝင်ရင်းမြစ်',
    local:'自治体官网|自治体公式サイト|Municipal website|지자체 웹사이트|Trang địa phương|ဒေသဝဘ်ဆိုက်',
    fallback:'核对当地窗口|地域の窓口を確認|Find your local office|지역 창구 확인|Tra cứu cơ quan địa phương|ဒေသရုံးစစ်ရန်',
    count:'请按每项手续核对原件、复印件和份数。|原本・写し・部数は手続きごとに確認。|Check originals, copies and quantities for each step.|절차별 원본, 사본과 부수를 확인하세요.|Kiểm tra bản gốc, bản sao và số lượng cho từng mục.|မူရင်း၊ မိတ္တူနှင့် အရေအတွက်ကို တစ်ခုချင်းစစ်ပါ။',
    schedule:'勾选并加入本站日程|選んだ予定を保存|Save selected dates|선택한 일정 저장|Lưu lịch đã chọn|ရွေးထားသောရက်ကို သိမ်းရန်',
    hint:'准备事项建议提前 7 天，其余按事件日排列。可逐项改期。仅写入本站待办，不预约或推送。|事前準備は7日前、ほかは当日が目安。変更可。サイト内の予定のみで予約・通知はありません。|Suggested dates use a week’s lead for preparation and the event day otherwise. Edit as needed. Local tasks only, no bookings or push alerts.|준비는 7일 전, 나머지는 당일로 제안합니다. 변경 가능하며 예약이나 알림 없이 할 일만 저장됩니다.|Gợi ý trước 7 ngày để chuẩn bị, còn lại vào ngày sự kiện. Có thể đổi. Chỉ lưu việc, không đặt hẹn hoặc thông báo.|ပြင်ဆင်ရန် ၇ ရက်ကြို၊ အခြားကိစ္စများကို ထိုနေ့အဖြစ် အကြံပြုသည်။ ရက်ပြင်နိုင်သည်။ စက်တွင်သာသိမ်းပြီး ကြိုတင်မှာခြင်း၊ အသိပေးခြင်းမရှိပါ။',
    closed:'周末或节假日，先确认开放时间|休日のため開庁時間を確認|Weekend or holiday. Check opening hours.|휴일 운영 시간 확인|Cuối tuần hoặc ngày lễ, kiểm tra giờ mở cửa|ပိတ်ရက်ဖြစ်၍ ရုံးချိန်စစ်ပါ',
    calendar:'查看日程|カレンダー|Calendar|달력|Xem lịch|ပြက္ခဒိန်',
    remove:'删除计划和关联日程？|プランと連携した予定を削除しますか？|Delete plan and linked tasks?|계획과 연결된 일정을 삭제할까요?|Xóa kế hoạch và lịch liên kết?|အစီအစဉ်နှင့် ဆက်စပ်ရက်များဖျက်မလား။',
    update:'将重新生成事项，删除不再关联的日程。保留已有日程的日期，可在「安排日程」改期。|不要になった予定は削除し、残る予定の日付は維持します。日程画面で変更できます。|Obsolete linked tasks will be removed. Existing dates are kept until changed in Schedule.|불필요한 연결 일정을 삭제합니다. 기존 날짜는 일정에서 변경할 수 있습니다.|Xóa lịch không còn liên quan. Giữ ngày đã lưu đến khi bạn sửa trong Lên lịch.|မဆိုင်တော့သည့်ရက်များ ဖျက်မည်။ သိမ်းထားသည့်ရက်ကို ရက်သတ်မှတ်ရန်တွင် ပြင်နိုင်သည်။',
    archive:'归档|アーカイブ|Archive|보관|Lưu trữ|သိမ်းထားရန်',restore:'恢复|戻す|Restore|복원|Khôi phục|ပြန်ယူရန်',
    del:'删除|削除|Delete|삭제|Xóa|ဖျက်ရန်',print:'打印|印刷|Print|인쇄|In|ပုံနှိပ်',
    saved:'已保存到本机|端末に保存済み|Saved locally|기기에 저장됨|Đã lưu trên máy|စက်တွင်သိမ်းပြီး',
    fail:'保存失败，请检查浏览器存储。|保存できません。設定を確認してください。|Check browser storage. Save failed.|저장 실패. 저장 설정을 확인하세요.|Không lưu được. Kiểm tra bộ nhớ.|သိမ်းမရပါ။ သိုလှောင်မှု စစ်ပါ။',
    full:'已达上限，请先整理记录。|上限です。記録を整理してください。|Limit reached. Clear old records first.|한도 초과. 기록을 정리하세요.|Đã đầy, hãy dọn bớt.|မှတ်တမ်းပြည့်နေပါသည်။'
  };
  const t=k=>L(labels[k]||V27Plan.scenarios[k]);
  for(const id of ['procedure-planner','word-contrast']){
    V1700_TX[id]=labels[id].split('|');
    V15_ROUTES.push([id,...V1700_TX[id].slice(0,3)]);
  }
  V1700_J.splice(3,0,['procedure-planner','procedure-planner','guide']);
  V1700_LANG.push(['word-contrast','word-contrast','words']);
  const btn=(k,fn,cls)=>v15Btn(t(k),fn,cls);
  const link=(id,k)=>v15A(id,t(k)+' →');
  const row=(...children)=>{const box=el('div','pp-row');box.append(...children);return box;};
  const sceneName=k=>L(V27Plan.scenarios[k]);
  const name=p=>p.scenes.map(sceneName).join(' · ');
  const summary=p=>[p.answers.oldCity,p.answers.city].filter(Boolean).join(' → ');
  let current='',seed=null;
  function open(scene,pref,city){
    seed={scene,pref,city};current='';navigate('procedure-planner');
  }
  function progress(p,steps){
    steps=steps.filter(s=>!p.omitted.includes(s.id));
    const n=steps.filter(s=>P.complete(p,s.id)).length;
    return n+' / '+steps.length;
  }
  function dashboard(){
    const box=el('div','pp-mini');
    const entry=link('procedure-planner','procedure-planner');entry.onclick=()=>{current='';};box.append(entry);
    for(const p of v15State.plans.filter(p=>!p.archived).slice(0,3)){
      const a=v15A('procedure-planner',name(p)+'  ·  '+progress(p,P.build(p)));
      a.onclick=()=>{current=p.id;};box.append(a);
    }
    return box;
  }
  function mount(root){
    const main=el('div','pp'),content=el('div','pp-body'),notice=el('div','pp-notice');
    notice.setAttribute('role','status');
    const head=el('div','pp-head');
    head.append(V27.icon('guides'),el('h1','',t('procedure-planner')));
    main.append(head,notice,content);root.append(main);
    const begin=(...nodes)=>{
      notice.textContent='';content.replaceChildren(...nodes);
      const h=content.querySelector('h2');if(h&&main.isConnected){h.tabIndex=-1;h.focus({preventScroll:true});}
      if(main.isConnected&&main.getBoundingClientRect().top<0)main.scrollIntoView({block:'start'});
    };
    const plans=()=>v15State.plans;
    function write(p,tasks=v15State.tasks,remove=false){
      const old=plans(),orig=v15State.tasks;
      v15State.plans=remove?old.filter(x=>x.id!==p.id):old.some(x=>x.id===p.id)?old.map(x=>x.id===p.id?p:x):[p,...old];
      v15State.tasks=tasks;
      if(v15Save())return true;
      v15State.plans=old;v15State.tasks=orig;notice.textContent=t('fail');notice.scrollIntoView({block:'nearest'});return false;
    }
    function list(){
      current='';
      if(!plans().length)return start();
      const archive=el('details','pp-fold');archive.append(el('summary','',t('archive')));
      begin(row(el('h2','',t('all')),btn('fresh',()=>start(),'primary')));
      const active=plans().filter(p=>!p.archived);
      if(active.length)content.append(btn('together',()=>shared(active)));
      for(const p of plans()){
        const item=el('div','pp-list'),title=v15Btn(name(p),()=>show(p),'pp-open');
        const subtitle=[summary(p),...new Set(p.scenes.map(k=>p.answers[P.when[k]||'reviewDate']).filter(Boolean))].filter(Boolean).join(' · ');
        if(subtitle)title.append(el('small','muted',subtitle));
        const actions=row(btn(p.archived?'restore':'archive',()=>{if(write({...p,archived:!p.archived}))list();}),
          btn('del',()=>{if(confirm(t('remove'))&&write(p,v15State.tasks.filter(task=>!task.id.startsWith(p.id+'-')),true))list();}));
        item.append(title,el('strong','',progress(p,P.build(p))),actions);
        (p.archived?archive:content).append(item);
      }
      if(archive.children.length>1)content.append(archive);
    }
    function shared(active){
      begin(row(el('h2','',t('together')),btn('all',list),btn('print',()=>window.print())),el('p','muted',t('count')));
      const groups=new Map();
      for(const p of active){
        const steps=P.build(p).filter(s=>!p.omitted.includes(s.id)&&!P.complete(p,s.id));
        for(const m of P.packing(steps)){
          if(!groups.has(m.key))groups.set(m.key,[]);
          groups.get(m.key).push({p,m});
        }
      }
      const left=el('strong','');
      content.append(left);
      const checks=[];
      function refresh(){left.textContent=checks.filter(c=>c.checked).length+' / '+checks.length;}
      for(const uses of groups.values()){
        const {row:r,i}=uses[0].m,box=el('section','pp-material');
        const title=L(r.materials.map(items=>items[i]));
        box.append(el('h3','',title));
        for(const {p,m} of uses){
          const c=el('input'),line=el('label','pp-pack'),text=el('span','',name(p));
          text.append(el('small','muted',[summary(p),...m.uses.map(v26Name)].filter(Boolean).join(' · ')));
          c.type='checkbox';c.checked=p.packed.includes(m.key);checks.push(c);
          c.onchange=()=>{
            const packed=c.checked?[...p.packed,m.key]:p.packed.filter(k=>k!==m.key);
            if(write({...p,packed}))p.packed=packed;else c.checked=!c.checked;
            refresh();
          };
          line.append(c,text);box.append(line);
        }
        content.append(box);
      }
      refresh();
    }
    function start(preset){
      if(plans().length>=50){notice.textContent=t('full');return;}
      const pref=preset?.pref||v15State.smart.pref,city=preset?.city||v15State.smart.city;
      choose({id:'pl'+Date.now().toString(36),scenes:preset?[preset.scene]:[],answers:{pref,city},packed:[],done:[],dates:{},seeded:!!preset},true);
    }
    function choose(draft,fresh=false){
      const title=el('h2','',t('pick')),grid=el('div','pp-choices'),boxes=new Map();
      const next=btn('next',()=>details(draft,fresh),'primary');
      const topics=el('div','pp-topics'),groups=new Map();
      const drawer=el('details','pp-drawer'),caption=el('summary','');
      drawer.append(caption,topics);
      const [wrap,pick]=v17Select(t('quick'),[['',L('如：留学生初到日本|例：留学生の来日|e.g. Arriving as a student|예: 유학생 입국|Ví dụ: Du học sinh mới đến|ဥပမာ ကျောင်းသားအဖြစ်ရောက်ခါစ')],...presets.map(([keys,title])=>[keys,L(title)])],'');
      const selection=el('span','v111-sr');selection.setAttribute('role','status');wrap.append(selection);
      pick.name='scenarioPreset';
      pick.onchange=()=>{
        if(!pick.value)return;
        for(const k of pick.value.split(' ')){
          const c=boxes.get(k);c.checked=true;c.onchange();
        }
        pick.value='';
        selection.textContent=next.textContent+' · '+draft.scenes.map(sceneName).join(' / ');
      };
      const icons={address:'home',status:'card',work:'work',family:'family',pension:'wallet',tax:'wallet',proof:'book',health:'health'};
      function mark(){
        for(const [g,container] of groups){
          const count=container.querySelectorAll('input:checked').length;
          container.firstChild.textContent=v26Group(g)+(count?' · '+count:'');
        }
        selection.textContent='';
        const selected=draft.scenes.filter(k=>P.extra[k]);
        caption.textContent=t('topic')+' · '+(selected.length?selected.map(sceneName).join(' / '):Object.keys(P.extra).length);
        next.disabled=!draft.scenes.length;
        next.textContent=t('next')+(next.disabled?'':' · '+draft.scenes.length);
      }
      for(const [i,k] of P.events.entries()){
        const label=el('label','pp-option'),box=el('input');
        box.type='checkbox';box.value=k;box.checked=draft.scenes.includes(k);
        const group=P.extra[k]&&V26Index.rows.find(r=>r.id===k).group;
        label.append(V27.icon(group?icons[group]:['city','exit','office','study','card','work'][i]),el('span','',sceneName(k)),box);
        boxes.set(k,box);
        if(!group)grid.append(label);
        else{
          if(!groups.has(group)){
            const d=el('details','pp-topic');d.append(el('summary',''),el('div','pp-specific'));
            groups.set(group,d);topics.append(d);
          }
          const d=groups.get(group);d.lastChild.append(label);if(box.checked)d.open=true;
        }
        box.onchange=()=>{
          if(box.checked&&P.exclusive.includes(k))for(const x of P.exclusive)if(x!==k)boxes.get(x).checked=false;
          draft.scenes=P.events.filter(x=>boxes.get(x).checked);mark();
        };
      }
      mark();
      const actions=row(next);
      if(plans().length)actions.prepend(btn('all',list));
      begin(title,el('p','muted',t('multi')),wrap,grid,drawer,actions);
    }
    function details(draft,fresh){
      const a=draft.answers,form=el('form','pp-form'),questions=P.questions(draft.scenes),fields=el('div','pp-fields');
      const controls=new Map();
      function addArea(old){
        const area=el('fieldset','pp-fields'),pk=old?'oldPref':'pref',ck=old?'oldCity':'city';
        const [pw,ps]=v17Select(t('pref'),v110PrefOptions(),a[pk]);ps.name=pk;
        const [cw,cs]=v17Select(t('city'),[['','—']],'');cs.name=ck;
        function cities(value){
          cs.replaceChildren(new Option('—',''));
          const names=new Set([...(globalThis.LSJ_MUNICIPALITIES?.[ps.value]||[]),...Object.keys(V17_CITY_HOME).filter(k=>k.startsWith(ps.value+'|')).map(k=>k.split('|')[1]),...V27Index.rows.filter(r=>r.pref===ps.value).map(r=>r.city)]);
          for(const city of [...names].sort((x,y)=>x.localeCompare(y,'ja')))cs.add(new Option(city,city));
          cs.value=names.has(value)?value:'';cs.disabled=!ps.value;
        }
        ps.onchange=()=>cities('');cities(a[ck]);controls.set(pk,ps);controls.set(ck,cs);
        area.append(el('legend','',t(old?'old':questions.includes('destinationArea')?'dest':'area')),pw,cw);form.append(area);
      }
      if(questions.includes('previousArea')){
        if(fresh&&a.oldPref===undefined&&!draft.seeded){a.oldPref=a.pref;a.oldCity=a.city;a.pref='';a.city='';}
        addArea(true);
      }
      addArea(false);
      for(const k of questions.filter(k=>!k.endsWith('Area'))){
        const select=P.options[k];
        const [w,input]=select?v17Select(t(k),select.map(x=>[x,t(x)]),a[k]):v15Field(t(k),'date',a[k]||'');
        input.name=k;
        if(!select){input.min='1900-01-01';input.max='9998-12-31';}
        if(k==='nextActivity'&&draft.scenes.includes('employment')){input.value='job';input.disabled=true;}
        controls.set(k,input);fields.append(w);
      }
      const read=()=>Object.fromEntries([...controls].map(([k,v])=>[k,v.value]));
      const submit=btn(fresh?'make':'save',null,'primary');submit.type='submit';
      form.append(fields,row(btn('back',()=>choose({...draft,answers:read()},fresh)),submit));
      form.onsubmit=e=>{
        e.preventDefault();
        const answers=read();
        const municipality=(pref,city)=>V27Plan.area(pref,city)?.code||pref+'|'+city.replace(/^(.+?市).+区$/,'$1');
        if(answers.oldCity&&answers.city&&municipality(answers.oldPref,answers.oldCity)===municipality(answers.pref,answers.city)){
          notice.textContent=t('same');controls.get('city').focus();return;
        }
        const [p]=P.normalize([{...draft,answers}]);
        const steps=P.build(p),keys=steps.map(s=>s.id),materials=P.packing(steps.filter(s=>!p.omitted.includes(s.id)));
        p.omitted=p.omitted.filter(k=>keys.includes(k));
        p.done=keys.filter(k=>P.complete(p,k));p.packed=p.packed.filter(k=>materials.some(m=>m.key===k));
        p.dates=Object.fromEntries(Object.entries(p.dates).filter(([key])=>keys.includes(key)));
        const related=task=>task.id.startsWith(p.id+'-');
        if(!fresh&&v15State.tasks.some(related)&&!confirm(t('update')))return;
        const tasks=v15State.tasks.filter(task=>!related(task)||keys.some(k=>task.id===P.taskId(p,k)));
        if(write(p,tasks))show(p);
      };
      begin(el('h2','',t('info')),el('p','muted',t('privacy')),form);
    }
    function show(p,view='actions'){
      current=p.id;
      const day=s=>P.linked(p,s.id)?.date||s.date;
      const all=P.build(p),steps=P.ordered(all.filter(s=>!p.omitted.includes(s.id)),day);
      const materials=P.packing(steps),body=el('div','pp-panel');
      function exclude(k,omit){
        const omitted=omit?[...p.omitted,k]:p.omitted.filter(id=>id!==k);
        const tasks=v15State.tasks.filter(task=>!omit||task.id!==P.taskId(p,k));
        if(tasks.length<v15State.tasks.length&&!confirm(t('unlink')))return;
        const keep=P.packing(all.filter(s=>!omitted.includes(s.id))).map(m=>m.key);
        const next={...p,omitted,packed:p.packed.filter(key=>keep.includes(key)),done:p.done.filter(id=>!omitted.includes(id))};
        if(write(next,tasks))show(next,view);
      }
      const hints=new Map();
      const score=el('strong',''),meter=el('progress'),stats=el('div','pp-stats');
      score.setAttribute('aria-live','polite');
      meter.max=steps.length||1;meter.setAttribute('aria-label',t('actions'));stats.append(score,meter);
      function refresh(){
        for(const [h,id] of hints)h.hidden=P.complete(p,id);
        score.textContent=progress(p,steps);meter.value=steps.filter(s=>P.complete(p,s.id)).length;
      }
      refresh();
      const tabs=el('div','pp-tabs');
      for(const key of ['actions','pack','place','dates']){
        const b=btn(key,()=>{show(p,key);content.querySelector('[aria-pressed=true]').focus({preventScroll:true});},'secondary');
        b.setAttribute('aria-pressed',String(key===view));tabs.append(b);
      }
      const edit=btn('edit',()=>choose(structuredClone(p)));
      const top=row(btn('all',list),edit,btn('print',()=>window.print()));
      const sub=el('div','pp-summary'),text=el('div','');
      text.append(el('h2','',name(p)));
      if(summary(p))text.append(el('p','',summary(p)));
      sub.append(text,stats);
      begin(top,sub,el('p','muted',t('check')),tabs,body);
      const areaFor=s=>s.id==='moveout'?[p.answers.oldPref,p.answers.oldCity]:[p.answers.pref,p.answers.city];
      const office=s=>[L(v26Office[s.row.office]),...(['city','pension'].includes(s.row.office)?areaFor(s):[])].filter(Boolean).join(' ');
      function toggle(c,field,key){
        const values=c.checked?[...new Set([...p[field],key])]:p[field].filter(x=>x!==key);
        const tasks=field==='done'?v15State.tasks.map(x=>x.id===P.taskId(p,key)?{...x,done:c.checked}:x):v15State.tasks;
        if(!write({...p,[field]:values},tasks)){c.checked=!c.checked;return;}
        p[field]=values;refresh();
      }
      function stepCard(s){
        const r=s.row,box=el('div','pp-step'),fold=el('details',''),line=el('summary',''),check=el('input');
        box.dataset.step=s.id;check.type='checkbox';check.checked=P.complete(p,s.id);
        check.setAttribute('aria-label',L(r.title));check.onchange=()=>toggle(check,'done',s.id);
        const info=el('span','');
        info.append(el('strong','',L(r.title)),el('small','muted',office(s)));
        if(['change','renew','schoolchange','leave','nhi','continuation','unemployment','pension','student','copy','yearend'].includes(r.id))
          info.firstChild.append(el('span','pp-check',t('confirm')));
        line.append(info,el('time','',day(s)||t('unknown')));
        const detail=el('div','pp-detail');
        detail.append(el('small','muted',t('why')+' · '+s.events.map(sceneName).join(' / ')));
        if(s.before&&!p.omitted.includes(s.before)){
          const hint=el('small','pp-before',t('first')+' · '+v26Name(s.before));
          hint.hidden=P.complete(p,s.before);hints.set(hint,s.before);info.append(hint);
        }
        detail.append(el('p','',L(r.audience)),el('p','',L(r.timing)),el('p','',L(r.steps)));
        const phrase=el('blockquote','',r.phrase);phrase.lang='ja';
        const links=row(v26Link(r.id,t('more')+' →'));
        for(const ref of r.refs.map(k=>V26DB.sources[k]))links.append(v17External(ref.url,ref.agency+' · '+ref.label));
        detail.append(phrase,links,v26SourcesDate(r.refs.map(k=>V26DB.sources[k])));
        if(r.refs.some(k=>V26DB.sources[k].agency==='新宿区'))detail.append(el('small','muted',t('example')));
        if(['city','pension'].includes(r.office)){
          const [pref,city]=areaFor(s),match=V27Plan.area(pref,city),url=v110URL(pref,city);
          const local=row(url?v17External(url,city+' · '+t('local')):link('local-life','fallback'));
          if(match){
            const topic=({movein:'address',moveout:'address',moveinside:'address',arrival:'address',leave:'nhi'})[s.id]||s.id;
            const load=()=>V25Data.load('city').then(()=>{
              if(!local.isConnected||local.dataset.loaded)return;
              const d=V27Data.details[match.code];local.dataset.loaded='1';
              if(!url)local.replaceChildren(v17External(d.url,match.city+' · '+t('local')));
              if(d.links[topic])local.append(V27.service(match,d,topic));
              local.append(V27.service(match,d,'hours'));
            },()=>{});
            fold.ontoggle=()=>{if(fold.open)load();};
          }
          detail.append(local);
        }
        detail.append(row(btn('omit',()=>exclude(s.id,true))));
        fold.append(line,detail);box.append(check,fold);return box;
      }
      if(view==='actions')for(const s of steps)body.append(stepCard(s));
      if(p.omitted.length){
        const omitted=el('details','pp-fold');omitted.append(el('summary','',t('omitted')+' · '+p.omitted.length));
        for(const s of all.filter(s=>p.omitted.includes(s.id)))omitted.append(row(el('span','',L(s.row.title)),btn('restore',()=>exclude(s.id,false))));
        content.append(omitted);
      }
      if(view==='place'){
        for(const key of new Set(steps.map(office))){
          const here=steps.filter(s=>office(s)===key),card=el('details','pp-counter');
          card.append(el('summary','',t('counter')));
          for(const s of here){
            const phrase=el('blockquote','notranslate',s.row.phrase);
            phrase.lang='ja';phrase.translate=false;
            card.append(el('small','muted',L(s.row.title)),phrase);
          }
          body.append(el('h3','',key),card,...here.map(stepCard));
        }
      }
      if(view==='pack'){
        const n=el('strong',''),update=()=>n.textContent=materials.filter(m=>p.packed.includes(m.key)).length+' / '+materials.length;
        update();body.append(row(n,el('small','muted',t('count'))));
        const offices=[...new Set(steps.map(office))];
        const [wrap,filter]=v17Select(t('place'),[['', '—'],...offices.map(o=>[o,o])],'');
        if(offices.length>1)body.append(wrap);
        const lines=[];
        filter.onchange=()=>{for(const {line,uses} of lines)line.hidden=!!filter.value&&!steps.some(s=>uses.includes(s.id)&&office(s)===filter.value);};

        for(const {key,row:r,i:index,uses} of materials){
          const line=el('label','pp-pack'),c=el('input'),copy=el('span','',L(r.materials.map(items=>items[index])));
          c.type='checkbox';c.checked=p.packed.includes(key);c.onchange=()=>{toggle(c,'packed',key);update();};
          copy.append(el('small','muted',uses.map(v26Name).join(' · ')));line.append(c,copy);lines.push({line,uses});body.append(line);
        }
      }
      if(view==='dates'){
        const form=el('form','pp-schedule'),entries=[];
        body.append(el('p','muted',t('hint')),form);
        const save=btn('schedule',null,'primary');save.type='submit';
        const ready=()=>save.disabled=!entries.some(({c})=>c.checked);
        for(const s of steps.filter(s=>!P.complete(p,s.id))){
          const task=P.linked(p,s.id),line=el('div','pp-date'),c=el('input'),date=el('input'),title=L(s.row.title);
          const label=el('label',''),msg=el('small','muted');
          c.type='checkbox';c.value=s.id;label.append(c,el('span','',title));
          date.type='date';date.min=v15Today();date.max='9998-12-31';date.value=day(s);
          date.setAttribute('aria-label',title);
          const update=()=>{
            const d=date.value,holiday=d&&P.closed(d);
            msg.textContent=[task?t('saved')+' '+task.date:'',holiday?t('closed'):''].filter(Boolean).join(' · ');
            date.required=c.checked;date.min=c.checked?v15Today():'';
            ready();
          };
          entries.push({s,c,date,title});c.onchange=update;
          date.onchange=()=>{c.checked=!!date.value;update();};update();
          line.append(label,date,msg);
          if(task&&s.day&&s.day!==task.date&&s.day>=v15Today())line.append(v15Btn('↺ '+s.day,()=>{date.value=s.day;date.onchange();}));
          form.append(line);
        }
        ready();form.append(row(save,link('my-life-calendar','calendar')));
        form.onsubmit=e=>{
          e.preventDefault();
          const tasks=[...v15State.tasks],dates={...p.dates};
          for(const {s,c,date,title} of entries.filter(x=>x.c.checked)){
            if(!LifeData.validDate(date.value)||date.value<v15Today())return;
            const id=P.taskId(p,s.id),index=tasks.findIndex(x=>x.id===id);
            dates[s.id]=date.value;
            if(index>=0)tasks[index]={...tasks[index],date:date.value};
            else tasks.push({id,date:date.value,title:title.slice(0,160),done:false});
          }
          if(tasks.length>300){notice.textContent=t('full');return;}
          const next={...p,dates};
          if(write(next,tasks)){show(next,'dates');notice.textContent=t('saved');}
        };
      }
    }
    const found=plans().find(p=>p.id===current);
    if(seed){const init=seed;seed=null;if(plans().length<50)start(init);else{list();notice.textContent=t('full');}}
    else if(found)show(found);
    else list();
  }
  return {mount,open,dashboard,t};
})();
