'use strict';
// A draft lives only in this tab. Existing profile choices change only on form submission.
const JourneySteps=(()=>{
  const copy={
    first:'建议从这里开始|まずここから|Start here|여기부터 시작|Bắt đầu ở đây|ဤနေရာမှစပါ',
    select:'全选可添加事项|追加できる項目を全選択|Select remaining tasks|추가할 수 있는 항목 전체 선택|Chọn các việc còn lại|ကျန်အလုပ်များအားလုံးရွေးရန်',
    clear:'取消全选|選択を解除|Clear selection|선택 해제|Bỏ chọn|ရွေးထားသည်ကိုဖျက်ရန်',
    before:'先看录取通知上的缴费日期，再问学校宿舍能否入住，最后订行程。|納付期限、寮の入居可能日、渡航日を順に確認しましょう。|Check the school payment deadline and dorm move-in date before booking travel.|학비 납부 기한과 기숙사 입주일을 확인한 뒤 항공편을 예약하세요.|Kiểm tra hạn học phí và ngày vào ký túc xá trước khi đặt vé.|ကျောင်းလခပေးရက်နှင့် အဆောင်ဝင်ရက်စစ်ပြီးမှ ခရီးစီစဉ်ပါ။',
    prepare:'先确认入境资料、入住日和钥匙交接时间，再订行程。|入国書類、入居日、鍵の受け取りを確認して渡航を手配。|Check entry documents, move-in and key collection before booking travel.|입국 서류, 입주일과 열쇠 수령 시간을 확인하세요.|Kiểm tra giấy tờ, ngày vào nhà và giờ nhận chìa khóa trước khi đặt vé.|ဝင်ခွင့်စာရွက်၊ အိမ်တက်ရက်နှင့် သော့ရယူချိန် စစ်ပါ။',
    day:'先到住处安顿好，留好入住日期和地址，再确认最近的办事窗口。|住まいに着いたら住所と入居日を控え、窓口を確認。|Settle in, note your address and move-in date, then locate the nearest office.|입주 후 주소와 입주일을 기록하고 창구를 확인하세요.|Ghi địa chỉ và ngày vào ở rồi tìm cơ quan gần nhất.|အိမ်လိပ်စာနှင့် ဝင်ရက်မှတ်ပြီး အနီးဆုံးရုံးရှာပါ။',
    week:'先查住址登记窗口和材料，出发前确认能否一起咨询医保、年金。|住所届の窓口と持ち物を調べ、保険や年金も相談できるか確認。|Find the address registration desk and its checklist. Ask if you can discuss insurance and pensions there too.|주소 등록 창구와 준비물을 확인하고 보험과 연금도 상담 가능한지 물어보세요.|Tìm quầy đăng ký địa chỉ và giấy tờ, hỏi xem có thể tư vấn bảo hiểm và lương hưu không.|လိပ်စာမှတ်ပုံတင်ရုံးနှင့် လိုအပ်ချက်စစ်ပြီး အာမခံ၊ ပင်စင်ပါ မေးနိုင်မလား စုံစမ်းပါ။',
    month:'对照第一批账单，确认房租、水电、手机费的扣款日和付款方式。|最初の請求書で家賃、光熱費、通信費の支払日と方法を確認。|Use your first bills to check rent, utility and phone payment dates and methods.|첫 청구서에서 집세, 공과금, 통신비 납부일과 방법을 확인하세요.|Kiểm tra ngày và cách trả tiền nhà, điện nước và điện thoại trên hóa đơn đầu tiên.|ပထမဆုံးငွေတောင်းလွှာများတွင် အိမ်လခ၊ မီတာခ၊ ဖုန်းခ ပေးချေရက်စစ်ပါ။',
    settled:'对照在留卡和近期通知，先把临近的日期记入日程。|在留カードや通知を見て、近い日付から予定に登録。|Review your residence card and notices. Add the nearest dates to your calendar.|재류카드와 통지서를 확인하고 가까운 날짜부터 기록하세요.|Kiểm tra thẻ cư trú và thông báo rồi ghi ngày gần nhất vào lịch.|နေထိုင်ကတ်နှင့် စာများစစ်ပြီး နီးသည့်ရက်များကို မှတ်ပါ။',
    cost:'到日本前要准备多少钱？|来日前にいくら用意する？|What should I budget for arrival?|입국 전 준비 비용|Cần chuẩn bị bao nhiêu?|ဂျပန်မလာမီ ဘယ်လောက်လိုမလဲ',
    estimate:'首月资金试算|初月の予算|First month budget|첫 달 예상 비용|Dự toán tháng đầu|ပထမလ အသုံးစရိတ်',
    tuition:'学校首笔缴费|学校への初回納付|First school payment|학교 첫 납부금|Khoản nộp trường lần đầu|ကျောင်းလခ ပထမအကြိမ်',
    travel:'机票及接送|航空券・送迎|Travel and transfers|항공권·이동비|Vé và đi lại|ခရီးစရိတ်',
    upfront:'入住一次性费用（不含首月房租）|初期費用（初月家賃を除く）|Move-in fees excluding first rent|입주비 (첫 월세 제외)|Phí vào ở, chưa tính tiền thuê tháng đầu|ပထမလအိမ်လခ မပါသော အိမ်ဝင်စရိတ်',
    monthly:'月生活费（含房租）|月の生活費（家賃込み）|Living costs including rent|월 생활비 (월세 포함)|Sinh hoạt tháng gồm tiền thuê|အိမ်လခအပါအဝင် လစဉ်စရိတ်',
    total:'已填项目合计|入力分の合計|Subtotal entered|입력 금액 합계|Tổng khoản đã nhập|ဖြည့်ထားသည့် စုစုပေါင်း',
    tip:'按学校和房东报价填日元，空白项不计。仅本次页面使用。|学校・住居の見積額を円で入力。空欄は除外し、保存しません。|Use quotes in yen. Blanks are excluded. This session only.|견적을 엔으로 입력하세요. 빈칸 제외, 저장하지 않습니다.|Nhập báo giá bằng yên. Bỏ qua ô trống, không lưu lâu dài.|ယန်းဖြင့်ဖြည့်ပါ။ အလွတ်မတွက်ပါ။ ယခုသာသုံးမည်။',
    avg:'留学生全国月均生活费 ¥105,000，含房租，不含学习研究费。|留学生の全国平均は月105,000円。家賃込み、学習研究費を除く。|Student average ¥105,000 per month nationwide, including rent and excluding study costs.|유학생 전국 월평균 105,000엔. 집세 포함, 학업비 제외.|Trung bình ¥105.000 mỗi tháng trên toàn quốc, gồm tiền thuê, chưa tính học phí.|နိုင်ငံခြားကျောင်းသား လစဉ်ပျမ်းမျှ ¥105,000၊ အိမ်လခပါပြီး သင်ကြားစရိတ် မပါ။',
    rent:'租房初期费用|賃貸初期費用|Move-in costs|입주 비용|Phí thuê ban đầu|အိမ်ဝင်စရိတ်',
    budget:'每月生活费|月々の生活費|Monthly expenses|월 생활비|Sinh hoạt phí tháng|လစဉ်စရိတ်',
    next:'接下来|次の段階|Up next|다음 단계|Tiếp theo|နောက်တစ်ဆင့်',
    proposed:'已带入所选阶段，确认后再生成。|選んだ時期を反映しました。確認して作成してください。|Stage carried over. Review before saving.|선택한 시기를 확인 후 생성하세요.|Đã điền giai đoạn, hãy kiểm tra trước khi lưu.|အဆင့်ဖြည့်ပြီး၊ မသိမ်းမီ စစ်ပါ။'
  };
  const t=k=>v26L(copy[k]);
  const values={};
  function costs(open,student){
    const box=el('details','arrival-cost'),body=el('div','arrival-body'),grid=el('div','arrival-inputs');
    box.open=open;
    const result=el('output',''),fields=student?['tuition','travel','upfront','monthly']:['travel','upfront','monthly'];
    const inputs=[];
    function draw(){
      const valid=inputs.filter(n=>n.value!==''&&n.validity.valid);
      result.textContent=t('total')+' ('+valid.length+'/'+fields.length+')  ¥'+valid.reduce((sum,n)=>sum+n.valueAsNumber,0).toLocaleString('ja-JP');
    }
    for(const key of fields){
      const [label,input]=v15Field(t(key),'number',values[key]||'');
      input.min='0';input.max='999999999';input.step='1';input.inputMode='numeric';input.placeholder='¥';input.name=key;
      input.oninput=()=>{values[key]=input.value;draw();};inputs.push(input);grid.append(label);
    }
    const refs=el('div','arrival-links');
    refs.append(v15A('tools-rent',t('rent')+' →'),v15A('tools-budget',t('budget')+' →'));
    if(student){
      refs.append(Arrival.link('money',Arrival.t('money')));
      const note=el('p','',t('avg')+' ');
      note.append(v17External('https://www.studyinjapan.go.jp/en/life/cost-of-living/','JASSO · 2023'));body.append(note);
    }
    draw();body.append(el('small','muted',t('tip')),grid,result,refs);
    box.append(el('summary','',t(open?'estimate':'cost')),body);return box;
  }
  const hint=(s,student)=>t(s==='before'&&!student?'prepare':s);
  function context(s,role,focus){
    const student=role==='student',section=el('section','arrival-strip'),idx=V1400_STAGES.findIndex(x=>x[0]===s);
    const next=V1400_STAGES[idx+1]?.[0];
    const note=el('div','arrival-order');
    note.append(el('p','',hint(s,student)));
    if(next)note.append(el('small','muted',t('next')+' · '+v1400L(next)+'　'+hint(next,student)));
    section.append(note);
    if(s==='before'||student)note.append(Arrival.link());
    if(focus==='money'||s==='before'||s==='day'||focus==='housing')section.append(costs(focus==='money',student));
    return section;
  }
  let proposed='';
  function handoff(stage){proposed=stage==='before'?'before':stage==='settled'?'study':'arrival';}
  function roadmap(){
    $('journey-roadmap')?.remove();
    if(page!=='planner')return;
    const area=el('div','arrival-strip');area.id='journey-roadmap';
    const form=$('profile-form'),field=form.elements.stage;
    if(proposed){field.value=proposed;proposed='';$('profile-details').open=true;area.append(el('small','muted',t('proposed')));}
    const preview=el('div','arrival-road');area.append(preview);
    function update(){
      const profile=normalizeProfile(Object.fromEntries(new FormData(form)));
      const stage=profile.stage;
      const selected=TASKS.filter(x=>!state.done.has(x.id)&&recommend(x.id,profile).level==='essential'&&x.stage===stage);
      const list=selected.length?selected:TASKS.filter(x=>!state.done.has(x.id)&&recommend(x.id,profile).level!=='later'&&x.stage===stage);
      const links=el('div','arrival-links');
      for(const task of list.slice(0,3)){
        const a=d2Action(task.id,true);a.textContent=localTask(task)+' →';links.append(a);
      }
      preview.replaceChildren();
      if(stage==='before'||stage==='arrival')preview.append(Arrival.link());
      if(links.children.length){links.prepend(el('strong','',t('first')));preview.append(links);}
      if(stage==='before'||stage==='arrival')preview.append(costs(false,true));
    }
    form.onchange=update;update();
    $('profile-details').after(area);
  }
  return {t,context,roadmap,handoff,diagnosed:false};
})();
