'use strict';
// Localized navigation and concise guide drafts. Japanese source guide remains available by switching language.
const LOCALE_CODES=['zh','zh-Hant','ja','en','ko','vi','my'];
const LOCALE_NAMES={zh:'简体中文','zh-Hant':'繁體中文',ja:'日本語',en:'English',ko:'한국어',vi:'Tiếng Việt',my:'မြန်မာဘာသာ'};
const I18N_LANGS=['en','ko','vi','my'];
const TEXT_ROWS=`首页|Home|홈|Trang chủ|ပင်မစာမျက်နှာ
我的路线图|My roadmap|나의 로드맵|Lộ trình của tôi|ကျွန်ုပ်၏ အစီအစဉ်
生活指南|Life guide|생활 안내|Hướng dẫn sinh hoạt|နေထိုင်မှု လမ်းညွှန်
实用工具|Tools|편리한 도구|Công cụ|အသုံးဝင်သော ကိရိယာများ
生活辞典|Glossary|생활 용어|Từ điển sinh hoạt|အသုံးအနှုန်း အဘိဓာန်
情景日语|Practical Japanese|상황별 일본어|Tiếng Nhật theo tình huống|အခြေအနေအလိုက် ဂျပန်စကား
App 推荐|Apps & sites|앱・사이트|Ứng dụng & trang web|အက်ပ်နှင့် ဝက်ဘ်ဆိုက်
收藏|Favorites|즐겨찾기|Mục yêu thích|အနှစ်သက်ဆုံးများ
我的收藏|My favorites|나의 즐겨찾기|Mục yêu thích của tôi|သိမ်းထားသော အကြောင်းအရာများ
搜索|Search|검색|Tìm kiếm|ရှာဖွေရန်
搜索手续、词汇、App…|Search guides, words, apps…|절차・용어・앱 검색…|Tìm thủ tục, từ vựng, ứng dụng…|လုပ်ထုံးလုပ်နည်း၊ စကားလုံး၊ အက်ပ် ရှာရန်…
全站搜索|Site search|사이트 검색|Tìm kiếm toàn trang|ဆိုက်တစ်ခုလုံး ရှာဖွေရန်
全部|All|전체|Tất cả|အားလုံး
手续指南|Procedure guide|절차 안내|Hướng dẫn thủ tục|လုပ်ထုံးလုပ်နည်း လမ်းညွှန်
生活词汇|Life vocabulary|생활 용어|Từ vựng sinh hoạt|နေ့စဉ်သုံး စကားလုံးများ
App / 网站|App / website|앱 / 사이트|Ứng dụng / trang web|အက်ပ် / ဝက်ဘ်ဆိုက်
查看详情 →|View details →|자세히 보기 →|Xem chi tiết →|အသေးစိတ် ကြည့်ရန် →
加入收藏|Save to favorites|즐겨찾기 추가|Thêm vào mục yêu thích|သိမ်းထားရန်
取消收藏|Remove from favorites|즐겨찾기 해제|Xóa khỏi mục yêu thích|သိမ်းထားမှု ဖယ်ရှားရန်
跳转到主要内容|Skip to main content|본문 바로가기|Đến nội dung chính|အဓိက အကြောင်းအရာသို့
生活导航|Explore life in Japan|생활 안내 메뉴|Khám phá cuộc sống tại Nhật|ဂျပန်တွင် နေထိုင်မှု
按个人情况生成任务|Create a tailored checklist|상황에 맞는 체크리스트|Tạo danh sách theo hoàn cảnh|အခြေအနေအလိုက် စာရင်းဖန်တီးရန်
四个独立计算工具|Four calculators|계산 도구 4종|Bốn công cụ tính toán|တွက်ချက်ကိရိယာ ၄ မျိုး
快速打开常用资料|Open saved resources|저장한 정보 열기|Mở thông tin đã lưu|သိမ်းထားသော အချက်အလက်များ ဖွင့်ရန်
关于项目|About|프로젝트 소개|Giới thiệu dự án|စီမံကိန်းအကြောင်း
学校及教育机构|For schools|학교 관계자 안내|Dành cho nhà trường|ကျောင်းများအတွက်
隐私说明|Privacy|개인정보 안내|Quyền riêng tư|ကိုယ်ရေးအချက်အလက်
功能使用说明|User guide|사용 설명서|Hướng dẫn sử dụng|သုံးစွဲနည်း
免责声明|Disclaimer|면책 사항|Miễn trừ trách nhiệm|တာဝန်ကင်းလွတ်ချက်
意见反馈|Feedback|의견 보내기|Góp ý|အကြံပြုချက်
版本记录|Release history|업데이트 기록|Lịch sử cập nhật|ဗားရှင်း မှတ်တမ်း
项目信息|Project information|프로젝트 정보|Thông tin dự án|စီမံကိန်း အချက်အလက်
日语读音标注|Japanese readings|일본어 읽기 표시|Cách đọc tiếng Nhật|ဂျပန်စာ ဖတ်ပုံ
关闭|Off|끄기|Tắt|ပိတ်ရန်
使用说明|Important notes|이용 안내|Lưu ý|သတိပြုရန်
开始我的留学旅程 →|Create my roadmap →|나의 로드맵 시작 →|Bắt đầu lộ trình →|အစီအစဉ် စတင်ရန် →
无需登录 · 不填写姓名 · 进度保存在本地浏览器|No sign-in or name required. Progress stays in this browser.|로그인・이름 입력 없이 진행 상황을 브라우저에 저장합니다.|Không cần đăng nhập hay nhập tên. Tiến độ lưu trong trình duyệt.|အကောင့်နှင့် အမည်မလိုပါ။ ပြီးစီးမှုကို ဘရောက်ဇာတွင် သိမ်းထားပါသည်။
我的准备进度|Preparation progress|준비 진행률|Tiến độ chuẩn bị|ပြင်ဆင်မှု အခြေအနေ
我的路线图进度|My roadmap progress|나의 계획 진행률|Tiến độ lộ trình|အစီအစဉ် ပြီးစီးမှု
留学路线图|Study roadmap|유학 로드맵|Lộ trình du học|ပညာသင် အစီအစဉ်
选择你目前的阶段|Choose your current stage|현재 단계 선택|Chọn giai đoạn hiện tại|လက်ရှိ အဆင့်ကို ရွေးပါ
官方参考资料|Official resources|공식 참고 자료|Nguồn thông tin chính thức|တရားဝင် အချက်အလက်များ
具体办理条件及最新规定，请以官方信息为准。|Check official information for current requirements.|최신 조건은 공식 안내를 확인하세요.|Kiểm tra yêu cầu mới nhất từ cơ quan chính thức.|နောက်ဆုံး သတ်မှတ်ချက်များကို တရားဝင် ရင်းမြစ်တွင် စစ်ဆေးပါ။
外国人生活支援门户|Foreign residents support portal|외국인 생활지원 포털|Cổng hỗ trợ người nước ngoài|နိုင်ငံခြားသား နေထိုင်မှု ကူညီရေး ပေါ်တယ်
日本留学官方指南|Official study in Japan guide|일본 유학 공식 안내|Hướng dẫn du học Nhật Bản|ဂျပန်ပညာသင် တရားဝင်လမ်းညွှန်
日本生活信息|Life in Japan|일본 생활 정보|Thông tin cuộc sống tại Nhật|ဂျပန် နေထိုင်မှု အချက်အလက်
清空我的进度|Reset progress|진행률 초기화|Xóa tiến độ|ပြီးစီးမှု ရှင်းရန်
确定清空所有任务的完成状态吗？|Reset all completed tasks?|모든 완료 표시를 지울까요?|Xóa trạng thái hoàn thành của mọi mục?|ပြီးစီးမှု အားလုံး ရှင်းမည်လား။
查看办理指南、材料及情景日语|View guide|절차 보기|Xem hướng dẫn|လမ်းညွှန် ကြည့်ရန်
定制我的留学路线图|Customize my roadmap|나의 유학 로드맵 설정|Tùy chỉnh lộ trình du học|ကိုယ်ပိုင် ပညာသင် အစီအစဉ်
选择你的情况，只显示当前需要关注的任务。随时可以调整。|Select your situation to see relevant tasks. You can change it anytime.|상황을 선택하면 필요한 항목을 표시합니다. 언제든 변경할 수 있습니다.|Chọn hoàn cảnh để xem việc cần làm. Có thể thay đổi bất cứ lúc nào.|လိုအပ်သည့် လုပ်ငန်းများကို ကြည့်ရန် အခြေအနေရွေးပါ။ အချိန်မရွေး ပြောင်းနိုင်သည်။
修改我的情况|Edit my situation|상황 수정|Sửa hoàn cảnh|အခြေအနေ ပြင်ရန်
选择我的情况|Select my situation|상황 선택|Chọn hoàn cảnh|အခြေအနေ ရွေးရန်
生成我的路线图 →|Generate my roadmap →|로드맵 만들기 →|Tạo lộ trình →|အစီအစဉ် ဖန်တီးရန် →
取消个性化|Clear personalization|개인 설정 해제|Bỏ cá nhân hóa|ကိုယ်ပိုင်ဆက်တင် ရှင်းရန်
我的计划|My plan|나의 계획|Kế hoạch của tôi|ကျွန်ုပ်၏ အစီအစဉ်
全部任务|All tasks|전체 항목|Tất cả nhiệm vụ|လုပ်ငန်းအားလုံး
进度按当前视图计算|Progress uses the current view|현재 보기 기준 진행률|Tiến độ tính theo chế độ xem|လက်ရှိ မြင်ကွင်းအလိုက် တွက်ချက်သည်
当前阶段|Current stage|현재 단계|Giai đoạn hiện tại|လက်ရှိ အဆင့်
学校类型|School type|학교 유형|Loại trường|ကျောင်း အမျိုးအစား
年龄范围（可不回答）|Age group (optional)|연령대(선택)|Nhóm tuổi (không bắt buộc)|အသက်အုပ်စု (မဖြေလိုလည်းရ)
打工计划|Part-time work|아르바이트 계획|Kế hoạch làm thêm|အချိန်ပိုင်း အလုပ်
住宿方式|Housing|주거 형태|Chỗ ở|နေထိုင်ရာ
下一步计划|Future plan|향후 진로|Dự định tiếp theo|နောင် အစီအစဉ်
尚未来日|Before arrival|입국 전|Chưa đến Nhật|ဂျပန် မရောက်မီ
刚抵达日本|Just arrived|입국 직후|Vừa đến Nhật|ဂျပန် ရောက်ခါစ
正在日本留学|Currently studying|재학 중|Đang du học|ပညာသင်နေဆဲ
准备毕业或转换方向|Graduation or transition|졸업・진로 준비|Chuẩn bị tốt nghiệp hoặc chuyển hướng|ဘွဲ့ရရန် သို့မဟုတ် လမ်းကြောင်းပြောင်းရန်
尚未决定 / 其他|Undecided / other|미정・기타|Chưa quyết định / khác|မဆုံးဖြတ်ရသေး / အခြား
日本语学校|Japanese language school|일본어학교|Trường Nhật ngữ|ဂျပန်ဘာသာစကားကျောင်း
专门学校|Vocational school|전문학교|Trường chuyên môn|အသက်မွေးဝမ်းကျောင်းကျောင်း
大学・大学院|University / graduate school|대학・대학원|Đại học / sau đại học|တက္ကသိုလ် / ဘွဲ့လွန်
不回答|Prefer not to answer|응답하지 않음|Không trả lời|မဖြေလိုပါ
未满20岁|Under 20|20세 미만|Dưới 20 tuổi|အသက် ၂၀ အောက်
20–59岁|20–59 years|20~59세|20–59 tuổi|အသက် ၂၀–၅၉
60岁及以上|60 or older|60세 이상|Từ 60 tuổi|အသက် ၆၀ နှင့်အထက်
尚未决定|Undecided|미정|Chưa quyết định|မဆုံးဖြတ်ရသေး
计划打工 / 正在打工|Planning to work / working|예정 있음・근무 중|Dự định / đang làm thêm|အလုပ်လုပ်ရန် စီစဉ် / လုပ်နေသည်
暂时不打工|Not working for now|현재 계획 없음|Tạm thời không làm thêm|လောလောဆယ် အလုပ်မလုပ်ပါ
自行租房|Private rental|임대 주택|Thuê nhà riêng|အိမ်ငှား
学校宿舍|Student dormitory|기숙사|Ký túc xá|ကျောင်းအဆောင်
升学|Further study|진학|Học tiếp|ဆက်လက် ပညာသင်ရန်
在日本就业|Employment in Japan|일본 취업|Làm việc tại Nhật|ဂျပန်တွင် အလုပ်လုပ်ရန်
毕业后离境|Leave Japan after graduation|졸업 후 출국|Rời Nhật sau tốt nghiệp|ဘွဲ့ရပြီး ဂျပန်မှ ထွက်ခွာရန်
优先确认|Check first|우선 확인|Ưu tiên kiểm tra|ဦးစားပေး စစ်ဆေးရန်
视情况办理|If applicable|조건에 따라 확인|Nếu áp dụng|သက်ဆိုင်လျှင်
建议准备|Recommended|준비 권장|Nên chuẩn bị|ပြင်ဆင်ရန် အကြံပြုသည်
暂不列入计划|Not in current plan|현재 계획 외|Ngoài kế hoạch hiện tại|လက်ရှိ အစီအစဉ်ပြင်ပ
从我的计划移除|Remove from my plan|계획에서 제외|Bỏ khỏi kế hoạch|အစီအစဉ်မှ ဖယ်ရန်
加入我的计划|Add to my plan|계획에 추가|Thêm vào kế hoạch|အစီအစဉ်သို့ ထည့်ရန်
恢复自动推荐|Restore recommendation|자동 추천 복원|Khôi phục đề xuất|အကြံပြုချက် ပြန်ထားရန်
查看全部任务|View all tasks|전체 항목 보기|Xem tất cả nhiệm vụ|လုပ်ငန်းအားလုံး ကြည့်ရန်
官方入口 ↗|Official site ↗|공식 사이트 ↗|Trang chính thức ↗|တရားဝင် ဝက်ဘ်ဆိုက် ↗
留学生活常用 App 与网站|Apps and websites for student life|유학 생활 앱・사이트|Ứng dụng và trang web cho du học sinh|ကျောင်းသားများအတွက် အက်ပ်နှင့် ဝက်ဘ်ဆိုက်
交通|Transport|교통|Giao thông|သယ်ယူပို့ဆောင်ရေး
行政|Administration|행정|Hành chính|အုပ်ချုပ်ရေး
防灾|Disaster safety|방재|Phòng chống thiên tai|ဘေးအန္တရာယ် ကာကွယ်ရေး
医疗|Health care|의료|Y tế|ကျန်းမာရေး
支付|Payments|결제|Thanh toán|ငွေပေးချေမှု
生活|Daily life|생활|Sinh hoạt|နေ့စဉ်ဘဝ
学习|Study|학습|Học tập|သင်ယူမှု
留学生|Student|유학생|Du học sinh|ကျောင်းသား
工作人员|Staff|담당자|Nhân viên|တာဝန်ရှိသူ
查看相关手续 →|Related procedure →|관련 절차 보기 →|Thủ tục liên quan →|သက်ဆိုင်ရာ လုပ်ထုံးလုပ်နည်း →
生活费|Living costs|생활비|Chi phí sinh hoạt|နေထိုင်စရိတ်
租房初期费用|Rental startup costs|임대 초기 비용|Chi phí thuê nhà ban đầu|အိမ်ငှား ကနဦးစရိတ်
兼职工时|Work hours|근무 시간|Giờ làm thêm|အလုပ်ချိန်
手续期限|Deadlines|절차 기한|Thời hạn thủ tục|သတ်မှတ်ရက်
生活费计算器|Living cost calculator|생활비 계산기|Máy tính chi phí sinh hoạt|နေထိုင်စရိတ် တွက်စက်
租房初期费用计算器|Rental cost calculator|임대 초기 비용 계산기|Máy tính chi phí thuê nhà|အိမ်ငှားစရိတ် တွက်စက်
兼职工时检查器|Part-time hours checker|아르바이트 시간 확인|Kiểm tra giờ làm thêm|အလုပ်ချိန် စစ်ဆေးစက်
手续期限计算器|Deadline calculator|기한 계산기|Máy tính thời hạn|သတ်မှတ်ရက် တွက်စက်
请重新输入|Re-enter value|다시 입력|Nhập lại|ပြန်ထည့်ပါ
清空本工具输入|Clear inputs|입력 지우기|Xóa dữ liệu nhập|ထည့်သွင်းချက် ရှင်းရန်
请修正无效金额或工时。|Correct invalid amounts or hours.|잘못된 금액 또는 시간을 수정하세요.|Sửa số tiền hoặc giờ không hợp lệ.|မမှန်သော ပမာဏ သို့မဟုတ် အချိန်ကို ပြင်ပါ။
月均支出|Average monthly costs|월평균 지출|Chi tiêu trung bình tháng|လစဉ် ပျမ်းမျှ အသုံးစရိတ်
兼职税前月收入|Gross monthly job income|월 아르바이트 세전 수입|Thu nhập làm thêm trước thuế/tháng|လစဉ် အခွန်မနုတ်မီ အလုပ်ဝင်ငွေ
月均总收入|Average monthly income|월평균 총수입|Tổng thu nhập trung bình tháng|လစဉ် ပျမ်းမျှ စုစုပေါင်းဝင်ငွေ
月均结余|Monthly balance|월평균 잔액|Số dư trung bình tháng|လစဉ် လက်ကျန်
每月生活费模拟|Monthly budget|월 생활비 계산|Dự toán sinh hoạt tháng|လစဉ် အသုံးစရိတ် တွက်ချက်ရန်
小时|Hours|시간|Giờ|နာရီ
分钟|Minutes|분|Phút|မိနစ်
请修正无效金额或月数。|Correct invalid amounts or months.|금액 또는 개월 수를 수정하세요.|Sửa số tiền hoặc số tháng không hợp lệ.|မမှန်သော ပမာဏ သို့မဟုတ် လအရေအတွက် ပြင်ပါ။
初期费用合计|Total upfront costs|초기 비용 합계|Tổng chi phí ban đầu|ကနဦးစရိတ် စုစုပေါင်း
每月房租及管理费|Monthly rent and fees|월 임대료 및 관리비|Tiền thuê và phí quản lý hàng tháng|လစဉ် အိမ်ငှားခနှင့် စီမံခန့်ခွဲခ
租房初期费用模拟|Rental cost estimate|임대 초기 비용 계산|Dự toán thuê nhà ban đầu|အိမ်ငှား ကနဦးစရိတ် ခန့်မှန်းချက်
个月|Months|개월|Tháng|လ
兼职工时检查（连续14天）|Work hours checker (14 consecutive days)|아르바이트 시간 확인(연속 14일)|Kiểm tra giờ làm thêm (14 ngày liên tiếp)|အလုပ်ချိန် စစ်ဆေးရန် (၁၄ ရက်ဆက်တိုက်)
这14天全部属于|All 14 days are in|14일 전체가 해당하는 기간|Cả 14 ngày thuộc|၁၄ ရက်လုံး သက်ဆိုင်သည့်ကာလ
日期|Day|일|Ngày|ရက်
兼职 A|Job A|근무처 A|Việc A|အလုပ် A
兼职 B|Job B|근무처 B|Việc B|အလုပ် B
其他合计|Other jobs|기타 합계|Việc khác|အခြားအလုပ်များ
日合计|Daily total|일 합계|Tổng ngày|တစ်ရက် စုစုပေါင်း
第|Day|일|Ngày|ရက်
兼职|Job|근무처|Việc|အလုပ်
请检查格式，单日合计不能超过24小时。|Check the format; daily total cannot exceed 24 hours.|입력 형식과 하루 24시간 이하인지 확인하세요.|Kiểm tra định dạng; tổng ngày không được quá 24 giờ.|ပုံစံကို စစ်ဆေးပါ။ တစ်ရက် ၂၄ နာရီထက် မကျော်ရပါ။
14天合计|14-day total|14일 합계|Tổng 14 ngày|၁၄ ရက် စုစုပေါင်း
最高连续7天|Highest 7-day total|최대 연속 7일|Tổng 7 ngày cao nhất|ဆက်တိုက် ၇ ရက် အများဆုံး
最高单日|Highest daily total|최대 1일|Tổng ngày cao nhất|တစ်ရက် အများဆုံး
期间混合，无法自动判断。请分开核对并向学校或入管咨询。|Mixed periods: no automatic assessment. Check separately and consult school or immigration.|기간이 혼재되어 판정하지 않습니다. 나누어 확인하고 학교나 입관에 문의하세요.|Giai đoạn hỗn hợp: không tự đánh giá. Kiểm tra riêng và hỏi trường hoặc cơ quan xuất nhập cảnh.|ကာလရောနှောနေ၍ အလိုအလျောက် မဆုံးဖြတ်ပါ။ ခွဲ၍ စစ်ဆေးပြီး ကျောင်း သို့မဟုတ် လူဝင်မှုကြီးကြပ်ရေးကို မေးပါ။
在已输入范围内未发现超过该参考上限；不代表整体合法。|No excess detected in entered data; this does not establish legality.|입력 범위에서 기준 초과가 발견되지 않았습니다. 적법성을 보장하지 않습니다.|Không phát hiện vượt giới hạn trong dữ liệu nhập; không bảo đảm tính hợp pháp.|ထည့်ထားသည့် အချက်အလက်တွင် ကန့်သတ်ချက်ကျော်မှု မတွေ့ပါ။ ဥပဒေနှင့် ကိုက်ညီကြောင်း အာမမခံပါ။
手续期限检查|Deadline checker|기한 확인|Kiểm tra thời hạn|သတ်မှတ်ရက် စစ်ဆေးရန်
手续类型|Procedure type|절차 유형|Loại thủ tục|လုပ်ထုံးလုပ်နည်း အမျိုးအစား
截止日期|Due date|기한일|Ngày hết hạn|နောက်ဆုံးရက်
天|Days|일|Ngày|ရက်
下载日历文件 (.ics)|Download calendar (.ics)|캘린더 파일 다운로드 (.ics)|Tải lịch (.ics)|ပြက္ခဒိန် ဖိုင် ရယူရန် (.ics)
请选择有效日期及准备天数。|Enter a valid date and preparation period.|유효한 날짜와 준비 일수를 입력하세요.|Nhập ngày và số ngày chuẩn bị hợp lệ.|မှန်ကန်သော ရက်စွဲနှင့် ပြင်ဆင်ရက် ထည့်ပါ။
距截止日|Time until deadline|기한까지|Thời gian đến hạn|သတ်မှတ်ရက်အထိ
自定准备日|Preparation date|준비 시작일|Ngày chuẩn bị|ပြင်ဆင်မည့်ရက်
通常申请开始日（参考）|Usual application opening (estimate)|일반 신청 시작일(참고)|Ngày thường bắt đầu nộp (tham khảo)|ပုံမှန် လျှောက်ထားနိုင်မည့်ရက် (ခန့်မှန်း)
日期已经过去，请立即确认实际手续状态。|Deadline passed. Confirm your actual procedure status promptly.|기한이 지났습니다. 실제 절차 상황을 즉시 확인하세요.|Đã quá hạn. Kiểm tra ngay tình trạng thủ tục thực tế.|သတ်မှတ်ရက် ကျော်လွန်ပါပြီ။ လက်တွေ့အခြေအနေကို ချက်ချင်း စစ်ဆေးပါ။
以设备当地日期为基准。|Based on your device's local date.|기기 현지 날짜 기준입니다.|Tính theo ngày địa phương trên thiết bị.|စက်၏ ဒေသစံရက်စွဲအပေါ် အခြေခံသည်။
留学生生活词汇辞典|Student life glossary|유학생 생활 용어 사전|Từ điển sinh hoạt du học sinh|ကျောင်းသား နေ့စဉ်သုံး အဘိဓာန်
搜索词汇|Search terms|용어 검색|Tìm từ vựng|စကားလုံး ရှာရန်
词汇分类|Category|분류|Danh mục|အမျိုးအစား
复制日语词汇|Copy Japanese|일본어 복사|Sao chép tiếng Nhật|ဂျပန်စာ ကူးယူရန်
已复制|Copied|복사됨|Đã sao chép|ကူးယူပြီး
请手动选中文字复制|Select text to copy|문자를 선택해 복사하세요|Chọn chữ để sao chép|စာသား ရွေး၍ ကူးယူပါ
没有找到，请尝试其他关键词。|No results. Try another term.|검색 결과가 없습니다.|Không tìm thấy. Hãy thử từ khác.|မတွေ့ပါ။ အခြား စကားလုံး စမ်းပါ။
生活实用工具|Everyday life tools|생활 도구|Công cụ sinh hoạt|နေ့စဉ်သုံး ကိရိယာများ
实用工具 ↓|Tools ↓|도구 ↓|Công cụ ↓|ကိရိယာများ ↓
收藏这个工具|Save this tool|이 도구 저장|Lưu công cụ này|ဤကိရိယာ သိမ်းရန်
房租及管理费|Rent and management fees|임대료・관리비|Tiền thuê và phí quản lý|အိမ်ငှားခနှင့် စီမံခန့်ခွဲခ
饮食|Food|식비|Ăn uống|စားသောက်စရိတ်
水电燃气|Utilities|수도・전기・가스|Điện, nước, gas|ရေ၊ မီး၊ ဓာတ်ငွေ့
手机及网络|Phone and internet|통신비|Điện thoại và mạng|ဖုန်းနှင့် အင်တာနက်
保险及医疗|Insurance and health|보험・의료비|Bảo hiểm và y tế|အာမခံနှင့် ကျန်းမာရေး
其他支出|Other expenses|기타 지출|Chi phí khác|အခြား အသုံးစရိတ်
年度学费|Annual tuition|연간 학비|Học phí năm|နှစ်စဉ် ကျောင်းလခ
兼职时薪（税前）|Hourly wage (gross)|시급(세전)|Lương giờ trước thuế|တစ်နာရီ အခွန်မနုတ်မီ လုပ်ခ
每周平均工作时长|Average weekly work hours|주평균 근무시간|Giờ làm trung bình tuần|အပတ်စဉ် ပျမ်းမျှ အလုပ်ချိန်
每月汇款、奖学金等收入|Monthly remittance, scholarships|월 송금・장학금 등|Tiền gửi, học bổng mỗi tháng|လစဉ် ငွေလွှဲနှင့် ပညာသင်ဆု
月租|Monthly rent|월세|Tiền thuê tháng|လစဉ် အိမ်ငှားခ
月管理费|Monthly management fee|월 관리비|Phí quản lý tháng|လစဉ် စီမံခန့်ခွဲခ
押金（月数）|Deposit (months)|보증금(개월)|Tiền cọc (số tháng)|အာမခံငွေ (လ)
礼金（月数）|Key money (months)|사례금(개월)|Tiền lễ (số tháng)|အိမ်ရှင်အား ပေးငွေ (လ)
预付整月房租及管理费（月数）|Prepaid rent and fees (months)|선납 월세・관리비(개월)|Tiền thuê trả trước (số tháng)|ကြိုပေး အိမ်ငှားခ (လ)
按日计算的房租|Prorated rent|일할 월세|Tiền thuê theo ngày|ရက်အလိုက် အိမ်ငှားခ
按日管理费|Prorated management fee|일할 관리비|Phí quản lý theo ngày|ရက်အလိုက် စီမံခန့်ခွဲခ
中介费（含税）|Agent fee (tax included)|중개 수수료(세금 포함)|Phí môi giới (gồm thuế)|ပွဲစားခ (အခွန်ပါ)
保证公司费用|Guarantor company fee|보증회사 비용|Phí công ty bảo lãnh|အာမခံကုမ္ပဏီခ
火灾保险|Fire insurance|화재보험|Bảo hiểm cháy|မီးအာမခံ
换锁费|Lock replacement|열쇠 교환비|Phí thay khóa|သော့ပြောင်းခ
清洁费|Cleaning fee|청소비|Phí vệ sinh|သန့်ရှင်းရေးခ
其他初期费用|Other upfront costs|기타 초기 비용|Chi phí ban đầu khác|အခြား ကနဦးစရိတ်
通常学习期间|Regular school term|통상 수업 기간|Kỳ học thông thường|ပုံမှန် စာသင်ကာလ
学校规定的长期休业期间|School-designated long vacation|학교 지정 장기휴업 기간|Kỳ nghỉ dài do trường quy định|ကျောင်းသတ်မှတ် ရက်ရှည်ပိတ်ရက်
跨越假期或不确定|Mixed or uncertain|혼재・불명|Hỗn hợp hoặc không rõ|ရောနှော / မသေချာ
一般手续截止日|General deadline|일반 절차 기한|Hạn thủ tục chung|ယေဘုယျ သတ်မှတ်ရက်
在留期限（已获6个月以上在留期间）|Residence expiry (period granted ≥ 6 months)|재류기한(6개월 이상 재류기간)|Hạn lưu trú (được cấp từ 6 tháng)|နေထိုင်ခွင့် သက်တမ်း (၆ လနှင့်အထက်)
自定提前准备天数|Preparation lead time (days)|준비 일수|Số ngày chuẩn bị trước|ကြိုတင် ပြင်ဆင်ရက်
行政与在留|Administration and residence|행정・재류|Hành chính và lưu trú|အုပ်ချုပ်ရေးနှင့် နေထိုင်ခွင့်
租房与生活|Housing and life|주거・생활|Nhà ở và sinh hoạt|နေအိမ်နှင့် နေထိုင်မှု
打工与税务|Work and tax|근무・세금|Việc làm và thuế|အလုပ်နှင့် အခွန်
医疗与保险|Health and insurance|의료・보험|Y tế và bảo hiểm|ကျန်းမာရေးနှင့် အာမခံ
银行与支付|Banking and payments|금융・결제|Ngân hàng và thanh toán|ဘဏ်နှင့် ငွေပေးချေမှု
学校与升学|School and further study|학교・진학|Trường học và học tiếp|ကျောင်းနှင့် ဆက်လက်ပညာသင်
交通与防灾|Transport and safety|교통・방재|Giao thông và an toàn|သယ်ယူပို့ဆောင်ရေးနှင့် ဘေးကင်းရေး`;
const TEXT_MAP=new Map(TEXT_ROWS.split('\n').map(r=>{const [z,...v]=r.split('|');return [z,v]}));
// 41 localized summaries, in ML_IDS order. Not a replacement for the complete Japanese reference.
const GUIDE_ROWS=`visa|Confirm admission and COE arrangements with your school. After receiving the COE, check visa documents with the embassy or consulate, apply, and verify your visa before departure.|학교에 입학 및 COE 일정을 확인하세요. COE를 받은 후 대사관·영사관의 비자 서류를 확인하여 신청하고 출국 전 비자를 확인하세요.|Xác nhận nhập học và lịch làm COE với trường. Sau khi nhận COE, kiểm tra hồ sơ visa tại đại sứ quán hoặc lãnh sự quán, nộp đơn và kiểm tra visa trước khi đi.|ကျောင်းဝင်ခွင့်နှင့် COE အစီအစဉ်ကို ကျောင်းနှင့် စစ်ဆေးပါ။ COE ရပြီး သံရုံး၏ ဗီဇာစာရွက်စာတမ်းများကို စစ်ဆေး၊ လျှောက်ထားပြီး မထွက်ခွာမီ ဗီဇာကို စစ်ဆေးပါ။
housing|Compare dormitories and private rentals. Check rent, deposit, key money, guarantor charges and cancellation terms. Arrange keys and utilities before moving in.|기숙사와 임대 주택을 비교하세요. 임대료, 보증금, 사례금, 보증료, 해약 조건을 확인하고 입주 전 열쇠와 공과금 계약을 준비하세요.|So sánh ký túc xá và nhà thuê. Kiểm tra tiền thuê, cọc, tiền lễ, phí bảo lãnh và điều kiện hủy. Chuẩn bị nhận chìa khóa và điện nước trước khi vào ở.|ကျောင်းအဆောင်နှင့် အိမ်ငှားကို နှိုင်းယှဉ်ပါ။ ငှားခ၊ အာမခံငွေ၊ အိမ်ရှင်အားပေးငွေ၊ အာမခံခနှင့် စာချုပ်ဖျက်သိမ်းမှုကို စစ်ဆေးပါ။ မဝင်မီ သော့နှင့် ရေမီးကို စီစဉ်ပါ။
travel|Confirm flight, airport and school arrival dates. Check airline baggage rules, customs declarations and transport to your accommodation.|항공편, 공항, 입학 일정을 확인하고 수하물 규정, 세관 신고 및 숙소까지 교통편을 준비하세요.|Kiểm tra chuyến bay, sân bay và ngày đến trường. Xem quy định hành lý, khai báo hải quan và đường đến chỗ ở.|လေယာဉ်၊ လေဆိပ်နှင့် ကျောင်းရောက်ရမည့်ရက် စစ်ဆေးပါ။ အထုပ်အပိုး၊ အကောက်ခွန်ကြေညာမှုနှင့် နေရာသို့ သွားလာရေး စီစဉ်ပါ။
school|Follow school deadlines and bring requested documents. Attend orientation and check class schedules, attendance rules and emergency contacts.|학교의 기한에 맞춰 서류를 제출하고 오리엔테이션에 참여하세요. 수업, 출석 규정, 긴급 연락처를 확인하세요.|Theo đúng hạn của trường và nộp hồ sơ yêu cầu. Tham gia hướng dẫn nhập học, kiểm tra lịch học, quy định chuyên cần và liên hệ khẩn cấp.|ကျောင်းသတ်မှတ်ရက်နှင့် စာရွက်စာတမ်းများကို လိုက်နာပါ။ ကျောင်းမိတ်ဆက်ပွဲတက်၍ အတန်းချိန်၊ တက်ရောက်မှုစည်းမျဉ်းနှင့် အရေးပေါ်ဆက်သွယ်ရန်ကို စစ်ဆေးပါ။
card|Check your name, status of residence and expiry date. If the card is not issued at the airport, follow the arrival instructions and confirm delivery after reporting your address.|성명, 재류자격, 재류기한을 확인하세요. 공항에서 카드를 받지 못하면 입국 안내에 따라 주소 신고 후 발송을 확인하세요.|Kiểm tra họ tên, tư cách và hạn lưu trú. Nếu chưa được cấp thẻ tại sân bay, làm theo hướng dẫn nhập cảnh và xác nhận việc gửi thẻ sau khai báo địa chỉ.|အမည်၊ နေထိုင်ခွင့်အမျိုးအစားနှင့် သက်တမ်း စစ်ဆေးပါ။ လေဆိပ်တွင် ကတ်မရလျှင် ဝင်ရောက်မှုညွှန်ကြားချက်အတိုင်း လိပ်စာတင်ပြပြီး ကတ်ပေးပို့မှုကို စစ်ဆေးပါ။
address|New mid- to long-term residents must report their address within 14 days after establishing it. Bring your residence card (or passport with the card-to-be-issued notice) and check local requirements. Ask about insurance and a copy of your resident record.|새 중장기 재류자는 거주지를 정한 날부터 14일 이내에 관할 시구정촌에 신고하세요. 재류카드(추후 교부 대상이면 해당 여권)를 준비하고 추가 서류, 보험, 주민표를 확인하세요.|Người mới có tư cách lưu trú trung và dài hạn khai báo địa chỉ trong 14 ngày kể từ khi xác định nơi ở. Mang thẻ lưu trú (hoặc hộ chiếu có ghi sẽ cấp thẻ sau), hỏi thêm về giấy tờ, bảo hiểm và bản sao phiếu cư trú.|အလယ်အလတ်နှင့် ရေရှည်နေထိုင်သူအသစ်များ နေထိုင်ရာ သတ်မှတ်ပြီး ၁၄ ရက်အတွင်း မြို့နယ်ရုံးတွင် တင်ပြပါ။ နေထိုင်ခွင့်ကတ် သို့မဟုတ် နောက်မှကတ်ထုတ်ပေးမည့် မှတ်ချက်ပါ နိုင်ငံကူးလက်မှတ် ယူပါ။ အာမခံနှင့် နေထိုင်သူမှတ်တမ်းကို မေးပါ။
insurance|If eligible for National Health Insurance, report enrollment or withdrawal generally within 14 days. Ask the municipality about premiums, possible reductions and proof of coverage for medical visits.|국민건강보험 가입·탈퇴 대상이면 원칙적으로 14일 이내 신고하세요. 시구정촌에서 보험료, 감면 및 진료 시 자격 확인 방법을 확인하세요.|Nếu thuộc đối tượng bảo hiểm y tế quốc dân, khai báo tham gia hoặc rút khỏi trong vòng 14 ngày theo nguyên tắc. Hỏi địa phương về phí, giảm phí và giấy xác nhận bảo hiểm khi khám.|အမျိုးသားကျန်းမာရေးအာမခံ ဝင်ရန် သို့မဟုတ် ထွက်ရန် သက်ဆိုင်ပါက ပုံမှန် ၁၄ ရက်အတွင်း တင်ပြပါ။ အာမခံကြေး၊ လျှော့ပေါ့မှုနှင့် ဆေးကုသရာတွင် သက်သေပြပုံကို မြို့နယ်ရုံးတွင် မေးပါ။
pension|Residents aged 20–59 generally must be covered by the pension system. Check your enrollment and payment status. If eligible, apply for student payment postponement; otherwise ask about other relief options.|일본 거주 20~59세는 원칙적으로 연금 가입 대상입니다. 가입·납부 상태를 확인하고 대상이면 학생납부특례를 신청하세요. 다른 감면 제도도 상담하세요.|Người có địa chỉ tại Nhật từ 20–59 tuổi về nguyên tắc tham gia chế độ lương hưu. Kiểm tra tình trạng và xin hoãn đóng dành cho sinh viên nếu đủ điều kiện; hỏi các chế độ hỗ trợ khác.|ဂျပန်တွင် နေထိုင်သော အသက် ၂၀–၅၉ နှစ်များ ပုံမှန် ပင်စင်စနစ်တွင် ပါဝင်ရပါသည်။ အခြေအနေစစ်ဆေး၍ သတ်မှတ်ချက်ကိုက်ညီလျှင် ကျောင်းသားပေးချေမှု ရွှေ့ဆိုင်းခွင့် လျှောက်ပါ။ အခြားသက်သာခွင့်များ မေးပါ။
phone|Compare plans, SIM/eSIM compatibility, identity documents, payment options and cancellation terms. Test calls and data after activation.|요금제, SIM/eSIM 호환, 본인확인 서류, 결제 및 해약 조건을 비교하고 개통 후 통화와 데이터를 확인하세요.|So sánh gói cước, SIM/eSIM, giấy tờ xác minh, thanh toán và hủy hợp đồng. Kiểm tra cuộc gọi và dữ liệu sau kích hoạt.|အစီအစဉ်၊ SIM/eSIM ကိုက်ညီမှု၊ ကိုယ်ရေးအထောက်အထား၊ ငွေပေးချေမှုနှင့် ဖျက်သိမ်းချက်များ နှိုင်းယှဉ်ပါ။ ဖွင့်ပြီး ဖုန်းနှင့် ဒေတာ စမ်းပါ။
bank|Ask the bank about eligibility, appointments, identification and address documents. Confirm account fees, card delivery and online banking.|은행에 개설 조건, 예약, 신분 및 주소 서류를 문의하세요. 수수료, 카드 발송, 인터넷뱅킹을 확인하세요.|Hỏi ngân hàng về điều kiện mở tài khoản, lịch hẹn, giấy tờ danh tính và địa chỉ. Kiểm tra phí, nhận thẻ và ngân hàng trực tuyến.|ဘဏ်စာရင်းဖွင့်ရန် စည်းကမ်း၊ ချိန်းဆိုမှု၊ အထောက်အထားနှင့် လိပ်စာစာရွက် မေးပါ။ အခကြေးငွေ၊ ကတ်ပေးပို့မှုနှင့် အွန်လိုင်းဘဏ် စစ်ဆေးပါ။
rules|Check municipal waste sorting, collection days, designated bags and bulky waste bookings. Learn local noise and bicycle rules.|지자체의 쓰레기 분리, 수거일, 지정 봉투, 대형폐기물 신청과 소음·자전거 규칙을 확인하세요.|Kiểm tra phân loại rác, ngày thu gom, túi quy định và đặt lịch rác cồng kềnh. Tìm hiểu quy định tiếng ồn và xe đạp.|မြို့နယ်၏ အမှိုက်ခွဲခြားမှု၊ သိမ်းရက်၊ သတ်မှတ်အိတ်နှင့် အရွယ်ကြီးအမှိုက် ချိန်းဆိုမှုကို စစ်ဆေးပါ။ ဆူညံမှုနှင့် စက်ဘီးစည်းကမ်း လေ့လာပါ။
work|Before paid work, check permission and permitted job type. With ordinary comprehensive permission, enrolled students are generally limited to 28 hours per week across jobs; during school-designated long vacations, up to 8 hours per day. Other restrictions also apply.|유급 근무 전 허가와 업무 종류를 확인하세요. 재학 중 일반 포괄 허가는 전체 근무처 합계 주 28시간, 학교 지정 장기휴업 중 하루 8시간 이내가 원칙입니다. 다른 제한도 적용됩니다.|Trước khi làm việc có lương, kiểm tra giấy phép và loại công việc. Giấy phép chung thông thường cho sinh viên đang học giới hạn tổng các việc 28 giờ/tuần; kỳ nghỉ dài do trường quy định tối đa 8 giờ/ngày. Còn các hạn chế khác.|လုပ်ခရသော အလုပ်မစမီ ခွင့်ပြုချက်နှင့် အလုပ်အမျိုးအစား စစ်ဆေးပါ။ ပုံမှန် အထွေထွေခွင့်ပြုချက်ရှိသော ကျောင်းသားများ အလုပ်အားလုံးပေါင်း တစ်ပတ် ၂၈ နာရီ၊ ကျောင်းသတ်မှတ် ရက်ရှည်ပိတ်ရက် တစ်ရက် ၈ နာရီအတွင်း ဖြစ်သည်။ အခြား ကန့်သတ်ချက်များလည်း ရှိသည်။
renew|If granted at least 6 months of stay, applications usually open 3 months before expiry. Check school deadlines. Obtain the latest application and school-specific checklist, prepare passport, current card, photo and school certificates as required, then submit. Keep receipt, respond to requests, pay the current fee on approval and collect your new card. Confirm any special period and fee with immigration.|6개월 이상 재류기간을 받은 경우 통상 만료 3개월 전부터 신청할 수 있습니다. 학교 마감일을 확인하고 최신 신청서, 학교별 서류 목록, 여권, 재류카드, 사진, 학교 증명서를 준비해 제출하세요. 접수 기록을 보관하고 추가 서류 요청에 대응한 뒤 허가 안내에 따라 수수료 납부 및 새 카드 수령을 하세요. 특례기간과 수수료는 입관에 확인하세요.|Nếu được cấp thời hạn lưu trú từ 6 tháng, thường có thể nộp trước khi hết hạn 3 tháng. Kiểm tra hạn nội bộ trường. Lấy đơn mới và danh mục theo loại trường, chuẩn bị hộ chiếu, thẻ hiện tại, ảnh, giấy chứng nhận của trường theo yêu cầu rồi nộp. Giữ biên nhận, bổ sung hồ sơ, nộp phí hiện hành khi được phép và nhận thẻ mới. Hỏi cơ quan xuất nhập cảnh về phí và thời gian đặc lệ.|နေထိုင်ခွင့် ၆ လနှင့်အထက် ရရှိထားလျှင် ပုံမှန် သက်တမ်းကုန်မီ ၃ လမှ လျှောက်နိုင်သည်။ ကျောင်းနောက်ဆုံးရက်၊ နောက်ဆုံးလျှောက်လွှာနှင့် ကျောင်းအလိုက်စာရင်း စစ်ဆေးပါ။ နိုင်ငံကူးလက်မှတ်၊ ကတ်၊ ဓာတ်ပုံနှင့် ကျောင်းထောက်ခံစာ ပြင်ဆင်တင်ပါ။ လက်ခံမှတ်တမ်း သိမ်းပြီး လိုအပ်ချက်ဖြည့်ပါ။ ခွင့်ပြုချက်ရလျှင် လက်ရှိအခကြေးငွေပေး၍ ကတ်အသစ်ယူပါ။ အထူးကာလနှင့် အခကြေးငွေကို လူဝင်မှုကြီးကြပ်ရေးတွင် မေးပါ။
health|Find nearby clinics and school support contacts before illness. Check department, appointments and language assistance. For urgent illness seek emergency care.|평소 가까운 의료기관과 학교 상담처를 확인하세요. 진료과, 예약, 언어 지원을 확인하고 응급 시 긴급 도움을 요청하세요.|Tìm cơ sở y tế gần nhà và nơi hỗ trợ của trường. Kiểm tra chuyên khoa, lịch hẹn và hỗ trợ ngôn ngữ. Khi khẩn cấp hãy tìm cấp cứu.|နီးစပ်ရာ ဆေးခန်းနှင့် ကျောင်းကူညီရေးရုံးကို ကြိုရှာပါ။ ဆေးဌာန၊ ချိန်းဆိုမှုနှင့် ဘာသာစကားအကူအညီ စစ်ဆေးပါ။ အရေးပေါ် ဆေးကုသမှု ရယူပါ။
exam|Check target schools' admission guidelines, EJU/JLPT or internal exam requirements and application deadlines separately. Prepare documents and interviews.|지원 학교의 모집요강과 EJU·JLPT 또는 자체 시험, 출원 기한을 각각 확인하고 서류와 면접을 준비하세요.|Xem hướng dẫn tuyển sinh, yêu cầu EJU/JLPT hoặc thi riêng và hạn nộp hồ sơ của trường. Chuẩn bị giấy tờ và phỏng vấn.|ရည်မှန်းကျောင်း ဝင်ခွင့်လမ်းညွှန်၊ EJU/JLPT သို့မဟုတ် ကျောင်းစာမေးပွဲနှင့် လျှောက်လွှာရက်ကို စစ်ဆေးပါ။ စာရွက်စာတမ်းနှင့် အင်တာဗျူး ပြင်ဆင်ပါ။
job|Start before graduation. Use school career support, research employers, prepare application documents and interviews, and check the job against residence status requirements.|졸업 전에 학교 취업 지원을 활용하세요. 기업 조사, 지원서류와 면접 준비, 업무와 재류자격 요건의 적합성을 확인하세요.|Bắt đầu trước tốt nghiệp. Dùng hỗ trợ việc làm của trường, tìm hiểu doanh nghiệp, chuẩn bị hồ sơ, phỏng vấn và kiểm tra tư cách lưu trú phù hợp công việc.|ဘွဲ့မရမီ စတင်ပါ။ ကျောင်း၏ အလုပ်အကိုင်ကူညီမှု၊ လုပ်ငန်းရှာဖွေမှု၊ လျှောက်လွှာနှင့် အင်တာဗျူး ပြင်ဆင်ပြီး နေထိုင်ခွင့်နှင့် အလုပ် ကိုက်ညီမှု စစ်ဆေးပါ။
status|Before graduation, confirm procedures for further study, employment, job search or departure. Obtain appropriate work status before employment. Not all language-school graduates qualify for continued job-search status.|졸업 전 진학·취업·구직 계속·출국별 절차를 확인하세요. 취업 전 적절한 취업 재류자격을 취득해야 합니다. 모든 일본어학교 졸업자가 계속 구직 재류자격 대상은 아닙니다.|Trước tốt nghiệp, xác nhận thủ tục học tiếp, làm việc, tiếp tục tìm việc hoặc rời Nhật. Có tư cách làm việc phù hợp trước khi đi làm. Không phải mọi học viên trường Nhật ngữ đủ điều kiện tiếp tục tìm việc.|ဘွဲ့မရမီ ပညာဆက်သင်၊ အလုပ်လုပ်၊ အလုပ်ဆက်ရှာ သို့မဟုတ် ထွက်ခွာမှုအလိုက် လုပ်ထုံးလုပ်နည်း စစ်ဆေးပါ။ အလုပ်မစမီ သင့်လျော်သော နေထိုင်ခွင့် ရယူပါ။ ဂျပန်ဘာသာကျောင်းဆင်းသူတိုင်း အလုပ်ဆက်ရှာခွင့် မရပါ။
gakutoku|Eligible Category 1 pension members at approved schools can apply for student payment postponement, subject to income conditions. Bring student ID or enrollment certificate and required ID; ask the municipality or pension office, or use eligible online procedures. Apply for each April–March year. Approved postponement counts toward qualifying years but not pension amount unless paid later. Ask about retroactive application and payment.|제1호 피보험자 중 대상 학교 및 소득 요건을 충족하면 학생납부특례를 신청할 수 있습니다. 학생증 또는 재학증명서와 신분서류를 준비해 시구정촌·연금사무소 또는 가능한 온라인 절차를 이용하세요. 매년 4월~다음 해 3월 단위로 신청합니다. 추납하지 않으면 수급 자격기간에는 포함되지만 연금액에는 반영되지 않습니다. 소급 신청과 추납을 문의하세요.|Người tham gia nhóm 1 đủ điều kiện trường học và thu nhập có thể xin hoãn đóng lương hưu sinh viên. Chuẩn bị thẻ hoặc giấy xác nhận sinh viên và giấy tờ tùy thân; hỏi địa phương, văn phòng lương hưu hoặc thủ tục trực tuyến nếu đủ điều kiện. Xin theo năm từ tháng 4 đến tháng 3 năm sau. Thời gian được duyệt tính vào điều kiện hưởng nhưng không tăng số tiền lương hưu nếu không đóng bù. Hỏi về nộp hồi tố và đóng bù.|အုပ်စု ၁ ပင်စင်အာမခံဝင်သူများ သတ်မှတ်ကျောင်းနှင့် ဝင်ငွေစည်းကမ်း ကိုက်ညီလျှင် ကျောင်းသား ပေးချေမှု ရွှေ့ဆိုင်းခွင့် လျှောက်နိုင်သည်။ ကျောင်းသားကတ် သို့မဟုတ် ကျောင်းတက်ထောက်ခံစာနှင့် အထောက်အထားယူ၍ မြို့နယ်၊ ပင်စင်ရုံး သို့မဟုတ် အွန်လိုင်းလျှောက်လွှာကို စစ်ဆေးပါ။ ဧပြီမှ နောက်နှစ်မတ်အထိ နှစ်စဉ် လျှောက်ပါ။ နောက်မှ မပေးလျှင် အရည်အချင်းကာလတွင် ပါဝင်သော်လည်း ပင်စင်ပမာဏတွင် မပါဝင်ပါ။ နောက်ကြောင်းပြန်လျှောက်မှု မေးပါ။
mynumber|After address registration, check the individual number notification. Apply for the card if needed; follow official pickup instructions and set PINs. Confirm expiry when your residence period changes.|주민등록 후 개인번호 통지를 확인하세요. 필요하면 카드를 신청하고 교부 안내에 따라 수령·비밀번호를 설정하세요. 재류기간 변경 시 유효기간을 확인하세요.|Sau đăng ký cư trú, kiểm tra thông báo mã số cá nhân. Xin thẻ nếu cần, nhận theo hướng dẫn và đặt mã PIN. Kiểm tra hạn khi thời hạn lưu trú thay đổi.|လိပ်စာမှတ်ပုံတင်ပြီး ကိုယ်ပိုင်နံပါတ် အသိပေးစာ စစ်ဆေးပါ။ လိုအပ်လျှင် ကတ်လျှောက်၊ လက်ခံပြီး PIN သတ်မှတ်ပါ။ နေထိုင်ခွင့်သက်တမ်း ပြောင်းလဲလျှင် ကတ်သက်တမ်း စစ်ဆေးပါ။
electric|Before moving in, ask if electricity is included. Choose a provider, prepare address, start date and payment details, apply online or by phone, then check supply according to provider instructions.|입주 전 전기료 포함 여부를 확인하세요. 공급사를 선택하고 주소·사용 시작일·결제 정보를 준비하여 온라인 또는 전화 신청 후 공급사 안내대로 확인하세요.|Trước khi vào ở, hỏi tiền điện đã bao gồm chưa. Chọn nhà cung cấp, chuẩn bị địa chỉ, ngày bắt đầu, thông tin thanh toán; đăng ký online hoặc điện thoại và kiểm tra điện theo hướng dẫn.|မဝင်မီ မီးဖိုး ပါဝင်မှု မေးပါ။ ကုမ္ပဏီရွေး၊ လိပ်စာ၊ စတင်ရက်နှင့် ငွေပေးချေမှု ပြင်ဆင်၍ အွန်လိုင်း သို့မဟုတ် ဖုန်းဖြင့် လျှောက်ပါ။ ညွှန်ကြားချက်အတိုင်း မီးရမှု စစ်ဆေးပါ။
gas|Ask the property manager whether the home uses city gas or LP gas. Contact the matching provider with address and move-in date, book activation, and arrange attendance by yourself or an accepted representative for safety checks.|관리회사에 도시가스인지 LP가스인지 확인하세요. 해당 공급사에 주소·입주일을 알려 가스 개통 예약을 하고 본인 또는 인정되는 대리인이 안전 점검에 입회하세요.|Hỏi đơn vị quản lý nhà sử dụng gas thành phố hay LP. Liên hệ đúng nhà cung cấp, cung cấp địa chỉ và ngày vào ở, đặt lịch mở gas và có mặt hoặc bố trí người đại diện được chấp nhận để kiểm tra an toàn.|အိမ်တွင် မြို့သုံးဓာတ်ငွေ့ သို့မဟုတ် LP ဓာတ်ငွေ့ သုံးသည်ကို စီမံရေးကုမ္ပဏီအား မေးပါ။ သက်ဆိုင်ရာကုမ္ပဏီသို့ လိပ်စာ၊ ဝင်မည့်ရက်ပြော၍ ဖွင့်ရန် ချိန်းပါ။ ဘေးကင်းရေးစစ်ဆေးမှုအတွက် ကိုယ်တိုင် သို့မဟုတ် ခွင့်ပြုထားသော ကိုယ်စားလှယ် ရှိနေရပါမည်။
water|Before moving in, ask whether water is billed by the property. If not, apply to the local water authority with address and start date. Confirm billing and water supply.|입주 전 수도요금이 관리비에 포함되는지 확인하세요. 별도라면 관할 수도국에 주소와 사용 시작일로 신청하고 청구 방법 및 공급을 확인하세요.|Trước khi vào ở, hỏi phí nước có do quản lý thu không. Nếu riêng, đăng ký với cơ quan cấp nước địa phương bằng địa chỉ và ngày bắt đầu. Kiểm tra hóa đơn và nguồn nước.|မဝင်မီ ရေဖိုးကို အိမ်စီမံရေးက ကောက်ခံသလား မေးပါ။ သီးခြားဖြစ်လျှင် ဒေသရေရုံးသို့ လိပ်စာနှင့် စတင်ရက်ဖြင့် လျှောက်ပါ။ ဘေလ်နှင့် ရေရရှိမှု စစ်ဆေးပါ။
internet|Check whether internet is included. Compare fiber and mobile routers, obtain permission for installation, book activation and check cancellation charges.|인터넷 포함 여부, 광회선과 모바일 공유기를 비교하고 공사 허가, 개통 예약, 해지 비용을 확인하세요.|Kiểm tra mạng đã bao gồm chưa. So sánh cáp quang và router di động, xin phép thi công, đặt lịch mở và xem phí hủy.|အင်တာနက် ပါဝင်မှု စစ်ဆေးပါ။ ဖိုင်ဘာနှင့် မိုဘိုင်းရောက်တာ နှိုင်းယှဉ်၊ တပ်ဆင်ခွင့်ယူ၊ စတင်ရက်ချိန်းပြီး ဖျက်သိမ်းခ စစ်ဆေးပါ။
moving|Check lease notice periods and stop/start utilities. Report move-out and move-in or change of address as applicable (usually within 14 days after moving in). Update school, bank and postal details.|퇴거 통지 기한과 공과금 이전을 확인하세요. 전출·전입 또는 전거 신고를 해당 조건에 맞게 진행하고(전입 후 통상 14일 이내), 학교·은행·우편 주소를 변경하세요.|Kiểm tra hạn báo trả nhà và chuyển điện nước. Làm thủ tục chuyển đi, chuyển đến hoặc đổi địa chỉ phù hợp (thường trong 14 ngày sau chuyển đến). Cập nhật trường, ngân hàng và bưu điện.|အိမ်ထွက်ကြိုတင်အကြောင်းကြားရက်နှင့် ရေမီး ပြောင်းရွှေ့မှု စစ်ဆေးပါ။ သက်ဆိုင်ရာ ရွှေ့ထွက်၊ ရွှေ့ဝင် သို့မဟုတ် လိပ်စာပြောင်းတင်ပြပါ (ဝင်ပြီး ပုံမှန် ၁၄ ရက်အတွင်း)။ ကျောင်း၊ ဘဏ်နှင့် စာတိုက် လိပ်စာပြောင်းပါ။
rentcontract|Before signing, review deposit, key money, broker and guarantor fees, insurance, renewal and cancellation terms. Document the property's condition at move-in.|서명 전 보증금, 사례금, 중개·보증료, 보험, 갱신·해약 및 원상회복 조건을 확인하고 입주 상태를 기록하세요.|Trước khi ký, xem tiền cọc, tiền lễ, phí môi giới, bảo lãnh, bảo hiểm, gia hạn và hủy. Ghi lại tình trạng nhà khi nhận.|လက်မှတ်မထိုးမီ အာမခံငွေ၊ အိမ်ရှင်အားပေးငွေ၊ ပွဲစားခ၊ အာမခံကုမ္ပဏီခ၊ အာမခံနှင့် သက်တမ်းတိုး/ဖျက်သိမ်းမှု စစ်ဆေးပါ။ ဝင်ချိန် အိမ်အခြေအနေ မှတ်တမ်းတင်ပါ။
commute|Compare routes and costs. Ask the school and transit operator whether you qualify for a student commuter pass. Check the route and expiry.|통학 경로와 비용을 비교하고 학교·운송회사에 통학정기권 대상 여부를 확인하세요. 구간과 유효기간을 확인하세요.|So sánh tuyến và chi phí. Hỏi trường và hãng vận tải về điều kiện vé tháng học sinh. Kiểm tra tuyến và thời hạn.|ကျောင်းသွားလမ်းနှင့် စရိတ် နှိုင်းယှဉ်ပါ။ ကျောင်းနှင့် သယ်ယူပို့ဆောင်ရေးကုမ္ပဏီတွင် ကျောင်းသားလစဉ်လက်မှတ် အရည်အချင်း စစ်ဆေးပါ။ လမ်းကြောင်းနှင့် သက်တမ်း စစ်ဆေးပါ။
bicycle|Register your bicycle, check local insurance rules, prepare lights and helmet, and use designated parking. Learn traffic rules.|자전거 방범등록, 지역 보험 규정을 확인하고 전조등과 헬멧을 준비하세요. 지정 주차장과 교통규칙을 이용하세요.|Đăng ký chống trộm xe đạp, kiểm tra quy định bảo hiểm, chuẩn bị đèn và mũ bảo hiểm. Dùng nơi đỗ quy định và tuân thủ luật giao thông.|စက်ဘီး မှတ်ပုံတင်၊ ဒေသအာမခံစည်းမျဉ်း စစ်ဆေး၊ မီးနှင့် ဦးထုပ် ပြင်ဆင်ပါ။ သတ်မှတ်နေရာတွင် ရပ်၍ ယာဉ်စည်းကမ်း လိုက်နာပါ။
disaster|Check hazard maps and evacuation sites; prepare emergency supplies. In Japan call 119 for fire or ambulance, 110 for urgent police assistance.|재해지도와 대피소를 확인하고 비상용품을 준비하세요. 일본에서 화재·구급은 119, 긴급 경찰 신고는 110입니다.|Kiểm tra bản đồ nguy cơ và nơi sơ tán; chuẩn bị đồ khẩn cấp. Tại Nhật, gọi 119 khi cháy hoặc cần cấp cứu, 110 khi cần cảnh sát khẩn cấp.|ဘေးအန္တရာယ်မြေပုံနှင့် ခိုလှုံရာ စစ်ဆေး၊ အရေးပေါ်ပစ္စည်း ပြင်ဆင်ပါ။ ဂျပန်တွင် မီးလောင်မှု/လူနာတင်ယာဉ် 119၊ အရေးပေါ် ရဲ 110 ကို ခေါ်ပါ။
reentry|Before departure, check residence expiry and eligibility for special re-entry permission. Inform school, follow departure declarations and return within the permitted period.|출국 전 재류기한과 간주 재입국 허가 대상 여부를 확인하세요. 학교에 알리고 출국 신고 절차를 따라 허가기간 내 돌아오세요.|Trước xuất cảnh, kiểm tra hạn lưu trú và điều kiện tái nhập cảnh đặc biệt. Báo trường, khai theo hướng dẫn và trở lại trong thời hạn được phép.|မထွက်ခွာမီ နေထိုင်ခွင့်သက်တမ်းနှင့် အထူးပြန်ဝင်ခွင့် စစ်ဆေးပါ။ ကျောင်းကို အသိပေး၊ ထွက်ခွာညွှန်ကြားချက် လိုက်နာ၍ ခွင့်ပြုကာလအတွင်း ပြန်လာပါ။
schoolchange|Report applicable changes such as leaving or transferring school to immigration within 14 days. Keep receipt and ask whether a status change or extension is also needed.|해당되는 퇴학·전학 등의 변경은 14일 이내 입관에 신고하세요. 접수 기록을 보관하고 자격 변경·갱신 필요 여부도 확인하세요.|Khai báo với cơ quan xuất nhập cảnh các thay đổi thuộc diện phải báo như thôi học hoặc chuyển trường trong 14 ngày. Giữ biên nhận và hỏi có cần đổi hoặc gia hạn tư cách không.|ကျောင်းထွက်/ပြောင်းခြင်းကဲ့သို့ သက်ဆိုင်ရာပြောင်းလဲမှုကို ၁၄ ရက်အတွင်း လူဝင်မှုကြီးကြပ်ရေးသို့ တင်ပြပါ။ လက်ခံမှတ်တမ်း သိမ်း၍ နေထိုင်ခွင့်ပြောင်း/တိုးရန်လိုမှု မေးပါ။
workcontract|Check wage, transport expenses, breaks and contract term before starting. Keep work records, compare payslips and actual hours, and consult labor services if needed.|근무 전 시급·교통비·휴게·계약기간을 확인하세요. 근무 기록과 급여명세를 비교하고 필요하면 노동 상담창구에 문의하세요.|Trước khi làm, kiểm tra lương giờ, tiền đi lại, nghỉ và hạn hợp đồng. Lưu giờ làm, đối chiếu phiếu lương, hỏi cơ quan lao động nếu cần.|အလုပ်မစမီ တစ်နာရီလုပ်ခ၊ လမ်းစရိတ်၊ နားချိန်နှင့် စာချုပ်ကာလ စစ်ဆေးပါ။ အလုပ်မှတ်တမ်းနှင့် လစာစာရင်း နှိုင်းယှဉ်ပြီး လိုအပ်လျှင် အလုပ်သမားအကြံပေးရုံးကို မေးပါ။
tax|Check whether your employer handles year-end adjustment. Combine income from all jobs and ask the tax office whether a return is necessary. Check resident tax with your municipality.|고용주의 연말정산 여부를 확인하고 모든 근무처 소득을 합산하세요. 확정신고 필요 여부는 세무서, 주민세는 시구정촌에 문의하세요.|Kiểm tra chủ lao động có điều chỉnh thuế cuối năm không. Tổng hợp thu nhập mọi việc, hỏi cơ quan thuế về khai thuế và địa phương về thuế cư trú.|အလုပ်ရှင် နှစ်ကုန်အခွန်ညှိပေးမှု ရှိမရှိ စစ်ဆေးပါ။ အလုပ်အားလုံးဝင်ငွေ ပေါင်းပြီး အခွန်ကြေညာရန် လိုမှုကို အခွန်ရုံး၊ ဒေသအခွန်ကို မြို့နယ်ရုံးတွင် မေးပါ။
scholarship|Check school and scholarship eligibility, school deadlines, documents and renewal conditions. Use official scholarship listings and your school's support desk.|학교·장학금 대상 조건, 교내 마감, 서류, 계속 수급 조건을 확인하세요. 공식 장학금 목록과 학교 상담처를 이용하세요.|Kiểm tra điều kiện học bổng, hạn nội bộ, hồ sơ và điều kiện nhận tiếp. Dùng danh sách chính thức và bộ phận hỗ trợ của trường.|ကျောင်းနှင့် ပညာသင်ဆု အရည်အချင်း၊ ကျောင်းသတ်မှတ်ရက်၊ စာရွက်စာတမ်းနှင့် ဆက်လက်ရရှိမှု စစ်ဆေးပါ။ တရားဝင်စာရင်းနှင့် ကျောင်းကူညီရေးကို အသုံးပြုပါ။
hospital|Choose the right department; check appointment and language support. Bring proof of insurance, explain symptoms and medications, and follow instructions. In emergencies call 119.|진료과, 예약, 언어 지원을 확인하세요. 보험 자격 확인 서류를 가져가 증상과 복용약을 설명하고 안내를 따르세요. 응급 시 119입니다.|Chọn chuyên khoa, kiểm tra lịch hẹn và hỗ trợ ngôn ngữ. Mang giấy xác nhận bảo hiểm, nói triệu chứng và thuốc đang dùng, làm theo hướng dẫn. Khẩn cấp gọi 119.|သင့်လျော်သော ဆေးဌာန၊ ချိန်းဆိုမှုနှင့် ဘာသာစကားအကူအညီ စစ်ဆေးပါ။ အာမခံအထောက်အထားယူ၊ လက္ခဏာနှင့် သောက်ဆေးရှင်းပြ၍ ညွှန်ကြားချက် လိုက်နာပါ။ အရေးပေါ် 119 ခေါ်ပါ။
cardfollow|After receiving the new card, check details and report changes to school, bank and employer as required. Confirm My Number Card and electronic certificate expiry before they lapse.|새 카드 기재내용을 확인하고 학교·은행·고용주에 필요한 변경 신고를 하세요. 마이넘버카드와 전자증명서의 유효기간도 만료 전에 확인하세요.|Sau nhận thẻ mới, kiểm tra thông tin và cập nhật trường, ngân hàng, chủ lao động nếu cần. Xác nhận hạn thẻ My Number và chứng thư điện tử trước khi hết hạn.|ကတ်အသစ်ရပြီး အချက်အလက် စစ်ဆေး၍ ကျောင်း၊ ဘဏ်နှင့် အလုပ်ရှင်ကို လိုအပ်သလို အသိပေးပါ။ My Number ကတ်နှင့် အီလက်ထရွန်နစ်လက်မှတ် သက်တမ်းကို မကုန်မီ စစ်ဆေးပါ။
lostcard|Report loss or theft to police. Apply for reissue within 14 days of learning of the loss; if learned abroad, the period starts at the first subsequent entry to Japan. Check immigration's current document list.|분실·도난은 경찰에 신고하세요. 안 날부터 14일 이내 재교부를 신청합니다. 해외에서 안 경우 이후 최초 일본 입국일부터 계산합니다. 입관의 최신 서류 목록을 확인하세요.|Báo mất hoặc trộm cho cảnh sát. Xin cấp lại trong 14 ngày kể từ khi biết mất; nếu biết ở nước ngoài, tính từ lần nhập cảnh Nhật đầu tiên sau đó. Kiểm tra hồ sơ mới nhất.|ပျောက်ဆုံး/ခိုးယူမှုကို ရဲထံ တင်ပြပါ။ သိရှိသည့်ရက်မှ ၁၄ ရက်အတွင်း ပြန်ထုတ်ရန် လျှောက်ပါ။ ပြည်ပတွင် သိခဲ့လျှင် ထို့နောက် ဂျပန်သို့ ပထမဆုံးဝင်ရောက်သည့်ရက်မှ တွက်ပါ။ လက်ရှိစာရွက်စာတမ်း စစ်ဆေးပါ။
attendance|Check attendance and grades regularly. Notify school of absence according to its rules and request enrollment, attendance and grade certificates early.|출석·성적을 정기적으로 확인하세요. 결석 시 학교 규정대로 연락하고 재학·출석·성적증명서를 미리 신청하세요.|Kiểm tra chuyên cần và điểm thường xuyên. Báo nghỉ theo quy định và xin sớm giấy xác nhận đang học, chuyên cần, điểm.|ကျောင်းတက်ရောက်မှုနှင့် အမှတ်များ ပုံမှန်စစ်ဆေးပါ။ ပျက်ကွက်လျှင် စည်းမျဉ်းအတိုင်း အသိပေး၍ ကျောင်းတက်၊ တက်ရောက်မှုနှင့် အမှတ်ထောက်ခံစာ ကြိုတောင်းပါ။
tests|Confirm target school requirements, choose appropriate exam level or subjects, register by official deadlines and check test venue and admission ticket.|지원 학교 요구를 확인하고 시험 급수·과목을 선택하세요. 공식 접수 기한 내 등록하고 시험장과 수험표를 확인하세요.|Xác nhận yêu cầu trường, chọn cấp độ hoặc môn thi, đăng ký đúng hạn chính thức và kiểm tra địa điểm, phiếu dự thi.|ရည်မှန်းကျောင်းလိုအပ်ချက်၊ အဆင့်/ဘာသာရပ် ရွေးပါ။ တရားဝင်သတ်မှတ်ရက်အတွင်း စာရင်းသွင်းပြီး စာမေးပွဲနေရာနှင့် ဝင်ခွင့်လက်မှတ် စစ်ဆေးပါ။
return|Plan lease notice and service cancellations early. Obtain school documents, complete applicable address and insurance procedures, settle bills and taxes, and check departure requirements.|퇴거 통지와 계약 해지를 미리 준비하세요. 학교 서류, 해당 전출·보험 절차, 공과금·세금 정산 및 출국 절차를 확인하세요.|Chuẩn bị trả nhà và hủy dịch vụ sớm. Lấy giấy tờ trường, làm thủ tục chuyển đi và bảo hiểm nếu áp dụng, thanh toán hóa đơn, thuế và kiểm tra xuất cảnh.|အိမ်ထွက်ကြိုတင်အသိပေးမှုနှင့် ဝန်ဆောင်မှုဖျက်သိမ်းမှု စီစဉ်ပါ။ ကျောင်းစာရွက်စာတမ်း၊ သက်ဆိုင်ရာ လိပ်စာနှင့် အာမခံ၊ ဘေလ်၊ အခွန်နှင့် ထွက်ခွာမှု စစ်ဆေးပါ။
withdrawal|Check pension contribution history and eligibility before departure. Eligible people generally apply within 2 years after no longer having an address in Japan. Check consequences for future pension rights.|출국 전 연금 납부 이력과 대상 요건을 확인하세요. 대상자는 일본 주소가 없어진 후 원칙적으로 2년 이내 신청합니다. 향후 연금 권리에 미치는 영향을 확인하세요.|Trước rời Nhật, kiểm tra lịch sử đóng và điều kiện. Người đủ điều kiện thường nộp trong 2 năm sau khi không còn địa chỉ tại Nhật. Kiểm tra ảnh hưởng đến quyền lương hưu sau này.|မထွက်မီ ပင်စင်ပေးချေမှုမှတ်တမ်းနှင့် အရည်အချင်း စစ်ဆေးပါ။ အရည်အချင်းရှိသူများ ဂျပန်လိပ်စာ မရှိတော့ပြီး ပုံမှန် ၂ နှစ်အတွင်း လျှောက်ပါ။ နောင်ပင်စင်အခွင့်အရေးအပေါ် သက်ရောက်မှု စစ်ဆေးပါ။
payment|Check accepted payment methods for each bill: cash, bank debit, card or barcode. Keep receipts and confirm successful payments.|청구서마다 현금, 계좌이체, 카드, 바코드 결제 여부를 확인하세요. 영수증을 보관하고 결제 완료를 확인하세요.|Kiểm tra phương thức thanh toán từng hóa đơn: tiền mặt, trích tài khoản, thẻ hoặc mã vạch. Giữ biên lai và xác nhận đã thanh toán.|ဘေလ်တစ်ခုချင်းအတွက် ငွေသား၊ ဘဏ်မှ အလိုအလျောက်နုတ်မှု၊ ကတ် သို့မဟုတ် ဘားကုဒ် ပေးချေမှု စစ်ဆေးပါ။ ပြေစာ သိမ်း၍ ပေးချေပြီးမှု စစ်ဆေးပါ။`;
const LOCAL_GUIDES=new Map(GUIDE_ROWS.split('\n').map(r=>{const [id,...v]=r.split('|');return [id,v]}));
const MORE_TEXT=`所有金额由你输入，默认不预设地区均价。学费按年输入，兼职收入按52周÷12估算。|Enter your own amounts. Tuition is annual; job income uses 52 weeks ÷ 12.|금액은 직접 입력합니다. 학비는 연간, 근로수입은 52주÷12로 추산합니다.|Tự nhập số tiền. Học phí theo năm; thu nhập làm thêm tính 52 tuần ÷ 12.|ပမာဏကို ကိုယ်တိုင် ထည့်ပါ။ ကျောင်းလခသည် နှစ်စဉ်၊ အလုပ်ဝင်ငွေသည် ၅၂ ပတ် ÷ ၁၂ ဖြစ်သည်။
未自动扣除所得税、住民税等；如有需要请将其计入其他支出。兼职工时是否合法需另行核实。|Income and resident taxes are not deducted. Include them in other costs as needed. Check work eligibility separately.|소득세·주민세 등은 자동 공제하지 않습니다. 기타 지출에 포함하고 근로 적법성은 별도 확인하세요.|Chưa trừ thuế thu nhập, thuế cư trú. Thêm vào chi phí khác nếu cần. Kiểm tra điều kiện làm thêm riêng.|ဝင်ငွေခွန်နှင့် ဒေသခွန် မနုတ်ပါ။ လိုလျှင် အခြားစရိတ်ထည့်ပါ။ အလုပ်လုပ်ခွင့် သီးခြားစစ်ဆေးပါ။
按照房源报价输入，已包含税费的金额直接填写。押金、礼金用房租月数填写，其余费用按日元填写。|Use the rental quote, including tax. Enter deposit and key money in months of rent; other costs in yen.|견적서의 세금 포함 금액을 입력하세요. 보증금·사례금은 월세 개월 수, 나머지는 엔 단위입니다.|Dùng báo giá gồm thuế. Cọc và tiền lễ theo số tháng thuê; chi phí khác bằng yên.|အခွန်ပါ ဈေးနှုန်းစာရင်းအတိုင်း ထည့်ပါ။ အာမခံငွေနှင့် အိမ်ရှင်ပေးငွေကို လအရေအတွက်၊ အခြားစရိတ်ကို ယန်းဖြင့် ထည့်ပါ။
预付月份已经包含在初期费用中，不要重复计算。押金是否退还、更新费及保证公司的后续费用以合同为准。|Do not count prepaid rent twice. Check the contract for deposit refunds, renewal and ongoing guarantor fees.|선납 월세를 중복 계산하지 마세요. 보증금 반환·갱신료·보증회사 계속 비용은 계약을 확인하세요.|Không tính hai lần tiền thuê trả trước. Xem hợp đồng về hoàn cọc, phí gia hạn và phí bảo lãnh sau này.|ကြိုပေးအိမ်ငှားခကို နှစ်ကြိမ် မတွက်ပါနှင့်။ အာမခံငွေပြန်ရမှု၊ သက်တမ်းတိုးခနှင့် အာမခံကုမ္ပဏီခကို စာချုပ်တွင် စစ်ဆေးပါ။
适用于在学中、持留学资格且获得通常的资格外活动包括许可的人。输入连续14天所有兼职的实际工作时间（扣除休息），同一天的跨午夜班次应按实际日期拆分。|For enrolled students with student status and ordinary comprehensive permission. Enter actual hours for all jobs over 14 consecutive days, excluding breaks. Split overnight shifts by date.|재학 중 유학 재류자격 및 일반 포괄허가 소지자 기준입니다. 연속 14일간 모든 근무처 실근무시간(휴게 제외)을 입력하고 자정을 넘는 근무는 날짜별로 나누세요.|Dành cho sinh viên đang học có tư cách du học và giấy phép chung thông thường. Nhập giờ làm thực tế của mọi việc trong 14 ngày liên tiếp, trừ nghỉ; chia ca qua đêm theo ngày.|ပညာသင်နေပြီး ပုံမှန် အထွေထွေအလုပ်ခွင့် ရှိသူများအတွက်။ ၁၄ ရက်ဆက်တိုက် အလုပ်အားလုံး၏ နားချိန်မပါ အလုပ်ချိန်ထည့်ပါ။ ညသန်းခေါင်ကျော် အလုပ်ကို ရက်အလိုက် ခွဲပါ။
直接填写小时和分钟，冒号已固定；例如 4 : 30。分钟留空按00计算，两个框均留空按0计算。Tab键可切换输入框。请录入全部工时。|Enter hours and minutes directly, e.g. 4 : 30. Blank minutes mean 00; both blank mean zero. Use Tab to move. Enter all work hours.|시간과 분을 직접 입력(예: 4 : 30). 분이 비면 00, 모두 비면 0입니다. Tab으로 이동합니다. 모든 근무시간을 입력하세요.|Nhập giờ và phút trực tiếp, ví dụ 4 : 30. Phút trống là 00; cả hai trống là 0. Dùng Tab để chuyển. Nhập mọi giờ làm.|နာရီနှင့် မိနစ်ကို တိုက်ရိုက်ထည့်ပါ (ဥပမာ 4 : 30)။ မိနစ်လွတ်လျှင် 00၊ နှစ်ခုလုံးလွတ်လျှင် 0။ Tab ဖြင့် ရွှေ့ပါ။ အလုပ်ချိန်အားလုံး ထည့်ပါ။
通常期间检查窗口内每个连续7天（28小时）；长假检查每日8小时。窗口之外的工时、劳动法上的限制及许可条件未检查。普通周末或节假日不等于学校长期休业。|Regular term: each consecutive 7-day window (28 h). School long vacation: each day (8 h). Hours outside the window, labor law and other permission conditions are not assessed. Weekends and public holidays are not automatically long vacations.|통상기간은 입력 내 연속 7일(28시간), 장기휴업은 매일(8시간)을 확인합니다. 범위 밖 근무·노동법·기타 허가조건은 판정하지 않습니다. 주말·공휴일이 장기휴업인 것은 아닙니다.|Kỳ thường: từng 7 ngày liên tiếp (28 giờ); kỳ nghỉ dài: mỗi ngày (8 giờ). Không đánh giá giờ ngoài khoảng nhập, luật lao động và điều kiện khác. Cuối tuần và ngày lễ không tự động là kỳ nghỉ dài.|ပုံမှန်ကာလတွင် ဆက်တိုက် ၇ ရက်စီ (၂၈ နာရီ)၊ ရက်ရှည်ပိတ်ရက်တွင် တစ်ရက်စီ (၈ နာရီ) စစ်ပါသည်။ ပြင်ပအလုပ်ချိန်၊ အလုပ်သမားဥပဒေနှင့် အခြားခွင့်ပြုချက် မဆုံးဖြတ်ပါ။ စနေတနင်္ဂနွေသည် ရက်ရှည်ပိတ်ရက်ဟု အလိုအလျောက် မသတ်မှတ်ပါ။
手动输入日期，仅在页面内计算；不会保存到浏览器存储。日历文件由你主动下载和导入，不会自动发送提醒。|Dates are calculated on this page, not saved. Download/import the calendar yourself; no automatic reminders.|날짜는 화면에서만 계산하고 저장하지 않습니다. 캘린더 파일을 직접 다운로드·등록해야 하며 자동 알림은 없습니다.|Ngày chỉ tính trong trang, không lưu. Tự tải và nhập lịch; không có nhắc tự động.|ရက်စွဲကို ဤစာမျက်နှာတွင်သာ တွက်၍ မသိမ်းပါ။ ပြက္ခဒိန်ဖိုင် ကိုယ်တိုင်ရယူထည့်ပါ။ အလိုအလျောက် သတိပေးချက်မရှိပါ။
已获6个月以上在留期间者，通常可从到期前3个月申请更新；月末日期按日历月近似计算，实际受理日期、短期在留期间及特殊情况请咨询入管。|If granted at least 6 months of residence, renewal usually opens 3 months before expiry. Dates are calendar estimates; ask immigration about exact acceptance dates and exceptions.|6개월 이상 재류기간이면 통상 만료 3개월 전부터 신청 가능합니다. 날짜는 달력상 참고이며 실제 접수일·예외는 입관에 문의하세요.|Nếu được cấp thời hạn từ 6 tháng, thường nộp trước 3 tháng. Ngày chỉ ước tính theo lịch; hỏi cơ quan xuất nhập cảnh về ngày nhận và ngoại lệ.|နေထိုင်ခွင့် ၆ လနှင့်အထက်ဆိုလျှင် ပုံမှန် သက်တမ်းကုန်မီ ၃ လမှ လျှောက်နိုင်သည်။ ပြက္ခဒိန်ရက်သည် ခန့်မှန်းချက်သာဖြစ်၍ အတိအကျနှင့် ခြွင်းချက်ကို လူဝင်မှုကြီးကြပ်ရေးတွင် မေးပါ။
按需计算和查询，不计入任务进度。工具输入仅保留在当前页面内，刷新后清除；不上传、不保存。|Optional tools do not count toward task progress. Inputs stay on this page, are cleared on reload and are not uploaded or saved.|도구는 선택 사항이며 진행률에 포함되지 않습니다. 입력값은 화면 내에서만 유지되고 새로고침 시 삭제되며 전송·저장하지 않습니다.|Công cụ tùy chọn, không tính tiến độ. Dữ liệu nhập chỉ ở trang này, xóa khi tải lại, không gửi hay lưu.|ကိရိယာများကို လိုအပ်မှသုံးပါ။ တိုးတက်မှုတွင် မတွက်ပါ။ ထည့်သွင်းချက်သည် စာမျက်နှာတွင်သာ ရှိပြီး ပြန်ဖွင့်လျှင် ရှင်းသည်၊ မပို့ မသိမ်းပါ။
收藏只保存项目编号，不保存搜索内容或计算器输入。|Only item IDs are saved locally; search and calculator input are not saved.|항목 ID만 저장하며 검색어와 계산 입력은 저장하지 않습니다.|Chỉ lưu mã mục; không lưu từ tìm kiếm hay dữ liệu máy tính.|အကြောင်းအရာ ID သာ သိမ်း၍ ရှာဖွေမှုနှင့် တွက်စက် ထည့်သွင်းချက် မသိမ်းပါ။
暂无收藏。点击各项目的 ☆ 加入收藏。|No favorites yet. Select ☆ to save an item.|즐겨찾기가 없습니다. ☆를 눌러 추가하세요.|Chưa có mục yêu thích. Chọn ☆ để lưu.|သိမ်းထားမှု မရှိသေးပါ။ ☆ ကိုနှိပ်၍ သိမ်းပါ။
没有找到相关内容，请换一个关键词。|No matching content. Try another search term.|검색 결과가 없습니다. 다른 단어로 검색하세요.|Không tìm thấy. Thử từ khóa khác.|ကိုက်ညီမှု မရှိပါ။ အခြားစကားလုံး စမ်းပါ။
在顶部输入关键词，支持中日文及假名。|Search using your selected language, Japanese or kana.|선택 언어, 일본어 또는 가나로 검색하세요.|Tìm bằng ngôn ngữ đã chọn, tiếng Nhật hoặc kana.|ရွေးထားသော ဘာသာစကား၊ ဂျပန်စာ သို့မဟုတ် kana ဖြင့် ရှာပါ。
Study in Japan：生活费及物价 ↗|Study in Japan: living costs ↗|Study in Japan: 생활비·물가 ↗|Study in Japan: chi phí sinh hoạt ↗|Study in Japan: နေထိုင်စရိတ် ↗
国土交通省：外国人租房指南 ↗|MLIT: rental housing guide ↗|국토교통성: 임대 안내 ↗|MLIT: hướng dẫn thuê nhà ↗|MLIT: အိမ်ငှား လမ်းညွှန် ↗
入管官方：留学资格外活动许可 ↗|Immigration: permission for work ↗|입관: 자격외활동허가 ↗|Xuất nhập cảnh: giấy phép làm thêm ↗|လူဝင်မှုကြီးကြပ်ရေး: အလုပ်ခွင့် ↗
入管官方：在留期间更新许可申请 ↗|Immigration: extension of stay ↗|입관: 재류기간 갱신 ↗|Xuất nhập cảnh: gia hạn lưu trú ↗|လူဝင်မှုကြီးကြပ်ရေး: နေထိုင်ခွင့်သက်တမ်းတိုး ↗
生活词汇辞典|Glossary|생활 용어 사전|Từ điển sinh hoạt|နေ့စဉ်သုံး အဘိဓာန်
用中文、日语或假名查询生活词汇。|Search Japanese terms and kana. Definitions are being localized.|일본어와 가나로 검색하세요. 설명 번역을 준비 중입니다.|Tìm bằng tiếng Nhật và kana. Đang dịch định nghĩa.|ဂျပန်စာနှင့် kana ဖြင့် ရှာပါ။ အဓိပ္ပါယ်များ ဘာသာပြန်နေဆဲ ဖြစ်သည်。
搜索：押金、しききん、シキキン…|Search: deposit, 敷金…|검색: 보증금, 敷金…|Tìm: tiền cọc, 敷金…|ရှာရန်: အာမခံငွေ, 敷金…
可使用中文、日语、平假名或片假名搜索；日语界面同样显示中文释义。|Japanese terms and readings are searchable. Full definitions are in Japanese for now.|일본어 단어와 읽기를 검색할 수 있습니다. 상세 뜻은 현재 일본어입니다.|Có thể tìm từ và cách đọc tiếng Nhật. Định nghĩa đầy đủ hiện bằng tiếng Nhật.|ဂျပန်စကားလုံးနှင့် ဖတ်ပုံ ရှာနိုင်သည်။ အသေးစိတ်အဓိပ္ပါယ်များ ယခု ဂျပန်ဘာသာဖြစ်သည်။
搜索场景：银行、燃气、医院…|Search situations: bank, gas, hospital…|장면 검색: 은행, 가스, 병원…|Tìm tình huống: ngân hàng, gas, bệnh viện…|အခြေအနေ ရှာပါ: ဘဏ်၊ ဓာတ်ငွေ့၊ ဆေးရုံ…
原创练习对话，并非机构的固定答复。中文释义与假名可辅助现场沟通。|Practice dialogues are examples, not official scripts. Japanese readings help with communication.|연습용 대화 예시이며 공식 답변이 아닙니다. 일본어 읽기가 소통을 돕습니다.|Hội thoại luyện tập là ví dụ, không phải lời đáp chính thức. Cách đọc giúp giao tiếp.|လေ့ကျင့်စကားပြောသည် ဥပမာသာ ဖြစ်၍ တရားဝင်အဖြေမဟုတ်ပါ။ ဂျပန်စာဖတ်ပုံက ဆက်သွယ်မှု ကူညီသည်။
没有找到该场景。|No matching situation.|해당 장면이 없습니다.|Không tìm thấy tình huống.|ကိုက်ညီသော အခြေအနေ မရှိပါ。`;
for(const line of MORE_TEXT.split('\n')){const [z,...v]=line.split('|');TEXT_MAP.set(z,v);}
// Short glossary equivalents, in the existing LIFE_WORDS order. Full definitions remain in the original Japanese.
const WORD_ROWS=`Status of residence|재류자격|Tư cách lưu trú|နေထိုင်ခွင့်အမျိုးအစား
Residence card|재류카드|Thẻ lưu trú|နေထိုင်ခွင့်ကတ်
Period of stay|재류기간|Thời hạn lưu trú|နေထိုင်ခွင့်ကာလ
Application to extend stay|재류기간 갱신 허가 신청|Đơn gia hạn lưu trú|နေထိုင်ခွင့် သက်တမ်းတိုးလျှောက်လွှာ
Application to change status|재류자격 변경 허가 신청|Đơn đổi tư cách lưu trú|နေထိုင်ခွင့် အမျိုးအစားပြောင်းလျှောက်လွှာ
Certificate of Eligibility (COE)|재류자격인정증명서|Giấy chứng nhận tư cách lưu trú (COE)|COE အရည်အချင်းထောက်ခံစာ
Permission for other activities|자격외활동허가|Giấy phép hoạt động ngoài tư cách|အခြားလုပ်ငန်းလုပ်ခွင့်
Address notification|거주지 신고|Khai báo địa chỉ|နေထိုင်ရာလိပ်စာ တင်ပြခြင်း
Resident record|주민표|Phiếu cư trú|နေထိုင်သူ မှတ်တမ်း
Move-in notification|전입신고|Khai báo chuyển đến|ရွှေ့ဝင်တင်ပြခြင်း
Move-out notification|전출신고|Khai báo chuyển đi|ရွှေ့ထွက်တင်ပြခြင်း
Change of address within municipality|전거신고|Đổi địa chỉ trong cùng địa phương|မြို့နယ်အတွင်း လိပ်စာပြောင်းခြင်း
Individual number|개인번호|Mã số cá nhân|ကိုယ်ပိုင်နံပါတ်
My Number Card|마이넘버카드|Thẻ My Number|My Number ကတ်
Special re-entry permission|간주 재입국 허가|Giấy phép tái nhập cảnh đặc biệt|အထူးပြန်ဝင်ခွင့်
Affiliated institution|소속기관|Cơ quan trực thuộc|သက်ဆိုင်ရာ အဖွဲ့အစည်း
Revenue stamp|수입인지|Tem lệ phí|အခွန်တံဆိပ်
Application form|신청서|Đơn đăng ký|လျှောက်လွှာ
Receipt number|접수번호|Số tiếp nhận|လက်ခံနံပါတ်
Rent|월세|Tiền thuê nhà|အိမ်ငှားခ
Common service fee|공용관리비|Phí dịch vụ chung|ဘုံစီမံခန့်ခွဲခ
Security deposit|보증금|Tiền cọc|အာမခံငွေ
Key money|사례금|Tiền lễ|အိမ်ရှင်အား ပေးငွေ
Brokerage fee|중개수수료|Phí môi giới|ပွဲစားခ
Guarantor company|보증회사|Công ty bảo lãnh|အာမခံကုမ္ပဏီ
Joint guarantor|연대보증인|Người bảo lãnh liên đới|ပူးတွဲအာမခံသူ
Prorated rent|일할 월세|Tiền thuê theo ngày|ရက်အလိုက် အိမ်ငှားခ
Renewal fee|갱신료|Phí gia hạn|သက်တမ်းတိုးခ
Restoration to original condition|원상회복|Khôi phục hiện trạng|မူလအခြေအနေ ပြန်ထားခြင်း
Moving out|퇴거|Trả nhà|အိမ်မှ ထွက်ခြင်း
Contract cancellation|계약 해지|Hủy hợp đồng|စာချုပ် ဖျက်သိမ်းခြင်း
Utility activation|개통|Mở gas hoặc nước|ဓာတ်ငွေ့ သို့မဟုတ် ရေ ဖွင့်ခြင်း
Utility shutoff|공급 중지|Ngừng gas hoặc nước|ဓာတ်ငွေ့ သို့မဟုတ် ရေ ပိတ်ခြင်း
Attendance at appointment|입회|Có mặt khi làm thủ tục|ချိန်းဆိုရာတွင် ရှိနေရန်
City gas|도시가스|Gas thành phố|မြို့သုံးဓာတ်ငွေ့
LP gas|LP가스|Gas LP|LP ဓာတ်ငွေ့
Meter reading slip|검침표|Phiếu ghi chỉ số|မီတာဖတ် မှတ်တမ်း
Bulky waste|대형폐기물|Rác cồng kềnh|အရွယ်ကြီးအမှိုက်
Designated garbage bag|지정 쓰레기봉투|Túi rác quy định|သတ်မှတ် အမှိုက်အိတ်
Employment contract|고용계약서|Hợp đồng lao động|အလုပ်စာချုပ်
Notice of working conditions|근로조건통지서|Thông báo điều kiện lao động|အလုပ်အခြေအနေ အသိပေးစာ
Hourly wage|시급|Lương theo giờ|တစ်နာရီလုပ်ခ
Actual working hours|실근무시간|Giờ làm thực tế|အမှန်တကယ် အလုပ်ချိန်
Break time|휴게시간|Thời gian nghỉ|နားချိန်
Payslip|급여명세서|Phiếu lương|လစာစာရင်း
Withholding tax certificate|원천징수표|Giấy chứng nhận khấu trừ thuế|အခွန်နုတ်ယူမှု ထောက်ခံစာ
Year-end tax adjustment|연말정산|Điều chỉnh thuế cuối năm|နှစ်ကုန်အခွန် ညှိနှိုင်းခြင်း
Final tax return|확정신고|Khai thuế quyết toán|အခွန်ကြေညာလွှာ
Resident tax|주민세|Thuế cư trú|နေထိုင်သူအခွန်
Taxation certificate|과세증명서|Giấy chứng nhận chịu thuế|အခွန်တွက်ချက်မှု ထောက်ခံစာ
Tax payment certificate|납세증명서|Giấy chứng nhận nộp thuế|အခွန်ပေးချေမှု ထောက်ခံစာ
National Health Insurance|국민건강보험|Bảo hiểm y tế quốc dân|အမျိုးသား ကျန်းမာရေးအာမခံ
Eligibility confirmation certificate|자격확인서|Giấy xác nhận tư cách bảo hiểm|အာမခံအရည်အချင်း ထောက်ခံစာ
My Number health insurance card|마이넘버 건강보험증|Thẻ My Number dùng cho bảo hiểm y tế|My Number ကျန်းမာရေးအာမခံကတ်
National Pension|국민연금|Lương hưu quốc dân|အမျိုးသားပင်စင်
Student payment postponement|학생납부특례|Hoãn đóng lương hưu sinh viên|ကျောင်းသား ပင်စင်ပေးချေမှု ရွှေ့ဆိုင်းခွင့်
Payment deferment|납부유예|Hoãn nộp|ပေးချေမှု ရွှေ့ဆိုင်းခြင်း
Retroactive payment|추납|Đóng bù|နောက်ကြောင်းပြန် ပေးချေခြင်း
First medical visit|초진|Khám lần đầu|ပထမဆုံး ဆေးစစ်မှု
Prescription|처방전|Đơn thuốc|ဆေးညွှန်း
Medication record book|약 수첩|Sổ thuốc|ဆေးမှတ်တမ်းစာအုပ်
Medical department|진료과|Chuyên khoa|ဆေးကုသဌာန
Opening a bank account|계좌개설|Mở tài khoản|ဘဏ်စာရင်း ဖွင့်ခြင်း
Automatic bank debit|자동이체|Trích tiền tự động từ tài khoản|ဘဏ်မှ အလိုအလျောက်နုတ်ခြင်း
Bank transfer|계좌송금|Chuyển khoản|ဘဏ်ငွေလွှဲ
PIN|비밀번호|Mã PIN|လျှို့ဝှက်နံပါတ်
Account debit|계좌출금|Trừ tiền tài khoản|ဘဏ်စာရင်းမှ နုတ်ယူမှု
Identity verification|본인확인|Xác minh danh tính|ကိုယ်ရေးအထောက်အထား စစ်ဆေးခြင်း
Enrollment certificate|재학증명서|Giấy xác nhận đang học|ကျောင်းတက် ထောက်ခံစာ
Attendance certificate|출석증명서|Giấy xác nhận chuyên cần|ကျောင်းတက်ရောက်မှု ထောက်ခံစာ
Academic transcript|성적증명서|Bảng điểm|အမှတ်စာရင်း ထောက်ခံစာ
Expected course completion certificate|수료예정증명서|Giấy xác nhận dự kiến hoàn thành khóa học|သင်တန်းပြီးဆုံးမည့် ထောက်ခံစာ
Expected graduation certificate|졸업예정증명서|Giấy xác nhận dự kiến tốt nghiệp|ဘွဲ့ရမည့် ထောက်ခံစာ
Admission guidelines|모집요강|Hướng dẫn tuyển sinh|ဝင်ခွင့်လမ်းညွှန်
Application for admission|입학 지원|Nộp hồ sơ nhập học|ကျောင်းဝင် လျှောက်ခြင်း
Scholarship|장학금|Học bổng|ပညာသင်ဆု
Tuition reduction or exemption|수업료 감면|Giảm miễn học phí|ကျောင်းလခ လျှော့ပေါ့ခြင်း
School office|행정실|Văn phòng trường|ကျောင်းရုံး
Student commuter pass|통학정기권|Vé tháng đi học|ကျောင်းသွား လစဉ်လက်မှတ်
Transit route search|환승안내|Tra cứu chuyển tuyến|ယာဉ်ပြောင်း လမ်းညွှန်
Bicycle anti-theft registration|자전거 방범등록|Đăng ký chống trộm xe đạp|စက်ဘီး ခိုးမှုကာကွယ် မှတ်ပုံတင်
Evacuation shelter|대피소|Nơi sơ tán|ခိုလှုံရာ
Earthquake early warning|긴급지진속보|Cảnh báo sớm động đất|ငလျင် ကြိုတင်သတိပေးချက်
Service suspension|운행 중단|Dừng vận hành|ယာဉ်ပြေးဆွဲမှု ရပ်ဆိုင်းခြင်း
Delay certificate|지연증명서|Giấy xác nhận chậm chuyến|ယာဉ်နောက်ကျ ထောက်ခံစာ`;
const WORD_TRANSLATIONS=new Map(LIFE_WORDS.map((w,i)=>[w[1],WORD_ROWS.split('\n')[i].split('|')]));
const APP_ROWS=`Train routes, transfer times and fares.|전철 경로, 환승 시간 및 요금 조회.|Tra tuyến tàu, thời gian chuyển và giá vé.|ရထားလမ်း၊ ယာဉ်ပြောင်းချိန်နှင့် လက်မှတ်ခ ရှာရန်။
Mobile transit card and eligible commuter passes. Check device and service requirements.|모바일 교통카드와 해당 정기권. 기기·서비스 조건 확인.|Thẻ giao thông di động và vé tháng phù hợp. Kiểm tra thiết bị và điều kiện.|ဖုန်းသုံး ယာဉ်လက်မှတ်ကတ်။ စက်နှင့် ဝန်ဆောင်မှုလိုအပ်ချက် စစ်ပါ။
My Number Card authentication for supported services.|지원 서비스의 마이넘버카드 인증.|Xác thực thẻ My Number cho dịch vụ hỗ trợ.|သက်ဆိုင်ရာ ဝန်ဆောင်မှုတွင် My Number ကတ် အတည်ပြုရန်။
Government online procedures and personal administrative information.|정부 온라인 절차와 행정 정보.|Thủ tục hành chính trực tuyến và thông tin cá nhân.|အစိုးရ အွန်လိုင်း လုပ်ထုံးလုပ်နည်းနှင့် အချက်အလက်။
Multilingual disaster alerts. Enable notifications if needed.|다국어 재난 알림. 필요시 알림을 켜세요.|Cảnh báo thiên tai đa ngôn ngữ. Bật thông báo nếu cần.|ဘာသာစကားမျိုးစုံ ဘေးအန္တရာယ်သတိပေးမှု။ လိုလျှင် ဖွင့်ပါ။
Official weather and disaster information from the Japan Meteorological Agency.|기상청 공식 기상·방재 정보.|Thông tin thời tiết và thiên tai chính thức của JMA.|ဂျပန်မိုးလေဝသဌာန တရားဝင် မိုးလေဝသနှင့် ဘေးအန္တရာယ်အချက်အလက်။
Find medical institutions and check departments and language support.|의료기관·진료과·언어 지원 검색.|Tìm cơ sở y tế, chuyên khoa và hỗ trợ ngôn ngữ.|ဆေးရုံ၊ ဆေးဌာနနှင့် ဘာသာစကားအကူအညီ ရှာရန်။
Cashless payments. Check registration and payment requirements.|캐시리스 결제. 가입 및 결제 조건 확인.|Thanh toán không tiền mặt. Kiểm tra điều kiện đăng ký.|ငွေသားမဲ့ ပေးချေမှု။ အကောင့်နှင့် ငွေပေးချေမှု စည်းကမ်း စစ်ပါ။
Tokyo-area water services and bills; not nationwide.|도쿄 지역 수도 서비스 및 청구서. 전국 대상 아님.|Dịch vụ và hóa đơn nước khu vực Tokyo; không áp dụng toàn quốc.|တိုကျိုဒေသ ရေဝန်ဆောင်မှုနှင့် ဘေလ်။ တစ်နိုင်ငံလုံး မဟုတ်ပါ။
Official study, school and scholarship information.|공식 유학·학교·장학금 정보.|Thông tin chính thức về du học, trường và học bổng.|တရားဝင် ပညာသင်၊ ကျောင်းနှင့် ပညာသင်ဆု အချက်အလက်။
Official multilingual daily life and administrative resources.|공식 다국어 생활·행정 자료.|Tài liệu chính thức đa ngôn ngữ về sinh hoạt và hành chính.|တရားဝင် ဘာသာစကားမျိုးစုံ နေထိုင်မှုနှင့် အုပ်ချုပ်ရေးအရင်းအမြစ်။`;
const APP_TRANSLATIONS=APP_ROWS.split('\n').map(s=>s.split('|'));
// 10 original practice scenes × 5 lines, same order as SCENES.
const SCENE_ROWS=`I'd like to register my address.|주민등록을 하고 싶습니다.|Tôi muốn đăng ký địa chỉ cư trú.|နေထိုင်ရာလိပ်စာ မှတ်ပုံတင်ချင်ပါတယ်။
Do you have your residence card and passport?|재류카드와 여권을 가져오셨나요?|Bạn có mang thẻ lưu trú và hộ chiếu không?|နေထိုင်ခွင့်ကတ်နဲ့ နိုင်ငံကူးလက်မှတ် ပါသလား။
Yes. How should I fill in this form?|네. 이 서류는 어떻게 작성하나요?|Có. Tôi điền giấy này thế nào?|ပါပါတယ်။ ဒီစာရွက် ဘယ်လိုဖြည့်ရမလဲ။
Please enter your address here.|여기에 주소를 기입해 주세요.|Vui lòng điền địa chỉ vào đây.|ဒီနေရာမှာ လိပ်စာ ဖြည့်ပေးပါ။
Can I also ask about National Health Insurance?|국민건강보험도 상담할 수 있나요?|Tôi có thể hỏi về bảo hiểm y tế quốc dân không?|ကျန်းမာရေးအာမခံအကြောင်းလည်း မေးလို့ရမလား။
I'd like to apply for student payment postponement.|학생납부특례를 신청하고 싶습니다.|Tôi muốn xin hoãn đóng lương hưu sinh viên.|ကျောင်းသား ပင်စင်ပေးချေမှု ရွှေ့ဆိုင်းခွင့် လျှောက်ချင်ပါတယ်။
Do you have your student ID?|학생증을 가져오셨나요?|Bạn có mang thẻ sinh viên không?|ကျောင်းသားကတ် ပါသလား။
Yes. Is my school eligible?|네. 제 학교가 대상 학교인가요?|Có. Trường tôi có thuộc diện áp dụng không?|ပါပါတယ်။ ကျွန်ုပ်ကျောင်းက သတ်မှတ်ကျောင်းလား။
I'll check the school name and application year.|학교명과 신청 연도를 확인하겠습니다.|Tôi sẽ kiểm tra tên trường và năm đăng ký.|ကျောင်းအမည်နဲ့ လျှောက်မည့်နှစ်ကို စစ်ပါမယ်။
Do I need to apply again next year?|다음 연도에도 신청해야 하나요?|Năm sau tôi cũng phải nộp đơn không?|နောက်နှစ်လည်း လျှောက်ဖို့ လိုသလား။
I'd like to discuss extending my period of stay.|재류기간 갱신을 상담하고 싶습니다.|Tôi muốn hỏi về gia hạn lưu trú.|နေထိုင်ခွင့် သက်တမ်းတိုးအကြောင်း မေးချင်ပါတယ်။
When does your period of stay expire?|재류기한은 언제인가요?|Hạn lưu trú của bạn là khi nào?|နေထိုင်ခွင့် ဘယ်နေ့ကုန်မလဲ။
What documents does the school need to prepare?|학교에서 준비해 주실 서류를 알려 주시겠어요?|Trường cần chuẩn bị cho tôi những giấy tờ nào?|ကျောင်းက ပြင်ပေးရမယ့် စာရွက်စာတမ်းတွေ ဘာလဲ ပြောပြပေးပါ။
Let's check the list of required documents.|필요 서류 목록을 확인해 봅시다.|Hãy kiểm tra danh sách giấy tờ cần thiết.|လိုအပ်တဲ့ စာရွက်စာတမ်းစာရင်း စစ်ကြည့်ရအောင်။
By when should I apply?|언제까지 신청해야 할까요?|Tôi cần đăng ký trước khi nào?|ဘယ်နေ့မတိုင်မီ လျှောက်ရမလဲ။
I'm moving and would like to book gas activation.|이사로 가스 개통을 예약하고 싶습니다.|Tôi chuyển nhà và muốn đặt lịch mở gas.|အိမ်ပြောင်းလို့ ဓာတ်ငွေ့ဖွင့်ရန် ချိန်းချင်ပါတယ်။
Which date would you prefer?|희망 날짜가 언제인가요?|Bạn muốn ngày nào?|ဘယ်နေ့ လိုချင်ပါသလဲ။
Is Saturday afternoon available?|토요일 오후에 가능한가요?|Chiều thứ Bảy có lịch trống không?|စနေနေ့ မွန်းလွဲ အချိန်ရလား။
I'll check availability.|예약 가능 여부를 확인하겠습니다.|Tôi sẽ kiểm tra lịch trống.|ချိန်းလို့ရမရ စစ်ပေးပါမယ်။
Does someone need to be present on the day?|당일 입회가 필요한가요?|Hôm đó có cần người có mặt không?|အဲဒီနေ့ လူရှိဖို့ လိုသလား။
I'd like to start electricity service.|전기 사용 시작을 신청하고 싶습니다.|Tôi muốn đăng ký sử dụng điện.|မီး စတင်သုံးဖို့ လျှောက်ချင်ပါတယ်။
What is your service start date?|사용 시작일은 언제인가요?|Ngày bắt đầu sử dụng là ngày nào?|ဘယ်နေ့ စတင်သုံးမလဲ။
I'd like to use it from move-in day.|입주일부터 사용할 수 있게 하고 싶습니다.|Tôi muốn dùng từ ngày vào ở.|အိမ်ဝင်တဲ့နေ့ကစ သုံးချင်ပါတယ်။
I'll check the information needed for the contract.|계약에 필요한 정보를 확인하겠습니다.|Tôi sẽ kiểm tra thông tin cần để ký hợp đồng.|စာချုပ်အတွက် လိုအပ်တဲ့ အချက်အလက် စစ်ပေးပါမယ်။
Can I change the payment method later?|결제 방법은 나중에 변경할 수 있나요?|Sau này tôi có thể đổi phương thức thanh toán không?|ငွေပေးချေမှုနည်းလမ်း နောက်မှပြောင်းလို့ရမလား။
I'm looking for a room international students can rent.|유학생도 계약할 수 있는 방을 찾고 있습니다.|Tôi đang tìm phòng mà du học sinh có thể thuê.|နိုင်ငံခြားကျောင်းသား ငှားလို့ရတဲ့ အခန်း ရှာနေပါတယ်။
What monthly rent are you looking for?|희망 월세는 어느 정도인가요?|Bạn muốn tiền thuê tháng khoảng bao nhiêu?|လစဉ် အိမ်ငှားခ ဘယ်လောက်လောက် လိုချင်ပါသလဲ။
Could I have a quote for upfront costs?|초기 비용 견적서를 받을 수 있을까요?|Cho tôi xin báo giá chi phí ban đầu được không?|ကနဦးစရိတ် ဈေးနှုန်းစာရင်း ရနိုင်မလား။
I'll check the deposit and guarantor fees.|보증금과 보증회사 비용 등을 확인하겠습니다.|Tôi sẽ kiểm tra tiền cọc và phí bảo lãnh.|အာမခံငွေနဲ့ အာမခံကုမ္ပဏီခ စစ်ပေးပါမယ်။
Can I view the property?|방을 직접 볼 수 있나요?|Tôi có thể xem phòng không?|အခန်းကို သွားကြည့်လို့ရမလား။
I'd like to open an ordinary savings account.|보통예금 계좌를 개설하고 싶습니다.|Tôi muốn mở tài khoản tiền gửi thông thường.|ပုံမှန် ငွေစုဘဏ်စာရင်း ဖွင့်ချင်ပါတယ်။
Do you have identification documents?|본인확인 서류가 있나요?|Bạn có giấy tờ xác minh danh tính không?|ကိုယ်ရေးအထောက်အထား စာရွက်ပါသလား။
I have my residence card and student ID. Anything else?|재류카드와 학생증이 있습니다. 그 외에 필요한 것이 있나요?|Tôi có thẻ lưu trú và thẻ sinh viên. Cần gì nữa không?|နေထိုင်ခွင့်ကတ်နဲ့ ကျောင်းသားကတ် ပါပါတယ်။ တခြားလိုတာ ရှိသလား။
I'll check the conditions for opening an account.|계좌개설 조건을 확인하겠습니다.|Tôi sẽ kiểm tra điều kiện mở tài khoản.|ဘဏ်စာရင်းဖွင့် စည်းကမ်း စစ်ပေးပါမယ်။
How long does it take to open the account?|계좌가 개설되기까지 얼마나 걸리나요?|Mở tài khoản mất bao lâu?|ဘဏ်စာရင်းဖွင့်ဖို့ ဘယ်လောက်ကြာမလဲ။
This is my first visit. I'd like to see a doctor.|처음 방문했는데 진료를 받고 싶습니다.|Tôi đến lần đầu, muốn được khám.|ပထမဆုံးလာတာပါ။ ဆရာဝန်နဲ့ ပြချင်ပါတယ်။
Do you have an appointment?|예약하셨나요?|Bạn đã đặt lịch chưa?|ကြိုတင်ချိန်းထားပါသလား။
No. Can I be seen today?|아니요. 오늘 진료받을 수 있나요?|Chưa. Hôm nay tôi có thể khám không?|မချိန်းထားပါဘူး။ ဒီနေ့ ပြလို့ရမလား။
What symptoms do you have?|어떤 증상이 있으신가요?|Bạn có triệu chứng gì?|ဘာလက္ခဏာ ရှိပါသလဲ။
I've had a sore throat since yesterday.|어제부터 목이 아픕니다.|Tôi bị đau họng từ hôm qua.|မနေ့ကတည်းက လည်ချောင်းနာပါတယ်။
I'd like an enrollment certificate.|재학증명서를 발급받고 싶습니다.|Tôi muốn xin giấy xác nhận đang học.|ကျောင်းတက် ထောက်ခံစာ ထုတ်ချင်ပါတယ်။
How many copies do you need?|몇 통 필요하신가요?|Bạn cần mấy bản?|ဘယ်နှစ်စောင် လိုပါသလဲ။
One, please. How long does issuance take?|한 통 부탁드립니다. 발급까지 얼마나 걸리나요?|Một bản ạ. Cấp giấy mất bao lâu?|တစ်စောင်ပါ။ ထုတ်ဖို့ ဘယ်လောက်ကြာမလဲ။
I'll explain the application and pickup date.|신청 방법과 수령일을 안내해 드리겠습니다.|Tôi sẽ hướng dẫn cách xin và ngày nhận.|လျှောက်နည်းနဲ့ ထုတ်ယူရက် ပြောပြပါမယ်။
Thank you.|감사합니다.|Xin cảm ơn.|ကျေးဇူးတင်ပါတယ်။
I'm contacting you about your part-time job advertisement.|아르바이트 모집을 보고 연락드렸습니다.|Tôi liên hệ vì thấy tin tuyển làm thêm.|အချိန်ပိုင်းအလုပ် ကြော်ငြာတွေ့လို့ ဆက်သွယ်တာပါ။
Please tell me which days and times you can work.|근무 가능한 요일과 시간대를 알려 주세요.|Hãy cho biết ngày và giờ bạn có thể làm.|အလုပ်လုပ်နိုင်တဲ့ နေ့နဲ့ အချိန် ပြောပေးပါ။
I have classes, so I can work weekday evenings.|수업이 있어서 평일 저녁부터 일할 수 있습니다.|Tôi có lớp nên có thể làm từ chiều tối ngày thường.|အတန်းရှိလို့ ရုံးဖွင့်ရက် ညနေကစ အလုပ်လုပ်နိုင်ပါတယ်။
Let's check your preferred shifts.|희망 근무시간을 확인해 봅시다.|Hãy kiểm tra ca bạn muốn làm.|လိုချင်တဲ့ အလုပ်ချိန် စစ်ကြည့်ရအောင်။
I'd like to work within the scope of my permission.|자격외활동허가 범위 내에서 일하고 싶습니다.|Tôi muốn làm trong phạm vi giấy phép hoạt động ngoài tư cách.|ခွင့်ပြုထားတဲ့ အလုပ်အတိုင်းအတာအတွင်း လုပ်ချင်ပါတယ်။`;
const SCENE_TRANSLATIONS=new Map(SCENES.map((s,i)=>[s[0],SCENE_ROWS.split('\n').slice(i*5,i*5+5).map(r=>r.split('|'))]));
const POLICY_ROWS={
 'privacy-policy':[
 ['This site requires no account, name, address or ID number. Checklist status, preferences, roadmap choices and favorites are stored in your browser. Calculator inputs and search queries are kept only in memory until reload; downloaded calendar files may contain dates you enter. The site does not transmit these inputs or use advertising, analytics or external translation APIs. On GitHub Pages, the host may log IP addresses for security. External sites have their own privacy policies. Clear site data in your browser or use the delete button below; downloaded files and third-party records are not deleted.','이 사이트는 계정, 이름, 주소, 신분증 번호를 요구하지 않습니다. 체크 상태, 설정, 로드맵 선택, 즐겨찾기는 브라우저에 저장됩니다. 계산기 입력과 검색어는 새로고침 전까지 메모리에만 유지되며 다운로드한 캘린더 파일에는 입력한 날짜가 포함될 수 있습니다. 입력값을 전송하거나 광고, 분석, 외부 번역 API를 사용하지 않습니다. GitHub Pages는 보안을 위해 IP 주소를 기록할 수 있습니다. 외부 사이트에는 별도 개인정보 정책이 적용됩니다. 브라우저나 아래 삭제 버튼으로 사이트 데이터를 삭제할 수 있으며 다운로드 파일과 외부 기록은 삭제되지 않습니다.','Trang không yêu cầu tài khoản, tên, địa chỉ hay số giấy tờ. Trạng thái nhiệm vụ, tùy chọn, lựa chọn lộ trình và mục yêu thích lưu trong trình duyệt. Dữ liệu máy tính và từ khóa chỉ giữ trong bộ nhớ đến khi tải lại; tệp lịch tải xuống có thể chứa ngày đã nhập. Trang không gửi các dữ liệu này, không dùng quảng cáo, phân tích hay API dịch bên ngoài. GitHub Pages có thể ghi địa chỉ IP vì bảo mật. Trang bên ngoài có chính sách riêng. Xóa dữ liệu trang bằng trình duyệt hoặc nút bên dưới; tệp đã tải và dữ liệu bên thứ ba không bị xóa.','ဤဆိုက်တွင် အကောင့်၊ အမည်၊ လိပ်စာ သို့မဟုတ် သက်သေခံနံပါတ် မလိုပါ။ အမှန်ခြစ်၊ နှစ်သက်မှု၊ အစီအစဉ်ရွေးချယ်မှုနှင့် သိမ်းထားသောအရာများ ဘရောက်ဇာတွင် သိမ်းသည်။ တွက်စက်နှင့် ရှာဖွေမှုသည် ပြန်ဖွင့်ချိန်အထိ မှတ်ဉာဏ်တွင်သာ ရှိသည်။ ရယူထားသော ပြက္ခဒိန်ဖိုင်တွင် ထည့်ထားသည့်ရက် ပါနိုင်သည်။ ဆိုက်မှ ထိုအချက်အလက်များ မပို့၊ ကြော်ငြာ၊ စာရင်းအင်း သို့မဟုတ် ပြင်ပဘာသာပြန် API မသုံးပါ။ GitHub Pages သည် လုံခြုံရေးအတွက် IP ကို မှတ်တမ်းတင်နိုင်သည်။ ပြင်ပဆိုက်များတွင် သီးခြားကိုယ်ရေးမူဝါဒရှိသည်။ ဘရောက်ဇာ သို့မဟုတ် အောက်ရှိခလုတ်ဖြင့် ဆိုက်ဒေတာ ရှင်းနိုင်သည်။ ရယူထားသောဖိုင်နှင့် ပြင်ပမှတ်တမ်းများ မပျက်ပါ။']],
 disclaimer:[['Unofficial personal beta project. It does not provide administrative approval, legal advice or individual eligibility decisions. Requirements, fees, deadlines and documents may change by institution, location and individual circumstances. Use the official links and contact the relevant office before acting. Translations and examples have not been independently reviewed. A checked task or calculator result does not establish legal completion or lawful work. Practice dialogues are illustrative, not official responses. External services are managed independently.','비공식 개인 베타 프로젝트입니다. 행정 허가, 법률 자문, 개별 자격 판정을 제공하지 않습니다. 서류·비용·기한·요건은 기관, 지역 및 개인 상황에 따라 달라집니다. 실제 절차 전에 공식 안내와 담당 창구를 확인하세요. 번역과 예시는 독립 검토를 거치지 않았습니다. 체크 표시와 계산 결과는 적법한 완료·근무를 증명하지 않습니다. 대화는 연습용이며 공식 답변이 아닙니다. 외부 서비스는 각 기관이 운영합니다.','Dự án beta cá nhân không chính thức. Không cấp phép hành chính, tư vấn pháp lý hay xác định điều kiện cá nhân. Hồ sơ, phí, hạn và điều kiện có thể thay đổi tùy cơ quan, địa phương và hoàn cảnh. Xem nguồn chính thức và hỏi cơ quan phụ trách trước khi thực hiện. Bản dịch và ví dụ chưa được thẩm định độc lập. Đánh dấu hay kết quả tính không chứng minh hoàn tất hợp pháp hoặc làm việc hợp pháp. Hội thoại là ví dụ luyện tập. Dịch vụ bên ngoài do từng cơ quan quản lý.','တရားဝင်မဟုတ်သော ကိုယ်ပိုင် Beta စီမံကိန်း ဖြစ်သည်။ အုပ်ချုပ်ရေးခွင့်ပြုချက်၊ ဥပဒေအကြံဉာဏ် သို့မဟုတ် တစ်ဦးချင်း အရည်အချင်းဆုံးဖြတ်ချက် မပေးပါ။ စာရွက်စာတမ်း၊ စရိတ်၊ သတ်မှတ်ရက်နှင့် စည်းကမ်းများ အဖွဲ့အစည်း၊ ဒေသနှင့် လူတစ်ဦးချင်းအလိုက် ပြောင်းနိုင်သည်။ လုပ်ဆောင်မီ တရားဝင်လင့်ခ်နှင့် သက်ဆိုင်ရာရုံးကို စစ်ဆေးပါ။ ဘာသာပြန်နှင့် ဥပမာများ သီးခြားပြန်လည်စစ်ဆေးမှု မရှိသေးပါ။ အမှန်ခြစ်နှင့် တွက်ချက်မှုသည် ဥပဒေအရ ပြီးစီးမှု သို့မဟုတ် အလုပ်လုပ်ခွင့် အထောက်အထားမဟုတ်ပါ။ စကားပြောများ လေ့ကျင့်ရန် ဥပမာများ ဖြစ်သည်။ ပြင်ပဝန်ဆောင်မှုများ သီးခြားစီမံသည်။']]
};
for(const line of `个人开发 · Beta 测试版|Independent beta project|개인 개발・베타|Dự án beta cá nhân|ကိုယ်ပိုင် Beta စီမံကိန်း
GitHub 隐私声明 ↗|GitHub privacy statement ↗|GitHub 개인정보 정책 ↗|Chính sách riêng tư GitHub ↗|GitHub ကိုယ်ရေးမူဝါဒ ↗
删除本站本地数据|Delete this site's local data|이 사이트의 저장 데이터 삭제|Xóa dữ liệu trang đã lưu|ဤဆိုက်၏ ဒေတာ ရှင်းရန်
确定删除进度、收藏、计划和偏好设置？此操作不可撤销。|Delete progress, favorites, roadmap and preferences? This cannot be undone.|진행률, 즐겨찾기, 계획, 설정을 삭제할까요? 되돌릴 수 없습니다.|Xóa tiến độ, mục yêu thích, lộ trình và cài đặt? Không thể hoàn tác.|ပြီးစီးမှု၊ သိမ်းထားမှု၊ အစီအစဉ်နှင့် ဆက်တင်များ ရှင်းမည်လား။ ပြန်ယူ၍ မရပါ。
无法直接清除，请在浏览器设置中删除本站的数据。|Unable to delete. Clear this site's data in browser settings.|삭제할 수 없습니다. 브라우저 설정에서 사이트 데이터를 삭제하세요.|Không thể xóa. Xóa dữ liệu trang trong cài đặt trình duyệt.|မရှင်းနိုင်ပါ။ ဘရောက်ဇာဆက်တင်တွင် ဤဆိုက်ဒေတာ ရှင်းပါ。`.split('\n')){const [z,...v]=line.split('|');TEXT_MAP.set(z,v);}
// Beta 4.2 feedback and project controls.
for(const line of `体验网站功能|Explore the site|주요 기능|Khám phá chức năng|အဓိကလုပ်ဆောင်ချက်များ
欢迎提供内容错误、翻译问题、使用体验或功能建议。|We welcome reports of content or translation errors, usability issues and feature suggestions.|내용·번역 오류, 사용 경험, 기능 제안을 환영합니다.|Hoan nghênh báo lỗi nội dung, bản dịch, trải nghiệm sử dụng và đề xuất chức năng.|အကြောင်းအရာ၊ ဘာသာပြန်အမှား၊ အသုံးပြုမှုအခက်အခဲနှင့် အကြံပြုချက်များကို ကြိုဆိုပါသည်။
反馈模板|Feedback template|의견 제공 양식|Mẫu phản hồi|အကြံပြုချက် ပုံစံ
以下模板可以复制或下载。本站不会发送或保存你的反馈；线上 GitHub Pages 项目可通过下方公开 Issues 入口自行提交（需仓库启用 Issues 并登录）。请勿填写姓名、证件号码或其他个人信息。|Copy or download the template. This site does not submit or save feedback. On GitHub Pages, you may submit it yourself via public Issues (the repository must have Issues enabled and you must sign in). Do not include names, ID numbers or other personal information.|아래 양식을 복사하거나 다운로드할 수 있습니다. 사이트는 의견을 전송하거나 저장하지 않습니다. GitHub Pages에서는 공개 Issues로 직접 제출할 수 있습니다(저장소에서 Issues 활성화 및 로그인 필요). 이름, 증명서 번호 등 개인정보를 넣지 마세요.|Có thể sao chép hoặc tải mẫu. Trang không gửi hay lưu phản hồi. Trên GitHub Pages, bạn có thể tự đăng lên Issues công khai (cần bật Issues và đăng nhập). Không ghi tên, số giấy tờ hay thông tin cá nhân khác.|ပုံစံကို ကူးယူ သို့မဟုတ် ဒေါင်းလုဒ်လုပ်နိုင်သည်။ ဤဆိုက်က အကြံပြုချက် မပို့၊ မသိမ်းပါ။ GitHub Pages တွင် အများမြင်နိုင်သည့် Issues မှ ကိုယ်တိုင်တင်နိုင်သည် (Issues ဖွင့်ထားပြီး အကောင့်ဝင်ရန်လိုသည်)။ အမည်၊ စာရွက်နံပါတ်နှင့် ကိုယ်ရေးအချက်အလက် မထည့်ပါနှင့်။
复制模板|Copy template|양식 복사|Sao chép mẫu|ပုံစံ ကူးယူရန်
已复制。|Copied.|복사했습니다.|Đã sao chép.|ကူးယူပြီးပါပြီ။
已选中文本，请按 Ctrl+C 或使用系统复制。|Text selected; press Ctrl+C or use your device's copy command.|텍스트를 선택했습니다. Ctrl+C 또는 기기의 복사 기능을 사용하세요.|Đã chọn văn bản; nhấn Ctrl+C hoặc dùng chức năng sao chép của thiết bị.|စာသား ရွေးထားသည်။ Ctrl+C သို့မဟုတ် စက်၏ ကူးယူမှုကို သုံးပါ။
下载文本|Download text|텍스트 다운로드|Tải văn bản|စာသား ဒေါင်းလုဒ်ရန်
打开公开 GitHub Issues ↗|Open public GitHub Issues ↗|공개 GitHub Issues 열기 ↗|Mở GitHub Issues công khai ↗|အများမြင် GitHub Issues ဖွင့်ရန် ↗
注意：公开反馈可被他人查看。不要发布任何个人信息或私人文件。|Public feedback is visible to others. Do not post personal information or private files.|공개 의견은 다른 사람도 볼 수 있습니다. 개인정보나 개인 파일을 게시하지 마세요.|Phản hồi công khai có thể được người khác xem. Không đăng thông tin cá nhân hoặc tệp riêng tư.|အများမြင် အကြံပြုချက်ကို အခြားသူများလည်း ကြည့်နိုင်သည်။ ကိုယ်ရေးအချက်အလက် သို့မဟုတ် သီးသန့်ဖိုင်များ မတင်ပါနှင့်။
当前为本地或非标准部署地址，线上反馈入口暂不显示。|This local or non-standard deployment does not show the online feedback link.|로컬 또는 비표준 배포 주소에서는 온라인 의견 링크가 표시되지 않습니다.|Bản cục bộ hoặc địa chỉ triển khai không chuẩn không hiển thị liên kết phản hồi trực tuyến.|စက်တွင်း သို့မဟုတ် စံမဟုတ်သော ဆိုက်လိပ်စာတွင် အွန်လိုင်းအကြံပြုလင့်ခ် မပြပါ။
从初版任务清单到留学生生活支援门户的开发记录。|Development history from the initial checklist to the life support portal.|초기 체크리스트부터 생활 지원 포털까지의 개발 기록.|Lịch sử phát triển từ danh sách ban đầu đến cổng hỗ trợ cuộc sống.|အစပိုင်း စစ်ဆေးစာရင်းမှ လူနေမှုအကူအညီဆိုက်အထိ ဖန်တီးမှုမှတ်တမ်း။`.split('\n')){const [z,...v]=line.split('|');TEXT_MAP.set(z,v);}
const B42_FEEDBACK_TEMPLATE={en:'Version: v1.0 Beta 4.2 Preview\nCategory (content / translation / function / design):\nPage or item:\nDescription:\nSuggested change:\nOfficial reference URL (if any):',ko:'버전: v1.0 Beta 4.2 Preview\n분류(내용 / 번역 / 기능 / 디자인):\n페이지 또는 항목:\n문제 설명:\n개선 제안:\n공식 참고 URL(있는 경우):',vi:'Phiên bản: v1.0 Beta 4.2 Preview\nLoại (nội dung / bản dịch / chức năng / thiết kế):\nTrang hoặc mục:\nMô tả vấn đề:\nĐề xuất sửa:\nURL tham khảo chính thức (nếu có):',my:'ဗားရှင်း: v1.0 Beta 4.2 Preview\nအမျိုးအစား (အကြောင်းအရာ / ဘာသာပြန် / လုပ်ဆောင်ချက် / ဒီဇိုင်း):\nစာမျက်နှာ သို့မဟုတ် အချက်:\nပြဿနာဖော်ပြချက်:\nပြင်ဆင်ရန် အကြံပြုချက်:\nတရားဝင် ကိုးကား URL (ရှိပါက):'};

// Shared controls for older three-language components. Prefer existing complete translations.
const LSJ_EXTRA_UI=`安装应用与离线|앱 설치 및 오프라인|Cài đặt và ngoại tuyến|အက်ပ်နှင့် အော့ဖ်လိုင်း
网站状态|사이트 상태|Trạng thái trang|ဆိုက်အခြေအနေ
汉字古今中外|한자음 비교|So sánh âm Hán|တရုတ်စာအသံနှိုင်းယှဉ်
中文姓名读音|중국 이름 읽기|Đọc tên Trung Quốc|တရုတ်အမည်ဖတ်နည်း
兼职工时|아르바이트 시간|Giờ làm thêm|အချိန်ပိုင်းအလုပ်ချိန်
打开我的日本生活 →|내 생활 열기 →|Mở cuộc sống của tôi →|ကျွန်ုပ်၏ဘဝ →
全半角转换|전각·반각 변환|Đổi độ rộng ký tự|စာလုံးအကျယ်ပြောင်းရန်
税务与社会保障计算|세금·사회보험 계산|Tính thuế và bảo hiểm|အခွန်နှင့် အာမခံတွက်ရန်
来日阶段导航|단계별 안내|Hướng dẫn theo giai đoạn|အဆင့်လိုက်လမ်းညွှန်
日本生活快速诊断|생활 점검|Kiểm tra nhanh|အမြန်စစ်ရန်
生活导航|생활 안내|Hướng dẫn cuộc sống|လူနေမှုလမ်းညွှန်
语言学习|언어 학습|Học ngôn ngữ|ဘာသာစကားလေ့လာရန်
生活服务比较|생활 서비스 비교|So sánh dịch vụ|ဝန်ဆောင်မှုနှိုင်းယှဉ်
制度更新|제도 변경|Thay đổi chính sách|စနစ်ပြောင်းလဲမှု
内容目录|콘텐츠 목록|Mục lục|မာတိကာ
中日姓氏排名|중일 성씨 순위|Xếp hạng họ Trung và Nhật|တရုတ်နှင့်ဂျပန်မျိုးရိုးအမည်
医疗与咨询|의료·상담|Y tế và tư vấn|ဆေးနှင့် အကြံပေး
防灾指南|재난 안내|Phòng chống thiên tai|ဘေးအန္တရာယ်လမ်းညွှန်
中日古诗文|한시·한문|Thơ văn cổ Trung Quốc|ရှေးတရုတ်စာနှင့်ကဗျာ
中国教科书在线阅读图书馆|중국 교과서 온라인 도서관|Thư viện sách giáo khoa Trung Quốc|တရုတ်ကျောင်းစာအုပ်တိုက်
进入我的日本生活|내 생활 열기|Mở cuộc sống của tôi|ကျွန်ုပ်၏ဘဝ
外观主题|화면 테마|Giao diện|အသွင်အပြင်
和纸物语|와시 이야기|Chuyện giấy Nhật|ဂျပန်စက္ကူ
日式杂志|일본 잡지|Tạp chí Nhật|ဂျပန်မဂ္ဂဇင်း
液态玻璃|리퀴드 글라스|Kính lỏng|မှန်ရည်
玻璃拟态|반투명 유리|Kính mờ|မှန်မှုန်
极光夜色|오로라의 밤|Đêm cực quang|ရောင်စဉ်ည
现代简约|모던 미니멀|Tối giản|ရိုးရှင်း
青岚松影|솔바람과 솔그늘|Gió núi bóng thông|တောင်လေနှင့် ထင်းရှူးရိပ်
独立配色|색상 조합|Bảng màu|အရောင်စုံ
默认配色|기본 색상|Mặc định|မူလအရောင်
晴空蓝|하늘색|Xanh trời|မိုးပြာ
松石绿|청록색|Xanh ngọc|စိမ်းပြာ
蔷薇红|장미색|Hồng đỏ|နှင်းဆီ
琥珀金|호박색|Hổ phách|ပယင်း
藤紫|등나무색|Tím nhạt|ခရမ်း
雾灰|안개 회색|Xám sương|မီးခိုး
快速工具|바로가기|Công cụ nhanh|အမြန်ကိရိယာ
全部工具 →|모든 도구 →|Mọi công cụ →|ကိရိယာအားလုံး →
工资计算|급여 계산|Tính lương|လစာတွက်ရန်
汉字查询|한자 검색|Tra chữ Hán|တရုတ်စာရှာရန်
中文姓名|중국 이름|Tên Trung Quốc|တရုတ်အမည်
年号换算|연호 변환|Đổi niên hiệu|ခေတ်နှစ်ပြောင်း
材料清单|서류 목록|Hồ sơ|စာရွက်စာရင်း
待办、期限与工时|할 일·기한·근무시간|Việc, hạn và giờ làm|လုပ်စရာ၊ ရက်နှင့် အလုပ်ချိန်
深入了解手续与制度|절차와 제도 상세 안내|Chi tiết thủ tục và chế độ|လုပ်ငန်းစဉ် အသေးစိတ်
防灾准备清单|방재 준비 목록|Danh sách phòng thiên tai|ဘေးအန္တရာယ်ပြင်ဆင်ရန်
义务教育教材：小学、初中 · 官方阅读与版本目录|초·중학교 교과서와 공식 판본 목록|Sách tiểu học, THCS và danh mục chính thức|မူလတန်း၊ အလယ်တန်းစာအုပ်နှင့် တရားဝင်စာရင်း
进入教材图书馆 →|교과서 도서관 →|Mở thư viện sách →|စာအုပ်တိုက် →
生活实用工具|생활 도구|Công cụ đời sống|လူနေမှုကိရိယာ
生活费计算器|생활비 계산|Tính sinh hoạt phí|နေထိုင်စရိတ်တွက်ရန်
租房初期费用|초기 임대 비용|Chi phí thuê ban đầu|အိမ်ငှားစရိတ်
手续期限|절차 기한|Hạn thủ tục|တင်ရမည့်ရက်
日本生活数据库|일본 생활 데이터베이스|Dữ liệu đời sống Nhật Bản|ဂျပန်လူနေမှု အချက်အလက်
计算与管理|계산·관리|Tính và quản lý|တွက်ချက်စီမံရန်
文字、日期与地址|문자·날짜·주소|Chữ, ngày và địa chỉ|စာ၊ ရက်နှင့် လိပ်စာ
生活文书与回收|생활 문서와 분리수거|Văn bản và tái chế|စာနှင့် ပြန်လည်သုံးစွဲမှု
工具目录 ↑|도구 목록 ↑|Công cụ ↑|ကိရိယာ ↑
日本邮编|일본 우편번호|Mã bưu chính Nhật|ဂျပန်စာပို့ကုဒ်
前往收支管理，核对并带入试算|가계부에서 계산 결과 확인 및 가져오기|Xem và nhập kết quả vào sổ thu chi|ငွေစာရင်းတွင် စစ်ပြီးထည့်ပါ
搜索词汇|단어 검색|Tra từ|ဝေါဟာရရှာရန်
词汇分类|단어 분류|Nhóm từ|စကားလုံးအုပ်စု
六三学制|6·3 학제|Hệ 6–3|၆-၃ စနစ်
小学|초등학교|Tiểu học|မူလတန်း
上册|상권|Tập một|ပထမတွဲ
下册|하권|Tập hai|ဒုတိယတွဲ
全一册 / 专题|단권·주제별|Trọn bộ hoặc chuyên đề|တစ်တွဲ သို့မဟုတ် အထူး
初中|중학교|THCS|အလယ်တန်း
五四学制|5·4 학제|Hệ 5–4|၅-၄ စနစ်
全部资源|모든 자료|Tất cả tài nguyên|ရင်းမြစ်အားလုံး
相关生活支援|관련 생활 지원|Hỗ trợ liên quan|ဆက်စပ်အကူအညီ
日本时间 · 无需账户，记录只保存在当前浏览器。|일본 시간 기준 · 계정 없이 이 브라우저에만 저장합니다.|Giờ Nhật Bản · Không cần tài khoản, chỉ lưu trong trình duyệt này.|ဂျပန်အချိန်။ အကောင့်မလိုဘဲ ဤဘရောက်ဇာတွင်သာ သိမ်းသည်။
在留期限|체류 기한|Hạn cư trú|နေထိုင်ခွင့်သက်တမ်း
最近7天已登记工时|최근 7일 근무시간|Giờ làm trong 7 ngày qua|၇ ရက်အတွင်း အလုပ်ချိန်
路线图进度|로드맵 진행률|Tiến độ lộ trình|အစီအစဉ် တိုးတက်မှု
收藏项目|즐겨찾기|Yêu thích|အကြိုက်များ
打开我的教材书架|내 책장 열기|Mở tủ sách|စာအုပ်စင်ဖွင့်ရန်
教材与阅读|교과서와 독서|Sách và đọc|စာအုပ်နှင့်စာဖတ်ခြင်း
已收藏教材|저장한 교과서|Sách đã lưu|သိမ်းထားသောစာအုပ်
手动阅读记录|직접 입력한 기록|Nhật ký thủ công|ကိုယ်တိုင်မှတ်တမ်း
本机PDF记录|기기 PDF 기록|PDF trên thiết bị|စက်ရှိ PDF မှတ်တမ်း
添加待办|할 일 추가|Thêm việc|လုပ်စရာထည့်ရန်
登记工时|근무시간 기록|Ghi giờ làm|အလုပ်ချိန်မှတ်ရန်
管理在留期限|체류 기한 관리|Quản lý hạn cư trú|သက်တမ်းစီမံရန်
继续学习|학습 계속|Học tiếp|ဆက်လေ့လာရန်
备份数据|데이터 백업|Sao lưu|အရန်သိမ်းရန်
未来 30 天|향후 30일|30 ngày tới|လာမည့် ရက် ၃၀
还没有日程。添加一件要做的事，或从日历选择日期。|일정이 없습니다. 할 일을 추가하거나 달력에서 날짜를 선택하세요.|Chưa có lịch. Thêm việc hoặc chọn ngày trên lịch.|အစီအစဉ်မရှိပါ။ လုပ်စရာထည့်ပါ သို့မဟုတ် ပြက္ခဒိန်တွင် ရက်ရွေးပါ။
 未定日期| 날짜 미정| chưa có ngày| ရက်မသတ်မှတ်
下一步|다음 단계|Bước tiếp theo|နောက်အဆင့်
根据当前生活阶段，挑选适合你的待办。|지금 상황에 맞는 할 일을 골라 보세요.|Chọn việc phù hợp với giai đoạn hiện tại ở Nhật.|လက်ရှိအခြေအနေအလိုက် လုပ်စရာရွေးပါ။
从办理顺序到常见失误，按主题查找。与原有路线图、工具和官方资料联动。|주제별 절차와 주의점을 찾아 로드맵, 도구와 공식 자료를 확인하세요.|Tìm thủ tục và lưu ý theo chủ đề, kèm lộ trình, công cụ và nguồn chính thức.|အကြောင်းအရာအလိုက် လုပ်နည်း၊ သတိပြုရန်၊ ကိရိယာနှင့် ရင်းမြစ်များကို ရှာပါ။
教育与留学|교육과 유학|Giáo dục và du học|ပညာရေးနှင့် နိုင်ငံခြားပညာ
住房与生活|주거·생활|Nhà ở và đời sống|အိမ်နှင့် လူနေမှု
就业与劳动|취업·노동|Việc làm và lao động|အလုပ်အကိုင်
医疗与保障|의료·보장|Y tế và bảo trợ|ကျန်းမာရေးနှင့် အာမခံ
家庭与子女|가족·자녀|Gia đình và con cái|မိသားစုနှင့်ကလေး
筛选|필터|Bộ lọc|စစ်ထုတ်ရန်
日本时间 · 仅保存在当前浏览器|일본 시간 · 이 브라우저에만 저장|Giờ Nhật · Chỉ lưu trong trình duyệt này|ဂျပန်အချိန် · ဤဘရောက်ဇာတွင်သာ သိမ်းသည်
待办与重要日期|할 일과 중요 날짜|Việc và ngày quan trọng|လုပ်စရာနှင့် အရေးကြီးရက်
截止日（可选）|기한(선택)|Hạn (tùy chọn)|သတ်မှတ်ရက် (ရွေးချယ်နိုင်)
添加|추가|Thêm|ထည့်ရန်
没有符合条件的事项。|조건에 맞는 항목이 없습니다.|Không có mục phù hợp.|ကိုက်ညီမှုမရှိပါ။
未完成|미완료|Chưa xong|မပြီးသေး
可选填，只在本机保存。不自动发送通知或判断在留资格。|선택 사항이며 이 기기에만 저장됩니다. 알림 발송이나 체류 자격 판정은 하지 않습니다.|Không bắt buộc, chỉ lưu trên máy. Không tự báo hoặc xét tư cách lưu trú.|မဖြည့်လည်းရသည်။ စက်တွင်သာ သိမ်းပြီး အလိုအလျောက်မပို့ပါ။ နေထိုင်ခွင့် မဆုံးဖြတ်ပါ။
在留卡到期日|재류카드 만료일|Ngày hết hạn thẻ cư trú|ကတ်သက်တမ်းကုန်ရက်
当前记录|현재 기록|Bản ghi hiện tại|လက်ရှိမှတ်တမ်း
更新准备清单|갱신 준비 목록|Danh sách gia hạn|သက်တမ်းတိုးစာရင်း
自己设定准备日期，按实际要求整理材料。此日期不是法定期限。|준비일을 직접 정하고 실제 요건에 맞게 준비하세요. 법정 기한과 다릅니다.|Tự chọn ngày chuẩn bị theo yêu cầu thực tế. Đây không phải thời hạn luật định.|ကိုယ်တိုင်ပြင်ဆင်ရက်ရွေးပါ။ ဥပဒေအရ နောက်ဆုံးရက်မဟုတ်ပါ။
材料或步骤|서류 또는 단계|Hồ sơ hoặc bước|စာရွက် သို့မဟုတ် အဆင့်
兼职工时记录|아르바이트 근무 기록|Ghi giờ làm thêm|အချိန်ပိုင်းအလုပ်မှတ်တမ်း
登记所有工作地点合计实际工时（扣除休息）；按日本日期拆分跨午夜班次。最近7天仅统计已登记记录，不是合法性判定。|모든 직장의 실제 근무시간에서 휴게를 빼고 자정을 넘으면 일본 날짜로 나누세요. 7일 합계는 입력한 기록일 뿐 적법성 판단이 아닙니다.|Ghi tổng giờ thực làm mọi nơi, trừ giờ nghỉ. Chia ca qua đêm theo ngày Nhật. Tổng 7 ngày chỉ dựa trên dữ liệu nhập, không kết luận tính hợp pháp.|နေရာအားလုံး၏ အလုပ်ချိန်မှ နားချိန်နုတ်ပြီး ညသန်းခေါင်ကျော်လျှင် ဂျပန်ရက်အလိုက် ခွဲပါ။ ၇ ရက်စုစုပေါင်းသည် မှတ်တမ်းသာဖြစ်ပြီး တရားဝင်မှုမဆုံးဖြတ်ပါ။
工作日期|근무일|Ngày làm|အလုပ်ရက်
实际分钟|실제 근무 분|Số phút thực tế|အလုပ်မိနစ်
登记|등록|Ghi|မှတ်ရန်
显示更多记录|더 보기|Xem thêm|ထပ်ကြည့်ရန်
还没有工时记录。|근무 기록이 없습니다.|Chưa có giờ làm.|မှတ်တမ်းမရှိသေးပါ။
将最近14天导入工时检查器|최근 14일 기록을 근무시간 검사로 가져오기|Chuyển 14 ngày qua sang công cụ kiểm tra|၁၄ ရက်စာ စစ်ရန်ထည့်ပါ
工时与工资估算|근무시간과 급여 예상|Ước tính giờ và lương|အလုပ်ချိန်နှင့် လစာတွက်ရန်
按登记分钟和时薪估算，不包含加成或扣款。入账前请核对实际到账金额。|기록한 분과 시급 기준이며 가산·공제는 제외합니다. 입금액을 확인하세요.|Ước tính theo phút và lương giờ, chưa tính phụ cấp hay khấu trừ. Kiểm tra số thực nhận.|မိနစ်နှင့် နာရီခဖြင့်တွက်ပြီး ထပ်တိုးနှင့် ဖြတ်ငွေမပါပါ။ ရငွေအမှန်စစ်ပါ။
时薪（円）|시급(엔)|Lương giờ (yên)|နာရီခ (ယန်း)
记为收入|수입으로 기록|Ghi thu nhập|ဝင်ငွေမှတ်ရန်
本周（周一起）|이번 주(월요일부터)|Tuần này (từ thứ Hai)|ယခုအပတ် (တနင်္လာမှ)
月度账本|월별 가계부|Sổ thu chi tháng|လစဉ်ငွေစာရင်း
只统计实际录入的收支。下方预算和固定费用仅作计划。|입력한 수입과 지출만 합산합니다. 예산과 고정비는 계획용입니다.|Chỉ cộng thu chi đã nhập. Ngân sách và phí cố định dùng để lập kế hoạch.|မှတ်ထားသော ဝင်ထွက်ငွေကိုသာ ပေါင်းသည်။ ဘတ်ဂျက်နှင့် ပုံမှန်စရိတ်သည် အစီအစဉ်အတွက်သာ။
近六月收支|최근 6개월 수입·지출|Thu chi 6 tháng qua|၆ လစာဝင်ထွက်ငွေ
带入生活费计算结果|생활비 계산 결과 가져오기|Nhập kết quả sinh hoạt phí|စရိတ်တွက်ချက်မှုထည့်ရန်
定期复查|정기 점검|Kiểm tra định kỳ|ပုံမှန်စစ်ဆေး
复查间隔（天）|점검 간격(일)|Chu kỳ (ngày)|ကြားကာလ (ရက်)
下次检查 |다음 점검 |Lần kiểm tra tới |နောက်စစ်ရက်
今天已检查，安排下次|오늘 확인하고 다음 점검 예약|Đã kiểm tra, lên lịch lần tới|ယနေ့စစ်ပြီး နောက်ရက်စီစဉ်မည်
常用工具与最近使用|자주 쓰는 도구와 최근 사용|Công cụ thường dùng và gần đây|သုံးနေကျနှင့် လတ်တလော
选择置顶工具|고정할 도구 선택|Chọn công cụ ghim|အပေါ်တင်ရန်ရွေးပါ
置顶|고정|Ghim|အပေါ်တင်
最近使用|최근 사용|Gần đây|လတ်တလော
汇总当前设备的收藏与阅读记录；学习日程、目标和复习计划将在后续版本深化。|이 기기의 즐겨찾기와 독서 기록입니다. 학습 일정, 목표, 복습 계획은 계속 개선할 예정입니다.|Tổng hợp sách và lịch sử đọc trên thiết bị này. Lịch học, mục tiêu và ôn tập sẽ tiếp tục được cải thiện.|ဤစက်ရှိ အကြိုက်နှင့် ဖတ်မှတ်တမ်း။ လေ့လာချိန်၊ ရည်မှန်းချက်နှင့် ပြန်လေ့ကျင့်မှု ဆက်ပြင်မည်။
收藏教材|저장한 교과서|Sách đã lưu|သိမ်းထားသောစာအုပ်
开放PDF记录|공개 PDF 기록|Lịch sử PDF mở|အများသုံး PDF မှတ်တမ်း
打开教材书架|책장 열기|Mở tủ sách|စာအုပ်စင်ဖွင့်ရန်
中国教科书图书馆|중국 교과서 도서관|Thư viện giáo khoa Trung Quốc|တရုတ်ကျောင်းစာအုပ်တိုက်
生活辞典|생활 사전|Từ điển đời sống|လူနေမှုအဘိဓာန်
情景日语|상황별 일본어|Tiếng Nhật tình huống|အခြေအနေအလိုက် ဂျပန်စာ
设定阅读页数或练习次数，也可以关联教材进度。|읽을 쪽수나 연습 횟수를 정하고 교과서 진도와 연결할 수 있습니다.|Đặt số trang hoặc lượt luyện tập, có thể liên kết tiến độ đọc.|စာမျက်နှာ သို့မဟုတ် လေ့ကျင့်အကြိမ် သတ်မှတ်ပြီး စာဖတ်မှတ်တမ်းနှင့် ချိတ်ပါ။
按生字本复习。选择“记住了”可逐步延长复习间隔。|단어장을 복습하고 외운 단어의 복습 간격을 늘려 보세요.|Ôn theo sổ từ. Đánh dấu đã nhớ để tăng khoảng cách ôn.|ဝေါဟာရပြန်ကြည့်ပြီး မှတ်မိပြီဟုရွေးလျှင် ကြားကာလတိုးနိုင်သည်။
汉字工具|한자 도구|Công cụ chữ Hán|တရုတ်စာကိရိယာ
本地数据备份|로컬 데이터 백업|Sao lưu trên máy|စက်ထဲအရန်သိမ်းရန်
JSON 包含个人日期、待办、工时、预算、账本、防灾、地区、路线图、收藏、材料清单、生字本和学习计划；请私下保存。导入会替换相应本地数据。临时材料清单、计算器输入与外部数据库不包含在备份中。更换网站域名之前请导出 JSON，在新网址导入；不同域名的端末数据不会自动同步。|JSON에는 개인 일정, 근무, 가계부, 방재, 지역, 학습, 목록과 즐겨찾기가 포함됩니다. 안전하게 보관하세요. 가져오면 해당 기록을 대체합니다. 임시 목록, 계산기 입력과 외부 데이터는 제외됩니다. 도메인 간 자동 동기화가 안 되므로 이전 전에 내보내세요.|JSON chứa lịch, việc, giờ làm, tài chính, phòng thiên tai, khu vực, học tập, danh sách và mục đã lưu. Giữ riêng tư. Nhập sẽ thay thế dữ liệu tương ứng. Không gồm danh sách tạm, dữ liệu nhập máy tính hay dữ liệu ngoài. Xuất trước khi đổi tên miền vì không tự đồng bộ.|JSON တွင် ကိုယ်ရေးရက်၊ လုပ်စရာ၊ အလုပ်ချိန်၊ ငွေ၊ ဘေးကင်းရေး၊ ဒေသ၊ လေ့လာမှု၊ စာရင်းနှင့် အကြိုက်ပါသည်။ သီးသန့်သိမ်းပါ။ ထည့်လျှင် မှတ်တမ်းဟောင်းအစားထိုးမည်။ ယာယီစာရင်း၊ တွက်ချက်မှုနှင့် ပြင်ပဒေတာ မပါပါ။ ဒိုမိန်းပြောင်းလျှင် အလိုအလျောက်မကူး၍ အရင်ထုတ်ပါ။
仅在浏览本站时显示数量，不会向系统发送通知。恢复备份后需重新开启。|사이트에서만 표시하며 시스템 알림은 없습니다. 복원 후 다시 켜세요.|Chỉ hiển thị số khi mở trang. Không có thông báo hệ thống. Bật lại sau khôi phục.|ဆိုက်တွင်သာ ပြသည်။ စနစ်သတိပေးချက်မရှိပါ။ ပြန်ထည့်ပြီးလျှင် ပြန်ဖွင့်ပါ။
提前天数|미리 알림 일수|Số ngày trước|ကြိုတင်ရက်
版本 2 · 含账本、计划、教材进度和链接，不含 PDF 文件。清除个人中心不会清除书架、生字本或教材阅读记录。|버전 2 · 가계부, 계획, 진도와 링크 포함. PDF 파일 제외. 개인 센터를 지워도 책장·단어장·독서 기록은 남습니다.|Bản 2 gồm sổ, kế hoạch, tiến độ và liên kết, không gồm tệp PDF. Xóa dữ liệu cá nhân không xóa tủ sách, sổ từ và lịch sử đọc.|ဗားရှင်း ၂ တွင် စာရင်း၊ အစီအစဉ်၊ ဖတ်မှတ်တမ်းနှင့် လင့်ခ်ပါသည်။ PDF ဖိုင်မပါပါ။ ကိုယ်ပိုင်မှတ်တမ်းရှင်းလည်း စာအုပ်စင်၊ ဝေါဟာရနှင့် ဖတ်မှတ်တမ်း ကျန်သည်။
使用说明|이용 안내|Hướng dẫn|သုံးနည်း
查找生活问题|생활 문제 찾기|Tìm vấn đề đời sống|လူနေမှုအခက်အခဲရှာရန်
安装与离线|설치와 오프라인|Cài đặt và ngoại tuyến|ထည့်သွင်းခြင်းနှင့် အော့ဖ်လိုင်း
本地数据与备份|기기 데이터와 백업|Dữ liệu và sao lưu|ဒေတာနှင့် အရန်သိမ်းခြင်း
语言与维护|언어와 유지 관리|Ngôn ngữ và bảo trì|ဘာသာနှင့် ထိန်းသိမ်းမှု
历史版本|이전 버전|Phiên bản trước|ယခင်ဗားရှင်း
生活支援|생활 지원|Hỗ trợ đời sống|လူနေမှုအကူအညီ
实用资源|생활 자료|Tài nguyên|ရင်းမြစ်များ
生活知识库|생활 지식|Kiến thức đời sống|လူနေမှုအသိပညာ
生活场景与制度|생활 상황과 제도|Tình huống và chế độ|လူနေမှုနှင့်စနစ်
文件解读|문서 해설|Giải thích giấy tờ|စာရွက်ရှင်းလင်းချက်
输入|입력|Nhập|ထည့်ရန်
结果|결과|Kết quả|ရလဒ်
假名转换|가나 변환|Đổi kana|ကာနာပြောင်း
文章注音|후리가나|Thêm furigana|အသံထည့်ရန်
示例|예시|Ví dụ|ဥပမာ
日语文章|일본어 글|Văn bản tiếng Nhật|ဂျပန်စာ
输出样式|출력 형식|Kiểu hiển thị|ပြသပုံ
注音结果|읽기 표시 결과|Kết quả phiên âm|အသံရလဒ်
复制格式|복사 형식|Định dạng sao chép|ကူးယူပုံ
可复制结果|복사용 결과|Kết quả có thể sao chép|ကူးယူနိုင်သောရလဒ်
日语文章振假名|일본어 후리가나|Furigana tiếng Nhật|ဂျပန်စာအသံ
年|년|năm|နှစ်
日|일|ngày|ရက်
日期无效或不属于该年号|날짜나 연호가 맞지 않습니다.|Ngày hoặc niên hiệu không hợp lệ.|ရက် သို့မဟုတ် ခေတ် မမှန်ပါ။
西历 → 和历|서력 → 일본 연호|Dương lịch → Niên hiệu Nhật|ခရစ်နှစ် → ဂျပန်နှစ်
西历日期|서력 날짜|Ngày dương lịch|အနောက်တိုင်းရက်
和历 → 西历|일본 연호 → 서력|Niên hiệu Nhật → Dương lịch|ဂျပန်နှစ် → ခရစ်နှစ်
选择年号及年月日。|연호와 날짜를 선택하세요.|Chọn niên hiệu và ngày.|ခေတ်နှင့်ရက်ရွေးပါ။
换算结果|변환 결과|Kết quả|ရလဒ်
上个月|이전 달|Tháng trước|ယခင်လ
下个月|다음 달|Tháng sau|နောက်လ
本月|이번 달|Tháng này|ယခုလ
年份|연도|Năm|နှစ်
月份|월|Tháng|လ
查看全年祝日与法定休日|연간 공휴일과 휴일 보기|Xem ngày lễ và ngày nghỉ cả năm|တစ်နှစ်လုံး ရုံးပိတ်ရက်ကြည့်ရန်
内阁府已公布的2026–2027祝日与法定休日；2028年数据预计2027年2月公布。六曜未收录。|일본 내각부 발표 2026~2027년 공휴일과 휴일입니다. 2028년분은 2027년 2월 발표 예정이며 로쿠요는 제외됩니다.|Ngày lễ và ngày nghỉ 2026–2027 theo Văn phòng Nội các. Lịch 2028 dự kiến công bố tháng 2 năm 2027. Không gồm Rokuyō.|အစိုးရထုတ် ၂၀၂၆–၂၀၂၇ ပိတ်ရက်များ။ ၂၀၂၈ အတွက် ၂၀၂၇ ဖေဖော်ဝါရီတွင် ထုတ်ရန်ရှိသည်။ Rokuyō မပါပါ။
一年级|1학년|Lớp 1|အတန်း 1
二年级|2학년|Lớp 2|အတန်း 2
三年级|3학년|Lớp 3|အတန်း 3
四年级|4학년|Lớp 4|အတန်း 4
五年级|5학년|Lớp 5|အတန်း 5
六年级|6학년|Lớp 6|အတန်း 6
七年级|7학년|Lớp 7|အတန်း 7
八年级|8학년|Lớp 8|အတန်း 8
九年级|9학년|Lớp 9|အတန်း 9
添加工作地点|근무지 추가|Thêm nơi làm|အလုပ်နေရာထည့်
工资单与报税指南|급여 명세와 신고 안내|Lương và khai thuế|လစာနှင့် အခွန်
工作地点|근무지|Nơi làm|အလုပ်နေရာ
基础时薪（円）|기본 시급(엔)|Lương giờ (yên)|နာရီခ (ယန်း)
总实际小时|총 실근로시간|Tổng giờ làm|စုစုပေါင်းနာရီ
深夜小时|심야 근무시간|Giờ đêm|ညအလုပ်ချိန်
法定加班小时|법정 시간외 근무|Giờ tăng ca theo luật|သတ်မှတ်အချိန်ပို
法定休日小时|법정 휴일 근무|Giờ làm ngày nghỉ luật định|ပိတ်ရက်အလုပ်ချိန်
深夜额外加成 %|심야 가산율 %|Phụ trội đêm %|ညအပိုနှုန်း %
加班额外加成 %|시간외 가산율 %|Phụ trội tăng ca %|အချိန်ပိုနှုန်း %
休日额外加成 %|휴일 가산율 %|Phụ trội ngày nghỉ %|ပိတ်ရက်နှုန်း %
交通费等额外支付（円）|교통비 등 추가 지급(엔)|Phụ cấp gồm đi lại (yên)|သွားလာခစသည် (ယန်း)
实际扣款（円）|실제 공제액(엔)|Khấu trừ thực tế (yên)|ဖြတ်ငွေ (ယန်း)
工资税前|세전 급여|Lương trước thuế|အခွန်မဖြတ်မီ
额外支付|추가 지급|Khoản thêm|ထပ်တိုးငွေ
扣款|공제|Khấu trừ|ဖြတ်ငွေ
预计实发|예상 실수령액|Dự tính thực nhận|ခန့်မှန်းရငွေ
起始日期|시작일|Ngày bắt đầu|စရက်
结束日期|종료일|Ngày kết thúc|ဆုံးရက်
起始日期加减天数|시작일에서 더하거나 뺄 일수|Số ngày cộng hoặc trừ|ပေါင်းနုတ်ရက်
日期与期间|날짜와 기간|Ngày và thời gian|ရက်နှင့် ကာလ
日期差（不含起始日）|날짜 차이(첫날 제외)|Số ngày (không tính ngày đầu)|ရက်ကွာခြားမှု (စရက်မပါ)
加减后的日期|계산된 날짜|Ngày sau khi tính|ရလဒ်ရက်
收件人|받는 사람|Người nhận|လက်ခံသူ
邮编|우편번호|Mã bưu chính|စာပို့ကုဒ်
市区町村|시구정촌|Thành phố, quận, xã|မြို့နယ်
町名、丁目番地|동네와 번지|Khu và số nhà|ရပ်ကွက်နှင့်အိမ်
建筑、房间|건물·호수|Tòa và phòng|တိုက်နှင့်အခန်း
日本国内格式|일본 국내 형식|Định dạng nội địa Nhật|ဂျပန်ပြည်တွင်းပုံစံ
地址信息|주소 정보|Địa chỉ|လိပ်စာ
格式化地址|주소 정리|Định dạng địa chỉ|လိပ်စာစီရန်
邮寄格式预览|우편 미리보기|Xem trước địa chỉ|လိပ်စာကြိုကြည့်
复制|복사|Sao chép|ကူးရန်
全国邮编查询|전국 우편번호 검색|Tra mã bưu chính|စာပို့ကုဒ်ရှာရန်
申请学校证明|학교 증명서 신청|Xin giấy trường|ကျောင်းစာတောင်း
兼职请假|아르바이트 휴가 요청|Xin nghỉ làm thêm|အလုပ်ခွင့်တောင်း
设备报修|수리 요청|Yêu cầu sửa chữa|ပြင်ရန်တောင်း
退租咨询|퇴거 문의|Hỏi trả nhà|အိမ်အပ်ရန်မေး
面试时间确认|면접 시간 확인|Xác nhận giờ phỏng vấn|အင်တာဗျူးအချိန်
工资单咨询|급여 명세 문의|Hỏi phiếu lương|လစာစာရင်းမေး
编辑日语文书|일본어 문서 편집|Sửa thư tiếng Nhật|ဂျပန်စာပြင်
复制文书|문서 복사|Sao chép thư|စာကူး
下载 TXT|TXT 저장|Tải TXT|TXT ယူရန်
选择与编辑文书|문서 선택과 편집|Chọn và sửa thư|စာရွေးပြင်
物品（日语，例如 電池）|물품(일본어, 예 電池)|Vật dụng tiếng Nhật, ví dụ 電池|ပစ္စည်း ဂျပန်လို ဥပမာ 電池
搜索自治体官方信息|지자체 공식 정보 검색|Tra thông tin chính quyền|ဒေသရုံးအချက်အလက်ရှာ
按地区查询|지역별 검색|Tra theo khu vực|ဒေသအလိုက်ရှာ
按地区寻找官方自治体网站|지역별 공식 사이트 찾기|Tìm trang địa phương|ဒေသဆိုက်ရှာ
都道府县|도도부현|Tỉnh|ခရိုင်
市区町村（日语）|시구정촌(일본어)|Địa phương (tiếng Nhật)|မြို့နယ် (ဂျပန်လို)
保存地区|지역 저장|Lưu khu vực|ဒေသသိမ်း
地区生活|지역 생활|Đời sống địa phương|ဒေသခံဘဝ
请选择地区|지역을 선택하세요|Chọn khu vực|ဒေသရွေးပါ
官方资料直达|공식 자료 바로가기|Nguồn chính thức|တရားဝင်ရင်းမြစ်
地区生活服务|지역 생활 서비스|Dịch vụ địa phương|ဒေသဝန်ဆောင်မှု
垃圾分类与回收|분리수거|Phân loại và thu rác|အမှိုက်ခွဲခြား
全国咨询窗口目录|전국 상담 창구|Tư vấn toàn quốc|နိုင်ငံလုံးဆိုင်ရာ အကြံပေး
多语言咨询|다국어 상담|Tư vấn đa ngôn ngữ|ဘာသာစုံအကြံပေး
行政证明与费用|행정 증명서와 요금|Giấy tờ và phí|စာရွက်နှင့်ကြေး
行政窗口|행정 창구|Quầy hành chính|အုပ်ချုပ်ရေးရုံး
医疗与药局|의료·약국|Y tế và nhà thuốc|ဆေးရုံနှင့်ဆေးဆိုင်
育儿与教育|육아·교육|Nuôi con và giáo dục|ကလေးနှင့်ပညာရေး
图书馆与公共设施|도서관·공공시설|Thư viện và cơ sở công|စာကြည့်တိုက်နှင့် အများသုံးနေရာ
地区防灾|지역 방재|Phòng thiên tai địa phương|ဒေသဘေးကာကွယ်ရေး
多语言支援|다국어 지원|Hỗ trợ đa ngôn ngữ|ဘာသာစုံအကူ
紧急求助|긴급 지원|Trợ giúp khẩn cấp|အရေးပေါ်
全国目录与官方服务|전국 목록과 공식 서비스|Danh mục và dịch vụ chính thức|နိုင်ငံလုံးစာရင်းနှင့် ဝန်ဆောင်မှု
按地区浏览自治体官网|지역별 공식 사이트|Trang địa phương theo vùng|ဒေသအလိုက် ရုံးဆိုက်
筛选地区名称|지역명 필터|Lọc tên địa phương|ဒေသအမည်စစ်ထုတ်
全国官方查询入口|전국 공식 검색|Tra cứu toàn quốc|တစ်နိုင်ငံလုံးရှာ
医疗机构查询|의료기관 검색|Tìm cơ sở y tế|ဆေးရုံရှာ
灾害风险地图|재해 위험 지도|Bản đồ rủi ro|ဘေးပြမြေပုံ
数据范围与来源|범위와 출처|Phạm vi và nguồn|အတိုင်းအတာနှင့်ရင်းမြစ်
请先选择都道府县|도도부현부터 선택하세요|Chọn tỉnh trước|ခရိုင်အရင်ရွေးပါ
地区最低工资查询|지역별 최저임금|Lương tối thiểu theo vùng|ဒေသအနည်းဆုံးလစာ
文件类型|파일 종류|Loại tệp|ဖိုင်အမျိုးအစား
读取并查询|불러와 검색|Tải và tìm|ဖွင့်၍ရှာ
月|월|Tháng|လ
搜索文件名称|문서명 검색|Tìm tên giấy tờ|စာအမည်ရှာ
重点栏目|주요 항목|Mục chính|အဓိကအချက်
官方资料|공식 자료|Nguồn chính thức|တရားဝင်ရင်းမြစ်
原始资料|원문|Nguồn gốc|မူရင်း
月可支配收入|월 가처분 소득|Thu nhập khả dụng tháng|လစဉ်သုံးနိုင်ငွေ
固定费用|고정비|Chi phí cố định|ပုံမှန်စရိတ်
预计其他支出|기타 예상 지출|Chi khác dự kiến|အခြားစရိတ်
预计结余|예상 잔액|Dự kiến còn lại|ခန့်မှန်းလက်ကျန်
已准备|준비 완료|Đã chuẩn bị|အသင့်ရှိ
饮水与食品|물과 식량|Nước và thực phẩm|ရေနှင့်အစာ
照明、备用电池与充电宝|조명·건전지·보조배터리|Đèn, pin và sạc dự phòng|မီး၊ ဓာတ်ခဲနှင့် အားသွင်းစက်
常用药与个人卫生用品|상비약·위생용품|Thuốc và đồ vệ sinh|ဆေးနှင့်သန့်ရှင်းရေး
确认避难路线与家人联络方式|대피 경로와 가족 연락 방법 확인|Kiểm tra đường sơ tán và liên hệ gia đình|ခိုလှုံလမ်းနှင့် မိသားစုဆက်သွယ်နည်းစစ်
官方灾害风险地图|공식 재해 지도|Bản đồ thiên tai chính thức|တရားဝင်ဘေးမြေပုံ
紧急联系|긴급 연락|Liên hệ khẩn cấp|အရေးပေါ်ဆက်သွယ်
离线保存|오프라인 저장|Lưu ngoại tuyến|အော့ဖ်လိုင်းသိမ်း
详细生活费计算|상세 생활비 계산|Tính sinh hoạt phí chi tiết|စရိတ်အသေးစိတ်
未来30天的待办与付款|향후 30일 할 일과 납부|Việc và thanh toán 30 ngày tới|ရက် ၃၀ အတွင်း လုပ်စရာနှင့်ငွေ
刷新计划|계획 새로고침|Làm mới kế hoạch|အစီအစဉ်ပြန်ပြ
计划固定付款合计|정기 납부 예정 합계|Tổng thanh toán định kỳ|ပုံမှန်ပေးရန်ငွေစုစုပေါင်း
暂无到期事项|예정 항목 없음|Chưa có hạn|သတ်မှတ်ရက်မရှိ
文字转换|문자 변환|Đổi ký tự|စာလုံးပြောင်း
转换方向|변환 방향|Chiều đổi|ပြောင်းမည့်ဘက်
全角 → 半角|전각 → 반각|Toàn chiều → Nửa chiều|အပြည့် → တစ်ဝက်
半角 → 全角|반각 → 전각|Nửa chiều → Toàn chiều|တစ်ဝက် → အပြည့်
原文|원문|Bản gốc|မူရင်း
转换结果|변환 결과|Kết quả|ရလဒ်
同时转换片假名及日文标点|가타카나·일본어 문장부호도 변환|Đổi cả katakana và dấu câu Nhật|ကာတာကာနာနှင့် ပုဒ်ဖြတ်ပါပြောင်း
复制结果|결과 복사|Sao chép kết quả|ရလဒ်ကူး
清空|지우기|Xóa|ရှင်း
2026年所得税试算|2026년 소득세 예상|Ước tính thuế thu nhập 2026|၂၀၂၆ ဝင်ငွေခွန်
课税所得（円）|과세소득(엔)|Thu nhập chịu thuế (yên)|အခွန်ကျဝင်ငွေ (ယန်း)
国民年金保费预算|국민연금 예산|Dự toán hưu trí quốc dân|ပင်စင်ဘတ်ဂျက်
需支付月数|납부 개월 수|Số tháng đóng|ပေးရမည့်လ
学生纳付特例|학생 납부 특례|Diện sinh viên|ကျောင်းသားအထူးခွင့်
免除与缴费猶予|면제·납부 유예|Miễn giảm và hoãn|ကင်းလွတ်နှင့်ဆိုင်းငံ့
社会保险月扣款估算|월 사회보험 공제 예상|Ước tính bảo hiểm tháng|လစဉ်အာမခံခ
标准报酬月额（円）|표준보수월액(엔)|Lương chuẩn tháng (yên)|စံလစဉ်လစာ (ယန်း)
健康保险本人费率（%）|건강보험 본인 부담률(%)|Tỷ lệ BHYT cá nhân (%)|ကိုယ်ပေးကျန်းမာရေးနှုန်း (%)
厚生年金本人费率（%）|후생연금 본인 부담률(%)|Tỷ lệ hưu trí cá nhân (%)|ကိုယ်ပေးပင်စင်နှုန်း (%)
住民税缴费计划|주민세 납부 계획|Kế hoạch thuế cư trú|နေထိုင်ခွန်အစီအစဉ်
年度税额（円）|연 세액(엔)|Thuế năm (yên)|နှစ်ခွန် (ယန်း)
已缴金额（円）|납부한 금액(엔)|Đã nộp (yên)|ပေးပြီး (ယန်း)
剩余计划付款次数|남은 납부 횟수|Số lần còn lại|ကျန်အကြိမ်
表格，可左右滚动|표는 좌우로 스크롤 가능|Cuộn bảng ngang|ဇယားဘေးရွှေ့နိုင်သည်`;
for(const line of LSJ_EXTRA_UI.split('\n')){
 const [key,...labels]=line.split('|');
 const current=TEXT_MAP.get(key)||[];
 TEXT_MAP.set(key,[current[0],...labels.map((s,i)=>current[i+1]||s)]);
}
for(const line of `日期、文字与地址工具。输入不保存。|Date, text and address tools. Inputs are not saved.|날짜·문자·주소 도구입니다. 입력값은 저장되지 않습니다.|Công cụ ngày, chữ và địa chỉ. Không lưu dữ liệu nhập.|ရက်၊ စာနှင့် လိပ်စာကိရိယာ။ ထည့်သွင်းမှုကို မသိမ်းပါ။
事项|Task|할 일|Việc|လုပ်စရာ
已完成|Done|완료|Đã xong|ပြီးပါပြီ
从初版任务清单到日本生活综合平台的开发记录。|From the first checklist to a guide to daily life in Japan.|첫 체크리스트부터 일본 생활 종합 플랫폼까지의 개발 기록입니다.|Từ danh sách ban đầu tới nền tảng hỗ trợ đời sống tại Nhật.|ပထမစာရင်းမှ ဂျပန်လူနေမှုဆိုက်အထိ မှတ်တမ်း။
体验网站功能|Explore features|기능 둘러보기|Khám phá tính năng|လုပ်ဆောင်ချက်များ
项目信息|Project information|프로젝트 정보|Thông tin dự án|စီမံကိန်းအချက်အလက်`.split('\n')){
 const [key,...labels]=line.split('|');
 if(!TEXT_MAP.has(key))TEXT_MAP.set(key,labels);
}
