'use strict';
// Every reference below was checked for the initial edition on the same day.
// A later review can override the date per source. Never advance dates at build time.
const V26DB=(()=>{
  const sources={
    G3:['出入国在留管理庁','新規上陸後の住居地の届出','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00021.html'],
    A0:['出入国在留管理庁','住居地の変更 Q&A','https://www.moj.go.jp/isa/publications/faq/newimmiact_4_q-and-a_page3.html'],
    A1:['出入国在留管理庁','在留期間更新','https://www.moj.go.jp/isa/applications/procedures/16-3.html'],
    A2:['出入国在留管理庁','在留資格変更','https://www.moj.go.jp/isa/applications/procedures/16-2.html'],
    A3:['出入国在留管理庁','資格外活動の範囲','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00045.html'],
    A4:['デジタル庁','引越し手続 Q&A','https://www.digital.go.jp/policies/moving_onestop_service/faq-01'],
    G0:['出入国在留管理庁','オンライン申請の手数料','https://www.moj.go.jp/isa/11_00107.html'],
    G2:['出入国在留管理庁','活動機関の届出','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00014.html'],
    G6:['出入国在留管理庁','資格外活動許可申請','https://www.moj.go.jp/isa/applications/procedures/16-8.html'],
    K4:['出入国在留管理庁','契約機関の届出','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00015.html'],
    K0:['新宿区','転居届','https://www.city.shinjuku.lg.jp/todokede/koseki03_000005_f.html'],
    K1:['新宿区','転出届','https://www.city.shinjuku.lg.jp/todokede/koseki03_000004_f.html'],
    D5:['新宿区','転入届','https://www.city.shinjuku.lg.jp/todokede/koseki03_000003_f.html'],
    B3:['厚生労働省','国民健康保険の加入資格','https://www.mhlw.go.jp/stf/newpage_21539.html'],
    B4:['協会けんぽ','任意継続の加入条件','https://www.kyoukaikenpo.or.jp/faq/voluntary_continuation/002/index.html'],
    B5:['日本年金機構','資格取得届','https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20150422.html'],
    B6:['日本年金機構','年金記録の確認','https://www.nenkin.go.jp/denshibenri_kojin/n_net/introduction/confirmation.html'],
    D6:['日本年金機構','国民年金の加入手続き','https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html'],
    B1:['日本年金機構','申請可能な期間','https://www.nenkin.go.jp/service/kokunen/menjo/20150402-01.html'],
    B2:['日本年金機構','免除・納付猶予','https://www.nenkin.go.jp/service/kokunen/menjo/20150428.html'],
    C0:['日本年金機構','学生納付特例','https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html'],
    C2:['国税庁','中途就職者の年末調整','https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm'],
    C3:['国税庁','給与所得者の確定申告','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm'],
    C4:['国税庁','医療費控除の手続き','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1119.htm'],
    C5:['国税庁','納税証明書の請求','https://www.nta.go.jp/taxes/shiraberu/taxanswer/osirase/9208.htm'],
    D7:['国税庁','源泉徴収票不交付（PDF）','https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/0023005-034.pdf#page=1'],
    G5:['国税庁','還付申告','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm'],
    D4:['新宿区','住民税','https://www.city.shinjuku.lg.jp/hoken/file04_03_00001.html'],
    D0:['新宿区','住民票','https://www.city.shinjuku.lg.jp/todokede/koseki03_000009_f.html'],
    D1:['新宿区','税証明','https://www.city.shinjuku.lg.jp/hoken/file04_02_00001.html'],
    D2:['新宿区','印鑑登録・証明','https://www.city.shinjuku.lg.jp/todokede/koseki03_000005.html'],
    F2:['国土交通省','原状回復 Q&A','https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000024.html'],
    F3:['ハローワーク','雇用保険の手続き','https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html'],
    F4:['厚生労働省','労働条件の明示','https://www.mhlw.go.jp/bunya/roudoukijun/faq_kijyunhou_4.html'],
    F5:['文部科学省','小・中学校の就学','https://www.mext.go.jp/a_menu/shotou/shugaku/'],
    F6:['こども家庭庁','児童手当','https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai/'],
    G4:['厚生労働省','高額療養費','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/juuyou/kougakuiryou/index.html'],
    K3:['文部科学省','外国人の就学','https://www.mext.go.jp/a_menu/shotou/clarinet/004/1415154_00018.html'],
    J1:['横浜市','住民票','https://www.city.yokohama.lg.jp/faq/kukyoku/shimin/shimin-madoguchi/20211028103524029.html'],
    J2:['大阪市','住民票','https://www.city.osaka.lg.jp/shimin/page/0000369790.html'],
    E0:['名古屋市','住民票','https://www.city.nagoya.jp/kurashi/todokede/1007851/1007863/1034698.html'],
    J4:['福岡市','住民票','https://www.city.fukuoka.lg.jp/shimin/kusei/life/juuminhyoutou_shoumei.html'],
    E1:['札幌市','住民票（郵送）','https://www.city.sapporo.jp/s021/189633.html'],
    J6:['神戸市','住民票','https://www.city.kobe.lg.jp/a53715/kurashi/registration/shomeisho/01_juminhyo.html'],
    E4:['横浜市','市税証明','https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/shizei-shomei/shomei-etsuran.html'],
    T2:['大阪市','市税証明','https://www.city.osaka.lg.jp/zaisei/page/0000071330.html'],
    E2:['名古屋市','市税証明','https://www.city.nagoya.jp/kurashi/zeikin/1007927/1011872/1011876.html'],
    T4:['福岡市','市税証明','https://www.city.fukuoka.lg.jp/zaisei/zeisei/life/011.html'],
    E3:['札幌市','市税証明','https://www.city.sapporo.jp/s024/4626.html'],
    T6:['神戸市','市税証明','https://www.city.kobe.lg.jp/a83576/kurashi/registration/shinsei/shoumeisho/ga1141001.html'],
    E7:['新宿区','国保加入','https://www.city.shinjuku.lg.jp/hoken/file02_02_00001.html'],
    H1:['横浜市','国保加入','https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/kokuho/todokede/process.html'],
    F0:['大阪市','国保加入','https://www.city.osaka.lg.jp/fukushi/page/0000369744.html'],
    E5:['名古屋市','国保加入','https://faq.city.nagoya.jp/faq/detail.aspx?id=10110'],
    F1:['福岡市','国保加入','https://www.city.fukuoka.lg.jp/hofuku/kokuho/hp/seido/04_2.html'],
    E6:['札幌市','国保加入','https://www.city.sapporo.jp/s042/6936.html'],
    H6:['神戸市','国保加入','https://www.city.kobe.lg.jp/a52670/kurashi/support/insurance/todokede/kanyu.html'],
  };
  for(const [id,[agency,label,url,date='2026-12-15']] of Object.entries(sources))
    sources[id]={agency,label,url,checked:date};
  // Parent municipalities only. Ward-specific rules must still be checked locally.
  const local={
  "東京都|新宿区": [
    "Shinjuku",
    "D0",
    "D1",
    "E7"
  ],
  "神奈川県|横浜市": [
    "Yokohama",
    "J1",
    "E4",
    "H1"
  ],
  "大阪府|大阪市": [
    "Osaka",
    "J2",
    "T2",
    "F0"
  ],
  "愛知県|名古屋市": [
    "Nagoya",
    "E0",
    "E2",
    "E5"
  ],
  "福岡県|福岡市": [
    "Fukuoka",
    "J4",
    "T4",
    "F1"
  ],
  "北海道|札幌市": [
    "Sapporo",
    "E1",
    "E3",
    "E6"
  ],
  "兵庫県|神戸市": [
    "Kobe",
    "J6",
    "T6",
    "H6"
  ]
};
  const records=[];
  // Titles cover all UI languages. Extended guidance follows the site's ZH / JA / EN convention.
  function entry(meta,name,who,when,materials,how,phrase,terms=''){
    const [id,group,office,fee,refs,related,route]=meta.split(' ');
    const [title,audience,timing,items,steps]=[name,who,when,materials,how].map(s=>s.split('|'));
    records.push({id,group,office,fee,refs:refs.split(','),related:related.split(','),route,title,audience,timing,
      materials:items.map(t=>t.split('/')),steps,phrase,terms});
  }
  entry('arrival address city check G3 movein,nhi knowledge-arrival',
    '首次住址登记|新規上陸後の住居地の届出|First address registration|첫 주소 등록|Đăng ký địa chỉ lần đầu|ပထမဆုံး နေရပ်လိပ်စာမှတ်ပုံတင်',
    '新入境并已确定住所的中长期在留者|新規入国後に住居地を定めた中長期在留者|New mid- or long-term residents who have found a home|주소를 정한 신규 중장기 체류자|Người mới cư trú trung hoặc dài hạn đã có chỗ ở|နေရာသတ်မှတ်ပြီးသူ အသစ်ဝင် ကာလလတ်၊ ရေရှည်နေသူ',
    '确定住居地之日起 14 日内|住居地を定めた日から14日以内|Within 14 days of settling at the address|주소를 정한 날부터 14일 이내|Trong 14 ngày từ khi xác định chỗ ở|နေရာသတ်မှတ်သည့်နေ့မှ ၁၄ ရက်အတွင်း',
    '在留卡或注明后日交付的护照/新住所和入住日|在留カードまたは後日交付の記載がある旅券/住所と入居日|Residence card or passport marked for later issue/Address and move-in date|재류카드 또는 추후 발급 표시가 있는 여권/주소와 입주일|Thẻ cư trú hoặc hộ chiếu ghi sẽ cấp thẻ sau/Địa chỉ và ngày vào ở|နေထိုင်ခွင့်ကတ် သို့မဟုတ် နောက်မှထုတ်ပေးမည်ဟု မှတ်ထားသော ပတ်စပို့/လိပ်စာနှင့် စနေသည့်နေ့',
    '到住所所在地窗口申报。核对门牌、房间号与卡背地址。起算日看确定住所的日期。|居住地の窓口で届け出て、番地・部屋番号とカード裏面を照合します。|Report to the local office. Check the street and unit against the address on the card.|주소지 창구에서 신고하고 카드 뒷면의 번지와 호수를 확인하세요.|Khai tại nơi cư trú và kiểm tra số nhà, số phòng ở mặt sau thẻ.|ဒေသရုံးတွင် စာရင်းသွင်းပြီး ကတ်နောက်ကျောရှိ အိမ်နှင့် အခန်းနံပါတ် စစ်ပါ။',
    '初めて日本で住所を登録します。','来日 登录 住民登记 転入 住所登録 register address');
  entry('moveout address city check A4,K1 movein,moveinside local-life',
    '跨市区町村迁出|転出届|Moving out of a municipality|전출 신고|Khai báo chuyển đi|မြို့ပြောင်းထွက်ခြင်း',
    '计划迁往日本国内另一个自治体的人|国内の他の市区町村へ転出する人|Moving to another municipality in Japan|일본 내 다른 시구정촌으로 이사할 분|Người chuyển sang địa phương khác tại Nhật|ဂျပန်တွင်း အခြားမြို့သို့ ပြောင်းမည့်သူ',
    '搬家前向原住所地确认受理期|引越し前に旧住所地で受付期間を確認|Check the filing window before moving|이사 전 기존 주소지에 접수 기간 확인|Hỏi nơi cũ về thời gian tiếp nhận trước khi chuyển|မပြောင်းမီ ရုံးဟောင်းတွင် လက်ခံချိန်မေးပါ',
    '身份证明/新地址和搬家日/线上办理时准备有效个人编号卡|本人確認書類/新住所・引越日/オンラインなら有効なマイナンバーカード|ID/New address and move date/Valid My Number card for the online route|신분증/새 주소와 이사일/온라인은 유효한 마이넘버 카드|Giấy tờ tùy thân/Địa chỉ mới và ngày chuyển/Thẻ My Number còn hạn nếu làm trực tuyến|သက်သေခံကတ်/လိပ်စာသစ်နှင့် ပြောင်းရက်/အွန်လိုင်းအတွက် သက်တမ်းရှိ My Number ကတ်',
    '向原自治体申报迁出。符合条件可用マイナポータル。纸质办理时保管迁出证明，线上预约后仍需到新址窗口办理迁入。|旧自治体で転出届を提出。紙の証明書は保管し、オンライン予約でも新住所で転入手続きをします。|File with the old municipality and keep any paper certificate. An online move-out or appointment still requires a move-in visit.|기존 지역에 전출 신고하세요. 대상자는 마이나포털을 이용할 수 있습니다. 종이 증명서는 보관하고 온라인 신청 후에도 새 지역에서 전입 신고하세요.|Báo chuyển đi tại nơi cũ. Có thể dùng Mynaportal nếu đủ điều kiện. Giữ giấy chuyển đi và đến nơi mới khai chuyển đến kể cả khi đã đặt hẹn trực tuyến.|မြို့ဟောင်းတွင် ထွက်ခွာကြောင်း တင်ပါ။ အကျုံးဝင်လျှင် Mynaportal သုံးနိုင်သည်။ စာရွက်ကို သိမ်းပြီး အွန်လိုင်းမှ တင်ထားလည်း မြို့သစ်ရုံးတွင် ဝင်ကြောင်းတင်ပါ။',
    '転出証明書は必要ですか。','搬家 引越し 迁出证明 マイナポータル');
  entry('movein address city check A0,A4,D5 moveout,nhi local-life',
    '跨市区町村迁入|転入届|Moving into a municipality|전입 신고|Khai báo chuyển đến|မြို့ပြောင်းဝင်ခြင်း',
    '从日本国内其他自治体搬来的中长期在留者|国内の他の市区町村から来た中長期在留者|Mid- or long-term residents moving between municipalities|일본 내 다른 시구정촌에서 이사 온 중장기 체류자|Người cư trú trung, dài hạn chuyển từ địa phương khác tại Nhật|အခြားမြို့မှ ပြောင်းလာသော ကာလလတ်၊ ရေရှည်နေသူ',
    '迁至新住居地之日起 14 日内申报住址|新住居地に移った日から14日以内に住居地を届出|Report the new residence within 14 days of moving in|새 주소에 거주한 날부터 14일 이내|Trong 14 ngày từ khi ở tại nơi mới|စတင်နေထိုင်သည့်နေ့မှ ၁၄ ရက်အတွင်း',
    '搬迁成员的在留卡/纸质迁出证明（如有）/个人编号卡（持有时）|転入者の在留カード/転出証明書（交付時）/マイナンバーカード（所持者）|Residence cards for movers/Move-out certificate if issued/My Number cards if held|이사한 가족의 재류카드/전출증명서가 있으면 지참/보유한 마이넘버 카드|Thẻ cư trú của người chuyển đến/Giấy chuyển đi nếu có/Thẻ My Number nếu có|ပြောင်းလာသူများ၏ နေထိုင်ခွင့်ကတ်/ရှိလျှင် မြို့ထွက်စာ/ရှိလျှင် My Number ကတ်',
    '入住后向新址窗口申报，检查在留卡和个人编号卡的地址。家庭成员一起迁入时提前问清亲属关系证明及译文要求。|転入先で住所を届け、各カードを確認。家族の続柄資料や訳文の要否も確認します。|Visit the new office and check both cards. Ask whether family documents and translations are needed.|전입 신고 후 두 카드 주소를 확인하세요. 가족이 함께 오면 친족 증명과 번역 요건을 미리 문의하세요.|Khai chuyển đến và kiểm tra địa chỉ trên hai thẻ. Nếu đi cùng gia đình, hỏi trước về giấy tờ quan hệ và bản dịch.|မြို့သစ်ရုံးတွင် တင်ပြီး ကတ်နှစ်ခုရှိလိပ်စာ စစ်ပါ။ မိသားစုအတူပြောင်းပါက ဆွေမျိုးတော်စပ်မှုစာနှင့် ဘာသာပြန် လိုမလိုမေးပါ။',
    '転入届とカードの住所変更をお願いします。','搬家 迁入 住址变更 moving house');
  entry('moveinside address city check A0,K0 moveout,copy address-tools',
    '同一自治体内搬家|転居届|Moving within a municipality|관내 이사|Chuyển nhà cùng địa phương|မြို့တွင်းလိပ်စာပြောင်းခြင်း',
    '同一市区町村内换住所的中长期在留者|同じ市区町村で転居した中長期在留者|Mid- or long-term residents moving locally|같은 시구정촌 안에서 이사하는 중장기 체류자|Người cư trú trung, dài hạn chuyển trong cùng địa phương|မြို့တစ်မြို့တည်း၌ ပြောင်းသည့် ကာလလတ်၊ ရေရှည်နေသူ',
    '搬入新居之日起 14 日内|転居日から14日以内|Within 14 days of moving in|입주일부터 14일 이내|Trong 14 ngày từ khi vào ở|ပြောင်းနေသည့်နေ့မှ ၁၄ ရက်အတွင်း',
    '在留卡/新旧住址、搬家日/个人编号卡（持有时）|在留カード/新旧住所・転居日/マイナンバーカード（所持者）|Residence card/Both addresses and date/My Number card if held|재류카드/신·구 주소와 이사일/보유한 마이넘버 카드|Thẻ cư trú/Địa chỉ cũ, mới và ngày chuyển/Thẻ My Number nếu có|နေထိုင်ခွင့်ကတ်/လိပ်စာဟောင်းသစ်နှင့် ပြောင်းရက်/ရှိလျှင် My Number ကတ်',
    '向本地居民登记窗口提交转居届。东京特别区之间搬家要查跨区手续，政令指定都市内跨区则先问该市。|住民登録窓口に転居届を提出。東京23区間や政令市の区間の扱いは転居先に確認します。|File a local address change. Check the ward rules before moving between Tokyo special wards or wards of a designated city.|주민등록 창구에 전거 신고하세요. 도쿄 특별구 간 이동은 전출입 절차를, 정령지정도시의 구 간 이동은 시청에 확인하세요.|Khai đổi địa chỉ tại quầy dân cư. Nếu chuyển giữa các quận đặc biệt Tokyo, kiểm tra thủ tục chuyển đi và đến. Với thành phố được chỉ định, hỏi chính quyền thành phố.|လူဦးရေစာရင်းဌာန၌ ပြောင်းကြောင်းတင်ပါ။ တိုကျိုအထူးရပ်ကွက်အချင်းချင်းဆိုလျှင် အဝင်အထွက်လုပ်ငန်းစဉ် စစ်ပါ။ သတ်မှတ်မြို့ကြီးဆိုလျှင် မြို့ရုံးကို မေးပါ။',
    '同じ区内で引っ越しました。','转居 住所変更 引越し');

  entry('renew status isa permit A1,G0 assessment,paid knowledge-renew',
    '在留期间更新|在留期間更新許可申請|Extension of period of stay|체류기간 갱신|Gia hạn lưu trú|နေထိုင်ခွင့်သက်တမ်းတိုး',
    '继续以当前在留资格活动的人|同じ在留資格で活動を続ける人|Continuing under the current status|현재 체류 자격으로 활동을 계속할 분|Người tiếp tục hoạt động theo tư cách lưu trú hiện tại|လက်ရှိနေထိုင်ခွင့်ဖြင့် ဆက်နေမည့်သူ',
    '在留期满前。获准在留期为 6 个月以上时，通常可从期满约 3 个月前申请|満了前。期間が6か月以上なら通常は満了のおおむね3か月前から|Before expiry. For periods of at least six months, usually from about three months before expiry|만료 전 신청. 체류 기간이 6개월 이상이면 보통 만료 약 3개월 전부터 가능|Trước khi hết hạn. Nếu được phép ở từ 6 tháng, thường có thể nộp trước khoảng 3 tháng|သက်တမ်းမကုန်မီ။ ၆ လနှင့်အထက် ခွင့်ပြုထားလျှင် ပုံမှန်အားဖြင့် ၃ လခန့်ကြိုတင်နိုင်',
    '护照和在留卡/对应资格的申请表、照片要求/学校或单位出具的适用材料|旅券と在留カード/資格別の申請書・写真要件/学校・勤務先の該当資料|Passport and residence card/Status-specific form and photo requirements/Applicable school or employer evidence|여권과 재류카드/해당 신청서와 사진 규격/학교나 회사의 관련 서류|Hộ chiếu và thẻ cư trú/Đơn phù hợp và yêu cầu về ảnh/Giấy tờ từ trường hoặc nơi làm|ပတ်စပို့နှင့် နေထိုင်ခွင့်ကတ်/သက်ဆိုင်ရာပုံစံနှင့် ဓာတ်ပုံစည်းကမ်း/ကျောင်း သို့မဟုတ် ကုမ္ပဏီစာရွက်များ',
    '从入管页面选择当前资格，逐项确认材料后提交并保留受理记录。费用按受理日、许可期间及申请方式核对。|現在の資格別一覧で書類を確認し申請。受付記録を保管し、受付日・許可期間・申請方法別の料金を確認します。|Use the checklist for the current status. Keep the receipt. Check fees by filing date, period granted and application channel.|입관 사이트에서 자격별 서류를 확인하고 접수 기록을 보관하세요. 접수일, 허가 기간과 신청 방식별 수수료를 확인하세요.|Kiểm tra hồ sơ theo tư cách trên trang xuất nhập cảnh và giữ biên nhận. Tra phí theo ngày nhận, thời hạn cho phép và cách nộp.|လူဝင်မှုရုံး ဝက်ဘ်ဆိုက်တွင် မိမိအမျိုးအစားအလိုက် စစ်ပြီး လက်ခံစာသိမ်းပါ။ ရက်၊ ခွင့်ပြုကာလနှင့် တင်နည်းအလိုက် အခကြေးငွေစစ်ပါ။',
    '在留期間の更新に必要な書類を確認したいです。','续签 在留更新 visa renewal ビザ更新');
  entry('change status isa permit A2,G0 schoolchange,contract knowledge-change',
    '在留资格变更|在留資格変更許可申請|Change of residence status|체류자격 변경|Đổi tư cách lưu trú|နေထိုင်ခွင့်အမျိုးအစားပြောင်း',
    '例如毕业后从留学转为工作类在留资格|留学から就労資格への変更など|For example, moving from student to work status|졸업 후 유학에서 취업 자격 등으로 바꾸는 분|Ví dụ, sinh viên chuyển sang tư cách làm việc sau tốt nghiệp|ဘွဲ့ရပြီး ကျောင်းသားမှ အလုပ်အဖြစ် ပြောင်းသူ စသည်',
    '计划改变活动时尽早确认，先取得所需许可再开展新活动|活動変更前に確認し、必要な許可を得てから開始|Check early and obtain any required permission before starting|미리 확인하고 필요한 허가를 받은 뒤 새 활동 시작|Kiểm tra sớm và xin phép trước khi bắt đầu hoạt động mới|စောစီးစွာမေးပြီး ခွင့်ပြုချက်ရမှ စတင်ပါ',
    '护照和在留卡/目标资格申请表/与新活动相符的合同、学历等材料|旅券・在留カード/希望資格の申請書/契約・学歴等の立証資料|Passport and residence card/Form for target status/Evidence of new activities, such as contract and degree|여권과 재류카드/변경할 자격 신청서/새 활동 관련 계약서·학력 증명 등|Hộ chiếu và thẻ cư trú/Đơn cho tư cách mới/Hợp đồng, bằng cấp liên quan|ပတ်စပို့နှင့် နေထိုင်ခွင့်ကတ်/အမျိုးအစားသစ် လျှောက်လွှာ/အလုပ်စာချုပ်၊ ပညာရေးအထောက်အထား',
    '按今后实际工作内容查目标资格。与单位确认其负责提供的文件，递交后跟进入管补件通知。|実際の職務で資格を調べ、勤務先の書類を依頼。提出後も追加資料の案内を確認します。|Match actual duties to the target status, obtain employer documents and watch for requests for further evidence.|실제 업무에 맞는 자격과 회사가 준비할 서류를 확인하세요. 제출 후 보완 요청에 유의하세요.|Đối chiếu tư cách với công việc thực tế, hỏi công ty về hồ sơ và theo dõi yêu cầu bổ sung.|အလုပ်အမှန်နှင့် ကိုက်ညီသည့် အမျိုးအစား၊ ကုမ္ပဏီထံမှ စာရွက်များ စစ်ပါ။ ထပ်တောင်းစာကို စောင့်ကြည့်ပါ။',
    'この仕事にはどの在留資格が必要ですか。','毕业 就职 就労ビザ 转签');
  entry('permission status isa free G6,A3 contract,renew tools-work',
    '资格外活动许可|資格外活動許可申請|Permission for outside activities|자격외활동 허가|Giấy phép làm thêm|အပိုအလုပ်လုပ်ခွင့်',
    '拟从事现有资格范围外有报酬活动且需要许可的人|資格外の報酬活動に許可が必要な人|Paid activities outside the current status requiring permission|자격 외 유급 활동에 허가가 필요한 분|Người cần phép làm việc có thu nhập ngoài tư cách hiện tại|လက်ရှိခွင့်ပြုချက်ပြင်ပ အခကြေးငွေရအလုပ်အတွက် ခွင့်လိုသူ',
    '需要许可的活动须获准后再开始|許可が必要な場合は開始前に取得|Obtain permission before any activity that requires it|허가를 받은 뒤 시작|Chỉ bắt đầu sau khi được phép|ခွင့်ရမှ စတင်ပါ',
    '在留卡和护照/申请表/活动内容和时间说明（按情形）|在留カード・旅券/申請書/活動内容・時間の説明（該当時）|Residence card and passport/Application/Activity and hours if required|재류카드와 여권/신청서/필요시 활동 내용과 시간|Thẻ cư trú và hộ chiếu/Đơn/Nội dung và giờ làm nếu cần|နေထိုင်ခွင့်ကတ်နှင့် ပတ်စပို့/လျှောက်လွှာ/လိုလျှင် အလုပ်နှင့်အချိန်',
    '核对卡背许可范围和限制。适用每周 28 小时的包括许可时，应合并各份兼职，并另查禁止行业和个别许可条件。|カード裏面の条件を確認。週28時間の包括許可なら複数の仕事を合算し、禁止業種と個別許可の要否を確認。|Read the card conditions. If a 28-hour weekly blanket limit applies, combine all jobs and check prohibited sectors and individual permissions.|카드 뒷면을 확인하세요. 주 28시간 포괄 허가 대상이면 여러 일자리 시간을 합산하고 금지 업종과 개별 허가 조건을 확인하세요.|Đọc mặt sau thẻ. Nếu thuộc giấy phép chung 28 giờ mỗi tuần, cộng giờ mọi công việc và kiểm tra ngành cấm cùng điều kiện cấp phép riêng.|ကတ်နောက်ကျော စစ်ပါ။ တစ်ပတ် ၂၈ နာရီ စုပေါင်းခွင့်ဆိုလျှင် အလုပ်အားလုံးပေါင်းပါ။ တားမြစ်အလုပ်နှင့် သီးခြားခွင့် စည်းကမ်းများ စစ်ပါ။',
    'このアルバイトは許可の範囲内ですか。','留学生 打工 兼职 28小时 アルバイト');
  entry('schoolchange status isa check G2,K4 change,renew my-life-expiry',
    '学校或雇主变动申报|所属機関に関する届出|School or employer changes|소속기관 변경 신고|Thông báo đổi trường hoặc nơi làm|ကျောင်း သို့မဟုတ် အလုပ်ပြောင်းခြင်း',
    '属于申报对象的中长期在留者，如留学、技人国等|留学や技人国など届出対象の中長期在留者|Covered statuses such as Student or Engineer / Specialist in Humanities / International Services|유학·기술인문국제 등 신고 대상 중장기 체류자|Người cư trú trung, dài hạn thuộc diện khai báo như du học sinh|ကျောင်းသားစသည့် တင်ပြရန်လိုသော ကာလလတ်၊ ရေရှည်နေသူ',
    '属于申报事项时，各事由发生之日起 14 日内|対象の事由ごとに発生日から14日以内|Within 14 days of each reportable event|신고 대상 사유별 발생일부터 14일 이내|Trong 14 ngày từ mỗi sự kiện phải khai|တင်ရန်လိုသည့် ဖြစ်ရပ်တိုင်းမှ ၁၄ ရက်အတွင်း',
    '在留卡信息/机构名称与地址/离开、新加入或合同起止日期|在留カード情報/機関の名称・所在地/離脱・移籍・契約の各日付|Residence card details/Organization names and addresses/Each end or start date|재류카드 정보/기관명과 주소/퇴사·입사 또는 계약 시작·종료일|Thông tin thẻ cư trú/Tên và địa chỉ tổ chức/Ngày rời, gia nhập hoặc bắt đầu và kết thúc hợp đồng|နေထိုင်ခွင့်ကတ်အချက်အလက်/အဖွဲ့အမည်နှင့် လိပ်စာ/ဝင်ထွက်ရက် သို့မဟုတ် စာချုပ်စဆုံးရက်',
    '先按资格区分活动机关和契约机关。分别核对毕业、入学、合同终止及新签约的申报，另查是否需要资格变更。|活動機関と契約機関を資格で区別。離脱・移籍等の届出と資格変更の要否を別々に確認。|Choose the activity or contracting organization form by status. Check each departure and start separately, along with any status change.|자격에 따라 활동 기관과 계약 기관을 구분하세요. 졸업·입학·계약 종료 및 체결을 각각 확인하고 자격 변경 필요 여부도 살피세요.|Phân biệt cơ quan hoạt động và cơ quan ký hợp đồng. Kiểm tra từng lần tốt nghiệp, nhập học, kết thúc, ký mới và nhu cầu đổi tư cách.|နေထိုင်ခွင့်အလိုက် လုပ်ကိုင်ရာနှင့် စာချုပ်ချုပ်ရာကို ခွဲပါ။ ဘွဲ့ရ၊ ကျောင်းဝင်၊ စာချုပ်ပြီးဆုံး၊ အသစ်ချုပ်မှုနှင့် အမျိုးအစားပြောင်းရန် လိုမလိုစစ်ပါ။',
    '所属機関が変わりました。どの届出が必要ですか。','转学 退学 毕业 退职 转职 転職 退職');

  entry('nhi health city premium B3,E7 continuation,pension local-life',
    '加入国民健康保险|国民健康保険の加入|Join National Health Insurance|국민건강보험 가입|Tham gia bảo hiểm y tế quốc dân|အမျိုးသားကျန်းမာရေးအာမခံဝင်ခြင်း',
    '在日本有住址、未被其他制度覆盖且符合国保条件的人|国内に住所があり他制度の対象外で国保の要件を満たす人|Eligible residents without other applicable coverage|일본에 주소가 있고 다른 보험 없이 국보 가입 요건을 충족하는 분|Người có địa chỉ tại Nhật, đủ điều kiện và không thuộc bảo hiểm khác|ဂျပန်တွင် လိပ်စာရှိပြီး အခြားအာမခံမရှိဘဲ အကျုံးဝင်သူ',
    '成为被保险人后 14 日内申报|資格取得から14日以内に届出|Notify within 14 days of gaining eligibility|자격 취득 후 14일 이내|Trong 14 ngày từ khi có tư cách|အကျုံးဝင်ပြီး ၁၄ ရက်အတွင်း',
    '身份证明/退职时准备原保险资格丧失证明/自治体要求的个人编号资料|本人確認書類/退職時は資格喪失証明書/自治体指定の番号確認資料|ID/Proof of loss of employer coverage if applicable/Number documents requested locally|신분증/퇴직 시 종전 보험 자격 상실 증명/지역에서 요구하는 마이넘버 자료|Giấy tờ tùy thân/Chứng nhận mất bảo hiểm cũ khi nghỉ việc/Giấy tờ My Number theo địa phương|သက်သေခံကတ်/အလုပ်ထွက်ပါက အာမခံဟောင်းဆုံးကြောင်းစာ/ဒေသကတောင်းသည့် My Number စာရွက်',
    '先比较任意继续和家属扶养资格。确认加入国保时向当地提交材料，核对资格起始日及缴费通知。|任意継続や扶養も確認。加入先で届け出て、資格取得日と保険料通知を照合。|Compare continuation and dependent coverage first. File locally and check the start date and premium notice.|임의 계속과 피부양자 가능성을 먼저 비교하세요. 지역에 신고한 뒤 자격 시작일과 납부 통지서를 확인하세요.|So sánh phương án tiếp tục bảo hiểm cũ và diện phụ thuộc. Nộp tại địa phương, kiểm tra ngày bắt đầu và thông báo đóng phí.|အာမခံဟောင်းဆက်ခြင်း၊ မိသားစုမှီခိုခြင်းနှင့် နှိုင်းပါ။ ဒေသတွင်တင်ပြီး စရက်နှင့် ပေးချေရန်စာ စစ်ပါ။',
    '会社の健康保険を抜けました。国保に加入したいです。','国保 医保 离职 退職 健保');
  entry('leave health city premium B3,E7 employee,nhi local-life',
    '退出国民健康保险|国民健康保険の脱退|Leave National Health Insurance|국민건강보험 탈퇴|Thôi bảo hiểm y tế quốc dân|အမျိုးသားကျန်းမာရေးအာမခံထွက်ခြင်း',
    '因加入单位医保等而丧失国保资格的人|職場の健康保険加入等で国保資格を失った人|When new coverage ends NHI eligibility|직장 보험 가입 등으로 국보 자격을 잃은 분|Người mất tư cách bảo hiểm quốc dân do vào bảo hiểm công ty hoặc lý do khác|ကုမ္ပဏီအာမခံဝင်ခြင်း စသည်ကြောင့် အကျုံးမဝင်တော့သူ',
    '丧失资格后 14 日内申报|資格喪失から14日以内|Notify within 14 days of losing eligibility|자격 상실 후 14일 이내|Trong 14 ngày từ khi mất tư cách|အကျုံးမဝင်တော့သည့်နေ့မှ ၁၄ ရက်အတွင်း',
    '新保险加入日证明/本人身份证明/国保资格确认书（持有时）|新しい保険の資格取得日を示す資料/本人確認書類/国保の資格確認書（所持時）|Proof of new coverage date/ID/NHI eligibility certificate if issued|새 보험 가입일 증명/신분증/보유한 국보 자격확인서|Chứng nhận ngày vào bảo hiểm mới/Giấy tờ tùy thân/Giấy xác nhận bảo hiểm cũ nếu có|အာမခံသစ်စရက်စာ/သက်သေခံကတ်/ရှိလျှင် အာမခံဟောင်း အတည်ပြုစာ',
    '列出本次退出的每位家属，向国保窗口申报。确认停止使用旧资格的日期和保费结算。|脱退する家族全員分を届け出て、旧資格の終了日と保険料の精算を確認。|Report each departing member. Confirm when old coverage ends and check the premium adjustment.|탈퇴할 가족 전원을 신고하고 기존 자격 사용 종료일과 보험료 정산을 확인하세요.|Khai từng thành viên rút khỏi bảo hiểm, xác nhận ngày ngừng dùng bảo hiểm cũ và quyết toán phí.|ထွက်မည့် မိသားစုဝင်တိုင်းကို တင်ပြပါ။ အဟောင်းသုံးခွင့်ဆုံးရက်နှင့် ကျန်ကြေးစစ်ပါ။',
    '職場の保険に入りました。国保を脱退します。','国保 退保 社保 就职 切换');
  entry('employee health employer premium B5 leave,record knowledge-career',
    '入职与社会保险|健康保険・厚生年金の資格取得|Employee health and pension coverage|직장 사회보험 가입|Bảo hiểm khi đi làm|အလုပ်ဝင်ချိန် လူမှုအာမခံ',
    '符合单位健康保险或厚生年金参保条件的雇员|勤務先の社会保険の対象者|Employees eligible for workplace coverage|직장 건강보험이나 후생연금 가입 대상 직원|Nhân viên đủ điều kiện bảo hiểm y tế hoặc hưu trí công ty|ကုမ္ပဏီကျန်းမာရေး သို့မဟုတ် ပင်စင် အကျုံးဝင်သူ',
    '资格取得届原则上由单位在事由发生后 5 日内提交|事業主が原則事実発生から5日以内に提出|Employer normally files within five days of the event|원칙적으로 회사가 사유 발생 후 5일 이내 신고|Thông thường công ty khai trong 5 ngày từ khi đủ điều kiện|ပုံမှန် ကုမ္ပဏီမှ ၅ ရက်အတွင်းတင်',
    '入职日和劳动条件/个人编号或基础年金番号等单位所需信息|入社日と労働条件/個人番号または基礎年金番号等|Start date and terms/My Number or pension number as requested|입사일과 근로조건/마이넘버나 기초연금번호 등|Ngày vào làm và điều kiện lao động/My Number hoặc mã hưu trí theo yêu cầu|အလုပ်စရက်နှင့် စည်းကမ်း/My Number သို့မဟုတ် ပင်စင်နံပါတ်',
    '先问人事是否符合条件和加入日。取得证明后另查国保退出手续，稍后通过ねんきんネット核对记录。|人事に加入日を聞き、国保脱退の要否と年金記録を確認。|Confirm eligibility and start date with HR. Check NHI withdrawal and review pension records.|인사팀에 대상 여부와 가입일을 확인하고 국보 탈퇴를 별도로 확인하세요. 이후 넨킨넷에서 기록을 보세요.|Hỏi nhân sự về điều kiện và ngày tham gia, kiểm tra thủ tục rút bảo hiểm quốc dân rồi xem hồ sơ trên Nenkin Net.|အကျုံးဝင်မှုနှင့် စရက်ကို ဝန်ထမ်းရေးရာတွင် မေးပါ။ အာမခံဟောင်းထွက်မှုနှင့် Nenkin Net မှတ်တမ်းစစ်ပါ။',
    '社会保険の資格取得日はいつですか。','社保 厚生年金 入社');
  entry('continuation health insurer premium B4 nhi,pension knowledge-medical',
    '退职后继续原医保|健康保険の任意継続|Continue employee health insurance|퇴직 후 건강보험 임의계속|Tiếp tục bảo hiểm sau nghỉ việc|အလုပ်ထွက်ပြီး အာမခံဆက်ထားခြင်း',
    '以协会健保为例，退职前连续参保至少 2 个月等条件适用|協会けんぽで退職日まで継続2か月以上の加入等|Kyokai Kenpo example, including two continuous months of coverage through departure|협회건보의 경우 퇴직 전 2개월 이상 연속 가입 등 요건 충족자|Ví dụ với Kyokai Kenpo, cần đáp ứng điều kiện như tham gia liên tục ít nhất 2 tháng trước khi nghỉ|Kyokai Kenpo တွင် အလုပ်မထွက်မီ အနည်းဆုံး ၂ လဆက်ဝင်ခြင်း စသည့် သတ်မှတ်ချက်ပြည့်သူ',
    '资格丧失日起 20 日内，第 20 天为休息日时按协会说明顺延|資格喪失日から20日以内、20日目が土日祝なら翌営業日|Within 20 days from loss of eligibility, next business day if day 20 falls on a weekend or holiday|자격 상실일부터 20일 이내. 마지막 날이 휴일이면 협회 안내 확인|Trong 20 ngày từ ngày mất tư cách. Nếu ngày cuối là ngày nghỉ, tra hướng dẫn gia hạn|အကျုံးဝင်မှုဆုံးမှ ရက် ၂၀ အတွင်း။ နောက်ဆုံးရက်ပိတ်လျှင် ရုံးညွှန်ကြားချက်စစ်ပါ',
    '任意继续申请书/原保险信息/扶养家属资料（如适用）|資格取得申出書/旧資格の情報/扶養資料（該当時）|Continuation form/Former plan details/Dependent evidence if applicable|임의계속 신청서/기존 보험 정보/해당 시 피부양자 서류|Đơn tiếp tục/Thông tin bảo hiểm cũ/Hồ sơ người phụ thuộc nếu có|ဆက်ဝင်လွှာ/အာမခံဟောင်းအချက်အလက်/လိုလျှင် မှီခိုသူစာရွက်',
    '向原保险方核对受理期限和保费，与国保比较后尽早提交。其他健康保险组合请查各自规定。|元の保険者に期限と保険料を確認し、国保と比較。健保組合は各組合に相談。|Compare the quoted premium with NHI. Confirm receipt deadlines with your own insurer before filing.|기존 보험자에게 기한과 비용을 확인하고 국보와 비교해 일찍 신청하세요. 다른 조합은 자체 규정을 확인하세요.|Hỏi nơi cũ về hạn và phí, so sánh với bảo hiểm quốc dân rồi nộp sớm. Quỹ khác có quy định riêng.|ရက်နှင့်ကြေးကို မူလအဖွဲ့ထံမေးပြီး အမျိုးသားအာမခံနှင့် နှိုင်း၍ စောစောတင်ပါ။ အခြားအဖွဲ့ စည်းကမ်းကွာနိုင်သည်။',
    '任意継続の保険料と必着日を教えてください。','離職 任意継続 協会けんぽ');
  entry('medical health insurer check G4 deduction,nhi medical-help',
    '高额疗养费|高額療養費|High medical expenses benefit|고액요양비|Trợ cấp chi phí y tế cao|ကုသစရိတ်ကြီးမားမှုထောက်ပံ့ကြေး',
    '医保范围内的自付费用较高时|保険診療の自己負担が高い場合|High out-of-pocket costs for insured care|보험 적용 진료의 본인 부담이 큰 분|Người tự trả nhiều cho điều trị thuộc bảo hiểm|အာမခံအကျုံးဝင် ကုသစရိတ် မိမိပေးငွေများသူ',
    '按诊疗月份核对，住院前也可咨询|診療月ごとに確認。入院前の相談も可|Check each calendar month or ask before admission|진료 월별 확인. 입원 전 상담 가능|Xét theo tháng điều trị, có thể hỏi trước nhập viện|ကုသလအလိုက် စစ်ပါ။ မတက်မီ မေးနိုင်သည်',
    '保险资格信息/按月份分类的收据/保险方指定申请表|資格情報/月別領収書/保険者指定の申請書|Coverage details/Monthly receipts/Insurer form|보험 자격 정보/월별 영수증/보험자 지정 신청서|Thông tin bảo hiểm/Hóa đơn theo tháng/Đơn của bên bảo hiểm|အာမခံစာ/လအလိုက် ပြေစာ/အာမခံအဖွဲ့ပုံစံ',
    '向诊疗时的保险方核对当月适用的年龄、收入档和合算条件。单间差额等保险外费用另计。|診療時の保険者に対象月の所得区分・年齢・合算条件を確認。差額ベッド代等は別です。|Ask the insurer for that month about income, age and aggregation rules. Uninsured extras such as private room charges are separate.|진료 당시 보험자에게 연령, 소득 구간과 합산 조건을 확인하세요. 상급 병실료 등 비급여는 별도입니다.|Hỏi bên bảo hiểm lúc điều trị về tuổi, mức thu nhập và cách cộng chi phí. Phụ phí phòng riêng và khoản ngoài bảo hiểm tính riêng.|ကုသချိန်အာမခံထံ အသက်၊ ဝင်ငွေ၊ ပေါင်းတွက်နည်းမေးပါ။ သီးသန့်ခန်းစသည့် အကျုံးမဝင်ကြေး သီးခြားဖြစ်သည်။',
    '高額療養費の対象になるか確認したいです。','医疗费 住院 限度額');

  entry('pension pension pension premium D6 relief,student knowledge-pension',
    '退职后转国民年金|退職後の国民年金第1号への切替|National Pension after leaving work|퇴직 후 국민연금 전환|Chuyển lương hưu khi nghỉ việc|အလုပ်ထွက်ပြီး ပင်စင်ပြောင်းခြင်း',
    '日本居住、20 至未满 60 岁、退职后需转为第 1 号的人|国内在住の20歳以上60歳未満で退職後に第1号になる人|Residents aged 20–59 switching to category 1 after leaving work|퇴직 후 1호 전환이 필요한 일본 거주 20세 이상 60세 미만인 분|Người sống tại Nhật từ 20 đến dưới 60 tuổi cần chuyển sang nhóm 1 sau nghỉ việc|အသက် ၂၀ မှ ၆၀ မပြည့် ဂျပန်နေ အလုပ်ထွက်ပြီး အမျိုးအစား ၁ ပြောင်းရန်လိုသူ',
    '此类转换从退职次日起 14 日内|退職日の翌日から14日以内|Within 14 days from the day after leaving work|퇴직 다음 날부터 14일 이내|Trong 14 ngày từ hôm sau ngày nghỉ|ထွက်ပြီး နောက်နေ့မှ ၁၄ ရက်အတွင်း',
    '基础年金番号或个人编号资料/身份证明/离职票等资格丧失日期证明|基礎年金番号または個人番号の資料/本人確認書類/離職票等の喪失日資料|Pension number or My Number evidence/ID/Separation record or similar date proof|기초연금번호 또는 마이넘버/신분증/이직표 등 자격 상실일 증명|Mã hưu trí hoặc My Number/Giấy tờ tùy thân/Giấy chứng minh ngày mất tư cách|ပင်စင်နံပါတ် သို့မဟုတ် My Number/သက်သေခံကတ်/အကျုံးဝင်မှုဆုံးရက်စာ',
    '先排除已加入新单位厚生年金或符合第 3 号的情况。向住所地年金窗口申报，缴费困难时询问减免。|再就職や第3号の対象か確認し、市区町村に届出。納付困難なら免除も相談。|Check new employment and category 3 coverage first. File locally and ask about exemptions if needed.|새 직장 후생연금과 3호 대상 여부를 확인하세요. 주소지에 신고하고 납부가 어렵다면 면제 상담을 받으세요.|Kiểm tra bảo hiểm hưu trí nơi mới và diện nhóm 3. Khai tại địa phương, hỏi về miễn giảm nếu khó đóng.|အလုပ်သစ်ပင်စင်နှင့် အမျိုးအစား ၃ ဝင်မဝင်စစ်ပါ။ ဒေသတွင်တင်၍ အခက်ရှိလျှင် လျှော့ပေါ့ခွင့်မေးပါ။',
    '国民年金への切替が必要ですか。','离职 国民年金 失业');
  entry('student pension pension premium C0,B1 record,relief knowledge-pension',
    '学生纳付特例|学生納付特例|Student pension payment deferral|학생납부특례|Hoãn đóng lương hưu cho sinh viên|ကျောင်းသားပင်စင်ရွှေ့ဆိုင်းခြင်း',
    '国民年金参保学生，需符合学校和本人收入等条件|対象校に在学し本人所得等の要件を満たす学生|Insured students meeting school and individual income conditions|학교와 본인 소득 조건을 충족하는 국민연금 가입 학생|Sinh viên tham gia hưu trí quốc dân đủ điều kiện về trường và thu nhập cá nhân|ကျောင်းနှင့် ကိုယ်ပိုင်ဝင်ငွေ သတ်မှတ်ချက်ပြည့်သော ပင်စင်ဝင်ကျောင်းသား',
    '按 4 月至次年 3 月的年度申请。补办时逐月查可追溯期间|4月から翌3月の年度ごと。遡及できる月を確認|Apply per April–March year. Check past months separately|4월부터 다음 해 3월까지 연도별 신청. 소급은 월별 확인|Theo năm từ tháng 4 đến tháng 3 năm sau. Kiểm tra từng tháng nếu xin hồi tố|ဧပြီမှ နောက်မတ်အထိ နှစ်အလိုက်။ နောက်ပြန်တင်လျှင် လအလိုက်စစ်ပါ',
    '年金号码等/有效学生证复印件或在学证明原件/申请年度|年金番号等/学生証の写しまたは在学証明書原本/申請年度|Pension details/Student ID copy or original enrollment certificate/Application year|연금번호 등/유효한 학생증 사본 또는 재학증명서 원본/신청 연도|Mã hưu trí/Bản sao thẻ sinh viên còn hạn hoặc bản gốc giấy xác nhận đang học/Năm xin|ပင်စင်နံပါတ်/သက်တမ်းရှိ ကျောင်းကတ်မိတ္တူ သို့မဟုတ် ကျောင်းတက်ကြောင်းမူရင်း/တင်မည့်နှစ်',
    '学生证背面有有效期时也要复印。确认批准月份，延期期间如未追缴，不计入老龄基础年金额。|期限が裏面にあれば両面を提出。承認月を確認。追納しない期間は老齢基礎年金額に反映されません。|Copy both sides if dates are on the back. Check approved months. Deferred months do not increase the basic old-age pension amount without later payment.|뒷면에 유효 기간이 있으면 함께 복사하세요. 승인 월을 확인하세요. 추납하지 않은 유예 기간은 노령기초연금액에 반영되지 않습니다.|Sao cả mặt sau nếu ghi hạn. Kiểm tra tháng được duyệt. Thời gian hoãn không đóng bù không được tính vào số tiền lương hưu cơ bản.|နောက်ဘက်တွင် သက်တမ်းပါလျှင် ကူးပါ။ ခွင့်ပြုလ စစ်ပါ။ ဆိုင်းငံ့ကာလကို ပြန်မသွင်းလျှင် အခြေခံပင်စင်ငွေတွင် မတွက်ပါ။',
    '学生納付特例を年度ごとに申請したいです。','学生年金 学生免除 学特');
  entry('relief pension pension premium B2,B1 student,record knowledge-pension',
    '年金免除与缓缴|国民年金保険料免除・納付猶予|Pension exemption or deferment|연금 면제·유예|Miễn hoặc hoãn đóng lương hưu|ပင်စင်ကြေးလျှော့ပေါ့ခြင်း',
    '缴费困难或失业的国民年金参保人，学生另查特例|支払いが困難な人。学生は学生納付特例を確認|People struggling to pay. Students should check the student scheme|납부 곤란·실직 상태인 국민연금 가입자. 학생은 특례 확인|Người tham gia hưu trí khó đóng hoặc thất nghiệp. Sinh viên xem diện riêng|ပေးရန်ခက်သူ၊ အလုပ်လက်မဲ့ ပင်စင်ဝင်သူ။ ကျောင်းသား သီးခြားစစ်ပါ',
    '尽快咨询。通常最早可追溯到申请时点的 2 年 1 个月前，逐月确认|原則申請時点の2年1か月前まで、月別に確認|Ask promptly. Generally up to 25 months back, checked month by month|빨리 상담하세요. 통상 신청 시점부터 2년 1개월 전까지 월별 확인|Hỏi sớm. Thường có thể xét từng tháng lùi tới 2 năm 1 tháng khi nộp|စောစောမေးပါ။ ပုံမှန် ၂ နှစ် ၁ လအထိ နောက်ပြန်၍ လအလိုက်စစ်ပါ',
    '身份及年金资料/申请年度/失业特例所需离职票等|本人・年金情報/年度/失業特例なら離職票等|Identity and pension details/Year/Job separation evidence if applicable|신분·연금 자료/신청 연도/실업 특례용 이직표 등|Giấy tờ cá nhân và hưu trí/Năm xin/Giấy nghỉ việc nếu xin diện thất nghiệp|သက်သေခံနှင့် ပင်စင်စာ/တင်မည့်နှစ်/အလုပ်လက်မဲ့အတွက် ထွက်စာ',
    '分别核对收入审查范围与年龄条件。获部分免除后，剩余应缴部分仍需缴纳。|所得審査の対象と年齢条件を確認。一部免除では残りの納付が必要です。|Check whose income is assessed and the age rules. Pay the outstanding portion after any partial exemption.|소득 심사 범위와 나이 요건을 확인하세요. 일부 면제 후 남은 금액은 납부해야 합니다.|Kiểm tra phạm vi xét thu nhập và tuổi. Miễn một phần vẫn phải đóng phần còn lại.|ဝင်ငွေစစ်ဆေးမှုနှင့် အသက်သတ်မှတ်ချက် စစ်ပါ။ တစ်စိတ်တစ်ပိုင်းသာ ကင်းလွတ်လျှင် ကျန်ငွေပေးရမည်။',
    '失業による特例免除について相談したいです。','失业 年金减免');
  entry('record pension net check B6 employee,student knowledge-pension',
    '查询年金记录|ねんきんネットの記録確認|Check pension records|연금기록 조회|Tra cứu hồ sơ lương hưu|ပင်စင်မှတ်တမ်းစစ်ခြင်း',
    '核对入职、退职或在学期间的加入记录时|入退社や在学中の記録を調べたい人|Checking work or study periods|입사·퇴사·재학 기간 기록을 확인할 분|Người kiểm tra hồ sơ khi đi làm, nghỉ việc hoặc đi học|အလုပ်ဝင်ထွက်၊ ကျောင်းတက်ကာလ စစ်သူ',
    '收到通知或身份变动后核对|通知受領時や異動後に確認|After a notice or change of status|통지 수령 또는 신분 변경 후|Sau thông báo hoặc thay đổi tình trạng|စာရပြီး သို့မဟုတ် အခြေအနေပြောင်းပြီးနောက်',
    '官方账号登录方式/需要核对的年月和单位名称|公式ログイン手段/年月と勤務先名|Official sign-in method/Dates and employer names|공식 로그인 수단/확인할 연월과 회사명|Cách đăng nhập chính thức/Tháng, năm và tên công ty|တရားဝင်ဝင်နည်း/နှစ်လနှင့် ကုမ္ပဏီအမည်',
    '在ねんきんネット查看逐月记录。发现空白先确认更新进度，再向年金事务所咨询。请只在官方页面输入认证信息。|月別記録を確認。空白は反映時期を確認し年金事務所へ。認証情報は公式サイトだけに入力。|Check each month in Nenkin Net. Ask about posting delays and unresolved gaps. Sign in only on the official service.|넨킨넷에서 월별로 보세요. 누락 시 갱신 상황을 확인하고 연금사무소에 문의하세요. 인증 정보는 공식 사이트에만 입력하세요.|Xem từng tháng trên Nenkin Net. Nếu thiếu, kiểm tra tiến độ cập nhật rồi hỏi văn phòng hưu trí. Chỉ đăng nhập trên trang chính thức.|Nenkin Net တွင် လစဉ်စစ်ပါ။ လစ်လပ်ပါက ပြင်ဆင်မှုမေးပြီး ပင်စင်ရုံးကို ဆက်သွယ်ပါ။ တရားဝင်ဆိုက်တွင်သာ အကောင့်ဝင်ပါ။',
    'この月の加入記録を確認したいです。','年金查询 nenkin net');

  entry('yearend tax employer check C2 withholding,filing tax-tools',
    '转职后的年末调整|中途就職者の年末調整|Year-end adjustment after a job change|이직 후 연말정산|Điều chỉnh thuế khi chuyển việc|အလုပ်ပြောင်းပြီး နှစ်ကုန်အခွန်ညှိခြင်း',
    '年内换工作并符合新单位年末调整条件的人|年内に転職し年末調整の対象になる人|Eligible employees changing jobs during the year|올해 이직하고 새 직장의 연말정산 대상인 분|Người đổi việc trong năm đủ điều kiện quyết toán tại công ty mới|နှစ်တွင်း အလုပ်ပြောင်းပြီး နေရာသစ်တွင် နှစ်ကုန်ရှင်းခွင့်ရှိသူ',
    '按新单位的年末收件日提交|新勤務先の年末調整期限まで|By the new payroll deadline|새 직장의 연말 제출 기한까지|Theo hạn cuối năm của công ty mới|ကုမ္ပဏီသစ်သတ်မှတ်ရက်မတိုင်မီ',
    '当年前单位的源泉征收票/单位要求的申报表和扣除证明|同年の前職の源泉徴収票/申告書と控除証明|Earlier employer’s withholding slip for the same year/Payroll forms and deduction evidence|올해 전 직장 원천징수표/회사 지정 신고서와 공제 증명|Phiếu khấu trừ thuế năm nay ở nơi cũ/Tờ khai và chứng từ giảm trừ theo yêu cầu|ယခုနှစ် အလုပ်ဟောင်းအခွန်ဖြတ်စာ/သတ်မှတ်ပုံစံနှင့် နုတ်ယူခွင့်စာ',
    '请新单位确认应合并的工资。前职金额无法核实时，向前单位索取证明并核对自行申报的需要。|前職分を合算できるか給与担当に確認。不明なら前職に請求し確定申告の要否も確認。|Ask payroll which wages to combine. If amounts cannot be verified, request the slip and check individual filing.|합산할 급여를 확인하세요. 이전 금액이 불분명하면 전 직장에 서류를 요청하고 직접 신고 여부를 확인하세요.|Xác nhận các khoản lương cần gộp. Nếu chưa rõ số tiền, xin chứng từ nơi cũ và kiểm tra cần tự khai không.|ပေါင်းရမည့် လစာစစ်ပါ။ မရှင်းလျှင် နေရာဟောင်းထံ စာတောင်း၍ ကိုယ်တိုင်တင်ရန် လိုမလိုစစ်ပါ။',
    '前職の源泉徴収票はいつまでに提出しますか。','年底报税 年末調整');
  entry('filing tax tax check C3,G5 yearend,resident tax-tools',
    '工资收入者的确定申告|給与所得者の確定申告|Income tax return for employees|근로자 확정신고|Khai thuế thu nhập|လစာဝင်ငွေအခွန်တင်ပြခြင်း',
    '有多份工资、其他所得或未完成年末调整的人等|複数の給与や他の所得がある人など|Multiple employers, other income or incomplete year-end adjustment|급여가 여러 곳이거나 다른 소득이 있거나 연말정산을 못 한 분 등|Người nhận lương nhiều nơi, có thu nhập khác hoặc chưa quyết toán cuối năm|လစာရင်းမြစ်များသူ၊ အခြားဝင်ငွေရှိသူ သို့မဟုတ် နှစ်ကုန်မရှင်းသူ စသည်',
    '按所得年份查国税厅公告的申报期|所得年分の国税庁の申告期間を確認|Check the NTA filing window for the income year|소득 연도별 국세청 신고 기간 확인|Tra hạn của Cơ quan Thuế quốc gia theo năm thu nhập|ဝင်ငွေနှစ်အလိုက် အခွန်ဌာနရက်စစ်ပါ',
    '各单位源泉征收票/其他收入与必要费用记录/扣除证明|各社の源泉徴収票/他の収入・経費/控除証明|All withholding slips/Other income and expenses/Deduction evidence|각 회사 원천징수표/기타 수입과 필요경비 기록/공제 증명|Phiếu khấu trừ từng nơi/Thu khác và chi phí cần thiết/Chứng từ giảm trừ|အလုပ်တိုင်းမှ အခွန်ဖြတ်စာ/အခြားဝင်ငွေနှင့် အသုံးစရိတ်မှတ်တမ်း/နုတ်ယူခွင့်စာ',
    '区分工资收入和扣除费用后的所得，对照国税厅各项条件及例外。所得税无需申报时仍要另查住民税。|収入と所得を区別し、条件・例外を確認。所得税の申告不要でも住民税は別途確認。|Distinguish gross receipts from income after expenses and check exceptions. Review resident tax separately.|급여 수입과 경비 차감 후 소득을 구분해 조건과 예외를 보세요. 소득세 신고가 없어도 주민세는 따로 확인하세요.|Phân biệt lương và thu nhập sau chi phí, xem điều kiện và ngoại lệ. Dù không phải khai thuế thu nhập vẫn cần kiểm tra thuế cư trú.|လစာနှင့် စရိတ်နုတ်ပြီးဝင်ငွေ ခွဲ၍ ခြွင်းချက်စစ်ပါ။ ဝင်ငွေခွန်မတင်ရလည်း နေထိုင်သူခွန် သီးခြားစစ်ပါ။',
    '給与を二か所から受けています。申告が必要ですか。','报税 确定申报 副业 e-tax');
  entry('resident tax city check D4 assessment,filing tax-tools',
    '住民税申报|住民税の申告|Resident tax declaration|주민세 신고|Khai thuế cư trú|နေထိုင်သူအခွန်တင်ပြခြင်း',
    '需核实上一年度收入申报情况的居民，以下为新宿区示例|前年所得の申告を確認する人。新宿区の例|Residents checking prior income reporting, using Shinjuku as an example|전년도 소득 신고를 확인할 주민. 신주쿠구 예시|Cư dân kiểm tra khai thu nhập năm trước, ví dụ quận Shinjuku|မနှစ်ဝင်ငွေတင်မှုစစ်သူ။ Shinjuku ဥပမာ',
    '先确认当年 1 月 1 日住址及当地申报期|1月1日の住所地と申告期間を確認|Check the January 1 address and local filing period|해당 연도 1월 1일 주소와 지역 신고 기간 확인|Xem địa chỉ ngày 1 tháng 1 và hạn địa phương|ဇန်နဝါရီ ၁ ရက် လိပ်စာနှင့် ဒေသရက်စစ်ပါ',
    '上一年各项收入记录/扣除资料/已提交申报的记录|前年の収入資料/控除資料/申告済みの記録|Prior calendar year income/Deduction records/Previous filing receipts|전년도 수입 기록/공제 자료/기존 신고 기록|Thu nhập năm trước/Chứng từ giảm trừ/Hồ sơ đã khai|မနှစ်ဝင်ငွေ/နုတ်ယူခွင့်စာ/တင်ပြီးမှတ်တမ်း',
    '先查有无确申或单位工资报告。无收入时，办非课税证明或核算国保也可能需要申报，向当地税务窗口确认。|確定申告や給与支払報告書の有無を確認。収入ゼロでも証明や国保のため申告の要否を相談。|Check any national return or employer report. Even with no income, ask whether a declaration is needed for certificates or NHI.|확정신고나 회사 급여 보고 여부를 보세요. 무소득이어도 비과세 증명이나 국보 계산에 신고가 필요한지 지역에 문의하세요.|Kiểm tra tờ khai hoặc báo cáo lương của công ty. Kể cả không thu nhập, hỏi nơi ở về khai để lấy giấy miễn thuế hoặc tính bảo hiểm quốc dân.|အခွန်တင်မှု သို့မဟုတ် ကုမ္ပဏီလစာစာရင်းစစ်ပါ။ ဝင်ငွေမရှိလည်း ကင်းလွတ်စာနှင့် အာမခံတွက်ရန် တင်ရမရ ရုံးကိုမေးပါ။',
    '収入がない場合も住民税の申告が必要ですか。','市民税 区民税 无收入 零申报');
  entry('refund tax tax check G5 filing,deduction tax-tools',
    '所得税退税申报|還付申告|Income tax refund return|환급 신고|Khai hoàn thuế|အခွန်ပြန်တောင်းခြင်း',
    '没有确定申告义务但可能被多扣所得税的人|確定申告義務がなく所得税を納め過ぎた可能性がある人|Possible overpayment with no obligation to file a final return|확정신고 의무 없이 소득세를 더 냈을 수 있는 분|Người không bắt buộc khai nhưng có thể bị trừ thừa thuế thu nhập|တင်ရန်မလိုဘဲ ဝင်ငွေခွန်ပိုဖြတ်ခံရနိုင်သူ',
    '通常从所得年份次年 1 月 1 日起 5 年内|通常は翌年1月1日から5年間|Generally five years from January 1 of the following year|보통 소득이 발생한 다음 해 1월 1일부터 5년 이내|Thường trong 5 năm từ ngày 1 tháng 1 năm tiếp theo|ပုံမှန် နောက်နှစ် ဇန်နဝါရီ ၁ မှ ၅ နှစ်အတွင်း',
    '对应年源泉征收票/遗漏扣除的凭证/本人收款账户信息|対象年の源泉徴収票/控除資料/本人名義口座|Withholding slip/Deduction records/Own account details|해당 연도 원천징수표/누락 공제 증명/본인 계좌|Phiếu khấu trừ năm tương ứng/Chứng từ giảm trừ còn thiếu/Tài khoản cá nhân|ထိုနှစ်အခွန်ဖြတ်စာ/ကျန်နုတ်ယူခွင့်စာ/ကိုယ်ပိုင်ဘဏ်စာရင်း',
    '按年份整理扣除，核对已扣所得税后通过官方渠道申报。已有申报义务或已提交过申报的情形另查。|年別に控除と源泉税を確認。申告義務がある場合や申告済みの場合は手続きを別途確認。|Reconcile deductions and withholding per year. Different procedures may apply if filing was required or already completed.|연도별 공제와 원천징수액을 확인하고 공식 경로로 신고하세요. 신고 의무가 있거나 이미 신고했다면 절차를 따로 확인하세요.|Kiểm tra giảm trừ theo năm và thuế đã trừ rồi nộp qua kênh chính thức. Nếu đã khai hoặc bắt buộc khai, xem quy trình riêng.|နှစ်အလိုက် နုတ်ယူခွင့်နှင့် ဖြတ်ငွေစစ်၍ တရားဝင်လမ်းမှတင်ပါ။ တင်ရန်လိုသူ သို့မဟုတ် တင်ပြီးသူ သီးခြားစစ်ပါ။',
    '還付申告の対象になりますか。','退税 税金返还');
  entry('deduction tax tax check C4 medical,refund tax-tools',
    '医疗费扣除|医療費控除の手続き|Medical expense deduction|의료비 공제|Khấu trừ chi phí y tế|ဆေးကုသစရိတ် အခွန်လျှော့ခြင်း',
    '办理所得税申报时需核对医疗费用扣除的人|所得税で医療費控除を検討する人|People reviewing deductible medical expenses|소득세 신고 시 의료비 공제를 확인할 분|Người muốn kiểm tra giảm trừ chi phí y tế khi khai thuế|ကုသစရိတ် နုတ်ယူခွင့်စစ်သူ',
    '按实际支付年份汇总，随所得税申报|支払った年ごとに集計し申告|Group by year paid and file with the return|실제 지급 연도별로 합산해 소득세 신고 시 제출|Cộng theo năm thực trả và nộp cùng tờ khai thu nhập|ပေးခဲ့သည့်နှစ်အလိုက် ပေါင်း၍ ဝင်ငွေခွန်နှင့်တင်ပါ',
    '医疗费通知或领收书/保险补偿记录/医疗费扣除明细表|医療費通知・領収書/補填額の資料/医療費控除の明細書|Medical notices or receipts/Reimbursement records/Expense statement|의료비 통지서나 영수증/보험 보상 기록/의료비 공제 명세서|Thông báo chi phí hoặc biên lai/Hồ sơ bồi hoàn/Bảng kê giảm trừ|ကုသစရိတ်စာ သို့မဟုတ် ပြေစာ/အာမခံပြန်ပေးငွေစာ/နုတ်ယူစာရင်း',
    '分人、分机构填明细，核对补偿。依据收据填报时一般从申报期限等起留存收据 5 年。与医保高额疗养费分开办理。|人・医療機関別に補填額を確認。領収書から記載した場合は原則申告期限等から5年保存。高額療養費とは別の手続き。|List patients, providers and reimbursements. Generally retain receipts used for five years from the applicable filing deadline. This is separate from the health insurance benefit.|사람·기관별 비용과 보상액을 확인하세요. 영수증 기준이면 보통 신고 기한 등부터 5년간 보관하세요. 고액요양비와는 별도입니다.|Kê theo người và cơ sở, kiểm tra khoản bồi hoàn. Nếu dựa trên biên lai, thường giữ 5 năm tính từ hạn khai. Thủ tục này riêng với trợ cấp chi phí cao.|လူနှင့်ဆေးရုံအလိုက် ခွဲ၍ ပြန်ရငွေစစ်ပါ။ ပြေစာဖြင့်တင်လျှင် ပုံမှန် နောက်ဆုံးတင်ရက်မှ ၅ နှစ်သိမ်းပါ။ စရိတ်ကြီးအာမခံနှင့် သီးခြားဖြစ်သည်။',
    '医療費控除の明細書を確認したいです。','医药费 医療費控除');

  entry('copy proof city example D0 assessment,seal local-life',
    '住民票副本|住民票の写し|Residence certificate|주민표 사본|Bản sao phiếu cư trú|နေထိုင်သူမှတ်တမ်းမိတ္တူ',
    '需要证明登记地址或家庭成员的人|住所や世帯を証明する人|Proof of registered address or household|등록 주소나 세대원 증명이 필요한 분|Người cần chứng minh địa chỉ đăng ký hoặc thành viên hộ|လိပ်စာ သို့မဟုတ် အိမ်ထောင်စုဝင် သက်သေလိုသူ',
    '申请前向接收方询问出具日期限制|提出先に発行日の条件を確認|Ask the recipient how recent the copy must be|신청 전 제출처에 발급일 제한 확인|Hỏi nơi nhận về giới hạn ngày cấp trước khi xin|ထုတ်ရက်ကန့်သတ်ချက်ကို လက်ခံသူထံမေးပါ',
    '身份证明/本人或全户的范围/需要列出的项目|本人確認書類/本人分・世帯全員の別/必要な記載事項|ID/Individual or household/Fields requested|신분증/본인 또는 세대 전체/표시할 항목|Giấy tờ tùy thân/Cá nhân hay cả hộ/Mục cần ghi|သက်သေခံကတ်/တစ်ဦး သို့မဟုတ် တစ်စုလုံး/ဖော်ပြရန်အချက်များ',
    '确认是否需世带主、关系、国籍或在留信息。仅在接收方有权且明确要求时选择个人编号。代办请另查委任状。|世帯主・続柄・国籍・在留情報の要否を確認。個人番号は認められた提出先が求める場合だけ。代理は委任状を確認。|Confirm household and residence fields. Include My Number only for an authorized recipient that requests it. Check proxy rules.|세대주·관계·국적·체류 정보 필요 여부를 확인하세요. 마이넘버는 제출처가 권한이 있고 명시적으로 요구할 때만 선택하세요. 대리 신청은 위임장도 확인하세요.|Hỏi có cần chủ hộ, quan hệ, quốc tịch hoặc thông tin cư trú không. Chỉ ghi My Number khi bên nhận có quyền và yêu cầu rõ. Nếu nhờ người khác, kiểm tra giấy ủy quyền.|အိမ်ဦးစီး၊ တော်စပ်မှု၊ နိုင်ငံသားနှင့် နေထိုင်ခွင့် လိုမလိုစစ်ပါ။ လက်ခံသူက တရားဝင်ခွင့်ရှိပြီး တောင်းမှသာ My Number ထည့်ပါ။ ကိုယ်စားလှယ်အတွက် လွှဲစာစစ်ပါ။',
    '必要な項目だけを記載した住民票をお願いします。','住民票 居住证明 住所证明 じゅうみんひょう juminhyo');
  entry('assessment proof city example D1,D4 paid,resident local-life',
    '课税及非课税证明|課税・非課税証明書|Tax assessment or non-taxation certificate|과세·비과세증명서|Giấy chứng nhận chịu hoặc miễn thuế|အခွန်သတ်မှတ်ချက် သို့မဟုတ် ကင်းလွတ်ကြောင်း',
    '证明所得或住民税课税情况，常见于在留、住房材料|所得や住民税の課税状況を証明する人|Proof of income or resident tax assessment|체류·주거 등에 소득이나 주민세 과세 증명이 필요한 분|Người cần chứng minh thu nhập hoặc thuế cư trú để làm hồ sơ cư trú, nhà ở|ဝင်ငွေ သို့မဟုတ် နေထိုင်သူခွန် သက်သေလိုသူ',
    '按证明年度的 1 月 1 日住址查发证地，新年度签发日另查|証明年度の1月1日の住所地と発行開始日を確認|Check the address on January 1 of the fiscal year and the first date available|증명 연도 1월 1일 주소지와 새 연도 발급일 확인|Xác định nơi cấp theo địa chỉ ngày 1 tháng 1 của năm chứng nhận, hỏi ngày cấp năm mới|ထောက်ခံနှစ် ဇန်နဝါရီ ၁ လိပ်စာနှင့် နှစ်သစ်ထုတ်ရက် စစ်ပါ',
    '所需证明年度/当年 1 月 1 日住址/身份证明|必要年度/1月1日の住所/本人確認書類|Fiscal year/January 1 address/ID|증명 연도/해당 연도 1월 1일 주소/신분증|Năm chứng nhận/Địa chỉ ngày 1 tháng 1 năm đó/Giấy tờ tùy thân|ထောက်ခံနှစ်/ထိုနှစ် ဇန်နဝါရီ ၁ လိပ်စာ/သက်သေခံကတ်',
    '例如 2026 年度证明通常反映 2025 年所得。搬家后先查原自治体。无收入或未申报时，先问是否需要补申报。|例として2026年度は通常2025年の所得。転居後は旧自治体を確認。未申告なら申告の要否を相談。|For example, FY2026 normally reflects 2025 income. Check the former municipality after moving and ask about missing income declarations.|예를 들어 2026년도 증명은 보통 2025년 소득입니다. 이사했다면 이전 주소지에, 무소득·미신고라면 추가 신고 여부를 문의하세요.|Ví dụ giấy năm 2026 thường ghi thu nhập 2025. Nếu đã chuyển nhà, hỏi nơi cũ. Nếu không thu nhập hoặc chưa khai, hỏi cần khai bổ sung không.|ဥပမာ 2026 စာသည် ပုံမှန် 2025 ဝင်ငွေကိုပြသည်။ ပြောင်းပြီးလျှင် ရုံးဟောင်းမေးပါ။ ဝင်ငွေမရှိ သို့မဟုတ် မတင်ရသေးလျှင် ထပ်တင်ရန်လိုမလိုမေးပါ။',
    '所得金額が載った課税証明書をお願いします。','课税证明书 非课税证明书 所得证明 收入证明 kazei 所得証明');
  entry('paid proof city example D1 assessment,national local-life',
    '住民税纳税证明|住民税の納税証明書|Resident tax payment certificate|주민세 납세증명서|Giấy chứng nhận đã nộp thuế cư trú|နေထိုင်သူအခွန်ဆောင်ကြောင်း',
    '需要证明地方税已缴及未缴情况的人|住民税の納付状況の証明が必要な人|Proof of local tax payments|지방세 납부·체납 증명이 필요한 분|Người cần chứng minh thuế địa phương đã nộp và còn nợ|ဒေသခွန်ပေးပြီးနှင့် ကျန်ငွေသက်သေလိုသူ',
    '按征税自治体、年度查询，刚缴款时确认入账日|課税自治体と年度を確認。直近の納付は反映日も確認|Check the levying municipality, year and posting delay|과세 지역과 연도별 확인. 최근 납부 시 반영일 확인|Tra địa phương, năm thuế và ngày cập nhật nếu mới nộp|အခွန်ကောက်ဒေသ၊ နှစ်နှင့် လတ်တလော စာရင်းဝင်ရက်စစ်ပါ',
    '身份证明/税种、年度/近期领收书（刚缴纳时）|本人確認書類/税目と年度/直近の領収書|ID/Tax and fiscal year/Recent receipt if just paid|신분증/세목·연도/최근 납부한 영수증|Giấy tờ tùy thân/Loại và năm thuế/Biên lai nếu mới nộp|သက်သေခံကတ်/အခွန်အမျိုးအစားနှင့်နှစ်/မကြာမီပေးထားလျှင် ပြေစာ',
    '确认需要缴款记录还是课税金额。新宿区对非课税年度不出具该纳税证明，应问接收方能否改交非课税证明。|納付と課税を区別。新宿区では非課税年度の納税証明書は発行されないため提出先に代替を確認。|Distinguish payment from assessment. Shinjuku does not issue this for non-taxable years. Ask what alternative is accepted.|납부 내역과 과세액 중 무엇이 필요한지 보세요. 신주쿠구는 비과세 연도에 이 납세증명서를 발급하지 않으므로 비과세 증명으로 대체 가능한지 문의하세요.|Phân biệt lịch sử nộp và số thuế ấn định. Shinjuku không cấp giấy nộp thuế này cho năm miễn thuế. Hỏi nơi nhận có thể thay bằng giấy miễn thuế không.|ပေးငွေ သို့မဟုတ် သတ်မှတ်ငွေ လိုမလိုခွဲပါ။ Shinjuku တွင် ကင်းလွတ်နှစ်အတွက် ဤစာမထုတ်ပါ။ ကင်းလွတ်စာဖြင့် အစားထိုးနိုင်မနိုင်မေးပါ။',
    '住民税の納税証明書を取得したいです。','納税証明書 纳税证明 完税证明 nozei');
  entry('national proof tax taxcert C5 paid,assessment tax-tools',
    '国税纳税证明|国税の納税証明書|National tax certificate|국세 납세증명서|Chứng nhận thuế quốc gia|နိုင်ငံတော်အခွန်သက်သေခံစာ',
    '接收方明确要求税务署出具的国税证明时|税務署発行の証明を求められた人|When a national tax office certificate is requested|세무서 발급 국세 증명을 요청받은 분|Người được yêu cầu giấy thuế quốc gia do cơ quan thuế cấp|အခွန်ရုံးထုတ် နိုင်ငံတော်အခွန်စာ လိုသူ',
    '先确认税种、年分和证明编号|請求前に税目・年分・種類を確認|Confirm tax, year and certificate type before requesting|세목·연도·증명서 번호 확인|Xác nhận loại thuế, năm và số mẫu|အမျိုးအစား၊ နှစ်နှင့် ပုံစံနံပါတ်စစ်ပါ',
    '证明类别和年份/身份证明或电子认证/领取方式|証明の種類と年分/本人確認・電子認証/受取方法|Type and year/ID or digital credentials/Delivery method|종류와 연도/신분증 또는 전자 인증/수령 방법|Loại giấy và năm/Giấy tờ tùy thân hoặc xác thực điện tử/Cách nhận|အမျိုးအစားနှင့်နှစ်/သက်သေခံကတ် သို့မဟုတ် အီလက်ထရွန်နစ်အတည်ပြုချက်/လက်ခံနည်း',
    '区分「その1」税额、「その2」所得与「その3」有无未缴税等。向管辖税务署或通过 e-Tax 申请。|その1は税額等、その2は所得、その3は未納の有無等。所轄税務署またはe-Taxで請求。|Type 1 covers tax amounts, type 2 income and type 3 unpaid tax status. Request through the tax office or e-Tax.|その1은 세액, その2는 소득, その3은 체납 여부 등입니다. 관할 세무서나 e-Tax에서 신청하세요.|その1 ghi số thuế, その2 thu nhập, その3 tình trạng nợ thuế. Xin tại cơ quan phụ trách hoặc qua e-Tax.|その1 အခွန်ငွေ၊ その2 ဝင်ငွေ၊ その3 ကျန်ငွေရှိမရှိ။ သက်ဆိုင်ရာရုံး သို့မဟုတ် e-Tax မှတင်ပါ။',
    '納税証明書の種類を確認したいです。','国税 納税証明 その1 その2 その3');
  entry('seal proof city check D2 copy,assessment local-life',
    '印章登记与印鉴证明|印鑑登録・印鑑登録証明書|Seal registration and certificate|인감등록 및 증명|Đăng ký và chứng nhận con dấu|တံဆိပ်မှတ်ပုံတင်နှင့်အထောက်အထား',
    '需要登记实印或取得已登记印章证明的人|実印の登録や証明が必要な人|Registering a seal or certifying an existing one|실인 등록이나 인감증명이 필요한 분|Người đăng ký con dấu hoặc xin chứng nhận dấu|တံဆိပ်မှတ်ပုံတင် သို့မဟုတ် ထောက်ခံစာလိုသူ',
    '签约前留出本人确认及可能的邮寄时间|契約前に本人確認・郵送の時間を確保|Allow time for identity checks and possible post before signing|계약 전 본인 확인·우편 기간 고려|Dành thời gian xác minh và gửi thư trước khi ký|စာချုပ်မချုပ်မီ အတည်ပြုနှင့် စာပို့ချိန်ချန်ပါ',
    '登记用印章和身份证明/已登记时按渠道备好印鉴登录证等|登録印と本人確認書類/登録済みなら交付方法に応じた登録証等|Seal and ID/Registration card or evidence for the chosen channel|등록할 도장과 신분증/등록 후 발급 시 인감등록증 등|Dấu và giấy tờ tùy thân/Thẻ đăng ký dấu nếu đã đăng ký, tùy cách xin|တံဆိပ်နှင့် သက်သေခံကတ်/တင်ပြီးပါက တံဆိပ်ကတ် စသည်',
    '先核对外文姓名与印面规则。新宿区部分情形需收到照会书再回窗口，登记与开证明分开确认。|外国人氏名と印面の条件を確認。新宿区では照会書が必要な場合があります。登録と交付を分けて確認。|Check name and seal rules. Shinjuku may require a mailed inquiry and return visit. Confirm registration and issue separately.|외국어 이름과 인면 규칙을 확인하세요. 신주쿠구에서는 조회서 수령 후 재방문이 필요할 수 있습니다. 등록과 증명 발급은 따로 확인하세요.|Kiểm tra quy định tên nước ngoài và mặt dấu. Shinjuku có thể yêu cầu trở lại sau khi nhận thư. Hỏi riêng việc đăng ký và cấp giấy.|နိုင်ငံခြားအမည်နှင့် တံဆိပ်စာစည်းကမ်းစစ်ပါ။ Shinjuku တွင် စာရပြီး ပြန်လာရနိုင်သည်။ မှတ်ပုံတင်နှင့် ထောက်ခံစာ သီးခြားမေးပါ။',
    '印鑑登録と証明書の交付を希望します。','印章证明 实印 印鑑証明');
  entry('withholding proof employer check D7,C2 yearend,filing tax-tools',
    '工资源泉征收票未收到|源泉徴収票が届かないとき|Missing withholding slip|원천징수표 미수령|Chưa nhận phiếu khấu trừ thuế|အခွန်ဖြတ်တောက်စာ မရရှိခြင်း',
    '应收到工资源泉征收票但未获交付的人|給与の源泉徴収票が交付されない人|Missing an employer-issued withholding slip|급여 원천징수표를 받지 못한 분|Người chưa được cấp phiếu khấu trừ lương|လစာအခွန်ဖြတ်စာ မရသေးသူ',
    '通常为次年 1 月 31 日前，中途退职通常为退职后 1 个月内|通常は翌年1月31日まで、中途退職は退職後1か月以内|Normally by January 31 next year or within one month of leaving midyear|보통 다음 해 1월 31일까지, 중도 퇴직 시 퇴직 후 1개월 이내|Thường trước hoặc vào 31 tháng 1 năm sau, nghỉ giữa năm thì trong 1 tháng từ khi nghỉ|ပုံမှန် နောက်နှစ် ဇန်နဝါရီ ၃၁ မကျော်မီ၊ နှစ်လယ်ထွက်လျှင် ၁ လအတွင်း',
    '单位资料/工资明细/索要记录和日期|勤務先情報/給与明細/請求の経緯と日付|Employer details/Payslips/Requests and dates|회사 정보/급여 명세/요청 기록과 날짜|Thông tin công ty/Phiếu lương/Lịch sử và ngày yêu cầu|ကုမ္ပဏီအချက်အလက်/လစာစာရင်း/တောင်းသည့်ရက်နှင့်မှတ်တမ်း',
    '向支付工资的单位索取。过期仍不交付时查国税厅不交付届。已收到后遗失的，联系单位补发。|支払者に請求し、期限後も未交付なら不交付届を確認。紛失時の再発行は勤務先へ。|Ask the employer first. After the deadline check the non-issuance procedure. For a lost slip request a replacement from payroll.|회사에 요청하고 기한 후에도 미발급이면 국세청 미교부 신고를 확인하세요. 분실은 회사에 재발급을 요청하세요.|Hỏi nơi trả lương. Nếu quá hạn vẫn chưa cấp, tra thủ tục báo chưa cấp với cơ quan thuế. Nếu mất, xin công ty cấp lại.|အလုပ်ရှင်ထံတောင်းပါ။ ရက်ကျော်၍မရလျှင် အခွန်ဌာန မထုတ်ပေးမှုတင်နည်းစစ်ပါ။ ပျောက်လျှင် ကုမ္ပဏီထံပြန်တောင်းပါ။',
    '給与所得の源泉徴収票を発行していただけますか。','源泉徴収票 源泉征收票 源泉票 gensen');

  entry('contract work employer check F4 employee,permission knowledge-parttime',
    '核对劳动条件通知书|労働条件通知書の確認|Review employment terms|근로조건 확인|Kiểm tra điều kiện lao động|အလုပ်အကိုင်စည်းကမ်းစစ်ခြင်း',
    '入职或续签劳动合同时|採用・契約更新時|Starting or renewing a job|입사 또는 근로계약 갱신 시|Người nhận việc hoặc gia hạn hợp đồng|အလုပ်ဝင် သို့မဟုတ် စာချုပ်သက်တမ်းတိုးသူ',
    '在订立合同时确认|契約締結時に確認|When concluding the contract|계약 체결 시|Khi ký hợp đồng|စာချုပ်ချုပ်ချိန်',
    '招聘信息/劳动条件通知书、合同/排班和工资说明|求人票/労働条件通知書・契約書/シフトと賃金の説明|Job listing/Terms notice and contract/Shift and pay details|채용 공고/근로조건 통지서·계약서/근무표와 급여 설명|Tin tuyển dụng/Thông báo điều kiện và hợp đồng/Lịch làm và thông tin lương|အလုပ်ခေါ်စာ/စည်းကမ်းစာနှင့် စာချုပ်/အလုပ်ချိန်နှင့် လစာဖော်ပြချက်',
    '比对工作内容和地点及变更范围、合同期限与续约、工资、休息和离职条件。请单位书面说明差异并保留副本。|業務・勤務地と変更範囲、期間・更新、賃金・休憩・退職条件を照合。相違点を確認し控えを保存。|Compare duties, location and possible changes, renewal, pay, breaks and exit terms. Ask about discrepancies and keep copies.|업무·장소와 변경 범위, 기간·갱신, 임금·휴게·퇴직 조건을 비교하세요. 차이는 서면으로 요청하고 사본을 보관하세요.|So sánh việc, nơi làm, phạm vi thay đổi, thời hạn, gia hạn, lương, nghỉ và thôi việc. Xin giải thích bằng văn bản và giữ bản sao.|အလုပ်၊ နေရာ၊ ပြောင်းနိုင်မှု၊ ကာလ၊ သက်တမ်းတိုး၊ လစာ၊ နားချိန်နှင့် ထွက်ခွင့် နှိုင်းပါ။ ကွာခြားချက်ကို စာဖြင့်မေး၍ မိတ္တူသိမ်းပါ။',
    '労働条件通知書をいただけますか。','打工合同 兼职劳动合同 就职');
  entry('unemployment work hello check F3 pension,nhi knowledge-career',
    '离职与雇用保险基本津贴|離職後の雇用保険基本手当|Unemployment benefit application|실업급여 신청|Trợ cấp thất nghiệp|အလုပ်လက်မဲ့အကျိုးခံစားခွင့်',
    '离职后有求职意愿和工作能力、需确认领取资格的人|離職後に働く意思と能力があり受給資格を確認する人|Jobseekers available for work who need an eligibility check|퇴직 후 구직 의사와 일할 능력이 있는 분|Người đã nghỉ, muốn tìm việc và có thể làm việc|အလုပ်ထွက်ပြီး ရှာလို၍ အလုပ်လုပ်နိုင်သူ',
    '收到离职票后尽早咨询，票未到也可问窗口|離職票受領後早めに相談。未交付でも問い合わせ可|Ask promptly after receiving the forms, or contact the office if missing|이직표 수령 후 신속히 상담. 미수령 시에도 문의 가능|Hỏi sớm khi nhận giấy nghỉ việc, chưa nhận cũng có thể hỏi|ထွက်စာရလျှင် ချက်ချင်းမေးပါ။ မရမီလည်းမေးနိုင်သည်',
    '离职票 1 和 2/身份、个人编号确认资料/本人账户等窗口要求材料|離職票1・2/本人・番号確認資料/本人名義口座等|Separation slips 1 and 2/Identity and number evidence/Own account and other documents as instructed|이직표 1·2/신분증·마이넘버/본인 계좌 등|Giấy nghỉ việc 1 và 2/Giấy tờ cá nhân và My Number/Tài khoản cá nhân và hồ sơ yêu cầu|ထွက်စာ ၁ နှင့် ၂/သက်သေခံနှင့် My Number/ကိုယ်ပိုင်ဘဏ်စာရင်း စသည်',
    '到住所管辖的 Hello Work 登记求职，核对离职理由并接受资格审查。后续按指定日期参加说明和认定。|管轄のハローワークで求職申込みと離職理由の確認。資格決定後は説明・認定の日程を確認。|Register with your local Hello Work, verify the separation reason and check eligibility. Note the assigned briefing and certification dates.|관할 헬로워크에 구직 등록하고 퇴직 사유와 수급 자격을 확인하세요. 지정일에 설명회와 인정 절차에 참여하세요.|Đăng ký tìm việc tại Hello Work nơi ở, kiểm tra lý do nghỉ và xét điều kiện. Dự buổi hướng dẫn và xác nhận đúng ngày hẹn.|ဒေသ Hello Work တွင် အလုပ်ရှာစာရင်းတင်၍ ထွက်ရခြင်းနှင့် အရည်အချင်းစစ်ပါ။ ချိန်းရက်တွင် ရှင်းလင်းပွဲနှင့် အတည်ပြုမှုတက်ပါ။',
    '離職票がまだ届いていません。どうすればいいですか。','失业金 失業給付 ハローワーク');
  entry('deposit work landlord contract F2 moveout,movein knowledge-moveout',
    '退房与押金结算|退去時の原状回復と敷金|Move-out and deposit settlement|퇴거와 보증금 정산|Trả nhà và tiền đặt cọc|အိမ်ပြောင်းနှင့်စပေါ်ငွေ',
    '准备退房或收到修缮费明细的租客|退去前や修繕費の請求を受けた借主|Tenants moving out or reviewing repair charges|퇴거 예정이거나 수리 명세를 받은 세입자|Người thuê sắp trả nhà hoặc nhận bảng phí sửa chữa|အိမ်ပြန်အပ်မည့် သို့မဟုတ် ပြင်ခစာရသူ',
    '按租约确认预告期限与交接日|契約の解約予告期限と立会日を確認|Check contractual notice and inspection dates|계약상 예고 기한과 인도일 확인|Xem hạn báo trước và ngày bàn giao trong hợp đồng|စာချုပ်ပါ ကြိုပြောရက်နှင့် အပ်ရက်စစ်ပါ',
    '租约与特约/入住和退房照片/修缮费清单|契約・特約/入退去の写真/修繕費明細|Lease and special clauses/Before and after photos/Itemized charges|임대차 계약과 특약/입주·퇴거 사진/수리비 명세|Hợp đồng và điều khoản riêng/Ảnh lúc vào và trả nhà/Bảng phí sửa chữa|ငှားစာချုပ်နှင့် အထူးစည်းကမ်း/ဝင်ထွက်ဓာတ်ပုံ/ပြင်ခစာရင်း',
    '逐项核对损伤原因、使用年限、负担范围及特约。对不明扣款先索取明细，再参照国交省指南沟通。|原因・経過年数・負担範囲と特約を項目別に確認。明細を取り寄せ、ガイドラインと照合。|Compare damage, age, allocation and special clauses. Request a breakdown and discuss it using the ministry guidance.|손상 원인과 사용 연수, 부담 범위와 특약을 확인하세요. 불명확한 공제는 명세를 요청하고 국토교통성 지침을 참고하세요.|Đối chiếu nguyên nhân hư hỏng, tuổi sử dụng, trách nhiệm và điều khoản. Xin chi tiết khoản trừ chưa rõ rồi tham khảo hướng dẫn của Bộ Đất đai và Giao thông.|ပျက်စီးရင်းမြစ်၊ သုံးနှစ်၊ တာဝန်နှင့် စည်းကမ်းစစ်ပါ။ မရှင်းသော ဖြတ်ငွေအတွက် အသေးစိတ်တောင်းပြီး ဝန်ကြီးဌာနလမ်းညွှန်နှင့် နှိုင်းပါ။',
    '敷金の精算明細を見せてください。','租房 押金不退 敷金返還');
  entry('school family education check F5,K3 child,copy family-school',
    '外国儿童公立小学初中入学|外国人の子どもの就学相談|Public school enrollment for foreign children|외국인 아동 취학|Nhập học trường công|နိုင်ငံခြားသားကလေးများ ကျောင်းအပ်ခြင်း',
    '希望在日本公立小学或初中入学、转学的外国家庭|公立小中学校への入学・転入を希望する外国人家庭|Families seeking admission or transfer to a public elementary or junior high school|공립 초·중학교 입학이나 전학을 원하는 외국인 가정|Gia đình nước ngoài muốn nhập hoặc chuyển trường tiểu học, THCS công lập|အစိုးရ မူလတန်း၊ အလယ်တန်း ဝင်ရန် သို့မဟုတ် ပြောင်းရန်လိုသော နိုင်ငံခြားမိသားစု',
    '住址确定后尽早联系教育委员会|住所決定後、早めに教育委員会へ|Contact the board as soon as the address is known|주소 확정 후 교육위원회에 빨리 문의|Liên hệ hội đồng giáo dục sớm khi có địa chỉ|လိပ်စာရလျှင် ပညာရေးအဖွဲ့ကို အမြန်မေးပါ',
    '住址和年龄资料/既往就学情况/日语支援需求|住所と年齢/就学歴/日本語支援の希望|Address and age/School history/Language support needs|주소와 나이 자료/이전 학교 기록/일본어 지원 필요 사항|Địa chỉ và tuổi/Quá trình học/Nhu cầu hỗ trợ tiếng Nhật|လိပ်စာနှင့် အသက်/ကျောင်းမှတ်တမ်း/ဂျပန်စာ အကူအညီလိုအပ်ချက်',
    '向市区町村教育委员会表达入学意愿，询问学区、资料和日语支援。另向学校确认入学时间、用品和午餐等费用。|教育委員会に希望を伝え、学区・書類・日本語支援を相談。学校に開始日や学用品・給食費を確認。|Ask the local board about placements, documents and language help. Confirm dates, supplies and meal costs with the school.|지역 교육위원회에 취학 의사를 밝히고 학구, 서류, 일본어 지원을 문의하세요. 학교에는 입학일과 준비물·급식비를 확인하세요.|Báo nguyện vọng và hỏi về tuyến trường, hồ sơ, hỗ trợ tiếng Nhật. Hỏi trường ngày nhập học, đồ dùng và tiền ăn.|ဒေသပညာရေးအဖွဲ့ကို တက်လိုကြောင်းပြော၍ ကျောင်းနယ်၊ စာရွက်နှင့် ဘာသာအကူမေးပါ။ ကျောင်းစရက်၊ ပစ္စည်းနှင့် နေ့လယ်စာခ ကျောင်းထံမေးပါ။',
    '転入学と日本語の支援について相談したいです。','义务教育 小学 转学 学区');
  entry('child family city check F6 school,movein family-school',
    '出生或迁入后申请儿童津贴|児童手当の認定請求|Child allowance after a birth or move|아동수당 신청|Trợ cấp trẻ em|ကလေးထောက်ပံ့ကြေး',
    '出生或跨自治体迁居后需申请儿童津贴的养育者|出生や転入で申請が必要な養育者|Caregivers needing to apply after a birth or move|출생이나 타 지역 전입 후 아동수당 신청이 필요한 보호자|Người nuôi trẻ cần xin trợ cấp sau sinh hoặc chuyển địa phương|မွေးဖွား သို့မဟုတ် မြို့ပြောင်းပြီး ကလေးထောက်ပံ့ကြေး လျှောက်ရန်လိုသူ',
    '尽快申请。月末附近跨月时要注意事由次日起 15 日的特例|早めに申請。月末付近は異動日の翌日から15日以内の特例に注意|Apply promptly. Check the 15-day exception counted from the day after a month-end event|신속히 신청. 월말에는 사유 발생 다음 날부터 15일 특례 확인|Nộp sớm. Gần cuối tháng lưu ý ngoại lệ 15 ngày tính từ hôm sau sự kiện|အမြန်တင်ပါ။ လကုန်နီးလျှင် ဖြစ်ရပ်နောက်နေ့မှ ၁၅ ရက် ခြွင်းချက်စစ်ပါ',
    '认定请求书/申请人收款账户/当地要求的家庭或保险资料|認定請求書/請求者名義の口座/世帯や保険の追加資料|Claim form/Applicant’s bank account/Household or insurance evidence as required|인정 청구서/신청인 계좌/지역에서 요구하는 가족·보험 자료|Đơn xin công nhận/Tài khoản người xin/Hồ sơ gia đình hoặc bảo hiểm theo địa phương|အသိအမှတ်ပြုလွှာ/လျှောက်သူဘဏ်စာရင်း/ဒေသတောင်းသည့် မိသားစု သို့မဟုတ် အာမခံစာ',
    '向住所地确认申请，公务员先问单位。出生登记或迁入后单独核对津贴受理，不要仅凭住址登记判断已申请。|住所地に確認し、公務員は勤務先へ相談。出生届・転入届と別に手当の受付を確認。|Check with the municipality, or the employer for civil servants. Confirm the allowance application separately from birth or address registration.|주소지에 신청하고 공무원은 먼저 직장에 문의하세요. 출생·전입 신고와 수당 접수를 별도로 확인하세요.|Hỏi nơi cư trú, công chức hỏi nơi làm trước. Kiểm tra riêng việc nhận đơn trợ cấp sau khai sinh hoặc chuyển đến.|နေရာရုံးမေးပါ။ အစိုးရဝန်ထမ်းဆို အလုပ်ဌာနအရင်မေးပါ။ မွေးစာရင်း သို့မဟုတ် မြို့ဝင်စာတင်ပြီး ထောက်ပံ့ကြေးလက်ခံမှု သီးခြားစစ်ပါ။',
    '児童手当の申請に必要なものは何ですか。','儿童补贴 育儿 生孩子 児童手当');
  return {records,sources,local};
})();
