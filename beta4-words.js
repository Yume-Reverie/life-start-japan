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
