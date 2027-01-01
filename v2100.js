'use strict';
const V2100_LABELS={
 taishukanClassicJP:['日本高中·大修馆（2022审定）','日本・高校大修館（2022年検定）','Japan: Taishukan high school (2022)','일본 고등학교 다이슈칸','Nhật: THPT Taishukan','ဂျပန် အထက်တန်း'],
 chikumaReaderJP:['日本高中补充教材·筑摩书房','日本・高校副教材 筑摩書房','Japan: Chikuma supplementary reader','일본 고등학교 보충 교재','Nhật: tài liệu bổ trợ THPT','ဂျပန် ဖြည့်စွက်စာ'],
 poetry:['中日古诗文','漢詩・漢文','Classical Chinese literature','한시·한문','Văn học cổ Trung Hoa','တရုတ် ရှေးစာပေ'],
 apps:['网站与APP','サイト・アプリ','Websites & apps','웹사이트·앱','Trang web & ứng dụng','ဝက်ဘ်ဆိုက်နှင့် အက်ပ်'],
 quick:['生活快捷工具','生活クイックツール','Quick life tools','생활 바로가기','Công cụ nhanh','လူနေမှု အမြန်ကိရိယာ'],
 kana:['假名・文章注音','かな・ふりがな','Kana & furigana','가나·후리가나','Kana & furigana','Kana နှင့် Furigana'],
 primary:['中国小学','中国・小学校','China: primary','중국 초등학교','Tiểu học Trung Quốc','တရုတ် မူလတန်း'],
 middle:['中国初中','中国・中学校','China: junior high','중국 중학교','THCS Trung Quốc','တရုတ် အလယ်တန်း'],
 senior:['中国高中（2025修订课标）','中国・高校（2025年改訂課程）','China: high school (2025 standards)','중국 고등학교 (2025)','THPT Trung Quốc (2025)','တရုတ် အထက်တန်း (2025)'],
 extra:['名家与课外拓展','名家・発展作品','Additional classics','명작·심화','Tác phẩm mở rộng','ထပ်ဆင့် စာပေ'],
 layout:['阅读方式','表示形式','Reading layout','읽기 방식','Kiểu đọc','ဖတ်ပုံ'],
 parallel:['逐句对照','一節ずつ対照','Parallel reading','구절 대조','Đối chiếu từng câu','တစ်ကြောင်းချင်း'],
 sections:['分栏阅读','項目別表示','Separate sections','항목별 읽기','Đọc theo mục','အပိုင်းလိုက်'],
 autoLayout:['自动布局','自動表示','Automatic layout','자동 배치','Bố cục tự động','အလိုအလျောက်'],
 backCatalog:['返回作品目录','作品一覧へ','Back to catalog','목록으로','Về danh mục','စာရင်းသို့'],
 kind:['体裁','作品の種類','Literary form','문학 형식','Thể loại','စာပေအမျိုးအစား'],
 prose:['文言文','古文・漢文','Classical prose','고문','Cổ văn','ရှေးစကားပြေ'],
 verse:['诗词曲','漢詩・詞・曲','Poetry','시·사·곡','Thơ và từ','ရှေးကဗျာ'],
 scope:['课标选段范围','課程の指定範囲','Curriculum selection','교육과정 범위','Phạm vi chương trình','သင်ရိုးအပိုင်း'],
 highJP:['日本高中教材','日本・高校教科書','Japan: high school','일본 고등학교 교과서','SGK THPT Nhật Bản','ဂျပန် အထက်တန်း'],
 oldHighJP:['日本高中教材（旧版）','日本・高校教科書（旧版）','Japan: high school (older edition)','일본 고등학교 구판','SGK THPT Nhật Bản (bản cũ)','ဂျပန် အထက်တန်း (ယခင်)'],
 middleJP:['日本初中数字补充教材','日本・中学校デジタル補助教材','Japan: junior high digital supplement','일본 중학교 디지털 보충 교재','Tài liệu số THCS Nhật Bản','ဂျပန် အလယ်တန်း ဒစ်ဂျစ်တယ် ဖြည့်စွက်စာ'],
 shared:['中日共同篇目','日中共通','Shared selections','중일 공통','Chung Nhật–Trung','တရုတ်-ဂျပန် နှစ်နိုင်ငံ'],
 japan:['日本教材及补充教材','日本の教科書・補助教材','Japanese textbooks & supplements','일본 교과서·보충 교재','SGK và tài liệu Nhật Bản','ဂျပန် ကျောင်းစာနှင့် ဖြည့်စွက်စာ'],
 all:['全部','すべて','All','전체','Tất cả','အားလုံး'],
 saved:['已收藏','お気に入り','Saved','즐겨찾기','Đã lưu','သိမ်းထားသည်'],
 search:['搜索篇名、作者、原文','題名・作者・本文を検索','Search title, author or text','제목·작가·시구 검색','Tìm tên, tác giả, câu thơ','ခေါင်းစဉ်၊ ကဗျာဆရာ ရှာရန်'],
 random:['随机一篇','ランダム','Random work','무작위','Bài ngẫu nhiên','ကျပန်း ကဗျာ'],
 original:['作品原文','原文','Original','원문','Nguyên văn','မူရင်း'],
 kun:['参考训读（書き下し文）','参考書き下し文','Reference kundoku','참고 훈독','Cách đọc kundoku','ကိုးကား ဂျပန်ဖတ်ပုံ'],
 ja:['现代日语译文','現代語訳','Modern Japanese translation','현대 일본어 번역','Bản dịch Nhật hiện đại','ခေတ်သစ် ဂျပန်ဘာသာပြန်'],
 zh:['中文释义','中国語の意味','Chinese explanation','중국어 풀이','Giải nghĩa tiếng Trung','တရုတ် အဓိပ္ပါယ်'],
 pinyin:['普通话拼音','中国語ピンイン','Mandarin pinyin','중국어 병음','Pinyin','ပင်ယင်'],
 ruby:['显示假名','ふりがな','Furigana','후리가나','Furigana','ဖူရိဂန'],
 recite:['背诵模式','暗唱モード','Recite mode','암송 모드','Chế độ học thuộc','အလွတ်ကျက်'],
 reveal:['显示原文','原文を表示','Reveal original','원문 보기','Hiện nguyên văn','မူရင်းပြရန်'],
 print:['打印当前作品','この作品を印刷','Print poem','시 인쇄','In bài thơ','ကဗျာ ပုံနှိပ်'],
 sources:['收录与出处','収録根拠・参考資料','Curriculum & references','수록 근거·자료','Nguồn chương trình và tham khảo','သင်ရိုးနှင့် ကိုးကားချက်'],
 lookup:['逐字查询 · 历史音韵','漢字・歴史音の検索','Character & historical sound lookup','한자·역사음 검색','Tra chữ và âm lịch sử','စာလုံးနှင့် ရှေးအသံ ရှာရန်'],
 empty:['没有匹配篇目','該当作品なし','No matching poems','검색 결과 없음','Không tìm thấy','မတွေ့ပါ'],
 study:['双语学习版','対訳学習版','Bilingual study','대역 학습','Bản học song ngữ','နှစ်ဘာသာ လေ့လာရန်'],
 text:['原文版','原文のみ','Original only','원문만','Chỉ nguyên văn','မူရင်းသာ'],
 index:['篇目索引','題名索引','Catalog only','목록만','Chỉ mục','စာရင်းသာ'],
 status:['内容完成度','収録状況','Content status','수록 상태','Mức độ hoàn thành','ပါဝင်မှုအခြေအနေ'],
 period:['朝代','時代','Dynasty / period','시대','Triều đại','ခေတ်'],
 author:['作者','作者','Author','작가','Tác giả','စာရေးသူ'],
 previous:['上一页','前へ','Previous','이전','Trước','ယခင်'],
 next:['下一页','次へ','Next','다음','Tiếp','နောက်'],
 classicsJP:['日本高中古典探究','日本・高校古典探究','Japan: advanced classics','일본 고교 고전탐구','Nhật: cổ điển nâng cao','ဂျပန် အထက်တန်း ရှေးစာပေ'],
 sanseidoMiddleJP:['日本初中·三省堂（令和7年度）','日本・中学三省堂（令和7年度）','Japan: Sanseido junior high (2025)','일본 중학교','Nhật: THCS Sanseido','ဂျပန် အလယ်တန်း'],
 taishukanJP:['日本高中·大修馆（2021审定）','日本・高校大修館（2021年検定）','Japan: Taishukan high school (2021)','일본 고등학교','Nhật: THPT Taishukan','ဂျပန် အထက်တန်း'],
 buneidoJP:['日本高中·文英堂（2021审定）','日本・高校文英堂（2021年検定）','Japan: Buneido high school (2021)','일본 고등학교','Nhật: THPT Buneido','ဂျပန် အထက်တန်း'],
 middleTextJP:['日本初中教科书','日本・中学校教科書','Japan: junior high textbook','일본 중학교 교과서','SGK THCS Nhật','ဂျပန် အလယ်တန်း စာအုပ်'],
 oldSelectedJP:['日本高中精选国語総合（旧版）','日本・高校精選国語総合（旧版）','Japan: older selected Japanese','일본 고등학교 구판','SGK THPT Nhật bản cũ','ဂျပန် အထက်တန်း ယခင်စာအုပ်'],
 oldClassicsBJP:['日本高中古典B（旧版）','日本・高校古典B（旧版）','Japan: older Classics B','일본 고교 고전 B 구판','Cổ điển B bản cũ','ဂျပန် ရှေးစာပေ B ယခင်'],
 oldClassicsAJP:['日本高中古典A（旧版）','日本・高校古典A（旧版）','Japan: older Classics A','일본 고교 고전 A 구판','Cổ điển A bản cũ','ဂျပန် ရှေးစာပေ A ယခင်'],
 missingText:['本条目前仅有可核对的篇目信息，原文与解读尚未录入。','題名・出典のみ。本文と解説は未収録です。','Catalog record only; original and study layers are pending.','제목과 출처만 수록했습니다.','Chỉ có tên và nguồn, chưa có văn bản.','ခေါင်းစဉ်နှင့် ရင်းမြစ်သာ ရှိသည်။'],
 missingStudy:['本条目已收录通行原文；训读、假名、拼音与中日解读尚未补齐。','通行本文を収録。訓読・ふりがな・ピンイン・対訳は未収録です。','Common original text is available; kundoku, pinyin and translations are pending.','원문만 제공하며 훈독·병음·번역은 미수록입니다.','Có nguyên văn; chưa có kundoku, pinyin và bản dịch.','မူရင်းရှိပြီး ဖတ်ပုံနှင့် ဘာသာပြန် မပါသေးပါ။'],
 note:['中国2022义教课标：小学75首、初中40首诗词曲及20组文言文；高中2025修订课标40首诗词曲及32组文言文。组合篇目可拆分阅读。名家拓展另计，日本仅标注有明确教材或副教材出处的篇目。通行原文及本站参考训读和原创译文尚未全部专业校勘。','中国の2022年義務教育課程・2025年高校課程の推薦作品と発展作品。複数作品を含む項目は分割して表示。本文・参考訓読・独自訳は全件校訂済みではありません。','Chinese curriculum selections (2022 compulsory education and 2025 high school), supplementary classics and documented Japanese textbook selections. Grouped selections may have separate records. Reference readings and original translations are not fully collated.','중국 2022·2025 교육과정 및 심화 작품. 본문과 독자 번역은 전체 교정 전입니다.','Tác phẩm chương trình Trung Quốc 2022 và 2025 cùng tác phẩm mở rộng. Văn bản và bản dịch tham khảo chưa được hiệu đính toàn bộ.','တရုတ် ၂၀၂၂ နှင့် ၂၀၂၅ သင်ရိုး၊ ထပ်ဆင့်စာပေ။ ကိုးကားဖတ်ပုံနှင့် ဘာသာပြန်များကို အားလုံး မစစ်ဆေးရသေးပါ။']
};
const v2100L=k=>v172L(V2100_LABELS[k]);
const SCOPE_LABELS = {
 "指定十二章": [
  "指定の12章",
  "12 assigned chapters",
  "지정된 12장",
  "12 chương được chỉ định",
  "သတ်မှတ်ထားသော အခန်း ၁၂ ခန်း"
 ],
 "孟子三则": [
  "『孟子』三編",
  "Three passages from Mencius",
  "맹자 세 편",
  "Ba đoạn trong Mạnh Tử",
  "မုန့်ဇီမှ ကောက်နုတ်ချက် ၃ ပုဒ်"
 ],
 "指定节选": [
  "指定の抜粋",
  "Assigned excerpt",
  "지정 발췌문",
  "Đoạn trích được chỉ định",
  "သတ်မှတ်ထားသော ကောက်နုတ်ချက်"
 ],
 "必修": [
  "必修",
  "Required",
  "필수",
  "Bắt buộc",
  "မသင်မနေရ"
 ],
 "选择性必修": [
  "選択必修",
  "Required elective",
  "선택 필수",
  "Tự chọn bắt buộc",
  "မဖြစ်မနေ ရွေးချယ်ရသော ဘာသာ"
 ],
 "选修": [
  "選択",
  "Elective",
  "선택",
  "Tự chọn",
  "ရွေးချယ်ဘာသာ"
 ],
 "两段": [
  "2段落",
  "Two paragraphs",
  "두 문단",
  "Hai đoạn",
  "စာပိုဒ် ၂ ပိုဒ်"
 ],
 "2025版调整排列次序": [
  "2025年版で収録順を変更",
  "Order revised in 2025",
  "2025년판 수록 순서 변경",
  "Đổi thứ tự trong bản 2025",
  "၂၀၂၅ မူတွင် အစီအစဉ် ပြောင်းထားသည်"
 ],
 "2025版明确三段": [
  "2025年版で指定された3段落",
  "Three passages specified in 2025",
  "2025년판 지정 세 문단",
  "Ba đoạn được chỉ định trong bản 2025",
  "၂၀၂၅ မူတွင် သတ်မှတ်ထားသော စာပိုဒ် ၃ ပိုဒ်"
 ],
 "第8、12、15、22、24、27、33、81章": [
  "第8・12・15・22・24・27・33・81章",
  "Chapters 8, 12, 15, 22, 24, 27, 33 and 81",
  "제8·12·15·22·24·27·33·81장",
  "Chương 8, 12, 15, 22, 24, 27, 33 và 81",
  "အခန်း 8၊ 12၊ 15၊ 22၊ 24၊ 27၊ 33 နှင့် 81"
 ],
 "通行本，章节存在异文": [
  "通行本を使用。章ごとに異文あり",
  "Standard text, with variant readings in some chapters",
  "통행본 기준, 일부 장에 이문 있음",
  "Theo bản phổ biến, một số chương có dị bản",
  "အသုံးများသောမူရှိ အချို့အခန်းများတွင် စာသားကွဲများ ရှိသည်"
 ],
 "2025版指定": [
  "2025年版の指定範囲",
  "2025 selection",
  "2025년판 지정 범위",
  "Phạm vi bản 2025",
  "၂၀၂၅ မူ သတ်မှတ်ချက်"
 ],
 "2020版范围不同": [
  "2020年版とは範囲が異なる",
  "The 2020 selection differs",
  "2020년판과 범위가 다름",
  "Phạm vi khác bản 2020",
  "၂၀၂၀ မူနှင့် သတ်မှတ်ချက် ကွဲပြားသည်"
 ],
 "2025课标指定": [
  "2025年の課程基準で指定",
  "2025 curriculum selection",
  "2025년 교육과정 지정",
  "Theo chương trình 2025",
  "၂၀၂၅ သင်ရိုး သတ်မှတ်ချက်"
 ],
 "古代文论选段": [
  "古代文学論の抜粋",
  "Excerpts from classical literary criticism",
  "고대 문학 이론 발췌문",
  "Trích đoạn lý luận văn học cổ đại",
  "ရှေးဟောင်း စာပေဝေဖန်ရေးမှ ကောက်နုတ်ချက်များ"
 ]
};
function curriculumScope(scope){
 const cjk=['zh-CN','zh-Hant','ja','zh'].includes(activeLocale());
 const sep=cjk?'：':': ';
 const note=el('p','tool-note',v2100L('scope')+sep);
 // Translate instructions separately from the quoted first and last words.
 scope.replace('2025版指定敢问','2025版指定：敢问').split('；').forEach((part,i)=>{
  if(i)note.append(cjk?'；':' · ');
  const [label,quotes]=part.split('：');
  note.append(SCOPE_LABELS[label]?v172L([label,...SCOPE_LABELS[label]]):label);
  if(quotes){
   const text=el('span','',quotes.replaceAll('至',' … '));
   text.lang='zh-CN';text.dataset.hanValue='true';
   note.append(sep,text);
  }
 });
 return note;
}
let V2100_WORKS=typeof V2100_POEMS==="undefined"?[]:[...V2100_POEMS,...V2100_LITERATURE];
V1700_TX.resources=V2100_LABELS.apps;
V1700_TX.poetry=V2100_LABELS.poetry;
V15_ROUTES.push(['classical-poetry',...V2100_LABELS.poetry.slice(0,3)]);
V1700_LANG.push(['classical-poetry','poetry','words']);
const V2100_SOURCES={
 taishukanClassicJP:['大修館『精選 古典探究』2022年検定 p.211（教科書LOD）','https://jp-textbook.github.io/AA/100000036/103'],
 chikumaReaderJP:['筑摩書房『ちくま古典講読』副教材・目次','https://file.chikumashobo.co.jp/kyoukasho/textbook/subtext/koten-koudoku.html'],
 sanseidoMiddleJP:['三省堂 令和7年度『現代の国語』1年「矛盾」教材FAQ','https://tb.sanseido-publ.co.jp/faq/qaj-school/faqj-kokugo/'],
 taishukanJP:['大修館『新編 言語文化』2021年検定編修趣意書（教科書LOD）','https://jp-textbook.github.io/AC/100000000/585/'],
 buneidoJP:['文英堂『言語文化』2021年検定「矛盾」（教科書LOD）','https://jp-textbook.github.io/AA/100000025/637'],
 primary:['中国教育部《义务教育语文课程标准（2022年版）》附录1','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582344386456.pdf'],
 middle:['中国教育部《义务教育语文课程标准（2022年版）》附录1','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582344386456.pdf'],
 senior:['《普通高中语文课程标准（2017年版2020年修订）》附录1','https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517522412911080.pdf'],
 highJP:['三省堂『精選 言語文化 改訂版』教材一覧','https://tb.sanseido-publ.co.jp/h-school/08-seisengenbun/'],
 oldHighJP:['三省堂『高等学校国語総合 古典編 改訂版』（平成29年度）','https://tb.sanseido-publ.co.jp/h-school/hs-kokugo/29-hkokugosogo/'],
 middleJP:['三省堂 令和7年度『現代の国語』小さなデジタル図書館（補充教材）','https://tbqr.sanseido-publ.co.jp/07gk2/89/'],
 middleTextJP:['三省堂 令和7年度『現代の国語2』漢詩の世界・朗読音声（136ページ）','https://tbqr.sanseido-publ.co.jp/07gk2/136/'],
 classicsJP:['三省堂『精選 古典探究 古文編・漢文編』教材一覧','https://tb.sanseido-publ.co.jp/h-school/05-seisenkotan/'],
 oldSelectedJP:['三省堂 平成29年度『精選 国語総合 改訂版』教材一覧','https://tb.sanseido-publ.co.jp/29/kokugo/29seisen.html'],
 oldClassicsBJP:['三省堂 平成30年度『高等学校古典B 改訂版』教材一覧','https://tb.sanseido-publ.co.jp/h-school/hs-kokugo/30-hkoten-b/'],
 oldClassicsAJP:['三省堂 平成29年度『高等学校古典A』教材一覧','https://tb.sanseido-publ.co.jp/h-school/hs-kokugo/29-hkoten-a/']
};
const V2100_2025=['《普通高中语文课程标准日常修订版（2017年版2025年修订）》附录1（公开副本）','https://cdn.zizzs.com/zixunzhan/%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E8%AF%AD%E6%96%87%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%E6%97%A5%E5%B8%B8%E4%BF%AE%E8%AE%A2%E7%89%88%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%891762758227192.pdf'];
const V2100_REFS={'snipe-clam':['《戰國策·燕策二》中國哲學書電子化計劃','https://ctext.org/zhan-guo-ce/zhao-qie-fa-yan/zh'],souseki:['《世說新語·排調》數位經典','https://www.chineseclassic.com/content/112'],danchou:['《世説新語·黜免》識典古籍','https://www.shidianguji.com/zh/book/SBCK098/chapter/1jiesm6xpfthm'],deer:['関西吟詩文化協会・鹿柴','https://www.kangin.or.jp/learning/text/chinese/k_A4_181.html'],bamboo:['三省堂・竹里館（補充教材）','https://tbqr.sanseido-publ.co.jp/07gk1/244/'],climbing:['関西吟詩文化協会・登高','https://www.kangin.or.jp/learning/text/chinese/k_B1_046.html']};
const v2100Name=p=>activeLocale()==='ja'?p.j:activeLocale()==='zh-Hant'?p.t:p.z;
const v2100Plain=s=>s.replace(/\[[^\]]+\]/g,'');
const v2100Kana=s=>state.reading==='kata'?s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)):s;
const V2100_PAGE_SIZE=20;
const V2100_PERIODS={先秦:'先秦',秦:'秦',汉:'漢',三国:'三国',晋:'晋',南北朝:'南北朝',唐:'唐',五代:'五代',宋:'宋',元:'元',明:'明',明清:'明清',清:'清',近代:'近代'};
const v2100Period=p=>activeLocale()==='ja'?V2100_PERIODS[p]||p:p;
const v2100Norm=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim();
const v2100Match=(p,q,filter,saved,status='all',period='all',author='all',kind='all')=>{
 const key='poem:'+p.id;if(filter==='saved'&&!saved.includes(key)||filter==='shared'&&!(p.cn&&p.jp)||filter==='japan'&&!p.jp||['primary','middle','senior'].includes(filter)&&p.cn!==filter)return false;
 if(filter==='extra'&&(p.cn||p.jp)||kind!=='all'&&(p.kind==='prose'?'prose':'verse')!==kind)return false;
 if(status!=='all'&&p.level!==status||period!=='all'&&p.period!==period||author!=='all'&&p.author!==author)return false;
 return !q||v2100Norm([p.z,p.t,p.j,p.reading,p.author,p.authorJ,p.authorReading,p.period,p.genre,p.genreJ,...p.original,...p.traditional,...p.kun.map(v2100Plain),...p.pinyin].join(' ')).includes(v2100Norm(q));
};
const v2100Counts=()=>({total:V2100_WORKS.length,study:V2100_WORKS.filter(p=>p.level==='study').length,text:V2100_WORKS.filter(p=>p.original.length).length,index:V2100_WORKS.filter(p=>p.level==='index').length});
let v2100Selected='spring-dawn',v2100Filter='all',v2100Query='',v2100Ruby=true,v2100Recite=false,v2100Format='auto',v2100Status='all',v2100Era='all',v2100Author='all',v2100Kind='all',v213Layout='auto';
function v2100RubyLine(text,on){const line=el('p','v2100-line');line.lang='ja';line.dataset.rubyExclude='true';line.dataset.hanValue='true';let n=0;for(const m of text.matchAll(/([\p{Script=Han}々]+)\[([^\]]+)\]/gu)){line.append(document.createTextNode(text.slice(n,m.index)));if(on){const r=el('ruby');r.append(document.createTextNode(m[1]),el('rt','',v2100Kana(m[2])));line.append(r);}else line.append(document.createTextNode(m[1]));n=m.index+m[0].length;}line.append(document.createTextNode(text.slice(n)));return line;}
const V220_AUTHOR_PROFILES={
  "李白": [
    "701–762",
    "字太白，号青莲居士。唐代诗人。作品常以远游、饮酒、山川和仙境表现自由想象，也写政治理想与人生失意；不宜将全部作品概括为单一浪漫风格。",
    "字は太白、号は青蓮居士。唐の詩人。旅、酒、山水、仙境を題材とする豊かな想像力が特徴だが、政治的理想や挫折も描く。",
    "Oxford Bibliographies: Li Bai and Du Fu",
    "https://academic.oup.com/reference/62338/reference-article-abstract/554175719"
  ],
  "杜甫": [
    "712–770",
    "字子美，唐代诗人。安史之乱及流离经历深刻影响其创作。擅长律诗，也以叙事诗关注民生、战争与亲情。",
    "字は子美。唐の詩人。安史の乱と流寓の経験が創作に影響した。律詩に秀で、叙事詩では民衆の生活・戦乱・家族を描く。",
    "Oxford Bibliographies: Li Bai and Du Fu",
    "https://academic.oup.com/reference/62338/reference-article-abstract/554175719"
  ],
  "苏轼": [
    "1037–1101",
    "字子瞻，号东坡居士。北宋文学家、书画家。政治生涯经历多次迁谪，黄州时期的诗文尤其适合联系逆境与自我理解阅读。诗、词、赋、散文均有成就。",
    "字は子瞻、号は東坡居士。北宋の文学者・書画家。政治生活の中でたびたび左遷された。黄州期の作品は逆境と自己理解という視点からも読める。詩・詞・賦・散文に通じた。",
    "故宫博物院：苏轼行书治平帖",
    "https://www.dpm.org.cn/collection/handwriting/231008.html"
  ],
  "李煜": [
    "937–978",
    "字重光，南唐末代君主，后世称李后主。早期作品常写宫廷与情感生活，亡国后作品多见故国之思与人生无常。前后期区分有助于阅读，但单篇年代仍须考证。",
    "字は重光、南唐最後の君主で李後主と呼ばれる。前期の詞には宮廷生活や恋情、亡国後の作品には故国への思いや無常観が多く見られる。個々の作品の年代には注意が必要。",
    "华东师范大学：中国教育报·李后主词论",
    "https://www.ecnu.edu.cn/info/1095/1184.htm"
  ],
  "李清照": [
    "1084–约1155",
    "号易安居士，生活于两宋之际。词作呈现日常经验、离别、战乱与流寓；词论强调词的独特艺术要求。卒年与部分作品的具体系年存在不同考证。",
    "号は易安居士。北宋から南宋にかけて活躍した詞人。日常、別れ、戦乱、流寓を描き、詞の独自性も論じた。没年や作品年代には諸説がある。",
    "Stanford Global Medieval Sourcebook",
    "https://sourcebook.stanford.edu/text/li_qingzhao_often_recall/index.html"
  ],
  "辛弃疾": [
    "1140–1207",
    "字幼安，号稼轩。南宋词人，曾参加抗金活动，词中多见恢复故土的理想与壮志难酬，也写田园生活和细腻情感，善于融化典故。",
    "字は幼安、号は稼軒。南宋の詞人。金への抵抗に参加し、故土回復への志と挫折を詠む一方、田園生活や繊細な感情も描く。典故の活用に優れる。",
    "咸阳师范学院：两宋文学",
    "https://wcy.xync.edu.cn/info/1291/1753.htm"
  ],
  "陶潜": [
    "约365–427",
    "又称陶渊明，东晋末至刘宋初文学家。归隐田园后以农耕、饮酒、自然和人生选择为重要题材。《桃花源记》构想与现实隔绝的理想生活。",
    "陶淵明ともいう。東晋末から劉宋初の文学者。田園に帰り、農耕、酒、自然、人生の選択を題材とした。『桃花源記』は現実から隔絶した理想の生活を描く。",
    "中国作家网：王维与陶渊明的相似与不似",
    "https://www.chinawriter.com.cn/n1/2020/1020/c404063-31898505.html"
  ],
  "王维": [
    "约701–761",
    "字摩诘，唐代诗人、画家。山水田园诗常以光影、声音和空间构成清幽意境，也有送别与边塞等题材；佛教思想是理解其部分作品的一个角度。生卒年有异说。",
    "字は摩詰。唐の詩人・画家。山水田園詩では光、音、空間を通して静かな境地を表す。送別詩や辺塞詩もある。仏教思想は一部の作品を読む手がかりとなる。生没年には諸説がある。",
    "Poetry Foundation: Wang Wei",
    "https://www.poetryfoundation.org/poets/wei-wang"
  ],
  "韩愈": [
    "768–824",
    "唐代文学家，倡导古文，主张以散体文章表达思想。《师说》讨论求师与学问的关系。",
    "唐の文学者。古文運動を推進し、散文で思想を表現した。『師説』は師に学ぶことを論じる。",
    "中国文化研究院：唐宋八大家",
    "https://chiculture.org.hk/index.php/en/china-five-thousand-years/1940"
  ],
  "柳宗元": [
    "773–819",
    "唐代文学家。山水游记常结合精细景物描写与贬谪处境，也创作寓言和政论。",
    "唐の文学者。山水遊記には細やかな風景描写と左遷の境遇が重なり、寓話や政論も著した。",
    "中国文化研究院：唐宋八大家",
    "https://chiculture.org.hk/index.php/en/china-five-thousand-years/1940"
  ],
  "欧阳修": [
    "1007–1072",
    "北宋文学家、史学家，参与古文革新。《醉翁亭记》以游赏和与民同乐为阅读线索。",
    "北宋の文学者・歴史家。古文の革新を進めた。『醉翁亭記』は遊覧と民衆と楽しみを分かち合う思想が読みどころ。",
    "中国文化研究院：唐宋八大家",
    "https://chiculture.org.hk/index.php/en/china-five-thousand-years/1940"
  ],
  "苏洵": [
    "1009–1066",
    "北宋散文家，苏轼、苏辙之父。政论文重视历史事件的因果分析，《六国论》借历史讨论政治选择。",
    "北宋の散文家で蘇軾・蘇轍の父。政論では歴史的事件の因果を考察し、『六国論』で政治的選択を論じる。",
    "中国文化研究院：唐宋八大家",
    "https://chiculture.org.hk/index.php/en/china-five-thousand-years/1940"
  ],
  "苏辙": [
    "1039–1112",
    "北宋文学家，苏轼之弟。散文涉及史论、政论、书信；《上枢密韩太尉书》讨论气与文章的关系。",
    "北宋の文学者で蘇軾の弟。史論・政論・書簡を著し、『上枢密韓太尉書』では気と文章の関係を論じる。",
    "中国文化研究院：唐宋八大家",
    "https://chiculture.org.hk/index.php/en/china-five-thousand-years/1940"
  ],
  "王安石": [
    "1021–1086",
    "北宋政治家、文学家。主持变法，诗文兼具政治关怀与论辩特色；阅读书信时应联系具体政策争论。",
    "北宋の政治家・文学者。改革を主導し、政治への関心と論弁に特徴がある。書簡は当時の政策論争と関連づけて読む。",
    "中国文化研究院：唐宋八大家",
    "https://chiculture.org.hk/index.php/en/china-five-thousand-years/1940"
  ],
  "孟子": [
    "约前370–前289",
    "战国儒家思想家。《孟子》记录其思想与论辩，讨论仁政、性善、义利关系和道德修养。书中对话宜结合论证对象阅读。",
    "戦国時代の儒家思想家。『孟子』は仁政・性善・義と利・道徳的修養を論じる。対話の相手と論証の流れに注意する。",
    "Oxford Handbook: Mencius and Xunzi",
    "https://academic.oup.com/edited-volume/28241/chapter-abstract/213319401"
  ],
  "荀子": [
    "约前310–前220",
    "战国儒家思想家，重视后天学习、礼义与人为努力。《劝学》通过比喻讨论学习的积累与实践。",
    "戦国時代の儒家思想家。後天的な学習・礼義・人為的努力を重視した。『勧学』は比喩を用いて学習と実践を論じる。",
    "Stanford Encyclopedia of Philosophy: Xunzi",
    "https://plato.stanford.edu/entries/xunzi/"
  ],
  "庄子": [
    "战国时期",
    "道家思想的重要代表。《庄子》包含寓言、对话及哲学论述，传世本包含不同作者与时期的材料，不能将每篇均视为庄周亲作。",
    "戦国時代の道家思想の代表。『荘子』は寓話・対話・哲学的議論を含む。伝世本は複数の時期・作者の資料を含み、全篇を荘周の自作とみなせない。",
    "Internet Encyclopedia of Philosophy: Chinese Philosophy",
    "https://iep.utm.edu/chinese-philosophy-overview-of-history/"
  ],
  "论语": [
    "先秦典籍",
    "以孔子及其弟子的言行为主要内容，由后学逐渐编纂形成。各章篇幅短小，常以对话讨论学习、礼、仁与政治。",
    "孔子と弟子の言行を中心とする先秦の典籍。後学によって徐々に編纂された。学習・礼・仁・政治を対話形式で論じる。",
    "Stanford Encyclopedia of Philosophy: Confucius",
    "https://plato.stanford.edu/archives/spr2017/entries/confucius/"
  ],
  "王羲之": [
    "东晋时期",
    "东晋书法家，以行书闻名。《兰亭集序》由雅集写景转入对生命与时间的思考。传世书法多为摹本或刻帖。",
    "東晋の書家。行書で知られる。『蘭亭集序』は雅集の風景から生命と時間への思索に移る。伝世の書跡には模本・刻帖が多い。",
    "Columbia University: JAANUS 王羲之",
    "https://projects.mcah.columbia.edu/jaanus/record/ogishi"
  ],
  "贾谊": [
    "约前200–约前168",
    "西汉政治思想家、文学家，曾任长沙王太傅，政论关注秦亡教训及汉代治理。《过秦论》以秦国兴亡反思政治秩序。",
    "前漢の政治思想家・文学者。長沙王の太傅を務めた。秦の滅亡と漢の統治を論じ、『過秦論』では興亡の原因を考察する。",
    "Chinese Text Project：賈誼",
    "https://ctext.org/datawiki.pl?if=en&res=805107"
  ],
  "李斯": [
    "约前280–前208",
    "战国末至秦代政治家，原为楚人，入秦后参与秦国统一与帝国治理。《谏逐客书》以客卿的历史贡献论证接纳人才的必要性。",
    "戦国末から秦代の政治家。楚の出身で秦に仕え、統一と帝国統治に関わった。『諫逐客書』は客卿の功績から人材登用を論じる。",
    "Columbia University：The Qin Dynasty and the First Chinese Emperor",
    "https://video.afe.easia.columbia.edu/teaching-guides/the-qin-dynasty-and-the-first-chinese-emperor-viewing-guide/"
  ],
  "王勃": [
    "约650–约676",
    "字子安，初唐四杰之一，擅诗文。《滕王阁序》以骈文铺陈山水、宴集与人生感慨。生卒年有不同记载。",
    "字は子安。初唐四傑の一人で、詩文に秀でた。『滕王閣序』は駢文で山水、宴、人生の感慨を描く。生没年には諸説がある。",
    "国立文化財機構 e国宝：王勃集",
    "https://emuseum.nich.go.jp/detail?content_base_id=100228&content_part_id=4&content_pict_id=0&langId=en&webView="
  ]
};
const V220_GRAMMAR=[
  [
    "order",
    "基本语序・返り点",
    "語順・返り点",
    "Word order and return marks",
    "春眠不觉晓",
    "spring-dawn",
    "原文动词“觉”在宾语“晓”之前，日语训读先读宾语：春眠暁を覚えず。简单例：読レ書＝書を読む；レ点表示先读下一字再返读上一字。一二点可跨多个字。",
    "原文の動詞「覚」が目的語「暁」の前にある。訓読では「春眠暁を覚えず」。読レ書は「書を読む」。レ点は直下の字から返り、一二点は複数の字をまたいで返る。"
  ],
  [
    "negation",
    "否定・双重否定",
    "否定・二重否定",
    "Negation",
    "城非不高也",
    "mencius-support",
    "“非不”表示并非不，即肯定。参考训读：城高からざるに非ざるなり。不要把双重否定误作普通否定。",
    "「非不」は二重否定で肯定を表す。参考訓読：城高からざるに非ざるなり。"
  ],
  [
    "reread",
    "再读文字",
    "再読文字",
    "Twice-read characters",
    "未成",
    "snake-feet",
    "未作否定副词时，常训为“未だ〜ず”。将可读“将に〜んとす”，当可读“当に〜べし”。这些只是典型句法，需结合语境。",
    "未は「未だ〜ず」、将は「将に〜んとす」、当は「当に〜べし」と読むことがある。用法は文脈により判断する。"
  ],
  [
    "particle",
    "虚词・置き字",
    "虚字・置き字",
    "Particles",
    "学于余",
    "teacher",
    "“于”引出学习对象；参考训读“余に学ぶ”。於、于等可在训读中转为助词，而不是每次都省略或固定译法。",
    "「于」は対象を示す。「余に学ぶ」。於・于などは日本語の助詞で関係を表し、字自体を読まないことがある。"
  ],
  [
    "rhetoric",
    "反问・反语",
    "反語",
    "Rhetorical question",
    "安能辨我是雄雌",
    "mulan",
    "安能……表示反问，相当于“怎么能……”。参考训读：安んぞ能く……せん。",
    "安能は反語。「安んぞ能く……せん」。単なる疑問と文脈で区別する。"
  ],
  [
    "causative",
    "使动・使役",
    "使役",
    "Causative",
    "天帝使我长百兽",
    "fox-tiger",
    "使＋宾语＋动作，表示让某人做某事。参考训读：天帝我をして百獣に長たらしむ。",
    "使A BはAにBさせる形。「天帝我をして百獣に長たらしむ」。"
  ],
  [
    "passive",
    "被动句",
    "受身",
    "Passive",
    "而身为宋国笑",
    "waiting-rabbit",
    "为＋施事＋动词在此表被动，译作被宋国人嘲笑。参考训读：而して身は宋国の為に笑わる。",
    "「為」はここで受身を示す。参考訓読：而して身は宋国の為に笑はる。"
  ],
  [
    "comparison",
    "比较句",
    "比較",
    "Comparison",
    "而青于蓝",
    "xunzi-study",
    "于引出比较对象，青于蓝即比蓝草更青。参考训读：而も藍よりも青し。",
    "于は比較対象を示す。「而も藍よりも青し」。"
  ],
  [
    "judgement",
    "判断句",
    "判断文",
    "Judgement",
    "莲，花之君子者也",
    "lotus-prose",
    "者、也可共同构成判断句；此句将莲比作花中的君子。参考训读：蓮は花の君子なる者なり。",
    "者・也が判断を表す。参考訓読：蓮は花の君子なる者なり。"
  ],
  [
    "fronting",
    "宾语前置",
    "目的語の前置",
    "Object fronting",
    "何以解忧",
    "short-song",
    "疑问代词何作介词以的宾语而前置，相当于以何解忧。参考训读：何を以てか憂いを解かん。",
    "疑問詞「何」は「以」の目的語。参考訓読：何を以てか憂ひを解かん。"
  ],
  [
    "conversion",
    "词类活用・意动",
    "品詞の転用・意動",
    "Word-class shifts",
    "吾从而师之",
    "teacher",
    "师在这里不是单纯名词，而表示以某人为师；译作我跟从他并拜他为师。",
    "師はここで「師とする」という意動的な用法。「吾従ひて之を師とす」。"
  ],
  [
    "archaic",
    "古今异义",
    "古今の語義差",
    "Historical meanings",
    "阡陌交通",
    "peach",
    "交通在此指田间道路交错相通，不是现代意义的交通运输。",
    "交通はここでは田の道が交わり通じること。現代の交通機関という意味ではない。"
  ],
  [
    "borrowed",
    "通假字",
    "通仮字",
    "Loan characters",
    "选贤与能",
    "datong",
    "与在此通举，读 jǔ，表示选拔。通假判断要依据具体文本，不宜机械套用。",
    "与はここでは挙に通じ、選び挙げる意。通仮は本文の用例で判断する。"
  ],
  [
    "polysemy",
    "一词多义",
    "多義語",
    "Polysemy",
    "食马者不知其能千里而食也",
    "horse",
    "食马的食读 sì，意为喂养；一食的食读 shí，意为吃一顿。",
    "食馬の食は飼う意、一食の食は食べる意。中国語の読みも異なる。"
  ],
  [
    "intertext",
    "典故与互文",
    "典故・互文",
    "Allusion and parallelism",
    "月明星稀",
    "red-cliff-fu",
    "《赤壁赋》直接引用曹操《短歌行》，引出历史兴亡与生命短暂的思考。",
    "『赤壁賦』は曹操の『短歌行』を引用し、歴史の興亡と人生の短さへ話題を移す。"
  ],
  [
    "fronting-negative",
    "否定句宾语前置",
    "否定文の目的語前置",
    "Object fronting in negation",
    "弗之怠",
    "ma-student",
    "否定词弗后、动词怠前的代词之是宾语，意思是不懈怠这件事。",
    "否定詞弗の後、動詞怠の前に目的語の之が置かれる。"
  ],
  [
    "passive-yu",
    "于字被动",
    "于による受身",
    "Passive with yu",
    "不拘于时",
    "teacher",
    "于引出施事或制约因素；不受当时风气的拘束。",
    "于は作用を及ぼす側を示す。時の風潮に拘束されない。"
  ],
  [
    "choice-comparison",
    "选择比较",
    "選択比較",
    "Alternative comparison",
    "吾孰与徐公美",
    "zou-ji",
    "孰与用于两者比较：我与徐公谁更美？",
    "孰与は二者の比較を問う。吾と徐公と孰れか美なる。"
  ],
  [
    "preposition-question",
    "介词宾语前置",
    "介詞の目的語前置",
    "Fronted prepositional object",
    "何以战",
    "cao-gui",
    "何是以的宾语，询问凭什么作战。",
    "何は以の目的語。何を以てか戦はん。"
  ],
  [
    "adverb-noun",
    "名词作状语",
    "名詞の副詞的用法",
    "Adverbial nouns",
    "斗折蛇行",
    "pond-stone",
    "斗、蛇分别表示像北斗星一样曲折、像蛇一样蜿蜒。",
    "斗・蛇は動作の様態を表す。斗の如く折れ蛇の如く行く。"
  ],
  [
    "intentional-verb",
    "意动用法",
    "意動用法",
    "Evaluative verb",
    "乐其乐",
    "drunk-pavilion",
    "前一个乐作意动，意为以百姓的快乐为快乐；后一个乐为名词。",
    "最初の楽は「楽しみとする」、後の楽は名詞。"
  ],
  [
    "who-with",
    "疑问代词前置",
    "疑問詞の前置",
    "Interrogative fronting",
    "吾谁与归",
    "yueyang-prose",
    "谁作与的宾语前置，问我同谁一道。",
    "誰は与の目的語。吾誰と与に帰せん。"
  ],
  [
    "reason-yi",
    "原因介词以",
    "理由を示す以",
    "Reason marker yi",
    "不以物喜",
    "yueyang-prose",
    "以引出原因：不因为外物或环境变化而喜悦。",
    "以は理由を示す。外物によって喜ばない。"
  ],
  [
    "no-means",
    "无以结构",
    "無以の構文",
    "No means to",
    "无以至千里",
    "xunzi-study",
    "无以表示没有用来做某事的办法或条件。",
    "無以は「以て〜する無し」。手段や条件がないことを示す。"
  ],
  [
    "causative-implicit",
    "无使字的使动",
    "使を伴わない使役",
    "Implicit causative",
    "舞幽壑之潜蛟",
    "red-cliff-fu",
    "舞在此意为使潜藏的蛟龙起舞，借夸张描写箫声感染力。",
    "舞はここで使役。幽壑の潜蛟を舞はしむ。"
  ],
  [
    "double-negative",
    "未尝不结构",
    "未嘗不の構文",
    "Never not",
    "未尝不叹息",
    "chushi",
    "未尝不表示从来没有不，即每次都。",
    "未だ嘗て〜ずんばあらず。二重否定で「いつも」を表す。"
  ],
  [
    "suo",
    "所字结构",
    "所字構文",
    "Nominalizer suo",
    "不知所言",
    "chushi",
    "所与言构成名词性结构，所言即说的话或要说的内容。",
    "所言は言うこと・言う内容を表す名詞的構造。"
  ]
];
const V220_WORK_NOTES={
  "stork-tower": [
    "欲穷千里目：欲为想要，穷为使视野达到极远处；读作千里の目を窮めんと欲す。",
    "欲は希望、窮は極める意。参考訓読：千里の目を窮めんと欲す。"
  ],
  "spring-dawn": [
    "不觉晓的“不”与“觉”形成否定；“知多少”是对落花数量的感叹式疑问。",
    "不覚は「覚えず」。知多少には落花の数への問いかけが含まれる。"
  ],
  "deer": [
    "返景指返照的日光；“不见人”训为人を見ず。末句与首句共同营造空山的幽静。",
    "返景は反射する日光。不見人は「人を見ず」。光と音が静けさを際立たせる。"
  ],
  "yuan-er": [
    "劝君更尽一杯酒：劝君再饮尽一杯酒，句中劝与尽均为动词。阳关是送别意象。",
    "君に勧めて更に尽くさしむ一杯の酒、という勧告。陽関は別れの象徴。"
  ],
  "quiet-night": [
    "疑是地上霜：是表判断；举头、低头构成对照。注意不同版本有看月光等异文。",
    "是は判断。挙頭と低頭の対照に注目する。版本によって異文がある。"
  ],
  "yellow-crane-farewell": [
    "故人指老朋友；下扬州为顺江而下。唯见表示视野中只剩下某物。",
    "故人は旧友。下揚州は川を下って揚州へ。唯見は「ただ……を見る」。"
  ],
  "baidi": [
    "还读 huán，表示返回；轻舟已过万重山的夸张表现行舟轻快。",
    "還は帰る意。万重山という誇張が舟の軽快さを表す。"
  ],
  "maple-bridge": [
    "对愁眠句可有不同断句解释；客船与夜半钟声构成听觉与情感关联。",
    "対愁眠の解釈には幅がある。客船と夜半の鐘の音に注目する。"
  ],
  "yellow-crane": [
    "昔人已乘黄鹤去：已表示已经；此地空余的空为徒然、只剩。仙人故事与乡愁衔接。",
    "已は既に、空はむなしく・ただ。仙人の伝説から旅人の郷愁へ展開する。"
  ],
  "spring-view": [
    "国破山河在与城春草木深形成对偶；感时与恨别存在主语理解的差异。",
    "国破れて山河在り、城春にして草木深し。感時・恨別の主語の捉え方には幅がある。"
  ],
  "climbing": [
    "落木萧萧与长江滚滚使用叠词；常作客表示长期漂泊。律诗的对仗需从语法与意义共同理解。",
    "蕭蕭・滾滾は畳語。常に客となるは長い流寓。対句は文法と意味から読む。"
  ],
  "bamboo": [
    "幽篁为幽深竹林；长啸为长声啸咏。明月来相照表现人与自然的相伴。",
    "幽篁は奥深い竹林。長嘯は声を長く発すること。明月との交感を読む。"
  ],
  "zhang-ji-autumn": [
    "欲作家书意万重：欲为希望；复恐表示又担心；临发开封指送信前重新拆封。",
    "欲は希望、復恐はさらに心配する意。臨発開封は出発直前に手紙を開き直すこと。"
  ],
  "contradiction": [
    "莫能与无不均含否定：前者无人能，后者无不能。何如是询问结果。出自《韩非子·难一》。",
    "莫能は誰もできない、無不はできないものはない。何如は結果を問う。『韓非子』難一。"
  ],
  "waiting-rabbit": [
    "走是跑，不是现代汉语的步行；为宋国笑是被动句。寓言反对照搬旧法。",
    "走は走ること。為宋国笑は受身。古い方法への固執を戒める寓話。"
  ],
  "snake-feet": [
    "且饮为正要饮；安能是反问；亡其酒的亡是失去。",
    "且飲は今にも飲もうとすること。安能は反語。亡は失う意。"
  ],
  "fox-tiger": [
    "使我长百兽为使动结构；以……为……表示认为或把某物看作某物。",
    "使我長百獣は使役。以A為BはAをBとする・思う。"
  ],
  "fifty-steps": [
    "以战喻即用战争作比；或……或……表示不同情况；于邻国引出比较。",
    "以戦喩は戦争をたとえとする。或A或Bは場合の違い。於隣国は比較対象。"
  ],
  "snipe-clam": [
    "且伐表示将要攻打；为燕是替燕国；禽通擒。此寓言用于外交劝说。",
    "且はここで将に〜んとす。為燕は燕のため、禽は擒に通じる。外交上の説得のたとえ。"
  ],
  "souseki": [
    "漱石、枕流本为误置，却以洗耳、砺齿巧辩；日本作家夏目漱石的号与此典有关。",
    "漱石枕流は語順の取り違えを洗耳・砺歯で弁明する故事。夏目漱石の号にも関係する。"
  ],
  "danchou": [
    "缘岸指沿岸；黜为罢免。断肠比喻极度悲伤，古籍故事不能当作现代生理学事实。",
    "縁岸は岸に沿う、黜は退ける意。断腸は深い悲しみの比喩であり、医学的事実とは区別する。"
  ],
  "peach": [
    "绝境是与外界隔绝的地方；妻子指妻儿；无论指更不用说；要通邀；志作动词时表示标记。",
    "絶境は外界と隔絶した地。妻子は妻と子、無論はまして、要は邀に通じる。志は印を付ける意。"
  ],
  "three-gorges": [
    "阙通缺；沿为顺流而下，溯为逆流而上；奔指奔驰的马；清荣峻茂分别描写水、树、山、草。",
    "闕は欠に通じる。沿は流れを下る、溯はさかのぼる。奔は駿馬。清栄峻茂は水・木・山・草の特徴。"
  ],
  "horse": [
    "食马读 sì；见通现；材通才；马之千里者为定语后置。伯乐是识马者的典故。",
    "食は飼う意、見は現、材は才に通じる。馬之千里者は後置された修飾語。伯楽は馬を見分ける人物。"
  ],
  "snow-lake": [
    "更定指初更后；一芥比喻极小的舟；强饮读 qiǎng，尽力饮酒；客此是客居此地。",
    "更定は初更を過ぎた頃。一芥は小舟の小ささ。強飲は努めて飲むこと。客此はここに旅住まいする意。"
  ],
  "xunzi-study": [
    "已为停止；知通智，生通性；假为借助；于引出比较或对象；跬步是很小的步幅。比喻用于说明学习方法，不宜当作自然科学叙述。",
    "已はやめる、知は智、生は性に通じる。假は借りる、跬歩は小さな歩み。比喩は学習を説くためのもの。"
  ],
  "teacher": [
    "受通授；学者指求学的人；师之为以之为师；不拘于时为被动句；句读之不知为宾语前置。",
    "受は授に通じる。学者は学ぶ者。師之は師とする意。不拘于時は受身、句読之不知は目的語の前置。"
  ],
  "red-cliff-fu": [
    "既望指农历十六日；属读 zhǔ，劝酒；冯通凭；斗牛为星宿；月明星稀直接引用《短歌行》。主客问答组织全文。",
    "既望は旧暦十六日。属は酒を勧めること、馮は憑に通じる。斗・牛は星宿。『短歌行』の引用と主客問答に注目する。"
  ],
  "cao-gui": [
    "狱在本文指诉讼案件；间为参与；一鼓作气、彼竭我盈构成论证的关键对照。",
    "獄は訴訟、間は参与の意。一鼓作気と彼竭我盈が論証の中心。"
  ],
  "zou-ji": [
    "美我为意动；私为偏爱；期年为满一年；由家庭交往推及国家纳谏，形成类比论证。",
    "美我は意動、私はひいき、期年は満一年。家庭での経験から政治へ類推する。"
  ],
  "pond-stone": [
    "斗折蛇行与犬牙差互用名词状语描写溪岸；清在清冽与境过清中分别指清澈、凄清。",
    "斗・蛇・犬牙は様態を表す。清は水の透明さと環境の寂しさの二つの意。"
  ],
  "drunk-pavilion": [
    "醉翁之意不在酒出自本文；乐其乐为意动，全文从自然之乐写至与民同乐。",
    "醉翁の意は酒に在らずの出典。楽其楽は意動で、山水の楽しみから民との共有へ展開する。"
  ],
  "yueyang-prose": [
    "谪为贬官；属通嘱；去国指离开国都。先天下之忧而忧，后天下之乐而乐体现士人的政治责任理想。",
    "謫は左遷、属は嘱に通じる。去国は都を離れること。先憂後楽は士大夫の政治的責任を示す。"
  ],
  "chushi": [
    "表是臣下向君主陈情议事的文体；卑鄙在此指地位低微、见识浅陋。三顾草庐关联刘备礼聘诸葛亮的叙述。",
    "表は臣下が君主に意見を述べる文体。卑鄙は身分が低く見識が浅いこと。三顧の礼に関わる叙述。"
  ],
  "ma-student": [
    "假为借；汤指热水；走为跑；被通披。文章通过自身求学经历劝勉后辈。",
    "假は借りる、湯は熱い湯、走は走る、被は披に通じる。自らの学習経験によって後輩を励ます。"
  ],
  "oil-seller": [
    "颔作动词时表示点头；自矜为自夸；但手熟尔说明熟练来自长期实践。",
    "頷はうなずく、自矜は自慢する意。手熟は長い実践による熟練を表す。"
  ],
  "chen-friend": [
    "期为约定；委为舍弃；不在尊君在不中通否。人物对话突出守信与礼貌。",
    "期は約束、委は置き去り。不は否に通じる。対話を通して信義と礼を描く。"
  ],
  "su-book": [
    "曝为晒；股指大腿；然之意为认为他说得对。作品以牧童的实践经验质疑画作。",
    "曝は日にさらす、股は太もも、然之は正しいと認めること。牧童の経験から絵の描写を問い直す。"
  ],
  "great-learning": [
    "修身、齐家、治国、平天下构成递进结构；格物致知的解释在不同儒学传统中并不完全一致。",
    "修身・斉家・治国・平天下は段階的な構造。格物致知の解釈には儒学の学派による違いがある。"
  ],
  "mean": [
    "中指情感未发的状态，和指出现情感后符合节度。中节的中读 zhòng，意为符合。",
    "中は感情が未発の状態、和は発して節度にかなうこと。中節の中は「当たる」の意。"
  ],
  "dianlun": [
    "经国为治理国家；不朽指超越个人生命的持续价值；本文论述文章的社会意义。",
    "経国は国を治めること、不朽は個人の生涯を超える持続的な価値。文章の社会的意義を論じる。"
  ],
  "zheng-paint": [
    "眼中之竹、胸中之竹、手中之竹分别表示观察、构思、表现；三者并非机械复制。",
    "眼中・胸中・手中の竹は観察・構想・表現を表す。三者は機械的な写しではない。"
  ],
  "li-spring-banquet": [
    "逆旅指旅舍；大块指自然；惠连、康乐分别关联谢惠连和谢灵运；金谷酒数关联石崇金谷园宴集罚酒故事。",
    "逆旅は宿、大塊は自然。恵連・康楽は謝恵連・謝霊運、金谷酒数は石崇の金谷園の宴に関わる典故。"
  ],
  "qin-essay": [
    "西汉贾谊以秦六世积累、统一后的强盛和陈涉起义后的覆亡构成对照。席卷、包举、囊括均用名词作状语；“为天下笑”为被动表达。攻守之势是理解末句的关键。",
    "前漢の賈誼は秦の興隆と急速な滅亡を対照させる。席・包・嚢は様態を示す名詞。為天下笑は受身。結びの攻守の違いに注目する。"
  ],
  "expulsion": [
    "李斯以四代秦君用客的事例开篇，再比较珍宝、音乐与人才的取舍，最后指出逐客将资助敌国。向使表示反事实假设；“使秦成帝业”是使役结构；太山不让土壤是比喻论证。",
    "李斯は四代の君主による客卿登用を示し、物と人の扱いの矛盾を指摘する。向使は反実仮想、使秦成帝業は使役。太山の比喩は人材受容の重要性を説く。"
  ],
  "teng-pavilion": [
    "骈文重对偶与声律。徐孺下陈蕃之榻出自徐稚受陈蕃礼遇的故事；冯唐、李广关联怀才不遇；涸辙用困境中的鱼事；钟期、流水关联伯牙知音。东隅、桑榆借日出日落象征人生早晚。此处孟尝（高洁）指东汉孟尝，非战国孟尝君。",
    "駢文の対句とリズムに注目する。徐孺と陳蕃は賢者への礼遇、馮唐と李広は不遇、涸轍は窮境、鍾期と流水は知音の故事。東隅・桑楡は人生の早晩を表す。高潔とされる孟嘗は後漢の人物で、戦国の孟嘗君とは別人。"
  ],
  "han-letter": [
    "苏辙借孟子养气与司马迁游历说明文章和见闻、修养之间的关系，并以此解释求见韩琦的目的。未之见为否定句宾语前置，何为是反问，斗升之禄指微薄俸禄。",
    "蘇轍は孟子の養気と司馬遷の旅を例に文章と修養・見聞の関係を論じ、韓琦への面会を求める。未之見は否定文の目的語前置、何為は反語、斗升之禄はわずかな俸禄。"
  ]
};

const v220B=(zh,ja,en)=>{const locale=activeLocale();return locale==='ja'?ja:locale==='zh-Hant'?traditional(zh):['zh','zh-CN'].includes(locale)?zh:localizedEnglish(en,locale);};
// Preserve the example itself and localize its explanation in both readers.
const GRAMMAR_GLOSSES = {
 "order": [
  "In Japanese, read 暁 before 覚. The mark レ reverses two adjacent characters. 一 and 二 can span several characters.",
  "일본어로는 暁을 覚보다 먼저 읽습니다. レ는 바로 다음 글자를 먼저 읽는 표시이고 一·二는 여러 글자를 건너뛸 수 있습니다.",
  "Khi đọc theo tiếng Nhật, đọc 暁 trước 覚. Dấu レ đảo thứ tự hai chữ liền nhau. 一 và 二 có thể cách nhau nhiều chữ.",
  "ဂျပန်လိုဖတ်ရာတွင် 暁 ကို 覚 မတိုင်မီ ဖတ်ပါ။ レ သည် ကပ်လျက်နှစ်လုံးကို ပြောင်းဖတ်စေပြီး 一 နှင့် 二 သည် စာလုံးများစွာ ကျော်နိုင်သည်။"
 ],
 "negation": [
  "The double negative 非不 affirms that the wall was high.",
  "非不은 이중 부정으로 성벽이 높았음을 긍정합니다.",
  "Hai lần phủ định 非不 khẳng định thành cao.",
  "非不 သည် နှစ်ကြိမ်ငြင်းဆိုပြီး မြို့ရိုးမြင့်ကြောင်း အတည်ပြုသည်။"
 ],
 "reread": [
  "未 can be read as 未だ〜ず, 将 as 将に〜んとす and 当 as 当に〜べし. Context determines the reading.",
  "문맥에 따라 未는 未だ〜ず, 将은 将に〜んとす, 当은 当に〜べし로 읽습니다.",
  "Tùy ngữ cảnh, 未 đọc là 未だ〜ず, 将 là 将に〜んとす, 当 là 当に〜べし.",
  "ရှေ့နောက်အဓိပ္ပာယ်အရ 未 ကို 未だ〜ず၊ 将 ကို 将に〜んとす၊ 当 ကို 当に〜べし ဟု ဖတ်နိုင်သည်။"
 ],
 "particle": [
  "于 marks the person one learns from. In 余に学ぶ it becomes に.",
  "于는 배움의 상대를 나타내며 余に学ぶ에서는 に가 됩니다.",
  "于 chỉ người mà ta học hỏi. Trong 余に学ぶ nó thành に.",
  "于 သည် သင်ယူရာ ပုဂ္ဂိုလ်ကို ပြပြီး 余に学ぶ တွင် に ဖြစ်သည်။"
 ],
 "rhetoric": [
  "安能 asks “How could one possibly …?” without expecting an answer.",
  "安能은 ‘어찌 …할 수 있겠는가’라는 반문입니다.",
  "安能 là câu hỏi tu từ “Làm sao có thể …?”",
  "安能 သည် “မည်သို့ ဖြစ်နိုင်မည်နည်း” ဟု တုံ့ပြန်မေးခြင်း ဖြစ်သည်။"
 ],
 "causative": [
  "使 followed by a person and an action means making someone do something.",
  "使 뒤에 사람과 동작을 놓으면 그 사람에게 무엇을 시킨다는 뜻입니다.",
  "使 đi với người và hành động có nghĩa là khiến ai làm gì.",
  "使 နောက်တွင် လူနှင့် လုပ်ရပ်ကို ထည့်ပါက တစ်စုံတစ်ဦးအား လုပ်စေခြင်းကို ဆိုလိုသည်။"
 ],
 "passive": [
  "为 introduces the people doing the action. Here the man is laughed at by the people of Song.",
  "为 뒤에 행위자가 옵니다. 여기서는 송나라 사람들의 비웃음을 받는다는 뜻입니다.",
  "为 dẫn ra người thực hiện hành động. Ở đây người ấy bị dân nước Tống chê cười.",
  "为 သည် လုပ်ဆောင်သူကို ပြသည်။ ဤနေရာတွင် ဆုန့်ပြည်သားများ၏ လှောင်ပြောင်ခြင်းကို ခံရသည်။"
 ],
 "comparison": [
  "于 introduces a comparison. The dye is bluer than the indigo plant.",
  "于는 비교 대상을 나타냅니다. 쪽에서 얻은 푸른 물감이 쪽보다 더 푸르다는 뜻입니다.",
  "于 nêu đối tượng so sánh. Màu nhuộm xanh hơn cả cây chàm.",
  "于 သည် နှိုင်းယှဉ်ရာကို ပြသည်။ ဆိုးဆေးသည် မဲနယ်ပင်ထက် ပိုပြာသည်။"
 ],
 "judgement": [
  "者 and 也 frame a statement that the lotus is the gentleman among flowers.",
  "者와 也는 판단을 나타냅니다. 연꽃을 꽃 중의 군자에 비유합니다.",
  "者 và 也 tạo câu phán đoán, ví sen là quân tử trong các loài hoa.",
  "者 နှင့် 也 သည် ကြာပန်းကို ပန်းများထဲမှ လူကြီးလူကောင်းဟု တင်စားဖော်ပြသည်။"
 ],
 "fronting": [
  "何 comes before 以. The question asks what can relieve sorrow.",
  "何가 以 앞에 놓여 무엇으로 근심을 풀지 묻습니다.",
  "何 đứng trước 以, hỏi dùng gì để giải sầu.",
  "何 ကို 以 ရှေ့ထားပြီး ပူဆွေးမှုကို မည်သည့်အရာဖြင့် ဖြေမည်နည်းဟု မေးသည်။"
 ],
 "conversion": [
  "师 functions as a verb meaning to take someone as a teacher.",
  "여기서 师는 스승으로 삼는다는 동사입니다.",
  "师 là động từ, nghĩa là tôn ai làm thầy.",
  "师 ကို ဆရာအဖြစ် ခံယူသည်ဟူသော ကြိယာအဖြစ် သုံးသည်။"
 ],
 "archaic": [
  "交通 describes intersecting paths between fields.",
  "交通은 논밭 사이 길들이 서로 이어진 모습을 뜻합니다.",
  "交通 chỉ đường đi giữa ruộng đồng đan xen, thông nhau.",
  "交通 သည် လယ်ကွင်းကြား လမ်းများ ဆက်စပ်နေခြင်းကို ဆိုလိုသည်။"
 ],
 "borrowed": [
  "Here 与 stands for 举, pronounced jǔ, meaning to select.",
  "여기서 与는 举를 대신하며 jǔ로 읽고 뽑는다는 뜻입니다.",
  "Ở đây 与 thay cho 举, đọc jǔ, nghĩa là tuyển chọn.",
  "ဤနေရာတွင် 与 သည် 举 အစားသုံးပြီး jǔ ဟုဖတ်ကာ ရွေးချယ်သည်ဟု ဆိုလိုသည်။"
 ],
 "polysemy": [
  "食 in 食马 is sì, to feed. In 一食 it is shí, a meal.",
  "食马의 食는 sì로 먹이다, 一食에서는 shí로 한 끼를 뜻합니다.",
  "食 trong 食马 đọc sì, cho ăn. Trong 一食 đọc shí, một bữa ăn.",
  "食马 တွင် 食 ကို sì ဟုဖတ်ပြီး ကျွေးသည်ဟု ဆိုသည်။ 一食 တွင် shí ဖြစ်ပြီး တစ်နပ်ကို ဆိုသည်။"
 ],
 "intertext": [
  "The Red Cliff prose poem quotes Cao Cao’s Short Song to reflect on history and the brevity of life.",
  "《적벽부》는 조조의 《단가행》을 인용해 역사의 흥망과 인생의 덧없음을 떠올립니다.",
  "Phú Xích Bích trích Đoản ca hành của Tào Tháo để suy ngẫm về lịch sử và đời người ngắn ngủi.",
  "《赤壁赋》 က ချောင်ချောင်း၏ 《短歌行》 ကို ကိုးကား၍ သမိုင်းနှင့် ဘဝတိုတောင်းမှုကို ဆင်ခြင်သည်။"
 ],
 "fronting-negative": [
  "The object 之 comes between the negative 弗 and the verb 怠. It means not neglecting the task.",
  "목적어 之가 부정사 弗와 동사 怠 사이에 와서 그 일을 게을리하지 않는다는 뜻입니다.",
  "Tân ngữ 之 đứng giữa 弗 và 怠, nghĩa là không sao nhãng việc đó.",
  "ကံပုဒ် 之 သည် 弗 နှင့် 怠 ကြားတွင်ရှိပြီး ထိုအလုပ်ကို မပေါ့ဆဟု ဆိုလိုသည်။"
 ],
 "passive-yu": [
  "于 marks the constraint. The person is free of the conventions of the time.",
  "于는 제약 요인을 나타냅니다. 당시 풍조에 얽매이지 않는다는 뜻입니다.",
  "于 nêu yếu tố ràng buộc. Người đó không bị bó buộc bởi tập tục đương thời.",
  "于 သည် ကန့်သတ်ချက်ကို ပြသည်။ ထိုခေတ်အစဉ်အလာကြောင့် မချုပ်နှောင်ခံရဟု ဆိုသည်။"
 ],
 "choice-comparison": [
  "孰与 compares two people. Who is better looking, Xu or me?",
  "孰与로 두 사람을 비교합니다. 나와 서공 중 누가 더 아름다운가요?",
  "孰与 so sánh hai người. Tôi và Từ Công, ai đẹp hơn?",
  "孰与 သည် လူနှစ်ဦးကို နှိုင်းယှဉ်သည်။ ကျွန်ုပ်နှင့် 徐公 မည်သူပိုလှသနည်း။"
 ],
 "preposition-question": [
  "何 is the object of 以. What can we rely on to fight?",
  "何는 以의 목적어로 무엇에 의지해 싸울지 묻습니다.",
  "何 là tân ngữ của 以. Dựa vào đâu để chiến đấu?",
  "何 သည် 以 ၏ ကံပုဒ်ဖြစ်ပြီး ဘာကိုအားကိုး၍ တိုက်မည်နည်းဟု မေးသည်။"
 ],
 "adverb-noun": [
  "斗 and 蛇 evoke the bends of the Big Dipper and a winding snake.",
  "斗와 蛇는 북두칠성처럼 꺾이고 뱀처럼 굽이치는 모습을 나타냅니다.",
  "斗 và 蛇 gợi dáng gấp khúc như chòm Bắc Đẩu và uốn lượn như rắn.",
  "斗 နှင့် 蛇 သည် ကြယ်ခုနစ်စင်ကဲ့သို့ ကွေ့၍ မြွေကဲ့သို့ ကောက်နေခြင်းကို ပြသည်။"
 ],
 "intentional-verb": [
  "The first 乐 means to take joy in something. The second is the people’s joy.",
  "앞의 乐는 즐거워한다는 뜻이고 뒤의 乐는 백성의 즐거움입니다.",
  "乐 thứ nhất là lấy làm vui, 乐 thứ hai là niềm vui của dân.",
  "ပထမ 乐 သည် ပျော်ရွှင်သည်ဟူသော ကြိယာဖြစ်ပြီး ဒုတိယ 乐 သည် ပြည်သူတို့၏ ပျော်ရွှင်မှု ဖြစ်သည်။"
 ],
 "who-with": [
  "The object comes first. Who shall I go with?",
  "목적어가 앞으로 나와 누구와 함께할지 묻습니다.",
  "Tân ngữ được đưa lên trước. Ta sẽ đi cùng ai?",
  "ကံပုဒ်ကို ရှေ့ထားပြီး မည်သူနှင့် အတူသွားမည်နည်းဟု မေးသည်။"
 ],
 "reason-yi": [
  "以 gives the reason. External changes do not determine the speaker’s happiness.",
  "以가 이유를 나타냅니다. 외부 환경의 변화로 기뻐하지 않는다는 뜻입니다.",
  "以 chỉ nguyên nhân. Không vì ngoại cảnh thay đổi mà vui.",
  "以 သည် အကြောင်းရင်းကို ပြသည်။ ပြင်ပအခြေအနေပြောင်းလဲမှုကြောင့် မပျော်ရွှင်ဟု ဆိုသည်။"
 ],
 "no-means": [
  "无以 means having no way or means to accomplish something.",
  "无以는 어떤 일을 할 방법이나 조건이 없다는 뜻입니다.",
  "无以 là không có cách hoặc điều kiện để làm việc gì.",
  "无以 သည် တစ်ခုခု ပြုလုပ်ရန် နည်းလမ်း သို့မဟုတ် အခြေအနေ မရှိခြင်း ဖြစ်သည်။"
 ],
 "causative-implicit": [
  "舞 means to make the hidden dragon dance, exaggerating the power of the flute.",
  "舞는 숨어 있는 용을 춤추게 한다는 뜻으로 퉁소 소리의 힘을 과장합니다.",
  "舞 nghĩa là khiến rồng ẩn mình nhảy múa, phóng đại sức lay động của tiếng sáo.",
  "舞 သည် ပုန်းနေသော နဂါးကို ကစေခြင်းဖြစ်ပြီး ပုလွေသံအစွမ်းကို ချဲ့ကားဖော်ပြသည်။"
 ],
 "double-negative": [
  "未尝不 uses two negatives to mean every time.",
  "未尝不은 이중 부정으로 매번 그렇다는 뜻입니다.",
  "未尝不 dùng hai lần phủ định để nói lần nào cũng vậy.",
  "未尝不 သည် နှစ်ကြိမ်ငြင်းဆိုပြီး အကြိမ်တိုင်း ဖြစ်သည်ဟု ဆိုသည်။"
 ],
 "suo": [
  "所 turns 言 into a noun phrase meaning what was said or what to say.",
  "所와 言이 명사구를 이루어 한 말이나 하려는 말을 뜻합니다.",
  "所 kết hợp với 言 thành cụm danh từ chỉ điều đã nói hoặc muốn nói.",
  "所 နှင့် 言 ပေါင်းပြီး ပြောခဲ့သော သို့မဟုတ် ပြောမည့်အရာဟူသော နာမ်စု ဖြစ်သည်။"
 ]
};
function grammarExplanation(row){
 const i=extraIndex();
 if(i<0)return v220Text(row[6],row[7]);
 return el('p','',GRAMMAR_GLOSSES[row[0]][i]);
}
const v220Content=(zh,ja)=>activeLocale()==='ja'?ja:activeLocale()==='zh-Hant'?traditional(zh):zh;
function v220Text(zh,ja,cls=''){const p=el('p',cls,v220Content(zh,ja));p.lang=activeLocale()==='ja'?'ja':activeLocale()==='zh-Hant'?'zh-Hant':'zh-CN';return p;}
function v220Related(id,openWork){const w=V2100_WORKS.find(x=>x.id===id);if(!w)return null;const b=el('button','secondary v220-related',v2100Name(w)+' →');b.type='button';b.onclick=()=>openWork(w);return b;}
function v220LibraryKnowledge(openWork,openAuthor){
 const root=el('section','v220-knowledge'),authors=el('details','v220-knowledge-card'),grammar=el('details','v220-knowledge-card');
 authors.append(el('summary','',v220B('名家专题','名家特集','Author collections')));
 const chips=el('div','v220-chips');for(const [key,a] of Object.entries(V220_AUTHOR_PROFILES)){const work=V2100_WORKS.find(w=>w.author===key);if(!work)continue;const b=el('button','secondary v220-author-filter',(activeLocale()==='ja'?work.authorJ:key==='陶潜'?'陶渊明':key)+' · '+V2100_WORKS.filter(w=>w.author===key).length);b.type='button';b.onclick=()=>openAuthor(key);chips.append(b);}authors.append(chips);
 grammar.append(el('summary','',v220B('文言与汉文句法','文言文・漢文句法','Classical grammar and kundoku')));
 grammar.append(el('p','tool-note',v111T(
  '参考训读采用现代学习用表记。返り点示例用于解释读序，教材原有训点可能不同。置き字、再读文字需依语境判断。',
  '参考訓読は学習用の表記です。返り点は読む順の説明で、教科書の訓点を再現するものではありません。置き字・再読文字は文脈に従います。',
  'The Japanese readings are study aids. Marks show reading order and may differ from the textbook. Context determines which characters to skip or read twice.',
  '일본어 훈독은 학습용입니다. 읽는 순서를 나타낸 표시는 교과서와 다를 수 있습니다. 문맥에 따라 읽지 않거나 두 번 읽는 글자가 있습니다.',
  'Cách đọc tiếng Nhật dùng để học. Dấu chỉ thứ tự đọc có thể khác sách giáo khoa. Tùy ngữ cảnh, có chữ được bỏ qua hoặc đọc hai lần.',
  'ဂျပန်စာဖတ်နည်းသည် လေ့လာရန်ဖြစ်သည်။ ဖတ်စဉ်အမှတ်များသည် စာအုပ်နှင့် ကွာနိုင်သည်။ အကြောင်းအရာအရ အချို့စာလုံးကို ကျော်ဖတ်ခြင်း သို့မဟုတ် နှစ်ကြိမ်ဖတ်ခြင်း ရှိသည်။')));
 const items=el('div','v220-grammar-grid');for(const g of V220_GRAMMAR){const card=el('div','v220-grammar-item');card.append(el('h3','',v220B(g[1],g[2],g[3])),el('p','v220-example',g[4]),grammarExplanation(g));const b=v220Related(g[5],openWork);if(b)card.append(b);items.append(card);}grammar.append(items,link('https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm','文部科学省：高等学校学習指導要領解説 ↗','guide-link'),link('https://kundoku.org/nyumon/','漢文読書：訓読入門 ↗','guide-link'));
 root.append(authors,grammar);return root;
}
function v220WorkKnowledge(p,openWork,openAuthor){
 const profile=V220_AUTHOR_PROFILES[p.author],workNote=V220_WORK_NOTES[p.id],examples=V220_GRAMMAR.filter(g=>g[5]===p.id);if(!profile&&!workNote&&!examples.length)return null;
 const root=el('details','v220-knowledge-card v220-work-knowledge');root.append(el('summary','',v220B('作者・背景・典故・语法','作者・背景・典故・句法','Author, context and grammar')));
 if(profile){const section=el('section','v220-profile');section.append(el('h3','',(activeLocale()==='ja'?p.authorJ:p.author==='陶潜'?'陶渊明':p.author)+' · '+profile[0]),v220Text(profile[1],profile[2]),link(profile[4],profile[3]+' ↗','guide-link'));const related=el('div','v220-chips');for(const w of V2100_WORKS.filter(w=>w.author===p.author&&w.id!==p.id).slice(0,6)){const b=v220Related(w.id,openWork);if(b)related.append(b);}const all=el('button','secondary v220-author-all',v220B('查看该作者全部作品','作者の全作品','All works by author')+' →');all.type='button';all.onclick=()=>openAuthor(p.author);section.append(related,all);root.append(section);}
 if(workNote){const section=el('section','v220-context');section.append(el('h3','',v220B(p.jp?'日本汉文学习・词义':'重点词义・文学背景',p.jp?'漢文教材・語句の要点':'語句・文学背景',p.jp?'Japanese kanbun study':'Vocabulary and literary context')),v220Text(workNote[0],workNote[1]));root.append(section);}
 for(const g of examples){const section=el('section','v220-context');section.append(el('h3','',v220B(g[1],g[2],g[3])),el('p','v220-example',g[4]),grammarExplanation(g));root.append(section);}
 if(p.id==='red-cliff-fu'){const b=v220Related('short-song',openWork);if(b)root.append(b);}return root;
}

function v2100Poetry(root){
 const head=el('div','v1700-head v213-head');head.append(el('span','v1700-kicker',v111T('古典文学','古典文学','Classical literature','고전 문학','Văn học cổ điển','ဂန္ထဝင်စာပေ')),el('h1','',v2100L('poetry')));const info=el('details','v213-library-note');info.append(el('summary','',v2100L('sources')),el('p','muted',v2100L('note')));const actions=el('div','literature-actions');
 actions.append(info);
 head.append(actions);
 root.append(head);
 const controls=el('div','v2100-controls v213-library-controls'),q=el('input'),filter=el('select'),random=el('button','secondary',v2100L('random'));q.type='search';q.placeholder=v2100L('search');q.setAttribute('aria-label',q.placeholder);q.value=v2100Query;filter.setAttribute('aria-label',v2100L('sources'));for(const k of ['all','primary','middle','senior','japan','shared','extra','saved']){const o=el('option','',k==='all'?v15T('来源 · 全部','出典 · すべて','Source · All'):v2100L(k));o.value=k;filter.append(o);}filter.value=v2100Filter;random.type='button';
 const select=(key,items,value)=>{const s=el('select');s.setAttribute('aria-label',v2100L(key));for(const [v,t] of [['all',v2100L(key)+' · '+v2100L('all')],...items]){const o=el('option','',t);o.value=v;s.append(o);}s.value=value;return s;};
 const era=select('period',Object.keys(V2100_PERIODS).map(k=>[k,v2100Period(k)]),v2100Era),authors=[...new Map(V2100_WORKS.map(p=>[p.author,activeLocale()==='ja'?p.authorJ:p.author])).entries()].sort((a,b)=>a[1].localeCompare(b[1],activeLocale()==='ja'?'ja':'zh')),author=select('author',authors,v2100Author);
 const kind=select('kind',['verse','prose'].map(k=>[k,v2100L(k)]),v2100Kind);q.classList.add('v213-search');random.classList.add('v213-random');controls.append(q,filter,era,author,kind,random);root.append(controls);
 const grid=el('div','v2100-layout'),catalog=el('div','v2100-catalog'),detail=el('article','v2100-detail v15-panel');catalog.id='v213-catalog';detail.tabIndex=-1;grid.append(catalog,detail);root.append(grid);
 const jump=target=>{if(!target)return;requestAnimationFrame(()=>{if(!target.isConnected)return;target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});});};catalog.tabIndex=-1;
 let catalogPage=0;
 const hits=()=>{const rows=V2100_WORKS.filter(p=>v2100Match(p,v2100Query,v2100Filter,state.favorites,'all',v2100Era,v2100Author,v2100Kind));if(v2100Query.trim()){const q=v2100Norm(v2100Query),rank=p=>[p.z,p.t,p.j].some(t=>v2100Norm(t)===q)?0:[p.z,p.t,p.j].some(t=>v2100Norm(t).includes(q))?1:2;rows.sort((a,b)=>rank(a)-rank(b));}return rows;};
 function show(p){
  detail.replaceChildren();if(!p){detail.append(el('p','muted',v2100L('empty')));return;}v2100Selected=p.id;
  const back=el('button','secondary v213-back',v2100L('backCatalog'));back.type='button';back.onclick=()=>jump(catalog.querySelector('[aria-pressed=true]')||catalog);detail.append(back);
  const top=el('div','v2100-title'),title=el('h2','',v2100Name(p));title.lang=activeLocale()==='ja'?(p.reading?'ja':'zh-Hant'):activeLocale()==='zh-Hant'?'zh-Hant':'zh-CN';title.dataset.rubyExclude='true';title.dataset.hanValue='true';const author=el('p','muted',[activeLocale()==='ja'?p.authorJ:p.author,p.authorReading?'（'+p.authorReading+'）':'',v2100Period(p.period),activeLocale()==='ja'?p.genreJ:p.genre].filter(Boolean).join(' · '));author.lang=activeLocale()==='ja'?'ja':'zh-CN';author.dataset.rubyExclude='true';author.classList.add('v2102-author');const mark=bookmarkButton('poem:'+p.id);mark.classList.add('v2102-bookmark');top.append(title,author,mark);detail.append(top);
  const tags=el('div','v2100-tags');for(const k of [p.cn||(!p.jp?'extra':''),...(p.jpSources||[]),p.cn&&p.jp?'shared':'',p.kind==='prose'?'prose':'verse'].filter(Boolean))tags.append(el('span','v2020-kind',v2100L(k)));detail.append(tags);if(p.scope)detail.append(curriculumScope(p.scope));if(p.level!=='study')detail.append(el('p','tool-note',p.paragraphDraft?v220B('已提供逐段中日译文；拼音、训读与假名尚待补齐。','段落ごとの中日訳を収録済み。拼音・訓読・振り仮名は準備中。','Paragraph translations available; pinyin, kundoku and ruby pending.'):v2100L(p.level==='index'?'missingText':'missingStudy')));
  const bar=el('div','v2100-controls v2102-reader-controls'),fmt=el('select');fmt.setAttribute('aria-label',v2100L('original'));for(const [k,t] of [['auto',v15T('原文表记：自动','原文表記：自動','Original: auto')],['simplified','简体中文'],['traditional','繁體中文']]){const o=el('option','',t);o.value=k;fmt.append(o);}fmt.value=v2100Format;fmt.onchange=()=>{v2100Format=fmt.value;show(p);};
  const check=(key,value,fn)=>{const l=el('label','v2100-check'),i=el('input');i.type='checkbox';i.checked=value;i.onchange=()=>fn(i.checked);l.append(i,el('span','',v2100L(key)));return l;};
  const print=el('button','secondary',v2100L('print'));print.type='button';print.onclick=()=>window.print();
  if(p.original.length){bar.append(fmt);if(p.level==='study'){const layout=select('layout',[['parallel',v2100L('parallel')],['sections',v2100L('sections')]],v213Layout==='auto'?'all':v213Layout);layout.options[0].textContent=v2100L('autoLayout');layout.onchange=()=>{v213Layout=layout.value==='all'?'auto':layout.value;show(p);};bar.append(layout,check('ruby',v2100Ruby,x=>{v2100Ruby=x;show(p);}));}bar.append(check('recite',v2100Recite,x=>{v2100Recite=x;show(p);}),Seasons.readerButton(),print);detail.append(bar);}
  const useT=v2100Format==='traditional'||v2100Format==='auto'&&['ja','zh-Hant'].includes(activeLocale()), originals=useT?p.traditional:p.original, originalLang=useT?'zh-Hant':'zh-CN';
  const makeOriginal=s=>{const l=el('p','v2100-line');l.lang=originalLang;l.dataset.hanValue='true';l.dataset.rubyExclude='true';const groups=p.kind==='prose'?s.match(/[「『“‘（《〈【]*.[，。、；：？！）》〉】」』”’…]*/gsu):null;
   for(const group of groups||s){
    const target=[...group].length>1?el('span','v263-cluster'):l;
    if(target!==l)l.append(target);
    for(const ch of group){if(!/\p{Script=Han}/u.test(ch)){target.append(document.createTextNode(ch));continue;}const b=el('button','v2100-char',ch);b.type='button';b.title=v2100L('lookup')+'：'+ch;b.setAttribute('aria-label',b.title);b.onclick=()=>{hanMem.char=ch;toolState.tab='han';goWithFocus('tools');};target.append(b);}}return l;};
  const reading=(key,lang,value,i)=>{const line=key==='kun'?v2100RubyLine(value,v2100Ruby):key==='ja'&&p.translationRuby?.[i]?v2100RubyLine(p.translationRuby[i],v2100Ruby):el('p','',value);line.lang=lang;line.dataset.rubyExclude='true';if(key==='ja'||key==='kun')line.dataset.hanValue='true';return line;};
  if(p.preface&&!v2100Recite){const pre=el('details','v2102-preface');pre.append(el('summary','',v15T('序文','序文','Preface')));const t=el('p','',useT?p.prefaceTraditional:p.preface);t.lang=originalLang;t.dataset.hanValue='true';t.dataset.rubyExclude='true';pre.append(t);detail.append(pre);}
  const parallel=p.level==='study'&&!v2100Recite&&(v213Layout==='parallel'||v213Layout==='auto'&&(originals.length>12||p.kind==='prose'));
  if(parallel){
   const table=el('section','v213-parallel'+(p.kind==='prose'?' v213-parallel-prose':''));table.setAttribute('aria-label',v2100L('parallel'));
   for(let i=0;i<originals.length;i++){const row=el('section','v213-pair');row.dataset.line=String(i+1);const left=el('div','v213-pair-original v2100-reading');left.dataset.readingKind='original';left.append(el('h3','',v2100L('original')),makeOriginal(originals[i]));const py=el('div','v213-pinyin');py.dataset.readingKind='pinyin';py.append(reading('pinyin','zh-Latn',p.pinyin[i],i));left.append(py);row.append(left);
    for(const [key,lang,value] of [['kun','ja',p.kun[i]],['ja','ja',p.translation[i]],['zh','zh-CN',p.meaning[i]]]){const panel=el('div','v2100-reading v213-pair-cell');panel.dataset.readingKind=key;panel.append(el('h3','',v2100L(key)),reading(key,lang,value,i));row.append(panel);}table.append(row);}
   detail.append(table);
  }else if(p.paragraphDraft&&!v2100Recite){
   const table=el('section','v220-partial-parallel');table.setAttribute('aria-label',v220B('逐段中日译文','段落対訳','Paragraph translations'));
   for(const [i,line] of originals.entries()){const row=el('section','v220-partial-pair');const original=el('div','v220-partial-original');original.append(el('h3','',v2100L('original')),makeOriginal(line));const zh=el('div','v220-partial-cell'),ja=el('div','v220-partial-cell');const zp=el('p','',p.paragraphDraft[i].zh),jp=el('p','',p.paragraphDraft[i].ja);zp.lang='zh-CN';jp.lang='ja';zh.append(el('h3','',v2100L('zh')),zp);ja.append(el('h3','',v2100L('ja')),jp);row.append(original,ja,zh);table.append(row);}detail.append(table);
  }else if(originals.length){
   const text=el('section','v2100-original'+(p.kind==='prose'?' v2103-prose':''));text.dataset.rubyExclude='true';text.dataset.hanValue='true';text.lang=originalLang;text.append(el('h3','',v2100L('original')));
   if(v2100Recite){const b=el('button','secondary',v2100L('reveal'));b.type='button';b.onclick=()=>{v2100Recite=false;show(p);};text.append(b);}else for(const line of originals)text.append(makeOriginal(line));detail.append(text);
   if(!v2100Recite&&p.level==='study'){const panels=el('div','v2100-readings');for(const [key,lang,rows] of [['kun','ja',p.kun],['pinyin','zh-Latn',p.pinyin],['ja','ja',p.translation],['zh','zh-CN',p.meaning]]){const panel=el('section','v2100-reading');panel.dataset.readingKind=key;panel.append(el('h3','',v2100L(key)));for(const [i,value] of rows.entries())panel.append(reading(key,lang,value,i));panels.append(panel);}detail.append(panels);}
  }
  if(!v2100Recite){const knowledge=v220WorkKnowledge(p,openWork,openAuthor);if(knowledge)detail.append(knowledge);}
  if(p.note){const n=el('p','tool-note',p.note.split('|')[activeLocale()==='ja'?1:0]);n.lang=activeLocale()==='ja'?'ja':'zh-CN';detail.append(n);}
  const refs=el('div','v2100-sources');refs.append(el('h3','',v2100L('sources')));for(const item of [...new Set([p.cn,...(p.jpSources||[])].filter(Boolean))].map(k=>V2100_SOURCES[k]).filter(Boolean) .concat(p.cn==='senior'?[V2100_2025]:[],V2100_REFS[p.id]?[V2100_REFS[p.id]]:[])){refs.append(link(item[1],item[0]+' ↗','guide-link'));}detail.append(refs,v15Tool('han',v2100L('lookup')));
 }
 function draw(reveal=true){
  const rows=hits();catalog.replaceChildren();const n=el('p','muted v2100-result-count',rows.length+' / '+V2100_WORKS.length);n.setAttribute('aria-live','polite');
  const status=el('div','poem-results');
  status.append(n);
  if(q.value||[filter,era,author,kind].some(s=>s.value!=='all')){
   const clear=el('button','secondary poem-clear',v111T('重置筛选','絞り込みを解除','Clear filters','필터 초기화','Xóa bộ lọc','စစ်ထုတ်မှုများ ရှင်းရန်'));
   clear.type='button';
   clear.onclick=()=>{resetFilters();v2100Selected='';draw(false);q.focus();};
   status.append(clear);
  }
  catalog.append(status);
  const pages=Math.max(1,Math.ceil(rows.length/V2100_PAGE_SIZE)),selectedIndex=rows.findIndex(p=>p.id===v2100Selected);
  if(reveal&&selectedIndex>=0)catalogPage=Math.floor(selectedIndex/V2100_PAGE_SIZE);
  catalogPage=Math.min(Math.max(0,catalogPage),pages-1);
  const visible=rows.slice(catalogPage*V2100_PAGE_SIZE,(catalogPage+1)*V2100_PAGE_SIZE),chosen=visible.find(p=>p.id===v2100Selected)||visible[0];
  for(const p of visible){const b=el('button','v2100-poem-choice');b.type='button';b.dataset.poemId=p.id;b.setAttribute('aria-pressed',String(p===chosen));const h=el('strong','',v2100Name(p));h.lang=activeLocale()==='ja'&&p.reading?'ja':activeLocale()==='zh-Hant'?'zh-Hant':'zh-CN';h.dataset.hanValue='true';b.append(h,el('small','muted',[activeLocale()==='ja'?p.authorJ:p.author,v2100Period(p.period),p.cn?v2100L(p.cn):v2100L(p.jp||'extra')].join(' · ')));b.onclick=()=>{v2100Selected=p.id;v2100Recite=false;draw();jump(detail);};catalog.append(b);}
  const nav=el('div','v2100-pager'),prev=el('button','secondary',v2100L('previous')),next=el('button','secondary',v2100L('next'));prev.type=next.type='button';prev.disabled=catalogPage===0;next.disabled=catalogPage>=pages-1;prev.onclick=()=>{catalogPage--;v2100Recite=false;draw(false);};next.onclick=()=>{catalogPage++;v2100Recite=false;draw(false);};nav.append(prev,el('span','muted',(catalogPage+1)+' / '+pages),next);catalog.append(nav);show(chosen);
 }
 function resetFilters(){v2100Query=q.value='';v2100Filter=filter.value='all';v2100Status='all';v2100Era=era.value='all';v2100Kind=kind.value='all';v2100Author=author.value='all';catalogPage=0;v2100Recite=false;}
 function openWork(w){resetFilters();v2100Selected=w.id;draw();jump(detail);}
 function openAuthor(key){resetFilters();v2100Author=author.value=key;v2100Selected='';draw(false);jump(catalog);}
 const knowledge=v220LibraryKnowledge(openWork,openAuthor);root.insertBefore(knowledge,grid);
 const change=()=>{catalogPage=0;v2100Selected='';v2100Recite=false;draw(false);};
 q.oninput=()=>{v2100Query=q.value;change();};filter.onchange=()=>{v2100Filter=filter.value;change();};era.onchange=()=>{v2100Era=era.value;change();};author.onchange=()=>{v2100Author=author.value;change();};kind.onchange=()=>{v2100Kind=kind.value;change();};random.onclick=()=>{const rows=hits(),others=rows.filter(p=>p.id!==v2100Selected);const choices=others.length?others:rows;if(choices.length){v2100Selected=choices[Math.floor(Math.random()*choices.length)].id;v2100Recite=false;draw();jump(detail);}};draw();
}
const v2100Render=v15Render;v15Render=function(){v2100Render();if(page==='classical-poetry'){const root=$('v15-page');const nav=root.querySelector('.v1700-subnav');root.replaceChildren();if(nav)root.append(nav);v2100Poetry(root);}};
const v2100Index=portalIndex;portalIndex=function(){return [...v2100Index().map(r=>r.id==='classical-poetry'?{...r,hay:r.hay+' 古诗词 古诗文 古文 文言文 唐诗 宋词 漢詩 漢文 訓読 poetry prose literature kundoku'}:r),...v25PoetryRows()];};
const v2100Show=showEntry;showEntry=function(r){if(r.key.startsWith('poem:')){v2100Selected=r.key.slice(5);v2100Filter='all';v2100Query='';v2100Status='all';v2100Era='all';v2100Author='all';v2100Kind='all';v2100Recite=false;navigate('classical-poetry');return;}return v2100Show(r);};
let v2100ShelfObserver;
function v2100Home(){
 const links=$('home-links'),categories=links.querySelector('.d2-quick-grid');if(categories){for(const a of [...categories.children].slice(4))a.remove();for(const [route,icon,label] of [['language-learning','words',v1700L('language')],['knowledge','apps',v172L(['生活知识','生活ガイド','Life guides','생활 정보','Kiến thức đời sống','နေထိုင်မှု လမ်းညွှန်'])]]){const a=v15A(route,'');a.className='d2-quick-link '+icon;a.append(d2Icon(route==='knowledge'?'knowledge':icon),el('span','',label));categories.append(a);}}
 links.querySelector('.v141-tools-bar')?.remove();
 const root=$('ds-quick-slot');if(!root)return;const title=el('div','ds-section-title');title.append(el('h2','',v2100L('quick')),v15A('tools',v172L(['全部工具 →','すべてのツール →','All tools →','모든 도구 →','Tất cả →','ကိရိယာအားလုံး →'])));
 const grid=el('div','ds-quick-grid v2100-quick-grid');
 const entries=[['compare',v15A('service-compare',v1900L('service-compare'))],['work',ls13ToolLink('work',v172L(['兼职工时检查','バイト時間の確認','Check work hours','근무시간 확인','Kiểm tra giờ làm','အလုပ်ချိန် စစ်ဆေးရန်']))],['era',v141DirectTool('era')],['era',v141DirectTool('calendar')],['postal',v141DirectTool('postal')],['check',v15A('my-life-tools',v1700L('tools24'))],['han',ls13ToolLink('han',v172L(['汉字古今中外','漢字音比較','Han readings','한자음 비교','Âm đọc chữ Hán','တရုတ်စာလုံး အသံ']))],['name',ls13ToolLink('name',v172L(['中文姓名读音','中国語氏名の読み方','Chinese name readings','중국 이름 읽기','Đọc tên Trung Quốc','တရုတ်နာမည် ဖတ်ပုံ']))],['poem',v15A('classical-poetry',v2100L('poetry'))],['kana',v141DirectTool('kana',v2100L('kana'))],['han',v141DirectTool('forms')],['width',v15A('width-tools',v172L(['全半角转换','全角・半角変換','Width converter','전각·반각 변환','Đổi độ rộng','စာလုံးအကျယ် ပြောင်းရန်']))]];
 const language=el('div','ds-section-title'),words=el('div','ds-quick-grid v2100-quick-grid');
 language.append(el('h2','',v26L('语言与文字|言葉と文字|Language & writing|언어와 문자|Ngôn ngữ và chữ viết|ဘာသာစကားနှင့် စာလုံးများ')),v15A('language-learning',v1700L('language')+' →'));
 const signs=['compare','work','era','calendar','postal','kit','han','name','poem','kana','forms','width'];
 for(const [i,[,a]] of entries.entries()){
   const label=a.textContent,sign=el('span','shop-sign');
   sign.setAttribute('aria-hidden','true');
   sign.style.setProperty('--sign','var(--pic-sign-'+signs[i]+')');
   sign.style.setProperty('--stamp-x',(i%4)*100/3+'%');
   sign.style.setProperty('--stamp-y',[4,35,66.5][Math.floor(i/4)]+'%');
   a.className='ds-quick-tile';a.replaceChildren(sign,el('span','',label));
   (i<6?grid:words).append(a);
 }
 for(const head of [title,language]){
   const a=head.querySelector('a');
   a.classList.add('folio-more');
   a.replaceChildren(el('span','',a.textContent.replace(/\s*→$/u,'')),Folio.mark('arrow'));
 }
 const daily=el('section','tool-shelf'),study=el('section','tool-shelf');
 daily.append(title,grid);study.append(language,words);root.replaceChildren(daily,study);
 // Both shelves follow the tallest translated label, including after a font swap.
 v2100ShelfObserver?.disconnect();
 const tiles=[...root.querySelectorAll('.ds-quick-tile')];
 const fit=()=>{
   if(!root.isConnected){observer.disconnect();return;}
   const height=Math.max(...tiles.map(tile=>{
     const style=getComputedStyle(tile);
     return Math.max(tile.firstChild.offsetHeight,tile.lastChild.offsetHeight)+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom);
   }));
   root.style.setProperty('--shelf-height',Math.ceil(height)+'px');
 };
 const observer=v2100ShelfObserver=new ResizeObserver(fit);
 for(const tile of tiles)for(const child of tile.children)observer.observe(child);
 fit();
}
const v2100Chrome=renderReleaseChrome;renderReleaseChrome=function(){v2100Chrome();if(page==='home')v2100Home();if(activeLocale()==='zh-Hant')translateTraditionalDOM($('main'));};
