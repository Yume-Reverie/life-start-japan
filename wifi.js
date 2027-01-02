'use strict';

const Wifi = (() => {
  const labels = {
    enlarge:'放大显示|拡大表示|Enlarge|확대|Phóng to|ချဲ့ရန်',
    back:'返回列表|一覧に戻る|Back to list|목록으로|Về danh sách|စာရင်းသို့',
    known:'仅看已知 SSID|SSID掲載のみ|With SSID|SSID 있는 곳만|Có tên mạng|SSID ပါသောနေရာများ',
    visitor:'非官方 · 待确认|非公式・要確認|Unverified|비공식 · 확인 필요|Chưa xác nhận|အတည်မပြုရသေး',
    notes:'日文探店记录|訪問記録|Visitor report (JP)|일본어 방문기|Bài viết tiếng Nhật|ဂျပန်ဘာသာမှတ်တမ်း',
    showPair:'查看网名和密码|SSID・パスワードを表示|Show network & password|네트워크 및 비밀번호 보기|Xem tên mạng và mật khẩu|ကွန်ရက်အမည်နှင့် စကားဝှက်ကိုကြည့်ရန်',
    hidePair:'收起网名和密码|SSID・パスワードを隠す|Hide network & password|네트워크 및 비밀번호 숨기기|Ẩn tên mạng và mật khẩu|ကွန်ရက်အမည်နှင့် စကားဝှက်ကို ဝှက်ရန်',
    submitted:'来源网络未确认|ネット上の未確認情報|Unverified online listing|온라인 미확인 정보|Thông tin trên mạng chưa xác minh|အွန်လိုင်းမှ အတည်မပြုရသေးသော အချက်အလက်',
    verify:'名称和密码均未核实，请先向现场工作人员确认。|ネットワーク名とパスワードは未確認です。現地のスタッフにご確認ください。|Check both the network name and password with staff before use.|이름과 비밀번호는 확인되지 않았습니다. 현장 직원에게 확인하세요.|Hãy xác nhận tên mạng và mật khẩu với nhân viên trước khi dùng.|ကွန်ရက်အမည်နှင့် စကားဝှက်ကို ဝန်ထမ်းထံ အရင်မေးပါ။',
    title:'免费 Wi-Fi 查询|無料Wi-Fi検索|Find free Wi-Fi|무료 Wi-Fi 찾기|Tìm Wi-Fi miễn phí|အခမဲ့ Wi-Fi ရှာရန်',
    guide:'日本免费 Wi-Fi 指南|日本の無料Wi-Fiガイド|Free Wi-Fi in Japan|일본 무료 Wi-Fi 안내|Wi-Fi miễn phí ở Nhật|ဂျပန် အခမဲ့ Wi-Fi လမ်းညွှန်',
    search:'搜索地点、车站、店铺或网络名|場所・駅・店舗・SSIDで検索|Search places, stations, shops or SSIDs|장소, 역, 매장, 네트워크 검색|Tìm địa điểm, ga, cửa hàng, SSID|နေရာ၊ ဘူတာ၊ ဆိုင်၊ SSID ရှာပါ',
    clear:'清空搜索|検索をクリア|Clear search|검색 지우기|Xóa tìm kiếm|ဖျက်ရန်',
    reset:'显示全部|すべて表示|Show all|전체 보기|Xem tất cả|အားလုံးပြရန်',
    none:'没有匹配的地点|該当する場所がありません|No matching places|일치하는 장소 없음|Không có kết quả|မတွေ့ပါ',
    filter:'场所分类|場所の種類|Category|분류|Danh mục|အမျိုးအစား',
    all:'全部|すべて|All|전체|Tất cả|အားလုံး',
    transit:'交通枢纽|空港・鉄道|Transport|교통|Giao thông|သယ်ယူပို့ဆောင်ရေး',
    cafe:'咖啡茶饮|カフェ|Cafés|카페|Cà phê|ကော်ဖီဆိုင်',
    food:'餐饮连锁|飲食店|Restaurants|식당|Nhà hàng|စားသောက်ဆိုင်',
    shop:'超市便利店|スーパー・コンビニ|Groceries|마트·편의점|Siêu thị, tiện lợi|ကုန်စုံဆိုင်',
    spot:'商场与景点|商業・観光施設|Shopping & sights|쇼핑·관광|Mua sắm, du lịch|ဈေးနှင့်ခရီး',
    copy:'复制|コピー|Copy|복사|Sao chép|ကူးရန်',
    copied:'已复制|コピー済み|Copied|복사됨|Đã chép|ကူးပြီး',
    manual:'请长按或用键盘复制|長押ししてコピーしてください|Select and copy manually|길게 눌러 복사하세요|Nhấn giữ để sao chép|ဖိထားပြီး ကူးပါ',
    name:'网络名称|ネットワーク名|Network name|네트워크 이름|Tên mạng|ကွန်ရက်အမည်',
    listedPass:'密码|パスワード|Password|비밀번호|Mật khẩu|စကားဝှက်',
    password:'公开密码|公開パスワード|Public password|공개 비밀번호|Mật khẩu công khai|အများသုံး စကားဝှက်',
    source:'官方说明|公式案内|Official guide|공식 안내|Hướng dẫn chính thức|တရားဝင်လမ်းညွှန်',
    shopLink:'品牌官网|公式サイト|Brand website|브랜드 사이트|Trang của hãng|ကုမ္ပဏီဝက်ဘ်ဆိုက်',
    report:'停服报道|終了報道|Closure report|종료 보도|Tin ngừng dịch vụ|ရပ်ဆိုင်းသတင်း',
    close:'关闭|閉じる|Close|닫기|Đóng|ပိတ်ရန်',
    phrases:'日语询问卡|質問カード|Ask in Japanese|일본어 질문 카드|Hỏi bằng tiếng Nhật|ဂျပန်လိုမေးရန်',
    askWifi:'请问这里有免费 Wi-Fi 吗？|無料Wi-Fiの有無|Is there free Wi-Fi here?|무료 Wi-Fi가 있나요?|Ở đây có Wi-Fi miễn phí không?|အခမဲ့ Wi-Fi ရှိပါသလား။',
    askPass:'可以告诉我 Wi-Fi 密码吗？|パスワード|Could you tell me the Wi-Fi password?|Wi-Fi 비밀번호를 알려 주시겠어요?|Cho tôi xin mật khẩu Wi-Fi được không?|Wi-Fi စကားဝှက် ပြောပြပေးနိုင်မလား။',
    askName:'请问应该选哪个网络？|ネットワーク名|Which network should I choose?|어떤 네트워크를 선택하면 되나요?|Tôi nên chọn mạng nào?|ဘယ်ကွန်ရက် ရွေးရမလဲ။',
    safety:'连接与安全|接続と安全|Connection & safety|연결과 보안|Kết nối an toàn|လုံခြုံစွာ ချိတ်ဆက်ရန်',
    offline:'离线查询中|オフライン|Offline|오프라인|Ngoại tuyến|အော့ဖ်လိုင်း',
    offlineHow:'离线查询准备|オフライン利用の準備|Before going offline|오프라인 이용 준비|Chuẩn bị dùng ngoại tuyến|အော့ဖ်လိုင်း အသုံးပြုရန် ပြင်ဆင်ခြင်း',
    cached:'可离线查询|オフライン対応|Available offline|오프라인 사용 가능|Dùng được ngoại tuyến|အော့ဖ်လိုင်း သုံးနိုင်သည်',
    published:'公开密码|パスワード公開|Public password|공개 비밀번호|Có mật khẩu|အများသုံး စကားဝှက်',
    limited:'限部分门店|一部店舗|Selected stores|일부 매장|Một số cửa hàng|ဆိုင်အချို့',
    onSite:'现场确认|現地で確認|Check signs|현장 확인|Xem tại chỗ|ဆိုင်းဘုတ်ကြည့်ပါ',
    staff:'请先问店员|要確認|Ask staff|직원 문의|Hỏi nhân viên|ဝန်ထမ်းကိုမေးပါ',
    unavailable:'暂停服务|休止中|Suspended|일시 중단|Tạm dừng|ခေတ္တရပ်',
    old:'旧服务结束|旧サービス終了|Old service ended|기존 서비스 종료|Dịch vụ cũ đã ngừng|ဝန်ဆောင်မှုဟောင်း ရပ်ပြီး',
    signup:'注册受限|登録制限|Sign-up limited|가입 제한|Hạn chế đăng ký|မှတ်ပုံတင်မှု ကန့်သတ်',
    around:'限指定区域|対象エリアのみ|Marked areas only|지정 구역|Khu vực chỉ định|သတ်မှတ်နေရာသာ',
    local:'覆盖待确认|範囲未確認|Coverage unclear|범위 미확인|Chưa rõ vùng phủ|မသေချာပါ',
    tablePass:'桌贴密码|卓上シール|Check table|탁상 스티커|Xem trên bàn|စားပွဲတွင် ကြည့်ပါ',
    match:'匹配的是未确认的网络名称。|未確認のネットワーク名に一致しました。|The matching network name is unverified.|확인되지 않은 네트워크 이름과 일치합니다.|Tên mạng trùng khớp chưa được xác minh.|ကိုက်ညီသည့် ကွန်ရက်အမည်ကို အတည်မပြုရသေးပါ။'
  };
  const methods = {
    visitor:'日文博客记录了这家店当时可见的网络。连接前请向店员确认名称和免费范围。|訪問時に見えたSSIDの記録です。現在の名称と無料利用の範囲は店員にご確認ください。|A visitor reported this network. Confirm the current name and free access with staff.|방문자가 기록한 네트워크입니다. 연결 전 직원에게 이름과 무료 범위를 확인하세요.|Khách từng thấy mạng này. Hỏi nhân viên để xác nhận tên và phạm vi miễn phí.|ဧည့်သည်မှတ်တမ်းဖြစ်သည်။ အမည်နှင့် အခမဲ့သုံးခွင့်ကို ဝန်ထမ်းထံ အတည်ပြုပါ။',
    tokyo:'首次使用需按东京都官网说明设置 OpenRoaming。没有流量时，部分贴有标识的地点提供 START_TOKYO_Wi-Fi 用于设置。|初回は都の公式サイトでOpenRoamingを設定。通信環境がない場合は一部の設置場所でSTART_TOKYO_Wi-Fiを利用できます。|Set up OpenRoaming on the Tokyo government site. Some signed spots offer START_TOKYO_Wi-Fi for setup.|도쿄도 공식 사이트에서 OpenRoaming을 설정하세요. 일부 장소는 설정용 START_TOKYO_Wi-Fi를 제공합니다.|Cài OpenRoaming trên trang chính thức của Tokyo. Một số nơi có START_TOKYO_Wi-Fi để cài đặt.|တိုကျို၏ တရားဝင်ဆိုက်တွင် OpenRoaming ကို ပြင်ဆင်ပါ။ နေရာအချို့တွင် START_TOKYO_Wi-Fi ဖြင့် စတင်နိုင်သည်။',
    osaka:'大阪地铁、近铁、京阪和南海车站的 Osaka Free Wi-Fi 已于 2023 年 3 月底结束。站外设施另查。|大阪メトロ・近鉄・京阪・南海の駅でのOsaka Free Wi-Fiは2023年3月末に終了。駅以外の施設は別です。|Osaka Free Wi-Fi ended at Osaka Metro, Kintetsu, Keihan and Nankai stations in March 2023. Check other sites separately.|오사카 메트로·긴테쓰·게이한·난카이 역의 Osaka Free Wi-Fi는 2023년 3월 종료되었습니다.|Osaka Free Wi-Fi đã ngừng ở các ga Osaka Metro, Kintetsu, Keihan và Nankai từ cuối tháng 3/2023.|Osaka Metro၊ Kintetsu၊ Keihan နှင့် Nankai ဘူတာများတွင် Osaka Free Wi-Fi ကို ၂၀၂၃ မတ်လကုန်၌ ရပ်ထားပါသည်။',
    terms:'核对现场标识，选择网络，阅读并同意使用条款。|掲示と照合して接続し、規約を確認して同意します。|Check the sign, choose the network and accept the terms.|안내판을 확인하고 네트워크를 선택한 뒤 약관에 동의하세요.|Đối chiếu với biển báo, chọn mạng và đồng ý với điều khoản.|ဆိုင်းဘုတ်နှင့် တိုက်စစ်ပြီး ကွန်ရက်ရွေးကာ စည်းကမ်းချက်များကို သဘောတူပါ။',
    portal:'选择网络后，打开浏览器，按登录页提示连接。|接続後、ブラウザーの案内に従います。|Choose the network and follow the prompts in your browser.|네트워크 선택 후 브라우저의 안내에 따르세요.|Chọn mạng và làm theo hướng dẫn trên trình duyệt.|ကွန်ရက်ကို ရွေးပြီး ဘရောက်ဇာရှိ ညွှန်ကြားချက်အတိုင်း လုပ်ပါ။',
    desk:'JR 东日本旅行服务中心内提供 Wi-Fi。网络名请看柜台标识，站内其他区域可能不同。|JR東日本の旅行サービスセンター内で案内表示を確認してください。|Check the signs inside the JR EAST Travel Service Center. Coverage varies elsewhere in the station.|JR 동일본 여행 서비스 센터 안의 안내판을 확인하세요. 역의 다른 구역과 다를 수 있습니다.|Xem biển trong trung tâm dịch vụ du lịch JR East. Các khu vực khác của ga có thể dùng mạng khác.|JR East ခရီးသွားစင်တာရှိ ဆိုင်းဘုတ်ကို ကြည့်ပါ။ ဘူတာအခြားနေရာနှင့် ကွာနိုင်သည်။',
    central:'找新干线检票口或候车室的 JR-Central Wi-Fi 标识。用邮箱或社交账号登记。|新幹線改札・待合室のステッカーが目印です。メールまたはSNSで登録します。|Near marked Shinkansen gates or waiting rooms, register with email or a social account.|신칸센 개찰구나 대합실의 표시를 확인하고 이메일이나 SNS로 등록하세요.|Tìm biển gần cổng soát vé hoặc phòng chờ Shinkansen. Đăng ký qua email hoặc mạng xã hội.|ရှင်ကန်ဆန်ဂိတ် သို့မဟုတ် စောင့်ဆိုင်းခန်း၌ ဆိုင်းဘုတ်ကို စစ်ပြီး အီးမေးလ် သို့မဟုတ် လူမှုအကောင့်ဖြင့် မှတ်ပုံတင်ပါ။',
    metro:"东京 Metro 公告自 2026 年 7 月 1 日起暂停部分车站的免费 Wi-Fi，恢复情况请看站内通知。|2026年7月1日から一部の駅で休止。再開状況は駅でご確認ください。|Suspended at select stations from July 1, 2026. Check station notices for updates.|2026년 7월 1일부터 일부 역에서 중단. 재개 여부는 역에서 확인하세요.|Tạm ngừng ở một số ga từ 1/7/2026. Xem thông báo tại ga.|၂၀၂၆ ဇူလိုင် ၁ မှစ၍ ဘူတာအချို့တွင် ရပ်ဆိုင်းထားသည်။ ဘူတာတွင် စစ်ပါ။",
    star:"只在有对应标识的门店用浏览器登录。商场内的分店可能使用商场网络。|対応店でブラウザーからログイン。施設のWi-Fiを使う店舗もあります。|Sign in via browser at participating stores. Some use the building’s network.|표시된 매장에서 브라우저로 로그인하세요. 건물 네트워크를 쓰는 곳도 있습니다.|Đăng nhập qua trình duyệt. Một số quán dùng mạng tòa nhà.|ဘရောက်ဇာဖြင့် ဝင်ပါ။ အချို့ဆိုင်များက အဆောက်အအုံ၏ ကွန်ရက်ကို သုံးသည်။",
    doutor:"在提供服务的门店用浏览器同意条款。每天最多 3 次，每次 60 分钟。|対応店で規約に同意。1回60分、1日3回まで。|Accept the terms. Up to three 60-minute sessions a day at participating cafés.|지원 매장에서 약관에 동의하세요. 1회 60분, 하루 3회까지.|Đồng ý điều khoản tại quán có dịch vụ. Tối đa 3 lần mỗi ngày, mỗi lần 60 phút.|သတ်မှတ်ဆိုင်တွင် စည်းကမ်းချက်ကို လက်ခံပါ။ မိနစ် ၆၀ စီ တစ်နေ့ ၃ ကြိမ်အထိ။",
    confirm:"涩谷店列有 Wi-Fi。是否免费、网络名和密码请问店员。|渋谷店はWi-Fiあり。料金や接続方法は店員にご確認ください。|The Shibuya café lists Wi-Fi. Ask staff about fees and login details.|시부야점은 Wi-Fi가 있습니다. 이용료와 암호는 직원에게 확인하세요.|Quán Shibuya có Wi-Fi. Hỏi nhân viên về phí và mật khẩu.|ရှီဘူယာဆိုင်တွင် Wi-Fi ရှိသည်။ အခမဲ့ဖြစ်မဖြစ်နှင့် စကားဝှက်ကို မေးပါ။",
    pronto:"找有 PRONTO FREE Wi-Fi 标识的门店，核对网名后登记邮箱。|対応店で掲示を確認しメールで登録。|Look for the PRONTO FREE Wi-Fi sign and register by email.|매장 안내판을 보고 이메일로 등록하세요.|Xem biển PRONTO FREE Wi-Fi và đăng ký email.|ဆိုင်ရှိ ဆိုင်းဘုတ်ကိုကြည့်၍ အီးမေးလ်ဖြင့် မှတ်ပုံတင်ပါ။",
    ask:"未确认有全店通用的免费网络。请向店员确认是否免费、网络名和密码。|全店共通の無料Wi-Fiは未確認。店員に料金と接続方法をご確認ください。|No chain-wide free network confirmed. Ask staff about fees, network name and password.|전 매장 공통 서비스는 미확인입니다. 이용료, 이름과 암호를 직원에게 물어보세요.|Chưa xác minh mạng miễn phí chung. Hỏi nhân viên về phí, tên mạng và mật khẩu.|ဆိုင်တိုင်းတွင် အခမဲ့ရမရ မသေချာပါ။ ကုန်ကျစရိတ်၊ အမည်နှင့် စကားဝှက်ကို မေးပါ။",
    table:"核对餐桌贴纸上的 SSID，输入同一张贴纸上的 PASS。|卓上シールのSSIDを確認し、記載のPASSを入力します。|Check the SSID and enter the PASS on the table sticker.|테이블 스티커의 SSID를 확인하고 PASS를 입력하세요.|Xem SSID và nhập PASS trên nhãn dán ở bàn.|စားပွဲပေါ်ရှိ စတစ်ကာမှ SSID ကိုစစ်ပြီး PASS ထည့်ပါ။",
    store:"在有标识的门店核对网络名，按登录页提示连接。|対応店の掲示を確認し、接続画面に従います。|Check the posted name at participating stores and follow the sign-in screen.|지원 매장 안내판에서 이름을 확인하고 로그인 화면을 따르세요.|Đối chiếu tên trên biển tại quán rồi làm theo trang đăng nhập.|ဆိုင်ဆိုင်းဘုတ်တွင် ကွန်ရက်အမည်စစ်ပြီး ညွှန်ကြားချက်အတိုင်း လုပ်ပါ။",
    closed:"7SPOT 已于 2022 年 3 月 31 日结束。所在商场可能另有网络，请看现场标识。|7SPOTは2022年3月31日終了。施設独自のWi-Fiは館内表示をご確認ください。|7SPOT ended on March 31, 2022. Check for a separate mall network.|7SPOT은 2022년 3월 31일 종료됐습니다. 건물 자체 네트워크를 확인하세요.|7SPOT ngừng từ 31/3/2022. Xem tòa nhà có mạng riêng không.|7SPOT ကို ၂၀၂၂ မတ် ၃၁ တွင် ရပ်ဆိုင်းခဲ့သည်။ အဆောက်အအုံပိုင် ကွန်ရက်ရှိမရှိ စစ်ပါ။",
    lawson:"在有服务标识的门店连接后打开浏览器，登记邮箱。|対応店でブラウザーを開き、メールで登録します。|At participating stores, register by email in your browser.|지원 매장에서 브라우저를 열고 이메일을 등록하세요.|Mở trình duyệt tại cửa hàng có biển và đăng ký email.|သတ်မှတ်ဆိုင်တွင် ဘရောက်ဇာမှ အီးမေးလ်ဖြင့် မှတ်ပုံတင်ပါ။",
    taito:"在台东区有标识的公共热点登记，寺院内的覆盖情况未确认。|台東区の掲示がある場所で登録。境内は未確認です。|Register at marked Taito City hotspots. Temple coverage is unconfirmed.|다이토구 표시가 있는 곳에서 등록하세요. 사찰 안은 미확인입니다.|Đăng ký tại điểm có biển của quận Taito. Chưa xác nhận trong chùa.|တိုင်တို ဆိုင်းဘုတ်ရှိရာတွင် မှတ်ပုံတင်ပါ။ ဘုရားကျောင်းအတွင်း မသေချာပါ။",
    tobu:"面向访日游客，在标识区域选择网络并登记邮箱。|訪日外国人向け。対象エリアでメール登録。|For international visitors. Register by email in marked areas.|외국인 방문객용입니다. 표시 구역에서 이메일로 등록하세요.|Dành cho khách quốc tế. Đăng ký email tại nơi có biển.|နိုင်ငံခြားခရီးသည်များအတွက် သတ်မှတ်နေရာတွင် အီးမေးလ်ဖြင့် မှတ်ပုံတင်ပါ။",
    crossing:"未确认路口有统一网络。可以去涩谷 PARCO，或查看涩谷区公布的室外热点位置。|交差点は未確認。渋谷PARCOや区の屋外スポットをご確認ください。|Coverage at the crossing is unconfirmed. Try Shibuya PARCO or the city’s outdoor hotspots.|교차로는 미확인입니다. 시부야 PARCO나 구청의 야외 핫스폿을 확인하세요.|Chưa xác nhận tại giao lộ. Thử Shibuya PARCO hoặc điểm ngoài trời của quận.|လမ်းဆုံ၌ မသေချာပါ။ Shibuya PARCO သို့မဟုတ် ရပ်ကွက် အများသုံးနေရာများကြည့်ပါ။",
    restricted:"运营方提示 FreeWiFi_ODAIBA 部分服务暂停新注册。已注册用户可按现场提示连接。|一部で新規登録を停止中。登録済みの方は現地の案内に従ってください。|New registrations are partly suspended. Existing users can follow signs on site.|신규 등록이 일부 중단되었습니다. 기존 사용자는 현장 안내를 따르세요.|Một số điểm tạm dừng đăng ký mới. Người đã đăng ký xem biển tại chỗ.|အသစ်စာရင်းသွင်းခြင်း အချို့ရပ်ထားသည်။ ရှိပြီးသားသူများ ဆိုင်းဘုတ်ကိုကြည့်ပါ။",
    hash:"按航站楼标识选择网络并确认条款。官网首字符写作全角 ＃，请以现场为准。|公式表記は全角＃です。現地の表示と規約をご確認ください。|Check the terminal sign and terms. The airport website prints a full-width ＃.|터미널 안내와 약관을 확인하세요. 공식 표기는 전각 ＃입니다.|Xem biển và điều khoản tại nhà ga. Trang sân bay in ký tự đầu dạng rộng ＃.|လေဆိပ် ဆိုင်းဘုတ်နှင့် စည်းကမ်းများကို စစ်ပါ။ ဝက်ဘ်ဆိုက်တွင် ＃ ဟုဖော်ပြသည်။",
    sendai:"按认证页提示连接。每天最多 2 次，每次 90 分钟。|認証画面に従います。1回90分、1日2回まで。|Follow the sign-in page. Up to two 90-minute sessions per day.|인증 화면을 따르세요. 하루 2회, 1회 90분까지.|Làm theo trang xác thực. Tối đa 2 lần mỗi ngày, mỗi lần 90 phút.|အတည်ပြုစာမျက်နှာအတိုင်း လုပ်ပါ။ မိနစ် ၉၀ စီ တစ်နေ့ ၂ ကြိမ်။",
    sns:"在有标识的区域，用邮箱或社交账号登记。|対象エリアでメールまたはSNSで登録。|In marked areas, register with email or a social account.|표시 구역에서 이메일이나 SNS로 등록하세요.|Tại nơi có biển, đăng ký bằng email hoặc mạng xã hội.|သတ်မှတ်နေရာတွင် အီးမေးလ် သို့မဟုတ် လူမှုအကောင့်ဖြင့် မှတ်ပုံတင်ပါ။",
    email:"在有标识的车厢内用邮箱登记。|対応車両でメール登録。|In marked train cars, register with email.|표시가 있는 열차 칸에서 이메일로 등록하세요.|Đăng ký email ở toa tàu có biển.|သတ်မှတ် ရထားတွဲတွင် အီးမေးလ်ဖြင့် မှတ်ပုံတင်ပါ။",
    komeda:"在提供服务的门店按提示登记，每次 60 分钟。|対象店で利用登録。1回60分。|Register at participating stores. 60 minutes per session.|지원 매장에서 등록하세요. 1회 60분입니다.|Đăng ký tại quán có dịch vụ. Mỗi lần 60 phút.|သတ်မှတ်ဆိုင်တွင် မှတ်ပုံတင်ပါ။ တစ်ကြိမ် မိနစ် ၆၀။",
    sign:"网络名和密码请看场所标识，或向工作人员询问。|掲示を確認するか、スタッフにお尋ねください。|Check signs or ask staff for the network name and password.|안내판을 보거나 직원에게 이름과 비밀번호를 물어보세요.|Xem bảng hoặc hỏi nhân viên tên mạng và mật khẩu.|ဆိုင်းဘုတ်ကို ကြည့်ပါ သို့မဟုတ် ကွန်ရက်အမည်နှင့် စကားဝှက်ကို မေးပါ။",
    family:"Famima_Wi-Fi 已于 2022 年 8 月结束。d Wi-Fi 限时免费使用条件请看官方说明。|Famima_Wi-Fiは2022年8月終了。d Wi-Fiの無料利用条件は公式案内をご確認ください。|Famima_Wi-Fi ended in August 2022. Check d Wi-Fi eligibility and time limits.|Famima_Wi-Fi는 2022년 8월 종료됐습니다. d Wi-Fi 무료 조건을 확인하세요.|Famima_Wi-Fi ngừng từ 8/2022. Xem điều kiện dùng miễn phí của d Wi-Fi.|Famima_Wi-Fi ကို ၂၀၂၂ ဩဂုတ်တွင် ရပ်ခဲ့သည်။ d Wi-Fi အခမဲ့သုံးရန် စည်းကမ်းများ စစ်ပါ။",
    pass:"核对商场和网络名后，输入商场公开的访客密码。|店舗名とSSIDを確認し、公開パスワードを入力します。|Check the store and network name, then enter the published guest password.|매장과 네트워크 이름을 확인한 뒤 공개 비밀번호를 입력하세요.|Kiểm tra tên cửa hàng và mạng, nhập mật khẩu công khai.|ဆိုင်နှင့် ကွန်ရက်အမည်စစ်ပြီး ဧည့်သည်စကားဝှက်ကို ထည့်ပါ။",
    parco:"同意条款后连接。每天最多 3 次，每次 60 分钟。|規約に同意。1回60分、1日3回まで。|Accept the terms. Up to three 60-minute sessions per day.|약관에 동의하세요. 하루 3회, 1회 60분까지.|Đồng ý điều khoản. Tối đa 3 lần mỗi ngày, mỗi lần 60 phút.|စည်းကမ်းချက်ကို လက်ခံပါ။ မိနစ် ၆၀ စီ တစ်နေ့ ၃ ကြိမ်အထိ။",
    disney:"在正门附近按标识选择网络，用邮箱或社交账号登录，每次 15 分钟。|正面入口付近でメールまたはSNSで登録。1回15分。|Near the main entrance, sign in with email or a social account. 15 minutes per session.|정문 근처에서 이메일이나 SNS로 로그인하세요. 1회 15분입니다.|Gần cổng chính, dùng email hoặc mạng xã hội. Mỗi lần 15 phút.|အဓိကဝင်ပေါက်အနီးတွင် အီးမေးလ် သို့မဟုတ် လူမှုအကောင့်ဖြင့် ဝင်ပါ။ တစ်ကြိမ် ၁၅ မိနစ်။",
    mito:"下方是有标识设施的标准密码。现场贴纸如另有密码，以贴纸为准。|標準パスワードです。施設の掲示が異なる場合はそちらを優先します。|Standard password for marked hotspots. Use the venue sticker if it shows a different one.|기본 비밀번호입니다. 매장 스티커와 다르면 스티커를 따르세요.|Mật khẩu mặc định. Nếu nhãn tại chỗ ghi khác, dùng mật khẩu trên nhãn.|မူလစကားဝှက်ဖြစ်သည်။ စတစ်ကာ၌ ကွဲလွဲပါက စတစ်ကာပါ စကားဝှက်သုံးပါ။",
    floor:"选择最近的接入点，密码贴在各楼层。|最寄りのSSIDを選び、各階に掲示のパスワードを入力します。|Choose the nearest hotspot and enter the password posted on your floor.|가까운 네트워크를 고르고 해당 층에 게시된 암호를 입력하세요.|Chọn mạng gần nhất và nhập mật khẩu ghi trên tầng đó.|အနီးဆုံး ကွန်ရက်ကိုရွေးပြီး အထပ်တိုင်းရှိ စကားဝှက်ကို ထည့်ပါ။",
    sapporo:"在公园内找 Sapporo City Wi-Fi，核对市政府说明中的网络名，按提示登记。|園内で市の案内のSSIDを確認し登録してください。|Check the city’s Sapporo City Wi-Fi instructions for the network name and register in the park.|시 안내에서 Sapporo City Wi-Fi 이름을 확인하고 등록하세요.|Xem tên mạng Sapporo City Wi-Fi trên trang của thành phố rồi đăng ký tại công viên.|မြို့တော်လမ်းညွှန်မှ ကွန်ရက်အမည်စစ်ပြီး ပန်းခြံတွင် မှတ်ပုံတင်ပါ။"
  };

  const status = {
    visitor:'visitor',osaka:'old',
    ask:'staff', confirm:'staff', desk:'onSite', sign:'onSite', floor:'onSite', sapporo:'onSite',
    metro:'unavailable', closed:'old', family:'old', restricted:'signup', crossing:'local',
    table:'tablePass', star:'limited', store:'limited', pronto:'limited', doutor:'limited',
    komeda:'limited', lawson:'limited', taito:'around', disney:'around', central:'around',
    pass:'published', mito:'published'
  };
  const drawings = {
    caution:'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v5m0 3v.1',
    expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    all:'M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 16a5.5 5.5 0 0 1 7 0M12 20h.1',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
    chat:'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H10l-6 4v-4H3V5a1 1 0 0 1 1-1ZM7 9h10M7 13h6',
    book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1V20',
    air:'M10 10V5q2-6 4 0v5l8 5v2l-8-2v4l2 2v1l-4-1-4 1v-1l2-2v-4l-8 2v-2Z',
    train:'M5 5q0-3 7-3t7 3v10q0 3-3 3H8q-3 0-3-3V5ZM5 11h14M9 14h.5m5 0h.5M8 18l-3 4m11-4 3 4',
    cafe:'M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M2 22h17M7 2v2m5-2v2',
    food:'M4 3v5q0 4 3 4t3-4V3M7 3v18m11 0V3q-5 3-4 11h4',
    shop:'M4 10v11h16V10M2 9l2-6h16l2 6q-2 5-5 1-2 4-5 0-3 4-5 0-3 4-5-1ZM9 21v-6h6v6',
    spot:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
    down:'m6 9 6 6 6-6', close:'m6 6 12 12M6 18 18 6', arrow:'M6 18 18 6M7 6h11v11',
    check:'m4 12 5 5L20 6', save:'M12 2v13m-5-5 5 5 5-5M4 16v4h16v-4',
    copy:'M9 8h11v13H9zM5 16H3V3h11v2'
  };

  const t = key => v26L(labels[key]);
  const icon = key => {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const path=document.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    path.setAttribute('d',drawings[key]);svg.append(path);
    return svg;
  };
  function control(label,glyph,fn) {
    const b=el('button','wf-button');
    b.type='button';b.append(icon(glyph),el('span','',t(label)));b.onclick=fn;
    return b;
  }
  function showPhrases(event) {
    const trigger=event.currentTarget;
    const modal=el('dialog','wf-modal');
    modal.setAttribute('aria-label',t('phrases'));
    const header=el('div','wf-line');
    const close=control('close','close',()=>modal.close());
    header.append(el('strong','',t('phrases')),close);modal.append(header);
    for(const [key,jp] of [
      ['askWifi','すみません、無料Wi-Fiはありますか？'],
      ['askPass','Wi-Fiのパスワードを教えていただけますか？'],
      ['askName','どのネットワークを選べばいいですか？']
    ]){
      const section=el('button','wf-card'),phrase=el('span','wf-ja',jp);
      section.type='button';section.setAttribute('aria-expanded','false');
      phrase.lang='ja';section.append(phrase);
      if(activeLocale()!=='ja')section.append(el('span','wf-gloss',t(key)));
      const action=el('span','wf-zoom',t('enlarge'));
      section.append(icon('expand'),action);
      section.onclick=()=>{
        const zoom=section.getAttribute('aria-expanded')!=='true';
        section.setAttribute('aria-expanded',String(zoom));
        action.textContent=t(zoom?'back':'enlarge');
        for(const sibling of modal.querySelectorAll('.wf-card'))if(section!==sibling)sibling.hidden=zoom;
        modal.scrollTop=0;
      };
      modal.append(section);
    }
    const dismiss=()=>modal.close();
    modal.onclose=()=>{
      window.removeEventListener('hashchange',dismiss);modal.remove();
      if(trigger.isConnected)trigger.focus({preventScroll:true});
    };
    modal.onclick=e=>{if(e.target!==modal)return;
      const rect=modal.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();};
    window.addEventListener('hashchange',dismiss);
    document.body.append(modal);modal.showModal();
  }

  function field(label,value) {
    const box=el('div','wf-field'),line=el('div','wf-line'),code=el('code','',value);
    code.lang='en';code.dir='ltr';code.translate=false;
    const feedback=el('span','wf-feedback');feedback.setAttribute('role','status');
    let timer;
    const copy=control('copy','copy',async()=>{
      clearTimeout(timer);
      try{
        await navigator.clipboard.writeText(value);
        copy.replaceChildren(icon('check'),el('span','',t('copied')));
        feedback.textContent=t(label)+' · '+t('copied');
      }catch{
        const range=document.createRange(),selection=window.getSelection();
        range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);
        feedback.textContent=t('manual');feedback.classList.add('wf-visible');
      }
      timer=setTimeout(()=>{
        if(!copy.isConnected)return;
        copy.replaceChildren(icon('copy'),el('span','',t('copy')));
        feedback.textContent='';feedback.classList.remove('wf-visible');
      },2200);
    });
    copy.setAttribute('aria-label',t('copy')+' '+t(label)+(label==='listedPass'?' · '+t('submitted'):label==='name'?' · '+value:''));
    line.append(el('span','wf-meta',t(label)),code);box.append(line,copy,feedback);
    return box;
  }
  const normalize=s=>String(s).normalize('NFKC').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f\s_・’'－\-‑–—.]/gu,'').normalize('NFC');
  const group=row=>['air','train'].includes(row.type)?'transit':row.type;
  const listed=row=>row.ssids?.length>0&&!['old','unavailable','visitor'].includes(status[row.how]);
  function detail(row,oldName) {
    const d=el('details','wf-place'),summary=el('summary','wf-summary');
    const jp=activeLocale()==='ja';
    const title=v26L([row.cn,row.ja,row.en]);
    const names=el('span','wf-names');
    names.append(el('strong','',title));
    if(!jp&&title!==row.ja){
      const sub=el('span','wf-meta',row.ja);sub.lang='ja';names.append(sub);
    }
    const badge=status[row.how];
    const mark=el('span','wf-mark');mark.append(icon(row.type));
    summary.append(mark,names);
    if(listed(row)&&!oldName){
      const ssid=el('span','wf-ssid',row.ssids.join(' · '));
      ssid.lang='en';ssid.dir='ltr';ssid.translate=false;ssid.dataset.rubyExclude='true';
      summary.append(ssid);
    }
    if(badge)summary.append(el('span','wf-state wf-'+badge,t(badge)));
    summary.append(icon('down'));d.append(summary);
    d.ontoggle=()=>{
      if(!d.open||d.childElementCount>1)return;
      const body=el('div','wf-body');
      if(oldName)body.append(el('p','wf-warning',t('match')));
      if(row.ssids)for(const ssid of row.ssids)body.append(field('name',ssid));
      const instructions=el('div','wf-instructions');
      instructions.append(el('p','wf-method',v26L(methods[row.how])));
      body.append(instructions);
      if(row.password)body.append(field('password',row.password));
      const source=el('a','wf-source',row.how==='visitor'?t('notes')+' · Wireless@Blog':t(row.how==='closed'?'report':row.how==='ask'?'shopLink':'source'));
      source.href=row.url;source.target='_blank';source.rel='noopener noreferrer';source.append(icon('arrow'));
      instructions.append(source);
      if(row.submitted){
        const note=el('details','wf-submitted');
        const pair=el('div','wf-pair');
        pair.dataset.rubyExclude='true';
        pair.append(field('name',row.submitted.name),field('listedPass',row.submitted.password));
        const label=el('summary'),action=el('span','wf-disclose'),origin=el('span','wf-origin',t('submitted'));
        action.append(el('span','wf-show',t('showPair')),el('span','wf-hide',t('hidePair')),icon('down'));
        label.append(action,origin);
        const verify=el('p','wf-check',t('verify'));
        verify.prepend(icon('caution'));
        note.append(label,verify,pair);
        note.open=!!oldName;
        label.addEventListener('click',()=>{
          if(note.open)return;
          requestAnimationFrame(()=>{
            if(note.open&&note.getClientRects().length)note.scrollIntoView({block:'nearest',behavior:'instant'});
          });
        });
        body.append(note);
      }
      d.append(body);
    };
    return d;
  }
  function availability(node) {
    const report=()=>{
      if(!node.isConnected)return;
      if(!navigator.onLine){node.textContent=t('offline');return;}
      if(location.protocol==='file:'){node.textContent=t('cached');return;}
      if(!window.caches)return;
      Promise.all(['index.html','wifi.js','wifi-data.js','wifi.css'].map(path=>caches.match(path)))
        .then(items=>{if(items.every(Boolean)&&node.isConnected&&navigator.onLine)node.textContent=t('cached');}).catch(()=>{});
    };
    queueMicrotask(report);
    if(location.protocol!=='file:'&&!navigator.serviceWorker?.controller)navigator.serviceWorker?.ready.then(report).catch(()=>{});
  }

  function render(panel){
    const root=el('div','wifi-guide'),bar=el('div','wf-bar');
    const field=el('div','wf-search'),input=el('input');
    input.type='search';input.placeholder=t('search');input.setAttribute('aria-label',t('search'));
    input.autocomplete='off';input.spellcheck=false;input.enterKeyHint='search';
    const clear=control('clear','close',()=>{input.value='';paint();input.focus();});
    clear.setAttribute('aria-label',t('clear'));
    field.append(icon('search'),input,clear);
    const guide=el('a','wf-guide-link',t('safety'));guide.href='#knowledge-wifi';guide.prepend(icon('book'));
    bar.append(field,control('phrases','chat',showPhrases),guide);
    const categories=el('div','wf-categories');
    categories.setAttribute('role','group');categories.setAttribute('aria-label',t('filter'));
    const info=el('div','wf-line wf-info'),count=el('span'),offline=el('span');
    const toggle=el('label','wf-known'),known=el('input');
    known.type='checkbox';toggle.append(known,el('span','',t('known')));
    count.setAttribute('role','status');info.append(count,offline,toggle);
    known.onchange=()=>paint();
    const results=el('div','wf-results');
    let selected='all';
    const index=WIFI_PLACES.map(row=>{
      const keys=[row.cn,row.ja,row.en,row.aliases,t(group(row)),row.submitted?.name||'',...(row.ssids||[])];
      if(activeLocale()==='zh-Hant')keys.push(traditional(row.cn+' '+row.aliases));
      if(row.submitted)keys.push(t('submitted'),'投稿 非官方 未确认 submitted');
      if(row.password)keys.push('公开密码 公開密碼 password パスワード');
      if(row.type==='cafe')keys.push('咖啡 カフェ coffee café');
      if(row.type==='shop')keys.push('便利店 超市 商店 コンビニ スーパー');
      if(row.type==='food')keys.push('餐饮 レストラン restaurant');
      if(row.type==='air')keys.push('机场 機場 空港 airport 机场网络 機場網路');
      if(row.type==='train')keys.push('车站 鉄道 rail');
      return {row,hay:normalize(keys.join(' ')),old:normalize(row.submitted?.name||'')};
    });
    for(const key of ['all','transit','cafe','food','shop','spot']){
      const b=el('button','wf-filter',t(key));
      b.prepend(icon(key==='transit'?'train':key));
      b.type='button';b.dataset.filter=key;b.onclick=()=>{selected=key;paint();};categories.append(b);
    }
    function paint(){
      clear.hidden=!input.value;
      const terms=input.value.trim().split(/\s+/).map(normalize).filter(word=>word&&word!=='wifi');
      for(const b of categories.children)b.setAttribute('aria-pressed',String(b.dataset.filter===selected));
      const matches=index.filter(x=>(!known.checked||listed(x.row))&&(selected==='all'||group(x.row)===selected)&&terms.every(term=>x.hay.includes(term)));
      if(terms.length)matches.sort((a,b)=>Number(terms.some(x=>b.old===x||normalize(b.row.cn).startsWith(x)))-Number(terms.some(x=>a.old===x||normalize(a.row.cn).startsWith(x))));
      const fragment=document.createDocumentFragment();
      for(const {row,old} of matches)fragment.append(detail(row,old&&terms.includes(old)));
      if(!matches.length){
        const empty=el('div','wf-empty');
        empty.append(el('p','',t('none')),control('reset','search',()=>{selected='all';known.checked=false;input.value='';paint();input.focus();}));
        fragment.append(empty);
      }
      count.textContent=t(selected)+' · '+matches.length;
      results.replaceChildren(fragment);
    }
    input.oninput=paint;
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)input.blur();};
    root.append(bar,categories,info,results);panel.append(root);paint();availability(offline);
  }
  function knowledge(root,g){
    root.append(v15A('knowledge',v15T('← 生活知识库','← 生活ナレッジ','← Life knowledge')),
      el('h1','',v15T(...g.slice(2,5))));
    const nav=el('div','wf-line wf-actions');
    nav.append(ls13ToolLink('wifi',t('title')),control('phrases','chat',showPhrases));
    const article=el('section','wf-article');
    const steps=el('ol');
    for(const step of v15L(g[7]).split(/[；;]/))steps.append(el('li','',step.trim()));
    article.append(el('p','',v15L(g[6])),steps,el('p','',v15L(g[8])));
    const source=el('a','wf-source','IPA · '+t('source'));
    source.href=g[10];source.target='_blank';source.rel='noopener noreferrer';source.append(icon('arrow'));
    const bottom=el('div','wf-references'),offline=el('aside','wf-available');
    offline.append(el('h2','',t('offlineHow')),el('p','',v15L(V18_GUIDE_DEPTH.wifi)));
    bottom.append(source,bookmarkButton('knowledge:wifi'));
    article.append(offline,bottom);
    root.append(nav,article);
  }
  return {render,knowledge,title:()=>t('title'),guide:()=>t('guide'),showPhrases};
})();
