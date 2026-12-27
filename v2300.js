'use strict';
// Compulsory education library: metadata and lawful external reading, no copied textbooks.
const V2300_TITLE=['中国教科书在线阅读图书馆','中国教科書オンラインライブラリー','Chinese textbook library','중국 교과서 온라인 도서관','Thư viện sách giáo khoa Trung Quốc','တရုတ် ကျောင်းသုံးစာအုပ် စာကြည့်တိုက်'];
const v2300L=(z,j,e)=>v15T(z,j,e);
V15_ROUTES.push(['textbook-library',...V2300_TITLE.slice(0,3)]);
V1700_TX.textbooks=V2300_TITLE;
V1700_LANG.push(['textbook-library','textbooks','words']);
const V2300_GRADES=['','一','二','三','四','五','六','七','八','九'];
const v2300SubjectNames=k=>V2300_TEXTBOOKS.subjects[k]||V2300_TEXTBOOKS.seriesSubjects[k];
const v2300Subject=k=>v2300L(...v2300SubjectNames(k));
const v2300Grade=g=>v2300L(V2300_GRADES[g]+'年级','第'+g+'学年','Grade '+g);
const v2300Scheme=k=>k==='54'?v2300L('五四学制','5・4制','5+4 system'):v2300L('六三学制','6・3制','6+3 system');
const v2300BookGrade=b=>v2300Grade(b.grade)+' · '+v2300Stage(b.stage);
const v2300Term=t=>({upper:v2300L('上册','上巻','First volume'),lower:v2300L('下册','下巻','Second volume'),full:v2300L('全一册 / 专题','通年・テーマ教材','Full year / topic')})[t];
const v2300Stage=s=>s==='both'?v2300L('小学及初中','小学校・中学校','Primary and junior high'):s==='primary'?v2300L('小学','小学校','Primary'):v2300L('初中','中学校','Junior high');
const v2300Search=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const v2300BookHay=b=>[b.title,b.extra,b.grade+'年级',V2300_GRADES[b.grade]+'年级',v2300BookGrade(b),v2300Scheme(b.scheme),b.scheme==='54'?'五四 5+4':'六三 6+3',v2300Term(b.term),v2300Stage(b.stage),...v25Books().subjects[b.subject],v25Books().publishers[b.publisher],b.publisher==='pep'?'人教版 PEP':b.publisher==='bnu'?'北师大版 BNU':'',b.year].join(' ');
let v2300VolumeFocus='',v2300ShelfFocus=false;
let v2300Filters={scheme:'all',stage:'all',grade:'all',term:'all',subject:'all',publisher:'all',reader:false,query:'',saved:false},v2300Page=0,v2300Focus='';
function v2300External(url,label){const a=link(url,label+' ↗','guide-link');a.target='_blank';a.rel='noopener noreferrer';return a;}
function v2300Matches(b,f,saved){return (f.scheme==='all'||b.scheme===f.scheme)&&(!f.reader||!!b.reader||v2310ReadingCandidates(b).length>0)&&(f.stage==='all'||b.stage===f.stage)&&(f.grade==='all'||String(b.grade)===f.grade)&&(f.term==='all'||b.term===f.term)&&(f.subject==='all'||b.subject===f.subject)&&(f.publisher==='all'||b.publisher===f.publisher)&&(!f.saved||saved.includes('textbook:'+b.id))&&(!f.query||f.query.trim().split(/\s+/u).every(term=>v2300Search(v2300BookHay(b)).includes(v2300Search(term))));}

/* Private local PDF viewer plus explicitly licensed, same-origin PDF copies. */
let v2300DisposePdf=()=>{};
let v2300PdfModule=null;
// Version-specific hosted reading progress only: no local file names or PDF bytes are stored.
const V2300_PDF_PROGRESS='lsj-open-pdf-progress-v1';
function v2300PdfProgress(raw){try{if(raw===undefined)raw=JSON.parse(localStorage.getItem(V2300_PDF_PROGRESS)||'{}');return Object.fromEntries(Object.entries(raw||{}).filter(([key,v])=>/^sbc-\d{4}:[a-f0-9]{64}$/.test(key)&&v&&Number.isInteger(v.page)&&v.page>=1&&v.page<=10000&&Number.isFinite(v.updated)));}catch{return {};}}
function v2300SavePdfProgress(key,page){if(!key)return;try{const rows=v2300PdfProgress();if(page===null)delete rows[key];else rows[key]={page,updated:Date.now()};localStorage.setItem(V2300_PDF_PROGRESS,JSON.stringify(Object.fromEntries(Object.entries(rows).sort((a,b)=>b[1].updated-a[1].updated).slice(0,50))));}catch{}}

function v2300LocalReader(root){
 const L=v2300L,section=el('section','v15-panel v2300-local-reader'),file=el('input'),status=el('p','muted'),tools=el('div','v2300-pdf-tools'),viewport=el('div','v2300-pdf-viewport'),pageInput=el('input'),total=el('span','muted'),zoom=el('select'),spread=el('select'),name=el('p','muted'),readText=el('details','v2300-pdf-text'),transcript=el('pre','');
 section.id='v2300-local-reader';file.type='file';file.accept='application/pdf,.pdf';file.id='v2300-pdf-file';file.setAttribute('aria-label',L('选择本地PDF','ローカルPDFを選ぶ','Choose local PDF'));status.id='v2300-pdf-status';status.setAttribute('role','status');viewport.id='v2300-pdf-viewport';viewport.hidden=true;viewport.tabIndex=0;viewport.setAttribute('aria-label',L('PDF阅读区域','PDF閲覧領域','PDF reading area'));
 pageInput.type='number';pageInput.min='1';pageInput.step='1';pageInput.id='v2300-pdf-page';pageInput.setAttribute('aria-label',L('页码','ページ番号','Page number'));total.id='v2300-pdf-total';zoom.id='v2300-pdf-zoom';zoom.setAttribute('aria-label',L('缩放','拡大率','Zoom'));for(const [key,label] of [['fit',L('适应宽度','幅に合わせる','Fit width')],['0.75','75%'],['1','100%'],['1.25','125%'],['1.5','150%'],['2','200%']]){const o=el('option','',label);o.value=key;zoom.append(o);}
 spread.id='v2300-pdf-spread';spread.setAttribute('aria-label',L('阅读布局','閲覧レイアウト','Reading layout'));for(const [v,t] of [['single',L('单页','単ページ','Single page')],['double',L('双页','見開き','Two pages')]]){const o=el('option','',t);o.value=v;spread.append(o);}
 const stride=()=>spread.value==='double'?2:1;
 let doc=null,loading=null,job=null,seq=0,current=1,renderSeq=0,disposed=false,progressKey='',searchSeq=0;
 const btn=(label,id,fn)=>{const b=el('button','secondary',label);b.type='button';b.id=id;b.onclick=fn;return b;};
 const prev=btn(L('上一页','前へ','Previous'),'v2300-pdf-prev',()=>{if(doc&&current>1){current=Math.max(1,current-stride());draw();}}),next=btn(L('下一页','次へ','Next'),'v2300-pdf-next',()=>{if(doc&&current+stride()<=doc.numPages){current+=stride();draw();}}),jump=btn(L('跳页','移動','Go'),'v2300-pdf-jump',()=>{if(doc){current=Math.min(doc.numPages,Math.max(1,Math.trunc(Number(pageInput.value)||1)));draw();}}),close=btn(L('关闭文件','ファイルを閉じる','Close file'),'v2300-pdf-close',()=>reset());
 function sync(){const on=!!doc;extras.hidden=!on;forget.hidden=!progressKey;tools.hidden=!on;viewport.hidden=!on;readText.hidden=!on;close.disabled=!loading&&!doc;close.hidden=!loading&&!doc;prev.disabled=!on||current<=1;next.disabled=!on||current+stride()>doc.numPages;jump.disabled=pageInput.disabled=zoom.disabled=spread.disabled=!on;if(on){pageInput.max=String(doc.numPages);pageInput.value=String(current);total.textContent='/ '+doc.numPages;}}
 function release(){renderSeq++;searchSeq++;progressKey='';outline.replaceChildren();searchResults.replaceChildren();searchStatus.textContent='';searchInput.value='';extras.hidden=true;if(job){job.cancel();job=null;}const old=loading;loading=null;doc=null;if(old)Promise.resolve(old.destroy()).catch(()=>{});viewport.replaceChildren();transcript.textContent='';}
 function reset(){seq++;release();current=1;spread.value='single';file.value='';name.textContent='';status.textContent='';sync();}
 async function draw(){if(!doc||disposed)return;const d=doc,id=++renderSeq,p=current,last=Math.min(d.numPages,p+stride()-1);sync();if(job){job.cancel();job=null;}status.textContent=L('正在渲染…','描画中…','Rendering…');viewport.setAttribute('aria-busy','true');
  try{
   const pages=await Promise.all(Array.from({length:last-p+1},(_,i)=>d.getPage(p+i)));if(id!==renderSeq||disposed)return;
   const units=pages.map(pg=>pg.getViewport({scale:1})),available=Math.max(180,viewport.clientWidth-20-(pages.length-1)*8),fit=Math.min(3,available/units.reduce((n,u)=>n+u.width,0)),canvases=[];
   for(let i=0;i<pages.length;i++){if(id!==renderSeq||disposed)return;const pg=pages[i],unit=units[i];let scale=zoom.value==='fit'?fit:Number(zoom.value);scale=Math.max(.05,Math.min(scale,5000/Math.max(unit.width,unit.height)));const view=pg.getViewport({scale}),ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(12000000/(pages.length*view.width*view.height))),canvas=el('canvas');canvas.width=Math.max(1,Math.floor(view.width*ratio));canvas.height=Math.max(1,Math.floor(view.height*ratio));canvas.style.width=Math.floor(view.width)+'px';canvas.style.height=Math.floor(view.height)+'px';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',L('第'+(p+i)+'页','ページ '+(p+i),'Page '+(p+i)));
    const task=pg.render({canvas,canvasContext:canvas.getContext('2d',{alpha:false}),viewport:view,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});job=task;await task.promise;if(id!==renderSeq||disposed)return;job=null;canvases.push(canvas);
   }
   if(id!==renderSeq||disposed)return;const row=el('div','v2300-pdf-spread-row');row.append(...canvases);viewport.replaceChildren(row);viewport.scrollTop=0;viewport.scrollLeft=0;const label=p===last?String(p):p+'–'+last;status.textContent=L('第 '+label+' 页，共 '+d.numPages+' 页','全'+d.numPages+'ページ中'+label+'ページ','Page '+label+' of '+d.numPages);v2300SavePdfProgress(progressKey,p);if(progressKey)v2300RefreshShelf(root);viewport.setAttribute('aria-busy','false');transcript.textContent='';
   try{const texts=await Promise.all(pages.map(async(pg,i)=>{const t=await pg.getTextContent();const raw=t.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('').trim()||L('本页没有可提取文字（可能是扫描页）。','抽出できるテキストがありません（画像ページなど）。','No extractable text on this page (possibly scanned).');return pages.length>1?L('第'+(p+i)+'页','ページ '+(p+i),'Page '+(p+i))+'\n'+raw:raw;}));if(id===renderSeq&&!disposed)transcript.textContent=texts.join('\n\n');}catch{}
  }catch(e){if(id===renderSeq&&!disposed){console.warn('Local PDF render failed:',e?.name,e?.message);job=null;viewport.setAttribute('aria-busy','false');status.textContent=L('此页无法显示，可尝试其他页。','このページを表示できません。','Cannot render this page.');}}
 }
 async function open(f){const id=++seq;release();current=1;spread.value='single';name.textContent='';sync();if(!f)return;if(f.size>100*1024*1024){status.textContent=L('文件超过100 MB，请选择较小的PDF。','100 MB以下のPDFを選択してください。','Choose a PDF smaller than 100 MB.');return;}status.textContent=L('正在加载本地阅读器…','ローカルビューアーを読み込み中…','Loading local reader…');
  try{const base=new URL('assets/pdf-reader/',document.baseURI);if(!v2300PdfModule)v2300PdfModule=import(new URL('pdf.mjs',base).href).catch(e=>{v2300PdfModule=null;throw e;});const lib=await v2300PdfModule;if(id!==seq||disposed)return;const bytes=new Uint8Array(await f.arrayBuffer());if(id!==seq||disposed)return;lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.mjs',base).href;loading=lib.getDocument({data:bytes,cMapUrl:new URL('cmaps/',base).href,cMapPacked:true,standardFontDataUrl:new URL('standard_fonts/',base).href,wasmUrl:new URL('wasm/',base).href,iccUrl:new URL('iccs/',base).href,isEvalSupported:false,enableXfa:false});sync();const task=loading;const d=await task.promise;if(id!==seq||disposed)return;doc=d;progressKey=f.progressKey||'';current=Math.min(d.numPages,v2300PdfProgress()[progressKey]?.page||1);name.textContent=f.name;sync();draw();loadOutline(d,id);}
  catch(e){if(id===seq&&!disposed){console.warn('Local PDF open failed:',e?.name,e?.message);release();sync();status.textContent=L('无法打开PDF。请检查文件是否损坏、加密或阅读器是否已加载。','PDFを開けません。破損・暗号化・読み込み状況をご確認ください。','Unable to open PDF. Check for damage, encryption or reader availability.');}}
 }
 file.onchange=()=>open(file.files[0]);pageInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();jump.click();}};zoom.onchange=spread.onchange=draw;let timer;const resize=()=>{clearTimeout(timer);if(doc&&zoom.value==='fit')timer=setTimeout(draw,150);};window.addEventListener('resize',resize);v2300DisposePdf=()=>{disposed=true;seq++;clearTimeout(timer);window.removeEventListener('resize',resize);release();};
 const extras=el('details','v2300-pdf-extras'),outline=el('div','v2300-pdf-outline'),searchInput=el('input'),searchStatus=el('p','muted'),searchResults=el('div','v2300-pdf-search-results'),searchTools=el('div','v2300-pdf-tools');
 extras.id='v2300-pdf-extras';extras.append(el('summary','',L('PDF目录与全文检索','PDF目次・全文検索','PDF contents & text search')));outline.id='v2300-pdf-outline';searchInput.type='search';searchInput.id='v2300-pdf-search';searchInput.placeholder=L('搜索PDF文字（非OCR）','PDFテキスト検索（OCRなし）','Search PDF text (no OCR)');searchInput.setAttribute('aria-label',searchInput.placeholder);searchStatus.id='v2300-pdf-search-status';searchStatus.setAttribute('role','status');searchResults.id='v2300-pdf-search-results';
 const find=btn(L('全文搜索','全文検索','Search document'),'v2300-pdf-search-go',()=>searchDocument()),cancel=btn(L('停止搜索','検索中止','Stop search'),'v2300-pdf-search-stop',()=>{searchSeq++;searchStatus.textContent=L('搜索已停止','検索を中止しました','Search stopped');}),forget=btn(L('清除阅读进度','閲覧記録を消去','Clear reading progress'),'v2300-pdf-forget',()=>{v2300SavePdfProgress(progressKey,null);progressKey='';forget.hidden=true;v2300RefreshShelf(root);});
 const full=btn(L('全屏','全画面','Fullscreen'),'v2300-pdf-full',async()=>{try{if(document.fullscreenElement===section)await document.exitFullscreen();else if(section.requestFullscreen)await section.requestFullscreen();}catch{}});
 full.hidden=!section.requestFullscreen;
 const gotoPage=n=>{if(doc){current=Math.min(doc.numPages,Math.max(1,n));draw();viewport.scrollIntoView({block:'nearest'});}};
 async function loadOutline(d,id){
  try{const items=await d.getOutline();if(id!==seq||disposed)return;outline.replaceChildren(el('h3','',L('PDF原始目录','PDFのしおり','PDF outline')));
   if(!items?.length){outline.append(el('p','muted',L('此文件没有内置目录。','このPDFにしおりはありません。','No embedded outline.')));return;}
   const queue=items.map(x=>({x,depth:0}));let count=0;
   while(queue.length&&count<300){const {x,depth}=queue.shift();count++;if(x.items?.length&&depth<8)queue.unshift(...x.items.map(y=>({x:y,depth:depth+1})));if(!x.dest)continue;
    const b=el('button','secondary',String(x.title||'').slice(0,200));b.type='button';b.style.marginInlineStart=Math.min(depth,4)*8+'px';b.onclick=async()=>{try{const dest=typeof x.dest==='string'?await d.getDestination(x.dest):x.dest;if(!dest||doc!==d)return;const index=typeof dest[0]==='number'?dest[0]:await d.getPageIndex(dest[0]);if(doc===d)gotoPage(index+1);}catch{}};outline.append(b);
   }
  }catch{if(id===seq&&!disposed)outline.textContent=L('无法读取目录。','目次を読み込めません。','Unable to load outline.');}
 }
 async function searchDocument(){
  const d=doc,id=++searchSeq,q=v2300Search(searchInput.value);searchResults.replaceChildren();if(!d||!q){searchStatus.textContent=L('请输入搜索词。','検索語を入力してください。','Enter a search term.');return;}
  const max=Math.min(d.numPages,500);let found=0,readable=0,failed=0;
  for(let i=1;i<=max;i++){if(id!==searchSeq||doc!==d||disposed)return;searchStatus.textContent=L('搜索中 ','検索中 ','Searching ')+i+' / '+max;
   try{const pg=await d.getPage(i),t=await pg.getTextContent();if(id!==searchSeq||doc!==d||disposed)return;const raw=t.items.map(x=>x.str||'').join(' ');if(raw.trim())readable++;if(v2300Search(raw).includes(q)){found++;const b=el('button','secondary',L('第'+i+'页','ページ '+i,'Page '+i));b.type='button';b.onclick=()=>gotoPage(i);searchResults.append(b);}}catch{failed++;}
   if(i%8===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
  if(id!==searchSeq||doc!==d||disposed)return;searchStatus.textContent=found+' '+L('个匹配页','ページ一致','matching pages')+' · '+readable+' / '+max+' '+L('页含可检索文字','ページに検索可能なテキスト','pages with searchable text')+(d.numPages>max?L('（仅搜索前500页）','（先頭500ページのみ）',' (first 500 pages only)'):'')+(failed?' · '+failed+' '+L('页读取失败','ページ読み込み失敗','page errors'):'');
 }
 searchInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();searchDocument();}};
 searchTools.append(searchInput,find,cancel);extras.append(outline,el('h3','',L('全文文字搜索','全文テキスト検索','Full-text search')),searchTools,searchStatus,searchResults,forget);
 tools.append(prev,pageInput,total,jump,next,zoom,spread,full);readText.append(el('summary','',L('本页可提取文字','ページの抽出テキスト','Extractable page text')),transcript);
 const upload=el('div','v2310-pdf-upload');upload.append(file,name,close);section.append(el('h2','',L('站内PDF阅读器','サイト内PDFビューアー','In-site PDF reader')),el('p','muted',L('选择你有权使用的本地教材PDF，即可在此翻页、跳页与缩放（最大100 MB）。文件只在本机浏览器处理，不上传或保存；离开此页面后需重新选择。目录中的官方电子教材仍使用出版社阅读入口。','利用権限のあるPDFを端末から選択すると、ページ移動・拡大ができます（最大100 MB）。ファイルは端末内のみで処理され、送信・保存しません。離れると再選択が必要です。公式教材は提供元の閲覧先を利用します。','Choose a PDF you are entitled to use (up to 100 MB). Read, jump and zoom locally; no file upload or storage. Re-select after leaving this page. Official textbooks remain external links.')),upload,status,tools,viewport,readText,extras,v2300External('assets/pdf-reader/LICENSE','PDF.js 5.4.624 · Apache-2.0'));root.append(section);sync();
 return entry=>{const url=new URL('assets/oer/pdf-mirrors/'+entry.id+'.pdf',document.baseURI);if(url.origin!==location.origin||!v2300MirrorEntryAllowed(entry)||!entry.available||!Number.isSafeInteger(entry.bytes)||entry.bytes<=0||entry.bytes>20*1024*1024)return;file.value='';root.openLibrarySection?.('reader');section.scrollIntoView({block:'start'});return open({name:entry.title+' · '+entry.license,size:entry.bytes,progressKey:entry.id+':'+entry.sha256,arrayBuffer:async()=>{const res=await fetch(url,{redirect:'error'});if(!res.ok)throw Error('Mirror unavailable');const bytes=await res.arrayBuffer();if(bytes.byteLength!==entry.bytes)throw Error('Mirror size mismatch');const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(digest!==entry.sha256)throw Error('Mirror integrity mismatch');return bytes;}});};
}

/* Licensed PDF shelf: only built, same-origin copies of individually reviewed files. */
const V2300_MIRROR_LICENSES=Object.freeze({'sbc-0087':'3.0','sbc-0327':'3.0','sbc-0302':'3.0','sbc-0027':'4.0','sbc-0158':'3.0'});
function v2300MirrorEntryAllowed(x){
 if(!x||!Object.hasOwn(V2300_MIRROR_LICENSES,x.id))return false;
 const version=V2300_MIRROR_LICENSES[x.id];return x.source==='https://storybookscanada.ca/stories/zh/'+x.id.slice(4)+'/'&&x.license==='CC BY '+version&&x.licenseUrl==='https://creativecommons.org/licenses/by/'+version+'/';
}
function v2300MirrorShelf(root,openPdf){
 const L=v2300L,section=el('section','v15-panel v2300-oer'),status=el('p','muted'),cards=el('div','v2300-platform-results'),load=el('button','secondary',L('载入开放PDF书架','公開PDF書架を読み込む','Load open PDF shelf')),filters=el('div','v2300-platform-filters'),query=el('input'),level=el('select'),available=el('input'),availableLabel=el('label','v2300-saved');
 section.id='v2300-mirror-shelf';status.id='v2300-mirror-status';status.setAttribute('role','status');load.type='button';load.id='v2300-mirror-load';
 query.id='v2300-mirror-query';query.type='search';query.placeholder=L('搜索书名、作者、主题','書名・著者・テーマで検索','Search title, author or topic');query.setAttribute('aria-label',query.placeholder);
 level.id='v2300-mirror-level';level.setAttribute('aria-label',L('阅读级别','読書レベル','Reading level'));
 for(const [v,t] of [['all',L('全部级别','全レベル','All levels')],...Array.from({length:5},(_,i)=>[String(i+1),L('第'+(i+1)+'级','レベル'+(i+1),'Level '+(i+1))])]){const o=el('option','',t);o.value=v;level.append(o);}
 available.id='v2300-mirror-available';available.type='checkbox';availableLabel.append(available,el('span','',L('仅本站可读','サイト内で読めるもののみ','Hosted copies only')));filters.append(query,level,availableLabel);filters.hidden=true;
 section.append(el('h2','',L('开放PDF图书馆 · 本站镜像','公開PDFライブラリー・サイト内配信','Open PDF library · hosted copies')),el('p','muted',L('仅收录明确允许再分发的原始PDF，保留署名和原许可。中文分级读物属于补充资料，并非中国大陆官方教材。未取得转载授权的官方教材仍保留官方入口。','再配布が認められた原本PDFのみ。出典とライセンスを保持します。中国語の補助読本で、中国大陸の公式教科書ではありません。','Only original PDFs with redistribution permission, retaining credits and licenses. Chinese graded readers are supplementary materials, not official mainland textbooks.')),load,filters,status,cards);
 let rows=[];const ready=x=>x.available===true&&Number.isSafeInteger(x.bytes)&&x.bytes>0&&x.bytes<=20*1024*1024&&/^[a-f0-9]{64}$/.test(x.sha256);
 function draw(){
  const terms=query.value.trim().split(/\s+/u).filter(Boolean),visible=rows.filter(x=>(level.value==='all'||String(x.level)===level.value)&&(!available.checked||ready(x))&&terms.every(t=>v2300Search([x.title,x.author,x.illustrator,x.translator,x.subject].join(' ')).includes(v2300Search(t))));
  cards.replaceChildren();status.textContent=rows.filter(ready).length+' / '+rows.length+' '+L('本站PDF可读','サイト内閲覧可能','PDFs hosted')+' · '+visible.length+' '+L('条匹配','件該当','matching');
  for(const x of visible){const card=el('article','v15-panel v2300-mirror-card');card.dataset.mirrorId=x.id;const title=el('h3','',x.title);title.lang='zh-CN';card.append(title,el('p','muted',L('中文分级阅读 · 第'+x.level+'级','中国語補助読本・レベル'+x.level,'Chinese graded reader · Level '+x.level)+' · '+x.pages+' '+L('页','ページ','pages')),el('p','muted',L('作者：','著者：','Author: ')+x.author+' · '+L('插图：','挿絵：','Illustrator: ')+x.illustrator+' · '+L('译者：','翻訳：','Translator: ')+x.translator),el('p','muted',x.attribution+' · '+x.license),v2300External(x.source,L('原始作品与署名','原典・クレジット','Original and credits')),v2300External(x.licenseUrl,x.license));if(ready(x)){const actions=el('div','v2300-actions'),read=el('button','primary v2300-mirror-read',L('站内阅读PDF','サイト内で読む','Read PDF here')),download=link('assets/oer/pdf-mirrors/'+x.id+'.pdf',L('下载原始PDF','原本PDFを保存','Download original PDF'),'guide-link');read.type='button';const saved=v2300PdfProgress()[x.id+':'+x.sha256];if(saved?.page>1)read.textContent=L('继续阅读 · 第'+saved.page+'页','続きから・'+saved.page+'ページ','Continue · p. '+saved.page);read.onclick=()=>openPdf(x);download.download=x.id+'.pdf';actions.append(read,download);card.append(actions);}else card.append(el('p','muted',L('本次构建未能取得原始PDF；可访问原站。','今回のビルドではPDFを取得できませんでした。原典をご利用ください。','This build could not retrieve the original PDF; use the source site.')));cards.append(card);}
  if(!visible.length)cards.append(el('p','muted',L('没有匹配的开放PDF。','該当する公開PDFはありません。','No matching open PDFs.')));
 }
 query.oninput=draw;level.onchange=available.onchange=draw;
 load.onclick=async()=>{load.disabled=true;status.textContent=L('正在载入书目…','書目を読み込み中…','Loading catalog…');try{
  const r=await fetch(new URL('assets/oer/pdf-mirrors/index.json',document.baseURI),{redirect:'error'});if(!r.ok)throw Error('Catalog unavailable');const data=await r.json();if(data.schema!==1||!Array.isArray(data.entries))throw Error('Invalid catalog');
  if(!section.isConnected)return;
  const seen=new Set();rows=data.entries.filter(x=>v2300MirrorEntryAllowed(x)&&Number.isInteger(x.level)&&x.level>=1&&x.level<=5&&Number.isInteger(x.pages)&&x.pages>0&&typeof x.title==='string'&&!seen.has(x.id)&&seen.add(x.id));filters.hidden=false;draw();v2300RefreshShelf(root);
 }catch{status.textContent=L('镜像目录暂不可用。','ミラー目録を取得できません。','Mirror catalog unavailable.');}finally{load.disabled=false;}};
 root.v2300OpenMirror=openPdf;root.v2300MirrorRows=()=>rows;root.v2300LoadMirrors=()=>load.click();root.insertBefore(section,root.querySelector('#v2300-oer')||null);if(Object.keys(v2300PdfProgress()).length)load.click();
}

/* National approved series, distinct from school adoption records and reader links. */
function v2300NationalSeries(root){
 const D=V2300_TEXTBOOKS,L=v2300L,section=el('details','v2300-notice v2300-series'),bar=el('div','v2300-series-controls'),list=el('div','v2300-series-list'),count=el('p','muted'),query=el('input'),subject=el('select'),scheme=el('select'),stage=el('select');
 section.id='v2300-national-series';section.append(el('summary','',L('国家课程教材版本目录 · 2024年修订目录（'+D.series.length+'个系列）','国家課程教科書の版別目録・2024年改訂（'+D.series.length+'シリーズ）','National curriculum editions · 2024 catalog ('+D.series.length+' series)')),el('p','muted',L('依据教育部2024年7月25日发布的2022年课标修订目录，展示出版社、主编、适用年级和册次范围。以下是系列级记录，并非2026年逐册发行或电子版可读证明；当前收录19个学科类别的普通学生用教材，暂不含大字版、教师用书及跨高中册次的其他外语。','2024年7月25日公表の国家課程目録に基づき、出版社、主編、対象学年、巻の範囲を表示します。2026年の刊行・電子閲覧を保証するものではありません。19教科区分の通常版児童生徒用教科書を収録。拡大版・教師用・高校にまたがる一部外国語は対象外。','Source: Ministry of Education catalog dated 25 July 2024. These series describe publishers, editors, grade and volume ranges, not confirmed 2026 individual editions or digital availability. Ordinary student editions across 19 subject categories; large-print, teacher editions and some foreign languages spanning senior high are excluded.')),v2300External(D.sources.moe2024.notice,L('教育部通知（官方转载）','教育部通知（公式転載）','Ministry notice (official republication)')));
 query.type='search';query.id='v2300-series-query';query.placeholder=L('搜索出版社、主编、科目…','出版社・主編・教科を検索…','Search publisher, editor, subject…');query.setAttribute('aria-label',query.placeholder);
 function options(sel,id,label,items){sel.id=id;sel.setAttribute('aria-label',label);for(const [key,title] of [['all',label+' · '+L('全部','すべて','All')],...items]){const o=el('option','',title);o.value=key;sel.append(o);}}
 options(subject,'v2300-series-subject',L('学科','教科','Subject'),[...new Set(D.series.map(b=>b.subject))].map(k=>[k,v2300Subject(k)]));options(scheme,'v2300-series-scheme',L('学制','学制','System'),['63','54'].map(k=>[k,v2300Scheme(k)]));options(stage,'v2300-series-stage',L('学段','学段','Stage'),['primary','middle'].map(k=>[k,v2300Stage(k)]));bar.append(query,subject,scheme,stage);section.append(bar,count,list);
 const nav=el('div','v2300-pages');section.append(nav);let pageIndex=0;
 function draw(){const rows=D.series.filter(b=>(subject.value==='all'||subject.value===b.subject)&&(scheme.value==='all'||scheme.value===b.scheme)&&(stage.value==='all'||stage.value===b.stage||b.stage==='both')&&query.value.trim().split(/\s+/u).every(q=>v2300Search([b.publisher,b.editor,b.volume,b.variant||'',v2300Subject(b.subject),v2300SubjectNames(b.subject).join(' '),v2300Scheme(b.scheme),b.publisher.includes('外语教学与研究')?'外研版 外研社':b.publisher.includes('北京师范')?'北师大版':b.publisher.includes('江苏凤凰教育')?'苏教版':b.publisher.includes('华东师范')?'华师大版':b.publisher.includes('译林')?'译林版':''].join(' ')).includes(v2300Search(q))));const size=12,max=Math.max(1,Math.ceil(rows.length/size));pageIndex=Math.min(pageIndex,max-1);count.textContent=rows.length+' / '+D.series.length+' '+L('教材系列','教材シリーズ','series');list.replaceChildren(...rows.slice(pageIndex*size,(pageIndex+1)*size).map(b=>{const card=el('article','v15-panel v2300-series-card');card.dataset.seriesId=b.id;card.append(el('h3','',v2300Subject(b.subject)+' · '+b.publisher),el('p','muted',v2300Scheme(b.scheme)+' · '+v2300Stage(b.stage)+' · '+v2300Grade(b.start)+'–'+v2300Grade(b.end)),el('p','',L('主编：','主編：','Editor: ')+b.editor+' · '+b.volume+(b.variant?' · '+b.variant:'')),v2300External(D.sources.moe2024.url+'#page='+b.page,L('国家目录第'+b.page+'页','国家目録 '+b.page+'ページ','National catalog p. '+b.page)),v2300External(D.sources.national.url,L('国家平台查找教材','国家平台で教材を探す','Find on national platform')));return card;}));if(!rows.length)list.append(el('p','muted',L('无匹配系列','該当なし','No matching series')));nav.replaceChildren();for(const [label,step,disabled] of [[L('上一页','前へ','Previous'),-1,pageIndex===0],[L('下一页','次へ','Next'),1,pageIndex>=max-1]]){const b=el('button','secondary',label);b.type='button';b.disabled=disabled;b.onclick=()=>{pageIndex+=step;draw();count.scrollIntoView({block:'start'});};nav.append(b);if(step===-1)nav.append(el('span','muted',(pageIndex+1)+' / '+max));}}
 const change=()=>{pageIndex=0;draw();};query.oninput=change;subject.onchange=scheme.onchange=stage.onchange=change;root.append(section);draw();
}


/* Reading desk: explicit personal page/status notes, never tracks external reader pages. */
const V2300_PROGRESS_KEY='lsj-textbook-progress-v1';
function v2300ReadProgress(data){try{if(data===undefined)data=JSON.parse(localStorage.getItem(V2300_PROGRESS_KEY)||'{}');if(!data||typeof data!=='object'||Array.isArray(data))return {};return Object.fromEntries(Object.entries(data).filter(([id,r])=>v25Books().rows.some(b=>b.id===id)&&r&&Number.isInteger(r.page)&&r.page>=1&&r.page<=10000&&['reading','finished'].includes(r.status)&&Number.isFinite(r.updated)));}catch{return {};}}
function v2300WriteProgress(id,value){try{const rows=v2300ReadProgress();if(value)rows[id]=value;else delete rows[id];localStorage.setItem(V2300_PROGRESS_KEY,JSON.stringify(rows));return true;}catch{return false;}}
/* Personal bookmarks contain only public reader-page identifiers, never login tokens. */
const V2300_LINK_KEY='lsj-textbook-official-links-v1';
function v2300NormalizeOfficialLink(value){
 try{
  const u=new URL(String(value).trim());
  if(u.protocol!=='https:'||u.username||u.password||u.port)return '';
  if(u.origin==='https://book.pep.com.cn'&&/^\/[0-9]{13}\/(?:mobile\/index\.html)?$/.test(u.pathname))return u.origin+u.pathname;
  if(u.origin==='https://basic.smartedu.cn'&&u.pathname==='/tchMaterial/detail'){
   const id=u.searchParams.get('contentId'),type=u.searchParams.get('contentType')||'assets_document',sub=['dzjc','tchMaterial'].includes(u.searchParams.get('subCatalog'))?u.searchParams.get('subCatalog'):'tchMaterial';
   if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id||'')||!['assets_document','thematic_course','tchMaterial_course'].includes(type))return '';
   return u.origin+u.pathname+'?'+new URLSearchParams({contentType:type,contentId:id,catalogType:'tchMaterial',subCatalog:sub}).toString();
  }
 }catch{}
 return '';
}
function v2300ReadLinks(data){try{if(data===undefined)data=JSON.parse(localStorage.getItem(V2300_LINK_KEY)||'{}');if(!data||typeof data!=='object'||Array.isArray(data))return {};return Object.fromEntries(Object.entries(data).filter(([id,url])=>v25Books().rows.some(b=>b.id===id)&&typeof url==='string'&&v2300NormalizeOfficialLink(url)===url));}catch{return {};}}
function v2300WriteLink(id,url){try{if(!v25Books().rows.some(b=>b.id===id))return false;const links=v2300ReadLinks();if(url){const normalized=v2300NormalizeOfficialLink(url);if(!normalized)return false;links[id]=normalized;}else delete links[id];localStorage.setItem(V2300_LINK_KEY,JSON.stringify(links));return true;}catch{return false;}}
function v2300PersonalLink(b){
 const L=v2300L,box=el('details','v2300-personal-link'),input=el('input'),actions=el('div','v2300-actions'),notice=el('p','muted'),open=el('div','v2300-personal-open'),save=el('button','secondary',L('保存官方链接','公式リンクを保存','Save official link')),clear=el('button','secondary',L('移除链接','リンクを削除','Remove link'));
 input.type='url';input.id='v2300-personal-url';input.maxLength=2000;input.placeholder='https://basic.smartedu.cn/tchMaterial/detail?...';input.setAttribute('aria-label',L('我的官方教材链接','マイ公式教科書リンク','My official textbook link'));input.value=v2300ReadLinks()[b.id]||'';
 save.type=clear.type='button';save.id='v2300-personal-save';clear.id='v2300-personal-clear';notice.id='v2300-personal-message';notice.setAttribute('role','status');
 function update(){const url=v2300ReadLinks()[b.id];open.replaceChildren();if(url){const a=v2300External(url,L('打开我的官方教材链接','マイ公式リンクを開く','Open my official link'));a.id='v2300-personal-open';open.append(a);}}
 save.onclick=()=>{const url=v2300NormalizeOfficialLink(input.value);if(!url){notice.textContent=L('请输入国家平台教材详情页或人教社单册阅读页的HTTPS地址。','国家プラットフォームの教材詳細または人教社の個別閲覧HTTPS URLを入力してください。','Enter a supported HTTPS textbook detail or PEP reader URL.');return;}const ok=v2300WriteLink(b.id,url);if(ok)input.value=url;notice.textContent=ok?L('已保存在本浏览器；链接与教材版本由你核对。','端末内に保存しました。教材の版はご自身で確認してください。','Saved locally; verify that the link matches your edition.'):L('无法保存链接。','保存できません。','Could not save link.');update();};
 clear.onclick=()=>{if(v2300WriteLink(b.id,'')){input.value='';notice.textContent=L('已移除链接。','削除しました。','Link removed.');}update();};
 actions.append(save,clear);box.open=!!input.value;box.append(el('summary','',L('我的官方单册链接','マイ公式個別教材リンク','My official volume link')),el('p','muted',L('从官方阅读平台复制教材详情页地址。仅保存公开页面标识，去掉其他参数；不保存登录凭据，不将此链接发布给其他用户，也不自动核实教材版次。','公式サイトの教材詳細URLをコピーしてください。公開ページ識別子のみ保存し、ログイン情報は保存しません。他の利用者には公開せず、版の照合は行いません。','Copy an official textbook detail URL. Only public page identifiers are saved, not credentials; no public sharing or automatic edition verification.')),input,actions,open,notice);update();return box;
}

function v2300PublisherEntrances(root){const D=V2300_TEXTBOOKS,L=v2300L,section=el('details','v2300-notice v2300-publisher-links');section.append(el('summary','',L('其他出版社阅读与历史资源公告','その他の出版社・過去の公開情報','Other publisher entrances & historical notices')));for(const p of D.portals){const c=el('div','v2300-publisher-entry');c.append(el('h3','',p.publisher),el('p','muted',L(...p.note)),v2300External(D.sources[p.source].url,p.status==='historical'?L('查看历史公告','過去の告知','Historical notice'):p.status==='regional'?L('打开区域平台','地域プラットフォームを開く','Open regional platform'):L('打开产品入口','製品入口を開く','Open product entrance')));if(p.evidence)c.append(v2300External(D.sources[p.evidence].url,L('官方依据','公式情報','Official source')));section.append(c);}const integration=el('div','v2300-publisher-entry');integration.append(el('h3','',L('正式授权接入','正式な利用許諾による連携','Authorized integration')),el('p','muted',L('人教数字出版有限公司提供数字教材授权及数据接口服务。目前本站尚未取得接入授权，官方原书仍为外部阅读。','人教デジタル出版には教材利用許諾・データ連携サービスがあります。当サイトは未許諾のため公式教材は外部閲覧です。','PEP Digital provides licensing and integration services. This site has no authorization yet; official books remain external.')),v2300External(D.sources[D.integration.source].url,L('官方接入方案','公式連携サービス','Official integration service')),v2300External(D.sources[D.integration.terms].url,L('数字教材使用协议','利用規約','Terms of use')));section.append(integration);root.append(section);}
/* Keep school systems, publisher variants, grade and volume distinct.
 * A candidate URL is not proof that the adopted edition or reader is accessible. */
function v2310ReadingCandidates(b,D=V2300_TEXTBOOKS){
 const term={upper:'上册',lower:'下册',full:'全一册'}[b.term],subject=D.subjects[b.subject]?.[0],stage=b.stage==='primary'?'小学':'初中';
 if(!term||!subject||!['63','54'].includes(b.scheme))return [];
 const community={pep:['人教版','统编版','人教版（2022课标学生用书）'],bnu:['北师大版'],art:['人美版（杨力）','人美版（常锐伦、欧京海）','人美版（李滢）'],music:['人音版（简谱，赵季平、杜永寿）','人音版（简谱，吴斌）']}[b.publisher]||[];
 if(b.publisher==='pep'&&b.subject==='english'&&b.extra.includes('PEP'))community.push('人教版 PEP（三年级起点）');
 const musicOK=b.subject!=='music'||b.extra.includes('简谱');
 const hits=b.scheme==='63'&&musicOK?D.communityCatalog.records.filter(x=>(x.official||x.kebiao)&&x.stage===stage&&x.grade===b.grade&&x.subject===subject&&x.volume===term&&community.includes(x.edition)).map(x=>({edition:x.edition,official:x.official||'',kebiao:x.kebiao||'',source:'community',status:x.status})): [];
 if(hits.length)return hits;
 // Use only explicitly mapped publisher/subject aliases in the older index.
 // Do not infer music notation, special topics, map editions or editor variants.
 const editions={pep:b.subject==='english'?(b.extra.includes('PEP')?['人教版（PEP）（主编：吴欣）']:[]):['人教版','统编版'],bnu:['北师大版'],qingdao:['青岛版'],jinan:['济南版'],shanghai:['沪科技版'],hebei:['冀教版'],hunan:['湘美版'],shandong:['鲁教版'],lujiao:['鲁教版'],luke:['鲁科版'],hujiao:['沪教版']}[b.publisher]||[];
 if(['atlas','special','local','labor'].includes(b.subject)||!editions.length)return [];
 if(b.subject==='art'&&!['hunan','lujiao'].includes(b.publisher)||b.subject==='music'&&b.publisher!=='lujiao'||b.subject==='calligraphy'&&b.publisher!=='qingdao')return [];
 const indexSubject=({art:'艺术·美术',music:'艺术·音乐',calligraphy:'语文·书法练习指导'})[b.subject]||subject;
 const indexStage=stage+(b.scheme==='54'?'（五•四学制）':''),grade=['','一','二','三','四','五','六','七','八','九'][b.grade]+'年级';
 const rows=D.platformIndex.records.filter(a=>a[0]===indexStage&&a[1]===indexSubject&&editions.includes(a[2])&&a[3]===grade&&a[4]===term&&!/学生活动手册|教师用书|练习册/.test(a[6])&&(b.subject!=='music'||(!b.extra.includes('简谱')||a[6].includes('简谱'))&&(!b.extra.includes('线谱')||a[6].includes('线谱'))));
 return [...new Map(rows.map(a=>[a[5],{edition:a[2],official:v2300PlatformURL(a[5]),kebiao:'',source:'index',status:'',title:a[6]}])).values()];
}
const v2300CommunityMatch=b=>v2310ReadingCandidates(b).filter(x=>x.official);
function v2320PublisherDetails(b){return (V2300_TEXTBOOKS.publisherVolumes||[]).filter(x=>x.scheme===b.scheme&&x.subject===b.subject&&x.grade===b.grade&&x.term===b.term&&['shandong','lujiao'].includes(b.publisher)&&b.subject!=='music');}
function v2320PublisherCatalog(root){
 const L=v2300L,D=V2300_TEXTBOOKS,section=el('details','v2300-notice v2320-publisher-catalog'),grid=el('div','v2300-platform-results'),filter=el('select'),count=el('p','muted');section.id='v2320-publisher-catalog';section.append(el('summary','',L('出版社单册书目 · 山东教育出版社','出版社の個別書誌・山東教育出版社','Publisher volume catalog · Shandong Education Press')),el('p','muted',L('出版社电子书店公开目录，可能涉及旧版、试读、购买或登录；不代表免费完整阅读或2026年采用版。','出版社の電子書店目録。旧版・試読・購入・ログインの場合があります。','Publisher shop listings may be older editions, samples, paid or login-gated; not confirmed free full-text or 2026 adoption editions.')));filter.id='v2320-publisher-subject';filter.setAttribute('aria-label',L('出版社书目学科','出版社書誌の教科','Publisher subject'));for(const [value,label] of [['all',L('全部学科','全教科','All subjects')],...[...new Set(D.publisherVolumes.map(x=>x.subject))].map(x=>[x,v2300Subject(x)])]){const o=el('option','',label);o.value=value;filter.append(o);}section.append(filter,count,grid);
 function draw(){const rows=D.publisherVolumes.filter(x=>filter.value==='all'||x.subject===filter.value);count.textContent=rows.length+' / '+D.publisherVolumes.length;grid.replaceChildren(...rows.map(x=>{const c=el('article','v15-panel v2300-platform-card v2320-publisher-card');c.dataset.publisherVolume=x.id;const top=el('div','v2300-book-top'),cover=v2320Cover(x.subject,x.grade,x.term),copy=el('div','v2300-book-copy');copy.append(el('h3','',x.title),el('p','muted',x.publisher));top.append(cover,copy);c.append(top,v2300External(x.url,L('出版社书目 / 试读或购买','出版社書誌・試読／購入','Publisher details / sample or purchase')),el('small','muted',x.detailObserved?L('来源页面已收录 · 全文未验证','書誌確認・全文未確認','Detail page observed · full text unverified'):L('目录列出 · 详情访问未确认','目録掲載・詳細未確認','Catalog-listed · detail access unconfirmed')),v2300External(D.sources[x.source].url,L('来源目录','出典目録','Source catalog')));return c;}));}
 filter.onchange=draw;draw();root.append(section);
}
function v2320Cover(subject,grade,term){const c=el('div','v2300-cover v2320-cover');c.dataset.subject=subject;c.dataset.term=term||'unspecified';c.setAttribute('aria-hidden','true');c.append(el('span','',String(grade).padStart(2,'0')),el('strong','',v2300Subject(subject)),el('small','',term==='unspecified'?'—':v2300Term(term)));return c;}
function v2310ReadingActions(b,actions,detailAction){
 const L=v2300L,rows=v2310ReadingCandidates(b);
 if(rows.length===1){const x=rows[0];if(x.official){const a=v2300External(x.official,L('打开国家平台单册','国家平台の個別教材を開く','Open national platform volume'));a.classList.add('v2300-reader','v2310-national');a.dataset.linkSource=x.source;actions.append(a);}if(x.kebiao){const a=v2300ThirdParty(x);a.textContent=L('课标网阅读 ↗','課標網で読む ↗','Read on Kebiao ↗');a.classList.add('v2310-kebiao');if(!x.official)a.classList.add('v2300-reader');actions.append(a);}}
 else if(rows.length>1){const a=el('button','primary v2310-choose',L('选择阅读版本（'+rows.length+'）','閲覧する版を選ぶ（'+rows.length+'）','Choose edition ('+rows.length+')'));a.type='button';a.onclick=detailAction;actions.append(a);}
 else if(b.reader){const a=v2300External(b.reader.url,L('出版社备选入口','出版社の予備リンク','Publisher fallback'));a.classList.add('v2310-publisher-fallback');actions.append(a);}
 return rows;
}
function v2300ReadingDesk(root,openEmbedded){
 const D=V2300_TEXTBOOKS,L=v2300L,section=el('section','v15-panel v2300-desk'),recent=el('div','v2300-desk-recent'),detail=el('dialog','v2300-book-detail v2310-detail-dialog');
 section.id='v2300-reading-desk';detail.id='v2300-book-detail';detail.hidden=true;detail.setAttribute('aria-labelledby','v2310-detail-title');let returnFocus=null;function dismiss(){if(detail.open)detail.close();detail.hidden=true;if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});}detail.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
 section.append(el('h2','',L('我的教材阅读台','マイ教科書デスク','My reading desk')),el('p','muted',L('选择教材后可查看来源、打开官方入口，并手动记录页码或完成状态。记录仅保存在此浏览器，不读取外部网站的阅读进度。','教科書を選ぶと出典・公式入口を確認し、ページや完了状態を手動で記録できます。記録はこの端末内のみ。','Choose a textbook to see sources and manually record your page or completion. Records stay in this browser; external reading is not tracked.')),recent,detail);root.append(section);
 function refresh(){const entries=Object.entries(v2300ReadProgress()).sort((a,b)=>b[1].updated-a[1].updated).slice(0,8);recent.replaceChildren();if(!entries.length){recent.append(el('p','muted',L('暂无阅读记录','閲覧記録はまだありません','No reading records yet')));return;}for(const [id,p] of entries){const b=D.rows.find(x=>x.id===id);if(!b)continue;const a=el('button','secondary v2300-recent-book',b.title+' · '+v2300Scheme(b.scheme)+' · '+(p.status==='finished'?L('已完成','完了','Finished'):L('第'+p.page+'页','ページ '+p.page,'Page '+p.page)));a.type='button';a.onclick=()=>show(b,true);recent.append(a);}}
 function show(b,scroll=true){returnFocus=document.activeElement;detail.replaceChildren();detail.hidden=false;detail.dataset.bookId=b.id;const source=D.sources[b.source],p=v2300ReadProgress()[b.id],title=el('h3','',b.title),meta=el('p','muted',v2300Scheme(b.scheme)+' · '+v2300BookGrade(b)+' · '+v2300Term(b.term)+' · '+D.publishers[b.publisher]+(b.extra?' · '+b.extra:'')),links=el('div','v2300-actions'),entry=b.scheme==='63'&&b.publisher==='pep'&&D.entries.find(e=>e.stage===b.stage&&e.subject===b.subject);
 title.id='v2310-detail-title';title.lang='zh-CN';title.dataset.rubyExclude='true';
 const candidates=v2310ReadingCandidates(b),options=el('div','v2310-reading-options'),sources=el('details','v2310-source-details'),sourceLinks=el('div','v2300-actions');
 sources.append(el('summary','',L('来源与备选入口','出典・予備リンク','Sources & fallback links')),sourceLinks);
 for(const x of candidates){const row=el('div','v2310-reading-option'),actions=el('div','v2300-actions');row.append(el('strong','',x.edition),el('small','muted',x.status||x.title||L('目录候选','目録候補','Catalog candidate')));if(x.official){const a=v2300External(x.official,L('打开国家平台单册','国家平台の個別教材を開く','Open national platform volume'));a.classList.add('v2300-desk-reader','v2300-reader','v2310-national');actions.append(a);}if(x.kebiao){const a=v2300ThirdParty(x);a.textContent=L('课标网阅读 ↗','課標網で読む ↗','Read on Kebiao ↗');a.classList.add('v2310-kebiao');actions.append(a);}row.append(actions);options.append(row);}
 for(const p of v2320PublisherDetails(b))sourceLinks.append(v2300External(p.url,L('鲁教出版社书目（版次待核对）','出版社書誌（版未確認）','Publisher listing (edition unverified)')));
 if(b.reader)sourceLinks.append(v2300External(b.reader.url,L('出版社备选（可能403）','出版社の予備リンク（403の可能性）','Publisher fallback (may return 403)')),v2300External(D.sources[b.reader.source].url,L('单册链接来源','個別リンクの出典','Volume link source')));
 if(entry)sourceLinks.append(v2300External(entry.url,L('人教社学科目录','人教社の教科別目録','PEP subject catalog')));
 if(b.publisher==='bnu')sourceLinks.append(v2300External(D.sources.bnuDigital.url,L('北师大版电子教材产品入口','北師大版の電子教材入口','BNU digital textbook product')));
 sourceLinks.append(v2300External(D.sources.national.url,L('国家平台总目录','国家平台の総目録','National catalog')),v2300External(source.url,L('学校选用目录来源','採用目録の出典','School adoption source')));
 const local=el('button','secondary',L('阅读自己的PDF','自分のPDFを読む','Read my own PDF'));local.type='button';local.onclick=()=>{dismiss();const f=$('v2300-pdf-file');if(f){root.openLibrarySection?.('reader');$('v2300-local-reader').scrollIntoView({block:'start'});f.click();}};links.append(local);
 const info=el('p','muted',candidates.length?L('优先展示同学制、同学科、年级、册次及版别的候选入口。请核对具体版本；外站实际可读性未逐册验证。','学制・教科・学年・巻・版が一致する候補を優先します。閲覧可否と版は未確認です。','Candidates match system, subject, grade, volume and edition metadata. Confirm actual edition and access.'):L('暂无精确候选，请在来源与备选入口中查找。','個別候補なし。出典・予備リンクから探してください。','No exact candidate. Check sources and fallback links.'));
 const form=el('div','v2300-progress-form'),pageNo=el('input'),stateSel=el('select'),status=el('p','muted'),save=el('button','primary',L('保存阅读记录','閲覧記録を保存','Save progress')),remove=el('button','secondary',L('清除记录','記録を消去','Clear record')),close=el('button','secondary',L('收起详情','詳細を閉じる','Close details'));
 pageNo.id='v2300-progress-page';pageNo.type='number';pageNo.min='1';pageNo.max='10000';pageNo.step='1';pageNo.value=String(p?.page||1);pageNo.setAttribute('aria-label',L('手动记录页码','記録するページ番号','Manual page number'));stateSel.id='v2300-progress-status';stateSel.setAttribute('aria-label',L('阅读状态','閲覧状態','Reading status'));for(const [value,label] of [['reading',L('阅读中','閲覧中','Reading')],['finished',L('已完成','完了','Finished')]]){const o=el('option','',label);o.value=value;stateSel.append(o);}stateSel.value=p?.status||'reading';status.setAttribute('role','status');status.id='v2300-progress-message';for(const x of [save,remove,close])x.type='button';save.id='v2300-progress-save';remove.id='v2300-progress-clear';close.id='v2300-detail-close';
 save.onclick=()=>{const n=Number(pageNo.value);if(!Number.isInteger(n)||n<1||n>10000){status.textContent=L('请输入1至10000的整数页码。','1～10000の整数を入力してください。','Enter an integer from 1 to 10000.');return;}const ok=v2300WriteProgress(b.id,{page:n,status:stateSel.value,updated:Date.now()});status.textContent=ok?L('已保存到此浏览器。','このブラウザーに保存しました。','Saved in this browser.'):L('无法保存，请检查浏览器存储。','保存できません。','Unable to save.');refresh();v2300RefreshShelf(root);root.updateBookReturn?.();};
 remove.onclick=()=>{const ok=v2300WriteProgress(b.id,null);if(ok){pageNo.value='1';stateSel.value='reading';}status.textContent=ok?L('已清除。','消去しました。','Cleared.'):L('无法清除。','消去できません。','Unable to clear.');refresh();v2300RefreshShelf(root);root.updateBookReturn?.();};close.onclick=dismiss;
 const header=el('div','v2310-dialog-header'),heading=el('div','');heading.append(title,meta);close.textContent=L('关闭','閉じる','Close');header.append(heading,close);const progress=el('section','v2310-progress-card'),pageField=el('label','v15-field'),stateField=el('label','v15-field'),buttons=el('div','v2300-actions');pageField.append(el('span','',L('页码','ページ','Page')),pageNo);stateField.append(el('span','',L('阅读状态','閲覧状態','Status')),stateSel);buttons.append(save,remove);form.append(pageField,stateField,buttons);progress.append(el('h4','',L('手动阅读记录','手動の閲覧記録','Manual reading progress')),form,status);const personal=v2300PersonalLink(b);detail.append(header,info,options,progress,personal,sources,links);if(!detail.open)detail.showModal();if(activeLocale()==='zh-Hant')translateTraditionalDOM(detail);
 }
 refresh();return show;
}


/* Third-party resource identifiers, not downloaded textbooks or confirmed reader URLs. */
function v2300PlatformURL(id){if(!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))return '';const known=V2300_TEXTBOOKS.communityCatalog.records.find(b=>b.official&&new URL(b.official).searchParams.get('contentId')===id);if(known)return known.official;const u=new URL('https://basic.smartedu.cn/tchMaterial/detail');u.searchParams.set('contentType','assets_document');u.searchParams.set('contentId',id);u.searchParams.set('catalogType','tchMaterial');u.searchParams.set('subCatalog','tchMaterial');return u.href;}
function v2300PlatformIndex(root,open){
 const D=V2300_TEXTBOOKS.platformIndex,L=v2300L,section=el('section','v15-panel v2300-platform-index'),filters=el('div','v2300-platform-filters'),query=el('input'),stage=el('select'),subject=el('select'),edition=el('select'),grade=el('select'),volume=el('select'),result=el('div','v2300-platform-results'),count=el('p','muted'),nav=el('div','v2300-pages');
 section.id='v2300-platform-index';section.append(el('h2','',L('国家平台逐册入口 · 候选索引','国家プラットフォーム個別教材リンク（候補）','National platform individual links · candidate index')),el('p','muted',L('来自第三方公开目录2026年6月15日快照，按资源ID生成'+D.records.length+'条国家智慧教育平台详情页候选链接。不是教育部实时书目，也未逐册验证可访问性、版次或登录条件；如链接失效，请回到官方目录查找。仅跳转官方网页，不获取或托管教材文件。','2026年6月15日の第三者公開目録から、教材IDに基づく'+D.records.length+'件の公式詳細ページ候補を作成しました。各リンクの閲覧可否・版・ログイン条件は未確認。閲覧できない場合は公式目録をご利用ください。教材ファイルを取得・転載しません。','From a third-party catalog snapshot dated 2026-06-15: '+D.records.length+' candidate official detail URLs generated from resource IDs. Individual availability, editions and sign-in requirements remain unverified. Use the official catalog if a link fails. No textbook files are fetched or hosted.')),v2300External(D.sourceRepo,L('索引项目及来源','索引プロジェクト・出典','Index project and source')),v2300External('assets/textbook-index-license.txt',L('索引许可及版权说明','索引のライセンス・著作権','Index license and copyright notice')),v2300External(V2300_TEXTBOOKS.sources.national.url,L('官方教材总目录','公式教科書総目録','Official textbook catalog')));
 query.type='search';query.id='v2300-platform-query';query.placeholder=L('搜索书名、版本、年级…','書名・版・学年を検索…','Search title, edition, grade…');query.setAttribute('aria-label',query.placeholder);
 const definitions=[[stage,0,'stage',L('学段／学制','学段・学制','Stage / system')],[subject,1,'subject',L('学科','教科','Subject')],[edition,2,'edition',L('版本','版','Edition')],[grade,3,'grade',L('年级','学年','Grade')],[volume,4,'volume',L('册次','巻','Volume')]];
 function fill(sel,i,label,rows,selected='all'){sel.replaceChildren();const all=el('option','',label+' · '+L('全部','すべて','All'));all.value='all';sel.append(all);for(const key of [...new Set(rows.map(a=>a[i]))].sort((a,b)=>a.localeCompare(b,'zh-CN'))){const opt=el('option','',key);opt.value=key;sel.append(opt);}sel.value=[...sel.options].some(x=>x.value===selected)?selected:'all';}
 for(const [sel,i,key,label] of definitions){sel.id='v2300-platform-'+key;sel.setAttribute('aria-label',label);fill(sel,i,label,D.records);}
 filters.append(query,stage,subject,edition,grade,volume);section.append(filters,count,result,nav);count.setAttribute('aria-live','polite');let pageIndex=0;
 function matching(skip=-1,withQuery=true){const terms=query.value.trim().split(/\s+/u).filter(Boolean);return D.records.filter(a=>definitions.every(([sel,i])=>i===skip||sel.value==='all'||sel.value===a[i])&&(!withQuery||terms.every(t=>v2300Search(a.join(' ')).includes(v2300Search(t)))));}
 function draw(){const rows=matching(),size=12,max=Math.max(1,Math.ceil(rows.length/size));pageIndex=Math.min(pageIndex,max-1);count.textContent=rows.length+' / '+D.records.length+' '+L('候选资源记录','候補リソース','candidate records');result.replaceChildren(...rows.slice(pageIndex*size,(pageIndex+1)*size).map(a=>{const c=el('article','v15-panel v2300-platform-card');c.dataset.platformId=a[5];const title=el('h3','',a[6]);title.lang='zh-CN';title.dataset.rubyExclude='true';const direct=v2300External(v2300PlatformURL(a[5]),L('尝试打开官方单册','公式の個別教材を開く（候補）','Try official volume'));direct.classList.add('v2300-platform-reader');c.append(title,el('p','muted',[a[0],a[1],a[2],a[3],a[4]].join(' · ')),direct,el('small','muted',L('来源索引ID · 可访问性未确认','索引ID・閲覧可否未確認','Index ID · access unverified')));const embed=v2300FrameAction(v2300PlatformURL(a[5]),'official',a[6],open);if(embed)c.append(embed);return c;}));if(!rows.length)result.append(el('p','muted',L('没有匹配的候选资源，请尝试其他条件或官方总目录。','該当候補なし。条件を変更するか公式総目録をご利用ください。','No candidate matches. Change filters or use the official catalog.')));nav.replaceChildren();for(const [text,step,disabled] of [[L('上一页','前へ','Previous'),-1,pageIndex===0],[L('下一页','次へ','Next'),1,pageIndex>=max-1]]){const b=el('button','secondary',text);b.type='button';b.disabled=disabled;b.onclick=()=>{pageIndex+=step;draw();count.scrollIntoView({block:'start'});};nav.append(b);if(step===-1)nav.append(el('span','muted',(pageIndex+1)+' / '+max));}}
 function change(){pageIndex=0;draw();}
 query.oninput=change;for(const [sel] of definitions)sel.onchange=change;
 const clear=el('button','secondary',L('重置筛选','リセット','Reset filters'));clear.type='button';clear.onclick=()=>{query.value='';for(const [sel] of definitions)sel.value='all';change();};filters.append(clear);
 root.append(section);draw();
}


/* Mixed-source library: official candidates, open educational materials, and a
 * permission-gated iframe. Never load unauthorized PDFs or bypass frame restrictions. */
function v2300EmbedAllowed(value,kind){
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port)return false;
 const policy=V2300_TEXTBOOKS.oer.embedPolicy[kind]||[];
 return policy.some(p=>p.origin===u.origin&&u.pathname.startsWith(p.prefix)&&p.evidence&&p.license);
 }catch{return false;}
}
function v2300EmbeddedReader(root){
 const L=v2300L,section=el('section','v15-panel v2300-embed-reader'),body=el('div'),status=el('p','muted');
 section.id='v2300-embedded-reader';section.hidden=true;section.append(el('h2','',L('原站嵌入阅读','埋め込み閲覧','Embedded reading')),status,body);root.append(section);
 function close(){body.replaceChildren();section.hidden=true;}
 function open(url,kind,title){if(!v2300EmbedAllowed(url,kind))return false;
  body.replaceChildren();section.hidden=false;status.textContent=L('正在尝试加载原站页面。若原站拒绝嵌入或显示异常，请使用下方原站链接。本站不代理、不改变原站限制。','元サイトの埋め込みを試行します。表示できない場合は元サイトを開いてください。','Attempting to display the source. If framing is blocked, open the source instead. No proxy or bypass.');
  const actions=el('div','v2300-actions'),stop=el('button','secondary',L('关闭阅读窗口','閉じる','Close reader')),frame=el('iframe');
  stop.type='button';stop.onclick=close;frame.title=title;frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';frame.loading='lazy';frame.src=url;frame.className='v2300-source-frame';actions.append(v2300External(url,L('在原站打开','元サイトで開く','Open source')),stop);body.append(actions,frame);section.scrollIntoView({block:'start'});return true;
 }
 return open;
}
function v2300FrameAction(url,kind,title,open){if(!v2300EmbedAllowed(url,kind))return null;const b=el('button','secondary v2300-frame-open',v2300L('尝试站内嵌入','埋め込みを試す','Try embedded reading'));b.type='button';b.onclick=()=>open(url,kind,title);return b;}
function v2300ThirdParty(b){if(!/^https:\/\/www\.kebiao\.org\/textbooks\/ed_[a-f0-9]{20}$/.test(b.kebiao||''))return null;const a=v2300External(b.kebiao,v2300L('课标网 · 单册详情','課標網・個別教材情報','Kebiao · volume details'));a.classList.add('v2300-community-thirdparty');return a;}
function v2300VolumeKey(b){return 'textbook-volume:'+b.editionKey;}
function v2300VolumeTitle(b){return b.subject+' '+v2300Grade(b.grade)+' '+b.volume;}
function v2300OpenVolume(b){v2300VolumeFocus=b.editionKey;if(page==='textbook-library')v15Render();else navigate('textbook-library');}
function v2300OpenShelf(){v2300ShelfFocus=true;if(page==='textbook-library')v15Render();else navigate('textbook-library');}
function v2300CommunityBooks(root,open){
 const D=V2300_TEXTBOOKS.communityCatalog,L=v2300L,section=el('details','v2300-notice v2300-community'),bar=el('div','v2300-platform-filters'),q=el('input'),subject=el('select'),grade=el('select'),edition=el('select'),term=el('select'),revision=el('select'),results=el('div','v2300-platform-results'),count=el('p','muted'),nav=el('div','v2300-pages');
 section.id='v2300-community-catalog';section.append(el('summary','',L('第三方书目索引 · '+D.records.length+'条（'+D.snapshot+'）','第三者書誌索引 · '+D.records.length+'件（'+D.snapshot+'）','Community bibliography · '+D.records.length+' entries ('+D.snapshot+')')),el('p','muted',L('从公开项目整理书名、版本、册次及官方单册地址；不导入无明确转载许可的PDF镜像。链接为候选，实际版次和可访问性仍需在官方平台核对。','公開書誌から書名・版・巻・公式URLを収録。無許諾PDFは転載せず、公式サイトで版と閲覧可否を確認してください。','Bibliographic facts and official page identifiers only. No unlicensed mirror PDFs. Verify editions and accessibility at the official source.')),v2300External(D.source,L('原书目数据与出处','原書誌データ・出典','Bibliographic source')),v2300External(V2300_TEXTBOOKS.sources.national.url,L('官方总目录','公式総目録','Official catalog')));
 const metrics=el('div','lsj-library-metrics');for(const [n,t] of [[D.versionPolicy.counts.revised,L('2022课标修订版','2022年改訂版','Revised editions')],[D.versionPolicy.counts.current,L('现行版','現行版','Current editions')],[D.versionPolicy.counts.atlas,L('配套图册','地図帳','Atlases')],[D.versionPolicy.thirdPartyDetails,L('课标网详情','課標網の詳細','Kebiao details')]]){const item=el('div','lsj-library-metric');item.append(el('strong','',String(n)),el('span','',t));metrics.append(item);}section.append(metrics,el('p','muted',L('第三方单册详情来自同一书目快照，实际访问尚未逐册核验；不是本站托管PDF。','同じ書誌の個別教材リンク。閲覧可否は未確認です。','Third-party details from the same snapshot; individual access is unverified. No hosted textbook PDF.')),v2300External('https://www.kebiao.org/textbooks',L('课标网教材馆','課標網の教材館','Kebiao catalog')));
 q.type='search';q.id='v2300-community-query';q.placeholder=L('搜索书名、版本','書名・版を検索','Search title or edition');q.setAttribute('aria-label',q.placeholder);
 function opts(sel,id,label,values){sel.id=id;sel.setAttribute('aria-label',label);for(const [val,title] of [['all',label+' · '+L('全部','すべて','All')],...values]){const o=el('option','',title);o.value=val;sel.append(o);}}
 opts(subject,'v2300-community-subject',L('学科','教科','Subject'),[...new Set(D.records.map(b=>b.subject))].map(x=>[x,x]));opts(grade,'v2300-community-grade',L('年级','学年','Grade'),Array.from({length:9},(_,i)=>[String(i+1),v2300Grade(i+1)]));opts(edition,'v2300-community-edition',L('版别','版','Edition'),[...new Set(D.records.map(b=>b.edition))].map(x=>[x,x]));opts(term,'v2300-community-term',L('册次','巻','Volume'),[...new Set(D.records.map(b=>b.volume))].map(x=>[x,x]));opts(revision,'v2300-community-revision',L('修订状态','改訂状況','Revision'),[['revised',L('2022课标修订版','2022年改訂版','Revised')],['current',L('现行版','現行版','Current')],['atlas',L('配套图册','地図帳','Atlas')]]);bar.append(q,subject,grade,term,edition,revision);section.append(bar,count,results,nav);root.append(section);let p=0;
 function draw(){const rows=D.records.filter(b=>(subject.value==='all'||b.subject===subject.value)&&(grade.value==='all'||String(b.grade)===grade.value)&&(edition.value==='all'||b.edition===edition.value)&&(term.value==='all'||b.volume===term.value)&&(revision.value==='all'||b.revision===revision.value)&&v2300Search([b.stage,b.subject,b.edition,v2300Grade(b.grade),b.grade,b.volume,b.status].join(' ')).includes(v2300Search(q.value)));const max=Math.max(1,Math.ceil(rows.length/12));p=Math.min(p,max-1);count.textContent=rows.length+' / '+D.records.length;results.replaceChildren(...rows.slice(p*12,(p+1)*12).map(b=>{const c=el('article','v15-panel v2300-community-card');c.dataset.communityId=b.id;const cover=el('div','v2300-cover'),copy=el('div','v2300-book-copy'),top=el('div','v2300-book-top'),badge=el('span','lsj-revision-badge',b.status);badge.dataset.revision=b.revision;cover.classList.add('v2320-cover');cover.dataset.subject=Object.keys(V2300_TEXTBOOKS.subjects).find(k=>V2300_TEXTBOOKS.subjects[k][0]===b.subject)||'other';cover.dataset.term=({'上册':'upper','下册':'lower','全一册':'full'})[b.volume]||'unspecified';cover.setAttribute('aria-hidden','true');cover.append(el('span','',String(b.grade).padStart(2,'0')),el('strong','',b.subject),el('small','',b.volume));copy.append(badge,el('h3','',b.subject+' '+v2300Grade(b.grade)+' '+b.volume),el('p','muted',b.edition+' · '+b.pages+' '+L('页','ページ','pages')));const mark=bookmarkButton(v2300VolumeKey(b)),click=mark.onclick;mark.onclick=()=>{click();v2300RefreshShelf(root);};top.append(cover,copy,mark);c.append(top);if(b.official){const a=v2300External(b.official,L('官方单册直达（候选）','公式個別教材（候補）','Official volume (candidate)'));a.className='guide-link v2300-community-official';c.append(a);const embed=v2300FrameAction(b.official,'official',b.subject,open);if(embed)c.append(embed);}else c.append(v2300External(V2300_TEXTBOOKS.sources.national.url,L('尚无单册链接 · 官方目录','個別リンク未確認・公式目録','No direct link · official catalog')));const third=v2300ThirdParty(b);if(third)c.append(third);const info=el('details','lsj-volume-source');info.append(el('summary','',L('版次与数据来源','版・データ出典','Edition & provenance')),el('p','muted',b.sourceLabel+' · '+D.snapshot),el('p','muted',L('原索引报告的文件大小：','原索引のファイルサイズ：','Reported file size: ')+(b.reportedBytes/1048576).toFixed(1)+' MiB'),el('p','muted',L('原索引报告的SHA-256（本站未核验原文件）：','原索引のSHA-256（原本未検証）：','Upstream-reported SHA-256 (file not verified here): ')+b.reportedSha256),v2300External(D.source,L('查看来源书目','出典書誌','Source bibliography')));c.append(info);return c;}));if(!rows.length)results.append(el('p','muted',L('没有匹配条目','該当なし','No matching records')));nav.replaceChildren();for(const [label,step,disabled] of [[L('上一页','前へ','Previous'),-1,p===0],[L('下一页','次へ','Next'),1,p>=max-1]]){const b=el('button','secondary',label);b.type='button';b.disabled=disabled;b.onclick=()=>{p+=step;draw();count.scrollIntoView({block:'start'});};nav.append(b);if(step===-1)nav.append(el('span','muted',(p+1)+' / '+max));}}
 const change=()=>{p=0;draw();};q.oninput=subject.onchange=grade.onchange=edition.onchange=term.onchange=revision.onchange=change;const focused=D.records.find(b=>b.editionKey===v2300VolumeFocus);if(focused){v2300VolumeFocus='';subject.value=focused.subject;grade.value=String(focused.grade);edition.value=focused.edition;term.value=focused.volume;revision.value=focused.revision;section.open=true;}draw();if(focused)requestAnimationFrame(()=>{if(!section.isConnected)return;const card=[...results.querySelectorAll('.v2300-community-card')].find(n=>n.dataset.communityId===focused.id);if(card)ls163Reveal(card);});
}

/* Re-render licensed GitHub original lessons without executing upstream HTML/JS. */
function v2300OpenBookLessons(container,open){
 const D=V2300_TEXTBOOKS.oer,L=v2300L,B=D.openBook,list=el('div','v2300-open-book-buttons'),article=el('article','v15-panel v2300-open-lesson');
 article.id='v2300-open-lesson';article.hidden=true;
 function mathText(value){return value.replace(/\$\$/g,'').replace(/\$/g,'').replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,'($1)/($2)').replace(/\\(?:qquad|quad)/g,'  ').replace(/\\ge\b/g,'≥').replace(/\\le\b/g,'≤').replace(/\\begin\{cases\}|\\end\{cases\}/g,'').replace(/\\\\/g,'\n').replace(/&/g,' ').replace(/\*\*/g,'');}
 function render(lesson){article.hidden=false;article.replaceChildren();article.dataset.lessonId=lesson.id;article.append(el('h3','',lesson.title),el('p','muted',L('原创开放教材 · 初中数学 · CC BY 4.0','オープン教材・中学校数学・CC BY 4.0','Original open textbook · junior math · CC BY 4.0')));
  let htmlDepth=0,fence=false,where=article,buffer=[];
  const flush=()=>{if(buffer.length){where.append(el('p','v2300-oer-content',mathText(buffer.join('\n'))));buffer=[];}};
  for(const raw of lesson.markdown.split(/\r?\n/)){const line=raw.trim();
   if(htmlDepth||line.startsWith('<div')){flush();htmlDepth+=(line.match(/<div\b/g)||[]).length-(line.match(/<\/div>/g)||[]).length;htmlDepth=Math.max(0,htmlDepth);continue;}
   if(/^\x60{3}/.test(line)){flush();if(fence){fence=false;where=article;continue;}fence=true;const directive=line.match(/^\x60{3}\{([^}]+)\}\s*(.*)$/);if(directive?.[1]==='dropdown'){where=el('details','v2300-notice');where.append(el('summary','',directive[2]||L('查看说明','説明','Show explanation')));article.append(where);}else if(directive?.[2])where.append(el('h4','',mathText(directive[2])));continue;}
   if(/^:(?:label|class):/.test(line))continue;
   if(/^# /.test(line))continue;
   if(/^##+ /.test(line)){flush();where.append(el('h4','',mathText(line.replace(/^#+\s+/,''))));continue;}
   if(!line){flush();continue;}buffer.push(line.replace(/^>\s*/,''));
  }flush();
  if(lesson.id==='number-line'){
   const controls=el('div','v2300-number-explorer'),axis=el('div','v2300-number-axis'),slider=el('input'),message=el('p','muted');slider.type='range';slider.min='-6';slider.max='6';slider.step='1';slider.value='0';slider.setAttribute('aria-label',L('选择数轴上的整数','数直線上の整数を選ぶ','Select integer on number line'));slider.id='v2300-number-slider';message.setAttribute('aria-live','polite');function draw(){const n=Number(slider.value);axis.replaceChildren(...Array.from({length:13},(_,i)=>el('span',i-6===n?'selected':'',String(i-6))));message.textContent=L('点 A：','点A：','Point A: ')+n+' · '+L('到原点距离：','原点からの距離：','Distance from zero: ')+Math.abs(n);}slider.oninput=draw;controls.append(el('h4','',L('数轴互动','数直線の操作','Explore the number line')),axis,slider,message);article.append(controls);draw();}
  if(lesson.quiz){const quiz=el('div','v2300-open-quiz');for(const q of lesson.quiz){const row=el('section','v15-panel'),choices=el('div','v2300-actions'),msg=el('p','muted');msg.setAttribute('aria-live','polite');row.append(el('p','',q.prompt));for(const op of q.options){const b=el('button','secondary',op.text);b.type='button';b.onclick=()=>{msg.textContent=op.key===q.answer?L('回答正确！','正解！','Correct!'):L('再想一想。','もう一度考えよう。','Try again.');};choices.append(b);}row.append(choices,msg);quiz.append(row);}article.append(quiz);}
  const links=el('div','v2300-actions');links.append(v2300External(lesson.url,L('原版页面','原版ページ','Original lesson')),v2300External(lesson.source,L('原始源码','原ソース','Source Markdown')),v2300External(B.licenseSource,'CC BY 4.0'));const frame=v2300FrameAction(lesson.url,'open',lesson.title,open);if(frame)links.append(frame);
  for(const b of V2300_TEXTBOOKS.communityCatalog.records.filter(b=>b.official&&b.subject==='数学'&&b.grade===7&&b.volume==='上册').slice(0,6))links.append(v2300External(b.official,L('七年级上册官方教材候选 · ','第7学年上巻公式教材候補・','Grade 7 official candidate · ')+b.edition));
  const close=el('button','secondary',L('收起讲解','閉じる','Close'));close.type='button';close.onclick=()=>{article.hidden=true;article.replaceChildren();};article.append(el('p','muted',L('来源：knightren / 开放教材馆，CC BY 4.0。本站重新排版并改写互动组件，不代表出版社教材。','出典：knightren / 開放教材館（CC BY 4.0）。再配置・操作部を変更。','Source: knightren / Open Textbook Library, CC BY 4.0. Reformatted; interactions reimplemented locally. Not a publisher textbook.')),links,close);article.scrollIntoView({block:'start'});
 }
 for(const lesson of B.lessons){const b=el('button','secondary v2300-open-lesson-button',lesson.title);b.type='button';b.dataset.lessonId=lesson.id;b.onclick=()=>render(lesson);list.append(b);}
 container.append(list,article);
}

/* Source-level OER entrances: never imply equivalent curriculum or complete mirror. */
const V2300_OPEN_COURSES=[
  {
    "id": "libremath-primary",
    "subject": "math",
    "stage": "primary",
    "title": "小学数学学习地图",
    "author": "LibreMath",
    "url": "https://libremath.cn/guide/xiaoxue/",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "note": [
      "一至六年级知识体系与学习路线。",
      "小学校1～6年の学習マップ。",
      "Primary grades 1–6 learning map."
    ]
  },
  {
    "id": "libremath-middle",
    "subject": "math",
    "stage": "middle",
    "title": "初中数学学习地图",
    "author": "LibreMath",
    "url": "https://libremath.cn/guide/chuzhong/",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "note": [
      "七至九年级概念、方法及衔接。",
      "中学校の概念・方法・学年間の接続。",
      "Grades 7–9 concepts, methods and progression."
    ]
  },
  {
    "id": "wikibooks-science",
    "subject": "science",
    "stage": "middle",
    "title": "初中科学",
    "author": "中文维基教科书 contributors",
    "url": "https://zh.wikibooks.org/wiki/初中科学",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": [
      "协作编写的综合科学读本，目录与内容持续修订，完成度不一。",
      "共同編集の科学読本。章ごとに完成度が異なります。",
      "Collaborative science reader; chapter completeness varies."
    ]
  },
  {
    "id": "wikibooks-physics",
    "subject": "physics",
    "stage": "middle",
    "title": "初中物理",
    "author": "中文维基教科书 contributors",
    "url": "https://zh.wikibooks.org/wiki/初中物理",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": [
      "声、光、力学、热学、电学等章节；协作编写中。",
      "音・光・力学・熱・電気など。編集中。",
      "Sound, light, mechanics, heat and electricity; collaborative work in progress."
    ]
  },
  {
    "id": "wikibooks-chemistry",
    "subject": "chemistry",
    "stage": "middle",
    "title": "初中化学",
    "author": "中文维基教科书 contributors",
    "url": "https://zh.wikibooks.org/wiki/初中化学",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": [
      "协作化学读本，来源使用2011版课标；非现行官方教材。",
      "共同編集の化学読本。2011年課程基準に基づく。",
      "Collaborative chemistry reader based on the 2011 curriculum; not a current official textbook."
    ]
  },
  {
    "id": "hoksi-math",
    "subject": "math",
    "stage": "upper",
    "title": "香港中學文憑試 數學（必修部分）",
    "author": "Hoksi Education",
    "url": "https://books.hoksi-edu.com/zh-hk/dse-math-compulsory/",
    "license": "CC BY-NC-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
    "note": [
      "香港高中参考书，2026.1.0；按原书前言许可，仅链接，不复制。",
      "香港の高校参考書。2026.1.0。原書の許諾に従う。",
      "Hong Kong senior-secondary reference, version 2026.1.0; external link only."
    ]
  },
  {
    "id": "wikibooks-junior-math",
    "subject": "math",
    "stage": "middle",
    "title": "初中数学",
    "author": "中文维基教科书 contributors",
    "url": "https://zh.wikibooks.org/zh-cn/初中數學",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": [
      "算术、代数与几何协作读本；部分章节尚未完成，不等同于2022课标教材。",
      "算術・代数・幾何の共同編集教材。未完成の章を含みます。",
      "Collaborative arithmetic, algebra and geometry reader; incomplete, not the 2022 curriculum textbook."
    ]
  },
  {
    "id": "wikibooks-biology",
    "subject": "biology",
    "stage": "middle",
    "title": "初中生物",
    "author": "中文维基教科书 contributors",
    "url": "https://zh.wikibooks.org/wiki/初中生物",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": [
      "含生物结构等主题的协作读本；引用旧版教材，内容与课标需核对。",
      "生物の構造等を扱う共同編集教材。現行課程との対応は要確認。",
      "Collaborative biology reader; older curriculum references and incomplete coverage."
    ]
  },
  {
    "id": "phet-fraction",
    "subject": "math",
    "stage": "primary",
    "title": "PhET · 分数构建",
    "author": "PhET Interactive Simulations, University of Colorado Boulder",
    "url": "https://phet.colorado.edu/en/simulations/build-a-fraction",
    "license": "CC BY-NC 4.0",
    "licenseUrl": "https://phet.colorado.edu/en/licensing",
    "note": [
      "互动数学模拟；可在原站选择语言，含简繁中文翻译。仅提供链接。",
      "分数のインタラクティブ教材。原典で言語を選択。",
      "Interactive fraction simulation; choose language at source. External link only."
    ]
  },
  {
    "id": "phet-equations",
    "subject": "chemistry",
    "stage": "middle",
    "title": "PhET · 化学方程式配平",
    "author": "PhET Interactive Simulations, University of Colorado Boulder",
    "url": "https://phet.colorado.edu/en/simulations/balancing-chemical-equations",
    "license": "CC BY-NC 4.0",
    "licenseUrl": "https://phet.colorado.edu/en/licensing",
    "note": [
      "通过互动模拟理解质量守恒及方程式配平。原站可选语言；仅提供链接。",
      "化学反応式と質量保存のシミュレーション。原典へのリンクのみ。",
      "Interactive conservation-of-mass and equation-balancing simulation; external source only."
    ]
  }
];
function v2300OpenCourses(root){
 const L=v2300L,section=el('section','v15-panel lsj-open-courses'),filters=el('div','v2300-platform-filters'),subject=el('select'),stage=el('select'),cards=el('div','v2300-platform-results'),status=el('p','muted');
 section.id='v2300-open-courses';subject.id='v2300-course-subject';stage.id='v2300-course-stage';subject.setAttribute('aria-label',L('学科','教科','Subject'));stage.setAttribute('aria-label',L('学段','学段','Stage'));
 const opts=(sel,rows)=>{for(const [v,t] of rows){const o=el('option','',t);o.value=v;sel.append(o);}};
 opts(subject,[['all',L('全部学科','全教科','All subjects')],['math',L('数学','数学','Math')],['science',L('综合科学','総合科学','Science')],['physics',L('物理','物理','Physics')],['chemistry',L('化学','化学','Chemistry')],['biology',L('生物','生物','Biology')]]);
 opts(stage,[['all',L('全部学段','全学段','All stages')],['primary',L('小学','小学校','Primary')],['middle',L('初中','中学校','Junior secondary')],['upper',L('高中补充','高校補足','Senior secondary supplement')]]);
 filters.append(subject,stage);section.append(el('h2','',L('系统学习资源 · 开放读本与课程','体系的な公開教材・学習資料','Open books & systematic study resources')),el('p','muted',L('以下为开放来源的课程目录或协作读本入口，非中国官方教材；课程体系、完整度、单页许可及第三方素材需分别核对。本站仅提供链接。','公開資料の入口です。公式教科書ではなく、完成度・個別許諾等は原典で確認してください。','External open learning routes and collaborative books, not official Chinese textbooks. Check curriculum, completeness, page licenses and third-party components at source.')),filters,status,cards);
 function draw(){const rows=V2300_OPEN_COURSES.filter(x=>(subject.value==='all'||x.subject===subject.value)&&(stage.value==='all'||x.stage===stage.value));status.textContent=rows.length+' / '+V2300_OPEN_COURSES.length;cards.replaceChildren(...rows.map(x=>{const c=el('article','v15-panel lsj-open-course-card');c.append(el('span','lsj-revision-badge',x.license),el('h3','',x.title),el('p','muted',x.author),el('p','',L(...x.note)),v2300External(x.url,L('打开课程原站','原典を開く','Open source')),v2300External(x.licenseUrl,x.license));return c;}));if(!rows.length)cards.append(el('p','muted',L('没有匹配资源。','該当なし。','No matching resource.')));}
 subject.onchange=stage.onchange=draw;root.append(section);draw();
}

function v2300Oer(root,open){
 const L=v2300L,D=V2300_TEXTBOOKS.oer,section=el('section','v15-panel v2300-oer'),status=el('p','muted'),bar=el('div','v2300-platform-filters'),q=el('input'),grade=el('select'),type=el('select'),cards=el('div','v2300-platform-results'),detail=el('article','v15-panel v2300-oer-detail'),nav=el('div','v2300-pages'),load=el('button','secondary',L('载入开放数学资源','公開数学資料を読み込む','Load open math resources'));
 section.id='v2300-oer';detail.id='v2300-oer-detail';detail.hidden=true;status.setAttribute('role','status');load.id='v2300-oer-load';load.type='button';q.type='search';q.id='v2300-oer-query';q.placeholder=L('搜索概念、章节、易错点…','概念・章を検索','Search concepts or chapters');q.setAttribute('aria-label',q.placeholder);grade.id='v2300-oer-grade';grade.setAttribute('aria-label',L('年级','学年','Grade'));type.id='v2300-oer-type';type.setAttribute('aria-label',L('内容类型','内容区分','Content type'));
 const options=(sel,all,items)=>{sel.replaceChildren();for(const [value,label] of [['all',all],...items]){const o=el('option','',label);o.value=value;sel.append(o);}};
 options(grade,L('全部年级','全学年','All grades'),Array.from({length:9},(_,i)=>[String(i+1),v2300Grade(i+1)]));options(type,L('全部类型','全種類','All types'),[]);
 const attribution=el('div','v2300-actions');attribution.append(v2300External(D.source,'LibreMath'),v2300External(D.terms,L('来源许可说明','ライセンス情報','Source license')),v2300External(D.licenseUrl,'CC BY 4.0'));
 const openBook=el('div','v2300-publisher-entry');openBook.append(el('h3','',L('开放教材馆 · 原创互动示例','公開教科書の例','Open textbook example')),el('p','muted',L('CC BY 4.0 原创内容及目录骨架，不是官方课本。原站嵌入兼容性未验证。','CC BY 4.0の自作教材例。公式教科書ではありません。','Original CC BY 4.0 sample; not an official textbook. Framing compatibility unverified.')),v2300External(D.openBook.url,L('打开原站','元サイトを開く','Open source')),v2300External(D.openBook.source,L('源码与许可','ソース・許諾','Source and license')));const ob=v2300FrameAction(D.openBook.url,'open',D.openBook.name,open);if(ob)openBook.append(ob);v2300OpenBookLessons(openBook,open);
 section.append(el('h2','',L('开放教育资源 · 站内数学学习','オープン教育資料・数学','OER · in-site math learning')),el('p','muted',L('LibreMath 的开放授权知识内容按年级检索、站内阅读。这里展示结构化知识讲解，不是出版社原书；完整原页、署名与许可随条目保留。','LibreMathの公開数学資料を学年別に閲覧できます。出版社の教科書ではありません。','Read licensed LibreMath structured explanations in-site by grade, with attribution. Not publisher textbooks.')),attribution,load,status,bar,detail,cards,nav,openBook);bar.append(q,grade,type);root.append(section);bar.hidden=true;nav.hidden=true;
 let rows=[],p=0,loaded=false,mode='';
 const label=k=>({def:L('概念','概念','Concept'),theorem:L('定理','定理','Theorem'),formula:L('公式','公式','Formula'),textbook:L('教材同步','教科書対応','Curriculum alignment'),idea:L('思想方法','考え方','Method'),model:L('数学模型','数学モデル','Model'),problem:L('例题','例題','Example'),application:L('应用','応用','Application'),story:L('数学故事','数学の話','Story')})[k]||k;
 function valueText(v){if(typeof v==='string'||typeof v==='number')return String(v);if(Array.isArray(v))return v.map(valueText).filter(Boolean).join('\n');if(v&&typeof v==='object')return Object.entries(v).map(([k,x])=>k+': '+valueText(x)).join('\n');return '';}
 function show(b){detail.replaceChildren();detail.hidden=false;detail.append(el('h3','',b.title),el('p','muted',v2300Grade(b.grade)+' · '+label(b.type)+(b.term?' · '+b.term:'')),el('p','',b.summary||''));for(const [key,title] of [['concepts',L('知识点','概念','Concepts')],['prerequisites',L('适用条件','前提','Prerequisites')],['examples',L('正反例','正例・反例','Examples')],['pitfalls',L('易错点','間違いやすい点','Pitfalls')],['faq',L('问答','質問と回答','Questions and answers')],['evidence',L('依据','根拠','References')]]){const value=valueText(b[key]);if(value)detail.append(el('h4','',title),el('p','v2300-oer-content',value));}
 const links=el('div','v2300-actions');links.append(v2300External(b.url,L('LibreMath 原文','LibreMath 原文','LibreMath original')),v2300External(D.licenseUrl,'CC BY 4.0'));const bookTerm=b.term==='上'?'上册':b.term==='下'?'下册':'';if(bookTerm){for(const book of V2300_TEXTBOOKS.communityCatalog.records.filter(x=>x.official&&x.grade===b.grade&&x.subject==='数学'&&x.volume===bookTerm).slice(0,6))links.append(v2300External(book.official,L('同年级数学教材候选 · ','同学年の数学教科書候補・','Related grade math candidate · ')+book.edition));}const frame=v2300FrameAction(b.url,'open',b.title,open);if(frame)links.append(frame);detail.append(el('p','muted',mode==='adapted-seed'?L('内容改编自 LibreMath；例题与表达有调整。','LibreMathをもとに改編。','Adapted from LibreMath; examples and wording modified.'):L('内容来自 LibreMath；本站选取并重新排版结构化字段，未复制第三方图像。','LibreMathの構造化データを再配置。','LibreMath structured fields selected and reformatted; third-party images omitted.')),links);const close=el('button','secondary',L('收起讲解','閉じる','Close explanation'));close.type='button';close.onclick=()=>{detail.hidden=true;detail.replaceChildren();};detail.append(close);detail.scrollIntoView({block:'start'});}
 function draw(){const hits=rows.filter(b=>(grade.value==='all'||String(b.grade)===grade.value)&&(type.value==='all'||b.type===type.value)&&v2300Search([b.title,b.summary,valueText(b.concepts),valueText(b.pitfalls)].join(' ')).includes(v2300Search(q.value)));const max=Math.max(1,Math.ceil(hits.length/12));p=Math.min(p,max-1);status.textContent=hits.length+' / '+rows.length+' · '+(mode==='adapted-seed'?L('离线改编示例','オフライン改編例','Adapted offline examples'):L('上游结构化资源快照','公開データのスナップショット','Upstream structured snapshot'));cards.replaceChildren(...hits.slice(p*12,(p+1)*12).map(b=>{const c=el('article','v15-panel v2300-oer-card');c.append(el('h3','',b.title),el('p','muted',v2300Grade(b.grade)+' · '+label(b.type)),el('p','',String(b.summary||'').slice(0,220)));const btt=el('button','secondary v2300-oer-read',L('站内阅读讲解','サイト内で読む','Read in-site'));btt.type='button';btt.onclick=()=>show(b);c.append(btt,v2300External(b.url,L('原文','原文','Original')));return c;}));if(!hits.length)cards.append(el('p','muted',L('没有匹配资源','該当なし','No matching resources')));nav.replaceChildren();for(const [title,step,disabled] of [[L('上一页','前へ','Previous'),-1,p===0],[L('下一页','次へ','Next'),1,p>=max-1]]){const b=el('button','secondary',title);b.type='button';b.disabled=disabled;b.onclick=()=>{p+=step;draw();status.scrollIntoView({block:'start'});};nav.append(b);if(step===-1)nav.append(el('span','muted',(p+1)+' / '+max));}}
 async function read(){if(loaded)return;load.disabled=true;status.textContent=L('正在加载开放资源…','公開資料を読み込み中…','Loading OER…');try{let data;for(const path of ['assets/oer/libremath.json','assets/oer/libremath-seed.json']){try{const r=await fetch(path);if(!r.ok)continue;const d=await r.json();if(d.source==='https://libremath.cn'&&d.license==='CC BY 4.0'&&Array.isArray(d.entries)&&d.entries.length){data=d;break;}}catch{}}if(!data)throw Error('no OER snapshot');rows=data.entries.filter(b=>Number.isInteger(b.grade)&&b.grade>=1&&b.grade<=9&&typeof b.title==='string'&&typeof b.type==='string'&&v2300EmbedAllowed(b.url,'open'));if(!rows.length)throw Error('empty OER');mode=data.mode;options(type,L('全部类型','全種類','All types'),[...new Set(rows.map(b=>b.type))].map(k=>[k,label(k)]));loaded=true;bar.hidden=nav.hidden=false;load.hidden=true;draw();}catch(e){status.textContent=L('开放资源加载失败，请重试或打开原站。','資料を読み込めません。再試行または元サイトを開いてください。','Unable to load OER; retry or open source.');load.disabled=false;}}
 load.onclick=read;q.oninput=grade.onchange=type.onchange=()=>{p=0;draw();};
}

/* Personal shelf: reuse existing bookmarks and manual reading data without copying files. */
function v2300ShelfRows(){
 const D=v25Books(),progress=v2300ReadProgress(),saved=new Set(state.favorites);
 const adoption=D.rows.filter(b=>saved.has('textbook:'+b.id)).map(b=>({type:'adoption',key:'textbook:'+b.id,b}));
 const volumes=D.communityCatalog.records.filter(b=>saved.has(v2300VolumeKey(b))).map(b=>({type:'volume',key:v2300VolumeKey(b),b}));
 const recent=Object.entries(progress).sort((a,b)=>b[1].updated-a[1].updated).map(([id,p])=>({b:D.rows.find(x=>x.id===id),p})).filter(x=>x.b);
 return {adoption,volumes,recent};
}
function v2300RefreshShelf(root){
 const box=root?.querySelector('#v2300-personal-shelf');
 if(box?.v2300Refresh)box.v2300Refresh();
}
function v2300Shelf(root,openDesk){
 const L=v2300L,section=el('section','v15-panel lsj-personal-shelf'),metrics=el('div','lsj-library-metrics'),filters=el('div','lsj-shelf-filters'),cards=el('div','lsj-shelf-grid'),recent=el('div','lsj-shelf-grid'),count=el('p','muted'),q=el('input'),kind=el('select');
 const pdfHistory=el('div','lsj-shelf-grid'),loadPdf=el('button','secondary',L('载入开放PDF阅读记录','公開PDFの閲覧記録を読み込む','Load open PDF reading history'));loadPdf.id='v2300-shelf-load-pdf';loadPdf.type='button';loadPdf.onclick=()=>root.v2300LoadMirrors?.();pdfHistory.id='v2300-shelf-pdf-history';
 section.id='v2300-personal-shelf';q.type='search';q.id='v2300-shelf-query';q.placeholder=L('搜索已收藏教材','保存した教科書を検索','Search saved books');q.setAttribute('aria-label',q.placeholder);kind.id='v2300-shelf-kind';kind.setAttribute('aria-label',L('书架类别','書架の種類','Shelf category'));for(const [v,t] of [['all',L('全部收藏','すべて','All saved')],['adoption',L('学校选用记录','採用目録','Adoption records')],['volume',L('精确单册版本','個別教材・版','Exact editions')]]){const o=el('option','',t);o.value=v;kind.append(o);}
 filters.append(q,kind);section.append(el('h2','',L('我的教材书架','マイ教科書書架','My textbook shelf')),el('p','muted',L('按具体单册版本收藏；学校选用记录的手动页码与开放PDF自动进度分别保存，不读取外站历史。','個別版を保存。採用目録の手動記録と公開PDFの自動記録は別々に保持し、外部サイトの履歴は取得しません。','Save exact editions. Manual adoption records and automatic open-PDF progress remain separate; no external reading history is tracked.')),metrics,filters,count,cards,el('h3','',L('最近手动阅读记录','最近の手動閲覧記録','Recent manual reading')),recent,el('h3','',L('开放PDF阅读记录','公開PDFの閲覧記録','Open PDF reading history')),loadPdf,pdfHistory);
 const open=(b,type)=>{if(type==='volume')v2300OpenVolume(b);else openDesk(b);};
 function draw(){
  const {adoption,volumes,recent:history}=v2300ShelfRows();metrics.replaceChildren();for(const [n,t] of [[adoption.length,L('学校选用收藏','採用目録の保存','Saved adoption records')],[volumes.length,L('精确单册收藏','個別版の保存','Saved exact editions')],[history.length,L('手动阅读记录','手動閲覧記録','Manual records')],[history.filter(x=>x.p.status==='finished').length,L('已完成','完了','Finished')]]){const m=el('div','lsj-library-metric');m.append(el('strong','',String(n)),el('span','',t));metrics.append(m);}
  const rows=[...adoption,...volumes].filter(x=>(kind.value==='all'||x.type===kind.value)&&v2300Search(x.type==='volume'?[v2300VolumeTitle(x.b),x.b.edition,x.b.status].join(' '):v2300BookHay(x.b)).includes(v2300Search(q.value)));
  count.textContent=rows.length+' / '+(adoption.length+volumes.length);cards.replaceChildren();recent.replaceChildren();
  for(const x of rows){const {b,type,key}=x,c=el('article','lsj-shelf-card'),heading=el('div','lsj-shelf-card-head'),title=el('h4','',type==='volume'?v2300VolumeTitle(b):b.title),mark=bookmarkButton(key),click=mark.onclick;title.lang='zh-CN';mark.onclick=()=>{click();draw();if(v2300Filters.saved)root.v2300DrawAdoption?.();};heading.append(title,mark);c.append(heading,el('p','muted',type==='volume'?b.edition+' · '+b.status:V2300_TEXTBOOKS.publishers[b.publisher]+' · '+v2300Scheme(b.scheme)));const a=el('button','secondary',L('查看详情','詳細を見る','View details'));a.type='button';a.onclick=()=>open(b,type);c.append(a);if(type==='volume'){if(b.official)c.append(v2300External(b.official,L('官方单册（候选）','公式個別教材（候補）','Official volume (candidate)')));const third=v2300ThirdParty(b);if(third)c.append(third);}cards.append(c);}
  if(!rows.length)cards.append(el('p','muted',L('暂无匹配的收藏，点击教材卡片上的☆即可添加。','該当する保存教材なし。教科書カードの☆で保存できます。','No matching saved books. Use the star on a book card.')));
  for(const {b,p} of history.slice(0,8)){const c=el('article','lsj-shelf-card'),a=el('button','secondary',L('继续记录','記録を続ける','Continue record'));a.type='button';a.onclick=()=>openDesk(b);c.append(el('h4','',b.title),el('p','muted',(p.status==='finished'?L('已完成','完了','Finished'):L('阅读中','閲覧中','Reading'))+' · '+L('第'+p.page+'页','ページ '+p.page,'Page '+p.page)),a);recent.append(c);}
  if(!history.length)recent.append(el('p','muted',L('暂无手动阅读记录。','手動閲覧記録なし。','No manual reading records.')));
  pdfHistory.replaceChildren();const records=v2300PdfProgress(),available=root.v2300MirrorRows?.()||[],matches=available.filter(x=>x.available===true&&records[x.id+':'+x.sha256]).sort((a,b)=>records[b.id+':'+b.sha256].updated-records[a.id+':'+a.sha256].updated);
  for(const x of matches){const p=records[x.id+':'+x.sha256],c=el('article','lsj-pdf-shelf-card'),button=el('button','secondary',L('继续阅读','続きから読む','Resume reading'));button.type='button';button.onclick=()=>root.v2300OpenMirror?.(x);c.append(el('h4','',x.title),el('p','muted',L('第'+p.page+'页','ページ '+p.page,'Page '+p.page)+' · '+x.license),button);pdfHistory.append(c);}
  if(!matches.length)pdfHistory.append(el('p','muted',L('暂无已载入且版本匹配的PDF记录。','読み込み済みの同一版PDF記録なし。','No loaded PDF history matching the current edition.')));
 }
 q.oninput=kind.onchange=draw;section.v2300Refresh=draw;root.append(section);draw();return section;
}
function v2300PersonalSummary(root){
 const L=v2300L,old=root.querySelector('#lsj-personal-library-summary');if(old)old.remove();const {adoption,volumes,recent}=v2300ShelfRows(),section=el('section','v15-panel lsj-personal-library-summary'),go=el('button','secondary',L('打开我的教材书架','マイ教科書書架を開く','Open my textbook shelf'));section.id='lsj-personal-library-summary';go.type='button';go.onclick=v2300OpenShelf;section.append(el('h2','',L('教材与阅读','教科書・閲覧','Textbooks & reading')),el('p','muted',L('已收藏教材','保存した教科書','Saved textbooks')+' '+(adoption.length+volumes.length)+' · '+L('手动阅读记录','手動閲覧記録','Manual records')+' '+recent.length+' · '+L('本机PDF记录','端末PDF記録','Local PDF records')+' '+Object.keys(v2300PdfProgress()).length),go);const metrics=root.querySelector('.v15-metrics');if(metrics)metrics.after(section);else root.append(section);
}

// Keep the mounted controls and reader state when moving between library sections.
function librarySections(root,head,initial){
 const L=v2300L,nav=el('nav','lsj-library-jumps'),select=el('select','library-select');
 const label=L('教材馆分区','ライブラリーの区分','Library section');
 nav.setAttribute('aria-label',label);select.setAttribute('aria-label',label);nav.append(select);
 const panes=[
  ['catalog',L('学校选用目录','採用目録','Adoption catalog'),'#lsj-adoption-heading,.v2300-controls,.v2300-count,.v2300-results,.v2300-pages,#v2300-reading-desk'],
  ['shelf',L('我的书架','マイ書架','My shelf'),'#v2300-personal-shelf'],
  ['volumes',L('单册与版本','個別教材・版','Volumes & editions'),'#v2300-community-catalog'],
  ['index',L('国家平台索引','国家平台索引','National index'),'#v2300-platform-index,#v2300-national-series'],
  ['publishers',L('出版社书目','出版社書誌','Publishers'),'#v2320-publisher-catalog,.v2300-publisher-links,.v2300-portals,.publisher-direct'],
  ['courses',L('开放课程','公開教材','Open courses'),'#v2300-open-courses,#v2300-oer'],
  ['pdf',L('开放 PDF','公開 PDF','Open PDFs'),'#v2300-mirror-shelf'],
  ['reader',L('PDF 阅读器','PDF ビューアー','PDF reader'),'#v2300-local-reader']
 ];
 const nodes=[...root.children];
 for(const [key,title,selectors] of panes){
  const button=el('button','secondary',title),option=el('option','',title);
  option.value=key;select.append(option);button.type='button';button.dataset.section=key;
  button.onclick=()=>activate(key,true);nav.append(button);
  for(const node of nodes)if(node.matches(selectors))node.dataset.pane=key;
 }
 function activate(key,move=false){
  select.value=key;
  shortcut.textContent=key==='shelf'?nav.querySelector('button[data-section=catalog]').textContent:shelfButton.textContent;
  for(const b of nav.querySelectorAll('button[data-section]'))b.setAttribute('aria-pressed',String(b.dataset.section===key));
  for(const node of nodes)if(node.dataset.pane)node.classList.toggle('pane-away',node.dataset.pane!==key);
  const primary=key==='volumes'?$('v2300-community-catalog'):key==='publishers'?$('v2320-publisher-catalog'):null;
  if(primary)primary.open=true;
  if(move)nav.scrollIntoView({block:'nearest'});
 }
 select.onchange=()=>activate(select.value,true);
 const shelfButton=nav.querySelector('button[data-section=shelf]');
 const shortcut=v15Btn(shelfButton.textContent,()=>activate(select.value==='shelf'?'catalog':'shelf',true),'secondary');
 shortcut.classList.add('library-shortcut');
 nav.append(shortcut);
 const reading=Seasons.readerButton();
 head.append(reading);
 head.after(nav);activate(initial);root.openLibrarySection=activate;
}
function v2300Library(root){
 const initial=v2300ShelfFocus?'shelf':v2300VolumeFocus?'volumes':'catalog';

 const D=V2300_TEXTBOOKS,L=v2300L,head=el('div','v1700-head v2300-head'),heading=el('h1','v2310-library-title',v172L(V2300_TITLE));
 if(activeLocale()==='ja'){heading.replaceChildren();heading.lang='ja';for(const [i,phrase] of ['中国教科書','オンライン','ライブラリー'].entries()){if(i)heading.append(document.createElement('wbr'));heading.append(el('span','v2310-title-phrase',phrase));}}
 head.append(el('span','v1700-kicker',v111T('义务教育教材','義務教育の教科書','Compulsory education','의무교육 교과서','Giáo dục bắt buộc','မသင်မနေရ ပညာရေး')),heading,el('p','muted',L('小学至初中九年义务教育 · 六三及五四学制。按学制、年级、册次、科目及出版社查找2026年教材选用记录。','9年間の義務教育（6・3制、5・4制）。2026年の採用例を検索し、公式の閲覧先を利用できます。','Grades 1–9, 6+3 and 5+4 systems. Search documented 2026 adoption examples and official reading links.')));root.append(head);
 const notice=el('details','v2300-notice');notice.append(el('summary','',L('收录范围、版权与阅读说明','収録範囲・著作権・閲覧方法','Scope, copyright & access')),el('p','muted',L('教材条目来自公开的学校选用目录，并非全国所有审定版本，也不代表2026新版出版日期。优先展示与选用记录匹配的国家平台候选及课标网单册详情，人教社20条链接保留为备选。实际访问及版本一致性仍需核对。本站不复制或托管未经授权的官方教材PDF，不绕过登录、下载或嵌入限制。不同地区可能使用不同版本。','学校の公開採用目録に基づく例で、全国の全検定版ではなく、2026年刊行版を意味しません。国家平台の候補と課標網の個別教材を優先し、人教社の20件は予備リンクとします。閲覧可否・採用版との一致は未確認です。未許諾の公式PDFを転載せず、ログインや閲覧制限を回避しません。','These are school adoption examples, not a nationwide list or publication dates. Prioritize matched national-platform and Kebiao detail pages; retain 20 PEP URLs as fallbacks. Actual access and editions remain unverified. No unauthorized official textbook PDFs are mirrored or access restrictions bypassed.')),v2300External(D.sources.selection.url,L('教材选用管理办法','教科書選用管理規則','Textbook selection rules')));root.append(notice);
 const portals=el('section','v2300-portals');for(const [key,z,j,e,descZ,descJ,descE] of [['national','国家中小学智慧教育平台','国家中小学校智慧教育プラットフォーム','National Smart Education Platform','多出版社、多学段；在官方目录选择具体册次。','複数出版社・学段。公式目録で巻を選択。','Multiple publishers; select a volume on the official site.'],['pep','人民教育出版社','人民教育出版社','People’s Education Press','官方电子教材分类；实际阅读条件以原站为准。','公式電子教科書の分類。閲覧条件は提供元に従います。','Official textbook categories; access depends on the provider.']]){
 const card=el('article','v15-panel v2300-portal');card.append(el('h2','',L(z,j,e)),el('p','muted',L(descZ,descJ,descE)),v2300External(D.sources[key].url,L('打开官方平台','公式サイトを開く','Open official platform')));portals.append(card);}root.append(portals);
 const quick=el('details','v2300-notice');quick.append(el('summary','',L('人教社官方电子教材分科入口（23项）','人教社の教科別公式入口（23件）','PEP subject entrances (23)')));
 for(const stage of ['primary','middle']){const group=el('div','v2300-entrances');group.append(el('h3','',v2300Stage(stage)));for(const item of D.entries.filter(x=>x.stage===stage))group.append(v2300External(item.url,v2300Subject(item.subject)));quick.append(group);}quick.classList.add("publisher-direct");root.append(quick);const openEmbedded=v2300EmbeddedReader(root);v2300Oer(root,openEmbedded);v2300OpenCourses(root);v2300CommunityBooks(root,openEmbedded);v2300PlatformIndex(root,openEmbedded);v2300PublisherEntrances(root);v2320PublisherCatalog(root);v2300NationalSeries(root);const openDesk=v2300ReadingDesk(root,openEmbedded);const personalShelf=v2300Shelf(root,openDesk);const openPdf=v2300LocalReader(root);v2300MirrorShelf(root,openPdf);v2300RefreshShelf(root);
 const controls=el('section','v2300-controls'),q=el('input'),results=el('div','v2300-results'),status=el('p','muted v2300-count'),pages=el('div','v2300-pages');q.type='search';q.placeholder=L('搜索语文、七年级、人教版、北师大…','教科・学年・出版社を検索…','Search subject, grade or publisher…');q.setAttribute('aria-label',q.placeholder);q.value=v2300Filters.query;q.id='v2300-query';controls.append(q);
 const fields={};function select(key,label,items){const s=el('select');s.id='v2300-'+key;s.setAttribute('aria-label',label);for(const [value,title] of [['all',label+' · '+L('全部','すべて','All')],...items]){const o=el('option','',title);o.value=value;s.append(o);}s.value=v2300Filters[key];fields[key]=s;controls.append(s);return s;}
 select('scheme',L('学制','学制','School system'),['63','54'].map(k=>[k,v2300Scheme(k)]));
 select('stage',L('学段','学段','Stage'),['primary','middle'].map(k=>[k,v2300Stage(k)]));
 select('grade',L('年级','学年','Grade'),Array.from({length:9},(_,i)=>[String(i+1),v2300Grade(i+1)]));
 select('term',L('册次','巻','Volume'),['upper','lower','full'].map(k=>[k,v2300Term(k)]));
 select('subject',L('学科','教科','Subject'),Object.keys(D.subjects).map(k=>[k,v2300Subject(k)]));
 select('publisher',L('出版社／版别','出版社・版','Publisher / edition'),Object.entries(D.publishers));
 const reader=el('input');reader.type='checkbox';reader.checked=v2300Filters.reader;reader.id='v2300-reader-only';const rl=el('label','v2300-reader-filter');rl.append(reader,el('span','',L('仅有单册候选或备选入口','個別候補・予備リンクあり','Volume candidates or fallback only')));controls.append(rl);const saved=el('input');saved.id='v2300-saved-only';saved.type='checkbox';saved.checked=v2300Filters.saved;const sl=el('label','v2300-saved');sl.append(saved,el('span','',L('仅收藏','お気に入りのみ','Saved only')));controls.append(sl);
 const reset=el('button','secondary',L('重置','リセット','Reset'));reset.type='button';controls.append(reset);
 const filterButton=el('button','secondary library-filter-toggle');
 filterButton.type='button';filterButton.setAttribute('aria-expanded','false');
 filterButton.setAttribute('aria-controls',[...Object.values(fields),reader,saved].map(n=>n.id).join(' '));
 filterButton.onclick=()=>filterButton.setAttribute('aria-expanded',String(filterButton.getAttribute('aria-expanded')!=='true'));
 q.after(filterButton);
 status.setAttribute('aria-live','polite');const catalogHead=el('div','lsj-catalog-heading');catalogHead.id='lsj-adoption-heading';catalogHead.append(el('h2','',L('2026 学校教材选用目录','2026年 学校の採用目録','2026 school adoption catalog')),el('p','muted',L('按学制、年级、出版社与科目筛选学校选用记录。','学制・学年・出版社・教科から採用例を絞り込みます。','Filter school adoption examples by system, grade, publisher and subject.')));const overview=el('div','v2310-catalog-overview');const counts=[D.rows.filter(b=>v2310ReadingCandidates(b).length>0).length,D.rows.filter(b=>v2310ReadingCandidates(b).some(x=>x.kebiao)).length,D.rows.length];for(const [i,label] of [L('有单册候选','個別候補あり','Volume candidates'),L('有课标网入口','課標網あり','Kebiao details'),L('全部选用记录','採用例の総数','Adoption records')].entries()){const cell=el('div','v2310-catalog-stat');cell.append(el('strong','',String(counts[i])),el('span','muted',label));overview.append(cell);}const stats=el('details','library-stats');stats.append(el('summary','',L('目录统计','目録の集計','Catalog statistics')),overview);
 stats.append(el('p','muted',L('封面为本站生成的书目示意图，不是出版社原书封面。','表紙は書誌用のイメージで、原本の表紙ではありません。','Covers are generated catalog illustrations, not original publisher artwork.')));stats.append(head.querySelector('p'),catalogHead.querySelector('p'));
 catalogHead.append(stats);
 const deskShortcut=el('div','library-return');
 catalogHead.append(deskShortcut);
 function updateDesk(){
  const latest=v2300ShelfRows().recent.find(({p})=>p.status==='reading');
  deskShortcut.replaceChildren();
  if(!latest)return;
  const {b,p}=latest;
  const resume=v15Btn(v111T('上次记录','前回の記録','Last record','최근 기록','Lần đọc trước','နောက်ဆုံးမှတ်တမ်း')+' · '+b.title+' · '+v2300Scheme(b.scheme)+' · '+p.page+' →',()=>openDesk(b),'secondary');
  deskShortcut.append(resume);
 }
 root.updateBookReturn=updateDesk;
 updateDesk();
 const picks=el('div','library-picks');
 const subjects=['chinese','math','english'];
 for(const subject of subjects){
  const b=v15Btn(v2300Subject(subject),()=>{
   const s=fields.subject;
   s.value=s.value===subject?'all':subject;
   s.dispatchEvent(new Event('change'));
  },'secondary');
  b.dataset.subject=subject;
  picks.append(b);
 }
 const clear=v15Btn(reset.textContent,()=>{reset.click();q.focus({preventScroll:true})},'secondary');
 clear.classList.add('library-clear');
 picks.append(clear);
 q.after(picks);
 root.append(catalogHead,controls,status,results,pages);head.after(catalogHead,controls,status,results,pages);
 function card(b){const c=el('article','v15-panel v2300-book');c.dataset.bookId=b.id;c.dataset.subject=b.subject;const top=el('div','v2300-book-top'),cover=v2320Cover(b.subject,b.grade,b.term);const copy=el('div','v2300-book-copy');const title=el('h3','',b.title);title.lang='zh-CN';title.dataset.rubyExclude='true';copy.append(el('span','muted',v2300Scheme(b.scheme)+' · '+v2300BookGrade(b)+' · '+v2300Term(b.term)),title,el('p','muted',D.publishers[b.publisher]+(b.extra?' · '+b.extra:'')));const mark=bookmarkButton('textbook:'+b.id),markClick=mark.onclick;mark.onclick=()=>{markClick();if(v2300Filters.saved)draw();v2300RefreshShelf(root);};top.append(cover,copy,mark);c.append(top);
 const actions=el('div','v2300-actions v2310-card-actions'),entry=b.scheme==='63'&&b.publisher==='pep'&&D.entries.find(e=>e.stage===b.stage&&e.subject===b.subject),detailBtn=el('button','secondary v2300-detail-open',L('详情／记录','詳細・記録','Details / record'));detailBtn.type='button';detailBtn.onclick=()=>openDesk(b);
 const matches=v2310ReadingActions(b,actions,()=>openDesk(b));actions.append(detailBtn);c.append(actions);c.dataset.entry=matches.length?"candidate":"catalog";
 const note=el('p','muted v2300-source');note.textContent=matches.length?L('单册候选 · 版次与实际访问待核对','個別候補・版と閲覧可否は未確認','Volume candidate · edition/access unverified'):L('学校选用记录 · 请查看来源','採用例・出典を確認','Adoption record · check sources');const more=el('details','v2310-card-sources');more.append(el('summary','',L('来源与备选入口','出典・予備リンク','Sources & fallbacks')));const extras=el('div','v2300-actions');if(b.reader)extras.append(v2300External(b.reader.url,L('出版社备选（可能403）','出版社の予備リンク（403の可能性）','Publisher fallback (may return 403)')),v2300External(D.sources[b.reader.source].url,L('链接来源','リンクの出典','Link source')));extras.append(v2300External(entry?entry.url:D.sources.national.url,entry?L('人教社目录','人教社目録','PEP catalog'):L('国家平台总目录','国家平台の総目録','National catalog')),v2300External(D.sources[b.source].url,L('目录来源','採用目録の出典','Catalog source')));more.append(extras);c.append(note,more);
 if(b.subject==='chinese'){const a=v15A('classical-poetry',L('关联古诗文学习 →','関連する漢詩・漢文 →','Classical literature →'));a.onclick=e=>{e.preventDefault();v2100Filter=b.stage;v2100Query='';v2100Selected='';v2100Status='all';v2100Era='all';v2100Author='all';v2100Kind='all';v2100Recite=false;navigate('classical-poetry');};c.append(a);}return c;}
 const limit=matchMedia('(max-width:760px)').matches?6:12;
 function draw(){
 const active=Object.values(fields).filter(s=>s.value!=='all').map(s=>s.selectedOptions[0]?.textContent);
 for(const item of picks.querySelectorAll('button[data-subject]'))
  item.setAttribute('aria-pressed',String(item.dataset.subject===fields.subject.value));
 clear.hidden=!(q.value||active.length||reader.checked||saved.checked);
 if(reader.checked)active.push(rl.textContent);
 if(saved.checked)active.push(sl.textContent);
 filterButton.textContent=active.length?L('筛选','絞り込み','Filters')+' · '+active.join(' / '):L('筛选年级、科目与版本','学年・教科・版で絞り込み','Filter by grade, subject and edition');
 const rows=D.rows.filter(b=>v2300Matches(b,v2300Filters,state.favorites));const max=Math.max(1,Math.ceil(rows.length/limit));v2300Page=Math.min(max-1,Math.max(0,v2300Page));status.textContent=rows.length+' / '+D.rows.length+' '+L('教材目录记录','教材目録レコード','catalog records');results.replaceChildren(...rows.slice(v2300Page*limit,(v2300Page+1)*limit).map(card));if(!rows.length)results.append(el('p','muted',L('没有匹配记录，可调整筛选或前往官方平台搜索。','該当する記録はありません。条件を変更するか公式サイトで探してください。','No matching records. Change filters or search the official site.')),v15Btn(reset.textContent,()=>clear.click(),'secondary'));
 pages.replaceChildren();for(const [label,step,disabled] of [[L('上一页','前へ','Previous'),-1,v2300Page===0],[L('下一页','次へ','Next'),1,v2300Page>=max-1]]){const b=el('button','secondary',label);b.type='button';b.disabled=disabled;b.onclick=()=>{v2300Page+=step;draw();status.scrollIntoView({block:'start'});};pages.append(b);if(step===-1)pages.append(el('span','muted',(v2300Page+1)+' / '+max));}}
 function change(){
  v2300Page=0;
  // Remember validated dropdown choices in this tab. Never cache free text or PDF data here.
  try{sessionStorage.setItem('lsj-library-selects',JSON.stringify(Object.fromEntries(Object.keys(fields).map(k=>[k,v2300Filters[k]]))));}catch{}
  draw();
 }
 for(const [key,s] of Object.entries(fields))s.onchange=()=>{v2300Filters[key]=s.value;if(['stage','scheme','grade'].includes(key)){const f=v2300Filters;if(f.grade!=='all'&&f.scheme!=='all'){const st=Number(f.grade)<=(f.scheme==='54'?5:6)?'primary':'middle';if(key==='grade'||key==='scheme'){fields.stage.value=f.stage=st;}else if(f.stage!=='all'&&f.stage!==st){fields.grade.value=f.grade='all';}}}change();};
 q.oninput=()=>{v2300Filters.query=q.value;change();};saved.onchange=()=>{v2300Filters.saved=saved.checked;change();};reader.onchange=()=>{v2300Filters.reader=reader.checked;change();};
 reset.onclick=()=>{v2300Filters={scheme:'all',stage:'all',grade:'all',term:'all',subject:'all',publisher:'all',reader:false,query:'',saved:false};Object.values(fields).forEach(s=>s.value='all');q.value='';saved.checked=false;reader.checked=false;change();};
 if(!v2300Focus&&!v2300Filters.query&&!v2300Filters.saved&&!v2300Filters.reader&&Object.keys(fields).every(k=>v2300Filters[k]==='all')){
  try{
   const savedFields=JSON.parse(sessionStorage.getItem('lsj-library-selects')||'{}');
   for(const [key,field] of Object.entries(fields)){
    const v=savedFields?.[key];
    if([...field.options].some(o=>o.value===v))field.value=v2300Filters[key]=v;
   }
  }catch{}
 }
 root.v2300DrawAdoption=draw;draw();
 if(v2300Focus){const id=v2300Focus;v2300Focus='';const b=results.querySelector('[data-book-id="'+id+'"]');if(b)requestAnimationFrame(()=>{const book=D.rows.find(x=>x.id===id);if(book)openDesk(book);});}
 const related=el('section','v2300-related');related.append(el('h2','',L('配套学习工具','関連学習ツール','Related study tools')),v15A('classical-poetry',v2100L('poetry')),v15A('tools-han',L('汉字古今中外','漢字音比較','Han readings')),v15A('extra-tools-kana',L('假名・文章注音','かな・ふりがな','Kana & furigana')));root.append(related);
 pages.after(personalShelf);
 // The modal is shared by catalog and personal shelf and must not inherit a hidden panel.
 root.append($('v2300-book-detail'));
 librarySections(root,head,initial);
 if(v2300ShelfFocus){v2300ShelfFocus=false;requestAnimationFrame(()=>{if(personalShelf.isConnected)ls163Reveal(personalShelf);});}
}
const v2300RenderOld=v15Render;v15Render=function(){v2300DisposePdf();v2300DisposePdf=()=>{};v2300RenderOld();if(page==='textbook-library'){const root=$('v15-page'),nav=root.querySelector('.v1700-subnav');delete root.v2300MirrorRows;delete root.v2300LoadMirrors;delete root.v2300OpenMirror;root.replaceChildren();if(nav)root.append(nav);v2300Library(root);}};
const v2300IndexOld=portalIndex;portalIndex=function(){return [...v2300IndexOld().map(r=>r.id==='textbook-library'?{...r,hay:r.hay+' 中国教科书 电子课本 小学 初中 教材在线阅读 中国教科書 教科書図書館 textbook library'}:r),...v25Books().rows.map(b=>({key:'textbook:'+b.id,id:'textbook-library',kind:'tool',z:b.title,j:b.title,zdesc:v25Books().publishers[b.publisher]+' · '+v2300Scheme(b.scheme),jdesc:v25Books().publishers[b.publisher]+' · '+v2300Scheme(b.scheme),hay:v2300BookHay(b)})),...v25Books().communityCatalog.records.map(b=>({key:v2300VolumeKey(b),id:'textbook-library',kind:'tool',z:v2300VolumeTitle(b),j:v2300VolumeTitle(b),zdesc:b.edition+' · '+b.status,jdesc:b.edition+' · '+b.status,hay:[b.subject,b.grade,v2300Grade(b.grade),b.volume,b.edition,b.status,'教材 教科書 textbook'].join(' ')}))];};
const v2300ShowOld=showEntry;showEntry=function(r){if(r.key.startsWith('textbook-volume:')){const b=v25Books().communityCatalog.records.find(x=>v2300VolumeKey(x)===r.key);if(b)v2300OpenVolume(b);return;}if(r.key.startsWith('textbook:')){const b=v25Books().rows.find(x=>'textbook:'+x.id===r.key);if(!b)return;v2300Filters={scheme:b.scheme,stage:b.stage,grade:String(b.grade),term:b.term,subject:b.subject,publisher:b.publisher,reader:false,query:'',saved:false};v2300Page=0;v2300Focus=b.id;if(page==='textbook-library')v15Render();else navigate('textbook-library');return;}return v2300ShowOld(r);};
const v2300ResultOld=resultCard;resultCard=function(r){if(r.key.startsWith('textbook:')||r.key.startsWith('textbook-volume:')){const c=el('article','result-card'),top=el('div','result-top');top.append(el('span','eyebrow',v172L(V2300_TITLE)),bookmarkButton(r.key));const b=el('button','secondary',v2300L('查看教材目录','教材目録を見る','View catalog'));b.type='button';b.onclick=()=>showEntry(r);c.append(top,el('h3','',r.z),el('p','muted',r.zdesc),b);return c;}return v2300ResultOld(r);};
const v2300ChromeOld=renderReleaseChrome;renderReleaseChrome=function(){v2300ChromeOld();if(page==='home'){const root=$('home-links'),old=root.querySelector('.v2300-home');if(old)old.remove();const card=el('section','v2300-home v15-panel');card.append(el('span','v1700-kicker',v111T('教材阅读','教科書を読む','Textbook library','교과서 읽기','Thư viện sách giáo khoa','ကျောင်းသုံးစာအုပ်များ')),el('h2','',v172L(V2300_TITLE)),el('p','muted',v2300L('义务教育教材：小学、初中 · 官方阅读与版本目录','義務教育の中国教科書・公式閲覧先と採用目録','Compulsory education · official reading and edition catalog')),v15A('textbook-library',v2300L('进入教材图书馆 →','教科書ライブラリーへ →','Open textbook library →')));const anchor=root.querySelector('.d2-quick');if(anchor)anchor.after(card);else root.prepend(card);}if(page==='classical-poetry'){const root=$('v15-page');const a=v15A('textbook-library',v2300L('中国教科书图书馆 →','中国教科書ライブラリー →','Chinese textbook library →'));a.classList.add('v2300-classics-link');root.querySelector('.literature-actions')?.append(a);}if(activeLocale()==='zh-Hant')translateTraditionalDOM(document.body);};

/* Interior workspace shell. Existing routing, disclosures and form handlers are retained. */
function lsj2300Workspace(){
 const roots=[$('life-tools'),$('extra-tools-page'),$('v15-page')].filter(Boolean);
 for(const root of roots){const nav=root.querySelector(':scope > .v161-tool-nav');if(!nav||root.hidden)continue;const fold=nav.querySelector(':scope > details');if(fold&&matchMedia('(min-width:1080px)').matches)fold.open=true;}
 const extra=$('extra-tools-page');if(page==='extra-tools'&&extra){for(const panel of extra.querySelectorAll('.ls13-tool:not([hidden])')){if(panel.querySelector(':scope > .lsj-tool-heading'))continue;const h=panel.querySelector(':scope > h3'),back=panel.querySelector(':scope > .ls163-directory-back');if(!h)continue;const bar=el('div','lsj-tool-heading'),title=el('div','lsj-tool-title'),icon=el('span','lsj-tool-icon',({kana:'あ',era:'暦',calendar:'日',postal:'〒',forms:'漢',renewal:'時'})[panel.id.slice('ls13-tool-'.length)]||'＋');icon.setAttribute('aria-hidden','true');title.append(icon,h);bar.append(title);if(back)bar.append(back);panel.prepend(bar);}}
}
/* Read-only projections over the existing personal store. No second source of truth. */
function v2330Snapshot(personal,today){
 const end=v15Shift(today,30),items=[];
 for(const t of personal.tasks)if(!t.done&&t.date&&t.date<=end)items.push({kind:'task',date:t.date,title:t.title,route:'my-life-tasks'});
 if(personal.expiry&&personal.expiry<=end)items.push({kind:'expiry',date:personal.expiry,title:'',route:'my-life-expiry'});
 for(const c of personal.smart.costs){if(!c.day)continue;let date=v17NextPayment(today,c.day);for(let i=0;i<3&&date&&date<=end;i++){items.push({kind:'payment',date,title:c.name,amount:c.amount,route:'smart-life'});date=v17NextPayment(v15Shift(date,1),c.day);}}
 items.sort((a,b)=>a.date.localeCompare(b.date)||a.kind.localeCompare(b.kind));
 return {today,end,items,overdue:items.filter(x=>x.date<today).length,undated:personal.tasks.filter(t=>!t.done&&!t.date).length};
}
function v2330Link(route,label,cls='v15-link'){const a=el('a',cls,label);a.href='#'+route;return a;}
function v2330Overview(root){
 const L=v111T,box=el('section','v2330-overview'),agenda=el('section','v15-panel v2330-agenda'),quick=el('section','v15-panel v2330-quick');
 box.id='v2330-overview';
 quick.append(el('h2','',L('快捷操作','クイック操作','Quick actions','빠른 작업','Thao tác nhanh','အမြန် လုပ်ဆောင်ချက်များ')));const actions=el('div','v2330-quick-grid');
 for(const [route,icon,label] of [['my-life-tasks','planner',L('添加待办','予定を追加','Add task')],['my-life-hours','work',L('登记工时','勤務を記録','Log hours')],['my-life-expiry','admin',L('管理在留期限','在留期限を管理','Manage expiry')],['my-life-finance','tools',v1700L('finance24')],['my-life-learning','words',L('继续学习','学習を続ける','Continue learning')],['my-life-settings','tools',L('备份数据','バックアップ','Backup data')]]){const link=v2330Link(route,'','v2330-quick-link');link.append(d2Icon(icon),el('span','',label));actions.append(link);}quick.append(actions);
 box.append(agenda,quick);root.querySelector('.v15-metrics')?.after(box);
}
function v2330Learning(root){
 const L=v111T,box=el('section','v15-panel v2330-learning'),stats=el('div','v2330-learning-stats'),{adoption,volumes,recent}=v2300ShelfRows(),pdf=Object.keys(v2300PdfProgress()).length;
 box.id='v2330-learning';box.append(el('h2','',L('我的学习资源','マイ学習リソース','My learning resources','내 학습 자료','Tài nguyên học tập','သင်ယူမှု ရင်းမြစ်များ')),el('p','muted',L('汇总当前设备的收藏与阅读记录；学习日程、目标和复习计划将在后续版本深化。','端末内の保存・閲覧記録の概要。学習計画・目標は今後拡充します。','Local saved resources and reading records; study plans and goals are for a later release.')));
 for(const [label,n] of [[L('收藏教材','保存した教科書','Saved textbooks'),adoption.length+volumes.length],[L('手动阅读记录','手動閲覧記録','Manual reading records'),recent.length],[L('开放PDF记录','公開PDF記録','Open PDF records'),pdf]]){const c=el('div','v2330-learning-stat');c.append(el('span','muted',label),el('strong','',String(n)));stats.append(c);}box.append(stats);
 const shelf=el('button','primary',L('打开教材书架','教科書書架を開く','Open textbook shelf'));shelf.type='button';shelf.onclick=v2300OpenShelf;const links=el('div','v2330-quick-grid');links.append(shelf);for(const [route,label] of [['textbook-library',L('中国教科书图书馆','中国教科書ライブラリー','Textbook library')],['classical-poetry',L('中日古诗文','漢詩・漢文','Classical literature')],[Science.routes[0],Science.t('title')],['words',L('生活辞典','生活用語辞典','Life dictionary')],['phrases',L('情景日语','場面別日本語','Situational Japanese')],['tools-han',L('汉字古今中外','漢字の読み','Han character readings')]])links.append(v2330Link(route,label,'v2330-quick-link'));box.append(links);
 const list=el('div','v2330-agenda-list');for(const x of recent.slice(0,3)){const a=el('button','secondary v2330-recent-learning',x.b.title+' · '+L('第'+x.p.page+'页','ページ '+x.p.page,'Page '+x.p.page));a.type='button';a.onclick=()=>showEntry({key:'textbook:'+x.b.id});list.append(a);}if(recent.length)box.append(el('h3','',L('最近手动阅读','最近の閲覧記録','Recent manual reading')),list);root.append(box);
}
// Render only the active workspace. Do not build old extension panels just to hide them again.
function v2320PersonalWorkspace(root){
 const route=v2320PersonalRoute(),module=v2330Module(route);
 root.replaceChildren();
 root.dataset.personalWorkspace=route;
 v15RenderDashboard(root);
 v1700CenterNav();
 if(module.kind==='overview'){
   v1700Personal(root);
   v2300PersonalSummary(root);
   v2330Overview(root);
 }else{
   root.querySelector('.v15-hero h1').textContent=v1700L(module.label);
   if(module.kind==='learning')v2330Learning(root);
 }
 LifeCenter.workspace(root,module);
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(root);
}
const v2320RenderOld=v15Render;
v15Render=function(){
 const root=$('v15-page');
 if(page==='my-life'&&root){
   v2300DisposePdf();v2300DisposePdf=()=>{};
   v2320PersonalWorkspace(root);
 }else{
   if(root){delete root.dataset.personalWorkspace;root.classList.remove('lc-compact');}
   v2320RenderOld();
 }
};
const lsj2300Chrome=renderReleaseChrome;renderReleaseChrome=function(){lsj2300Chrome();lsj2300Workspace();LifeCenter.chrome();};
