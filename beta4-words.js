'use strict';
// English definitions in source glossary order. Independent translation review is pending.
const B4_WORD_EN=`Legal category of residence in Japan, associated with permitted activities.
Identity card issued to mid- to long-term foreign residents.
Period for which residence in Japan is authorized.
Application to continue residing under the same status of residence.
Application to change the status of residence when activities or circumstances change.
Document certifying eligibility for relevant landing conditions in advance; it is not a visa.
Permission for specified activities outside the scope of a status of residence.
Notification of your actual residential address to the municipality.
Official resident registration record; copies are often needed for procedures.
Notification of moving into a new municipality.
Notification of moving out of the previous municipality.
Notification of an address change within the same municipality.
Individual number used for social security, tax and related purposes.
Identity card containing the individual number; distinct from the number itself.
System allowing eligible residents to re-enter without ordinary re-entry permission; check time limits.
Institution with which you are affiliated, such as a school or employer.
Revenue stamp used to pay certain taxes or fees as directed by the authority.
Form used to apply for permission or other procedures.
Number identifying an accepted application.
Amount paid to rent housing.
Fee for common-area maintenance and related services.
Deposit securing rental obligations; refunds depend on the actual settlement.
Fee paid to the landlord at contract signing, normally non-refundable.
Service fee paid to a real estate agent.
Company that guarantees rental debts or similar obligations.
Person jointly liable for guaranteed obligations under the contract.
Rent calculated for a partial month's occupancy.
Fee paid at rental renewal if specified in the contract.
Handling repairs and allocation of costs for damage when vacating a rental.
Moving out of rented accommodation.
Termination of a contract; check advance notice requirements.
Activation of gas or water supply.
Stopping gas or water supply.
Presence of the customer or representative during work such as gas activation or move-out inspection.
Gas supplied through a pipeline.
Liquefied petroleum gas; supply and appliance specifications may differ from city gas.
Notice showing measured water, electricity or gas usage.
Waste meeting local size or other criteria, often requiring booking and payment.
Waste bags specified by a municipality; not required everywhere.
Document setting out the employment agreement.
Employer's written notice of wages, hours and other working conditions.
Wage per hour.
Actual working time excluding breaks.
Break time during which the worker is free from work duties.
Statement of earnings, deductions and other payroll details.
Document recording annual wages, withheld income tax and related amounts.
Employer's annual reconciliation of income tax withheld from salary.
Declaration of income and tax to the tax authority.
Local tax collected by prefectures and municipalities.
Certificate of income and assessed tax or related information.
Certificate of tax payment status and related information.
Public medical insurance for eligible residents not covered by another applicable public insurance scheme.
Document confirming medical insurance eligibility.
My Number Card registered for use as a health insurance credential.
Basic component of Japan's public pension system.
System allowing students who satisfy school and income conditions to apply to postpone National Pension contributions.
Postponing payments subject to conditions; not equivalent to having paid.
Payment at a later date of pension contributions previously postponed or exempted.
Initial medical consultation or similar first-visit care.
Document issued by a doctor or other authorized professional for dispensing medication.
Booklet or electronic record of prescribed medicines and related details.
Medical specialty or department, such as internal medicine or ENT.
Opening an account at a financial institution.
Automatic payment from a designated bank account.
Transferring money into a designated account.
Secret PIN used for authentication; do not disclose it to others.
Debiting a payment from an account.
Procedure to verify a customer's identity.
Certificate proving enrollment at a school.
Certificate of class attendance.
Certificate of academic results.
Certificate of expected program completion.
Certificate of expected graduation.
Admission information explaining eligibility and application procedures.
Submitting an application for admission or an entrance examination.
Funding for tuition or living costs, which may be a grant or loan.
System reducing or waiving tuition for eligible students.
Office responsible for school administrative procedures.
Pass for an approved school commuting route; eligibility depends on school and transport operator.
Information about transport routes and transfers.
Bicycle theft-prevention registration recording ownership details.
Facility providing shelter during a disaster.
Alert issued when strong earthquake shaking is anticipated.
Cancellation or suspension of a scheduled transport service.
Document certifying a transport delay.`.split('\n');
const B4_WORD_DEFS=new Map(LIFE_WORDS.map((w,i)=>[w[1],{en:B4_WORD_EN[i]}]));
function addB4Words(raw){for(const line of raw.trim().split('\n')){const [term,ko,vi,my]=line.split('|');if(!B4_WORD_DEFS.has(term)||!my)throw Error('Glossary '+term);Object.assign(B4_WORD_DEFS.get(term),{ko,vi,my});}}
addB4Words(`在留資格|일본 체류 중 허용되는 활동 또는 신분에 따른 법적 자격.|Tư cách pháp lý cư trú tại Nhật, gắn với hoạt động được phép.|ဂျပန်တွင် နေထိုင်၍ ခွင့်ပြုထားသည့် လုပ်ငန်းများ လုပ်ကိုင်နိုင်သော ဥပဒေဆိုင်ရာ အမျိုးအစား။
在留カード|중장기 체류자에게 교부되는 신분증.|Thẻ nhận dạng cấp cho người cư trú trung và dài hạn.|အလယ်အလတ်နှင့် ရေရှည်နေထိုင်သူများအား ထုတ်ပေးသော ကိုယ်ရေးအထောက်အထားကတ်။
在留期間|일본에 체류하도록 허가된 기간.|Thời gian được phép lưu trú tại Nhật.|ဂျပန်တွင် နေထိုင်ရန် ခွင့်ပြုထားသော ကာလ။
在留期間更新許可申請|같은 재류자격으로 계속 체류하기 위한 신청.|Đơn xin tiếp tục cư trú với cùng tư cách lưu trú.|လက်ရှိ နေထိုင်ခွင့်အမျိုးအစားဖြင့် ဆက်လက်နေထိုင်ရန် လျှောက်လွှာ။
資格外活動許可|재류자격의 범위를 벗어난 특정 활동을 하기 위한 허가.|Giấy phép thực hiện hoạt động nhất định ngoài phạm vi tư cách lưu trú.|နေထိုင်ခွင့်အမျိုးအစား ပြင်ပရှိ သတ်မှတ်လုပ်ငန်းများ လုပ်ကိုင်ခွင့်။
住居地の届出|거주하는 시구정촌에 실제 주소를 신고하는 절차.|Khai báo địa chỉ thực tế với chính quyền địa phương nơi cư trú.|မိမိအမှန်တကယ်နေထိုင်ရာ လိပ်စာကို ဒေသရုံးထံ တင်ပြခြင်း။
住民票|주민등록 내용을 기록한 문서. 여러 절차에 사본이 필요할 수 있음.|Hồ sơ đăng ký cư dân; có thể cần bản sao khi làm thủ tục.|နေထိုင်သူ မှတ်ပုံတင်အချက်အလက် မှတ်တမ်း။ လုပ်ထုံးလုပ်နည်းအတွက် မိတ္တူလိုနိုင်သည်။
国民健康保険|다른 공적 의료보험 등에 가입하지 않은 해당 주민의 공적 의료보험.|Bảo hiểm y tế công cộng cho cư dân đủ điều kiện không thuộc chế độ bảo hiểm khác.|အခြား သက်ဆိုင်ရာ အများပြည်သူကျန်းမာရေးအာမခံ မရှိသည့် အရည်အချင်းပြည့်မီသူများအတွက် အာမခံ။
国民年金|일본 공적 연금의 기초 제도.|Chế độ cơ bản của hệ thống lương hưu công cộng Nhật Bản.|ဂျပန် အများပြည်သူ ပင်စင်စနစ်၏ အခြေခံအစိတ်အပိုင်း။
学生納付特例|대상 학교와 소득 요건 등을 충족하는 학생이 국민연금 보험료 납부유예를 신청하는 제도.|Chế độ cho sinh viên đáp ứng điều kiện trường và thu nhập xin hoãn đóng phí lương hưu quốc dân.|ကျောင်းနှင့် ဝင်ငွေသတ်မှတ်ချက် ပြည့်မီသော ကျောင်းသားများ ပင်စင်ကြေးပေးသွင်းမှု ရွှေ့ဆိုင်းရန် လျှောက်နိုင်သည့်စနစ်။
納付猶予|요건에 따라 납부를 미루는 것. 납부 완료를 뜻하지 않음.|Hoãn đóng theo điều kiện; không có nghĩa đã đóng.|သတ်မှတ်ချက်အရ ပေးသွင်းမှု ရွှေ့ဆိုင်းခြင်း။ ပေးသွင်းပြီးခြင်း မဟုတ်ပါ။
追納|유예 또는 면제받은 기간의 연금 보험료를 나중에 납부하는 것.|Đóng bù phí lương hưu của thời gian được hoãn hoặc miễn.|ရွှေ့ဆိုင်း သို့မဟုတ် ကင်းလွတ်ခဲ့သောကာလ၏ ပင်စင်ကြေး နောက်မှပြန်ပေးသွင်းခြင်း။
開栓|가스나 수도를 사용할 수 있도록 공급을 시작하는 것.|Bắt đầu cung cấp gas hoặc nước để sử dụng.|ဓာတ်ငွေ့ သို့မဟုတ် ရေ အသုံးပြုနိုင်ရန် စတင်ဖွင့်ပေးခြင်း။
立ち会い|가스 개전이나 퇴거 점검 등에 본인 또는 대리인이 현장에 있는 것.|Khách hàng hoặc đại diện có mặt khi mở gas, kiểm tra lúc trả nhà, v.v.|ဓာတ်ငွေ့ဖွင့်ခြင်း၊ အိမ်ပြန်အပ်စစ်ဆေးခြင်းတို့တွင် မိမိ သို့မဟုတ် ကိုယ်စားလှယ် ရှိနေခြင်း။
実働時間|휴게시간을 제외한 실제 근로시간.|Thời gian làm việc thực tế, không tính giờ nghỉ.|နားချိန်မပါသော အမှန်တကယ်အလုပ်ချိန်။`);
if(B4_WORD_EN.length!==LIFE_WORDS.length)throw Error('English glossary size');
// Beta 4.2: remaining glossary definitions; translation drafts.
addB4Words(`在留資格変更許可申請|활동이나 상황 변경에 따라 재류자격을 변경하기 위한 신청.|Đơn xin đổi tư cách lưu trú khi hoạt động hoặc hoàn cảnh thay đổi.|လုပ်ငန်း သို့မဟုတ် အခြေအနေပြောင်းလဲသည့်အခါ နေထိုင်ခွင့်အမျိုးအစား ပြောင်းရန် လျှောက်လွှာ။
在留資格認定証明書|상륙 조건에 관한 적합성을 사전에 증명하는 서류. 비자 자체는 아님.|Giấy chứng nhận trước việc đáp ứng điều kiện nhập cảnh liên quan; không phải visa.|သက်ဆိုင်ရာ ဝင်ရောက်ခွင့်သတ်မှတ်ချက် ပြည့်မီမှုကို ကြိုတင်အတည်ပြုသည့်စာ။ ဗီဇာမဟုတ်ပါ။
転入届|새 시구정촌에 전입 사실을 신고하는 서류.|Khai báo chuyển đến một địa phương mới.|ဒေသအသစ်သို့ ပြောင်းဝင်ကြောင်း တင်ပြစာ။
転出届|이전 시구정촌에서 전출 사실을 신고하는 서류.|Khai báo chuyển đi khỏi địa phương cũ.|ဒေသအဟောင်းမှ ပြောင်းထွက်ကြောင်း တင်ပြစာ။
転居届|같은 시구정촌 내 주소 변경을 신고하는 서류.|Khai báo đổi địa chỉ trong cùng một địa phương.|ဒေသတစ်ခုတည်းအတွင်း လိပ်စာပြောင်းကြောင်း တင်ပြစာ။
個人番号|사회보장, 세금 등에 사용하는 개인 식별번호.|Mã số cá nhân dùng cho an sinh xã hội, thuế và các mục đích liên quan.|လူမှုဖူလုံရေး၊ အခွန်နှင့် သက်ဆိုင်ရာအတွက် သုံးသည့် ကိုယ်ပိုင်နံပါတ်။
マイナンバーカード|개인번호가 표시된 신분증. 번호 자체와 구분됨.|Thẻ định danh có mã số cá nhân; khác với bản thân mã số.|ကိုယ်ပိုင်နံပါတ်ပါ ကိုယ်ရေးအထောက်အထားကတ်။ နံပါတ်ကိုယ်တိုင်နှင့် မတူပါ။
みなし再入国許可|요건을 충족하는 사람이 일반 재입국허가 없이 재입국할 수 있는 제도. 기한 확인 필요.|Chế độ cho người đủ điều kiện tái nhập cảnh không cần giấy phép thông thường; phải kiểm tra thời hạn.|သတ်မှတ်ချက်ပြည့်မီသူများ ပုံမှန်ပြန်ဝင်ခွင့် ကြိုမယူဘဲ ပြန်ဝင်နိုင်သောစနစ်။ သတ်မှတ်ကာလ စစ်ပါ။
所属機関|학교나 고용주처럼 본인이 소속된 기관.|Cơ quan trực thuộc như trường học hoặc nơi làm việc.|ကျောင်း၊ အလုပ်ရှင်စသည့် မိမိနှင့် သက်ဆိုင်သော အဖွဲ့အစည်း။
収入印紙|기관의 지시에 따라 특정 세금이나 수수료를 납부하는 수입인지.|Tem thuế dùng để nộp một số khoản thuế hoặc lệ phí theo hướng dẫn.|သက်ဆိုင်ရာဌာနညွှန်ကြားချက်အရ အခွန် သို့မဟုတ် အခကြေးငွေ ပေးရန်သုံးသည့် တံဆိပ်ခေါင်း။
申請書|허가 또는 기타 절차를 신청하는 양식.|Mẫu đơn xin cấp phép hoặc làm thủ tục khác.|ခွင့်ပြုချက် သို့မဟုတ် အခြားလုပ်ထုံးလုပ်နည်းအတွက် လျှောက်လွှာပုံစံ။
受付番号|접수된 신청을 식별하는 번호.|Mã số nhận diện hồ sơ đã được tiếp nhận.|လက်ခံထားသော လျှောက်လွှာကို ခွဲခြားသည့် နံပါတ်။
家賃|주택을 임차하기 위해 지불하는 금액.|Tiền trả để thuê nhà.|အိမ်ငှားရန် ပေးရသော အိမ်လခ။
共益費|공용 공간 관리 등에 드는 비용.|Phí bảo trì khu vực chung và dịch vụ liên quan.|အများသုံးနေရာ ထိန်းသိမ်းမှုနှင့် သက်ဆိုင်ရာဝန်ဆောင်မှုအခ။
敷金|임대차 채무를 담보하는 보증금. 정산 결과에 따라 반환액이 달라짐.|Tiền đặt cọc bảo đảm nghĩa vụ thuê nhà; số tiền hoàn lại tùy quyết toán.|အိမ်ငှားတာဝန်များအတွက် အာမခံစပေါ်ငွေ။ စာရင်းရှင်းလင်းမှုအလိုက် ပြန်ရငွေကွာသည်။
礼金|계약 시 임대인에게 지급하며 일반적으로 반환되지 않는 사례금.|Khoản tiền lễ trả cho chủ nhà khi ký hợp đồng, thường không hoàn lại.|အိမ်စာချုပ်ချုပ်ချိန် အိမ်ရှင်ကို ပေးသည့် လက်ဆောင်ငွေ။ ပုံမှန်အားဖြင့် ပြန်မရပါ။
仲介手数料|부동산 중개업체에 지급하는 서비스 수수료.|Phí dịch vụ trả cho môi giới bất động sản.|အိမ်ခြံမြေအကျိုးဆောင်ကို ပေးရသော ဝန်ဆောင်ခ။
保証会社|임대차 채무 등의 이행을 보증하는 회사.|Công ty bảo lãnh nghĩa vụ thuê nhà hoặc nghĩa vụ tương tự.|အိမ်ငှားကြွေးမြီ စသည့် တာဝန်များကို အာမခံသည့်ကုမ္ပဏီ။
連帯保証人|계약상 보증 채무에 대해 연대책임을 지는 사람.|Người chịu trách nhiệm liên đới đối với nghĩa vụ được bảo lãnh trong hợp đồng.|စာချုပ်ပါ အာမခံတာဝန်အတွက် ပူးတွဲတာဝန်ခံရသူ။
日割り家賃|한 달 중 실제 임차 일수에 따라 계산한 월세.|Tiền thuê tính theo số ngày trong phần tháng thuê.|အိမ်ငှားသည့် လအပိုင်းအခြားရက်များအလိုက် တွက်သောအိမ်လခ။
更新料|계약에 규정된 경우 임대차 갱신 시 납부하는 비용.|Phí trả khi gia hạn thuê nhà nếu hợp đồng quy định.|စာချုပ်တွင် သတ်မှတ်ထားပါက အိမ်ငှားသက်တမ်းတိုးချိန် ပေးရသောအခ။
原状回復|퇴거 시 손상 부분의 수리와 비용 부담을 처리하는 것.|Xử lý sửa chữa và phân bổ chi phí hư hỏng khi trả nhà.|အိမ်ပြန်အပ်ချိန် ပျက်စီးမှုကို ပြုပြင်ခြင်းနှင့် ကုန်ကျစရိတ်ခွဲဝေခြင်း။
退去|임차한 주택에서 나가는 것.|Chuyển ra khỏi nhà thuê.|ငှားထားသောအိမ်မှ ပြောင်းထွက်ခြင်း။
解約|계약을 종료하는 것. 사전 통보 기한을 확인할 것.|Chấm dứt hợp đồng; kiểm tra hạn thông báo trước.|စာချုပ်ရပ်ဆိုင်းခြင်း။ ကြိုတင်အကြောင်းကြားရမည့်ကာလ စစ်ပါ။
閉栓|가스 또는 수도의 공급을 중단하는 것.|Ngừng cung cấp gas hoặc nước.|ဓာတ်ငွေ့ သို့မဟုတ် ရေပေးဝေမှု ရပ်ခြင်း။
都市ガス|배관을 통해 공급되는 가스.|Gas cung cấp qua đường ống.|ပိုက်လိုင်းမှ ပေးဝေသော ဓာတ်ငွေ့။
LPガス|액화석유가스. 도시가스와 공급 방식 및 기기 규격이 다를 수 있음.|Khí dầu mỏ hóa lỏng; cách cung cấp và thiết bị có thể khác gas đường ống.|ရေနံဓာတ်ငွေ့အရည်။ မြို့သုံးပိုက်လိုင်းဓာတ်ငွေ့နှင့် ပေးဝေပုံ၊ စက်ပစ္စည်း သတ်မှတ်ချက် ကွာနိုင်သည်။
検針票|수도·전기·가스 사용량을 검침하여 알리는 용지.|Thông báo lượng nước, điện hoặc gas đã đo.|ရေ၊ မီး သို့မဟုတ် ဓာတ်ငွေ့ အသုံးပမာဏ တိုင်းတာချက် အကြောင်းကြားစာ။
粗大ごみ|지역 기준에 해당하는 대형폐기물. 예약과 비용이 필요한 경우가 많음.|Rác cồng kềnh theo tiêu chí địa phương, thường cần đặt lịch và trả phí.|ဒေသသတ်မှတ် အရွယ်အစားနှင့် အခြားစံနှုန်းပြည့်သော အမှိုက်ကြီး။ ရက်ချိန်းနှင့် အခ လိုတတ်သည်။
指定ごみ袋|지자체에서 지정한 쓰레기 봉투. 모든 지역에서 필요한 것은 아님.|Túi rác do địa phương quy định; không bắt buộc ở mọi nơi.|ဒေသရုံး သတ်မှတ်သော အမှိုက်အိတ်။ နေရာတိုင်း မလိုပါ။
雇用契約書|고용에 관한 합의 내용을 기록한 계약서.|Văn bản ghi thỏa thuận lao động.|အလုပ်ခန့်ထားမှု သဘောတူညီချက် ရေးသားထားသောစာချုပ်။
労働条件通知書|고용주가 임금·근무시간 등 근로조건을 서면으로 통지하는 서류.|Văn bản của chủ lao động thông báo lương, giờ làm và điều kiện khác.|အလုပ်ရှင်က လစာ၊ အလုပ်ချိန် စသည့် စည်းကမ်းများကို စာဖြင့် အကြောင်းကြားခြင်း။
時給|한 시간당 임금.|Tiền lương tính theo giờ.|တစ်နာရီအတွက် လုပ်အားခ။
休憩時間|근로 의무에서 벗어나 자유롭게 이용할 수 있는 시간.|Thời gian nghỉ mà người lao động được tự do, không phải làm việc.|အလုပ်တာဝန်မှ လွတ်ကင်း၍ လွတ်လပ်စွာ နားနိုင်သောအချိန်။
給与明細|급여, 공제액 등 지급 내역을 기록한 명세서.|Phiếu ghi thu nhập, khoản khấu trừ và chi tiết lương.|လစာ၊ ဖြတ်တောက်ငွေ စသည့် လစာအသေးစိတ်စာရင်း။
源泉徴収票|연간 급여와 원천징수 소득세 등을 기재한 서류.|Chứng từ ghi lương cả năm, thuế thu nhập đã khấu trừ và thông tin liên quan.|နှစ်စဉ်လစာနှင့် ကြိုတင်ဖြတ်တောက်ထားသော ဝင်ငွေခွန်တို့ကို မှတ်တမ်းတင်သည့်စာ။
年末調整|고용주가 연간 급여의 원천징수 소득세를 정산하는 절차.|Chủ lao động điều chỉnh thuế thu nhập đã khấu trừ từ lương trong cả năm.|အလုပ်ရှင်က လစာမှ နှစ်စဉ်ဖြတ်ထားသော ဝင်ငွေခွန်ကို နှစ်ကုန်တွင် ညှိနှိုင်းခြင်း။
確定申告|세무당국에 소득과 세액을 신고하는 절차.|Khai báo thu nhập và số thuế với cơ quan thuế.|ဝင်ငွေနှင့် အခွန်ပမာဏကို အခွန်ဌာနထံ ကြေညာခြင်း။
住民税|도도부현과 시구정촌에서 부과하는 지방세.|Thuế địa phương do tỉnh và chính quyền thành phố, quận, thị trấn thu.|စီရင်စုနှင့် ဒေသရုံးများက ကောက်ခံသော ဒေသဆိုင်ရာအခွန်။
課税証明書|소득 및 부과된 세액 등 관련 정보를 증명하는 서류.|Giấy chứng nhận thu nhập, số thuế đã ấn định hoặc thông tin liên quan.|ဝင်ငွေ၊ သတ်မှတ်အခွန်ပမာဏ စသည့် အချက်အလက် အထောက်အထားစာ။
納税証明書|세금 납부 상태와 관련 정보를 증명하는 서류.|Giấy chứng nhận tình trạng nộp thuế và thông tin liên quan.|အခွန်ပေးသွင်းမှု အခြေအနေနှင့် သက်ဆိုင်ရာ အချက်အလက်အထောက်အထား။
資格確認書|의료보험 가입 자격을 확인하는 서류.|Giấy xác nhận tư cách hưởng bảo hiểm y tế.|ကျန်းမာရေးအာမခံ အရည်အချင်းကို အတည်ပြုသည့်စာ။
マイナ保険証|건강보험증으로 이용하도록 등록한 마이넘버카드.|Thẻ My Number đã đăng ký sử dụng làm giấy tờ bảo hiểm y tế.|ကျန်းမာရေးအာမခံ အထောက်အထားအဖြစ် သုံးရန် မှတ်ပုံတင်ထားသော My Number Card။
初診|의료기관에서 처음 진료를 받는 것 등 초진에 해당하는 진료.|Lần khám đầu tiên hoặc khám được tính là khám lần đầu.|ဆေးဘက်ဌာနတွင် ပထမဆုံး ဆေးစစ်ကုသမှု သို့မဟုတ် ထိုသို့ သတ်မှတ်သောကုသမှု။
処方箋|의사 등 권한 있는 전문가가 약을 조제하도록 발행하는 서류.|Đơn do bác sĩ hoặc người có thẩm quyền cấp để lấy thuốc.|ဆေးဝါးဖော်စပ်ပေးရန် ဆရာဝန် သို့မဟုတ် အခွင့်ရှိသူ ထုတ်ပေးသော ဆေးညွှန်းစာ။
お薬手帳|처방약 및 관련 정보를 기록하는 수첩이나 전자 기록.|Sổ hoặc hồ sơ điện tử ghi thuốc được kê và thông tin liên quan.|ဆေးညွှန်းဆေးနှင့် သက်ဆိုင်ရာ အချက်အလက် မှတ်တမ်းစာအုပ် သို့မဟုတ် ဒစ်ဂျစ်တယ်မှတ်တမ်း။
診療科|내과·이비인후과 등 의료 전문 분야 또는 진료 부서.|Chuyên khoa hoặc khoa khám, như nội khoa hay tai mũi họng.|အတွင်းရောဂါ၊ နားနှာခေါင်းလည်ချောင်း စသည့် ဆေးကုအထူးပြုဌာန။
口座開設|금융기관에서 계좌를 만드는 절차.|Mở tài khoản tại tổ chức tài chính.|ငွေကြေးအဖွဲ့အစည်းတွင် အကောင့်ဖွင့်ခြင်း။
口座振替|지정 은행계좌에서 자동으로 요금을 납부하는 방식.|Thanh toán tự động từ tài khoản ngân hàng chỉ định.|သတ်မှတ်ဘဏ်အကောင့်မှ အလိုအလျောက် ငွေပေးချေခြင်း။
振込|지정한 계좌로 돈을 보내는 것.|Chuyển tiền vào tài khoản được chỉ định.|သတ်မှတ်ထားသော ဘဏ်အကောင့်သို့ ငွေလွှဲခြင်း။
暗証番号|인증에 사용하는 비밀 PIN. 다른 사람에게 공개하지 말 것.|Mã PIN bí mật dùng xác thực; không tiết lộ cho người khác.|အတည်ပြုရန် သုံးသော လျှို့ဝှက် PIN။ အခြားသူကို မပြောပါနှင့်။
引き落とし|계좌에서 결제금액을 차감하는 것.|Trích tiền thanh toán từ tài khoản.|ငွေပေးချေမှုအတွက် အကောင့်မှ ငွေဖြတ်ခြင်း။
本人確認|고객 본인의 신원을 확인하는 절차.|Thủ tục xác minh danh tính khách hàng.|ဝန်ဆောင်မှုသုံးသူ၏ ကိုယ်ရေးအထောက်အထား စစ်ဆေးခြင်း။
在学証明書|학교에 재학 중임을 증명하는 서류.|Giấy chứng nhận đang theo học tại trường.|ကျောင်းတွင် လက်ရှိတက်နေကြောင်း ထောက်ခံစာ။
出席証明書|수업 출석 상황을 증명하는 서류.|Giấy chứng nhận tình hình chuyên cần.|သင်တန်း တက်ရောက်မှုအခြေအနေ ထောက်ခံစာ။
成績証明書|학업 성적을 증명하는 서류.|Giấy chứng nhận kết quả học tập, bảng điểm.|သင်ယူမှုရလဒ် အမှတ်စာရင်းထောက်ခံစာ။
修了見込証明書|과정 수료 예정임을 증명하는 서류.|Giấy chứng nhận dự kiến hoàn thành chương trình.|သင်တန်းပြီးဆုံးရန် မျှော်မှန်းထားကြောင်း ထောက်ခံစာ။
卒業見込証明書|졸업 예정임을 증명하는 서류.|Giấy chứng nhận dự kiến tốt nghiệp.|ကျောင်းပြီး/ဘွဲ့ရမည်ဟု မျှော်မှန်းထားကြောင်း ထောက်ခံစာ။
募集要項|지원 자격과 입학 지원 절차를 안내하는 자료.|Tài liệu tuyển sinh nêu điều kiện và thủ tục nộp hồ sơ.|လျှောက်ထားခွင့်နှင့် ဝင်ခွင့်လျှောက်ပုံ ရှင်းပြသည့် လမ်းညွှန်။
出願|입학 또는 입학시험에 지원서를 제출하는 것.|Nộp hồ sơ xin nhập học hoặc dự thi tuyển sinh.|ကျောင်းဝင်ခွင့် သို့မဟုတ် ဝင်ခွင့်စာမေးပွဲအတွက် လျှောက်လွှာတင်ခြင်း။
奨学金|학비와 생활비를 지원하는 자금. 급부형 또는 대여형이 있음.|Khoản hỗ trợ học phí hoặc sinh hoạt phí, có thể là trợ cấp hoặc khoản vay.|ကျောင်းလခ သို့မဟုတ် နေထိုင်စရိတ် အထောက်အပံ့။ ပြန်ဆပ်ရန်မလိုသောဆု သို့မဟုတ် ချေးငွေဖြစ်နိုင်သည်။
授業料減免|요건을 충족하는 학생의 수업료를 줄이거나 면제하는 제도.|Chế độ giảm hoặc miễn học phí cho người đủ điều kiện.|သတ်မှတ်ချက်ပြည့်မီသော ကျောင်းသားများအတွက် ကျောင်းလခ လျှော့ချ သို့မဟုတ် ကင်းလွတ်စေသောစနစ်။
事務室|학교 행정 절차를 담당하는 사무실.|Văn phòng phụ trách thủ tục hành chính của trường.|ကျောင်း၏ စီမံရေးရာလုပ်ထုံးလုပ်နည်းများ တာဝန်ယူသည့်ရုံး။
通学定期券|승인된 통학 경로에 사용하는 정기권. 학교와 교통기관별 자격 요건이 있음.|Vé định kỳ theo tuyến đi học được chấp nhận; điều kiện tùy trường và hãng vận tải.|အတည်ပြုထားသော ကျောင်းသွားလာလမ်းကြောင်းအတွက် ပုံမှန်လက်မှတ်။ ကျောင်းနှင့် သယ်ယူပို့ဆောင်ရေးအဖွဲ့အလိုက် သတ်မှတ်ချက်ရှိသည်။
乗換案内|교통수단의 이동 경로와 환승 정보.|Thông tin tuyến đi lại và cách chuyển tuyến.|သွားလာလမ်းကြောင်းနှင့် ယာဉ်ပြောင်းစီးရမည့် အချက်အလက်။
防犯登録|자전거 소유 정보를 기록하는 도난 방지 등록.|Đăng ký chống trộm xe đạp, ghi thông tin sở hữu.|စက်ဘီးပိုင်ရှင် အချက်အလက် မှတ်တမ်းတင်သော ခိုးယူမှုကာကွယ်ရေး မှတ်ပုံတင်။
避難所|재난 시 대피하여 머물 수 있는 시설.|Cơ sở trú ẩn khi xảy ra thiên tai.|ဘေးအန္တရာယ်ဖြစ်ချိန် ခိုလှုံနိုင်သည့်နေရာ။
緊急地震速報|강한 지진 흔들림이 예상될 때 발령되는 경보.|Cảnh báo phát khi dự kiến có rung lắc mạnh do động đất.|ပြင်းထန်သော ငလျင်လှုပ်ခတ်မှု မျှော်မှန်းရချိန် ထုတ်ပြန်သော သတိပေးချက်။
運休|예정된 교통편의 운행을 취소하거나 중단하는 것.|Hủy hoặc tạm dừng chuyến vận tải theo lịch.|စီစဉ်ထားသော သယ်ယူပို့ဆောင်ရေး ခရီးစဉ် ပယ်ဖျက်ခြင်း သို့မဟုတ် ရပ်ဆိုင်းခြင်း။
遅延証明書|교통편이 지연되었음을 증명하는 서류.|Giấy chứng nhận phương tiện giao thông bị chậm.|သယ်ယူပို့ဆောင်ရေးယာဉ် နောက်ကျကြောင်း ထောက်ခံစာ။`);
