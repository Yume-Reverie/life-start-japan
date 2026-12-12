'use strict';
const V2100_LABELS={
 poetry:['中日古诗词','漢詩・漢文','Classical Chinese poetry','한시·한문','Thơ chữ Hán','တရုတ် ရှေးကဗျာ'],
 apps:['网站与APP','サイト・アプリ','Websites & apps','웹사이트·앱','Trang web & ứng dụng','ဝက်ဘ်ဆိုက်နှင့် အက်ပ်'],
 quick:['生活快捷工具','生活クイックツール','Quick life tools','생활 바로가기','Công cụ nhanh','လူနေမှု အမြန်ကိရိယာ'],
 kana:['假名转换','かな変換','Kana converter','가나 변환','Đổi kana','Kana ပြောင်းရန်'],
 primary:['中国小学','中国・小学校','China: primary','중국 초등학교','Tiểu học Trung Quốc','တရုတ် မူလတန်း'],
 middle:['中国初中','中国・中学校','China: junior high','중국 중학교','THCS Trung Quốc','တရုတ် အလယ်တန်း'],
 senior:['中国高中（2020修订课标）','中国・高校（2020年改訂課程）','China: high school (2020 standards)','중국 고등학교 (2020)','THPT Trung Quốc (2020)','တရုတ် အထက်တန်း (2020)'],
 highJP:['日本高中教材','日本・高校教科書','Japan: high school','일본 고등학교 교과서','SGK THPT Nhật Bản','ဂျပန် အထက်တန်း'],
 oldHighJP:['日本高中教材（旧版）','日本・高校教科書（旧版）','Japan: high school (older edition)','일본 고등학교 구판','SGK THPT Nhật Bản (bản cũ)','ဂျပန် အထက်တန်း (ယခင်)'],
 middleJP:['日本初中数字补充教材','日本・中学校デジタル補助教材','Japan: junior high digital supplement','일본 중학교 디지털 보충 교재','Tài liệu số THCS Nhật Bản','ဂျပန် အလယ်တန်း ဒစ်ဂျစ်တယ် ဖြည့်စွက်စာ'],
 shared:['中日共同篇目','日中共通','Shared selections','중일 공통','Chung Nhật–Trung','တရုတ်-ဂျပန် နှစ်နိုင်ငံ'],
 japan:['日本教材及补充教材','日本の教科書・補助教材','Japanese textbooks & supplements','일본 교과서·보충 교재','SGK và tài liệu Nhật Bản','ဂျပန် ကျောင်းစာနှင့် ဖြည့်စွက်စာ'],
 all:['全部','すべて','All','전체','Tất cả','အားလုံး'],
 saved:['已收藏','お気に入り','Saved','즐겨찾기','Đã lưu','သိမ်းထားသည်'],
 search:['搜索诗名、作者、诗句','題名・作者・詩句を検索','Search title, poet or verse','제목·작가·시구 검색','Tìm tên, tác giả, câu thơ','ခေါင်းစဉ်၊ ကဗျာဆရာ ရှာရန်'],
 random:['随机一首','ランダム','Random poem','무작위','Bài ngẫu nhiên','ကျပန်း ကဗျာ'],
 original:['古诗原文','原文','Original','원문','Nguyên văn','မူရင်း'],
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
 note:['首批选集；课标推荐不等于教材必修。训读为参考写法，现代语译为本站原创，未逐一与教材正文校勘。','初期選集。課程の推薦と教科書必修は別。書き下し文は参考、現代語訳は独自訳で、教科書本文との全件照合は未実施。','Initial selection. Curriculum recommendations are not mandatory textbook texts. Reference kundoku and original translations are not fully collated against textbooks.','초기 선집. 교육과정 추천과 교과서 필수는 다릅니다. 훈독은 참고용이며 번역은 자체 작성했습니다.','Tuyển tập ban đầu. Khuyến nghị chương trình không đồng nghĩa bài bắt buộc; cách đọc tham khảo, bản dịch tự soạn.','ကနဦး ရွေးချယ်မှု။ သင်ရိုးအကြံပြုစာနှင့် မဖြစ်မနေ သင်ခန်းစာ မတူပါ။ ဖတ်ပုံမှာ ကိုးကားရန် ဖြစ်သည်။']
};
const v2100L=k=>v172L(V2100_LABELS[k]);
V1700_TX.resources=V2100_LABELS.apps;
V1700_TX.poetry=V2100_LABELS.poetry;
V15_ROUTES.push(['classical-poetry',...V2100_LABELS.poetry.slice(0,3)]);
V1700_LANG.push(['classical-poetry','poetry','words']);
const V2100_SOURCES={
 primary:['中国教育部《义务教育语文课程标准（2022年版）》附录1','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582344386456.pdf'],
 middle:['中国教育部《义务教育语文课程标准（2022年版）》附录1','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582344386456.pdf'],
 senior:['《普通高中语文课程标准（2017年版2020年修订）》附录1','https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517522412911080.pdf'],
 highJP:['三省堂『精選 言語文化 改訂版』教材一覧','https://tb.sanseido-publ.co.jp/h-school/08-seisengenbun/'],
 oldHighJP:['三省堂『高等学校国語総合 古典編 改訂版』（平成29年度）','https://tb.sanseido-publ.co.jp/h-school/hs-kokugo/29-hkokugosogo/'],
 middleJP:['三省堂 令和7年度『現代の国語1』QRデジタルテキスト','https://tbqr.sanseido-publ.co.jp/07gk1/res/txt-07-03-ch.pdf']
};
const V2100_REFS={bamboo:['明治大学 加藤徹・王維の漢詩','https://www.isc.meiji.ac.jp/~katotoru/asahi20261008.html'],climbing:['関西吟詩文化協会・登高','https://www.kangin.or.jp/learning/text/chinese/k_B1_046.html']};
const v2100Name=p=>activeLocale()==='ja'?p.j:activeLocale()==='zh-Hant'?p.t:p.z;
const v2100Plain=s=>s.replace(/\[[^\]]+\]/g,'');
const v2100Match=(p,q,filter,saved)=>{const key='poem:'+p.id;if(filter==='saved'&&!saved.includes(key)||filter==='shared'&&!(p.cn&&p.jp)||filter==='japan'&&!p.jp||['primary','middle','senior'].includes(filter)&&p.cn!==filter)return false;return !q||[p.z,p.t,p.j,p.reading,p.author,p.authorJ,p.authorReading,...p.original,...p.traditional,...p.kun.map(v2100Plain),...p.pinyin].join(' ').normalize('NFKC').toLowerCase().includes(q.normalize('NFKC').toLowerCase());};
let v2100Selected='spring-dawn',v2100Filter='all',v2100Query='',v2100Ruby=true,v2100Recite=false,v2100Format='auto';
function v2100RubyLine(text,on){const line=el('p','v2100-line');line.lang='ja';line.dataset.rubyExclude='true';let n=0;for(const m of text.matchAll(/([\p{Script=Han}々]+)\[([^\]]+)\]/gu)){line.append(document.createTextNode(text.slice(n,m.index)));if(on){const r=el('ruby');r.append(document.createTextNode(m[1]),el('rt','',m[2]));line.append(r);}else line.append(document.createTextNode(m[1]));n=m.index+m[0].length;}line.append(document.createTextNode(text.slice(n)));return line;}
function v2100Poetry(root){
 const head=el('div','v1700-head');head.append(el('span','v1700-kicker','CLASSICAL POETRY'),el('h1','',v2100L('poetry')),el('p','muted',v2100L('note')));root.append(head);
 const controls=el('div','v2100-controls'),q=el('input'),filter=el('select'),random=el('button','secondary',v2100L('random'));q.type='search';q.placeholder=v2100L('search');q.setAttribute('aria-label',q.placeholder);q.value=v2100Query;filter.setAttribute('aria-label',v2100L('sources'));for(const k of ['all','primary','middle','senior','japan','shared','saved']){const o=el('option','',v2100L(k));o.value=k;filter.append(o);}filter.value=v2100Filter;random.type='button';controls.append(q,filter,random);root.append(controls);
 const grid=el('div','v2100-layout'),catalog=el('div','v2100-catalog'),detail=el('article','v2100-detail v15-panel');grid.append(catalog,detail);root.append(grid);
 const hits=()=>V2100_POEMS.filter(p=>v2100Match(p,v2100Query,v2100Filter,state.favorites));
 function show(p){
  detail.replaceChildren();if(!p){detail.append(el('p','muted',v2100L('empty')));return;}v2100Selected=p.id;
  const top=el('div','v2100-title'),title=el('h2','',v2100Name(p));title.lang=activeLocale()==='ja'?'ja':activeLocale()==='zh-Hant'?'zh-Hant':'zh-CN';title.dataset.rubyExclude='true';const author=el('p','muted',p.authorJ+'（'+p.authorReading+'） · 唐 · '+(activeLocale()==='ja'?p.genreJ:p.genre));author.lang='ja';author.dataset.rubyExclude='true';top.append(title,author,bookmarkButton('poem:'+p.id));detail.append(top);
  const tags=el('div','v2100-tags');for(const k of [p.cn,p.jp,p.cn&&p.jp?'shared':''].filter(Boolean))tags.append(el('span','v2020-kind',v2100L(k)));detail.append(tags);
  const bar=el('div','v2100-controls'),fmt=el('select');fmt.setAttribute('aria-label',v2100L('original'));for(const [k,t] of [['auto',v2100L('original')],['simplified','简体中文'],['traditional','繁體中文']]){const o=el('option','',t);o.value=k;fmt.append(o);}fmt.value=v2100Format;fmt.onchange=()=>{v2100Format=fmt.value;show(p);};
  const check=(key,value,fn)=>{const l=el('label','v2100-check'),i=el('input');i.type='checkbox';i.checked=value;i.onchange=()=>fn(i.checked);l.append(i,el('span','',v2100L(key)));return l;};
  const print=el('button','secondary',v2100L('print'));print.type='button';print.onclick=()=>window.print();
  bar.append(fmt,check('ruby',v2100Ruby,x=>{v2100Ruby=x;show(p);}),check('recite',v2100Recite,x=>{v2100Recite=x;show(p);}),print);detail.append(bar);
  const text=el('section','v2100-original');text.dataset.rubyExclude='true';const useT=v2100Format==='traditional'||v2100Format==='auto'&&['ja','zh-Hant'].includes(activeLocale());text.lang=useT?'zh-Hant':'zh-CN';text.append(el('h3','',v2100L('original')));if(v2100Recite){const b=el('button','secondary',v2100L('reveal'));b.type='button';b.onclick=()=>{v2100Recite=false;show(p);};text.append(b);}else for(const s of (useT?p.traditional:p.original)){const l=el('p','v2100-line');for(const ch of s){const b=el('button','v2100-char',ch);b.type='button';b.title=v2100L('lookup')+'：'+ch;b.setAttribute('aria-label',b.title);b.onclick=()=>{hanMem.char=ch;toolState.tab='han';goWithFocus('tools');};l.append(b);}text.append(l);}detail.append(text);
  if(!v2100Recite){
   const panels=el('div','v2100-readings');
   for(const [key,lang,rows] of [['kun','ja',p.kun],['pinyin','zh-Latn',p.pinyin],['ja','ja',p.translation],['zh','zh-CN',p.meaning]]){const panel=el('section','v2100-reading');panel.append(el('h3','',v2100L(key)));for(const s of rows){const line=key==='kun'?v2100RubyLine(s,v2100Ruby):el('p','',s);line.lang=lang;line.dataset.rubyExclude='true';panel.append(line);}panels.append(panel);}detail.append(panels);
  }
  if(p.note){const n=el('p','tool-note',p.note.split('|')[activeLocale()==='ja'?1:0]);n.lang=activeLocale()==='ja'?'ja':'zh-CN';detail.append(n);}
  const refs=el('div','v2100-sources');refs.append(el('h3','',v2100L('sources')));for(const item of [...new Set([p.cn,p.jp].filter(Boolean))].map(k=>V2100_SOURCES[k]).concat(V2100_REFS[p.id]?[V2100_REFS[p.id]]:[])){refs.append(link(item[1],item[0]+' ↗','guide-link'));}detail.append(refs,v15Tool('han',v2100L('lookup')));
 }
 function draw(){const rows=hits();catalog.replaceChildren();const n=el('p','muted',rows.length+' / '+V2100_POEMS.length);n.setAttribute('aria-live','polite');catalog.append(n);const chosen=rows.find(p=>p.id===v2100Selected)||rows[0];for(const p of rows){const b=el('button','v2100-poem-choice');b.type='button';b.setAttribute('aria-pressed',String(p===chosen));b.append(el('strong','',v2100Name(p)),el('small','muted',p.authorJ+' · '+(p.cn?v2100L(p.cn):v2100L(p.jp))));b.onclick=()=>{v2100Selected=p.id;v2100Recite=false;draw();detail.querySelector('h2')?.scrollIntoView({block:'nearest'});};catalog.append(b);}show(chosen);}
 q.oninput=()=>{v2100Query=q.value;draw();};filter.onchange=()=>{v2100Filter=filter.value;draw();};random.onclick=()=>{const rows=hits(),others=rows.filter(p=>p.id!==v2100Selected);const choices=others.length?others:rows;if(choices.length){v2100Selected=choices[Math.floor(Math.random()*choices.length)].id;v2100Recite=false;draw();}};draw();
}
const v2100Render=v15Render;v15Render=function(){v2100Render();if(page==='classical-poetry'){const root=$('v15-page');const nav=root.querySelector('.v1700-subnav');root.replaceChildren();if(nav)root.append(nav);v2100Poetry(root);}};
const v2100Index=portalIndex;portalIndex=function(){return [...v2100Index().map(r=>r.id==='classical-poetry'?{...r,hay:r.hay+' 古诗词 唐诗 漢詩 漢文 訓読 poetry kundoku'}:r),...V2100_POEMS.map(p=>({key:'poem:'+p.id,id:'classical-poetry',kind:'tool',z:p.z,j:p.j,zdesc:p.author,jdesc:p.authorJ,hay:[p.z,p.t,p.j,p.reading,p.author,p.authorJ,p.authorReading,...p.original,...p.traditional,...p.pinyin].join(' ')}))];};
const v2100Show=showEntry;showEntry=function(r){if(r.key.startsWith('poem:')){v2100Selected=r.key.slice(5);v2100Filter='all';v2100Query='';v2100Recite=false;navigate('classical-poetry');return;}return v2100Show(r);};
function v2100Home(){
 const links=$('home-links'),categories=links.querySelector('.d2-quick-grid');if(categories){for(const a of [...categories.children].slice(4))a.remove();for(const [route,icon,label] of [['language-learning','words',v1700L('language')],['apps','apps',v2100L('apps')]]){const a=v15A(route,'');a.className='d2-quick-link '+icon;a.append(d2Icon(icon),el('span','',label));categories.append(a);}}
 links.querySelector('.v141-tools-bar')?.remove();
 const root=$('ds-quick-slot');if(!root)return;const title=el('div','ds-section-title');title.append(el('h2','',v2100L('quick')),v15A('tools',v172L(['全部工具 →','すべてのツール →','All tools →','모든 도구 →','Tất cả →','ကိရိယာအားလုံး →'])));
 const grid=el('div','ds-quick-grid v2100-quick-grid');
 const entries=[['compare',v15A('service-compare',v1900L('service-compare'))],['work',ls13ToolLink('work',v172L(['兼职工时','バイト時間管理','Work hours','근무시간','Giờ làm','အလုပ်ချိန်']))],['name',ls13ToolLink('name',v172L(['中文姓名读音','中国語氏名の読み方','Chinese name readings','중국 이름 읽기','Đọc tên Trung Quốc','တရုတ်နာမည် ဖတ်ပုံ']))],['era',v141DirectTool('era')],['han',v141DirectTool('kana',v2100L('kana'))],['check',v141DirectTool('postal')],['era',v141DirectTool('calendar')],['han',v141DirectTool('forms')],['check',v141DirectTool('renewal')],['han',v15A('classical-poetry',v2100L('poetry'))],['check',v15A('support-4',v172L(['材料清单','書類チェック','Checklist','서류 체크','Danh sách giấy tờ','စာရွက်စာတမ်း စာရင်း']))],['han',v15A('width-tools',v172L(['全半角转换','全角・半角変換','Width converter','전각·반각 변환','Đổi độ rộng','စာလုံးအကျယ် ပြောင်းရန်']))]];
 for(const [icon,a] of entries){const label=a.textContent;a.className='ds-quick-tile';a.replaceChildren(dsIcon(icon),el('span','',label));grid.append(a);}root.replaceChildren(title,grid);const categoryBox=links.querySelector('.d2-quick');if(categoryBox&&root.nextElementSibling!==categoryBox){} // retain existing main layout
}
const v2100Chrome=renderReleaseChrome;renderReleaseChrome=function(){v2100Chrome();if(page==='home')v2100Home();if(activeLocale()==='zh-Hant')translateTraditionalDOM($('main'));};
