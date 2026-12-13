'use strict';
const V2100_LABELS={
 taishukanClassicJP:['日本高中·大修馆（2022审定）','日本・高校大修館（2022年検定）','Japan: Taishukan high school (2022)','일본 고등학교 다이슈칸','Nhật: THPT Taishukan','ဂျပန် အထက်တန်း'],
 chikumaReaderJP:['日本高中补充教材·筑摩书房','日本・高校副教材 筑摩書房','Japan: Chikuma supplementary reader','일본 고등학교 보충 교재','Nhật: tài liệu bổ trợ THPT','ဂျပန် ဖြည့်စွက်စာ'],
 poetry:['中日古诗文','漢詩・漢文','Classical Chinese literature','한시·한문','Văn học cổ Trung Hoa','တရုတ် ရှေးစာပေ'],
 apps:['网站与APP','サイト・アプリ','Websites & apps','웹사이트·앱','Trang web & ứng dụng','ဝက်ဘ်ဆိုက်နှင့် အက်ပ်'],
 quick:['生活快捷工具','生活クイックツール','Quick life tools','생활 바로가기','Công cụ nhanh','လူနေမှု အမြန်ကိရိယာ'],
 kana:['假名转换','かな変換','Kana converter','가나 변환','Đổi kana','Kana ပြောင်းရန်'],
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
 sources:['篇目依据与参考资料','収録根拠・参考資料','Curriculum & references','수록 근거·자료','Nguồn chương trình và tham khảo','သင်ရိုးနှင့် ကိုးကားချက်'],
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
const V2100_WORKS=[...V2100_POEMS,...V2100_LITERATURE];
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
function v2100Poetry(root){
 const head=el('div','v1700-head v213-head');head.append(el('span','v1700-kicker','CLASSICAL LITERATURE'),el('h1','',v2100L('poetry')));const info=el('details','v213-library-note');info.append(el('summary','',v2100L('sources')),el('p','muted',v2100L('note')));head.append(info);root.append(head);
 const summary=el('div','v2100-summary'),counts=v2100Counts();for(const [k,n] of [['all',counts.total],['study',counts.study],['text',counts.text-counts.study],['index',counts.index]]){const item=el('div','v2100-stat');item.append(el('strong','',String(n)),el('span','muted',v2100L(k)));summary.append(item);}root.append(summary);
 const controls=el('div','v2100-controls v213-library-controls'),q=el('input'),filter=el('select'),random=el('button','secondary',v2100L('random'));q.type='search';q.placeholder=v2100L('search');q.setAttribute('aria-label',q.placeholder);q.value=v2100Query;filter.setAttribute('aria-label',v2100L('sources'));for(const k of ['all','primary','middle','senior','japan','shared','extra','saved']){const o=el('option','',k==='all'?v15T('来源 · 全部','出典 · すべて','Source · All'):v2100L(k));o.value=k;filter.append(o);}filter.value=v2100Filter;random.type='button';
 const select=(key,items,value)=>{const s=el('select');s.setAttribute('aria-label',v2100L(key));for(const [v,t] of [['all',v2100L(key)+' · '+v2100L('all')],...items]){const o=el('option','',t);o.value=v;s.append(o);}s.value=value;return s;};
 const status=select('status',['study','text','index'].map(k=>[k,v2100L(k)]),v2100Status),era=select('period',Object.keys(V2100_PERIODS).map(k=>[k,v2100Period(k)]),v2100Era),authors=[...new Map(V2100_WORKS.map(p=>[p.author,activeLocale()==='ja'?p.authorJ:p.author])).entries()].sort((a,b)=>a[1].localeCompare(b[1],activeLocale()==='ja'?'ja':'zh')),author=select('author',authors,v2100Author);
 const kind=select('kind',['verse','prose'].map(k=>[k,v2100L(k)]),v2100Kind);q.classList.add('v213-search');random.classList.add('v213-random');controls.append(q,filter,status,era,author,kind,random);root.append(controls);
 const grid=el('div','v2100-layout'),catalog=el('div','v2100-catalog'),detail=el('article','v2100-detail v15-panel');catalog.id='v213-catalog';detail.tabIndex=-1;grid.append(catalog,detail);root.append(grid);
 const jump=target=>{if(!target)return;requestAnimationFrame(()=>{if(!target.isConnected)return;target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});});};catalog.tabIndex=-1;
 let catalogPage=0;
 const hits=()=>{const rows=V2100_WORKS.filter(p=>v2100Match(p,v2100Query,v2100Filter,state.favorites,v2100Status,v2100Era,v2100Author,v2100Kind));if(v2100Query.trim()){const q=v2100Norm(v2100Query),rank=p=>[p.z,p.t,p.j].some(t=>v2100Norm(t)===q)?0:[p.z,p.t,p.j].some(t=>v2100Norm(t).includes(q))?1:2;rows.sort((a,b)=>rank(a)-rank(b));}return rows;};
 function show(p){
  detail.replaceChildren();if(!p){detail.append(el('p','muted',v2100L('empty')));return;}v2100Selected=p.id;
  const back=el('button','secondary v213-back',v2100L('backCatalog'));back.type='button';back.onclick=()=>jump(catalog.querySelector('[aria-pressed=true]')||catalog);detail.append(back);
  const top=el('div','v2100-title'),title=el('h2','',v2100Name(p));title.lang=activeLocale()==='ja'?(p.reading?'ja':'zh-Hant'):activeLocale()==='zh-Hant'?'zh-Hant':'zh-CN';title.dataset.rubyExclude='true';title.dataset.hanValue='true';const author=el('p','muted',[activeLocale()==='ja'?p.authorJ:p.author,p.authorReading?'（'+p.authorReading+'）':'',v2100Period(p.period),activeLocale()==='ja'?p.genreJ:p.genre].filter(Boolean).join(' · '));author.lang=activeLocale()==='ja'?'ja':'zh-CN';author.dataset.rubyExclude='true';author.classList.add('v2102-author');const mark=bookmarkButton('poem:'+p.id);mark.classList.add('v2102-bookmark');top.append(title,author,mark);detail.append(top);
  const tags=el('div','v2100-tags');for(const k of [p.cn||(!p.jp?'extra':''),...(p.jpSources||[]),p.cn&&p.jp?'shared':'',p.kind==='prose'?'prose':'verse',p.level].filter(Boolean))tags.append(el('span','v2020-kind',v2100L(k)));detail.append(tags);if(p.scope){const s=el('p','tool-note',v2100L('scope')+'：'+p.scope);s.lang='zh-CN';detail.append(s);}if(p.level!=='study')detail.append(el('p','tool-note',v2100L(p.level==='index'?'missingText':'missingStudy')));
  const bar=el('div','v2100-controls v2102-reader-controls'),fmt=el('select');fmt.setAttribute('aria-label',v2100L('original'));for(const [k,t] of [['auto',v15T('原文表记：自动','原文表記：自動','Original: auto')],['simplified','简体中文'],['traditional','繁體中文']]){const o=el('option','',t);o.value=k;fmt.append(o);}fmt.value=v2100Format;fmt.onchange=()=>{v2100Format=fmt.value;show(p);};
  const check=(key,value,fn)=>{const l=el('label','v2100-check'),i=el('input');i.type='checkbox';i.checked=value;i.onchange=()=>fn(i.checked);l.append(i,el('span','',v2100L(key)));return l;};
  const print=el('button','secondary',v2100L('print'));print.type='button';print.onclick=()=>window.print();
  if(p.original.length){bar.append(fmt);if(p.level==='study'){const layout=select('layout',[['parallel',v2100L('parallel')],['sections',v2100L('sections')]],v213Layout==='auto'?'all':v213Layout);layout.options[0].textContent=v2100L('autoLayout');layout.onchange=()=>{v213Layout=layout.value==='all'?'auto':layout.value;show(p);};bar.append(layout,check('ruby',v2100Ruby,x=>{v2100Ruby=x;show(p);}));}bar.append(check('recite',v2100Recite,x=>{v2100Recite=x;show(p);}),print);detail.append(bar);}
  const useT=v2100Format==='traditional'||v2100Format==='auto'&&['ja','zh-Hant'].includes(activeLocale()), originals=useT?p.traditional:p.original, originalLang=useT?'zh-Hant':'zh-CN';
  const makeOriginal=s=>{const l=el('p','v2100-line');l.lang=originalLang;l.dataset.hanValue='true';l.dataset.rubyExclude='true';for(const ch of s){if(!/\p{Script=Han}/u.test(ch)){l.append(document.createTextNode(ch));continue;}const b=el('button','v2100-char',ch);b.type='button';b.title=v2100L('lookup')+'：'+ch;b.setAttribute('aria-label',b.title);b.onclick=()=>{hanMem.char=ch;toolState.tab='han';goWithFocus('tools');};l.append(b);}return l;};
  const reading=(key,lang,value,i)=>{const line=key==='kun'?v2100RubyLine(value,v2100Ruby):key==='ja'&&p.translationRuby?.[i]?v2100RubyLine(p.translationRuby[i],v2100Ruby):el('p','',value);line.lang=lang;line.dataset.rubyExclude='true';if(key==='ja'||key==='kun')line.dataset.hanValue='true';return line;};
  if(p.preface&&!v2100Recite){const pre=el('details','v2102-preface');pre.append(el('summary','',v15T('序文','序文','Preface')));const t=el('p','',useT?p.prefaceTraditional:p.preface);t.lang=originalLang;t.dataset.hanValue='true';t.dataset.rubyExclude='true';pre.append(t);detail.append(pre);}
  const parallel=p.level==='study'&&!v2100Recite&&(v213Layout==='parallel'||v213Layout==='auto'&&(originals.length>12||p.kind==='prose'));
  if(parallel){
   const table=el('section','v213-parallel'+(p.kind==='prose'?' v213-parallel-prose':''));table.setAttribute('aria-label',v2100L('parallel'));
   for(let i=0;i<originals.length;i++){const row=el('section','v213-pair');row.dataset.line=String(i+1);const left=el('div','v213-pair-original v2100-reading');left.dataset.readingKind='original';left.append(el('h3','',v2100L('original')),makeOriginal(originals[i]));const py=el('div','v213-pinyin');py.dataset.readingKind='pinyin';py.append(reading('pinyin','zh-Latn',p.pinyin[i],i));left.append(py);row.append(left);
    for(const [key,lang,value] of [['kun','ja',p.kun[i]],['ja','ja',p.translation[i]],['zh','zh-CN',p.meaning[i]]]){const panel=el('div','v2100-reading v213-pair-cell');panel.dataset.readingKind=key;panel.append(el('h3','',v2100L(key)),reading(key,lang,value,i));row.append(panel);}table.append(row);}
   detail.append(table);
  }else if(originals.length){
   const text=el('section','v2100-original'+(p.kind==='prose'?' v2103-prose':''));text.dataset.rubyExclude='true';text.dataset.hanValue='true';text.lang=originalLang;text.append(el('h3','',v2100L('original')));
   if(v2100Recite){const b=el('button','secondary',v2100L('reveal'));b.type='button';b.onclick=()=>{v2100Recite=false;show(p);};text.append(b);}else for(const line of originals)text.append(makeOriginal(line));detail.append(text);
   if(!v2100Recite&&p.level==='study'){const panels=el('div','v2100-readings');for(const [key,lang,rows] of [['kun','ja',p.kun],['pinyin','zh-Latn',p.pinyin],['ja','ja',p.translation],['zh','zh-CN',p.meaning]]){const panel=el('section','v2100-reading');panel.dataset.readingKind=key;panel.append(el('h3','',v2100L(key)));for(const [i,value] of rows.entries())panel.append(reading(key,lang,value,i));panels.append(panel);}detail.append(panels);}
  }
  if(p.note){const n=el('p','tool-note',p.note.split('|')[activeLocale()==='ja'?1:0]);n.lang=activeLocale()==='ja'?'ja':'zh-CN';detail.append(n);}
  const refs=el('div','v2100-sources');refs.append(el('h3','',v2100L('sources')));for(const item of [...new Set([p.cn,...(p.jpSources||[])].filter(Boolean))].map(k=>V2100_SOURCES[k]).filter(Boolean) .concat(p.cn==='senior'?[V2100_2025]:[],V2100_REFS[p.id]?[V2100_REFS[p.id]]:[])){refs.append(link(item[1],item[0]+' ↗','guide-link'));}detail.append(refs,v15Tool('han',v2100L('lookup')));
 }
 function draw(reveal=true){
  const rows=hits();catalog.replaceChildren();const n=el('p','muted v2100-result-count',rows.length+' / '+V2100_WORKS.length);n.setAttribute('aria-live','polite');catalog.append(n);
  const pages=Math.max(1,Math.ceil(rows.length/V2100_PAGE_SIZE)),selectedIndex=rows.findIndex(p=>p.id===v2100Selected);
  if(reveal&&selectedIndex>=0)catalogPage=Math.floor(selectedIndex/V2100_PAGE_SIZE);
  catalogPage=Math.min(Math.max(0,catalogPage),pages-1);
  const visible=rows.slice(catalogPage*V2100_PAGE_SIZE,(catalogPage+1)*V2100_PAGE_SIZE),chosen=visible.find(p=>p.id===v2100Selected)||visible[0];
  for(const p of visible){const b=el('button','v2100-poem-choice');b.type='button';b.dataset.poemId=p.id;b.setAttribute('aria-pressed',String(p===chosen));const h=el('strong','',v2100Name(p));h.lang=activeLocale()==='ja'&&p.reading?'ja':activeLocale()==='zh-Hant'?'zh-Hant':'zh-CN';h.dataset.hanValue='true';b.append(h,el('small','muted',[activeLocale()==='ja'?p.authorJ:p.author,v2100Period(p.period),p.cn?v2100L(p.cn):v2100L(p.jp||'extra'),v2100L(p.level)].join(' · ')));b.onclick=()=>{v2100Selected=p.id;v2100Recite=false;draw();jump(detail);};catalog.append(b);}
  const nav=el('div','v2100-pager'),prev=el('button','secondary',v2100L('previous')),next=el('button','secondary',v2100L('next'));prev.type=next.type='button';prev.disabled=catalogPage===0;next.disabled=catalogPage>=pages-1;prev.onclick=()=>{catalogPage--;v2100Recite=false;draw(false);};next.onclick=()=>{catalogPage++;v2100Recite=false;draw(false);};nav.append(prev,el('span','muted',(catalogPage+1)+' / '+pages),next);catalog.append(nav);show(chosen);
 }
 const change=()=>{catalogPage=0;v2100Selected='';v2100Recite=false;draw(false);};
 q.oninput=()=>{v2100Query=q.value;change();};filter.onchange=()=>{v2100Filter=filter.value;change();};status.onchange=()=>{v2100Status=status.value;change();};era.onchange=()=>{v2100Era=era.value;change();};author.onchange=()=>{v2100Author=author.value;change();};kind.onchange=()=>{v2100Kind=kind.value;change();};random.onclick=()=>{const rows=hits(),others=rows.filter(p=>p.id!==v2100Selected);const choices=others.length?others:rows;if(choices.length){v2100Selected=choices[Math.floor(Math.random()*choices.length)].id;v2100Recite=false;draw();jump(detail);}};draw();
}
const v2100Render=v15Render;v15Render=function(){v2100Render();if(page==='classical-poetry'){const root=$('v15-page');const nav=root.querySelector('.v1700-subnav');root.replaceChildren();if(nav)root.append(nav);v2100Poetry(root);}};
const v2100Index=portalIndex;portalIndex=function(){return [...v2100Index().map(r=>r.id==='classical-poetry'?{...r,hay:r.hay+' 古诗词 古诗文 古文 文言文 唐诗 宋词 漢詩 漢文 訓読 poetry prose literature kundoku'}:r),...V2100_WORKS.map(p=>({key:'poem:'+p.id,id:'classical-poetry',kind:'tool',z:p.z,j:p.j,zdesc:p.author,jdesc:p.authorJ,hay:[p.z,p.t,p.j,p.reading,p.author,p.authorJ,p.authorReading,p.period,p.genre,...p.original,...p.traditional,...p.kun.map(v2100Plain),...p.pinyin].join(' ')}))];};
const v2100Show=showEntry;showEntry=function(r){if(r.key.startsWith('poem:')){v2100Selected=r.key.slice(5);v2100Filter='all';v2100Query='';v2100Status='all';v2100Era='all';v2100Author='all';v2100Kind='all';v2100Recite=false;navigate('classical-poetry');return;}return v2100Show(r);};
function v2100Home(){
 const links=$('home-links'),categories=links.querySelector('.d2-quick-grid');if(categories){for(const a of [...categories.children].slice(4))a.remove();for(const [route,icon,label] of [['language-learning','words',v1700L('language')],['apps','apps',v2100L('apps')]]){const a=v15A(route,'');a.className='d2-quick-link '+icon;a.append(d2Icon(icon),el('span','',label));categories.append(a);}}
 links.querySelector('.v141-tools-bar')?.remove();
 const root=$('ds-quick-slot');if(!root)return;const title=el('div','ds-section-title');title.append(el('h2','',v2100L('quick')),v15A('tools',v172L(['全部工具 →','すべてのツール →','All tools →','모든 도구 →','Tất cả →','ကိရိယာအားလုံး →'])));
 const grid=el('div','ds-quick-grid v2100-quick-grid');
 const entries=[['compare',v15A('service-compare',v1900L('service-compare'))],['work',ls13ToolLink('work',v172L(['兼职工时','バイト時間管理','Work hours','근무시간','Giờ làm','အလုပ်ချိန်']))],['era',v141DirectTool('era')],['era',v141DirectTool('calendar')],['postal',v141DirectTool('postal')],['check',v15A('support-4',v172L(['材料清单','書類チェック','Checklist','서류 체크','Danh sách giấy tờ','စာရွက်စာတမ်း စာရင်း']))],['han',ls13ToolLink('han',v172L(['汉字古今中外','漢字音比較','Han readings','한자음 비교','Âm đọc chữ Hán','တရုတ်စာလုံး အသံ']))],['name',ls13ToolLink('name',v172L(['中文姓名读音','中国語氏名の読み方','Chinese name readings','중국 이름 읽기','Đọc tên Trung Quốc','တရုတ်နာမည် ဖတ်ပုံ']))],['poem',v15A('classical-poetry',v2100L('poetry'))],['kana',v141DirectTool('kana',v2100L('kana'))],['han',v141DirectTool('forms')],['width',v15A('width-tools',v172L(['全半角转换','全角・半角変換','Width converter','전각·반각 변환','Đổi độ rộng','စာလုံးအကျယ် ပြောင်းရန်']))]];
 for(const [icon,a] of entries){const label=a.textContent;a.className='ds-quick-tile';a.replaceChildren(dsIcon(icon),el('span','',label));grid.append(a);}root.replaceChildren(title,grid);const categoryBox=links.querySelector('.d2-quick');if(categoryBox&&root.nextElementSibling!==categoryBox){} // retain existing main layout
}
const v2100Chrome=renderReleaseChrome;renderReleaseChrome=function(){v2100Chrome();if(page==='home')v2100Home();if(activeLocale()==='zh-Hant')translateTraditionalDOM($('main'));};
