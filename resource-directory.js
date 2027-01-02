/* LifeStart Japan 1.3: searchable directory, supplementary tools, original education guide. */
'use strict';
const LS13_GROUPS=[
 ['visa','在留与行政','在留・手続き','Immigration','체류·행정','Cư trú và thủ tục','နေထိုင်ခွင့်နှင့် စာရွက်စာတမ်း','visa','guide','support-4'],
 ['work','就业与兼职','就職・アルバイト','Jobs','취업·아르바이트','Việc làm','အလုပ်အကိုင်','work','career-job','career-parttime'],
 ['study','留学与升学','留学・進学','Study','유학·진학','Du học','ပညာသင်ကြားရေး','study','career-study'],
 ['housing','住房','住まい','Housing','주거','Nhà ở','အိမ်ရာ','housing','housing-guide'],
 ['utilities','水电燃气与生活','光熱費・生活','Utilities & daily life','공과금·생활','Điện nước và sinh hoạt','နေ့စဉ်ဘဝ',null,'guide','support-0'],
 ['bank','银行与支付','銀行・決済','Banking & payments','은행·결제','Ngân hàng và thanh toán','ဘဏ်နှင့် ငွေပေးချေမှု','bank','guide'],
 ['medical','医疗与保险','医療・保険','Healthcare & insurance','의료·보험','Y tế và bảo hiểm','ကျန်းမာရေးနှင့် အာမခံ','medical','support-1','support-2'],
 ['transport','交通出行','交通','Transport','교통','Giao thông','သယ်ယူပို့ဆောင်ရေး','transport','guide'],
 ['mobile','通信与网络','通信・ネット','Connectivity','통신·인터넷','Viễn thông','ဆက်သွယ်ရေး','mobile','guide'],
 ['shopping','购物与快递','買い物・配送','Shopping & delivery','쇼핑·배송','Mua sắm và giao hàng','ဈေးဝယ်နှင့် ပို့ဆောင်မှု','daily','guide'],
 ['food','餐饮与便利店','飲食・コンビニ','Food & convenience stores','음식·편의점','Ăn uống và cửa hàng tiện lợi','အစားအသောက်','food'],
 ['points','会员积分','ポイント','Rewards','포인트','Điểm thưởng','ဆုမှတ်',null],
 ['language','日语与学习','日本語・学習','Language learning','일본어 학습','Học tiếng Nhật','ဂျပန်စာလေ့လာရေး','language','words','phrases','tools'],
 ['education','子女教育','子どもの教育','Children’s education','자녀 교육','Giáo dục trẻ em','ကလေးပညာရေး','education','family-school'],
 ['license','驾照与换照','運転免許','Driving licences','운전면허','Giấy phép lái xe','ယာဉ်မောင်းလိုင်စင်','license'],
 ['car','汽车与停车','自動車・駐車場','Cars & parking','자동차·주차','Ô tô và đỗ xe','ကားနှင့် ကားရပ်နားမှု','secondhand-car'],
 ['tax','税务与法律','税務・法律','Tax & law','세무·법률','Thuế và pháp luật','အခွန်နှင့် ဥပဒေ','tax','guide','support-2'],
 ['business','创业与经营','起業・経営','Business','창업·경영','Khởi nghiệp','စီးပွားရေး','business'],
 ['travel','旅行与观光','旅行・観光','Travel','여행·관광','Du lịch','ခရီးသွား','tourism'],
 ['weather','天气与防灾','天気・防災','Weather & safety','날씨·방재','Thời tiết và an toàn','ရာသီဥတုနှင့် ဘေးကင်းရေး','weather','support-1'],
 ['news','新闻与社交','ニュース・交流','News & social','뉴스·소셜','Tin tức và mạng xã hội','သတင်းနှင့် လူမှုကွန်ရက်','news'],
 ['government','政府与公共服务','政府・公共サービス','Public services','정부·공공 서비스','Dịch vụ công','အစိုးရဝန်ဆောင်မှု','government','support-0','support-2'],
 ['culture','文化与娱乐','文化・エンタメ','Culture & entertainment','문화·엔터테인먼트','Văn hóa và giải trí','ယဉ်ကျေးမှုနှင့် ဖျော်ဖြေရေး','culture'],
 ["ai", "AI 助手与大模型", "AIアシスタント・大規模言語モデル", "AI assistants & models", "AI 도우미·모델", "Trợ lý và mô hình AI", "AI အကူအညီနှင့် မော်ဒယ်", null],
 ["online-tools", "在线工具与数字阅读", "オンラインツール・電子書籍", "Online tools & digital reading", "온라인 도구·전자책", "Công cụ trực tuyến và sách điện tử", "အွန်လိုင်းကိရိယာနှင့် အီလက်ထရွန်နစ်စာအုပ်", null],
 ["academic", "学术研究与文献", "学術研究・文献", "Academic research & literature", "학술 연구·문헌", "Nghiên cứu học thuật và tài liệu", "သုတေသနနှင့် စာတမ်းများ", null, "career-study", "words"],
 ['blogger','个人博客','個人ブログ','Personal blogs','개인 블로그','Blog cá nhân','ကိုယ်ပိုင်ဘလော့ဂ်','blogger']
];
const LS13_UI={
 title:['实用资源','便利なリソース','Resources','생활 리소스','Tài nguyên','အသုံးဝင်သော ရင်းမြစ်များ'],
 desc:['使用前请确认服务地区、注册要求和费用。','対象地域・登録条件・料金は各サイトでご確認ください。','Check availability, sign-up requirements and fees with each provider.','각 사이트에서 서비스 지역, 가입 조건과 요금을 확인하세요.','Kiểm tra khu vực hỗ trợ, điều kiện đăng ký và chi phí trên từng trang.','ဝန်ဆောင်မှုရသည့်ဒေသ၊ စာရင်းသွင်းရန် လိုအပ်ချက်များနှင့် ကုန်ကျစရိတ်ကို သက်ဆိုင်ရာဝက်ဘ်ဆိုက်တွင် စစ်ဆေးပါ။'],
 all:['全部','すべて','All','전체','Tất cả','အားလုံး'], search:['搜名称或网址','名前・URLで検索','Name or URL','이름 또는 URL','Tên hoặc URL','အမည် သို့မဟုတ် URL'],
 apps:['App 与网站','アプリ・サイト','Apps & websites','앱·사이트','Ứng dụng và website','အက်ပ်နှင့် ဝက်ဘ်ဆိုက်'],
 lang:['日语学习','日本語学習','Japanese learning','일본어 학습','Học tiếng Nhật','ဂျပန်စာလေ့လာရေး'],
 tools:['更多生活工具','生活便利ツール','More life tools','생활 도구','Công cụ cuộc sống','နေ့စဉ်သုံး ကိရိယာများ'],
 official:['进入网站','サイトを開く','Visit website','사이트 열기','Mở trang web','ဝဘ်ဆိုက်ဖွင့်ရန်'],
 linked:['关联指南与工具','関連ガイド・ツール','Related guides and tools','관련 가이드·도구','Hướng dẫn và công cụ liên quan','ဆက်စပ် လမ်းညွှန်နှင့် ကိရိယာ'],
 next:['显示更多结果','さらに表示','Show more results','더 보기','Xem thêm','ပိုမိုကြည့်ရန်'],
 no:['暂无匹配资源','該当なし','No matching resources','검색 결과 없음','Không có kết quả','ကိုက်ညီသည့် ရင်းမြစ် မရှိပါ'],
 fallback:['其他语言的新增资源说明暂用英文。','追加リソースの説明は一部英語です。','Some new descriptions are available in English only.','새 리소스의 설명은 일부 영어로 표시됩니다.','Một số mô tả mới chỉ có tiếng Anh.','ရင်းမြစ်အသစ်အချို့၏ ဖော်ပြချက်များကို အင်္ဂလိပ်ဖြင့် ပြထားပါသည်။'],
 family:['外国籍儿童公立学校入学','外国籍の子どもの公立学校就学','Public school enrolment for foreign children','외국 국적 아동 공립학교 입학','Nhập học trường công cho trẻ em nước ngoài','နိုင်ငံခြားသားကလေးများ အစိုးရကျောင်းဝင်ခွင့်'],
 kana:['假名转换・文章注音','かな変換・ふりがな振り','Kana & furigana','가나 변환·후리가나','Đổi kana & furigana','Kana နှင့် Furigana'],
 era:['日本年号换算','和暦・西暦変換','Japanese era converter','일본 연호 변환','Đổi niên hiệu Nhật','ဂျပန်နှစ်အမည် ပြောင်းရန်'],
 calendar:['日本节假日日历','祝日カレンダー','Japan holiday calendar','일본 공휴일 달력','Lịch ngày lễ Nhật Bản','ဂျပန်အားလပ်ရက် ပြက္ခဒိန်'],
 postal:['日本邮编查询','郵便番号検索','Postal code lookup','우편번호 검색','Tra mã bưu điện','စာပို့သင်္ကေတ ရှာရန်'],
 forms:['简繁日汉字对照','簡繁・日本漢字対照','Han character forms','한자 자형 비교','Đối chiếu chữ Hán','တရုတ်စာလုံးပုံစံ နှိုင်းယှဉ်ရန်'],
 renewal:['在留期限与准备日','在留期限・準備日','Residence deadline','체류 기한','Hạn lưu trú','နေထိုင်ခွင့် သက်တမ်း'],
 emergency:['紧急联络','緊急連絡','Emergency contacts','긴급 연락','Liên hệ khẩn cấp','အရေးပေါ် ဆက်သွယ်ရန်'],
};
function ls13L(arr){
 const l=activeLocale();
 if(l==='zh-Hant')return traditional(arr[0]);
 const i=({zh:0,ja:1,en:2,ko:3,vi:4,my:5})[l]??2;
 if(i>2&&(!arr[i]||arr[i]===arr[2])){
  const local=TEXT_MAP.get(arr[0])?.[i-2];
  if(local&&local!==arr[2])return local;
  return localizedEnglish(arr[2],l);
 }
 return arr[i]||arr[2];
}
function ls13T(k){return ls13L(LS13_UI[k]);}
function ls13Group(g){return LS13_GROUPS.find(x=>x[0]===g);}
function ls13GroupName(g){return ls13L(ls13Group(g).slice(1,7));}
const LS13_ROUTE_LABELS={guide:['生活指南','生活ガイド','Life guides','생활 가이드','Hướng dẫn','လမ်းညွှန်'], 'career-job':['就职指南','就職ガイド','Job guide','취업 가이드','Tìm việc','အလုပ်လမ်းညွှန်'], 'career-parttime':['兼职指南','アルバイトガイド','Part-time guide','아르바이트','Việc bán thời gian','အချိန်ပိုင်းအလုပ်'], 'career-study':['升学流程','進学ガイド','Study guide','진학 안내','Hướng dẫn du học','ပညာရေးလမ်းညွှန်'], 'housing-guide':['租房流程','部屋探し','Renting guide','임대 안내','Thuê nhà','အိမ်ငှားလမ်းညွှန်'], 'support-0':['地区导航','地域ナビ','Regional guide','지역 안내','Theo khu vực','ဒေသလမ်းညွှန်'], 'support-1':LS13_UI.emergency, 'support-2':['多语言咨询','多言語相談','Consultation','다국어 상담','Tư vấn','အကြံပေး'], 'support-4':['材料清单','書類チェック','Document checklist','서류 체크','Giấy tờ','စာရွက်စာတမ်း'], words:['生活辞典','生活用語','Dictionary','생활 사전','Từ điển','အဘိဓာန်'], phrases:['情景日语','場面別日本語','Japanese phrases','상황별 일본어','Tiếng Nhật tình huống','ဂျပန်စကား'],tools:['实用工具','便利ツール','Tools','도구','Công cụ','ကိရိယာ'], 'family-school':LS13_UI.family,'extra-tools':LS13_UI.tools,apps:LS13_UI.title};
function ls13RouteLink(id,text){const a=el('a','ls13-pill',text||ls13L(LS13_ROUTE_LABELS[id]||[id,id,id]));a.href='#'+id;return a;}
function ls13ToolLink(tab,text){const a=ls13RouteLink('tools-'+tab,text);a.onclick=e=>{e.preventDefault();toolState.tab=tab;goWithFocus('tools');};return a;}
const LS13_OLD_CAT={'交通':'transport','行政':'visa','防灾':'weather','医疗':'medical','支付':'bank','生活':'utilities','学习':'study','就业':'work','求职':'work','住房':'housing','招聘与就业':'work','住房与生活':'housing'};
function ls13OldGroup(a){return LS13_OLD_CAT[a[0]]||(/SUUMO|アットホーム|HOME'S|租房|国土交通省/.test(a.join(' '))?'housing':/就活|マイナビ|リクナビ|ハローワーク|Indeed|バイトル|キャリタス|雇用/.test(a[2])?'work':'utilities');}
function ls13URL(s){try{const u=new URL(s);return u.protocol==='https:'||u.protocol==='http:'?u.href.replace(/\/$/,''):'';}catch{return '';}}
const LS13_ALIASES={
 '全国自動車交通騒音マップ':['东京大阪噪音地图','东京噪音地图','大阪噪音地图','東京噪音地圖','大阪噪音地圖','东京噪声地图','大阪噪声地图','道路噪音','東京騒音マップ','大阪騒音マップ','東京 大阪 環境GIS 自動車騒音常時監視結果','Tokyo noise map','Osaka noise map'],
 'ごみ.com':['ゴミドットコム','ゴミ収集','資源ごみ','収集日','垃圾回收','垃圾分类','垃圾收集日历','垃圾收集日曆','garbage','gomi','trash','waste calendar'],
 'お得番':['otokuban','おとくばん','购物优惠','优惠券','省钱','折扣','比价','クーポン','ポイント','个人博客','特价','Amazon','楽天'],
 'May 的日本情报屋':['May的日本情报屋','May Money','めいのマネー情報屋','ポイ活','省钱','返现','优惠','积分','信用卡','省錢','優惠','積分','信用卡活動'],
 '生活利便性マップ':['东京生活便利地图','生活利便性地图','生活便利性地图','Tokyo neighborhood map','seikatsu map'],
 'SeichiMap - 聖地マップ':['圣地巡礼地图','聖地巡礼マップ','动漫取景地','anime map','film locations'],
 '可灵 AI · Kling 4.5 Preview':['可灵4.5','可靈4.5','Kling AI','Kling4.5','二维动画','二維動畫','2D动画','2D動畫','クリング']};
function ls13Rows(){const old=LIFE_APPS.map((a,i)=>({key:'app:'+a[2],cat:ls13OldGroup(a),name:a[2],url:a[6],z:a[4],j:a[5],e:APP_TRANSLATIONS[i]?.[0]||a[5],legacy:i,hay:a.join(' ')}));const seen=new Set(old.map(r=>ls13URL(r.url)+'|'+r.name));const names=new Set(old.map(r=>r.name.toLowerCase()));const added=[];for(const [cat,name,url,z,e,j] of LS13_RESOURCES){if(!ls13URL(url)||names.has(name.toLowerCase())||seen.has(ls13URL(url)+'|'+name))continue;names.add(name.toLowerCase());seen.add(ls13URL(url)+'|'+name);added.push({key:'resource:'+name,cat,name,url,z,j:j||e,e,hay:[name,url,z,j,e,...(TOPIC_COPY[e]||[]),...(LS13_ALIASES[name]||[])].join(' ')});}return [...old,...added];}
function ls13Desc(r){if(r.legacy!==undefined&&extraIndex()>=0)return APP_TRANSLATIONS[r.legacy]?.[extraIndex()]||localizedEnglish(r.e,activeLocale());if(activeLocale()==='zh')return r.z;if(activeLocale()==='zh-Hant')return traditional(r.z);if(activeLocale()==='ja')return r.j;return localizedEnglish(r.e,activeLocale());}
const LS13_APP_NAMES=new Set('Penmark|PayPay|モバイルSuica|Google Maps|Yahoo!マップ|Yahoo!乗換案内|ジョルダン乗換案内|NAVITIME|駅すぱあと|えきねっと|EXサービス|PASMO|GO|S.RIDE|DiDi|Amazon Japan|楽天市場|Yahoo!ショッピング|メルカリ|Yahoo!オークション|価格.com|ビックカメラ|BOOKOFF|ニトリ|ABC-MART|UNIQLO|GU|GAP|ZOZOTOWN|マツキヨココカラ|Uber Eats|出前館|HungryPanda 熊猫外卖|menu|食べログ|ぐるなび|ホットペッパーグルメ|マクドナルド|松屋フーズ|バーガーキング|スターバックス|モスバーガー|やよい軒|セブン-イレブン|ファミリーマート|ローソン|さんあ〜る（threeR）|PrintSmash|セブン マルチコピー|Money Forward ME|myTOKYOGAS|東京都水道局|Google 翻訳|DeepL|Papago|MOJi辞書|Weblio|VoiceTra|有道词典|沪江小D|Duolingo|ChatGPT|Anki|MCPDict|日语语法酷|じゃらん|楽天トラベル|Booking.com|Agoda|Trip.com|携程|Airbnb|ウェザーニュース|tenki.jp|Yahoo!天気|Yahoo!防災速報|特務機関NERV防災|LINE|Discord|Snapchat|BeReal|Instagram|X|Facebook|Gmail|小红书|TikTok|微信|YouTube|Netflix|Prime Video|TVer|Spotify|dポイント|Ponta|Vポイント|JRE POINT|iAEON|smart WAON|トモズ|d払い|楽天ペイ|ゆうちょ通帳アプリ|ゆうちょ認証アプリ|Alipay|WeChat Pay|マイナポータル|タウンワーク|doda|リクナビNEXT|Wantedly|マイナビ転職|UQ mobile'.split('|'));
function ls13IsApp(r){return LS13_APP_NAMES.has(r.name)||['可灵 AI · Kling 4.5 Preview','Claude','Gemini','DeepSeek','豆包 Doubao','Kimi','千问 Qwen','Microsoft Copilot','Perplexity','Grok','Poe','腾讯元宝','Canva','Google Docs','Google Sheets','Zotero','小绿鲸英文文献阅读器'].includes(r.name)||/アプリ|App|Suica|Safety tips/.test(r.name);}
const ls13Batch=()=>ls13Cat==='all'?12:48;
let ls13Cat='all',ls13Q='',ls13Limit=12,ls13Type='all';
// Pins apply to browsing only. A query always ranks by relevance.
const directoryPicks=new Map([
 ['生活利便性マップ','neighborhood'],
 ['SeichiMap - 聖地マップ','travel'],
 ['全国自動車交通騒音マップ','noise'],
 ['お得番','coupon'],
 ['May 的日本情报屋','blog']
]);
function resourcePickArt(kind){
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('viewBox','0 0 96 72');icon.setAttribute('aria-hidden','true');
 icon.innerHTML=kind==='coupon'?
  '<rect width="96" height="72" fill="#f5e6cb"/><circle cx="69" cy="26" r="17" fill="#f3b871"/><path d="M9 49 48 11l23 1 7 24-36 32Z" fill="#2d6363"/><circle cx="60" cy="24" r="5" fill="#ffeed2"/><path d="M61 23Q81 3 84 16T72 32" stroke="#a44431" stroke-width="3" fill="none"/><path d="m32 36 15 19" stroke="#f9f6ea" stroke-width="4"/><g fill="#fff9ea"><circle cx="31" cy="50" r="4.5"/><circle cx="47" cy="39" r="4.5"/></g>':
 kind==='blog'?
  '<path fill="#f6e4cd" d="M0 0h96v72H0z"/><circle cx="74" cy="16" r="10" fill="#edac60"/><path fill="#a4cec0" d="M0 53Q24 37 48 48T96 38V72H0Z"/><path fill="#28616a" d="M17 21h62v39H17Z"/><path fill="#fffcf1" d="M22 21h52v39H22Z"/><path fill="#cf5036" d="M17 12h62l9 17a8 8 0 0 1-16 0H24a8 8 0 0 1-16 0Z"/><path fill="#fffcf1" d="M29 12h13l-2 17a8 8 0 0 1-16 0Zm25 0h13l5 17a8 8 0 0 1-16 0Z"/><path fill="#cf5036" d="M40 29h16a8 8 0 0 1-16 0"/><path fill="#447a7f" d="M27 41h24v13H27zm29 0h13v19H56z"/><path stroke="#244954" stroke-width="3" d="M12 61h72"/><path stroke="#fffcf1" stroke-width="2" d="M39 41v13"/><circle cx="59" cy="51" r="1.4" fill="#f8d887"/>':
 kind==='noise'?
  '<path fill="#dbecef" d="M0 0h96v72H0z"/><path fill="#70a9b6" d="M0 43V24h13v19h6V15h17v28h5V30h11v13h44v29H0Z"/><path fill="#f9f5e7" d="M24 21h7v5h-7zm0 10h7v5h-7zM4 30h5v6H4Z"/><path d="M0 57h96" stroke="#295462" stroke-width="24"/><path d="M0 57h96" stroke="#fff9df" stroke-width="3" stroke-dasharray="12 7"/><path d="M60 31q8-8 16 0M54 24q14-14 28 0M48 17q20-20 40 0" fill="none" stroke="#b94e36" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="38" r="3" fill="#b94e36"/>':
 kind==='travel'?
  '<path fill="#f9e5be" d="M0 0h96v72H0z"/><circle cx="69" cy="18" r="11" fill="#e8875f"/><path fill="#83b6aa" d="M0 42 24 24 39 33 63 13 96 46V72H0Z"/><path fill="#fffaf1" d="m49 25 14-12 14 14-12-5-4 4-3-4Z"/><path fill="#356674" d="m0 46 40-12 23 10 33-10v38H0Z"/><path fill="#99cdd4" d="M0 53h96v19H0z"/><path d="M0 45h96M11 45v19m63-19v16" fill="none" stroke="#254455" stroke-width="3"/><rect x="24" y="31" width="46" height="13" rx="4" fill="#fff6d8"/><path stroke="#214858" stroke-width="5" stroke-dasharray="5 2" d="M28 36h40"/><path stroke="#bd4931" stroke-width="4" d="M24 42h46"/><path stroke="#fff9ec" stroke-width="2" d="M34 60h24m-9 6h17"/>':
  '<path fill="#cde7cf" d="M0 0h96v72H0z"/><path stroke="#81bfce" stroke-width="13" fill="none" d="M-5 64Q43 63 52 36T101 0"/><path stroke="#fffdf2" stroke-width="5" fill="none" d="M-4 19 68 53 96 45M15 76 37 0M75 76 60 0M-5 40 99 11"/><path stroke="#428882" stroke-width="3" fill="none" stroke-dasharray="4 3" d="M13 8 11 35 47 49 80 42 91 64"/><circle cx="14" cy="9" r="5" fill="#155567"/><path fill="#bb4933" stroke="#fff9e3" stroke-width="2" d="M48 52Q31 34 31 25a17 17 0 1 1 34 0Q65 34 48 52Z"/><circle cx="48" cy="25" r="7" fill="#fffdf5"/>';
 return icon;
}
function resourceArrow(){
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<path d="M5 19 19 5M6 5h13v13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>';
 return icon;
}
function resourceVisit(r){
 const a=link(r.url,ls13T('official'),'guide-link resource-visit');
 a.setAttribute('aria-label',ls13T('official')+' · '+r.name);
 a.title=new URL(r.url).hostname;
 a.append(resourceArrow());
 return a;
}
// Small subject illustrations. Other resources use the site's initial tile.
const resourcePictures={
 'Amazon Japan':'<path fill="#f0bc68" d="m5 15 19-9 19 9v20l-19 9-19-9z"/><path fill="#f9db9a" d="m5 15 19-9 19 9-19 9z"/><path fill="#c78745" d="M24 24v20l19-9V15z"/><path fill="#fff5dc" d="m13 11 5-2 19 9v9l-5 2v-9Z"/><path d="M10 27h8m-8 4h5" stroke="#885837"/>',
 '楽天市場':'<path fill="#fff3d6" d="M7 19h34v22H7z"/><path fill="#21625d" d="M12 27h10v14H12zm14 0h11v9H26z"/><path fill="#c65a41" d="M10 7h28l6 11c0 7-7 7-8 3-2 5-7 4-8 0-1 4-7 4-8 0-1 4-7 5-8 0-1 4-8 4-8-3z"/><path fill="#ffe5b4" d="M16 7h5l-1 13q-4 7-8 0zm11 0h5l4 13q-4 7-8 0Z"/>',
 'Yahoo!ショッピング':'<path d="M12 33h25l5-19H10L8 8H3" stroke="#5c478b" fill="none" stroke-width="3"/><path fill="#9b85ca" d="M10 14h32l-4 15H14z"/><path d="M17 18h17m-15 5h13" stroke="#fdf8ec"/><circle cx="17" cy="39" r="4" fill="#5c478b"/><circle cx="34" cy="39" r="4" fill="#5c478b"/>',
 'メルカリ':'<path fill="#cf5949" d="M8 15h32l3 27H5Z"/><path d="M16 17V11a8 8 0 0 1 16 0v6" stroke="#853d34" fill="none" stroke-width="3"/><path fill="#fff3da" d="m24 35-9-8a5 5 0 0 1 9-4 5 5 0 0 1 9 4z"/>',
 'Yahoo!オークション':'<g transform="rotate(-40 24 24)"><rect x="21" y="17" width="6" height="29" rx="3" fill="#b96a39"/><rect x="10" y="8" width="28" height="15" rx="4" fill="#d79c56"/><path d="M14 8v15m20-15v15" stroke="#854829" stroke-width="4"/></g><path stroke="#854829" stroke-width="4" d="M5 40h18"/>',
 '価格.com':'<rect x="10" y="4" width="28" height="40" rx="5" fill="#256e78"/><rect x="14" y="9" width="20" height="9" rx="2" fill="#d4ece4"/><path stroke="#ffedbc" stroke-width="3.5" stroke-dasharray="1 6" d="M16 24h17M16 31h10M16 38h10"/><path stroke="#efa650" stroke-width="4" d="M31 31v7"/>',
 'ヨドバシカメラ':'<path fill="#46545d" d="M4 14h10l3-6h13l3 6h11v25H4Z"/><circle cx="24" cy="26" r="11" fill="#e0dfcf"/><circle cx="24" cy="26" r="8" fill="#246c7b"/><circle cx="21" cy="23" r="3" fill="#b5dfd8"/><path stroke="#ffba60" stroke-width="3" d="M35 18h4"/>',
 'ビックカメラ':'<rect x="3" y="7" width="42" height="29" rx="4" fill="#284866"/><path fill="#7ab5d9" d="M7 11h34v21H7z"/><path fill="#e8f3ee" d="M9 29 19 18l6 6 6-8 10 13z"/><path stroke="#284866" stroke-width="4" d="M24 36v5m-9 0h18"/>',
 'BOOKOFF':'<rect fill="#388076" x="6" y="8" width="10" height="33" rx="2"/><rect fill="#cc6442" x="17" y="5" width="10" height="36" rx="2"/><path fill="#d29d4c" d="m27 11 9-2 7 30-9 2z"/><path stroke="#fff6da" d="M9 14h4m7 0h4m-4 20h4m8-16 4-1"/>',
 'ニトリ':'<rect fill="#4b8b7f" x="7" y="10" width="34" height="24" rx="7"/><path stroke="#665747" stroke-width="4" d="M11 34v7m26-7v7"/><path fill="#94c6aa" d="M3 24a5 5 0 0 1 10 0v4h22v-4a5 5 0 0 1 10 0v12H3Z"/><rect fill="#ffdda4" x="17" y="17" width="13" height="10" rx="2"/>',
 'ABC-MART':'<path fill="#487b9c" d="m7 12 9 6 6-4 10 10 11 4v8H5z"/><path stroke="#f6d39b" stroke-width="3" d="m23 20-4 4m9 0-4 4M6 35h37"/>',
 'UNIQLO':'<path fill="#bf5140" d="M5 14 17 6q7 10 14 0l12 8-6 11-4-3v20H15V22l-4 3Z"/><path stroke="#ffdbaf" d="M26 21h5v5h-5z" fill="none"/>'
};
function resourceMark(name){
 const mark=el('span','ls13-monogram');
 mark.setAttribute('aria-hidden','true');
 if(directoryPicks.has(name)){
   mark.classList.add('pick-mark');mark.append(resourcePickArt(directoryPicks.get(name)));
 }else if(Object.hasOwn(resourcePictures,name)){
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 48 48');svg.setAttribute('stroke-linecap','round');
   svg.innerHTML=resourcePictures[name];mark.append(svg);
 }else mark.textContent=Array.from(name.trim())[0]||'↗';
 return mark;
}
function ls13Card(r){
 const a=el('article','ls13-card directory-entry');
 a.dataset.resourceKey=r.key;
 if(directoryPicks.has(r.name))a.dataset.pick=directoryPicks.get(r.name);
 const top=el('div','ls13-card-top'),identity=el('div','resource-id');
 const name=el('h3','',r.name);
name.dataset.hanValue='true';if(/[ぁ-ゖァ-ヺ]/.test(r.name))name.lang='ja';else if(/[\u3400-\u9fff]/.test(r.name)&&!/[驻语术汉书图鲸问腾优简体龙]/.test(r.name)&&!['豆包 Doubao','小红书','微信','携程','小武爸爸','May 的日本情报屋'].includes(r.name)&&activeLocale()==='ja')name.lang='ja';else name.dataset.rubyExclude='true';const p=el('p','',ls13Desc(r));p.lang=activeLocale()==='ja'?'ja':activeLocale()==='zh-Hant'?'zh-Hant':activeLocale()==='zh'?'zh-CN':r.legacy===undefined&&!TOPIC_COPY[r.e]?'en':activeLocale();const host=new URL(r.url).hostname.replace(/^www\./,'');
 const info=el('span','resource-host',host+(ls13IsApp(r)?'  ·  App':''));
 info.dataset.rubyExclude='true';
 identity.append(name,info);
 top.append(resourceMark(r.name),identity,bookmarkButton(r.key));
 a.append(top,p,resourceVisit(r));return a;
}
function ls13SetCat(id){if(id==='all'){ls13Cat=id;ls13Q='';ls13Limit=ls13Batch();ls13Type='all';navigate('apps');return;}navigate('apps-'+id);}
function resourceRelevance(q,r){
 // When a query names a category, prefer it over incidental words in an agency name.
 const term=v141Norm(q);
 const topic=term.length>=2&&v141Norm(ls13GroupName(r.cat)).includes(term);
 return (topic?60:0)+v141Score(term,r.name,r.hay);
}
function matchesResource(q,r){
 return v141Matches(q,r.hay+' '+ls13GroupName(r.cat)+' '+ls13Desc(r));
}
function ls13Directory(){const root=$('life-apps');if(!root||page!=='apps')return;let container=$('ls13-directory');if(!container){container=el('div','ls13-directory');container.id='ls13-directory';root.append(container);}$('apps-grid').hidden=true;$('apps-title').textContent=ls13T('title');$('apps-intro').textContent=ls13T('desc');const rows=ls13Rows();const filters=el('div','ls13-filters');const search=el('input','ls13-search');search.type='search';search.placeholder=ls13T('search');search.setAttribute('aria-label',search.placeholder);search.value=ls13Q;const chips=el('div','ls13-category-grid');const body=el('div','ls13-directory-body');const relations=el('div','ls13-relations');const status=el('p','muted');status.setAttribute('aria-live','polite');const grid=el('div','ls13-res-grid');const more=el('button','secondary',ls13T('next'));more.type='button';const type=el('select','ls13-type');type.setAttribute('aria-label',ls13Label('资源类型','種類','Resource type'));for(const [v,t] of [['all',v26L('全部类型|全種類|All types|모든 유형|Mọi loại|အားလုံး')],['app','App'],['web',ls13Label('网站','サイト','Web directory')],['saved',v26L('只看收藏|保存のみ|Saved only|저장만|Đã lưu|သိမ်းထားသည်')]]){const o=el('option','',t);o.value=v;type.append(o);}type.value=ls13Type;type.onchange=()=>{ls13Type=type.value;ls13Limit=ls13Batch();paint();};filters.append(search,type);const resultsHead=el('div','ls163-result-head');resultsHead.id='ls163-resource-results';const resultTitle=el('h2');const back=el('button','ls163-directory-back',ls13Label('分类目录 ↑','カテゴリー一覧 ↑','Categories ↑'));back.type='button';back.onclick=()=>ls163Reveal(chips);resultsHead.append(resultTitle,back);const sectionTitle=el('div','directory-heading');
 sectionTitle.append(resultTitle,status);resultsHead.prepend(sectionTitle);
 const wifiLink=ls13ToolLink('wifi',Wifi.guide());
 wifiLink.className='wf-directory';
 wifiLink.prepend(V27.icon('wifi'));wifiLink.append(V27.icon('arrow'));
 body.append(resultsHead,wifiLink,grid,more,relations);const shortcuts=el('div','directory-shortcuts');
 for(const id of ['all','visa','work','housing','medical','mobile']){
  const chip=el('button','secondary',id==='all'?ls13T('all'):ls13GroupName(id));chip.type='button';
  chip.dataset.group=id;chip.onclick=()=>chooseCategory(id,false);
  shortcuts.append(chip);
 }
 const priority=new Map([...directoryPicks.keys()].map((name,index)=>[name,index]));
 const rank=name=>priority.get(name)??priority.size;
 container.replaceChildren(filters,shortcuts,chips,body);function paintChips(){
 for(const chip of shortcuts.children)chip.setAttribute('aria-pressed',String(ls13Cat===chip.dataset.group));
 chips.replaceChildren();for(const [id,name] of [['all',ls13T('all')],...LS13_GROUPS.map(g=>[g[0],ls13GroupName(g[0])])]){const b=el('button','ls13-category'+(ls13Cat===id?' selected':''),name);b.type='button';b.setAttribute('aria-pressed',String(ls13Cat===id));b.append(el('small','',String(id==='all'?rows.length:rows.filter(r=>r.cat===id).length)));b.onclick=()=>chooseCategory(id,true);chips.append(b);}
 }
 function chooseCategory(id,reveal){
   ls13Cat=id;ls13Limit=ls13Batch();
   const u=new URL(location.href);u.hash=id==='all'?'apps':'apps-'+id;
   history.replaceState(history.state,'',u);
   paintChips();paint();
   const fold=chips.closest('details');if(fold)fold.open=false;
   if(reveal)requestAnimationFrame(()=>ls163Reveal(resultsHead));
 }
 function paint(){const q=searchNorm(ls13Q);
 wifiLink.hidden=ls13Cat!=='mobile'||!['all','web'].includes(ls13Type)||!!(q&&!v141Matches(q,Wifi.guide()+' wifi Wi-Fi 免费上网 机场网络'));
 const match=rows.filter(r=>(ls13Cat==='all'||r.cat===ls13Cat)&&(ls13Type==='all'||(ls13Type==='saved'?state.favorites.includes(r.key):(ls13Type==='app')===ls13IsApp(r)))&&(!q||matchesResource(q,r)));relations.replaceChildren();if(ls13Cat!=='all'){const g=ls13Group(ls13Cat);const rel=el('div','ls13-link-row');for(const route of g.slice(8))rel.append(ls13RouteLink(route));if(ls13Cat==='bank')rel.append(ls13ToolLink('budget','Budget / 生活費'));if(ls13Cat==='housing')rel.append(ls13ToolLink('rent','Rent / 初期費用'));if(ls13Cat==='visa')rel.append(ls13ToolLink('deadline',ls13T('renewal')));if(ls13Cat==='language')rel.append(ls13ToolLink('han','漢字音比較'),ls13RouteLink('extra-tools'));if(rel.childElementCount)relations.append(el('h3','',ls13T('linked')),rel);}else{relations.append(ls13RouteLink('extra-tools'),ls13RouteLink('family-school'));}resultTitle.textContent=ls13Cat==='all'?ls13Label('全部资源','すべてのリソース','All resources'):ls13GroupName(ls13Cat);status.textContent=String(match.length);grid.replaceChildren(...match.sort((a,b)=>{
 if(!q)return rank(a.name)-rank(b.name);
 return resourceRelevance(q,b)-resourceRelevance(q,a);
 }).slice(0,ls13Limit).map(ls13Card));if(!match.length){
   const empty=el('div','directory-empty');
   const reset=el('button','secondary',v26L('清除筛选|絞り込みを解除|Clear filters|필터 지우기|Xóa bộ lọc|စစ်ထုတ်မှု ဖယ်ရှားရန်'));
   reset.type='button';
   reset.onclick=()=>{
     ls13Q=search.value='';ls13Type=type.value='all';
     chooseCategory('all',false);search.focus();
   };
   const noResults=ls13Type==='saved'
     ?v26L('没有符合条件的收藏。点资源旁的星标即可收藏。|条件に合う保存済みサイトはありません。星印で保存できます。|No saved matches. Use the star to save a resource.|조건에 맞는 즐겨찾기가 없습니다. 별표로 저장하세요.|Không có mục đã lưu phù hợp. Nhấn ngôi sao để lưu.|သိမ်းထားသော ရလဒ် မရှိပါ။ သိမ်းရန် ကြယ်ကို နှိပ်ပါ။')
     :ls13T('no');
   empty.append(el('p','muted',noResults),reset);
   grid.append(empty);
 }
 more.hidden=match.length<=ls13Limit;
 more.textContent=ls13T('next')+' · '+Math.min(ls13Limit,match.length)+' / '+match.length;}
 container.onfavoriteschange=()=>{
   if(ls13Type!=='saved')return;
   const buttons=[...grid.querySelectorAll('[data-bookmark]')];
   const index=buttons.indexOf(document.activeElement);
   paint();
   if(index>=0){
     const next=grid.querySelectorAll('[data-bookmark]');
     (next[Math.min(index,next.length-1)]||type).focus({preventScroll:true});
   }
 };
 search.oninput=()=>{ls13Q=search.value;ls13Limit=ls13Batch();paint();};more.onclick=()=>{const n=grid.children.length;ls13Limit+=ls13Batch();paint();if(grid.children[n])ls163Reveal(grid.children[n]);};paintChips();paint();}
// Add directory records to the existing search and bookmark index without changing old keys.
const ls13OriginalIndex=portalIndex;
portalIndex=function(){const old=ls13OriginalIndex();return [...old,...ls13Rows().filter(r=>r.legacy===undefined).map(r=>({key:r.key,id:r.name,kind:'resource',z:r.name,j:r.name,zdesc:r.z,jdesc:r.j,hay:r.hay+' '+ls13Group(r.cat).slice(1,7).join(' '),resource:r})),...LS13_GROUPS.map(g=>({key:'directory:'+g[0],id:g[0],kind:'resource',z:g[1],j:g[2],zdesc:ls13T('title'),jdesc:ls13T('title'),hay:g.join(' '),directory:true})),...['extra-tools','family-school'].map(id=>({key:'resource-page:'+id,id,kind:'resource',z:ls13L(LS13_ROUTE_LABELS[id]),j:LS13_ROUTE_LABELS[id][1],hay:LS13_ROUTE_LABELS[id].join(' ')+' '+(id==='extra-tools'?'邮编 年号 假名 汉字 日历 祝日 postal kana era holiday':'子女 学校 入学 转学 就学 school enrolment'),resourcePage:true}))];};
KINDS.resource=['实用资源','便利なリソース'];
const ls13OldResult=resultCard;resultCard=function(r){if(r.kind!=='resource')return ls13OldResult(r);if(r.resource)return ls13Card(r.resource);const card=el('article','result-card');card.append(bookmarkButton(r.key),el('h3','',r.directory?ls13GroupName(r.id):ls13L(LS13_ROUTE_LABELS[r.id])));const b=el('button','secondary',ls13T('title')+' →');b.onclick=()=>r.directory?ls13SetCat(r.id):navigate(r.id);card.append(b);return card;};
const ls13OldShow=showEntry;showEntry=function(r){if(r.kind==='resource'){if(r.resource){ls13Cat=r.resource.cat;ls13Q=r.resource.name;ls13Limit=ls13Batch();ls13Type='all';if(page==='apps'){ls13Directory();requestAnimationFrame(()=>ls163Reveal('ls163-resource-results'));}else goWithFocus('apps');}else if(r.directory)ls13SetCat(r.id);else navigate(r.id);return;}if(r.kind==='app'){ls13Cat='all';ls13Q=r.id;ls13Type='all';ls13Limit=ls13Batch();if(page==='apps'){ls13Directory();requestAnimationFrame(()=>ls163Reveal('ls163-resource-results'));}else goWithFocus('apps');return;}return ls13OldShow(r);};
// Date and text utilities; no storage of input values.
const LS13_ERAS=[['明治','Meiji','1868-10-23',1868],['大正','Taisho','1912-07-30',1912],['昭和','Showa','1926-12-25',1926],['平成','Heisei','1989-01-08',1989],['令和','Reiwa','2019-05-01',2019]];
function ls13Era(date){if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!parseDay(date)||date<'1873-01-01')return null;const e=[...LS13_ERAS].reverse().find(x=>date>=x[2]);return e?{name:e[0],year:Number(date.slice(0,4))-e[3]+1}:null;}
function ls13Western(era,year,month,day){const e=LS13_ERAS.find(x=>x[0]===era);if(!e||!Number.isInteger(year)||year<1||year>200)return null;const date=String(e[3]+year-1).padStart(4,'0')+'-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0');const r=ls13Era(date);return r&&r.name===era?date:null;}
function ls13Kana(s,to){return s.replace(/[\uFF66-\uFF9F]+/g,m=>m.normalize('NFKC')).replace(to==='hira'?/[ァ-ヶ]/g:/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+(to==='hira'?-96:96))).replace(to==='hira'?/[ヽヾ]/g:/[ゝゞ]/g,c=>String.fromCharCode(c.charCodeAt(0)+(to==='hira'?-96:96)));}
const LS13_HOLIDAY_NAMES=['元日','成人の日','建国記念の日','天皇誕生日','春分の日','昭和の日','憲法記念日','みどりの日','こどもの日','海の日','山の日','敬老の日','秋分の日','スポーツの日','文化の日','勤労感謝の日'];
const LS13_HOLIDAYS={2026:['01-01','01-12','02-11','02-23','03-20','04-29','05-03','05-04','05-05','07-20','08-11','09-21','09-23','10-12','11-03','11-23'],2027:['01-01','01-11','02-11','02-23','03-21','04-29','05-03','05-04','05-05','07-19','08-11','09-20','09-23','10-11','11-03','11-23']};
const LS13_HOLIDAY_EXTRA={2026:['05-06','09-22'],2027:['03-22']};
function ls13Label(z,j,e){return ls13L([z,j,e,e,e,e]);}
function ls13Field(label,input){const w=el('label','ls13-field');w.append(el('span','',label),input);return w;}
function ls13Input(type='text'){const i=el('input');i.type=type;return i;}
function ls13Button(label,fn){const b=el('button','secondary',label);b.type='button';b.onclick=fn;return b;}
function ls13Panel(k){const p=el('section','ls13-tool');p.id='ls13-tool-'+k;p.append(el('h3','',ls13T(k)));return p;}
function ls13Copy(v){const b=ls13Button(ls13Label('复制','コピー','Copy'),async()=>{try{await navigator.clipboard.writeText(v());b.textContent=ls13Label('已复制','コピー済み','Copied');}catch{b.textContent=ls13Label('请手动复制','手動でコピー','Copy manually');}});return b;}

/* Article readings: local Kuromoji/IPADIC, loaded only on request. */
let lsjFuriganaEngine=null;
function lsjLoadFurigana(){
 if(lsjFuriganaEngine)return lsjFuriganaEngine;
 lsjFuriganaEngine=new Promise((resolve,reject)=>{
  let ended=false;const finish=(err,value)=>{if(ended)return;ended=true;clearTimeout(timer);err?reject(err):resolve(value);};
  const timer=setTimeout(()=>finish(new Error('dictionary timeout')),45000);
  const start=()=>{try{globalThis.kuromoji.builder({dicPath:new URL('assets/furigana/dict/',document.baseURI).pathname}).build((err,t)=>finish(err,t));}catch(e){finish(e);}};
  if(globalThis.kuromoji){start();return;}
  const script=document.createElement('script');script.src=new URL('assets/furigana/kuromoji.js',document.baseURI).href;script.async=true;script.onload=start;script.onerror=()=>{script.remove();finish(new Error('tokenizer unavailable'));};document.head.append(script);
 }).catch(err=>{lsjFuriganaEngine=null;throw err;});
 return lsjFuriganaEngine;
}
function lsjFuriganaPieces(text,tokenizer){
 const pieces=[];
 const plain=s=>{if(s)pieces.push({s});};
 for(const chunk of text.split(/(\s+)/u)){
  if(!chunk)continue;
  if(/^\s+$/u.test(chunk)||!/\p{Script=Han}|々/u.test(chunk)){plain(chunk);continue;}
  const tokens=tokenizer.tokenize(chunk);
  if(tokens.map(t=>t.surface_form).join('')!==chunk){pieces.push({s:chunk,unknown:true});continue;}
  for(const t of tokens){
   const word=t.surface_form;
   if(!/\p{Script=Han}|々/u.test(word)){plain(word);continue;}
   const read=ls13Kana(t.reading||'','hira');
   if(!/^[ぁ-ゖー]+$/u.test(read)){pieces.push({s:word,unknown:true});continue;}
   let a=0,b=word.length,k=read;
   while(a<b&&/[ぁ-ゖァ-ヶ]/u.test(word[a])&&k.startsWith(ls13Kana(word[a],'hira'))){a++;k=k.slice(1);}
   while(b>a&&/[ぁ-ゖァ-ヶ]/u.test(word[b-1])&&k.endsWith(ls13Kana(word[b-1],'hira'))){b--;k=k.slice(0,-1);}
   if(!k||a>=b){pieces.push({s:word,r:read});continue;}
   plain(word.slice(0,a));pieces.push({s:word.slice(a,b),r:k});plain(word.slice(b));
  }
 }
 return pieces;
}
function lsjFuriganaHTML(pieces,to='hira'){
 const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return pieces.map(p=>p.r?'<ruby>'+esc(p.s)+'<rt>'+esc(ls13Kana(p.r,to))+'</rt></ruby>':esc(p.s)).join('');
}
function lsjArticleKana(panel){
 const L=ls13Label,wrap=el('div','lsj-furigana'),input=el('textarea'),mode=el('select'),actions=el('div','ls13-link-row'),preview=el('div','lsj-furigana-preview'),output=el('textarea'),status=el('p','muted'),count=el('small','muted'),format=el('select');
 wrap.dataset.rubyExclude='true';wrap.id='lsj-furigana';input.id='lsj-furigana-input';input.lang='ja';input.rows=6;input.maxLength=10000;input.placeholder='日本語の文章を入力してください。';output.id='lsj-furigana-output';output.rows=4;output.readOnly=true;output.lang='ja';preview.id='lsj-furigana-preview';preview.lang='ja';preview.hidden=true;status.setAttribute('role','status');status.id='lsj-furigana-status';count.setAttribute('aria-live','polite');
 for(const [value,label] of [['ruby-hira',L('汉字上方・平假名','ルビ（ひらがな）','Ruby (hiragana)')],['ruby-kata',L('汉字上方・片假名','ルビ（カタカナ）','Ruby (katakana)')],['all-hira',L('全文平假名','全文ひらがな','All hiragana')],['all-kata',L('全文片假名','全文カタカナ','All katakana')]]){const o=el('option','',label);o.value=value;mode.append(o);}
 mode.id='lsj-furigana-mode';
 for(const [value,label] of [['brackets',L('括号注音','括弧付き','Readings in brackets')],['html','HTML ruby'],['plain',L('原文','原文','Original text')]]){const o=el('option','',label);o.value=value;format.append(o);}format.id='lsj-furigana-format';
 let pieces=null,revision=0;
 const refresh=()=>{if(!pieces)return;const to=mode.value.endsWith('kata')?'kata':'hira',rubyMode=mode.value.startsWith('ruby');preview.replaceChildren();preview.hidden=false;format.disabled=!rubyMode;
  for(const p of pieces){if(rubyMode&&p.r){const ruby=el('ruby');ruby.append(document.createTextNode(p.s),el('rt','',ls13Kana(p.r,to)));preview.append(ruby);}else{const str=rubyMode?p.s:ls13Kana(p.r||p.s,to);if(p.unknown){const mark=el('span','lsj-furigana-unknown',str);mark.title=L('无法确定读音','読みを特定できません','Unknown reading');preview.append(mark);}else preview.append(document.createTextNode(str));}}
  output.value=!rubyMode?pieces.map(p=>ls13Kana(p.r||p.s,to)).join(''):format.value==='html'?lsjFuriganaHTML(pieces,to):format.value==='plain'?pieces.map(p=>p.s).join(''):pieces.map(p=>p.r?p.s+'（'+ls13Kana(p.r,to)+'）':p.s).join('');
  const unknown=pieces.filter(p=>p.unknown).length;status.textContent=unknown?L('有 '+unknown+' 处读音未识别，已保留原文。',unknown+' 箇所の読みが不明のため原文を残しました。',unknown+' unknown readings retained.'):L('转换完成，请核对多音字与人名。','変換完了。固有名詞や複数の読みはご確認ください。','Converted. Check names and ambiguous readings.');
 };
 const reset=()=>{revision++;pieces=null;output.value='';preview.hidden=true;preview.replaceChildren();status.textContent='';count.textContent=input.value.length+' / 10000';convert.disabled=false;};
 const convert=ls13Button(L('文章注音','ふりがな変換','Add readings'),async()=>{const text=input.value;if(!text.trim()){reset();return;}const id=++revision;pieces=null;output.value='';preview.hidden=true;convert.disabled=true;status.textContent=L('正在加载本地读音词典…','読み辞書を読み込み中…','Loading local reading dictionary…');
  try{const tokenizer=/\p{Script=Han}|々/u.test(text)?await lsjLoadFurigana():null;if(id!==revision)return;pieces=tokenizer?lsjFuriganaPieces(text,tokenizer):[{s:text}];refresh();}catch{if(id===revision)status.textContent=L('词典加载失败，请联网后重试。','辞書を読み込めません。接続を確認して再試行してください。','Dictionary unavailable. Check connection and retry.');}finally{if(id===revision)convert.disabled=false;}
 });convert.id='lsj-furigana-convert';convert.className='primary';
 input.oninput=reset;mode.onchange=refresh;format.onchange=refresh;
 const sample=ls13Button(L('示例','例文','Example'),()=>{input.value='今日は日本語を勉強します。\n明日、友達と図書館へ行きます。';reset();});const clear=ls13Button(L('清空','クリア','Clear'),()=>{input.value='';reset();input.focus();});
 actions.append(convert,sample,clear);
 const left=el('div','lsj-text-column'),right=el('div','lsj-text-column'),workspace=el('div','lsj-text-workspace');
 left.append(ls13Field(L('日语文章','日本語の文章','Japanese text'),input),count,ls13Field(L('输出样式','表示形式','Output style'),mode),actions,status);
 right.append(el('h4','',L('注音结果','変換結果','Reading preview')),preview,ls13Field(L('复制格式','コピー形式','Copy format'),format),ls13Field(L('可复制结果','コピー用結果','Copyable result'),output),ls13Copy(()=>output.value));
 output.placeholder=L('转换后可在这里复制结果','変換結果をここからコピー','Copy converted text here');
 workspace.append(left,right);
 wrap.append(el('h4','',L('日语文章振假名','日本語文章のふりがな振り','Japanese article readings')),el('p','muted',L('首次使用需加载词典。原文不上传、不保存。人名、地名和生僻字的读音可能有误。','初回は辞書の読み込みが必要です。入力はブラウザー内で処理し、送信・保存しません。固有名詞・難読語などは誤る場合があります。','First use loads a dictionary; text is processed in your browser, not uploaded or saved. Names and unusual readings may be incorrect.')),workspace,el('p','muted','Kuromoji.js 0.1.2 / IPADIC · Apache-2.0 / dictionary notices'),link('assets/furigana/NOTICE.md','License / dictionary notices ↗','guide-link'));
 panel.append(wrap);reset();
}
function ls13Tools(){if(page!=='extra-tools')return;const root=$('extra-tools-page');root.replaceChildren(el('h1','',ls13T('tools')),el('p','muted',ls13Label('输入内容不保存。','入力内容は保存しません。','Inputs are not saved.')));const grid=el('div','ls13-tool-grid');
 const kana=ls13Panel('kana'),input=el('textarea'),out=el('textarea');input.rows=3;out.rows=3;out.readOnly=true;input.placeholder='こんにちは / コンニチハ';const ka=el('div','ls13-link-row');ka.append(ls13Button('→ ひらがな',()=>{out.value=ls13Kana(input.value,'hira');}),ls13Button('→ カタカナ',()=>{out.value=ls13Kana(input.value,'kata');}),ls13Copy(()=>out.value));const basic=el('div','lsj-text-workspace lsj-kana-basic'),left=el('div','lsj-text-column'),right=el('div','lsj-text-column'),tabs=el('div','lsj-tool-tabs');
 left.append(ls13Field(ls13Label('输入','入力','Input'),input),ka);right.append(ls13Field(ls13Label('结果','結果','Result'),out));out.placeholder=ls13Label('转换结果','変換結果','Conversion result');basic.id='lsj-kana-basic';basic.append(left,right);
 const kb=ls13Button(ls13Label('假名转换','かな変換','Kana conversion'),()=>switchKana(false)),ab=ls13Button(ls13Label('文章注音','文章のふりがな','Article readings'),()=>switchKana(true));kb.id='lsj-kana-tab';ab.id='lsj-article-tab';kb.setAttribute('aria-controls',basic.id);ab.setAttribute('aria-controls','lsj-furigana');tabs.append(kb,ab);kana.append(tabs,basic);lsjArticleKana(kana);
 const article=kana.querySelector('#lsj-furigana');function switchKana(show){basic.hidden=show;article.hidden=!show;kb.setAttribute('aria-pressed',String(!show));ab.setAttribute('aria-pressed',String(show));}switchKana(false);
 const era=ls13Panel('era'),date=ls13Input('date'),result=el('p','ls13-result'),select=el('select');date.min='1873-01-01';for(const e of LS13_ERAS.slice().reverse()){const o=el('option','',e[0]+' / '+e[1]);o.value=e[0];select.append(o);}const year=ls13Input('number'),month=ls13Input('number'),day=ls13Input('number');year.min=month.min=day.min='1';year.value='1';month.value='5';day.value='1';month.max='12';day.max='31';const eraFields=el('div','ls13-inline-fields');eraFields.append(ls13Field('元号',select),ls13Field(ls13Label('年','年','Year'),year),ls13Field(ls13Label('月','月','Month'),month),ls13Field(ls13Label('日','日','Day'),day));const invalid=ls13Label('日期无效或不属于该年号','日付・元号が無効です','Invalid date or era');const directions=el('div','lsj-era-directions'),west=el('section','lsj-tool-card'),east=el('section','lsj-tool-card'),resultBox=el('div','lsj-era-result');
 const toEra=ls13Button('→ 和暦',()=>{const v=ls13Era(date.value);result.textContent=v?v.name+(v.year===1?'元':v.year)+'年'+Number(date.value.slice(5,7))+'月'+Number(date.value.slice(8))+'日':invalid;});
 const toWest=ls13Button('→ 西暦',()=>{result.textContent=ls13Western(select.value,Number(year.value),Number(month.value),Number(day.value))||invalid;});toEra.className=toWest.className='primary';
 west.append(el('h4','',ls13Label('西历 → 和历','西暦 → 和暦','Gregorian → Japanese era')),ls13Field(ls13Label('西历日期','西暦の日付','Gregorian date'),date),toEra);
 east.append(el('h4','',ls13Label('和历 → 西历','和暦 → 西暦','Japanese era → Gregorian')),el('p','muted',ls13Label('选择年号及年月日。','元号と年月日を選択。','Choose the era and date.')),eraFields,toWest);directions.append(west,east);
 result.setAttribute('aria-live','polite');resultBox.append(el('span','lsj-result-label',ls13Label('换算结果','変換結果','Conversion result')),result,ls13Copy(()=>result.textContent));era.append(directions,resultBox,el('p','muted',ls13Label('仅支持1873年改用公历以后；按实际年号生效日期验证。','1873年の改暦以後。元号の開始日を考慮します。','Gregorian dates from 1873 only; era boundaries are checked.')));
 const cal=ls13Panel('calendar');{
 const year=el('select'),month=el('select'),calGrid=el('div','ls13-calendar'),annual=el('div','v2102-holiday-list'),bar=el('div','v2102-calendar-controls');
 const now=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()),currentDay=Number(now.find(x=>x.type==='day').value),currentYear=Number(now.find(x=>x.type==='year').value),currentMonth=Number(now.find(x=>x.type==='month').value);
 const years=Object.keys(LS13_HOLIDAYS).map(Number).sort((a,b)=>a-b);
 for(const y of years){const o=el('option','',String(y));o.value=String(y);year.append(o);}for(let m=1;m<=12;m++){const o=el('option','',String(m));o.value=String(m);month.append(o);}
 year.id='ls13-calendar-year';month.id='ls13-calendar-month';year.value=String(years.includes(currentYear)?currentYear:years[years.length-1]);month.value=String(currentMonth);
 const prev=el('button','secondary',ls13Label('上个月','前月','Previous month')),next=el('button','secondary',ls13Label('下个月','翌月','Next month')),today=el('button','secondary',ls13Label('本月','今月','This month'));prev.type=next.type=today.type='button';
 const weekdays=ls13L(['日 一 二 三 四 五 六','日 月 火 水 木 金 土','Sun Mon Tue Wed Thu Fri Sat','일 월 화 수 목 금 토','CN T2 T3 T4 T5 T6 T7','နွေ လာ ဂါ ဟူး တေး ကြာ နေ']).split(' ');
 const localDate=new Intl.DateTimeFormat(LSJLocale.html(activeLocale()),{weekday:'long',year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
 const legend=el('div','ls13-week-key');
 const todayLabel=ls13L(['今天','今日','Today','오늘','Hôm nay','ယနေ့']);
 for(const [kind,label] of [
  ['saturday',ls13L(['周六','土曜日','Saturday','토요일','Thứ Bảy','စနေ'])],
  ['sunday',ls13L(['周日','日曜日','Sunday','일요일','Chủ nhật','တနင်္ဂနွေ'])],
  ['holiday',ls13L(['祝日与法定休日','祝日・休日','Public holiday','공휴일','Ngày lễ','ရုံးပိတ်ရက်'])],
  ['current',todayLabel]
 ])legend.append(el('span',kind,label));
 const renderCal=()=>{calGrid.replaceChildren();annual.replaceChildren();const y=Number(year.value),m=Number(month.value);if(!LS13_HOLIDAYS[y]||m<1||m>12)return;
 const dates=Object.fromEntries(LS13_HOLIDAYS[y].map((d,i)=>[d,LS13_HOLIDAY_NAMES[i]]));for(const d of LS13_HOLIDAY_EXTRA[y])dates[d]=y===2026&&d==='09-22'?'国民の休日':'振替休日';
 for(const [i,d] of weekdays.entries()){const w=el('strong','ls13-week',d);w.classList.toggle('sunday',i===0);w.classList.toggle('saturday',i===6);calGrid.append(w);}
 const first=new Date(Date.UTC(y,m-1,1)).getUTCDay();for(let i=0;i<first;i++)calGrid.append(el('span','ls13-day blank'));
 for(let d=1;d<=new Date(Date.UTC(y,m,0)).getUTCDate();d++){const key=String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'),dow=(first+d-1)%7,cell=el('div','ls13-day'+(dates[key]?' holiday':'')+(dow===0?' sunday':dow===6?' saturday':''));cell.dataset.date=y+'-'+key;
  const date=el('time','',String(d));date.dateTime=cell.dataset.date;
  date.setAttribute('aria-label',localDate.format(new Date(Date.UTC(y,m-1,d))));
  if(d===currentDay&&m===currentMonth&&y===currentYear)cell.setAttribute('aria-current','date');
  cell.append(date);if(dates[key]){const name=el('small','',dates[key]);name.lang='ja';cell.append(name);}calGrid.append(cell);}
 for(const [d,name] of Object.entries(dates).sort((a,b)=>a[0].localeCompare(b[0]))){const row=el('div','v2102-holiday-row');row.dataset.date=y+'-'+d;const day=el('time','',d.replace('-','/'));day.dateTime=y+'-'+d;const n=el('span','',name);n.lang='ja';row.append(day,n);annual.append(row);}
 prev.disabled=y===years[0]&&m===1;next.disabled=y===years[years.length-1]&&m===12;today.disabled=!years.includes(currentYear);
  legend.lastChild.hidden=y!==currentYear||m!==currentMonth;
 };
 const shift=delta=>{const d=new Date(Date.UTC(Number(year.value),Number(month.value)-1+delta,1)),y=d.getUTCFullYear();if(!years.includes(y))return;year.value=String(y);month.value=String(d.getUTCMonth()+1);renderCal();};
 prev.onclick=()=>shift(-1);next.onclick=()=>shift(1);today.onclick=()=>{if(!years.includes(currentYear))return;year.value=String(currentYear);month.value=String(currentMonth);renderCal();};year.onchange=month.onchange=renderCal;
 bar.append(ls13Field(ls13Label('年份','年','Year'),year),ls13Field(ls13Label('月份','月','Month'),month),prev,next,today);
 const all=el('details','v2102-holiday-year');all.append(el('summary','',ls13Label('查看全年祝日与法定休日','年間の祝日・休日一覧','All holidays in selected year')),annual);
 cal.append(bar,legend,calGrid,all,link('https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html','内閣府 · 2026–2027 ↗','guide-link'),el('p','muted',ls13Label('内阁府已公布的2026–2027祝日与法定休日；2028年数据预计2027年2月公布。六曜未收录。','内閣府公表の2026～2027年の祝日・休日。2028年分は2027年2月公表予定。六曜は未収録。','Official 2026–2027 holidays. The 2028 list is scheduled for February 2027. Rokuyo is not included.')));renderCal();
 }
 const postal=ls13Panel('postal'),pi=ls13Input(),po=el('div','ls13-result');pi.maxLength=8;pi.inputMode='numeric';pi.placeholder='100-0001';const file=ls13Input('file');file.accept='.csv,text/csv';let postalData=null;file.onchange=async()=>{try{const f=file.files[0];if(!f||f.size>50*1024*1024)throw Error();postalData=new Map();for(const line of (await f.text()).split(/\r?\n/)){const c=ls13CSV(line);if(c.length>=9&&/^\d{7}$/.test(c[2])){const v=c.slice(6,9).join(' ');postalData.set(c[2],[...(postalData.get(c[2])||[]),v]);}}po.textContent=postalData.size.toLocaleString()+' postal codes';}catch{postalData=null;po.textContent=ls13Label('无法读取UTF-8 CSV','UTF-8 CSVを読めません','Cannot read UTF-8 CSV');}};const postalLookup=async()=>{const q=pi.value.normalize('NFKC').replace(/[-\s]/g,'');if(!/^\d{7}$/.test(q)){po.textContent=ls13Label('请输入7位邮编','7桁の郵便番号を入力','Enter seven digits');return;}try{let rows=postalData?.get(q);if(!postalData){const r=await fetch('assets/postal/'+q.slice(0,3)+'.json');if(!r.ok)throw Error();rows=(await r.json())[q];}po.textContent=rows?.join('\n')||ls13Label('未找到，请到日本邮便核实','見つかりません。日本郵便で確認','No result; check Japan Post');}catch{po.textContent=ls13Label('全国数据尚未安装，请导入CSV或使用官方查询。','全国データ未導入。CSVまたは公式検索を利用。','National data not installed. Import CSV or use the official lookup.');}};postal.lookupCode=code=>{pi.value=code;return postalLookup();};postal.append(ls13Field('〒',pi),ls13Button(ls13Label('查询','検索','Search'),postalLookup),po,ls13Copy(()=>po.textContent),link('https://www.post.japanpost.jp/zipcode/','日本郵便 郵便番号検索 ↗','guide-link'),link('https://www.post.japanpost.jp/service/search/zipcode/download/utf-zip.html','日本郵便 UTF-8 CSV ↗','guide-link'),ls13Field(ls13Label('可选：导入解压后的官方UTF-8 CSV（仅本地）','任意：公式UTF-8 CSVを解凍して読み込む','Optional: import extracted official UTF-8 CSV (local only)'),file));
 const forms=ls13Panel('forms'),fi=el('textarea'),fo=el('div','ls13-result');fi.rows=3;fi.placeholder='学國夢緣';forms.append(ls13Field(ls13Label('输入汉字','漢字を入力','Enter Han characters'),fi),ls13Button(ls13Label('查询字形','字形を検索','Compare forms'),async()=>{const chars=Array.from(fi.value).filter(isHan).slice(0,32);fo.textContent='…';try{await hanLoad();const entries=await Promise.all(chars.map(hanData));fo.replaceChildren();for(const d of entries){const row=el('div','ls13-form-row');for(const [label,value,lang] of [['原字',d.c,hanGlyphLang()],['简体',d.simp,'zh-CN'],['繁體',d.trad,'zh-Hant'],['日本',d.japan,'ja']]){const v=el('div');v.append(el('small','',label));const t=el('strong','',Array.isArray(value)?value.join(' / ')||'—':value);t.lang=lang;t.dataset.hanValue='true';v.append(t);row.append(v);}fo.append(row);}if(!entries.length)fo.textContent='—';}catch{fo.textContent=ls13Label('字库加载失败','データの読み込み失敗','Unable to load Han data');}}),fo,ls13ToolLink('han','漢字音比較'),el('p','muted',ls13Label('逐字候选，并非语境化全文翻译。','文字単位の候補であり、文脈に基づく変換ではありません。','Character candidates, not contextual text conversion.')));
 const shortcuts=ls13Panel('renewal');shortcuts.append(ls13ToolLink('deadline',ls13T('renewal')),ls13RouteLink('support-1',ls13T('emergency')),ls13RouteLink('support-2'),ls13RouteLink('support-4'),ls13RouteLink('apps'),ls13RouteLink('words'),ls13RouteLink('phrases'),link('https://riben.net/tool/exchange',ls13Label('日元汇率（外部参考）','為替（外部参照）','Exchange rates (external)')+' ↗','guide-link'));grid.append(kana,era,cal,postal,forms,shortcuts);root.append(grid);}
function ls13CSV(line){const result=[];let value='',quote=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(quote&&line[i+1]==='"'){value+='"';i++;}else quote=!quote;}else if(c===','&&!quote){result.push(value);value='';}else value+=c;}result.push(value);return result;}
function ls13Family(){if(page!=='family-school')return;const root=$('family-school-page');const zh=[['确认就学对象','外国籍学龄儿童可以申请进入日本公立小学及中学。义务就学责任与日本国籍儿童有所区别，但希望就学的儿童应获得入学机会。'],['联系居住地教育委员会','向市区町村的教育委员会或学务担当咨询。新入学、海外转入、国内转学的办理方式可能不同。'],['准备材料','询问是否需要孩子及监护人的在留卡、住民登记信息、既往学籍和健康资料。不假定每地都要求同一套材料。'],['确认学校及安排','确认指定校、入学日期、班级、说明会、体检、学用品及通学路线。学区外就学或年级调整应向教育委员会提出。'],['语言和生活支援','询问日本语指导、翻译、就学援助、学校午餐及放课后支援；公立义务教育学校原则上不收学费，但用品和餐费等可能另计。']];const ja=[['就学の対象を確認','外国籍の学齢期の子どもも公立小・中学校への就学を希望できます。'],['教育委員会に相談','居住地の市区町村の教育委員会等へ、新入学・海外からの転入・国内転校について相談します。'],['書類の確認','在留カード、住民登録、以前の学校や健康の資料など、必要書類を個別に確認します。'],['学校と日程の確認','指定校、学年、入学日、説明会、健康診断、学用品と通学経路を確認します。'],['日本語・生活支援','日本語指導、通訳、就学援助、給食、放課後支援について相談します。授業料以外に学用品等の費用が生じる場合があります。']];const en=[['Eligibility','Foreign children of school age may request admission to public elementary and junior high schools. Compulsory attendance obligations differ from those for Japanese nationals.'],['Contact the board of education','Ask the municipality where you live about new enrolment or transfer procedures.'],['Confirm documents','Ask about residence cards, resident registration, previous school and health records. Requirements vary.'],['Confirm the school and dates','Check the designated school, grade, enrolment date, orientation, health checks, supplies and commute.'],['Ask about support','Ask about Japanese instruction, interpreting, financial assistance, school meals and after-school care. Public compulsory education does not generally charge tuition; other costs may apply.']];const l=activeLocale(),items=l==='zh'||l==='zh-Hant'?zh:l==='ja'?ja:en.map(row=>row.map(t=>localizedEnglish(t,l)));root.replaceChildren(el('h1','',ls13T('family')),el('p','muted',ls13Label('独立编写的办理指引，具体条件以教育委员会为准。','独自に整理した案内です。詳細は教育委員会に確認してください。','Independent overview. Confirm requirements with the local board of education.')));const panel=el('div','ls13-family-list');items.forEach(([title,desc],i)=>{const row=el('article','ls13-card');row.append(el('span','eyebrow',v111T('步骤','手順','Step','단계','Bước','အဆင့်')+' '+String(i+1).padStart(2,'0')),el('h2','',title),el('p','',desc));panel.append(row);});root.append(panel,link('https://www.mext.go.jp/a_menu/shotou/clarinet/003/1320860.htm','文部科学省 外国人児童生徒のための就学ガイドブック ↗','guide-link'),link('https://www.mext.go.jp/a_menu/shotou/clarinet/004/1415154_00018.html','文部科学省 令和8年8月28日改訂指針 ↗','guide-link'),ls13RouteLink('support-0'),ls13RouteLink('apps'));}
// Compact category hub on home and guide; keep prior navigation routes and mobile dock intact.
function ls13Hub(){const hub=el('section','ls13-home-hub');const head=el('div','ls13-hub-title');head.append(el('h2','',ls13T('title')),ls13RouteLink('apps',ls13T('all')+' →'));const g=el('div','ls13-home-grid');for(const cat of ['visa','work','housing','study','transport','medical','shopping','utilities','language','bank','weather','education']){const b=el('button','ls13-home-tile',ls13GroupName(cat));b.type='button';b.append(el('small','',String(ls13Rows().filter(r=>r.cat===cat).length)+' ↗'));b.onclick=()=>ls13SetCat(cat);g.append(b);}const quick=el('div','ls13-link-row');quick.append(ls13RouteLink('extra-tools'),ls13RouteLink('words'),ls13RouteLink('phrases'),ls13RouteLink('family-school'));hub.append(head,g,quick);return hub;}
const ls13OldChrome=renderReleaseChrome;renderReleaseChrome=function(){ls13OldChrome();for(const node of document.querySelectorAll('#portal-nav a[href="#apps"] .nav-label-full,#portal-nav a[href="#apps"] .nav-label-short'))node.textContent=ls13T('title');const appsNav=document.querySelector('#portal-nav a[href="#apps"]');appsNav?.setAttribute('aria-label',ls13T('title'));if(page==='apps'){ls13Directory();const h=$('page-heading').querySelector('h1');if(h)h.textContent=ls13T('title');}if(page==='extra-tools')ls13Tools();if(page==='family-school')ls13Family();if(page==='home'){const root=$('home-links');root.querySelector('.ls13-home-hub')?.remove();const hub=ls13Hub();const quick=root.querySelector('.d2-quick');if(quick)quick.after(hub);else root.prepend(hub);}if(page==='guide'){$('career-entry-slot').querySelector('.ls13-home-hub')?.remove();$('career-entry-slot').append(ls13Hub());}if(page==='tools')ls13ToolTab();if(activeLocale()==='zh-Hant')translateTraditionalDOM(document.body);};

function ls13ToolTab(){const tabs=$('tools-tabs');if(tabs&&!tabs.querySelector('.ls13-more-tools')){const a=ls13RouteLink('extra-tools');a.classList.add('ls13-more-tools');tabs.append(a);}}
const ls13OriginalTools=renderTools;renderTools=function(){ls13OriginalTools();ls13ToolTab();};
