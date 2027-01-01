'use strict';
// Shared interaction primitives for the hash-routed application.
const SiteUI=(()=>{
  const copy={
    findTool:'查找工具|ツールを検索|Find a tool|도구 찾기|Tìm công cụ|ကိရိယာရှာရန်',
    none:'没有匹配的工具|該当するツールがありません|No matching tools|일치하는 도구가 없습니다|Không tìm thấy công cụ|ကိရိယာမတွေ့ပါ',
    menu:'栏目目录|メニュー|Section menu|섹션 메뉴|Mục lục|ကဏ္ဍမီနူး',
    close:'关闭|閉じる|Close|닫기|Đóng|ပိတ်ရန်',
    undo:'撤销|元に戻す|Undo|실행 취소|Hoàn tác|ပြန်လုပ်ရန်',
    removed:'已取消收藏|お気に入りから削除しました|Removed from favorites|즐겨찾기에서 삭제했습니다|Đã bỏ lưu|အကြိုက်မှဖယ်ပြီး',
    added:'已收藏|お気に入りに追加しました|Added to favorites|즐겨찾기에 추가했습니다|Đã lưu|အကြိုက်သို့ထည့်ပြီး',
    empty:'暂无收藏|お気に入りはまだありません|No favorites yet|자주 쓰는 항목을 모아 보세요|Lưu mục hay dùng tại đây|မကြာခဏသုံးသည်များကို သိမ်းပါ',
    savedSearch:'搜索我的收藏|お気に入りを検索|Search favorites|즐겨찾기 검색|Tìm trong mục đã lưu|သိမ်းထားသည်များရှာရန်',
    clear:'清除筛选|絞り込みを解除|Clear filters|필터 지우기|Xóa bộ lọc|စစ်ထုတ်မှုရှင်းရန်',
    recent:'最近收藏|追加が新しい順|Recently saved|최근 저장순|Mới lưu|မကြာမီသိမ်းခဲ့သည်',
    order:'按名称|名前順|By name|이름순|Theo tên|အမည်အလိုက်',
    sort:'排序|並べ替え|Sort|정렬|Sắp xếp|အစဉ်လိုက်စီရန်',
    reset:'重新搜索|検索し直す|New search|다시 검색|Tìm lại|ပြန်လည်ရှာရန်',
    scope:'分类|分類|Category|분류|Danh mục|အမျိုးအစား',
    save:'加入收藏|お気に入りに追加|Save to favorites|즐겨찾기에 추가|Thêm vào yêu thích|အကြိုက်သို့ထည့်ရန်',
    unsave:'取消收藏|お気に入りから削除|Remove from favorites|즐겨찾기 해제|Bỏ yêu thích|အကြိုက်မှဖယ်ရန်',
    only:'只看收藏|お気に入りのみ|Saved only|즐겨찾기만|Chỉ mục đã lưu|သိမ်းထားသည်သာ'
  };
  const t=k=>v26L(copy[k]);
  const groupTitle=g=>v1700L(g==='life-journey'?'journey':g==='my-life'?'personal':'language');
  const iconMap={
    'arrival-prep':'plane','procedure-planner':'guides',planner:'link',guide:'guides',knowledge:'book',
    'my-life-calendar':'schedule','my-life-tasks':'guides','my-life-expiry':'card','my-life-hours':'work',
    'my-life-finance':'wallet','my-life-safety':'safety','my-life-learning':'study','word-contrast':'study',
    'life-db':'office','service-compare':'link','policy-updates':'schedule','surname-rankings':'book'
  };
  function menu(nav,title,opener){
    const d=el('dialog','section-sheet'),bar=el('div','sheet-head'),h=el('h2','',title);
    const list=el('nav','sheet-links'),close=v15Btn('×',()=>d.close());
    h.id='section-sheet-name';d.setAttribute('aria-labelledby',h.id);
    close.setAttribute('aria-label',t('close'));bar.append(h,close);
    for(const a of nav.querySelectorAll('a')){
      const link=a.cloneNode(true);
      if(a.classList.contains('portal-link')){
        link.className='v1700-tab';
        link.replaceChildren(a.dataset.destination==='discovery-lab'?lsIcon('lab','d2-icon'):d2Icon(a.dataset.destination==='language-learning'?'words':a.dataset.destination==='life-journey'?'planner':a.dataset.destination),el('span','',a.getAttribute('aria-label')));
      }
      link.addEventListener('click',()=>d.close());list.append(link);
    }
    d.append(bar,list);
    d.addEventListener('click',e=>{if(e.target===d&&e.clientY<d.getBoundingClientRect().top)d.close();});
    d.addEventListener('close',()=>{d.remove();if(opener.isConnected)opener.focus({preventScroll:true});},{once:true});
    document.body.append(d);d.showModal();
    const here=list.querySelector('[aria-current]')||list.firstChild;
    here?.focus();here?.scrollIntoView({block:'nearest'});
  }
  function arrows(e){
    if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
    const nodes=[...e.currentTarget.querySelectorAll('a[href],button:not(:disabled)')].filter(n=>n.offsetWidth);
    const i=nodes.indexOf(e.target);
    if(i<0)return;
    const vertical=getComputedStyle(e.currentTarget).flexDirection==='column';
    const x=({Home:0,End:nodes.length-1,[vertical?'ArrowDown':'ArrowRight']:i+1,[vertical?'ArrowUp':'ArrowLeft']:i-1})[e.key];
    if(x===undefined)return;
    e.preventDefault();nodes[(x+nodes.length)%nodes.length].focus();
  }
  function sectionNav(nav,g){
    const box=el('div','section-index'),title=groupTitle(g);
    const titleLine=el('strong','section-label',title);
    const more=v15Btn('',()=>menu(nav,title,more),'section-more');
    more.setAttribute('aria-label',t('menu')+' · '+title);more.title=t('menu');more.setAttribute('aria-haspopup','dialog');
    const glyph=el('span','section-glyph');glyph.setAttribute('aria-hidden','true');more.append(glyph,el('span','section-caption',v26L('目录|目次|Menu|목차|Mục lục|မာတိကာ')));
    for(const a of nav.children){
      const key=a.dataset.destination;
      if(iconMap[key]){
        const icon=el('span','d2-icon');icon.setAttribute('aria-hidden','true');icon.append(V27.icon(iconMap[key]));
        if(a.firstElementChild?.matches('.d2-icon'))a.firstElementChild.replaceWith(icon);
        else a.prepend(icon);
      }
      if(['life-events','my-life-finance','my-life-learning','classical-poetry'].includes(key))a.classList.add('section-break');
    }
    nav.addEventListener('keydown',arrows);
    // Edge fades indicate hidden links without covering the current or focused tab.
    function scrollEdges(){
      const left=nav.scrollLeft;
      nav.classList.toggle('more-before',left>2);
      nav.classList.toggle('more-after',nav.scrollWidth-nav.clientWidth-left>2);
    }
    nav.addEventListener('scroll',scrollEdges,{passive:true});
    box.append(titleLine,nav,more);$('main').prepend(box);
    if(activeLocale()==='zh-Hant')translateTraditionalDOM(box);
    function revealTab(){
      if(!nav.isConnected){observer?.disconnect();return;}
      const a=nav.querySelector('a:focus')||nav.querySelector('[aria-current]');
      if(a){
        const rect=a.getBoundingClientRect(),bounds=nav.getBoundingClientRect();
        if(nav.scrollWidth>nav.clientWidth && (rect.left<bounds.left+4||rect.right>bounds.right-4)){
          nav.scrollTo({left:nav.scrollLeft+rect.left-bounds.left-16,behavior:'instant'});
        }
        if(nav.scrollHeight>nav.clientHeight){
          const shift=Math.min(0,rect.top-bounds.top-4)||Math.max(0,rect.bottom-bounds.bottom+4);
          if(shift)nav.scrollTop+=shift;
        }
      }
      scrollEdges();
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(revealTab):null;
    observer?.observe(nav);
    requestAnimationFrame(revealTab);
  }
  // Only group destination links. Keep their original click handlers and ruby runs intact.
  function jumpList(group,fallback='guides'){
    const marks={'life-check':'search',planner:'plane','policy-updates':'schedule','content-directory':'book',
      'support-2':'health',apps:'screen','support-0':'city','support-1':'support',guide:'safety','my-life-calendar':'schedule','my-life-tasks':'checklist',
      'my-life-settings':'card','local-life':'city','install-app':'screen','tools-budget':'wallet','my-life':'home','tax-tools':'wallet','my-life-finance':'wallet','money-tools':'card'};
    group.classList.add('desk-jumps');
    for(const a of group.children){
      const label=el('span','jump-name');
      label.append(...a.childNodes);
      a.append(V27.icon(marks[a.hash.slice(1)]||(a.target==='_blank'?'link':fallback)),label);
    }
    return group;
  }
  function finish(){
    Seasons.mount();
    Aero.mount();
    for(const star of document.querySelectorAll('#main [data-pages]:not([hidden]) [data-bookmark]'))syncStar(star);

    $('skip-link').onclick=e=>{
      e.preventDefault();
      const target=[...document.querySelectorAll('#main h1,#main #ls163-v15-content')].find(n=>n.offsetHeight>3)||$('main');
      target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
    };
    for(const id of ['portal-nav','mobile-dock'])$(id).addEventListener('keydown',arrows);
    const primary=$('portal-nav');
    let all=$('primary-menu');
    if(!all){
      all=v15Btn('',()=>menu(primary,primary.getAttribute('aria-label'),all),'primary-menu');
      all.id='primary-menu';all.setAttribute('aria-haspopup','dialog');
      const symbol=el('span');symbol.setAttribute('aria-hidden','true');all.append(symbol);
      document.querySelector('header').append(all);
    }
    primary.setAttribute('aria-label',v111T('主导航','メインナビ','Main navigation','주 메뉴','Điều hướng chính','အဓိကမီနူး'));
    all.setAttribute('aria-label',primary.getAttribute('aria-label'));all.title=primary.getAttribute('aria-label');
    if(typeof Folio!=='undefined')Folio.mount();
    for(const nav of document.querySelectorAll('#main .v111-section-links,#main .lsj-service-tabs,#main .pp-tabs,#main .v25-tabs,#main .ap-tabs')){
      nav.addEventListener('keydown',arrows);
    }
  }


  // Keep UI state in this tab's memory. History contains only an opaque entry key.
  // Never collect arbitrary inputs (names, dates, money, files or form answers).
  const views=new Map();
  let current=null,serial=0,restoring=null;
  const session=Date.now().toString(36);
  const detailsKey=(n,i)=>n.id||i+'|'+(n.querySelector('summary')?.textContent||'').trim().slice(0,64);
  const currentDetails=()=>[...$('main').querySelectorAll('details')].filter(n=>!n.closest('[hidden],dialog,footer'));
  const pathOf=n=>{
    const path=[];
    while(n&&n!==$('main')){
      if(!n.parentElement)return null;
      path.unshift([...n.parentElement.children].indexOf(n));
      n=n.parentElement;
    }
    return n?path:null;
  };
  // Only registered filters participate. A page may finish mounting after a lazy import.
  let readPanel=null;
  function panelState(owner,read){
    readPanel=()=>owner.isConnected?read():null;
    return views.get(current)?.panel;
  }
  function toolFilter(fold){
    const body=fold.querySelector('.v111-fold-body');
    const field=el('input','tool-filter'),status=el('span','muted');
    const bar=el('div','tool-filter-bar'),reset=v15Btn(t('clear'),()=>{
      field.value='';filter();field.focus();
    });
    field.type='search';field.maxLength=80;field.placeholder=t('findTool');field.setAttribute('aria-label',field.placeholder);
    status.setAttribute('role','status');
    bar.append(field,status,reset);body.prepend(bar);
    const groups=[...body.querySelectorAll('.v161-tool-group')];
    const categories=el('div','tool-categories');
    categories.setAttribute('role','group');
    categories.setAttribute('aria-label',fold.querySelector('summary').textContent.trim());
    let current=groups.findIndex(g=>g.querySelector('[aria-current="page"]'));
    const choose=i=>{
      current=i;
      groups.forEach((group,n)=>{
        group.toggleAttribute('data-tool-inactive',i!==n);
        categories.children[n].setAttribute('aria-pressed',String(i===n));
      });
    };
    groups.forEach((g,i)=>categories.append(v15Btn(g.querySelector('h3').textContent,()=>choose(i))));
    bar.after(categories);
    const norm=x=>traditional(searchNorm(x)).replace(/\s/g,'');
    function filter(){
      const term=norm(field.value);
      categories.hidden=Boolean(term);
      let total=0;
      for(const g of groups){
        const category=norm(g.querySelector('h3').textContent);
        const before=total;
        for(const a of g.querySelectorAll('.v161-tool-entry')){
          if(!term){a.hidden=false;total++;continue;}
          const title=a.cloneNode(true);
          title.querySelectorAll('rt').forEach(n=>n.remove());
          a.hidden=![title.textContent,a.textContent,category].some(s=>norm(s).includes(term));
          if(!a.hidden)total++;
        }
        g.hidden=before===total;
      }
      status.textContent=term?(total?total+' / '+body.querySelectorAll('.v161-tool-entry').length:t('none')):'';
      reset.hidden=!term;
    }
    const available=()=>[...body.querySelectorAll('.v161-tool-entry:not([hidden])')].filter(a=>a.getClientRects().length);
    body.addEventListener('keydown',e=>{
      if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;
      const links=available(),idx=links.indexOf(e.target);
      if(e.key==='Escape'&&field.value){e.preventDefault();reset.click();}
      if(e.target===field&&e.key==='Enter'&&links.length===1){e.preventDefault();links[0].click();}
      if(e.target!==field&&idx===-1)return;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();(links[idx+(e.key==='ArrowDown'?1:-1)]||field).focus();
      }
    });
    field.oninput=filter;
    const panel=panelState(fold,()=>({toolQuery:field.value,toolCategory:current}));
    choose(groups[panel?.toolCategory]?panel.toolCategory:Math.max(0,current));
    field.value=panel?.toolQuery||'';filter();
  }
  function leave(){
    const target=history.state?.lsjEntry;
    // A new hash normally creates an entry with null state. Handle direct re-renders too.
    if(target===current&&current)return null;
    history.scrollRestoration='manual';
    if(current){
      const view={page,panel:readPanel?.(),y:scrollY,focus:pathOf(document.activeElement),open:new Map()};
      currentDetails().forEach((n,i)=>view.open.set(detailsKey(n,i),n.open));
      if(page==='apps')view.apps=[ls13Cat,ls13Q,ls13Limit,ls13Type];
      if(page==='search'){
        const root=$('search-page');
        view.search=[root.dataset.query||'',root.dataset.scope||'all',root.dataset.only==='true',+root.dataset.limit||18,d2Topic];
      }
      if(page==='favorites')view.saved={...filters};
      if(page==='tools')view.tab=toolState.tab;
      if(page==='words')view.words={...toolState.words};
      if(page==='phrases')view.scene=sceneQuery;
      views.set(current,view);
      if(views.size>30)views.delete(views.keys().next().value);
    }
    readPanel=null;
    current=target&&views.has(target)?target:session+'-'+(++serial);
    if(current!==target)history.replaceState({...history.state,lsjEntry:current},'');
    return views.get(current);
  }
  function prepare(view){
    restoring=view?.page===page?view:null;
    if(!restoring)return;
    if(view.apps)[ls13Cat,ls13Q,ls13Limit,ls13Type]=view.apps;
    if(view.search){
      [siteQuery,siteFilter,,,d2Topic]=view.search;
      $('site-search').value=siteQuery;
    }
    if(view.saved)filters=view.saved;
    if(view.tab)toolState.tab=view.tab;
    if(view.words)Object.assign(toolState.words,view.words);
    if(view.scene!=null)sceneQuery=view.scene;
  }
  function restore(view){
    restoring=null;
    const entry=current;
    let tries=0;
    function apply(){
      if(current!==entry)return;
      if(tries++<45&&document.querySelector('#v15-page:not([hidden])[aria-busy=true]'))return requestAnimationFrame(apply);
      currentDetails().forEach((n,i)=>{
        const open=view.open.get(detailsKey(n,i));
        if(open!==undefined&&n.open!==open)n.open=open;
      });
      const node=view.focus?.reduce((n,i)=>n?.children[i],$('main'));
      (node?.getClientRects().length?node:$('main')).focus({preventScroll:true});
      window.scrollTo({top:view.y,left:0,behavior:'instant'});
    }
    requestAnimationFrame(()=>requestAnimationFrame(apply));
  }

  let filters={query:'',scope:'all',sort:'recent'};
  function syncStar(b){
    const on=state.favorites.includes(b.dataset.bookmark);
    const glyph=on?'★':'☆';if(b.textContent!==glyph)b.textContent=glyph;
    b.setAttribute('aria-pressed',String(on));
    const card=b.closest('article,.app-tile,.task,.scene-card');
    const name=card?.querySelector('h3,.task-title,h2,.front-site strong')?.textContent;
    b.title=t(on?'unsave':'save');
    b.setAttribute('aria-label',b.title+(name?' · '+name:''));
  }
  function bookmark(key){
    const b=v15Btn('',()=>change(key,!state.favorites.includes(key)),'bookmark-btn');
    b.dataset.bookmark=key;syncStar(b);return b;
  }
  function change(key,on,index=state.favorites.length){
    const pos=state.favorites.indexOf(key);
    if((pos>=0)===on)return;
    const stars=[...$('saved-page').querySelectorAll('[data-bookmark]')];
    const i=stars.indexOf(document.activeElement);
    if(on)state.favorites.splice(index,0,key);
    else state.favorites.splice(pos,1);
    save();
    document.querySelectorAll('[data-bookmark]').forEach(syncStar);
    if(page==='favorites'){
      saved();
      const next=$('saved-page').querySelectorAll('[data-bookmark]');
      (next[Math.max(0,Math.min(i,next.length-1))]||$('saved-page').querySelector('input,button,a'))?.focus({preventScroll:true});
    }
    if(page==='search')$('search-page').onfavoriteschange?.();
    if(page==='apps')$('ls13-directory')?.onfavoriteschange?.();
    if(on&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(const star of document.querySelectorAll('[data-bookmark]')){
        if(star.dataset.bookmark===key&&star.offsetWidth)star.animate?.(
          [{transform:'scale(1)'},{transform:'scale(1.18) rotate(-9deg)'},{transform:'scale(1)'}],
          {duration:290,easing:'ease-out'});
      }
    }
    let note=$('saved-note');
    if(!note){
      note=el('div','saved-note');note.id='saved-note';note.setAttribute('role','status');
      document.body.append(note);
    }
    clearTimeout(note.timer);
    note.replaceChildren(el('span','',storageOK?t(on?'added':'removed'):UI[state.lang].storageFail));
    const dismiss=()=>{if(!note.matches(':focus-within,:hover'))note.remove();};
    if(!on)note.append(v15Btn(t('undo'),()=>change(key,true,pos)));
    note.timer=setTimeout(dismiss,on?2600:9000);
    note.onfocusout=note.onpointerleave=()=>{clearTimeout(note.timer);note.timer=setTimeout(dismiss,2500);};
  }
  function saved(){
    const root=$('saved-page'),keys=new Map(state.favorites.map((k,i)=>[k,i]));
    const rows=portalIndex().filter(r=>keys.has(r.key));
    const heading=el('h2','inner-heading-repeat',v1700L('favorites'));
    root.replaceChildren(heading);
    if(!rows.length){
      filters={query:'',scope:'all',sort:'recent'};
      const empty=el('div','ui-empty'),links=el('div','ui-actions');
      links.append(v15Btn(v1401L('search'),()=>v1401Open(),'primary'),v15A('guide',v1700L('guides')+' →'),v15A('apps',v1700L('resources')+' →'));
      empty.append(el('h3','',t('empty')),links);
      root.append(empty);return;
    }
    const bar=el('div','saved-controls'),input=el('input'),scope=el('select'),sort=el('select');
    const status=el('div','muted'),grid=el('div','result-grid');
    input.type='search';input.placeholder=t('savedSearch');input.setAttribute('aria-label',input.placeholder);
    input.value=filters.query;
    scope.setAttribute('aria-label',t('scope'));sort.setAttribute('aria-label',t('sort'));
    for(const key of ['all',...new Set(rows.map(V25Search.category))])scope.add(new Option(v172L(V25Search.labels[key]),key));
    for(const key of ['recent','order'])sort.add(new Option(t(key),key));
    scope.value=filters.scope;if(!scope.value)scope.value=filters.scope='all';
    sort.value=filters.sort;status.setAttribute('role','status');
    function draw(){
      filters={query:input.value,scope:scope.value,sort:sort.value};
      const terms=searchNorm(input.value).split(' ').filter(Boolean);
      const items=rows.filter(r=>(scope.value==='all'||V25Search.category(r)===scope.value)&&
        terms.every(term=>searchNorm([v25Title(r),r.z,r.j,r.hay].join(' ')).includes(term)));
      items.sort(sort.value==='order'?(a,b)=>v25Title(a).localeCompare(v25Title(b),activeLocale()):(a,b)=>keys.get(b.key)-keys.get(a.key));
      status.textContent=t('savedSearch')+' · '+items.length+' / '+rows.length;
      grid.replaceChildren(...items.map(resultCard));
      if(!items.length)grid.append(v15Btn(t('clear'),()=>{scope.value='all';input.value='';draw();input.focus();}));
      grid.querySelectorAll('[data-bookmark]').forEach(syncStar);
      if(activeLocale()==='zh-Hant')translateTraditionalDOM(grid);
    }
    input.oninput=scope.onchange=sort.onchange=draw;
    bar.append(input,scope,sort);root.append(bar,status,grid);draw();
  }
  return {sectionNav,t,jumpList,finish,arrows,toolFilter,panelState,syncStar,bookmark,saved,leave,prepare,restore,searchState:()=>restoring?.search};
})();
