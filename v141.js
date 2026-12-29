/* v1.4.1 — compact directory, direct tools and ranked local search */
'use strict';
const V141_TOOLS=[['kana','假名 转换 平假名 片假名 文章 注音 振假名 ふりがな 振り仮名 ルビ 読み方 kana hiragana katakana furigana ruby'],['era','年号 和历 西历 令和 平成 年代 era'],['calendar','日历 假日 祝日 calendar holiday'],['postal','邮编 邮政编码 郵便番号 postcode zip address'],['forms','简繁 日文汉字 字形 异体字 simplified traditional kanji'],['renewal','在留期限 签证 到期 更新 residence expiry']];
const V141_ALIASES=[['打工','兼职','アルバイト','バイト','part-time'],['续签','签证更新','在留更新','在留期間更新','visa renewal'],['邮编','邮政编码','郵便番号','postal code','postcode'],['报警','警察','110','police'],['急救','救护车','救急車','119','ambulance'],['年号','和历','和暦','元号','era'],['租房','住房','賃貸','部屋探し','rent'],['医院','病院','看病','hospital'],['找工作','就业','求职','就職','job search'],['工时','勤務時間','労働時間','working hours']];
function v141Norm(s){return traditional(searchNorm(s||'')).normalize('NFKC').replace(/[\u3000\s]+/g,' ').trim();}
function v141Terms(q){return v141Norm(q).split(/[\s,，、]+/).filter(Boolean);}
function v141Options(term){const g=V141_ALIASES.find(g=>g.some(x=>v141Norm(x)===term));return g?g.map(v141Norm):[term];}
function v141Matches(q,hay){const h=v141Norm(hay);return v141Terms(q).every(t=>v141Options(t).some(a=>h.includes(a)));}
function v141Score(q,title,hay){const t=v141Norm(title),n=v141Norm(q),h=v141Norm(hay);return (t===n?100:t.startsWith(n)?40:t.includes(n)?25:0)+v141Terms(q).reduce((s,x)=>s+(t.includes(x)?12:v141Options(x).some(a=>t.includes(a))?7:h.includes(x)?2:0),0);}
const v141OldIndex=portalIndex;portalIndex=function(){const rows=v141OldIndex(),seen=new Set();return [...rows,...V141_TOOLS.map(([id,hay])=>({key:'tool:extra-'+id,id:'extra-'+id,kind:'tool',z:LS13_UI[id][0],j:LS13_UI[id][1],zdesc:LS13_UI[id][2],jdesc:LS13_UI[id][2],hay:[...LS13_UI[id],hay].join(' ')}))].filter(r=>!seen.has(r.key)&&seen.add(r.key));};
const v141OldShow=showEntry;showEntry=function(r){if(r.kind==='tool'&&r.id.startsWith('extra-')){navigate('extra-tools-'+r.id.slice(6));return;}return v141OldShow(r);};
searchResults=function(q,filter='all'){if(!v141Terms(q).length)return [];return portalIndex().map(r=>{const title=[r.z,r.j,cleanRuby(r.ruby||''),readingText(r.ruby||'')].join(' '),hay=[title,r.hay,cleanRuby(r.hay||''),readingText(r.hay||'')].join(' ');return {r,title,hay,score:Math.max(v141Score(q,r.z,hay),v141Score(q,r.j,hay),v141Score(q,title,hay))};}).filter(x=>(filter==='all'||x.r.kind===filter)&&v141Matches(q,x.hay)).sort((a,b)=>b.score-a.score).map(x=>x.r);};
function v141DirectTool(id,label){const a=el('a','v141-tool-link',label||ls13T(id));a.href='#extra-tools-'+id;return a;}
function v141ToolsBar(){const s=el('section','v141-tools-bar');const h=el('div','ls13-hub-title');h.append(el('h2','',ls13Label('生活小工具','生活便利ツール','Everyday tools')),ls13RouteLink('extra-tools',ls13Label('全部工具','すべてのツール','All tools')+' →'));const g=el('div','v141-tool-links');for(const [id] of V141_TOOLS)g.append(v141DirectTool(id));g.append(ls13ToolLink('han',ls13Label('汉字古今中外','漢字音比較','Han readings')),ls13ToolLink('name',ls13Label('中文姓名读音','中国語氏名の読み方','Name readings')),ls13ToolLink('work',ls13Label('兼职工时','バイト時間','Work hours')),ls13RouteLink('support-1',ls13T('emergency')));s.append(h,g);return s;}
const V141_CORE=['visa','work','housing','study','bank','medical','transport','shopping','ai','online-tools','academic','language'];
// A category is a direct destination. Its adjacent button previews four sites in place.
// Dismiss a floating preview on outside interaction. On phones the list is
// in normal flow, so closing on pointerdown would move the next tap target.
function dismissFrontPreview(event){
 const panel=document.getElementById('home-links')?.querySelector('.v141-resource-preview:not([hidden])');
 if(panel&&!panel.parentElement.contains(event.target)&&getComputedStyle(panel).position==='absolute'){
  panel.parentElement.querySelector('.front-toggle').click();
 }
}
function v141DirectoryOverview(){
 document.addEventListener('pointerdown',dismissFrontPreview,true);
 document.addEventListener('focusin',dismissFrontPreview);
 const hub=el('section','ls13-home-hub v141-hub');
 const head=el('div','ls13-hub-title');
 head.append(el('h2','',ls13T('title')),ls13RouteLink('apps',ls13T('all')+' →'));
 const rows=ls13Rows(),grid=el('div','v141-core-grid');
 const previewLabel=v172L(['预览网站','サイトをプレビュー','Preview sites','사이트 미리보기','Xem trước trang web','ဝဘ်ဆိုက်များ ကြည့်ရန်']);
 const moreLabel=v172L(['其他分类','その他の分類','Other categories','기타 분류','Danh mục khác','အခြားအမျိုးအစားများ']);
 const counts=new Map();
 for(const row of rows)counts.set(row.cat,(counts.get(row.cat)||0)+1);
 let activePreview=null;
 const symbols={visa:'card',work:'work',housing:'home',study:'study',bank:'wallet',medical:'health',
  transport:'train',shopping:'bag',ai:'spark','online-tools':'screen',academic:'book',language:'support'};
 for(const id of V141_CORE){
  const card=el('article','v141-core-card'),name=ls13GroupName(id);
  // Keep the raw label adjacent to the count so the ruby renderer can group the full phrase.
  const title=el('a','v141-category-title',name);
  title.href='#apps-'+id;
  title.append(el('small','',String(counts.get(id)||0)));
  const toggle=el('button','front-toggle');
  toggle.type='button';toggle.setAttribute('aria-label',previewLabel+' · '+name);
  const links=el('div','v141-resource-preview');
  links.id='front-links-'+id;links.hidden=true;
  toggle.setAttribute('aria-controls',links.id);toggle.setAttribute('aria-expanded','false');
  links.setAttribute('role','group');
  links.setAttribute('aria-label',name);
  const close=()=>{
   links.hidden=true;
   toggle.setAttribute('aria-expanded','false');
   activePreview=null;
  };
  toggle.onclick=()=>{
   if(!links.hidden)return close();
   if(activePreview)activePreview();
   links.hidden=false;
   toggle.setAttribute('aria-expanded','true');
   activePreview=close;
   toggle.focus({preventScroll:true});
   // Reveal the links above the mobile dock, keeping their trigger in view.
   links.scrollIntoView({block:'nearest',behavior:'instant'});
  };
  const escape=e=>{
   if(e.key!=='Escape'||links.hidden)return;
   e.stopPropagation();
   close();
   toggle.focus();
  };
  card.addEventListener('keydown',escape);
  for(const row of rows.filter(r=>r.cat===id).slice(0,4)){
   const a=link(row.url,row.name,'v141-preview-link');
   a.title=ls13Desc(row);links.append(a);
  }
  card.append(title,toggle,V27.icon(symbols[id]),links);grid.append(card);
 }
 const more=el('details','front-other'),tiles=el('div','v141-other-grid');
 const groups=LS13_GROUPS.filter(g=>!V141_CORE.includes(g[0]));
 for(const [id] of groups){
  const a=el('a','v141-small-category',ls13GroupName(id));
  a.href='#apps-'+id;
  a.append(el('small','',String(counts.get(id)||0)));tiles.append(a);
 }
 const summary=el('summary','v141-other-title');
 const action=el('span','');
 const sync=()=>{action.textContent=more.open
  ?v172L(['收起','閉じる','Collapse','접기','Thu gọn','ခေါက်ရန်'])
  :v172L(['展开','開く','Expand','펼치기','Mở rộng','ချဲ့ရန်']);};
 sync();more.addEventListener('toggle',sync);
 summary.append(document.createTextNode(moreLabel),el('span','category-count',String(groups.length)),action);
 more.append(summary,tiles);
 hub.append(head,grid,more);return hub;
}
ls13Hub=v141DirectoryOverview;
const v141OldTabs=ls13ToolTab;ls13ToolTab=function(){v141OldTabs();const tabs=$('tools-tabs');if(!tabs||tabs.hidden)return;let bar=$('v141-direct-tools');if(bar)bar.remove();bar=el('div','v141-tool-links');bar.id='v141-direct-tools';for(const [id] of V141_TOOLS)bar.append(v141DirectTool(id));bar.append(ls13RouteLink('support-1',ls13T('emergency')));tabs.after(bar);};
const v141OldDirectory=ls13Directory;ls13Directory=function(){v141OldDirectory();const root=$('ls13-directory');if(!root||page!=='apps')return;root.classList.add('v141-directory');};
// Local, independently written emergency instructions, with official provider links.
const V141_HELP=[['#7119','救急安心センター','是否需要救护车或立即就医的咨询；实施地区和时间不同。','救急車や受診の判断に迷う時。実施地域・時間を確認。','Medical triage; check local coverage and hours.','https://www.fdma.go.jp/mission/enrichment/appropriate/appropriate007.html'],['#8000','子ども医療電話相談','儿童夜间或节假日生病时的医疗咨询；时间因地区而异。','子どもの急病相談。地域により時間が異なる。','Child medical advice; hours vary.','https://kakarikata.mhlw.go.jp/kakaritsuke/8000.html'],['#9110','警察相談','非紧急治安、骚扰或诈骗咨询。','緊急でない警察相談。','Non-emergency police consultation.','https://www.npa.go.jp/goiken_notes.html']];
const v141OldSupport=renderSupport;renderSupport=function(){v141OldSupport();if(page!=='support-1')return;const root=$('support-page'),block=el('section','support-section v141-emergency-extra');block.append(el('h2','',ls13Label('非紧急咨询','緊急ではない相談','Non-emergency advice')));const grid=el('div','v141-help-grid');for(const [n,name,z,j,e,url] of V141_HELP){const c=el('article','v141-help-card');const call=el('a','v141-phone',n);call.href='tel:'+encodeURIComponent(n);c.append(call,el('strong','',name),el('p','',ls13Label(z,j,e)),link(url,ls13Label('官方说明','公式案内','Official information')+' ↗','guide-link'));grid.append(c);}block.append(grid);const embassy=el('div','v141-help-card');embassy.append(el('h3','',ls13Label('领事保护与使领馆','領事保護・大使館','Consular assistance')),el('p','',ls13Label('遇到证件遗失、事故等问题，可在确保安全并报警后联系所属国使领馆。中国公民可从中国驻日使馆的联络方式页面查找管辖领区及联系方式。','安全確保・通報の後、旅券紛失等は自国の在外公館へ。中国公民は駐日中国大使館の連絡先で管轄を確認。','After securing safety and reporting an emergency, contact your own consulate for passport loss or consular assistance. Chinese nationals can check the official directory.')),link('https://jp.china-embassy.gov.cn/lsfw_0/lxfs/',ls13Label('中国驻日本大使馆 · 联络方式 ↗','駐日中国大使館・連絡先 ↗','Chinese Embassy in Japan · contacts ↗'),'guide-link'),ls13RouteLink('support-2'));const consular=el('div','v141-consular-grid');for(const [z,j,e,n] of [['驻日大使馆（东京）','駐日中国大使館（東京）','Embassy (Tokyo)','03-6450-2195'],['驻大阪总领馆','大阪総領事館','Osaka','06-6445-9427'],['驻札幌总领馆','札幌総領事館','Sapporo','011-513-5335'],['驻福冈总领馆','福岡総領事館','Fukuoka','092-753-6483'],['驻长崎总领馆','長崎総領事館','Nagasaki','095-865-9461'],['驻名古屋总领馆','名古屋総領事館','Nagoya','052-932-1036'],['驻新潟总领馆','新潟総領事館','Niigata','025-228-8888']]){const c=el('div','v141-consular-row');const a=el('a','',n);a.href='tel:'+n.replaceAll('-','');c.append(el('span','',ls13Label(z,j,e)),a);consular.append(c);}embassy.append(consular,el('p','muted',ls13Label('以上为领事保护与协助专线（日本境内拨号）；2026-11-17 官方公告，请按领区选择。','領事保護・協力窓口（日本国内から）。2026-11-17 公式情報。管轄を確認。','Consular protection lines (dialling from Japan); official notice 2026-11-17. Check jurisdiction.')),link('https://jp.china-embassy.gov.cn/zytz_0/202611/t20261117_12060710.htm',ls13Label('官方号码来源','公式電話番号の出典','Official source for telephone numbers')+' ↗','guide-link'));block.append(embassy);const scripts=el('div','v141-help-card');scripts.append(el('h3','',ls13Label('报警或呼叫救护车时怎么说','通報時に伝えること','What to say when calling')));for(const [ja,z,en] of [['救急です。救急車をお願いします。','是急救，请派救护车。','Medical emergency. Please send an ambulance.'],['火事です。','着火了。','There is a fire.'],['場所は＿＿です。','地点是＿＿。','The location is __.'],['けが人がいます。','有人受伤。','Someone is injured.'],['中国語の通訳をお願いします。','请安排中文翻译（是否可用取决于当地）。','Please arrange a Chinese interpreter, if available.']]){const r=el('p','v141-phrase');const a=el('strong','',ja);a.lang='ja';r.append(a,el('span','muted',ls13Label(z,ja,en)));scripts.append(r);}scripts.append(el('p','tool-note',ls13Label('先说明地点、发生了什么、是否有人受伤，按接线员指示行动。生命危险请拨119；正在发生的犯罪或事故请拨110。','場所・状況・けが人の有無を伝え、指示に従う。命の危険は119、事件・事故は110。','State location, incident and injuries; follow the dispatcher. Life-threatening medical emergencies: 119; urgent police: 110.')));block.append(scripts);root.append(block);};
const v141OldChrome=renderReleaseChrome;renderReleaseChrome=function(){v141OldChrome();if(page==='home'){const root=$('home-links');root.querySelector('.v141-tools-bar')?.remove();const quick=root.querySelector('.d2-quick');if(quick)quick.after(v141ToolsBar());}if(page==='tools')ls13ToolTab();else $('v141-direct-tools')?.remove();if(page==='extra-tools'){const root=$('extra-tools-page');const top=el('nav','v141-tool-links');for(const [id] of V141_TOOLS)top.append(v141DirectTool(id));root.querySelector('.ls13-tool-grid')?.before(top);}if(activeLocale()==='zh-Hant')translateTraditionalDOM(document.body);};
