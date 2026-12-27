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
    seiran:'松绿、米白和细网格，像一册留有页边的笔记本，适合查资料、排日程。|松葉色と生成りに細い方眼を重ねたノート風。調べ物や予定の整理に。|Pine green, ivory and fine grid lines give your reading and planning space the feel of a notebook.|솔잎색과 미색에 가는 격자를 더해 일정과 자료를 정리하는 노트 같은 테마입니다.|Xanh thông, trắng ngà và ô kẻ mảnh như một cuốn sổ tra cứu và lên lịch.|ထင်းရှူးစိမ်း၊ ဆင်စွယ်ဖြူနှင့် ကွက်စိတ်မျဉ်းများက အချိန်ဇယားရေးရန် မှတ်စုစာအုပ်နှင့် တူသည်။',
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
    const details=el('details','theme-sheet theme-directory');
    const grid=el('div','theme-choices');
    for(const row of DS_THEMES){
      const id=row[0],b=v15Btn('',()=>dsSetTheme(id),'theme-choice');
      b.dataset.sample=id;
      b.setAttribute('aria-pressed',String(id===root.dataset.theme));
      b.append(el('strong','',name(row)),el('span','',describe(id)));
      grid.append(b);
    }
    details.append(el('summary','',guideTitle()),grid);
    return details;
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
  function updateLight(){
    const button=$('aero-settings');
    if(!button)return;
    const time=root.dataset.aeroTime;
    const label=v26L(times[time]);
    let span=button.querySelector('span');
    if(!span){span=el('span');button.append(span);}
    if(span.textContent!==label)span.textContent=label;
    button.setAttribute('aria-label',sceneTitle()+' · '+label);
    if(button.dataset.time===time)return;
    button.dataset.time=time;
    button.querySelector('svg').innerHTML=time==='night'
      ? '<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/><path d="M17 3v6m-3-3h6"/>'
      : time==='day'?'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
      : '<path d="M7 15a5 5 0 0 1 10 0M2 15h20M5 19h14M12 4v2M4 8l2 2m12 0 2-2"/>';
  }
  function paint(){
    clearTimeout(timer);
    if(root.dataset.theme!=='aero')return;
    const now=Date.now(),hour=(new Date(now).getUTCHours()+9)%24;
    root.dataset.aeroTime=period==='auto'?(hour<5?'night':hour<8?'dawn':hour<17?'day':hour<19?'dusk':'night'):period;
    updateLight();
    root.dataset.aeroMotion=paused||reduce.matches||navigator.connection?.saveData||document.hidden?'off':'on';
    if(!document.hidden&&period==='auto')timer=setTimeout(paint,3600000-now%3600000+100);
  }
  // Inline vector parts share paint definitions, so the train and fish can
  // change lighting and articulate independently without redrawing the lake.
  function express(){
    const train=el('div','aero-train');
    train.innerHTML=`<svg viewBox="0 0 632 40" width="100%" height="100%">
      <defs>
        <linearGradient id="ae-hull" x2="0" y2="1">
          <stop stop-color="#8baec4"/><stop offset=".14" stop-color="#fff"/>
          <stop offset=".58" stop-color="#f1f8fc"/><stop offset=".81" stop-color="#bcd8e4"/><stop offset="1" stop-color="#4d6579"/>
        </linearGradient>
        <linearGradient id="ae-cab" x2="0" y2="1"><stop stop-color="#2d6e8a"/><stop offset="1" stop-color="#081e35"/></linearGradient>
        <pattern id="ae-windows" width="13" height="40" patternUnits="userSpaceOnUse">
          <rect x="1" y="11" width="9" height="8" rx="2" fill="var(--ae-window)"/>
        </pattern>
        <g id="ae-coach">
          <rect x="0" y="2" width="145" height="33" rx="4" fill="url(#ae-hull)"/>
          <path d="M0 9H145V21H0Z" fill="#163551"/>
          <path d="M7 9H139V21H7Z" fill="url(#ae-windows)"/>
          <path d="M0 25H145" stroke="#007aa4" stroke-width="3"/>
          <path d="M7 35h23m85 0h23" stroke="#122c40" stroke-width="5"/>
          <path d="M137 6v26h-11V6Z" stroke="#547088" fill="none"/>
          <path d="M10 5H135" stroke="white" opacity=".9"/>
        </g>
        <g id="ae-nose">
          <path d="M0 3Q72 -1 105 5Q123 8 136 17Q164 22 168 29Q169 35 153 35H0Z" fill="url(#ae-hull)"/>
          <path d="M0 9H86V21H0Z" fill="#163551"/><path d="M6 9H80V21H6Z" fill="url(#ae-windows)"/>
          <path d="M94 6Q119 5 139 18Q113 20 94 14Z" fill="url(#ae-cab)"/>
          <path d="M0 24H83Q128 24 155 30Q85 26 0 28Z" fill="#007aa4"/>
          <path d="M86 6h-9v25h9Z" stroke="#647f97" fill="none"/>
          <path d="M8 35h21m54 0h26" stroke="#122c40" stroke-width="5"/>
          <path d="M146 22l12 3" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        </g>
      </defs>
      <path d="M143 17H490" stroke="#243a4a" stroke-width="24"/>
      <use href="#ae-nose" transform="translate(168 0) scale(-1 1)" color="#ed7758"/>
      <use href="#ae-coach" x="170"/><use href="#ae-coach" x="317"/>
      <use href="#ae-nose" x="464" color="#fffcd3"/>
    </svg>`;
    return train;
  }
  function aquarium(){
    const pool=el('div','aero-aquarium');
    // Side profiles. Each silhouette keeps a single visible eye and a level dorsal fin.
    const reef=[
      {color:'#ff8729',stripe:'#fffbea',bars:'M76 3Q63 24 77 46M51 2Q43 15 53 19Q44 29 51 48M32 11Q27 25 32 35'},
      {color:'#ffe45b',stripe:'#16405a',bars:'M84 5Q93 23 78 46M57 2Q64 21 51 48M38 4Q43 16 36 36',deep:true},
      {color:'#fffbd6',stripe:'#183850',bars:'M86 2Q91 20 77 47M58 1Q70 28 47 49M35 6Q47 22 34 42',deep:true},
      {color:'#ffab39',stripe:'#f9ffef',bars:'M79 3Q64 24 78 46M50 2Q58 15 49 28L47 46M31 10L31 36'}
    ];
    for(const [i,{color,stripe,bars,deep}] of reef.entries()){
      const path=el('div','fish-lane'),fish=el('div','aero-fish');
      const shape=deep?'M22 22C42 21 41 6 62 5Q80 4 92 21L99 24Q97 27 93 27C73 55 45 44 34 31L22 28Z'
        :'M21 22C41 22 47 9 69 10Q88 10 98 23Q100 27 94 29C77 44 55 37 36 30L21 28Z';
      fish.innerHTML=`<svg viewBox="0 0 100 48" width="100%" height="100%">
        <defs>
          <linearGradient id="fish-light-${i}" x2="0" y2="1">
            <stop stop-color="#005c75" stop-opacity=".48"/><stop offset=".22" stop-color="#fffece" stop-opacity=".42"/>
            <stop offset=".43" stop-color="#fff" stop-opacity="0"/><stop offset=".83" stop-color="#005879" stop-opacity=".42"/>
            <stop offset="1" stop-color="#8ae6ef" stop-opacity=".75"/>
          </linearGradient>
          <clipPath id="fish-clip-${i}"><path d="${shape}"/></clipPath>
        </defs>
        <g fill="${deep?'#ffcf27':color}" stroke="#184952" stroke-width="1.7" opacity=".86">
          <path d="${deep?'M77 12C62 0 44 1 32 -6L43 12L34 21L62 17ZM72 35Q60 52 38 45L40 31Z':'M78 12Q60 0 50 9L40 10L36 21ZM65 32Q50 45 36 37L42 26Z'}"/>
          <g class="aero-tail">
            <path d="M32 22Q19 24 9 13Q3 11 2 23Q1 38 7 37Q19 27 32 28Z"/>
            <path d="M21 25L6 18M21 25H5M21 25L6 33" stroke="#fff8c5" opacity=".65"/>
          </g>
        </g>
        <path d="${shape}" fill="${color}"/>
        <g clip-path="url(#fish-clip-${i})">
          ${deep?'<path d="M23 12H51L66 47H24Z" fill="#ffd520"/>':'<path d="'+bars+'" fill="none" stroke="#512f24" stroke-width="12"/>'}
          <path d="${bars}" fill="none" stroke="${stripe}" stroke-width="${deep?10:7}"/>
          <path d="${shape}" fill="url(#fish-light-${i})"/>
          <path d="M79 21Q74 30 83 32M92 25L99 26" fill="none" stroke="#144858" stroke-width="1.4" opacity=".65"/>
          <path class="fish-glint" d="M36 7Q62 23 72 1L67 16L81 26" fill="none" stroke="#deffff" stroke-width="2.7"/>
        </g>
        <path class="fish-paddles" d="M73 24Q51 21 56 35Q67 36 73 24" stroke="#947a45" fill="#ffda68" opacity=".8"/>
        <circle cx="87" cy="20" r="3.8" fill="#102b3c" stroke="#fff7c1" stroke-width="1.4"/>
        <circle cx="88" cy="19" r="1.2" fill="#fff"/>
      </svg>`;
      path.append(fish);pool.append(path);
    }
    return pool;
  }
  function scenery(){
    const scene=el('div','aero-scene');
    scene.setAttribute('aria-hidden','true');
    const track=el('div','aero-track'),crossing=el('div','aero-crossing');
    track.append(express());
    crossing.append(track);
    const voyage=el('div','aero-voyage'),launch=el('div','aero-launch');
    voyage.append(el('div','aero-sail'));
    launch.innerHTML=`<svg viewBox="0 0 100 36" width="100%" height="100%">
      <path d="M0 28Q34 24 58 27L9 30" fill="#e6fdff" opacity=".7"/>
      <path d="M48 20L60 13H76L83 20M65 13V5" fill="#203e57" stroke="#fff" stroke-width="2"/>
      <path d="M35 19Q64 21 97 16L84 26H44Z" fill="#f6feff"/>
      <path d="M41 24H88L82 27H45Z" fill="#114569"/>
      <path d="M52 30h34m-28 3h18" stroke="#e0fbff" stroke-width="1.4" opacity=".65"/>
      <circle cx="65" cy="6" r="2" fill="#ffb053"/>
    </svg>`;
    scene.append(el('div','aero-ripples'),crossing,voyage,launch,aquarium(),el('div','aero-starlight'));
    for(let i=0;i<7;i++)scene.append(el('i','aero-bubble'));
    document.body.prepend(scene);
  }
  // Local, two-tone symbols. Keep the original SVG for instant theme changes.
  const glyphs={
    todo:['M6 4h12a2 2 0 0 1 2 2v14H4V6a2 2 0 0 1 2-2Z','M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 2h6v4H9z','m8 13 3 3 5-6'],
    expiry:['M2 6h20v13H2z','M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z M14 10h5m-5 4h3','M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-6 6q4-5 8 0'],
    hours:['M12 5a8 8 0 1 1 0 16 8 8 0 1 1 0-16','M12 6a8 8 0 1 1 0 16 8 8 0 1 1 0-16M10 2h4m-2 0v4m6 2 2-2','M12 10v4l3 2'],
    budget:['M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z','M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z','m9 8 3 4 3-4m-6 4h6m-6 3h6m-3-3v5'],
    living:['M3 8h17v12H3z','M19 8H5a2 2 0 0 1 0-4l11-1v5M3 6v12q0 2 2 2h13q2 0 2-2v-2m0-5V9q0-1-2-1','M22 11h-6a2.5 2.5 0 1 0 0 5h6z'],
    pay:['M3 6h18v12H3z','M5 5h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm1 7h.5m11 0h.5','m9 8 3 4 3-4m-6 4h6m-6 2.5h6m-3-2.5v5'],
    dates:['M3 9h18v11H3z','M5 5h14q2 0 2 2v11q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm-2 4h18M7 3v4m10-4v4','m9 12-2.5 2.5L9 17m6-5 2.5 2.5L15 17m-8-2.5h10'],
    deadline:['M6 3h12v3l-5 6 5 6v3H6v-3l5-6-5-6z','M4 3h16M4 21h16M6 3v2q0 3 5 7-5 4-5 7v2M18 3v2q0 3-5 7 5 4 5 7v2','m10 7 2 2 2-2m-5 11 3-3 3 3'],
    admin:['M5 2h9l5 5v14H5z','M14 2H7q-2 0-2 2v16q0 2 2 2h10q2 0 2-2V7l-5-5v5h5M9 10h5','m9 15 2 2 4-4'],
    housing:['M4 10 12 3l8 7v11H4z','M2 11 12 3l10 8M4 10v9q0 2 2 2h12q2 0 2-2v-9','M9 21v-8h6v8'],
    study:['M2 9 12 4l10 5-10 5z','M2 9 12 4l10 5-10 5zM6 11v6q6 5 12 0v-6','M22 9v7'],
    work:['M3 10h18v10H3z','M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2Z','M3 11q9 5 18 0m-9 1v4'],
    words:['M3 4h14v11H8l-4 4z','M3 17V6q0-2 2-2h11q2 0 2 2v7q0 2-2 2H7l-4 3zM21 10v11l-4-3h-6','m8 12 2.5-5 2.5 5m-4-1h3'],
    apps:['M5 6q7-6 14 0v6l-4 5H9l-4-5z','M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4','m9 10 3 3 3-3m-3 3v4'],
    waste:['M5 7h14l-1 14H6z','M3 6h18m-16 0 1 13q0 2 2 2h8q2 0 2-2l1-13M9 6V3h6v3','M10 10v7m4-7v7'],
    health:['M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20','M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20','M7 12h10m-5-5v10'],
    schedule:['M3 9h18v11H3z','M5 5h14q2 0 2 2v11q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm-2 4h18M7 3v4m10-4v4','m9 14 2 2 4-4']
  };
  function symbol(svg,key){
    const shape=glyphs[key];
    if(!svg||!shape||svg.querySelector('.aero-glyph'))return;
    const group=document.createElementNS(svg.namespaceURI,'g');
    group.setAttribute('class','aero-glyph');
    group.dataset.aeroOnly='';
    for(const d of shape){
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d',d);
      group.append(path);
    }
    svg.append(group);
  }
  function icons(){
    for(const link of document.querySelectorAll('.v1701-info-link[data-info]'))symbol(link.querySelector('svg'),link.dataset.info);
    for(const link of document.querySelectorAll('.d2-quick-link'))symbol(link.querySelector('svg'),Array.from(link.classList).find(k=>Object.hasOwn(glyphs,k)));
    for(const link of document.querySelectorAll('#v27-home .v27-jump'))symbol(link.querySelector('svg'),link.dataset.jump==='guides'?'admin':link.dataset.jump);
  }
  function mount(){
    document.querySelectorAll('.theme-directory .theme-choice').forEach(b=>{
      b.setAttribute('aria-pressed',String(b.dataset.sample===root.dataset.theme));
    });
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
    if(page==='home')icons();
    const hero=$('hero-description')?.parentElement;
    if(!hero)return;
    let actions=hero.querySelector('.aero-actions');
    if(!actions){
      actions=el('div','aero-actions');
      actions.append(iconButton('aero-settings','',options));
      const poem=iconButton('aero-poem','<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
        ()=>poem.setAttribute('aria-expanded',String(poem.getAttribute('aria-expanded')!=='true')));
      poem.removeAttribute('aria-haspopup');
      poem.setAttribute('aria-expanded','false');
      poem.setAttribute('aria-controls','hero-title hero-description');
      poem.append(el('span'));
      actions.insertBefore(poem,actions.lastChild);
      hero.prepend(actions);
    }
    if(!$('aero-settings').dataset.time)updateLight();
    $('aero-poem').querySelector('span').textContent=v26L('诗笺|詩箋|Poetry|시 한 편|Thơ|ကဗျာ');
    $('aero-settings').title=sceneTitle();
  }
  document.addEventListener('visibilitychange',paint);
  window.addEventListener('pageshow',paint);
  reduce.addEventListener?.('change',paint);
  navigator.connection?.addEventListener('change',paint);
  return {name,describe,guide,mount};
})();
