// Layout enhancements run after route rendering and on in-place theme changes.
const Folio=(()=>{
  const icon=(path)=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    const line=document.createElementNS(svg.namespaceURI,'path');
    line.setAttribute('d',path);svg.append(line);
    return svg;
  };
  const symbols={
    add:'M12 5v14M5 12h14',
    arrow:'M3 12h17m-7-7 7 7-7 7',
    house:'M2 11 12 3l10 8M5 9v12h14V9M10 21v-8h4v8',
    pin:'M15 3l6 6-2 2-2-1-4 5v3l-1 1-7-7 1-1h3l5-4-1-2zM8.5 15.5 3 21',
    show:'M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5M8 12h8',
    book:'M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',
    pen:'M4 16 16 4l4 4L8 20l-5 1zM13 7l4 4',
    eye:'M2 12Q12-4 22 12 12 28 2 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    adjust:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z',
    stages:'M4 21V3m0 1c5-5 10 5 16 0v10c-6 5-11-5-16 0',
    roadmap:'M6 14v-2c0-4 12 0 12-5m-2 1a3 3 0 1 1 4 0l-2 2zM3 18a3 3 0 1 1 6 0 3 3 0 1 1-6 0Zm9-1h8m-3-3 3 3-3 3',
    events:'M3 5h18v16H3zM3 9h18M7 3v4m10-4v4m-9 8 3 3 5-6',
    emergency:'M4 15h16M6 15v-4a6 6 0 1 1 12 0v4M4 15v5h16v-5M9 11q0-3 3-3M3 6l-1-1m10-3v1m9 3 1-1',
    faq:'M3 11a9 9 0 1 1 4 8l-5 2 2-6zM9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.1',
    safety:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 11l3 3 5-6',
    todo:'M9 4H5v18h14V4h-4M9 3h6v4H9zM8 14l3 3 5-6',
    expiry:'M2 5h20v14H2zM5 15q3-5 6 0M8 9a1.5 1.5 0 1 0 .01 0M14 10h5m-5 4h3',
    hours:'M12 6a8 8 0 1 0 .01 0M10 2h4m-2 0v4m5 2 2-2m-7 4v4l3 2',
    budget:'M12 2L4 5v6q0 7 8 11 8-4 8-11V5zM9 8l3 4 3-4m-6 4h6m-6 3h6m-3-3v6',
    living:'M20 11V7H5a2 2 0 0 1 0-4h12v4M3 5v14a2 2 0 0 0 2 2h15v-5m1-5h-5a2.5 2.5 0 0 0 0 5h5z',
    pay:'M2 5h20v14H2zM9 8l3 4 3-4m-6 4h6m-6 2h6m-3-2v4M5 11h1m12 0h1',
    dates:'M3 5h18v16H3zM3 9h18M7 3v4m10-4v4M7 15h10m-8-2-2 2 2 2m6-4 2 2-2 2',
    deadline:'M5 3h14M5 21h14M7 3v4l5 5-5 5v4m10-18v4l-5 5 5 5v4M8 7h8',
    person:'M12 3a4 4 0 1 0 .01 0M4 21v-2a8 6 0 0 1 16 0v2',
    place:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM12 7a3 3 0 1 0 .01 0',
    chat:'M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 12h6'
  };
  function mark(key){
    const svg=icon(symbols[key]);
    svg.setAttribute('class','folio-mark');
    return svg;
  }
  function routes(){
    const panel=el('section','route-menu'),buttons=el('div','route-options'),links=el('nav','route-links');
    links.setAttribute('aria-live','polite');
    const choices=[
      ['初到日本|来日直後|Arriving|일본 도착|Mới đến|ဂျပန်ရောက်ခါစ',['arrival','copy','nhi']],
      ['搬家|引越し|Moving|이사|Chuyển nhà|အိမ်ပြောင်း',['moveout','movein','moveinside']],
      ['工作|仕事|Work|취업|Việc làm|အလုပ်',['contract','employee','withholding']],
      ['家庭与学校|家庭と学校|Family & school|가족과 학교|Gia đình và trường học|မိသားစုနှင့် ကျောင်း',['school','child','medical']]
    ];
    for(const [title,ids] of choices){
      const button=v15Btn(v26L(title),()=>{
        for(const item of buttons.children)item.setAttribute('aria-pressed',String(item===button));
        links.replaceChildren(...ids.map(id=>{
          const a=v26Link(id,v26Name(id));
          a.append(el('span','','→'));return a;
        }));
      });
      buttons.append(button);
    }
    buttons.firstChild.click();
    panel.append(buttons,links);return panel;
  }
  // Keep one change handler for the native fallback and the visual picker.
  function editions(select){
    if(!('showPopover' in HTMLElement.prototype))return;
    let panel=$('folio-samples'),button=$('folio-editions');
    const name=select.getAttribute('aria-label');
    if(!panel){
      panel=el('div','folio-samples');
      panel.id='folio-samples';
      panel.popover='auto';
      panel.setAttribute('role','group');
      panel.setAttribute('aria-labelledby','folio-samples-title');
      const heading=el('strong'),close=el('button','sample-close');
      heading.id='folio-samples-title';
      close.type='button';
      close.append(icon('M6 6l12 12M18 6 6 18'));
      close.onclick=()=>panel.hidePopover();
      panel.append(heading,close,el('div','sample-list'));
      document.body.append(panel);
      panel.addEventListener('beforetoggle',event=>{
        if(event.newState==='open'){
          const top=Math.max(8,$('folio-editions').getBoundingClientRect().bottom+8);
          panel.style.setProperty('--sample-top',top+'px');
        }
      });
      panel.addEventListener('toggle',event=>{
        if(event.newState==='open')panel.querySelector('[aria-pressed=true]')?.focus();
      });
      panel.onkeydown=event=>{
        const list=[...panel.querySelectorAll('.sample-list button')],i=list.indexOf(event.target);
        if(i<0)return;
        const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2,Home:-i,End:list.length-i-1}[event.key];
        if(delta===undefined)return;
        event.preventDefault();
        list[(i+delta+list.length)%list.length].focus();
      };
    }
    if(!button){
      button=el('button');
      button.type='button';button.id='folio-editions';
      button.popoverTargetElement=panel;
      button.append(select.parentNode.querySelector('svg'));
      select.before(button);
      select.tabIndex=-1;
      select.setAttribute('aria-hidden','true');
    }
    button.title=name;
    button.setAttribute('aria-label',name+' · '+select.selectedOptions[0]?.textContent);
    panel.firstChild.textContent=name;
    panel.querySelector('.sample-close').setAttribute('aria-label',v26L('关闭|閉じる|Close|닫기|Đóng|ပိတ်ရန်'));
    const list=panel.lastElementChild;
    for(const opt of select.options){
      let item=list.querySelector('[data-sample="'+opt.value+'"]');
      if(!item){
        item=el('button');item.type='button';item.dataset.sample=opt.value;
        item.append(el('span','sample-picture'),el('span','sample-name'),icon('M4 12l5 5L20 6'));
        item.onclick=()=>{
          const picker=$('ds-theme-select');
          panel.hidePopover();
          if(picker.value!==item.dataset.sample){
            picker.value=item.dataset.sample;
            picker.dispatchEvent(new Event('change',{bubbles:true}));
          }
          $('folio-editions').focus({preventScroll:true});
        };
        list.append(item);
      }
      item.querySelector('.sample-name').textContent=opt.textContent;
      item.setAttribute('aria-pressed',String(opt.selected));
    }
  }
  function toolbar(){
    const head=document.querySelector('body>header'),theme=$('ds-theme-select');
    if(!head||!theme)return;
    if(!theme.parentNode.querySelector('svg'))theme.before(icon('M12 3a9 9 0 1 0 0 18c3 0 2-2 1-3s-1-4 2-4h3c5 0 4-11-6-11ZM7 12h.5M10 8h.5M15 8h.5'));
    editions(theme);
    let options=$('folio-options');
    if(!options){
      options=el('div','folio-options');
      options.id='folio-options';
      options.setAttribute('popover','auto');
      const trigger=el('button','folio-trigger');
      trigger.type='button';trigger.id='folio-trigger';trigger.popoverTargetElement=options;
      trigger.append(icon('M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0'));
      const heading=el('strong');
      options.append(heading);
      head.append(trigger,options);
    }
    const title=v26L('显示设置|表示設定|Display settings|보기 설정|Cài đặt hiển thị|ပြသမှု ဆက်တင်များ');
    $('folio-trigger').title=title;
    $('folio-trigger').setAttribute('aria-label',title);
    options.firstChild.textContent=title;
    for(const node of head.querySelectorAll('.ds-palette-control,.reading-controls')){
      if(node.parentNode!==options)options.append(node);
    }
    const reader=options.querySelector('.view-reader');
    if(!reader||options.lang!==document.documentElement.lang){
      reader?.remove();
      options.lang=document.documentElement.lang;
      options.append(Seasons.readerButton());
    }
    // Keep a short language name on narrow screens. The menu retains full names.
    const locale=$('locale-select');
    if(locale){
      let short=$('folio-lang');
      if(!short){
        short=el('span','folio-lang');short.id='folio-lang';
        short.setAttribute('aria-hidden','true');head.append(short);
      }
      short.textContent=({zh:'简中','zh-CN':'简中','zh-Hant':'繁中','zh-TW':'繁中',ja:'日本語',en:'EN',ko:'한국어',vi:'VI',my:'မြန်မာ'})[activeLocale()]||locale.selectedOptions[0]?.textContent;
    }
  }
  // One set of two-ink glyphs for the daily and calculator shortcuts.
  const dayMarks={
    todo:['M6 4h12v16H6z','M9 5H6v15h12V5h-3M9 3h6v4H9zM9 13l2 2 4-5'],
    hours:['M13 6a7 7 0 1 0 .01 14A7 7 0 0 0 13 6','M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 8v5l3 2M10 2h4m-2 0v3m6 2 1.5-1.5'],
    finance:['M3 9h17v11H3z','M18 7V3L5 6a2 2 0 0 0 0 4h15v9a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V8M20 13h-4a2 2 0 0 0 0 4h4'],
    waste:['M4 6h16v4H4zM10 14h5v5h-5z','M4 5h16v15H4zM4 10h16M8 3v4m8-4v4M10 13h4m-5 1h6m-5 0 .5 4h3l.5-4'],
    expiry:['M3 6h18v4H3zM6 17q3-6 6 0z','M3 6h18v13H3zM3 9h18M10.4 13a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0M6 17q3-5 6 0m2-4h4m-4 3h3'],
    living:['M4 5h16v5H4zM5 13h4v4H5z','M5 4h14v17H5zM5 10h14M9 7h6M8 14h1m3 0h1m3 0h.1M8 17h1m3 0h1m3 0h.1'],
    pay:['M2 5h20v4H2zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0','M2 5h20v14H2zM9 9l3 3 3-3m-3 3v4m-2-3h4M5 12h.2m13.6 0h.2'],
    dates:['M4 5h16v5H4zM8 14h8v2H8z','M4 5h16v15H4zM4 10h16M8 3v4m8-4v4M7 15h10m-8-2-2 2 2 2m6-4 2 2-2 2'],
    deadline:['M7 5h10l-5 7zM6 20l6-5 6 5z','M5 3h14M5 21h14M7 3v4l5 5-5 5v4m10 0v-4l-5-5 5-5V3'],
    budget:['M12 3l8 3v5q0 6-8 10z','M12 3l8 3v4q0 7-8 11-8-4-8-11V6zM9 9l3 3 3-3m-3 3v4m-2-3h4']
  };
  function deskActions(personal,tools){
    const list=personal.querySelector('.v1701-info-links');
    const links=Object.fromEntries([...list.children].map(a=>[a.dataset.info,a]));
    const extra=(id,route,title)=>{
      const a=v15A(route,'');a.className='daily-extra';a.dataset.info=id;
      a.append(el('span','',v26L(title)));return a;
    };
    links.finance=extra('finance','my-life-finance','收支记录|収支記録|Finances|수입과 지출|Thu chi|ဝင်ငွေထွက်ငွေ');
    links.waste=extra('waste','waste-tools','垃圾日历|ごみ収集日|Waste calendar|수거 달력|Lịch thu gom|အမှိုက်သိမ်းရက်');
    for(const id of ['todo','hours','finance','waste','expiry','budget'])list.append(links[id]);
    for(const link of [...list.children,...tools.querySelectorAll('.v1701-info-link')]){
      const [fill,line]=dayMarks[link.dataset.info];
      const svg=icon(line),wash=document.createElementNS(svg.namespaceURI,'path');
      svg.classList.add('daily-mark');
      wash.setAttribute('d',fill);
      svg.prepend(wash);
      link.prepend(svg);
    }
  }
  function home(family){
    const hero=$('hero-title')?.closest('.hero'),core=document.querySelector('#v1400-home .v1700-core');
    if(!hero||!core)return;
    const journey=core.querySelector('.v1700-journey'),cta=journey?.querySelector('.v2000-cta');
    if(cta){
      const personal=core.querySelector('.v1700-personal'),tools=core.querySelector('.v1700-tools');
      const guides=journey.querySelector('.lc-guides'),main=journey.querySelector('.v1700-journey-main');
      let diary=core.parentNode.querySelector('.paper-week');
      const calendar=core.parentNode.querySelector('a[href="#my-life-calendar"]');
      if(!core.classList.contains('home-spread')){
        const entry=(host,route,title,caption)=>{
          const link=v15A(route,'');
          link.className='desk-link';
          link.append(el('span','',title));
          if(caption)link.append(el('small','',caption));
          host.prepend(link);
        };
        const pending=v15State.tasks.filter(task=>!task.done).length;
        entry(personal,'my-life',v1701L('daily'),pending ? v1701L('todo')+' · '+pending : '');
        entry(tools,'tools',v1701L('calc'));
        deskActions(personal,tools);
        guides.prepend(cta.querySelector('a[href="#life-check"]'));
        main.classList.add('desk-link');
        cta.prepend(main);
        journey.prepend(cta);
        if(journey.parentElement===core){
          core.append(journey);
          const city=core.querySelector('#v27-home');
          if(city)journey.before(city);
        }
        core.classList.add('home-spread');
        if(activeLocale()==='zh-Hant')translateTraditionalDOM(core);
      }
      // Reuse the actual calendar link, including its current date and destination.
      if(family==='c'){
        personal.querySelector('.desk-link').after(calendar);
        diary?.remove();
      }else{
        if(!diary){
          diary=el('section','paper-week');
          diary.append(calendar,LifeCenter.weekStrip(),LifeCenter.quickAdd());
          core.before(diary);
        }
        diary.classList.toggle('folio-strip',family==='b');
      }
    }
    for(const a of document.querySelectorAll('#home-links :is(.d2-help-links,.v2300-home) a')){
      if(!a.lastChild||a.lastChild.nodeType!==Node.TEXT_NODE||!a.lastChild.data.endsWith('→'))continue;
      a.lastChild.data=a.lastChild.data.slice(0,-1).trimEnd();
      a.append(mark('arrow'));
    }
  }
  // A desktop directory occupies a column. When it stacks, reveal the active tool.
  const wideTools=globalThis.matchMedia?.('(min-width:1080px)');
  function fitTools(){
    const fold=document.querySelector('#life-tools:not([hidden]) .v111-tool-fold');
    if(fold&&location.hash.startsWith('#tools-')&&!fold.contains(document.activeElement))
      fold.open=wideTools.matches;
  }
  wideTools?.addEventListener('change',fitTools);
  function mount(){
    const html=document.documentElement;
    const family=html.dataset.family=html.dataset.theme==='aero'?'c':['frost','aurora'].includes(html.dataset.theme)?'b':'a';
    toolbar();
    // A single, non-interactive foreground. The scenery and motion are CSS driven.
    const air=$('folio-air');
    if(['washi','seiran','aurora'].includes(html.dataset.theme)){
      if(!air){
        const layer=el('div');
        layer.id='folio-air';
        layer.setAttribute('aria-hidden','true');
        document.body.append(layer);
      }
    }else air?.remove();
    if(page==='home')home(family);

  }
  return {mount,mark,routes};
})();
