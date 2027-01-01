'use strict';
// Only the visual preferences are stored. No location or system theme permission is needed.
const Seasons=(()=>{
  const key='lifestart-appearance-v1';
  const choices={
    season:['auto','spring','summer','autumn','winter'],
    light:['auto','day','night'],
    paper:['theme','warm','dark','auto'],
    size:['normal','large','larger']
  };
  const words={
    landscape:'和纸物语 · 四季|和紙の物語・四季|Washi seasons|와시의 사계절|Bốn mùa Washi|ဝါရှီ ရာသီလေးပါး',
    season:'季节|季節|Season|계절|Mùa|ရာသီ',
    light:'昼夜|昼夜|Lighting|낮과 밤|Ngày và đêm|နေ့နှင့်ည',
    spring:'春 · 樱花|春・桜|Spring · blossoms|봄 · 벚꽃|Xuân · hoa anh đào|နွေဦး · ချယ်ရီပန်း',
    summer:'夏 · 青叶与花火|夏・青葉と花火|Summer · leaves and fireworks|여름 · 녹음과 불꽃놀이|Hạ · lá xanh và pháo hoa|နွေ · ရွက်စိမ်းနှင့် မီးပန်း',
    autumn:'秋 · 红叶|秋・紅葉|Autumn · maples|가을 · 단풍|Thu · lá phong|ဆောင်းဦး · မေပယ်ရွက်',
    winter:'冬 · 雪景|冬・雪景色|Winter · snow|겨울 · 설경|Đông · tuyết|ဆောင်း · နှင်း',
    day:'白天|昼|Day|낮|Ban ngày|နေ့',
    night:'夜晚|夜|Night|밤|Ban đêm|ည',
    auto:'自动（日本时间）|自動（日本時間）|Auto (Japan time)|자동 (일본 시간)|Tự động (giờ Nhật Bản)|အလိုအလျောက် (ဂျပန်စံတော်ချိန်)',
    hours:'日本时间 6:00–18:00 为白天，季节按节气切换。|日本時間の6時から18時までが昼です。季節は節気に合わせて変わります。|Day runs from 06:00 to 18:00 in Japan. Seasons follow the solar terms.|일본 시간 6시부터 18시까지가 낮이며 절기에 따라 계절이 바뀝니다.|Ban ngày từ 6 giờ đến 18 giờ theo giờ Nhật. Mùa thay đổi theo tiết khí.|ဂျပန်စံတော်ချိန် ၆ နာရီမှ ၁၈ နာရီအထိ နေ့ဖြစ်သည်။ ရာသီသည် နေသွားရာသီအလိုက် ပြောင်းသည်။',
    read:'阅读设置|読書設定|Reading settings|읽기 설정|Cài đặt đọc|ဖတ်ရှုရန် ဆက်တင်',
    paper:'阅读底色|紙面の色|Page color|책장 색상|Màu nền trang|စာမျက်နှာအရောင်',
    theme:'跟随主题|テーマに合わせる|Use theme|테마에 맞춤|Theo chủ đề|အပြင်အဆင်အတိုင်း',
    warm:'暖纸|生成り|Warm paper|미색|Giấy ấm|နွေးထွေးသောစက္ကူ',
    dark:'夜读|夜間|Night reading|야간 독서|Đọc ban đêm|ညဘက်ဖတ်ရန်',
    size:'正文字号|本文のサイズ|Text size|본문 크기|Cỡ chữ|စာလုံးအရွယ်အစား',
    normal:'标准|標準|Standard|표준|Chuẩn|ပုံမှန်',
    large:'大|大|Large|크게|Lớn|အကြီး',
    larger:'特大|特大|Extra large|아주 크게|Rất lớn|အကြီးဆုံး',
    scope:'适用于古诗文、指南正文和本站教材文字。自动模式在日本时间 18:00–次日 6:00 启用夜读。|古典・ガイド・サイト内教材の本文に適用。自動では日本時間18時から翌6時まで夜間表示です。|Applies to literature, guides and textbook text on this site. Auto uses night reading from 18:00 to 06:00 Japan time.|고전과 안내, 사이트 내 교재 본문에 적용됩니다. 자동은 일본 시간 18시부터 다음 날 6시까지 야간 모드입니다.|Áp dụng cho văn học, hướng dẫn và văn bản giáo trình trên trang. Chế độ tự động đọc đêm từ 18 giờ đến 6 giờ (giờ Nhật).|ဂန္ထဝင်စာပေ၊ လမ်းညွှန်နှင့် ဤဆိုက်ရှိ သင်ရိုးစာသားအတွက် ဖြစ်သည်။ အလိုအလျောက် ညစနစ်မှာ ဂျပန်အချိန် ၁၈ နာရီမှ ၆ နာရီအထိ ဖြစ်သည်။',
    done:'完成|完了|Done|완료|Xong|ပြီးပါပြီ'
  };
  const t=k=>v26L(words[k]);
  let watching=false;
  let data;
  try{data=JSON.parse(localStorage.getItem(key))}catch{}
  const state=Object.fromEntries(Object.entries(choices).map(([k,list])=>[k,list.includes(data?.[k])?data[k]:list[0]]));
  const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Asia/Tokyo'});
  function resolve(now,prefs){
    const hour=Number(clock.format(now));
    const natural=hour>=6&&hour<18?'day':'night';
    const calendar=HomeVerses.calendar(now);
    const season=prefs.season==='auto'?choices.season[1+calendar.season]:prefs.season;
    const festival=prefs.season==='auto'&&calendar.featured.find(id=>['newYear','tanabata','children'].includes(id));
    const light=prefs.light==='auto'?natural:prefs.light;
    const paper=prefs.paper==='auto'?(natural==='night'?'dark':'theme'):prefs.paper;
    return {season,light,paper,scene:season+'-'+light+(festival?'-'+festival:'')};
  }
  let timer;
  // Day prints are individual files. Night sheets pair two seasons with a 1% inset.
  function artwork(node,scene){
    const [season,light,holiday]=scene.split('-');
    const night=light==='night';
    const lower=season==='summer'||season==='winter';
    node.style.setProperty('--print-tone',night?'none':'brightness(.955) saturate(.81) contrast(.96)');
    node.style.setProperty('--washi-row',night?(lower?'99.03846%':'0.96154%'):'50%');
    node.style.setProperty('--washi-height',night?'204%':'102%');
    node.style.setProperty('--washi-sheet','url("'+washiImageURL(season,light)+'")');
    node.style.setProperty('--landscape',holiday?'url("assets/lake-morning.svg#'+scene+'")':'none');
  }
  function paint(){
    const root=document.documentElement;
    clearTimeout(timer);
    const now=new Date(),{season,light,paper,scene}=resolve(now,state);
    if(root.dataset.scene!==scene){
      root.dataset.washiSeason=season;
      root.dataset.scene=scene;
      root.dataset.light=light;
      artwork(root,scene);
    }
    root.dataset.paper=paper;
    root.dataset.typesize=state.size;
    const caption=$('landscape-button');
    if(caption)caption.title=t('landscape')+' · '+t(season)+' · '+t(light);
    if(!document.hidden)timer=setTimeout(paint,3600000-now%3600000+80);
  }
  function open(reading){
    const d=el('dialog','view-options'),title=el('h2','',t(reading?'read':'landscape'));
    title.id='view-name';d.setAttribute('aria-labelledby',title.id);
    const sample=el('div','view-sample');
    sample.setAttribute('aria-hidden','true');
    if(reading)sample.textContent=document.querySelector('main [data-pages]:not([hidden]) h1,main #page-heading:not([hidden]) h1')?.textContent||t('read');
    const draft={...state};
    function preview(){
      const {scene,paper}=resolve(new Date(),draft);
      if(reading){sample.dataset.paper=paper;sample.dataset.typesize=draft.size}
      else artwork(sample,scene);
    }
    d.append(title,sample);
    for(const k of reading?['paper','size']:['season','light']){
      const label=el('label','',t(k)),s=el('select');s.id='view-'+k;
      for(const id of choices[k])s.add(new Option(t(id),id));
      s.value=draft[k];s.onchange=()=>{draft[k]=s.value;preview()};
      label.append(s);d.append(label);
    }
    const done=v15Btn(t('done'),()=>{
      Object.assign(state,draft);
      try{localStorage.setItem(key,JSON.stringify(state))}catch{}
      paint();d.close();
    });
    d.append(el('p','muted',t(reading?'scope':'hours')),done);
    const close=v15Btn('×',()=>d.close(),'secondary');
    close.setAttribute('aria-label',SiteUI.t('close'));close.classList.add('view-close');d.append(close);
    d.onclose=()=>d.remove();
    preview();document.body.append(d);d.showModal();
  }
  function readerButton(){
    const b=v15Btn(t('read'),()=>open(true),'secondary');
    b.classList.add('view-reader');b.setAttribute('aria-haspopup','dialog');
    return b;
  }
  function mount(){
    if(!watching){
      watching=true;
      document.addEventListener('visibilitychange',paint);
      window.addEventListener('pageshow',paint);
    }
    document.querySelectorAll('#main>.view-reader,#v15-page>.view-reader,.roadmap .view-reader').forEach(n=>n.remove());
    const hero=document.querySelector('main>.hero');
    let b=$('landscape-button');
    if(hero&&!b){
      b=v15Btn('',()=>open(false),'secondary');b.id='landscape-button';
      b.setAttribute('aria-haspopup','dialog');
      b.innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M2 18 8 9l5 7 3-4 6 8H2"/><circle cx="16.5" cy="6" r="2.7"/></svg>';
      hero.append(b);
    }
    b?.setAttribute('aria-label',t('landscape'));
    const access=document.querySelector('.v172-access');
    if(access&&!access.querySelector('.view-reader'))access.append(readerButton());
    if(page==='guide'){
      $('roadmap-title')?.after(readerButton());
    }else if(page==='knowledge'){
      const head=document.querySelector('#v15-page>.v1700-head,#v15-page>h1');
      if(head&&!head.nextElementSibling?.classList.contains('view-reader'))head.after(readerButton());
    }
    paint();
  }

  return {mount,resolve,readerButton};
})();
