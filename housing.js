'use strict';
// Supplementary housing guidance. Existing task IDs and progress remain unchanged.
const HOUSING_COPY = {
 zh: {
  title:'在日本租房：从找房到退租', intro:'按步骤确认预算、看房、合同与入住安排。先看学校宿舍等选择，再比较民间租赁住房。',
  flow:'租房完整流程', resources:'找房 App 与官方资料', related:'相关手续与工具', source:'资料来源', open:'官方入口', apps:'App 下载说明',
  note:'一般准备指南，不保证入居审查通过。费用、材料、合同与服务语言因房源及机构而异，请向中介、管理公司和主管窗口确认。商业平台是各公司的官方服务，不是政府推荐。',
  checked:'资料核查：2026-12-08 · 译文为辅助说明，非官方认证译文。',
  steps:[
   ['确定预算与条件','确定入住时间、地区、通学距离、房型及可承担的每月总费用；计入管理费、水电燃气、网络和通勤费。向学校咨询宿舍及住房支援。'],
   ['搜索与询问','使用 SUUMO、アットホーム或 LIFULL HOME’S 比较房源。向刊登中介确认空房、外国人或留学生申请条件、所需语言支持及是否可在入境前办理。'],
   ['预约看房（内見）','核对实际房间、采光、噪声、水压、空调、网络接入、交通与周边环境；确认垃圾规则和灾害风险。不方便到场时，询问能否线上看房。'],
   ['提交申请与材料','按要求准备在留卡、护照、在学或录取证明、收入或生活费来源等材料。询问连带保证人、保证公司及紧急联系人的要求；它们的责任并不相同。'],
   ['接受入居审查','房东和保证公司可能分别审查，并要求补充材料。审查所需时间和结果各不相同；申请或审查通过不等于合同已成立。'],
   ['逐项核对费用','索取书面明细：租金、管理费、押金、礼金、中介费、保证费、保险、换锁及其他费用。确认哪些是必需、何时支付、取消申请时如何处理，勿只比较月租。'],
   ['理解说明后签约','签署前听取重要事项说明；确认普通租赁与定期租赁的区别、租期、续约、同住限制、提前解约、退租通知、修复与清扫费用。请对方解释不懂的内容，保存合同。'],
   ['付款、领钥匙与入住','核实收款方和合同金额，保留付款凭据。入住时拍照记录原有损坏并通知管理公司；确认钥匙、设备说明、紧急联系窗口和各项设施开通时间。'],
   ['办理生活手续','按入住日联系电力、燃气、自来水及网络服务；燃气开通可能需到场。按个人情况办理迁出、迁入或住址申报，并更新学校、银行等地址。'],
   ['居住、续约与退租','按时支付费用并遵守垃圾、噪声等规定。续约前核对费用；退租按合同提前通知，安排设施停用、清扫、验房及还钥匙，核对押金和修复费用结算。']
  ],
  descriptions:['按地区、沿线及条件比较租赁房源；空房和申请条件请与刊登中介确认。','查询租赁房源及中介公司；通过官方介绍页选择适用的 App。','按预算、地区、通勤等条件找房；联系刊登中介确认具体条件。','国土交通省面向外国人的租房资料，包含多语言指南、检查表与合同样本。'],
  tools:['租房初期费用计算器','住房准备','租赁合同','搬家手续']
 },
 'zh-Hant': {
  title:'在日本租屋：從找房到退租', intro:'依序確認預算、看房、契約與入住安排。先了解學校宿舍等選擇，再比較民間出租住宅。',
  flow:'租屋完整流程', resources:'找房 App 與官方資料', related:'相關手續與工具', source:'資料來源', open:'官方入口', apps:'App 下載說明',
  note:'一般準備指南，不保證通過入住審查。費用、文件、契約與服務語言因房源及機構而異，請向仲介、管理公司和主管窗口確認。商業平台是各公司的官方服務，並非政府推薦。',
  checked:'資料核查：2026-12-08 · 譯文為輔助說明，非官方認證譯文。',
  steps:[
   ['確定預算與條件','確定入住時間、地區、通學距離、格局及可負擔的每月總費用；計入管理費、水電瓦斯、網路及交通費。向學校詢問宿舍與居住支援。'],
   ['搜尋與詢問','使用 SUUMO、アットホーム或 LIFULL HOME’S 比較房源。向刊登仲介確認空房、外國人或留學生申請條件、語言支援及能否在入境前辦理。'],
   ['預約看房（内見）','查看實際房間、採光、噪音、水壓、空調、網路、交通及周邊環境；確認垃圾規定與災害風險。無法到場時，詢問能否線上看房。'],
   ['提出申請與文件','依要求準備在留卡、護照、在學或錄取證明、收入或生活費來源等文件。詢問連帶保證人、保證公司及緊急聯絡人的要求；三者責任不同。'],
   ['接受入住審查','房東與保證公司可能分別審查並要求補件。所需時間與結果各有不同；提出申請或通過審查不代表契約已成立。'],
   ['逐項確認費用','索取書面明細：租金、管理費、押金、禮金、仲介費、保證費、保險、換鎖等。確認必要項目、付款時間與取消申請的處理方式，勿只比較月租。'],
   ['理解說明後簽約','簽署前聽取重要事項說明；確認普通租賃與定期租賃的差異、租期、續約、同住限制、提前解約、退租通知、修復與清潔費用。請對方解釋不懂之處，保存契約。'],
   ['付款、領鑰匙與入住','核實收款方與契約金額並保存付款證明。入住時拍照記錄原有損壞並通知管理公司；確認鑰匙、設備說明、緊急聯絡方式及設施啟用時間。'],
   ['辦理生活手續','依入住日聯絡電力、瓦斯、自來水與網路服務；瓦斯啟用可能需要到場。依情況辦理遷出、遷入或住址申報，並更新學校、銀行等地址。'],
   ['居住、續約與退租','按時繳費並遵守垃圾、噪音等規定。續約前確認費用；退租依契約提前通知，安排設施停用、清潔、驗屋及還鑰匙，核對押金與修復費用結算。']
  ],
  descriptions:['依地區、沿線及條件比較出租物件；空房與申請條件請向刊登仲介確認。','查詢出租物件與仲介公司；透過官方介紹頁選擇適合的 App。','依預算、地區、通勤等條件找房；聯絡刊登仲介確認具體條件。','國土交通省提供外國人的租屋資料，包含多語指南、檢查表與契約範本。'],
  tools:['租屋初期費用計算器','住房準備','租賃契約','搬家手續']
 },
 ja: {
  title:'日本での部屋探しと賃貸の手続き', intro:'予算づくりから内見、契約、入居、退去まで。学校の寮なども確認しながら、自分に合う住まいを探しましょう。',
  flow:'部屋探しから退去まで', resources:'部屋探しのアプリ・公式情報', related:'関連する手続き・ツール', source:'参照資料', open:'公式サイト', apps:'アプリの案内',
  note:'一般的な準備の案内であり、入居審査の通過を保証するものではありません。費用・書類・契約条件・対応言語は物件や窓口によって異なります。仲介会社・管理会社・担当窓口で確認してください。民間サービスの掲載は政府の推奨を意味しません。',
  checked:'資料確認：2026-12-08 · 翻訳は理解を補助するもので、公的な認証翻訳ではありません。',
  steps:[
   ['予算と希望条件を整理する','入居日、地域、通学時間、間取り、毎月の総予算を決めます。管理費・光熱水費・通信費・交通費も含め、学校の寮や住居支援も相談しましょう。'],
   ['物件を探して問い合わせる','SUUMO、アットホーム、LIFULL HOME’Sなどで比較します。掲載会社に空室、外国人・留学生の申込条件、言語対応、来日前の手続き可否を確認します。'],
   ['内見する','部屋の状態、日当たり、騒音、水圧、空調、ネット環境、交通や周辺を確認します。ごみのルールや災害リスクも調べ、訪問できない場合はオンライン内見を相談します。'],
   ['申し込みと必要書類の準備','指定された在留カード・パスポート・在学や合格の証明・収入や生活費の資料などを用意します。連帯保証人、保証会社、緊急連絡先の条件を確認します。それぞれ責任が異なります。'],
   ['入居審査を受ける','貸主と保証会社が別々に審査し、追加資料が必要な場合もあります。期間や結果は物件ごとに異なります。申し込みや審査通過だけで契約成立とは限りません。'],
   ['費用の明細を確認する','家賃、管理費、敷金、礼金、仲介手数料、保証料、保険料、鍵交換などの見積書を確認します。必須か任意か、支払時期、申込取消時の扱いを聞き、家賃だけで比較しないようにします。'],
   ['説明を理解して契約する','署名前に重要事項説明を受けます。普通借家と定期借家の違い、期間、更新、同居制限、中途解約、解約予告、原状回復・清掃費を確認し、不明点を質問して契約書を保管します。'],
   ['支払い・鍵の受け取り・入居','支払先と契約金額を確認し、記録を残します。入居時は既存の傷や不具合を撮影して管理会社に伝え、鍵、設備説明、緊急連絡先、ライフラインの開始日を確認します。'],
   ['生活に必要な手続きをする','電気・ガス・水道・ネットの開始を入居日に合わせて申し込みます。ガスは立会いが必要な場合があります。状況に応じて転出・転入や住居地の届出を行い、学校や銀行などの住所も変更します。'],
   ['入居中・更新・退去','期日までに支払い、ごみ・騒音などのルールを守ります。更新費用を確認し、退去時は契約に従い事前連絡、設備の停止、清掃、立会い、鍵返却を行い、敷金と原状回復費の精算内容を確認します。']
  ],
  descriptions:['地域・沿線・条件から賃貸物件を比較。空室や申込条件は掲載会社へ確認してください。','賃貸物件や不動産会社を検索。アプリは公式案内から選んでください。','予算・地域・通勤時間などで検索。詳しい条件は掲載会社へ確認してください。','国土交通省の外国人向け資料。多言語ガイド、チェックシート、契約書の見本を確認できます。'],
  tools:['賃貸初期費用の計算','住まいの準備','賃貸契約','引っ越しの手続き']
 },
 en: {
  title:'Renting in Japan, from search to move-out', intro:'Plan your budget, view properties and understand the contract before moving in. Ask your school about dormitories and housing support too.',
  flow:'The rental process', resources:'Housing apps and official resources', related:'Related guides and tools', source:'Sources', open:'Official website', apps:'App information',
  note:'General preparation guidance; approval is not guaranteed. Documents, fees, contracts and language support vary. Confirm with the agent, property manager and responsible office. Commercial services are their providers’ official services, not government endorsements.',
  checked:'Sources checked: 2026-12-08 · Translations support understanding and are not officially certified.',
  steps:[
   ['Set your budget and priorities','Choose a move-in date, area, commute and layout. Budget for the total monthly cost, including management fees, utilities, internet and transport. Ask your school about dormitories and housing support.'],
   ['Search and contact agents','Compare listings on SUUMO, At Home and LIFULL HOME’S. Ask the listing agent about availability, international-student eligibility, language support and whether you can apply before arriving in Japan.'],
   ['View the property','Check its condition, light, noise, water pressure, air conditioning, internet, transport and neighborhood. Check waste rules and disaster risks. Ask about an online viewing if you cannot visit.'],
   ['Apply and prepare documents','Provide the documents requested, such as your residence card, passport, enrollment or admission certificate and evidence of income or living funds. Ask about a joint guarantor, guarantee company and emergency contact: their responsibilities differ.'],
   ['Wait for screening','The landlord and guarantee company may screen separately or request more documents. Timing and outcomes vary. An application or successful screening alone does not necessarily mean a contract has been concluded.'],
   ['Review every cost','Request a written breakdown of rent, management fees, deposit, key money, agency fees, guarantee fees, insurance, lock changes and extras. Ask what is required, when to pay and what happens if you cancel the application.'],
   ['Understand the terms before signing','Receive the explanation of important matters. Check ordinary versus fixed-term leases, duration, renewal, occupancy limits, early termination, notice, restoration and cleaning charges. Ask about unclear terms and keep the contract.'],
   ['Pay, collect keys and move in','Verify the payee and contractual amount and keep receipts. Photograph existing damage and notify the manager. Confirm keys, equipment instructions, emergency contacts and service start dates.'],
   ['Arrange utilities and address procedures','Arrange electricity, gas, water and internet for your move-in date; gas activation may require your presence. Complete applicable moving-out, moving-in or residence-address notifications and update your school and bank.'],
   ['Live, renew and move out','Pay on time and follow waste and noise rules. Check renewal charges. When leaving, give contractual notice, stop services, clean, arrange inspection, return keys and review the deposit and restoration settlement.']
  ],
  descriptions:['Compare rentals by area, railway and conditions. Confirm availability and eligibility with the listing agent.','Find rentals and real estate agencies. Select apps through the official information page.','Search by budget, location and commute. Confirm specific conditions with the listing agent.','MLIT resources for foreign residents: multilingual guidance, checklists and sample contracts.'],
  tools:['Initial rental cost calculator','Housing preparation','Rental contracts','Moving procedures']
 },
 ko: {
  title:'일본 집 구하기부터 퇴거까지', intro:'예산, 집 구경, 계약과 입주 준비를 순서대로 확인하세요. 학교 기숙사와 주거 지원도 알아보세요.',
  flow:'집을 빌리는 전체 과정', resources:'집 찾기 앱과 공식 자료', related:'관련 절차와 도구', source:'참고 자료', open:'공식 사이트', apps:'앱 안내',
  note:'일반적인 준비 안내이며 입주 심사 통과를 보장하지 않습니다. 서류·비용·계약·지원 언어는 집과 기관에 따라 다릅니다. 중개사·관리회사·담당 창구에 확인하세요. 민간 서비스는 각 회사의 공식 서비스이며 정부 추천을 뜻하지 않습니다.',
  checked:'자료 확인: 2026-12-08 · 번역은 이해를 돕기 위한 것이며 공식 인증 번역이 아닙니다.',
  steps:[
   ['예산과 조건 정하기','입주일, 지역, 통학 시간, 구조와 매월 총예산을 정하세요. 관리비·공과금·인터넷·교통비도 포함하고 학교에 기숙사와 주거 지원을 문의하세요.'],
   ['검색하고 문의하기','SUUMO, アットホーム, LIFULL HOME’S에서 비교하세요. 게재 중개사에 공실, 외국인·유학생 신청 조건, 언어 지원, 입국 전 신청 가능 여부를 확인하세요.'],
   ['집 구경하기（内見）','집 상태, 채광, 소음, 수압, 냉난방, 인터넷, 교통과 주변을 살펴보세요. 쓰레기 규칙과 재해 위험도 확인하고 방문이 어려우면 온라인 내견을 문의하세요.'],
   ['신청과 서류 준비','요구받은 재류카드·여권·재학 또는 합격 증명·소득이나 생활비 증빙 등을 준비하세요. 연대보증인, 보증회사, 긴급연락처의 조건을 물어보세요. 각각 책임이 다릅니다.'],
   ['입주 심사 받기','집주인과 보증회사가 별도로 심사하거나 추가 서류를 요청할 수 있습니다. 기간과 결과는 다르며 신청이나 심사 통과만으로 계약이 성립한 것은 아닐 수 있습니다.'],
   ['비용 명세 확인','월세·관리비·보증금·사례금·중개수수료·보증료·보험·열쇠 교체 등의 서면 견적을 받으세요. 필수 여부, 납부 시점, 신청 취소 시 처리 방법을 확인하세요.'],
   ['설명을 이해한 뒤 계약','서명 전에 중요사항 설명을 들으세요. 일반·정기 임대차의 차이, 기간, 갱신, 동거 제한, 중도해지, 퇴거 통지, 원상복구·청소비를 확인하고 모르는 부분은 질문한 뒤 계약서를 보관하세요.'],
   ['납부·열쇠 수령·입주','수취인과 계약 금액을 확인하고 납부 증빙을 보관하세요. 기존 손상을 촬영해 관리회사에 알리고 열쇠, 설비 안내, 긴급연락처와 서비스 개시일을 확인하세요.'],
   ['공과금과 주소 절차','입주일에 맞춰 전기·가스·수도·인터넷을 신청하세요. 가스 개통에는 입회가 필요할 수 있습니다. 해당되는 전출·전입 또는 거주지 신고를 하고 학교·은행 등의 주소도 변경하세요.'],
   ['거주·갱신·퇴거','제때 납부하고 쓰레기·소음 규칙을 지키세요. 갱신 비용을 확인하고 퇴거 시 계약에 따른 사전 통지, 서비스 중지, 청소, 점검, 열쇠 반납을 진행한 뒤 보증금·원상복구비 정산을 확인하세요.']
  ],
  descriptions:['지역·노선·조건별 임대 주택 비교. 공실과 신청 조건은 게재 중개사에 확인하세요.','임대 주택과 중개회사 검색. 공식 안내 페이지에서 앱을 선택하세요.','예산·지역·통근 시간 등으로 검색. 구체적 조건은 중개사에 확인하세요.','국토교통성 외국인 주거 자료: 다국어 안내, 확인표와 계약서 견본.'],
  tools:['임대 초기비용 계산','주거 준비','임대차 계약','이사 절차']
 },
 vi: {
  title:'Thuê nhà tại Nhật: từ tìm nhà đến trả nhà', intro:'Lần lượt chuẩn bị ngân sách, xem nhà, hợp đồng và chuyển vào. Hỏi trường về ký túc xá và hỗ trợ nhà ở trước khi so sánh nhà thuê tư nhân.',
  flow:'Quy trình thuê nhà', resources:'Ứng dụng tìm nhà và nguồn chính thức', related:'Thủ tục và công cụ liên quan', source:'Nguồn tham khảo', open:'Trang chính thức', apps:'Thông tin ứng dụng',
  note:'Hướng dẫn chuẩn bị chung, không bảo đảm được duyệt thuê. Hồ sơ, phí, hợp đồng và ngôn ngữ hỗ trợ tùy nơi. Xác nhận với môi giới, đơn vị quản lý và cơ quan phụ trách. Dịch vụ thương mại là dịch vụ chính thức của nhà cung cấp, không phải khuyến nghị của chính phủ.',
  checked:'Kiểm tra nguồn: 2026-12-08 · Bản dịch hỗ trợ hiểu nội dung, không phải bản dịch được chứng nhận chính thức.',
  steps:[
   ['Xác định ngân sách và nhu cầu','Chọn ngày vào ở, khu vực, thời gian đến trường, kiểu phòng và tổng chi phí mỗi tháng. Tính cả phí quản lý, điện nước gas, internet và đi lại. Hỏi trường về ký túc xá và hỗ trợ nhà ở.'],
   ['Tìm kiếm và hỏi môi giới','So sánh trên SUUMO, アットホーム và LIFULL HOME’S. Hỏi bên đăng tin về phòng trống, điều kiện cho người nước ngoài hoặc du học sinh, hỗ trợ ngôn ngữ và khả năng đăng ký trước khi đến Nhật.'],
   ['Đi xem nhà（内見）','Kiểm tra hiện trạng, ánh sáng, tiếng ồn, áp lực nước, điều hòa, internet, giao thông và khu vực xung quanh. Tìm hiểu quy định rác và rủi ro thiên tai; hỏi xem trực tuyến nếu không thể đến.'],
   ['Nộp đơn và chuẩn bị hồ sơ','Chuẩn bị giấy tờ được yêu cầu như thẻ cư trú, hộ chiếu, giấy đang học hoặc trúng tuyển và chứng minh thu nhập hay sinh hoạt phí. Hỏi về người bảo lãnh liên đới, công ty bảo lãnh và liên hệ khẩn cấp; trách nhiệm của họ khác nhau.'],
   ['Chờ xét duyệt','Chủ nhà và công ty bảo lãnh có thể xét riêng hoặc yêu cầu bổ sung hồ sơ. Thời gian và kết quả khác nhau. Nộp đơn hay được duyệt không nhất thiết có nghĩa hợp đồng đã được giao kết.'],
   ['Kiểm tra từng khoản phí','Xin bảng kê bằng văn bản về tiền thuê, quản lý, cọc, lễ, môi giới, bảo lãnh, bảo hiểm, đổi khóa và khoản khác. Hỏi khoản nào bắt buộc, thời điểm trả và cách xử lý khi hủy đơn.'],
   ['Hiểu điều khoản trước khi ký','Nghe giải thích các nội dung quan trọng. Xác nhận hợp đồng thông thường hay có thời hạn cố định, thời hạn, gia hạn, người ở cùng, chấm dứt sớm, báo trả nhà, sửa chữa và vệ sinh. Hỏi chỗ chưa rõ và giữ hợp đồng.'],
   ['Thanh toán, nhận khóa, chuyển vào','Xác minh người nhận tiền và số tiền theo hợp đồng, giữ chứng từ. Chụp hư hỏng có sẵn rồi báo quản lý. Xác nhận khóa, hướng dẫn thiết bị, liên hệ khẩn cấp và ngày bắt đầu dịch vụ.'],
   ['Đăng ký dịch vụ và địa chỉ','Đăng ký điện, gas, nước, internet theo ngày chuyển vào; mở gas có thể cần có mặt. Làm khai báo chuyển đi, chuyển đến hoặc địa chỉ cư trú phù hợp và cập nhật địa chỉ tại trường, ngân hàng.'],
   ['Sinh sống, gia hạn và trả nhà','Trả phí đúng hạn, tuân thủ quy định rác và tiếng ồn. Kiểm tra phí gia hạn. Khi rời đi, báo trước theo hợp đồng, ngừng dịch vụ, dọn dẹp, kiểm tra phòng, trả khóa và đối chiếu quyết toán tiền cọc, sửa chữa.']
  ],
  descriptions:['So sánh nhà thuê theo khu vực, tuyến tàu và điều kiện. Hỏi bên đăng tin về phòng trống và điều kiện đăng ký.','Tìm nhà thuê và công ty môi giới. Chọn ứng dụng từ trang giới thiệu chính thức.','Tìm theo ngân sách, vị trí và thời gian đi lại. Xác nhận điều kiện với môi giới.','Tài liệu MLIT cho người nước ngoài: hướng dẫn đa ngôn ngữ, bảng kiểm và hợp đồng mẫu.'],
  tools:['Tính chi phí thuê ban đầu','Chuẩn bị nhà ở','Hợp đồng thuê','Thủ tục chuyển nhà']
 },
 my: {
  title:'ဂျပန်တွင် အိမ်ရှာခြင်းမှ ပြောင်းထွက်ခြင်းအထိ', intro:'ဘတ်ဂျက်၊ အခန်းကြည့်ခြင်း၊ စာချုပ်နှင့် ပြောင်းဝင်ရန် အဆင့်လိုက် ပြင်ဆင်ပါ။ ပုဂ္ဂလိကအိမ်များ မနှိုင်းယှဉ်မီ ကျောင်းအဆောင်နှင့် အိမ်ရာအကူအညီကို မေးပါ။',
  flow:'အိမ်ငှားရန် လုပ်ဆောင်ရမည့်အဆင့်များ', resources:'အိမ်ရှာ App နှင့် တရားဝင်ရင်းမြစ်များ', related:'ဆက်စပ်လုပ်ထုံးနှင့် ကိရိယာများ', source:'ကိုးကားရင်းမြစ်များ', open:'တရားဝင်ဝက်ဘ်ဆိုက်', apps:'App အချက်အလက်',
  note:'အထွေထွေပြင်ဆင်ရေးလမ်းညွှန်ဖြစ်ပြီး အိမ်ငှားခွင့်စိစစ်မှုအောင်မြင်မည်ဟု အာမမခံပါ။ စာရွက်၊ အခ၊ စာချုပ်နှင့် ဘာသာစကားအကူအညီသည် နေရာအလိုက်ကွာသည်။ အကျိုးဆောင်၊ စီမံခန့်ခွဲသူနှင့် တာဝန်ရှိဌာနတွင် စစ်ပါ။ ပုဂ္ဂလိကဝန်ဆောင်မှုများသည် သက်ဆိုင်ရာကုမ္ပဏီ၏ တရားဝင်ဝန်ဆောင်မှုဖြစ်ပြီး အစိုးရထောက်ခံမှု မဟုတ်ပါ။',
  checked:'ရင်းမြစ်စစ်ဆေးရက်: 2026-12-08 · ဘာသာပြန်သည် နားလည်ရန်အကူအညီသာဖြစ်ပြီး တရားဝင်အသိအမှတ်ပြု ဘာသာပြန် မဟုတ်ပါ။',
  steps:[
   ['ဘတ်ဂျက်နှင့် လိုအပ်ချက်သတ်မှတ်ပါ','ပြောင်းဝင်ရက်၊ ဒေသ၊ ကျောင်းသွားချိန်၊ အခန်းပုံစံနှင့် လစဉ်စုစုပေါင်းကုန်ကျစရိတ်ကို သတ်မှတ်ပါ။ စီမံခန့်ခွဲခ၊ မီးရေဓာတ်ငွေ့၊ အင်တာနက်နှင့် ခရီးစရိတ်ပါ ထည့်ပါ။ ကျောင်းအဆောင်နှင့် အိမ်ရာအကူအညီ မေးပါ။'],
   ['အိမ်ရှာ၍ ဆက်သွယ်ပါ','SUUMO၊ アットホーム နှင့် LIFULL HOME’S တွင် နှိုင်းယှဉ်ပါ။ ကြော်ငြာတင်အကျိုးဆောင်ထံ အခန်းလွတ်၊ နိုင်ငံခြားသား/ကျောင်းသား လျှောက်ခွင့်၊ ဘာသာစကားအကူအညီနှင့် ဂျပန်မရောက်မီ လျှောက်နိုင်မှု မေးပါ။'],
   ['အခန်းကြည့်ပါ（内見）','အခန်းအခြေအနေ၊ နေရောင်၊ ဆူညံသံ၊ ရေဖိအား၊ လေအေးပေးစက်၊ အင်တာနက်၊ သွားလာရေးနှင့် ပတ်ဝန်းကျင် စစ်ပါ။ အမှိုက်စည်းကမ်းနှင့် ဘေးအန္တရာယ်ကို စစ်၍ ကိုယ်တိုင်မသွားနိုင်လျှင် အွန်လိုင်းကြည့်နိုင်မလား မေးပါ။'],
   ['လျှောက်လွှာနှင့် စာရွက်ပြင်ပါ','တောင်းထားသည့် နေထိုင်ခွင့်ကတ်၊ နိုင်ငံကူးလက်မှတ်၊ ကျောင်းတက်/ဝင်ခွင့်ထောက်ခံစာ၊ ဝင်ငွေ သို့မဟုတ် နေထိုင်စရိတ်ရင်းမြစ် အထောက်အထားတို့ ပြင်ပါ။ ပူးတွဲအာမခံသူ၊ အာမခံကုမ္ပဏီ၊ အရေးပေါ်ဆက်သွယ်သူတို့၏ လိုအပ်ချက် မေးပါ။ တာဝန်ချင်း မတူပါ။'],
   ['စိစစ်မှုကို စောင့်ပါ','အိမ်ရှင်နှင့် အာမခံကုမ္ပဏီက သီးခြားစိစစ်နိုင်ပြီး ထပ်ဆောင်းစာရွက် တောင်းနိုင်သည်။ ကြာချိန်နှင့် ရလဒ် ကွာနိုင်သည်။ လျှောက်ထားခြင်း သို့မဟုတ် စိစစ်မှုအောင်ခြင်းတစ်ခုတည်းဖြင့် စာချုပ်ချုပ်ပြီးဟု မဆိုနိုင်ပါ။'],
   ['အခများကို တစ်ခုချင်းစစ်ပါ','အိမ်လခ၊ စီမံခန့်ခွဲခ၊ စပေါ်ငွေ၊ ကျေးဇူးတင်ငွေ၊ အကျိုးဆောင်ခ၊ အာမခံကြေး၊ အာမခံဝန်ဆောင်မှုခ၊ သော့လဲခ စသည့် စာဖြင့်ခန့်မှန်းစာရင်း တောင်းပါ။ မဖြစ်မနေကျသင့်မှု၊ ပေးရက်နှင့် လျှောက်လွှာပယ်ဖျက်လျှင် လုပ်ဆောင်ပုံ မေးပါ။'],
   ['နားလည်ပြီးမှ လက်မှတ်ထိုးပါ','လက်မှတ်မထိုးမီ အရေးကြီးအချက်ရှင်းလင်းချက်ကို နားထောင်ပါ။ ပုံမှန်နှင့် သတ်မှတ်ကာလစာချုပ် ကွာခြားချက်၊ သက်တမ်း၊ သက်တမ်းတိုး၊ အတူနေသူကန့်သတ်ချက်၊ စောစီးစွာဖျက်သိမ်းမှု၊ ကြိုတင်အသိပေးမှု၊ ပြုပြင်/သန့်ရှင်းခ စစ်ပါ။ မရှင်းသည်ကိုမေး၍ စာချုပ်သိမ်းပါ။'],
   ['ငွေပေး၊ သော့ယူ၊ ပြောင်းဝင်ပါ','ငွေလက်ခံသူနှင့် စာချုပ်ပမာဏကို စစ်၍ ငွေပေးအထောက်အထား သိမ်းပါ။ ရှိပြီးသားပျက်စီးမှုကို ဓာတ်ပုံရိုက်၍ စီမံခန့်ခွဲသူထံ အကြောင်းကြားပါ။ သော့၊ ပစ္စည်းအသုံးပြုနည်း၊ အရေးပေါ်ဆက်သွယ်မှုနှင့် ဝန်ဆောင်မှုစရက် စစ်ပါ။'],
   ['ဝန်ဆောင်မှုနှင့် လိပ်စာလုပ်ထုံး','ပြောင်းဝင်ရက်အတွက် မီး၊ ဓာတ်ငွေ့၊ ရေနှင့် အင်တာနက် လျှောက်ပါ။ ဓာတ်ငွေ့ဖွင့်ရာတွင် ကိုယ်တိုင်ရှိနေရနိုင်သည်။ သက်ဆိုင်ရာ ပြောင်းထွက်/ပြောင်းဝင် သို့မဟုတ် နေထိုင်လိပ်စာအကြောင်းကြားစာလုပ်၍ ကျောင်းနှင့် ဘဏ်လိပ်စာလည်း ပြောင်းပါ။'],
   ['နေထိုင်၊ သက်တမ်းတိုး၊ ပြောင်းထွက်','အချိန်မီငွေပေး၍ အမှိုက်နှင့် ဆူညံသံစည်းကမ်း လိုက်နာပါ။ သက်တမ်းတိုးခ စစ်ပါ။ ထွက်ချိန်တွင် စာချုပ်အတိုင်း ကြိုတင်အသိပေး၊ ဝန်ဆောင်မှုရပ်၊ သန့်ရှင်း၊ အခန်းစစ်၊ သော့ပြန်အပ်၍ စပေါ်ငွေနှင့် ပြုပြင်ခရှင်းတမ်းကို စစ်ပါ။']
  ],
  descriptions:['ဒေသ၊ ရထားလမ်းနှင့် သတ်မှတ်ချက်ဖြင့် အိမ်ငှားရှာပါ။ အခန်းလွတ်နှင့် လျှောက်ခွင့်ကို ကြော်ငြာတင်သူထံ စစ်ပါ။','အိမ်ငှားနှင့် အကျိုးဆောင်ကို ရှာပါ။ App ကို တရားဝင်မိတ်ဆက်စာမျက်နှာမှ ရွေးပါ။','ဘတ်ဂျက်၊ တည်နေရာနှင့် သွားလာချိန်ဖြင့် ရှာပါ။ အသေးစိတ်ကို အကျိုးဆောင်ထံ စစ်ပါ။','နိုင်ငံခြားသားအတွက် MLIT ၏ ဘာသာစကားစုံလမ်းညွှန်၊ စစ်ဆေးစာရင်းနှင့် စာချုပ်နမူနာများ။'],
  tools:['အစပိုင်းအိမ်ငှားကုန်ကျစရိတ်တွက်ရန်','အိမ်ရာပြင်ဆင်မှု','အိမ်ငှားစာချုပ်','အိမ်ပြောင်းလုပ်ထုံး']
 }
};
const HOUSING_RESOURCES = [
 {name:'SUUMO',url:'https://suumo.jp/chintai/',app:'https://suumo.jp/edit/smart_app/index.html',type:'App / Web'},
 {name:'アットホーム',url:'https://www.athome.co.jp/chintai/',app:'https://www.athome.co.jp/corporate/service/customer/',type:'App / Web'},
 {name:"LIFULL HOME'S",url:'https://www.homes.co.jp/chintai/',app:'https://www.homes.co.jp/chintai/',type:'App / Web'},
 {name:'国土交通省・部屋探しのガイドブック',url:'https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html',type:'Web'}
];
function housingCopy(){return HOUSING_COPY[activeLocale()]||HOUSING_COPY.en;}
function housingIndex(){return [...localizedIndex(),...careerEntries(),housingEntry()].map(row=>{if(row.kind==='app'){const i=HOUSING_RESOURCES.findIndex(r=>r.name===row.id);if(i>=0)row.hay+=' '+Object.values(HOUSING_COPY).map(c=>c.descriptions[i]).join(' ')+' '+['suumo スーモ','athome at home アットホーム','lifull homes ホームズ','MLIT 国土交通省'][i];}return row;});}
TEXT_MAP.set('住房与生活',['Housing & living','주거·생활','Nhà ở và sinh hoạt','အိမ်ရာနှင့် နေထိုင်မှု']);
TEXT_MAP.set('住房指南',['Housing guide','주거 안내','Hướng dẫn nhà ở','အိမ်ရာလမ်းညွှန်']);
for(const [i,r] of HOUSING_RESOURCES.entries()){
 LIFE_APPS.push(['住房与生活','住まい・生活',r.name,r.type,HOUSING_COPY.zh.descriptions[i],HOUSING_COPY.ja.descriptions[i],r.url]);
 APP_TRANSLATIONS.push(['en','ko','vi','my'].map(l=>HOUSING_COPY[l].descriptions[i]));
}
function housingEntry(){return {key:'housing:housing-guide',id:'housing-guide',kind:'housing',z:HOUSING_COPY.zh.title,j:HOUSING_COPY.ja.title,zdesc:HOUSING_COPY.zh.intro,jdesc:HOUSING_COPY.ja.intro,hay:Object.values(HOUSING_COPY).flatMap(c=>[c.title,c.intro,...c.steps.flat()]).concat(HOUSING_RESOURCES.map(r=>r.name),['athome','ホームズ','スーモ','租房 租屋']).join(' ')};}
function housingCard(){const c=housingCopy(),a=el('a','career-entry housing-entry');a.href='#housing-guide';a.append(d2Icon('housing'));const copy=el('div');copy.append(el('strong','',c.title),el('span','',c.intro));a.append(copy);return a;}
function housingResourceGrid(){const c=housingCopy(),grid=el('div','career-app-grid');for(const [i,r] of HOUSING_RESOURCES.entries()){const card=el('article','career-app');const title=el('h3','',r.name);title.lang='ja';card.append(el('small','',r.type),title,el('p','',c.descriptions[i]),link(r.url,c.open,'guide-link'),bookmarkButton('app:'+r.name));if(r.app&&r.app!==r.url)card.append(link(r.app,c.apps,'guide-link housing-app-link'));grid.append(card);}return grid;}
function renderHousing(){if(page!=='housing-guide')return;const c=housingCopy(),root=$('housing-page'),header=el('div','inner-hero housing-hero'),copy=el('div','inner-hero-copy');copy.append(el('h1','',c.title),el('p','',c.intro));header.append(d2Icon('housing'),copy,bookmarkButton('housing:housing-guide'));
 const content=el('div','housing-layout'),article=el('section','career-section housing-flow'),ol=el('ol','housing-steps');article.append(el('h2','',c.flow));for(const [title,text] of c.steps){const li=el('li');li.append(el('h3','',title),el('p','',text));ol.append(li);}article.append(ol);
 const side=el('aside','housing-aside'),note=el('section','career-section');note.append(el('p','',c.note),el('p','muted',c.checked));const related=el('section','career-section');related.append(el('h2','',c.related));for(const [i,id] of ['rent','housing','rentcontract','moving'].entries()){const a=el('a','resource',c.tools[i]);a.href=i?'#guide':'#tools';a.onclick=e=>{e.preventDefault();if(i)d2OpenTask(id);else{toolState.tab='rent';navigate('tools');}};related.append(a);}side.append(note,related);content.append(article,side);
 const resources=el('section','career-section');resources.id='housing-resources';resources.append(el('h2','',c.resources),housingResourceGrid());const refs=el('section','career-section');refs.append(el('h2','',c.source));for(const [name,url] of [['国土交通省：外国人の民間賃貸住宅への円滑な入居',HOUSING_RESOURCES[3].url],['江戸川区：住む家のさがし方から住むまでの流れ','https://www.city.edogawa.tokyo.jp/foreign/joho/sumuie.html'],['国民生活センター：賃貸住宅入居時に気をつけたいポイント','https://www.kokusen.go.jp/c-edu/pdf/tr_be_rh_ja_lf.pdf']]){const a=link(url,name,'resource');a.lang='ja';refs.append(a);}root.replaceChildren(header,content,resources,refs);
}
