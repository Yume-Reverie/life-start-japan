'use strict';
// Theme guide and the optional Frutiger Aero scene. No change to route or form state.
const Aero=(()=>{
  if(typeof window==='undefined'||!window.matchMedia)return;
  const root=document.documentElement, key='lifestart-aero-v1';
  const descriptions={
    washi:'暖白和纸、墨色标题，窗外的风景随日本四季和晨昏变化。|和紙の温もりと墨色の見出し。日本の四季と時刻で風景が移ろいます。|Warm paper, ink headings and a landscape that follows the seasons and time in Japan.|따뜻한 종이와 먹빛 제목에 일본의 계절과 시간에 따라 풍경이 바뀝니다.|Nền giấy ấm, tiêu đề màu mực và phong cảnh thay đổi theo mùa và giờ Nhật Bản.|နွေးထွေးသော စက္ကူသား၊ မှင်ရောင်ခေါင်းစဉ်နှင့် ဂျပန်ရာသီနှင့် အချိန်အလိုက် ပြောင်းလဲသောရှုခင်း။',
    editorial:'米白纸面、细线分栏和醒目的标题，适合细读长篇指南。|生成りの紙面を細い罫線と見出しで整理。長いガイドの精読に。|An ivory page, fine rules and prominent headings for long reads.|미색 바탕과 가는 구분선, 뚜렷한 제목으로 긴 글을 읽기 좋아요.|Nền ngà, đường kẻ mảnh và tiêu đề rõ cho bài đọc dài.|ဆင်စွယ်ရောင်၊ မျဉ်းပါးနှင့် ထင်ရှားသောခေါင်းစဉ်များက စာရှည်ဖတ်ရန် ကူညီသည်။',
    liquid:'蓝紫色渐变透过圆润的透明面板，边缘带有柔和的亮光。|丸みのある透明なパネルに青紫のグラデーションと柔らかな光。|Rounded, luminous glass over flowing blue and lilac gradients.|둥근 유리 패널에 파란색과 연보라색이 부드럽게 비쳐요.|Kính bo tròn, viền sáng dịu trên nền chuyển sắc xanh tím.|အပြာနှင့် ခရမ်းနုရောင် နောက်ခံပေါ်တွင် ဝိုင်းဝန်းတောက်ပသော မှန်သားပြင်များ။',
    frost:'粉雾与淡紫交叠，磨砂面板柔化背景，让文字更突出。|淡いピンクと紫をすりガラスでぼかし、文字を引き立てます。|Frosted panels soften the pink and lavender backdrop, keeping text in focus.|분홍과 연보라 배경을 흐린 유리로 부드럽게 눌러 글이 돋보여요.|Kính mờ làm dịu nền hồng tím để chữ nổi bật hơn.|ပန်းနုနှင့် ခရမ်းနု နောက်ခံကို မှန်မှုန်ဖြင့် ဖုံးကာ စာကို ထင်ရှားစေသည်။',
    aurora:'深蓝夜幕衬着极光和浅色文字，适合在暗处阅读。|深い紺にオーロラと明るい文字。暗い場所での読書に。|Pale text and northern lights on deep navy for reading in dim rooms.|짙은 남색 위에 오로라와 밝은 글씨를 더해 어두운 곳에 어울려요.|Chữ sáng và cực quang trên nền xanh đêm khi đọc ở nơi ít sáng.|နက်ပြာရောင်ပေါ်တွင် မြောက်အလင်းတန်းနှင့် စာလုံးဖျော့ဖြင့် ညဘက်ဖတ်ရန်။',
    modern:'白底、清晰的分隔线和简洁的字形，方便快速查找和填表。|白地にシンプルな文字と区切り線。検索やフォーム入力に。|Clean white surfaces and crisp dividers for scanning lists and filling forms.|흰 바탕과 선명한 구분선으로 검색과 입력이 편해요.|Nền trắng, đường phân cách rõ để tra cứu và điền biểu mẫu.|အဖြူရောင်နှင့် ပိုင်းခြားမျဉ်းများကြောင့် ရှာဖွေရန်နှင့် ဖောင်ဖြည့်ရန် လွယ်ကူသည်။',
    seiran:'青蓝色与大片留白相映，层次清爽，适合浏览目录和资料。|青の濃淡と余白を生かし、目次や資料を見渡しやすく。|Cool blues and open space make directories and references easy to scan.|시원한 푸른색과 넓은 여백으로 목록과 자료가 한눈에 들어와요.|Tông xanh mát và khoảng trống rộng giúp dễ xem danh mục và tài liệu.|ပြာလဲ့သောအရောင်နှင့် နေရာလွတ်များက စာရင်းများကို ကြည့်ရလွယ်စေသည်။',
    aero:'透过水蓝玻璃，眺望千禧年想象中的未来城市。可切换晨昏，暂停气泡、水光和列车。|水色のガラス越しに眺める、2000年頃に夢見た未来都市。時間帯を選び、泡や水面、列車の動きを止められます。|A turn-of-the-millennium vision of tomorrow, seen through blue glass. Pick the light or pause the bubbles, ripples and train.|물빛 유리 너머로 펼쳐지는 2000년대의 미래 도시. 시간대를 고르고 물방울과 물결, 열차를 멈출 수 있어요.|Thành phố tương lai trong mơ đầu thiên niên kỷ sau khung kính xanh. Chọn thời điểm hoặc tạm dừng bong bóng, sóng nước và tàu.|ရေပြာမှန်မှမြင်ရသော ထောင်စုနှစ်အစက စိတ်ကူးယဉ် အနာဂတ်မြို့။ အချိန်ရွေးနိုင်ပြီး ပူဖောင်း၊ ရေလှိုင်းနှင့် ရထားကို ရပ်ထားနိုင်သည်။'
  };
  const guideTitle=()=>v26L('主题说明|テーマガイド|Theme guide|테마 안내|Giới thiệu giao diện|အပြင်အဆင် လမ်းညွှန်');
  const sceneTitle=()=>v26L('城市光影与动效|街の光と動き|City light and motion|도시의 빛과 움직임|Ánh sáng và chuyển động|မြို့၏အလင်းနှင့် လှုပ်ရှားမှု');
  const describe=id=>v26L(descriptions[id]);
  const name=([id,z,j,e])=>id==='aero'?v26L('水色未来 · Frutiger Aero|水色の未来 · Frutiger Aero|Frutiger Aero|물빛 미래 · Frutiger Aero|Tương lai xanh · Frutiger Aero|ရေပြာအနာဂတ် · Frutiger Aero'):dsText(z,j,e);
  function iconButton(id,path,click){
    const b=v15Btn('',click,'secondary');
    b.id=id;b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">'+path+'</svg>';
    return b;
  }
  function guideButton(){
    return iconButton('theme-guide','<path d="M12 3a9 9 0 1 0 0 18c1.8 0 2.5-1.3 1.8-2.7-1.3-2.5.3-3.8 2.4-3.8H18c5 0 3.7-11.5-6-11.5Z"/><circle cx="8" cy="9" r="1"/><circle cx="13" cy="7" r="1"/><circle cx="17" cy="10" r="1"/><circle cx="7" cy="14" r="1"/>',guide);
  }
  function dialog(title,content){
    const d=el('dialog','theme-sheet'),h=el('h2','',title),head=el('div','theme-heading');
    h.id='theme-sheet-title';d.setAttribute('aria-labelledby',h.id);
    const close=v15Btn('×',()=>d.close(),'secondary');
    close.setAttribute('aria-label',v26L('关闭|閉じる|Close|닫기|Đóng|ပိတ်ရန်'));
    head.append(h,close);d.append(head,content);
    d.addEventListener('close',()=>d.remove(),{once:true});
    document.body.append(d);d.showModal();
    return d;
  }
  function guide(){
    const grid=el('div','theme-choices');
    for(const row of DS_THEMES){
      const id=row[0],b=v15Btn('',()=>{d.close();dsSetTheme(id);},'theme-choice');
      b.dataset.sample=id;b.setAttribute('aria-pressed',String(id===root.dataset.theme));
      b.append(el('strong','',name(row)),el('span','',describe(id)));
      grid.append(b);
    }
    const d=dialog(guideTitle(),grid);
  }
  const times={
    auto:'自动（日本时间）|自動（日本時間）|Auto (Japan time)|자동 (일본 시간)|Tự động (giờ Nhật)|အလိုအလျောက် (ဂျပန်စံတော်ချိန်)',
    dawn:'清晨|朝|Dawn|이른 아침|Bình minh|မိုးသောက်',
    day:'白天|昼|Day|낮|Ban ngày|နေ့',
    dusk:'黄昏|夕暮れ|Dusk|해 질 녘|Hoàng hôn|ဆည်းဆာ',
    night:'夜晚|夜|Night|밤|Ban đêm|ည'
  };
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let timer,period='auto',paused=false;
  try{
    const saved=JSON.parse(localStorage.getItem(key));
    if(Object.keys(times).includes(saved?.period))period=saved.period;
    paused=saved?.paused===true;
  }catch{}
  function save(){
    try{localStorage.setItem(key,JSON.stringify({period,paused}));}catch{}
    paint();
  }
  function options(){
    const panel=el('div','aero-controls'),time=el('label','',v26L('时段|時間帯|Time of day|시간대|Thời điểm|အချိန်'));
    const select=el('select'),motion=el('label'),box=el('input');
    for(const [value,label] of Object.entries(times))select.add(new Option(v26L(label),value));
    select.value=period;select.onchange=()=>{period=select.value;save();};
    box.type='checkbox';box.checked=paused;box.onchange=()=>{paused=box.checked;save();};
    time.append(select);motion.append(box,document.createTextNode(v26L('暂停背景动效|背景の動きを止める|Pause background motion|배경 움직임 멈추기|Dừng chuyển động nền|နောက်ခံလှုပ်ရှားမှုကို ရပ်ရန်')));
    panel.append(time,motion);
    if(reduce.matches||navigator.connection?.saveData)panel.append(el('small','',v26L('已按设备偏好停用动态效果。|端末の設定により動きは停止中です。|Motion is off due to your device settings.|기기 설정에 따라 동작이 꺼져 있습니다.|Hiệu ứng đang tắt theo cài đặt thiết bị.|စက်ဆက်တင်အရ လှုပ်ရှားမှု ပိတ်ထားသည်။')));
    dialog(sceneTitle(),panel);
  }
  function paint(){
    clearTimeout(timer);
    if(root.dataset.theme!=='aero')return;
    const now=Date.now(),hour=(new Date(now).getUTCHours()+9)%24;
    root.dataset.aeroTime=period==='auto'?(hour<5?'night':hour<8?'dawn':hour<17?'day':hour<19?'dusk':'night'):period;
    root.dataset.aeroMotion=paused||reduce.matches||navigator.connection?.saveData||document.hidden?'off':'on';
    if(!document.hidden&&period==='auto')timer=setTimeout(paint,3600000-now%3600000+100);
  }
  function scenery(){
    const scene=el('div','aero-scene');
    scene.setAttribute('aria-hidden','true');
    const track=el('div','aero-track'),train=el('div','aero-train');
    for(let i=0;i<4;i++)train.append(el('i'));
    track.append(train);scene.append(el('div','aero-ripples'),track);
    for(let i=0;i<7;i++)scene.append(el('i','aero-bubble'));
    document.body.prepend(scene);
  }
  function mount(){
    const help=$('theme-guide');
    if(help){help.title=guideTitle();help.setAttribute('aria-label',help.title);}
    paint();
    if(root.dataset.theme!=='aero'){
      delete root.dataset.aeroTime;delete root.dataset.aeroMotion;
      const stack=document.querySelector('.aero-stack');
      if(stack){
        const city=stack.querySelector('#v27-home');
        if(city)stack.parentElement.after(city);
        stack.replaceWith(...stack.children);
      }
      document.querySelectorAll('.aero-scene,.aero-actions,[data-aero-only]').forEach(n=>n.remove());
      return;
    }
    if(!document.querySelector('.aero-scene'))scenery();
    const core=document.querySelector('#v1400-home .v1700-core');
    if(page==='home'&&core&&!$('v27-home')){
      const region=V27.shortcut(true);
      region.id='v27-home';region.dataset.aeroOnly='';core.after(region);
    }
    if(page==='home'&&core)core.querySelectorAll('.v1701-info').forEach(card=>{
      const head=card.querySelector('.v1701-info-head'),links=card.querySelector('.v1701-info-links');
      if(!head||!links||links.children.length<=2||head.querySelector('.aero-more'))return;
      const more=v15Btn('',()=>more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded')!=='true')),'aero-more');
      more.dataset.aeroOnly='';
      more.setAttribute('aria-expanded','false');
      more.setAttribute('aria-label',head.textContent.trim()+' · '+v26L('更多工具|その他のツール|More tools|도구 더 보기|Thêm công cụ|နောက်ထပ် ကိရိယာများ'));
      head.append(more);
    });
    // Separate stacks keep the two utility windows independent of verse length.
    if(page==='home'&&core){
      let stack=core.querySelector('.aero-stack');
      if(!stack){
        stack=el('div','aero-stack');
        stack.append(...core.querySelectorAll('.v1701-info'));
        core.append(stack);
      }
      const city=$('v27-home');
      if(city&&city.parentElement!==stack)stack.append(city);
    }
    const hero=$('hero-description')?.parentElement;
    if(!hero)return;
    let actions=hero.querySelector('.aero-actions');
    if(!actions){
      actions=el('div','aero-actions');
      const search=v15Btn('',()=>v1401Open(),'secondary');
      search.append(v1401SearchIcon(),el('span'));
      actions.append(search,iconButton('aero-settings','<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',options));
      const poem=iconButton('aero-poem','<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
        ()=>poem.setAttribute('aria-expanded',String(poem.getAttribute('aria-expanded')!=='true')));
      poem.removeAttribute('aria-haspopup');
      poem.setAttribute('aria-expanded','false');
      poem.setAttribute('aria-controls','hero-title hero-description');
      poem.append(el('span'));
      actions.insertBefore(poem,actions.lastChild);
      hero.prepend(actions);
    }
    actions.querySelector('button span:last-child').textContent=$('v1401-global-search')?.getAttribute('aria-label')||dsText('全站搜索','サイト内検索','Search');
    $('aero-poem').querySelector('span').textContent=v26L('诗笺|詩箋|Poetry|시 한 편|Thơ|ကဗျာ');
    $('aero-settings').title=sceneTitle();$('aero-settings').setAttribute('aria-label',sceneTitle());
  }
  document.addEventListener('visibilitychange',paint);
  window.addEventListener('pageshow',paint);
  reduce.addEventListener?.('change',paint);
  navigator.connection?.addEventListener('change',paint);
  return {name,describe,guideButton,mount};
})();
