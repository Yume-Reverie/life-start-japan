'use strict';
const DiscoveryLab=(()=>{
 const hub='discovery-lab',routes=[hub,...LabData.map(l=>l.id)],M=LabModels;
 const heading='探索课堂|まなびラボ|Discovery Lab|탐구 교실|Lớp khám phá|စူးစမ်းခန်း';
 const groups=['数学|数学|Mathematics|수학|Toán học|သင်္ချာ','物理|物理|Physics|물리|Vật lý|ရူပဗေဒ','化学|化学|Chemistry|화학|Hóa học|ဓာတုဗေဒ','天文与地球|天文と地球|Space & Earth|우주와 지구|Vũ trụ và Trái Đất|အာကာသနှင့် ကမ္ဘာ'];
 const all='全部|すべて|All|전체|Tất cả|အားလုံး';
 const storageKey='lsj.lab.passed.v1';
 let filter=-1,courseLang,siteLang,stop=()=>{};
 const passed=new Set();
 try{for(const id of JSON.parse(localStorage.getItem(storageKey)||'[]'))if(routes.includes(id)&&id!==hub)passed.add(id)}catch{}
 const label=id=>v26L(id===hub?heading:LabData.find(l=>l.id===id).title);
 V1700_TX.lab=heading.split('|');
 LS_ICONS.lab='<path d="M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 14h10"/><circle cx="11" cy="17" r="1"/>';
 for(const [i,id] of routes.entries())V15_ROUTES.push([id,...(i?LabData[i-1].title:heading).split('|').slice(0,3)]);
 const keywords=id=>id===hub?heading.split('|'):[heading,LabData.find(l=>l.id===id).title,...LabData.find(l=>l.id===id).terms].join('|').split('|');
 const T=s=>{
   const a=String(s).split('|'),t=a[courseLang]||a[0];
   return courseLang===0&&siteLang==='zh-Hant'?traditional(t):t;
 };
 const button=(title,f)=>{
   const b=el('button','',title);b.type='button';b.addEventListener('click',f);return b;
 };
 const link=(id,s,cls='')=>{const a=el('a',cls,s);a.href='#'+id;return a};
 const num=i=>String(i+1).padStart(2,'0');
 const init=i=>M.controls[i].map(c=>c[1]);
 const diagram=()=>{
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 480 264');svg.setAttribute('aria-hidden','true');return svg;
 };
 function catalog(panel){
   const top=el('div','lab-top'),intro=el('div'),count=el('div','lab-progress');
   const meter=el('progress');meter.max=LabData.length;meter.value=passed.size;
   meter.setAttribute('aria-label',v26L('答对的小测|正解したクイズ|Quizzes passed|맞힌 퀴즈|Câu đúng|မှန်ကန်သည့် ပဟေဠိ'));
   count.append(el('span','',meter.getAttribute('aria-label')+'   '+passed.size+' / '+meter.max),meter);
   intro.append(el('h1','',label(hub)),el('p','',v26L('调一调参数，用一道题检验你的发现。|気になるテーマを選び、動かして、最後にクイズで確かめよう。|Pick a model, change a variable and test your discovery with a quiz.|모형을 조작하고 퀴즈로 확인하세요.|Thử thay đổi mô hình rồi trả lời câu hỏi.|ပုံစံတစ်ခုကို စမ်းသပ်ပြီး မေးခွန်းဖြေပါ။')));
   top.append(intro,count);
   const bar=el('div','lab-filters'),grid=el('div','lab-grid');
   const cards=LabData.map((l,i)=>{
     const a=link(l.id,'','lab-link'),art=el('div','lab-art'),svg=diagram(),cap=el('div','lab-cap');
     a.dataset.group=l.group;
     const v=init(i);
     if(i===3)v[1]=2;
     if(i===9)v[1]=110;
     if(i===10)v[0]=3;
     svg.innerHTML=M.renderers[i](v,0,T).svg;
     art.append(svg);
     const tag=el('div','lab-tag',num(i)+'  /  '+v26L(groups[l.group]));
     if(passed.has(l.id))tag.append(el('span','lab-done','✓ '+v26L('已通过|正解済み|Passed|통과|Đã đạt|အောင်မြင်')));
     cap.append(tag,el('h2','',label(l.id)));
     a.append(art,cap);return a;
   });
   function paint(){
     Array.from(bar.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===filter+1));
     cards.forEach((a,j)=>a.hidden=filter!==-1&&LabData[j].group!==filter);
   }
   [all,...groups].forEach((g,j)=>bar.append(button(v26L(g),()=>{filter=j-1;paint()})));
   grid.append(...cards);panel.append(top,bar,grid);paint();
 }
 function experiment(panel,i,l,previousValues){
   const stage=el('div','lab-stage'),view=el('div','lab-view'),art=el('div','lab-art'),svg=diagram(),stats=el('div','lab-stats');
   const guide=el('details','lab-guide');
   guide.append(el('summary','',T('读图提示|図の見方|Reading the diagram')),el('p','',T(l.guide)));
   stats.setAttribute('aria-live','off');
   art.append(svg);view.append(art,stats);
   const ctrl=el('div','lab-controls'),actions=el('div','lab-actions'),defs=M.controls[i];
   let values=previousValues||init(i),tick=0,frame=0,previous=0;
   const inputList=[],outputs=[];
   const playText=()=>T('播放|再生|Play'),pauseText=()=>T('暂停|一時停止|Pause');
   const player=button(playText(),()=>frame?halt():start());
   function halt(){
     cancelAnimationFrame(frame);frame=0;previous=0;
     player.textContent=playText();
   }
   stop=halt;
   function draw(){
     const result=M.renderers[i](values,tick,T);
     svg.innerHTML=result.svg;
     const summary=result.stats.join('   ·   ');
     if(stats.textContent!==summary)stats.textContent=summary;
     inputList.forEach((input,j)=>{
       const [,,options,,,unit='']=defs[j];
       if(input.tagName==='SELECT')input.value=values[j];
       else{
         if(i===3&&j===1)input.max=Math.ceil(M.fallTime(values[0])*100)/100;
         input.value=values[j];
         const value=i===3&&j===1?+values[j].toFixed(2):values[j];
         const reading=i===10?T(M.phases[value]):value+unit;
         outputs[j].textContent=reading;input.setAttribute('aria-valuetext',reading);
       }
     });
   }
   function advance(now){
     if(!panel.isConnected||document.hidden){halt();return}
     const dt=previous?Math.min(.1,(now-previous)/1000):0;previous=now;
     tick+=dt*(i===8?values[1]:1);
     let end=false;
     if(i===2){values[0]=Math.min(360,Math.round(tick*45));end=values[0]>=360}
     if(i===3){values[1]=Math.min(M.fallTime(values[0]),tick/2);end=values[1]>=M.fallTime(values[0])}
     if(i===9){values[1]=Math.min(730,Math.round(tick*50));end=values[1]>=730}
     if(i===10)values[0]=Math.floor(tick)%8;
     const key=i===8?Math.floor(tick*30):i===3?Math.floor(values[1]*100):values[i===9?1:0];
     if(key!==advance.last||end){draw();advance.last=key}
     if(end)halt();else frame=requestAnimationFrame(advance);
   }
   function start(){
     if(i===2)tick=values[0]>=360?0:values[0]/45;
     if(i===3)tick=values[1]>=M.fallTime(values[0])?0:values[1]*2;
     if(i===9)tick=values[1]>=730?0:values[1]/50;
     if(i===10)tick=values[0];
     advance.last=null;player.textContent=pauseText();frame=requestAnimationFrame(advance);
   }
   defs.forEach(([name,initial,min,max,step,unit],j)=>{
     const row=el('label','lab-row'),head=el('span','lab-key',T(name)),output=el('b'),list=Array.isArray(min);
     const input=el(list?'select':'input');input.setAttribute('aria-label',T(name));
     if(list)min.forEach((opt,n)=>{
       const o=el('option','',T(opt)+(i===8&&j===1?'×':''));o.value=typeof opt==='number'?opt:n;input.append(o);
     });
     else{input.type='range';input.min=min;input.max=max;input.step=step;head.append(output)}
     inputList.push(input);outputs.push(output);
     input.addEventListener('input',()=>{
       if(i!==8&&!(i===9&&j===0))halt();
       values[j]=Number(input.value);
       if(i===3)values[1]=Math.min(values[1],M.fallTime(values[0]));
       draw();
     });
     row.append(head,input);ctrl.append(row);
   });
   if([2,3,8,9,10].includes(i))actions.append(player);
   actions.append(button(T('重置|リセット|Reset'),()=>{halt();tick=0;values=init(i);draw()}));
   ctrl.append(actions);stage.append(view,ctrl);panel.append(stage,guide,el('p','lab-note',T(l.note)));draw();return ()=>values.slice();
 }
 function study(panel,i,l){
   const foot=el('div','lab-study'),theory=el('div','lab-theory'),quiz=el('div','lab-quiz');
   theory.append(el('h2','',T('看懂原理|しくみ|How it works')),el('p','',T(l.why)));
   const glossary=el('details'),terms=el('div','lab-terms');
   glossary.append(el('summary','',T('中日英术语|日中英の用語|Chinese · Japanese · English')));
   for(const term of l.terms)term.split('|').forEach((word,j)=>{
     const n=el('span','',j===0&&siteLang==='zh-Hant'?traditional(word):word);
     n.lang=[siteLang==='zh-Hant'?'zh-Hant':'zh','ja','en'][j];terms.append(n);
   });
   glossary.append(terms);
   const refs=el('details');refs.append(el('summary','',T('参考资料|参考資料|Sources')));
   for(const url of l.sources){
     const u=new URL(url),a=el('a','lab-source',u.hostname.replace(/^www\./,'')+' · '+decodeURIComponent(u.pathname.split('/').filter(Boolean).pop()).replace(/\.html?$|\.php$/,'').replace(/-/g,' ')+' ↗');
     a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a);
   }
   theory.append(glossary,refs);
   const answers=el('div','lab-answers'),feedback=el('p','lab-feedback');feedback.setAttribute('role','status');
   quiz.append(el('h2','',T('随堂小测|確認クイズ|Quick check')),el('p','',T(l.q)),answers,feedback);
   l.answers.forEach((answer,n)=>{
     const option=button(T(answer),()=>{
       const ok=n===l.correct;
       Array.from(answers.children).forEach(b=>b.removeAttribute('data-result'));
       option.dataset.result=ok?'yes':'no';
       feedback.textContent=ok?'✓ '+T('答对了|正解|Correct')+'   '+T(l.hint):T('再试一次。|もう一度。|Try again. ')+T(l.guide);
       if(ok){
         passed.add(l.id);
         try{localStorage.setItem(storageKey,JSON.stringify([...passed]))}catch{}
       }
     });
     answers.append(option);
   });
   foot.append(theory,quiz);panel.append(foot);
 }
 function lesson(panel,i,previousValues){
   const l=LabData[i],nav=el('div','lab-path'),lang=el('select');
   panel.dataset.group=l.group;panel.lang=[siteLang==='zh-Hant'?'zh-Hant':'zh','ja','en'][courseLang];
   lang.setAttribute('aria-label',v26L('讲解语言|解説の言語|Lesson language|설명 언어|Ngôn ngữ bài học|သင်ခန်းစာ ဘာသာစကား'));
   ['中文','日本語','English'].forEach((s,n)=>{const opt=el('option','',s);opt.value=n;lang.append(opt)});
   lang.value=courseLang;
   lang.onchange=()=>{stop();courseLang=Number(lang.value);panel.replaceChildren();lesson(panel,i,current());panel.querySelector('select').focus({preventScroll:true})};
   nav.append(link(hub,'← '+label(hub)),lang);
   panel.append(nav,el('div','lab-tag',num(i)+'  /  '+T(groups[l.group])),el('h1','',T(l.title)),el('p','lab-lead',T(l.prompt)));
   const current=experiment(panel,i,l,previousValues);study(panel,i,l);
   const bottom=el('div','lab-path');
   bottom.append(link(hub,'← '+label(hub)));
   if(i+1<LabData.length)bottom.append(link(LabData[i+1].id,T('下一课|次へ|Next')+' · '+T(LabData[i+1].title)+' →'));
   panel.append(bottom);
 }
 function mount(root){
   if(siteLang!==activeLocale()){
     siteLang=activeLocale();
     courseLang=siteLang.startsWith('zh')?0:siteLang==='ja'?1:2;
   }
   const panel=el('div','lab');root.append(panel);
   if(page===hub)catalog(panel);else lesson(panel,routes.indexOf(page)-1);
 }
 return {routes,label,keywords,mount,stop:()=>stop()};
})();
