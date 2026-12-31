'use strict';
// v1.2: regional navigation, emergency resources, FAQ and local print checklist.
const SUPPORT_LANG=['zh','zh-Hant','ja','en','ko','vi','my'];
const STEXT={
zh:['日本生活支援','按地区查找官方生活信息、咨询与求助渠道。','地区生活导航','紧急求助','多语言咨询','常见问题','材料检查清单','选择都道府县','都道府县官网','查找市区町村官网','各地外国人咨询窗口','垃圾分类、住址登记、地方医疗与防灾信息请在所属市区町村官网确认。','紧急情况请直接拨打对应号码。','警察：犯罪、事故','消防、救护：火灾、急病、重伤','海上事件、事故','请告知地点、发生了什么以及是否有人受伤。','非紧急咨询','官方信息','展开相关指南','选择手续','打印清单','请按具体情况确认材料；这不是官方申请材料清单。','本地勾选不会写入路线图，也不保存个人信息。','资料入口复核：2026-12-08。服务时间和语言以机构官网为准。','搜索常见问题','暂无匹配内容','准备材料','办理前检查'],
'zh-Hant':['日本生活支援','按地區查找官方生活資訊、諮詢與求助管道。','地區生活導航','緊急求助','多語言諮詢','常見問題','文件檢查清單','選擇都道府縣','都道府縣官方網站','查找市區町村官方網站','各地外國人諮詢窗口','垃圾分類、住址登記、地區醫療與防災資訊請在所屬市區町村官網確認。','緊急情況請直接撥打對應號碼。','警察：犯罪、事故','消防、救護：火災、急病、重傷','海上事件、事故','請告知地點、發生了甚麼以及是否有人受傷。','非緊急諮詢','官方資訊','展開相關指南','選擇手續','列印清單','請依具體情況確認文件；這不是官方申請文件清單。','本地勾選不會寫入路線圖，也不儲存個人資訊。','資料入口複核：2026-12-08。服務時間及語言以機構官網為準。','搜尋常見問題','沒有符合的內容','準備文件','辦理前檢查'],
ja:['日本生活サポート','地域の公式生活情報・相談先・緊急連絡先を探せます。','地域別生活ナビ','緊急時の連絡先','多言語相談','よくある質問','持ち物チェックリスト','都道府県を選択','都道府県の公式サイト','市区町村の公式サイトを探す','各地の外国人相談窓口','ごみ分別・住所の届出・地域医療・防災情報はお住まいの市区町村で確認してください。','緊急時は該当する番号に直接通報してください。','警察：事件・事故','消防・救急：火災・急病・重傷','海上の事件・事故','場所、何が起きたか、けが人の有無を伝えてください。','緊急ではない相談','公式情報','関連ガイドを開く','手続きを選択','リストを印刷','必要書類は個別に確認してください。公式の提出書類一覧ではありません。','チェックは一時的で、ロードマップや個人情報を保存しません。','資料入口確認：2026-12-08。対応時間・言語は各機関の公式情報をご確認ください。','質問を検索','該当する情報がありません','持ち物の準備','手続き前の確認'],
en:['Japan life support','Find official local information, consultation and emergency contacts.','Local living guide','Emergency contacts','Multilingual consultation','Frequently asked questions','Document checklist','Select a prefecture','Official prefectural website','Find your municipal website','Local foreign resident consultation desks','Check waste sorting, residence registration, local healthcare and disaster information with your municipality.','In an emergency, call the appropriate number directly.','Police: crime or accident','Fire and ambulance: fire, sudden illness or serious injury','Maritime incidents and accidents','Tell the operator where you are, what happened and whether anyone is injured.','Non-emergency consultation','Official information','Open related guide','Select procedure','Print checklist','Confirm the documents for your circumstances; this is not an official list of required documents.','Checks are temporary and do not change your roadmap or store personal information.','Source entry points reviewed 2026-12-08. Confirm hours and languages with each provider.','Search questions','No matching information','Prepare documents','Checks before applying'],
ko:['일본 생활 지원','지역별 공식 생활 정보, 상담 및 긴급 연락처를 찾으세요.','지역별 생활 안내','긴급 연락처','다국어 상담','자주 묻는 질문','서류 체크리스트','도도부현 선택','도도부현 공식 홈페이지','시구정촌 공식 홈페이지 찾기','지역 외국인 상담 창구','쓰레기 분리, 주소 신고, 의료·방재 정보는 거주지 시구정촌에서 확인하세요.','긴급할 때 해당 번호로 바로 신고하세요.','경찰: 사건·사고','소방·구급: 화재·급병·중상','해상 사건·사고','장소, 상황, 부상자 유무를 알려 주세요.','비긴급 상담','공식 정보','관련 안내 열기','절차 선택','체크리스트 인쇄','필요 서류는 상황에 맞게 확인하세요. 공식 제출 서류 목록이 아닙니다.','체크는 임시이며 로드맵이나 개인정보를 저장하지 않습니다.','자료 링크 확인: 2026-12-08. 시간과 언어는 각 기관에서 확인하세요.','질문 검색','검색 결과 없음','서류 준비','신청 전 확인'],
vi:['Hỗ trợ cuộc sống tại Nhật','Tìm thông tin chính thức, tư vấn và liên hệ khẩn cấp theo địa phương.','Hướng dẫn theo địa phương','Liên hệ khẩn cấp','Tư vấn đa ngôn ngữ','Câu hỏi thường gặp','Danh sách kiểm tra giấy tờ','Chọn tỉnh/thành','Trang chính thức của tỉnh','Tìm trang chính thức của địa phương','Nơi tư vấn cho người nước ngoài','Hãy xác nhận quy định rác, đăng ký địa chỉ, y tế và phòng chống thiên tai với chính quyền địa phương.','Trong tình huống khẩn cấp, gọi trực tiếp số phù hợp.','Cảnh sát: vụ việc, tai nạn','Cứu hỏa, cấp cứu: cháy, bệnh cấp tính, thương tích nặng','Sự cố và tai nạn trên biển','Hãy nêu vị trí, sự việc và có người bị thương hay không.','Tư vấn không khẩn cấp','Thông tin chính thức','Mở hướng dẫn liên quan','Chọn thủ tục','In danh sách','Xác nhận giấy tờ theo trường hợp cụ thể; đây không phải danh sách hồ sơ chính thức.','Dấu chọn chỉ tạm thời, không thay đổi lộ trình hay lưu dữ liệu cá nhân.','Kiểm tra liên kết nguồn: 2026-12-08. Xác nhận giờ và ngôn ngữ với cơ quan phụ trách.','Tìm câu hỏi','Không có kết quả','Chuẩn bị giấy tờ','Kiểm tra trước khi nộp'],
my:['ဂျပန်နိုင်ငံ နေထိုင်မှု အကူအညီ','ဒေသအလိုက် တရားဝင်သတင်းအချက်အလက်၊ တိုင်ပင်ရန်နှင့် အရေးပေါ် ဆက်သွယ်ရန်နေရာများကို ရှာပါ။','ဒေသအလိုက် နေထိုင်မှုလမ်းညွှန်','အရေးပေါ် ဆက်သွယ်ရန်','ဘာသာစကားမျိုးစုံဖြင့် တိုင်ပင်ရန်','မေးလေ့ရှိသော မေးခွန်းများ','စာရွက်စာတမ်း စစ်ဆေးစာရင်း','စီရင်စု ရွေးပါ','စီရင်စု တရားဝင်ဝက်ဘ်ဆိုက်','မြို့နယ် တရားဝင်ဝက်ဘ်ဆိုက် ရှာပါ','ဒေသခံ နိုင်ငံခြားသား အကြံပေးဌာနများ','အမှိုက်ခွဲခြားခြင်း၊ လိပ်စာမှတ်ပုံတင်ခြင်း၊ ဆေးကုသမှုနှင့် ဘေးအန္တရာယ် အချက်အလက်များကို ဒေသအုပ်ချုပ်ရေးဌာနတွင် စစ်ဆေးပါ။','အရေးပေါ်ဖြစ်ပါက သက်ဆိုင်ရာနံပါတ်ကို တိုက်ရိုက်ခေါ်ပါ။','ရဲတပ်ဖွဲ့ — မှုခင်း၊ မတော်တဆမှု','မီးသတ်နှင့် လူနာတင်ယာဉ် — မီးလောင်မှု၊ ရုတ်တရက်ဖျားနာမှု၊ ပြင်းထန်ဒဏ်ရာ','ပင်လယ်ပြင် ဖြစ်ရပ်နှင့် မတော်တဆမှု','နေရာ၊ ဖြစ်ပျက်ခဲ့ပုံနှင့် ဒဏ်ရာရသူ ရှိမရှိ ပြောပါ။','အရေးပေါ်မဟုတ်သော တိုင်ပင်မှု','တရားဝင် အချက်အလက်','ဆက်စပ်လမ်းညွှန် ဖွင့်ပါ','လုပ်ထုံးလုပ်နည်း ရွေးပါ','စာရင်း ပုံနှိပ်ပါ','လိုအပ်သည့် စာရွက်စာတမ်းများကို ကိုယ့်အခြေအနေအလိုက် စစ်ဆေးပါ။ ဤစာရင်းသည် တရားဝင်စာရင်း မဟုတ်ပါ။','အမှတ်ခြစ်မှုသည် ယာယီဖြစ်ပြီး အစီအစဉ် သို့မဟုတ် ကိုယ်ရေးအချက်အလက်ကို မသိမ်းပါ။','ရင်းမြစ်လင့်ခ် စစ်ဆေးရက် 2026-12-08။ အချိန်နှင့် ဘာသာစကားကို သက်ဆိုင်ရာဌာနတွင် စစ်ဆေးပါ။','မေးခွန်း ရှာပါ','ကိုက်ညီသည့် အချက်အလက် မရှိပါ','စာရွက်စာတမ်း ပြင်ဆင်ရန်','လျှောက်ထားမီ စစ်ဆေးရန်']};
const supportT=i=>(STEXT[activeLocale()]||STEXT.en)[i];
const PREFS=`北海道|Hokkaido|www.pref.hokkaido.lg.jp
青森県|Aomori|www.pref.aomori.lg.jp
岩手県|Iwate|www.pref.iwate.jp
宮城県|Miyagi|www.pref.miyagi.jp
秋田県|Akita|www.pref.akita.lg.jp
山形県|Yamagata|www.pref.yamagata.jp
福島県|Fukushima|www.pref.fukushima.lg.jp
茨城県|Ibaraki|www.pref.ibaraki.jp
栃木県|Tochigi|www.pref.tochigi.lg.jp
群馬県|Gunma|www.pref.gunma.jp
埼玉県|Saitama|www.pref.saitama.lg.jp
千葉県|Chiba|www.pref.chiba.lg.jp
東京都|Tokyo|www.metro.tokyo.lg.jp
神奈川県|Kanagawa|www.pref.kanagawa.jp
新潟県|Niigata|www.pref.niigata.lg.jp
富山県|Toyama|www.pref.toyama.jp
石川県|Ishikawa|www.pref.ishikawa.lg.jp
福井県|Fukui|www.pref.fukui.lg.jp
山梨県|Yamanashi|www.pref.yamanashi.jp
長野県|Nagano|www.pref.nagano.lg.jp
岐阜県|Gifu|www.pref.gifu.lg.jp
静岡県|Shizuoka|www.pref.shizuoka.jp
愛知県|Aichi|www.pref.aichi.jp
三重県|Mie|www.pref.mie.lg.jp
滋賀県|Shiga|www.pref.shiga.lg.jp
京都府|Kyoto|www.pref.kyoto.jp
大阪府|Osaka|www.pref.osaka.lg.jp
兵庫県|Hyogo|web.pref.hyogo.lg.jp
奈良県|Nara|www.pref.nara.jp
和歌山県|Wakayama|www.pref.wakayama.lg.jp
鳥取県|Tottori|www.pref.tottori.lg.jp
島根県|Shimane|www.pref.shimane.lg.jp
岡山県|Okayama|www.pref.okayama.jp
広島県|Hiroshima|www.pref.hiroshima.lg.jp
山口県|Yamaguchi|www.pref.yamaguchi.lg.jp
徳島県|Tokushima|www.pref.tokushima.lg.jp
香川県|Kagawa|www.pref.kagawa.lg.jp
愛媛県|Ehime|www.pref.ehime.jp
高知県|Kochi|www.pref.kochi.lg.jp
福岡県|Fukuoka|www.pref.fukuoka.lg.jp
佐賀県|Saga|www.pref.saga.lg.jp
長崎県|Nagasaki|www.pref.nagasaki.jp
熊本県|Kumamoto|www.pref.kumamoto.jp
大分県|Oita|www.pref.oita.jp
宮崎県|Miyazaki|www.pref.miyazaki.lg.jp
鹿児島県|Kagoshima|www.pref.kagoshima.jp
沖縄県|Okinawa|www.pref.okinawa.jp`.split('\n').map(x=>x.split('|'));
const SUPLINK={local:'https://www.j-lis.go.jp/spd/map-search/cms_1069.html',ndl:'https://ndlsearch.ndl.go.jp/rnavi/politics/440739',consult:'https://www.mhlw.go.jp/stf/newpage_33178.html',isa:'https://www.moj.go.jp/isa/consultation/center/',fresc:'https://www.moj.go.jp/isa/support/fresc/fresc_4.html',portal:'https://www.moj.go.jp/isa/support/portal/',emergency:'https://www.jnto.go.jp/emergency/index.html',sea:'https://www.kaiho.mlit.go.jp/doc/tel118.html',disaster:'https://www.jnto.go.jp/safety-tips/eng/app.html',medical:'https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/navii',tokyo:'https://tabunka.tokyo-tsunagari.or.jp/english/soudan/navi.html',kanagawa:'https://www.pref.kanagawa.jp/docs/k2w/mlt/f417316/'};
const FAQ=[
['address',['搬到新住所后什么时候登记？','搬到新住址後何時登記？','住所が決まったらいつ届け出る？','When should I register my address?','주소는 언제 신고해야 하나요?','Khi nào đăng ký địa chỉ?','လိပ်စာကို ဘယ်အချိန် မှတ်ပုံတင်ရမလဲ။'],['符合申报条件时，通常在确定住址后14日内。向居住地市区町村确认适用手续。','符合申報條件時，通常於確定住址後14日內，向所屬市區町村確認。','対象者は住居地を定めた日から14日以内が原則です。市区町村に確認してください。','If subject to the requirement, generally within 14 days of establishing your address. Confirm with your municipality.','신고 대상자는 원칙적으로 주소를 정한 날부터 14일 이내에 신고합니다. 시구정촌에 확인하세요.','Nếu thuộc diện khai báo, thông thường trong 14 ngày từ khi xác định địa chỉ. Hỏi chính quyền địa phương.','သတ်မှတ်ချက်နှင့် ကိုက်ညီပါက လိပ်စာသတ်မှတ်ပြီး 14 ရက်အတွင်း ဖြစ်သည်။ မြို့နယ်တွင် အတည်ပြုပါ။']],
['work',['留学生可以同时做两份兼职吗？','留學生可同時做兩份兼職嗎？','アルバイトを掛け持ちしてもいい？','Can a student have two part-time jobs?','유학생이 아르바이트를 두 곳에서 해도 되나요?','Du học sinh có thể làm hai việc bán thời gian không?','ကျောင်းသားက အချိန်ပိုင်းအလုပ် နှစ်ခု လုပ်နိုင်သလား။'],['持有适用许可且工作合法时，可以兼做；一般每周28小时上限应合并计算。学校规定及长假规则另行确认。','持有適用許可且工作合法時，可兼做；一般每週28小時上限須合併計算。另確認學校及長假規則。','適用される許可があり、禁止業務でなければ可能です。原則週28時間は合計で計算し、学則・長期休業の扱いも確認してください。','With applicable permission and lawful work, yes; the usual 28-hour weekly limit covers all jobs combined. Check school and vacation rules separately.','적용 허가가 있고 합법적 업무라면 가능합니다. 일반적으로 주 28시간은 모든 일자리의 합계입니다. 학교·방학 규정도 확인하세요.','Nếu có giấy phép phù hợp và công việc hợp pháp, có thể. Giới hạn thông thường 28 giờ/tuần là tổng mọi việc; xác nhận quy định trường và kỳ nghỉ.','သက်ဆိုင်ရာခွင့်ပြုချက်ရှိပြီး တရားဝင်အလုပ်ဖြစ်ပါက ရသည်။ ပုံမှန် တစ်ပတ် 28 နာရီကို အလုပ်အားလုံး ပေါင်းတွက်ပါ။ ကျောင်းနှင့် ကျောင်းပိတ်ရက် စည်းကမ်းကို စစ်ဆေးပါ။']],
['gakutoku',['学生可以暂缓缴纳年金吗？','學生可以暫緩繳納年金嗎？','学生は年金の納付を猶予できる？','Can a student defer pension payments?','학생은 연금 납부를 유예할 수 있나요?','Sinh viên có thể hoãn đóng lương hưu không?','ကျောင်းသားက ပင်စင်ကြေး ပေးသွင်းမှု ဆိုင်းငံ့နိုင်သလား။'],['符合学校及所得等条件时，可申请学生納付特例；不是自动免除，需申请并获得批准。','符合學校及所得等條件時，可申請學生納付特例；並非自動免除，須申請並核准。','学校・所得などの条件を満たせば学生納付特例を申請できます。自動免除ではなく申請と承認が必要です。','Eligible students may apply for the student payment special system; it is not automatic exemption and requires approval.','학교·소득 등의 조건을 충족하면 학생납부특례를 신청할 수 있습니다. 자동 면제가 아니라 신청·승인이 필요합니다.','Nếu đủ điều kiện trường học và thu nhập, có thể xin chế độ hoãn đóng dành cho sinh viên. Không tự động miễn; cần được phê duyệt.','ကျောင်းနှင့် ဝင်ငွေသတ်မှတ်ချက် ပြည့်မီပါက ကျောင်းသားအထူးဆိုင်းငံ့ခွင့် လျှောက်နိုင်သည်။ အလိုအလျောက် ကင်းလွတ်ခြင်း မဟုတ်ပါ။']],
['rules',['日本各地垃圾分类一样吗？','日本各地垃圾分類相同嗎？','ごみの分け方は全国同じ？','Are waste sorting rules the same everywhere?','쓰레기 분리 규칙은 전국이 같나요?','Quy định phân loại rác có giống nhau không?','အမှိုက်ခွဲခြားမှု စည်းကမ်း နေရာတိုင်း တူသလား။'],['不同自治体可能有不同规定、收集日期和指定垃圾袋。请查询所属市区町村的官方信息。','各自治體的規定、收集日期及指定垃圾袋可能不同，請查詢所在地官方資訊。','自治体によって分別・収集日・指定袋が異なります。お住まいの市区町村に確認してください。','Rules, collection days and required bags can differ by municipality. Consult the official municipal guide.','지자체마다 분리·수거일·지정 봉투가 다릅니다. 거주지 공식 안내를 확인하세요.','Quy định, ngày thu gom và túi rác có thể khác nhau. Xem hướng dẫn chính thức của địa phương.','ဒေသအလိုက် စည်းကမ်း၊ စုဆောင်းရက်နှင့် သတ်မှတ်အိတ် ကွာနိုင်သည်။ မြို့နယ်လမ်းညွှန်ကို စစ်ဆေးပါ။']]];
function supL(a){return a[SUPPORT_LANG.indexOf(activeLocale())]||a[3]}
function supportCard(i,href,desc){let a=el('a','support-link');a.href=href;a.append(el('strong','',supportT(i)),el('span','muted',desc||''),el('span','support-arrow',href.startsWith('#')?'→':'↗'));return a}
function supportEntries(){return [2,3,4,5,6].map((n,i)=>({key:'support:'+i,id:'support-'+i,kind:'support',z:STEXT.zh[n],j:STEXT.ja[n],zdesc:STEXT.zh[1],jdesc:STEXT.ja[1],hay:Object.values(STEXT).map(x=>x[n]).join(' ')+' '+(i===0?PREFS.flat().join(' '):i===3?FAQ.flat(3).join(' '):i===1?'110 119 118 SOS': '')}));}
let supportPref='',supportTask='address';const supportChecked={};
function renderSupport(){const root=$('support-page');if(!page.startsWith('support-'))return;const idx=Number(page.slice(8)),title=2+idx;const head=el('div','inner-hero support-hero');const copy=el('div','inner-hero-copy');copy.append(el('small','eyebrow',supportT(0)),el('h1','',supportT(title)));head.append(copy,bookmarkButton('support:'+idx));const nav=el('nav','support-nav');for(let i=0;i<5;i++){let a=el('a',i===idx?'active':'',supportT(i+2));a.href='#support-'+i;if(i===idx)a.setAttribute('aria-current','page');nav.append(a)}root.replaceChildren(head,nav);const body=el('div','support-body');root.append(body);function section(t){const s=el('section','support-panel');if(t!==supportT(title))s.append(el('h2','',t));body.append(s);return s;}function external(s,name,url,desc){const a=link(url,name+' ↗','support-resource');if(desc)a.append(el('small','muted',desc));s.append(a);}function taskBtn(s,id){const entry=portalIndex().find(x=>x.key==='task:'+id);if(entry){const b=el('button','secondary',supportT(19)+' →');b.type='button';b.onclick=()=>showEntry(entry);s.append(b);}}
if(idx===0){const s=section(supportT(7));const sel=el('select');sel.setAttribute('aria-label',supportT(7));sel.append(el('option','',supportT(7)));sel.firstChild.value='';for(const [ja,en] of PREFS){let o=el('option','',ja+' · '+en);o.value=en;sel.append(o)}sel.value=supportPref;s.append(sel);const res=el('div','support-list');s.append(res);function update(){res.replaceChildren();const p=PREFS.find(x=>x[1]===sel.value);if(p){external(res,p[0]+' · '+supportT(8),'https://'+p[2]+'/');if(p[1]==='Tokyo')external(res,'TIPS · Tokyo Multilingual Consultation Navi',SUPLINK.tokyo);if(p[1]==='Kanagawa')external(res,'神奈川県 · Multilingual living information',SUPLINK.kanagawa);}external(res,supportT(9)+' · J-LIS',SUPLINK.local);external(res,supportT(10)+' · MHLW',SUPLINK.consult);external(res,'国立国会図書館 · '+supportT(17),SUPLINK.ndl);}sel.onchange=()=>{supportPref=sel.value;update()};update();s.append(el('p','muted',supportT(11)));const refs=section(supportT(18));for(const id of ['address','rules','insurance','disaster']){const t=TASKS.find(x=>x.id===id);if(t){const a=el('button','secondary',localTask(t));a.onclick=()=>showEntry(portalIndex().find(r=>r.key==='task:'+id));refs.append(a);}}}
if(idx===1){const s=section(supportT(12));s.classList.add('support-emergency');const g=el('div','support-numbers');for(const [n,i] of [['110',13],['119',14],['118',15]]){const a=el('a','support-number');a.href='tel:'+n;a.append(el('strong','',n),el('span','',supportT(i)));g.append(a)}s.append(g,el('p','',supportT(16)));const phrase=el('div','support-phrase');phrase.lang='ja';phrase.textContent='場所は＿＿です。救急車をお願いします。';s.append(phrase);const p2=el('p','support-phrase','日本語があまり話せません。');p2.lang='ja';s.append(p2);external(s,'JNTO · 110 / 119',SUPLINK.emergency);external(s,'海上保安庁 · 118',SUPLINK.sea);const t=section(supportT(18));external(t,'Safety tips · 防災情報',SUPLINK.disaster);external(t,'医療情報ネット NAVII',SUPLINK.medical);t.append(supportCard(4,'#support-2'));}
if(idx===2){const s=section(supportT(17));const r=el('div','support-resource');r.append(el('strong','','外国人在留総合インフォメーションセンター'));for(const n of ['0570-013904','03-5796-7112']){const a=el('a','secondary',n);a.href='tel:'+n.replaceAll('-','');r.append(a);}r.append(link(SUPLINK.isa,supportT(18)+' ↗','guide-link'));s.append(r);external(s,'FRESC · 外国人在留支援センター',SUPLINK.fresc);external(s,supportT(10)+' · MHLW',SUPLINK.consult);external(s,'外国人生活支援ポータルサイト',SUPLINK.portal);external(s,'医療情報ネット NAVII',SUPLINK.medical);}
if(idx===3){const s=section(supportT(5));const input=el('input');input.type='search';input.placeholder=supportT(25);input.setAttribute('aria-label',supportT(25));s.append(input);const out=el('div','support-faq');s.append(out);function fill(){out.replaceChildren();for(const [id,q,a] of FAQ){if(input.value&&!searchNorm([...q,...a].join(' ')).includes(searchNorm(input.value)))continue;const d=el('details');d.append(el('summary','',supL(q)),el('p','',supL(a)));taskBtn(d,id);out.append(d);}if(!out.children.length)out.append(el('p','muted',supportT(26)));}input.oninput=fill;fill();}
if(idx===4){const s=section(supportT(6));s.classList.add('material-desk');const sel=el('select');sel.setAttribute('aria-label',supportT(20));for(const t of TASKS){const o=el('option','',localTask(t));o.value=t.id;sel.append(o)}sel.value=supportTask;const chooser=el('label','material-chooser',supportT(20));chooser.append(sel);
const note=el('div','material-note');
note.append(el('p','muted',supportT(22)),el('p','muted',supportT(23)));
s.append(chooser,note);const checklist=el('div','support-checks');s.append(checklist);function fill(){const t=TASKS.find(x=>x.id===sel.value);supportTask=t.id;const d=extraIndex()>=0?translatedGuide(t):originalGuideDetail(t,state.lang==='zh',UI[state.lang]);const caption=el('div','material-status'),meter=el('progress'),total=el('output');
meter.setAttribute('aria-label',supportT(27));
caption.append(el('h3','',supportT(27)),meter,total);
checklist.replaceChildren(caption);const prep=GUIDE[t.id];const localized=d.querySelectorAll('.guide-grid > *');let text=localized[2]?.querySelector('p')?.textContent||localized[2]?.innerText||localized[2]?.textContent|| (activeLocale()==='ja'?prep.prepJa:prep.prepZh);if(activeLocale()==='zh-Hant')text=traditional(text);const parts=text.split(/[；;\n]+/).map(x=>x.trim()).filter(Boolean);const groups=t.id==='renew'?renewGroups():[['',parts]];groups.push(['',[supportT(28)]]);for(const [gi,[group,items]] of groups.entries()){if(group)checklist.append(el('h4','',group));for(const [i,item] of items.entries()){const l=el('label','support-check'),c=el('input');c.type='checkbox';c.checked=!!supportChecked[t.id==='renew'?t.id+':'+gi+':'+i:t.id+':'+(gi?parts.length:i)];c.onchange=()=>supportChecked[t.id==='renew'?t.id+':'+gi+':'+i:t.id+':'+(gi?parts.length:i)]=c.checked;l.append(c,el('span','',item));checklist.append(l)}}function updateProgress(){
 const count=checklist.querySelectorAll('input:checked').length;
 meter.max=checklist.querySelectorAll('input[type=checkbox]').length;
 meter.value=count;
 total.value=count+' / '+meter.max;
}
checklist.onchange=updateProgress;updateProgress();
if(t.id==='renew'){checklist.append(link('https://www.moj.go.jp/isa/applications/status/student.html', '出入国在留管理庁 · 留学 ↗','guide-link'));}const ref=el('div','support-actions');taskBtn(ref,t.id);checklist.append(ref);}sel.onchange=fill;fill();const b=el('button','primary',supportT(21));b.onclick=()=>window.print();s.append(b);}
root.append(el('p','support-source muted',supportT(24)));}
function supportHome(){const section=el('section','support-home');const h=el('h2','',supportT(0));const g=el('div','support-home-grid');for(const [i,key] of ['place','emergency','chat','faq','todo'].entries()){
 const entry=supportCard(i+2,'#support-'+i);
 entry.prepend(Folio.mark(key));g.append(entry);
}section.append(h,g);return section;}

KINDS.support=['生活支援','生活サポート'];
