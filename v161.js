'use strict';
/* v1.6.1: tidy navigation and use verified local readings only. */
const v161Text=(z,j,e)=>ls13Label(z,j,e);
const V161_PRIMARY=[['budget','生活费计算器','生活費計算','Living costs'],['rent','租房初期费用','賃貸初期費用','Rental costs'],['work','兼职工时','勤務時間','Work hours'],['deadline','手续期限','手続き期限','Deadlines'],['han','汉字古今中外','漢字音比較','Han readings'],['name','中文姓名读音','中国語氏名の読み方','Name readings'],['wifi','免费 Wi-Fi 查询','無料Wi-Fi検索','Find free Wi-Fi']];
const V161_GROUPS=[['计算与管理','計算・管理','Calculations & planning'],['文字、日期与地址','文字・日付・住所','Text, dates & addresses'],['生活服务','生活サービス','Local services']];
function v161ToolNav(){
 const nav=el('nav','v161-tool-nav');nav.setAttribute('aria-label',v161Text('生活实用工具','生活便利ツール','Everyday life tools'));
 const route=location.hash.slice(1);const active=page==='tools'?toolState.tab:route;
 const glyphs={
   wifi:'wifi',budget:'wallet',rent:'home',work:'work',deadline:'clock','tax-tools':'office','money-tools':'card',
   han:'book',name:'family','extra-tools-kana':'sound','extra-tools-era':'clock','extra-tools-calendar':'schedule',
   'extra-tools-postal':'search','extra-tools-forms':'book','extra-tools-renewal':'card',
   'address-tools':'city','date-tools':'schedule','width-tools':'screen','document-tools':'guides',
   'waste-tools':'waste','support-1':'health'
 };
 const group=(i,items)=>{
   const box=el('div','v161-tool-group'),h=el('h3','',v161Text(...V161_GROUPS[i])),g=el('div','v161-tool-grid');
   for(const [id,a] of items){
     a.className='v161-tool-entry';
     if(id===active)a.setAttribute('aria-current','page');
     const label=el('span');
     label.append(...a.childNodes);
     a.append(V27.icon(glyphs[id]||'guides'),label);
     g.append(a);
   }
   box.append(h,g);nav.append(box);
 };;
 const p=V161_PRIMARY.map(([id,z,j,e])=>[id,ls13ToolLink(id,id==='wifi'?Wifi.title():v161Text(z,j,e))]);
 const extra=V141_TOOLS.map(([id])=>['extra-tools-'+id,v141DirectTool(id)]);
 const destinations=(...ids)=>ids.map(id=>{
  const [,z,j,e]=V15_ROUTES.find(r=>r[0]===id);
  return [id,v15A(id,id==='waste-tools'?WasteCalendar.title():v161Text(z,j,e))];
 });
 group(0,[...p.slice(0,4),...destinations('tax-tools','money-tools')]);
 group(1,[...p.slice(4,6),...extra,...destinations('address-tools','date-tools','width-tools')]);
 group(2,[p[6],...destinations('document-tools','waste-tools'),['support-1',ls13RouteLink('support-1',ls13T('emergency'))]]);
 const fold=v111Fold(nav.children,V111_LABEL.tools(),['tools','extra-tools'].includes(route),'v111-tool-fold');
 SiteUI.toolFilter(fold);
 return nav;
}
// Replace old double row of links with a common directory. Existing hashes and tool tab handlers stay valid.
function v161PaintTools(){
 // The dictionary shares its host with calculators but has its own navigation.
 if(page==='words')$('life-tools')?.querySelector('.v161-tool-nav')?.remove();
 if(page==='tools'){
  const root=$('life-tools'),tabs=$('tools-tabs');if(!root||!tabs)return;
  root.querySelector('.v161-tool-nav')?.remove();$('v141-direct-tools')?.remove();tabs.hidden=true;
  const title=$('tools-title');title.textContent=ls13L(['生活实用工具','生活便利ツール','Everyday life tools','생활 도구','Công cụ sinh hoạt','နေ့စဉ်သုံး ကိရိယာများ']);
  const h=$('page-heading').querySelector('h1');if(h)h.textContent=title.textContent;
  tabs.after(v161ToolNav());root.querySelector('.v15-hub')?.remove();
 }else if(page==='extra-tools'){
  const root=$('extra-tools-page');root.querySelector('.v141-tool-links')?.remove();root.querySelector('.v161-tool-nav')?.remove();
  const h=root.querySelector('h1');if(h)h.textContent=v161Text('生活实用工具','生活便利ツール','Everyday life tools');
  root.querySelector('.ls13-tool-grid')?.before(v161ToolNav());
  const selected=location.hash.match(/^#extra-tools-(kana|era|calendar|postal|forms|renewal)$/)?.[1];
  // Legacy #extra-tools shows all six; deep links show one focused tool, with the same direct directory.
  for(const panel of root.querySelectorAll('.ls13-tool'))panel.hidden=!!selected&&panel.id!=='ls13-tool-'+selected;
  root.querySelector('.ls13-tool-grid')?.classList.toggle('v161-single',!!selected);
 }else if(['money-tools','date-tools','address-tools','document-tools','waste-tools'].includes(page)){
  const root=$('v15-page');root.querySelector('.v161-tool-nav')?.remove();const heading=root.querySelector('h1');heading?.after(v161ToolNav());
 }
}
function v161DisasterLink(){const a=el('a','v161-disaster-link',v161Text('防灾准备清单','防災準備チェック','Preparedness checklist'));a.href='#my-life-safety';return a;}
function v161Related(targets){const box=el('section','v161-related');box.append(el('h3','',v161Text('相关生活支援','関連する生活サポート','Related support')));const g=el('div','v161-related-links');for(const [id,label] of targets){const a=id==='disaster'?v161DisasterLink():ls13RouteLink(id==='weather'?'apps':id,label);if(id==='weather')a.onclick=e=>{e.preventDefault();ls13SetCat('weather');};g.append(a);}box.append(SiteUI.jumpList(g));return box;}
const v161Support=renderSupport;renderSupport=function(){v161Support();if(['support-0','support-1','support-2'].includes(page))$('support-page').append(v161Related([['disaster'],['support-1',supportT(3)],['support-0',supportT(2)],['support-2',supportT(4)]].filter(([id])=>id!==page)));};
function v161Connect(){
 const home=$('home-links');if(page==='home'){
 const help=home.querySelector('.d2-help'),support=home.querySelector('.support-home');if(help&&support)support.after(help);
 const old=home.querySelector('.v141-tools-bar .ls13-hub-title a');if(old)old.href='#tools';
 // Add a direct preparedness entry to the support area, instead of another duplicate card.
 if(support){const g=support.querySelector('.support-home-grid');if(g&&!g.querySelector('.v161-disaster-link')){const a=v161DisasterLink();a.classList.add('support-card');a.prepend(Folio.mark('safety'));a.append(el('span','support-arrow','→'));g.append(a);}}
 }
 if(page==='guide'||page==='planner'){
 const card=document.querySelector('[data-task="disaster"] .task-detail');if(card&&!card.querySelector('.v161-related'))card.append(v161Related([['disaster'],['support-1',supportT(3)],['support-0',supportT(2)],['support-2',supportT(4)],['weather',v161Text('实用资源与防灾 App','リソース・防災アプリ','Resources & disaster apps')]]));
 }
 if(page==='apps'||page==='my-life'){const root=page==='apps'?$('life-apps'):$('v15-page');if(!root.querySelector('.v161-related'))root.append(v161Related([['disaster'],['support-1',supportT(3)],['support-0',supportT(2)]]));}
}
// Homepage and guide life-assistant CTA: one prominent action, not a duplicate tile.
const v161Hub=v15Hub;v15Hub=function(){const s=v161Hub();const a=s.querySelector('.v15-hub-head a');a.classList.add('v161-life-cta');a.replaceChildren(dsIcon('name'),el('span','',v161Text('进入我的日本生活','マイ生活管理を開く','Open My life')),el('span','v161-cta-arrow','→'));s.querySelector('.v15-hub-grid a[href="#my-life"]')?.remove();return s;};
// Local glossary: reuse reviewed readings, discard conflicting readings, prefer whole terms.
const V161_CURATED={
 '防災':'ぼうさい','避難所':'ひなんじょ','避難場所':'ひなんばしょ','避難情報':'ひなんじょうほう','緊急地震速報':'きんきゅうじしんそくほう','地震':'じしん','津波':'つなみ','台風':'たいふう','火災':'かさい','火事':'かじ','大雨':'おおあめ','非常持出袋':'ひじょうもちだしぶくろ','ハザードマップ':'はざーどまっぷ','緊急連絡':'きんきゅうれんらく','緊急連絡先':'きんきゅうれんらくさき','救急車':'きゅうきゅうしゃ','救急':'きゅうきゅう','警察':'けいさつ','消防':'しょうぼう','通訳':'つうやく','中国語':'ちゅうごくご','日本語':'にほんご','住所':'じゅうしょ','場所':'ばしょ','証明書':'しょうめいしょ','修了見込証明書':'しゅうりょうみこみしょうめいしょ','修了見込み証明書':'しゅうりょうみこみしょうめいしょ','発行':'はっこう','受取':'うけとり','勤務時間':'きんむじかん','勤務先':'きんむさき','給与明細':'きゅうよめいさい','実働時間':'じつどうじかん','資格外活動許可':'しかくがいかつどうきょか','生活費':'せいかつひ','初期費用':'しょきひよう','生活支援':'せいかつしえん','生活相談':'せいかつそうだん','相談窓口':'そうだんまどぐち','郵便番号':'ゆうびんばんごう','元号':'げんごう','和暦':'われき','西暦':'せいれき','手続き':'てつづき','必要書類':'ひつようしょるい','提出':'ていしゅつ','確認':'かくにん','申請':'しんせい','更新':'こうしん','変更':'へんこう','在留期限':'ざいりゅうきげん','地域':'ちいき','自治体':'じちたい','市区町村':'しくちょうそん','都道府県':'とどうふけん','公式情報':'こうしきじょうほう','生活情報':'せいかつじょうほう','就学':'しゅうがく','入学':'にゅうがく','卒業':'そつぎょう','転校':'てんこう','保育所':'ほいくしょ','幼稚園':'ようちえん','放課後児童クラブ':'ほうかごじどうくらぶ','学童保育':'がくどうほいく','教育委員会':'きょういくいいんかい','国民健康保険':'こくみんけんこうほけん','学生納付特例':'がくせいのうふとくれい','医療':'いりょう','病院':'びょういん','受診':'じゅしん','薬局':'やっきょく','住民票':'じゅうみんひょう','銀行口座':'ぎんこうこうざ','賃貸契約':'ちんたいけいやく','原状回復':'げんじょうかいふく','管理会社':'かんりがいしゃ','解約':'かいやく','引越し':'ひっこし','ごみ分別':'ごみぶんべつ','回収':'かいしゅう','多言語':'たげんご','検索':'けんさく','生活':'せいかつ','期限':'きげん','日付':'ひづけ','期間':'きかん','漢字':'かんじ','音読み':'おんよみ','氏名':'しめい','読み方':'よみかた','平仮名':'ひらがな','片仮名':'かたかな','日常':'にちじょう','情報':'じょうほう','実用':'じつよう','学習':'がくしゅう','仕事':'しごと','留学':'りゅうがく','留学生':'りゅうがくせい','材料':'ざいりょう','準備':'じゅんび','費用':'ひよう','手順':'てじゅん','注意事項':'ちゅういじこう','関連':'かんれん','公式':'こうしき','資料':'しりょう','書類':'しょるい','給与':'きゅうよ','時給':'じきゅう','深夜':'しんや','休日':'きゅうじつ','相談':'そうだん','連絡':'れんらく','健康':'けんこう','保険':'ほけん','住所変更':'じゅうしょへんこう','郵送':'ゆうそう','宛名':'あてな','振込':'ふりこみ','振り込み':'ふりこみ','欠席':'けっせき','出席':'しゅっせき','成績':'せいせき','面接':'めんせつ','応募':'おうぼ','連絡先':'れんらくさき','担当者':'たんとうしゃ','学校':'がっこう','大学院':'だいがくいん','大学':'だいがく','お願い':'おねがい','必要':'ひつよう','利用':'りよう','登録':'とうろく','入力':'にゅうりょく','保存':'ほぞん','選択':'せんたく','表示':'ひょうじ','計算':'けいさん','比較':'ひかく','変換':'へんかん','生活用語':'せいかつようご','文例':'ぶんれい','日本生活':'にほんせいかつ'
};
let v161ReadingMap=null,v161ReadingRegex=null;
function v161BuildReadings(){if(v161ReadingMap)return;const map=new Map(),conflicts=new Set();const add=(key,value)=>{if(typeof key!=='string'||typeof value!=='string'||!/[\u3400-\u9fff]/.test(key)||key.length<2||!/^[ぁ-ゖァ-ヺー]+$/.test(value))return;value=value.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));if(map.has(key)&&map.get(key)!==value)conflicts.add(key);else map.set(key,value);};for(const [,word,kana] of LIFE_WORDS)add(word,kana);for(const [k,v] of Object.entries(RC_READINGS))add(k,v);for(const g of Object.values(GUIDE))for(const text of [g.ruby,g.phraseRuby])for(const m of String(text||'').matchAll(/\[([^\]/]+)\/([^\]]+)\]/g))add(m[1],m[2]);for(const lines of Object.values(EXTRA_PHRASES))for(const [s] of lines)for(const m of s.matchAll(/\[([^\]/]+)\/([^\]]+)\]/g))add(m[1],m[2]);for(const [, , , , ,lines] of SCENES)for(const [,s] of lines)for(const m of s.matchAll(/\[([^\]/]+)\/([^\]]+)\]/g))add(m[1],m[2]);for(const key of conflicts)map.delete(key);for(const [k,v] of Object.entries(V161_CURATED))add(k,v);v161ReadingMap=map;v161ReadingRegex=new RegExp([...map.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');}
function v161Ruby(root=document.querySelector('main')){
 if(!root)return;if(state.reading==='off'){for(const ruby of root.querySelectorAll('ruby[data-v161-ruby]'))ruby.replaceWith(document.createTextNode(ruby.firstChild.textContent));return;}
 v161BuildReadings();const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];let n;while(n=walker.nextNode()){const p=n.parentElement;if(!p||!n.nodeValue||!/[\u3400-\u9fff]/.test(n.nodeValue)||p.closest('[hidden],ruby,rt,rp,script,style,textarea,input,select,option,code,pre,svg,[data-han-value],.han-root,.han-card,.han-batch-card,.han-result,.ls13-result,.word-card strong,.translation,.v15-metrics,.v15-todo,.v15-task'))continue;const lang=p.closest('[lang]')?.lang;const japanese=lang?lang==='ja'||lang.startsWith('ja-'):activeLocale()==='ja';if(japanese)nodes.push(n);}
 for(const node of nodes){const text=node.nodeValue;const matches=[...text.matchAll(v161ReadingRegex)];if(!matches.length)continue;let last=0;const frag=document.createDocumentFragment();for(const m of matches){frag.append(document.createTextNode(text.slice(last,m.index)));const ruby=el('ruby');ruby.lang='ja';ruby.dataset.v161Ruby='true';ruby.append(document.createTextNode(m[0]),el('rt','',state.reading==='kata'?v161ReadingMap.get(m[0]).replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)):v161ReadingMap.get(m[0])));frag.append(ruby);last=m.index+m[0].length;}frag.append(document.createTextNode(text.slice(last)));node.replaceWith(frag);}
}
let v161Observer=null,v161Pending=false;function v161Schedule(){if(v161Pending||state.reading==='off')return;v161Pending=true;requestAnimationFrame(()=>{v161Pending=false;v161Ruby();});}
const v161OldChrome=renderReleaseChrome;renderReleaseChrome=function(){v161OldChrome();v161PaintTools();v161Connect();if(activeLocale()==='zh-Hant')translateTraditionalDOM(document.body);v161Ruby();if(!v161Observer){v161Observer=new MutationObserver(v161Schedule);v161Observer.observe($('main'),{childList:true,subtree:true,characterData:true});}};
