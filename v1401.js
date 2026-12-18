'use strict';
// Reuse the original search form and submit handler. The dialog only proxies the query.
const V1401_TX={
 search:['全站搜索','サイト内検索','Search site','사이트 검색','Tìm kiếm toàn trang','ဝက်ဘ်ဆိုက် ရှာဖွေရန်'],
 placeholder:['搜索指南、手续或工具…','手続き・ガイド・ツールを検索…','Search guides, procedures or tools…','가이드·절차·도구 검색…','Tìm hướng dẫn, thủ tục hoặc công cụ…','လမ်းညွှန်၊ လုပ်ထုံးလုပ်နည်း၊ ကိရိယာ ရှာရန်…'],
 submit:['搜索','検索','Search','검색','Tìm kiếm','ရှာရန်'],
 close:['关闭搜索','検索を閉じる','Close search','검색 닫기','Đóng tìm kiếm','ရှာဖွေမှု ပိတ်ရန်'],
 quick:['快捷入口','クイックリンク','Quick links','빠른 링크','Liên kết nhanh','အမြန် လင့်ခ်များ'],
 keyhint:['Ctrl / ⌘ + K 打开 · Esc 关闭','Ctrl / ⌘ + K で開く · Esc で閉じる','Ctrl / ⌘ + K to open · Esc to close','Ctrl / ⌘ + K 열기 · Esc 닫기','Ctrl / ⌘ + K để mở · Esc để đóng','Ctrl / ⌘ + K ဖွင့်ရန် · Esc ပိတ်ရန်'],
 privacy:['免费使用 · 无需注册 · 多语言支持','無料・登録不要・多言語対応','Free · No account · Multilingual','무료·가입 불필요·다국어 지원','Miễn phí · Không cần tài khoản · Đa ngôn ngữ','အခမဲ့ · အကောင့်မလို · ဘာသာစကားမျိုးစုံ'],
 journey:['来日阶段导航','来日前後の生活ナビ','Life stages','생활 단계 안내','Hướng dẫn theo giai đoạn','နေထိုင်မှု အဆင့်များ'],
 compact:['来日前至长期生活，按阶段准备。','来日前から長期生活まで、段階別に準備。','Prepare for each stage of life in Japan.','입국 전부터 장기 생활까지 단계별 준비.','Chuẩn bị theo từng giai đoạn sống tại Nhật.','ဂျပန်တွင် နေထိုင်မှုအဆင့်အလိုက် ပြင်ဆင်ပါ။'],
 check:['三问生活诊断','3問の生活ナビ','Quick life check','3문항 생활 안내','Ba câu hỏi định hướng','မေးခွန်းသုံးခုဖြင့် လမ်းညွှန်'],
 personal:['我的生活','マイ生活','My life','내 생활','Cuộc sống của tôi','ကျွန်ုပ်၏ ဘဝ'],
 guide:['生活指南','生活ガイド','Life guides','생활 가이드','Hướng dẫn cuộc sống','နေထိုင်မှု လမ်းညွှန်'],
 tools:['实用工具','便利ツール','Useful tools','생활 도구','Công cụ hữu ích','အသုံးဝင် ကိရိယာများ'],
 region:['地区生活','地域生活','Local life','지역 생활','Cuộc sống địa phương','ဒေသတွင်း နေထိုင်မှု'],
 rights:['生活权益','生活の権利','Life & rights','생활 권리','Quyền trong cuộc sống','နေထိုင်မှု အခွင့်အရေးများ'],
 checkdesc:['三问找到下一步','3問で次の一歩','Find your next step','다음 단계 찾기','Tìm bước tiếp theo','နောက်တစ်ဆင့် ရှာရန်']
};
const v1401L=k=>{const a=V1401_TX[k],i=({zh:0,'zh-Hant':0,ja:1,en:2,ko:3,vi:4,my:5})[activeLocale()]??2;return activeLocale()==='zh-Hant'?traditional(a[0]):localizedEnglish(a[i],activeLocale());};
function v1401SearchIcon(){const s=el('span','v1401-search-icon');s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';return s;}
let v1401ReturnFocus=null;
function v1401Close(){const d=$('v1401-search-dialog');if(!d?.open)return;const previous=v1401ReturnFocus;v1401ReturnFocus=null;d.close();if(previous?.isConnected)previous.focus({preventScroll:true});}
function v1401Open(){
 const d=$('v1401-search-dialog');if(!d||d.open)return;
 v1401ReturnFocus=document.activeElement;
 const input=$('v1401-dialog-query');input.value=$('site-search').value;d.showModal();input.focus();input.select();
}
function v1401Dialog(){
 let d=$('v1401-search-dialog');if(!d){
  d=el('dialog','v1401-dialog');d.id='v1401-search-dialog';d.setAttribute('aria-labelledby','v1401-dialog-title');
  // Chromium search inputs may consume Escape to clear a non-empty value.
  // Handle it before the input default action, while respecting active IME composition.
  d.addEventListener('keydown',ev=>{
   if(ev.key==='Escape'&&d.open&&!ev.isComposing&&ev.keyCode!==229){
    ev.preventDefault();ev.stopPropagation();v1401Close();
   }
  },true);
  d.addEventListener('cancel',ev=>{ev.preventDefault();v1401Close();});
  d.addEventListener('click',ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)v1401Close();}});
  document.body.append(d);
  document.addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&!ev.altKey&&ev.key.toLowerCase()==='k'&&!ev.isComposing){ev.preventDefault();v1401Open();}});
  window.addEventListener('hashchange',v1401Close);
 }
 if(d.open)return;
 const heading=el('div','v1401-dialog-head'),title=el('h2','',v1401L('search'));title.id='v1401-dialog-title';
 const close=el('button','v1401-close','×');close.type='button';close.setAttribute('aria-label',v1401L('close'));close.onclick=v1401Close;heading.append(title,close);
 const form=el('form','v1401-dialog-form');form.setAttribute('role','search');
 const input=el('input');input.id='v1401-dialog-query';input.type='search';input.maxLength=120;input.placeholder=v1401L('placeholder');input.setAttribute('aria-label',v1401L('search'));
 const submit=el('button','primary',v1401L('submit'));submit.type='submit';form.append(v1401SearchIcon(),input,submit);
 form.onsubmit=ev=>{ev.preventDefault();$('site-search').value=input.value.trim().slice(0,120);v1401Close();$('site-search-form').requestSubmit();};
 const links=el('div','v1401-dialog-links');for(const [route,key] of [['life-start','journey'],['life-check','check'],['my-life','personal'],['guide','guide'],['tools','tools'],['local-life','region'],['life-rights','rights']]){
  const a=v1400Link(route,v1401L(key));a.append(el('span','v1401-link-arrow','↗'));a.addEventListener('click',v1401Close);links.append(a);
 }
 links.addEventListener('keydown',ev=>{if(!['ArrowDown','ArrowUp'].includes(ev.key))return;const all=[...links.querySelectorAll('a')],i=all.indexOf(document.activeElement);if(i<0)return;ev.preventDefault();all[(i+(ev.key==='ArrowDown'?1:all.length-1))%all.length].focus();});
 input.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'&&!input.value){ev.preventDefault();links.querySelector('a')?.focus();}});
 d.replaceChildren(heading,form,el('p','v1401-quick-label',v1401L('quick')),links,el('p','v1401-keyhint',v1401L('keyhint')));
 if(activeLocale()==='zh-Hant')translateTraditionalDOM(d);
}
function v1401Header(){
 const row=document.querySelector('header .languages');if(!row)return;
 let b=$('v1401-global-search');if(!b){b=el('button','v1401-global-search');b.id='v1401-global-search';b.type='button';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','v1401-search-dialog');b.onclick=v1401Open;row.append(b);}
 b.replaceChildren(v1401SearchIcon());b.title=v1401L('search')+' (Ctrl / ⌘ + K)';b.setAttribute('aria-label',v1401L('search'));
 if(activeLocale()==='zh-Hant'){b.title=traditional(b.title);b.setAttribute('aria-label',traditional(v1401L('search')));}
 v1401Dialog();
}
function v1401Home(){
 const root=$('v1400-home'),hero=document.querySelector('.hero>div:first-child');if(!root||!hero)return;
 hero.querySelector('.v1400-brandline')?.remove();
 const brand=root.querySelector('.v1400-brandline');if(brand)$('hero-description').after(brand);
 $('privacy').textContent=v1401L('privacy');
 const need=root.querySelector('.v1400-needs'),block=document.querySelector('.v18-unified');
 if(need&&block){need.querySelector('h2').after(block);block.classList.add('v1401-inline-search');block.querySelector('.v181-search-label')?.classList.add('v1401-sr-only');
  const q=$('site-search');q.placeholder=v1401L('placeholder');q.setAttribute('aria-label',v1401L('search'));$('site-search-submit').textContent=v1401L('submit');
 }
 const feature=root.querySelector('.v1400-feature');if(feature){feature.querySelector('p').textContent=v1401L('compact');feature.querySelector('.v1400-kicker').textContent='LIFE JOURNEY';}
 const check=root.querySelector('.v1400-check p');if(check)check.textContent=v1401L('checkdesc');
 if(activeLocale()==='zh-Hant'){translateTraditionalDOM(hero);translateTraditionalDOM(root);$('site-search').placeholder=traditional(v1401L('placeholder'));$('site-search').setAttribute('aria-label',traditional(v1401L('search')));}
}
const v1401OldChrome=renderReleaseChrome;
renderReleaseChrome=function(){v1401OldChrome();if(page==='home')v1401Home();v1401Header();};
