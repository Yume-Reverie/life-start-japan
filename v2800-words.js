'use strict';
// Headwords and examples stay in their source languages. Glosses follow the UI.
const WordContrast=(()=>{
  const L=v26L;
  const overlap=new Set('料理 约束 爱人 天衣无缝 行云流水 学生 教室 体育 专门 问题 意见 出勤 社长 事业 处分 无理 热心 亲切 大事 安心 紧张 救急 停车 运转 信号 入口 出口 地方 旅馆 家内 窗口 白菜 米 点心 市场 写生 手段 异口同声 单刀直入 一石二鸟 四面楚歌 温故知新 半信半疑 大器晚成 画龙点睛'.split(' '));
  const idiom=r=>r[0].length===4;
  const fold=s=>traditional(s.normalize('NFKC').toLowerCase()).normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').normalize('NFC').replace(/[ァ-ヶ]/g,x=>String.fromCharCode(x.charCodeAt(0)-96));
  const keywords='日中 同形異義語 四字熟語 四字成语 中日 同形异义词 略語 缩略语 日语缩写 false friends abbreviations '+V25_CATALOG.contrast.join(' ');
  function mount(root){
    const {data,shortForms}=V282Vocabulary;
    const box=el('section','pp wc'),header=el('div','pp-head'),bar=el('div','wc-bar'),out=el('div','wc-list'),total=el('strong','');
    header.append(V27.icon('book'),el('h1','',V28.t('word-contrast')));
    const search=el('input'),kind=el('select');
    search.type='search';search.placeholder=L('汉字、拼音、假名或释义|漢字・ピンイン・かな・意味|Kanji, pinyin, kana or meaning|한자, 병음, 가나 또는 뜻|Hán tự, pinyin, kana hoặc nghĩa|ကန်ဂျီ၊ ပင်ယင်၊ ကန သို့မဟုတ် အဓိပ္ပာယ်');
    search.setAttribute('aria-label',search.placeholder);
    const types=['全部|すべて|All|전체|Tất cả|အားလုံး','日常词语|日常語|Everyday words|일상어|Từ thường dùng|နေ့စဉ်စကား','四字成语|四字熟語|Four-character idioms|사자성어|Thành ngữ bốn chữ|စာလုံးလေးလုံးစကားပုံ'];
    types.forEach((x,i)=>kind.add(new Option(L(x),String(i))));
    kind.setAttribute('aria-label',types.slice(1).map(L).join(' / '));total.setAttribute('role','status');
    const note=L('对照常见用法，部分词义有重叠。点开词条，比较读音和例句。|代表的な用法を比較します。意味が重なる語もあります。開いて読みと例文を確認。|Compare common uses. Meanings can overlap. Expand for readings and examples.|대표 용례를 비교합니다. 뜻이 겹칠 수도 있습니다. 펼쳐서 발음과 예문을 확인하세요.|So sánh cách dùng phổ biến, nghĩa có thể trùng nhau. Mở để xem cách đọc và ví dụ.|အသုံးများသော အဓိပ္ပာယ်များကို နှိုင်းယှဉ်ပါ။ တချို့တူနိုင်သည်။ အသံထွက်နှင့် ဥပမာများကို ဖွင့်ကြည့်ပါ။');
    bar.append(search,kind,total);box.append(header,el('p','muted',note),bar,out);root.append(box);
    const source=(tag,lang,s)=>{const node=el(tag,'notranslate',s);node.lang=lang;node.translate=false;return node;};
    const labels={
      pairs:'中日对照|日中比較|Word pairs|중일 비교|Đối chiếu|စကားလုံးအတွဲ',
      short:'日语缩略语|日本語の略語|Abbreviations|일본어 약어|Từ viết tắt|ဂျပန်အတိုကောက်',
      find:'缩写、全称或释义|略語・元の言葉・意味|Short form, full form or meaning|약어, 원어 또는 뜻|Dạng tắt, đầy đủ hoặc nghĩa|အတိုကောက်၊ အမည်အပြည့် သို့ အဓိပ္ပာယ်',
      context:'同一缩写可能有多种解释，这里列出常见的生活用法。|場面によって意味が変わる略語もあります。ここでは日常の用例を示します。|Meanings can vary by context. These are common everyday uses.|문맥에 따라 의미가 다를 수 있어 일상 용례를 소개합니다.|Nghĩa tùy ngữ cảnh. Đây là cách dùng thường ngày.|အခြေအနေအလိုက်ကွဲနိုင်ပြီး နေ့စဉ်သုံးအဓိပ္ပာယ်များကို ဖော်ပြထားသည်။',
      translate:'翻译提示|訳し分け|Translation tip|번역 팁|Gợi ý dịch|ဘာသာပြန်အကြံပြုချက်',
      today:'每日一词|今日の一語|Word of the day|오늘의 단어|Từ hôm nay|ယနေ့စကားလုံး',
      saved:'生词本|単語帳|Saved words|단어장|Sổ từ|စကားလုံးစာရင်း',
      save:'加入生词本|単語帳に追加|Save word|단어 저장|Lưu từ|သိမ်းရန်',
      remove:'移出生词本|単語帳から削除|Remove word|단어 삭제|Bỏ từ|ဖယ်ရန်',
      similar:'用法对照|用法の比較|Usage notes|용법 비교|Cách dùng|အသုံးနှိုင်းယှဉ်',
      different:'含义不同|意味の違い|Different meanings|다른 의미|Khác nghĩa|အဓိပ္ပာယ်ကွာခြား',
      more:'显示更多|もっと見る|Show more|더 보기|Xem thêm|ထပ်ကြည့်ရန်',
      quiz:'例句练习|例文クイズ|Practice|예문 연습|Luyện tập|လေ့ကျင့်ရန်',
      ask:'这句话里是什么意思？|この文での意味は？|Which meaning fits this sentence?|이 문장에서 무슨 뜻인가요?|Trong câu này nghĩa là gì?|ဤစာကြောင်းတွင် ဘာကိုဆိုလိုသနည်း။',
      correct:'答对了|正解|Correct|정답|Chính xác|မှန်ပါတယ်',
      check:'参考答案|解答例|Suggested answer|모범 답안|Đáp án|အဖြေ',
      next:'下一题|次の問題|Next question|다음 문제|Câu tiếp|နောက်မေးခွန်း',
      all:'返回词库|一覧に戻る|Back to list|목록으로|Về danh sách|စာရင်းသို့',
      none:'先展开词条，点星号收藏。|項目を開いて星印で保存してください。|Open an entry and select the star to save it.|항목을 열고 별표를 누르세요.|Mở mục và nhấn sao để lưu.|ဖွင့်ပြီး ကြယ်နှိပ်၍ သိမ်းပါ။'
    };
    const tr=k=>L(labels[k]);
    for(const k of ['different','similar'])kind.add(new Option(tr(k),String(kind.length)));
    const controls=el('div','pp-row wc-controls'),message=el('span','muted');
    let onlySaved=false,limit=16,practice=false,deck=[],last='';
    const day=data[Math.floor(Date.parse(v15Today())/86400000)%data.length];
    const today=v15Btn(tr('today')+' · '+day[0],()=>{onlySaved=false;kind.value='0';search.value=day[0];reset();});
    const saved=v15Btn('',()=>{onlySaved=!onlySaved;reset();});
    const quiz=v15Btn('',()=>{practice=!practice;deck=[];draw();});
    message.setAttribute('role','status');controls.append(today,saved,quiz,message);bar.before(controls);
    const modes=el('div','pp-tabs'),hint=header.nextElementSibling,original=search.placeholder;
    let shorts=false;
    const pairsButton=v15Btn(tr('pairs'),()=>mode(false)),shortButton=v15Btn(tr('short'),()=>mode(true));
    modes.append(pairsButton,shortButton);header.after(modes);
    function mode(value){
      shorts=value;
      pairsButton.setAttribute('aria-pressed',String(!shorts));shortButton.setAttribute('aria-pressed',String(shorts));
      controls.hidden=kind.hidden=shorts;
      hint.textContent=shorts?tr('context'):note;
      search.placeholder=shorts?tr('find'):original;search.setAttribute('aria-label',search.placeholder);
      search.value='';kind.value='0';onlySaved=false;reset();
    }
    function abbreviations(){
      const q=fold(search.value);
      const matches=shortForms.filter(r=>!q||r.some(s=>fold(s).includes(q)));
      total.textContent=matches.length+' / '+shortForms.length;
      out.replaceChildren();
      for(const [abbr,full,z,en,ko,vi,my] of matches){
        const card=el('article','wc-abbr');
        card.append(source('strong','ja',abbr),source('span','ja',full));
        if(activeLocale()!=='ja')card.append(el('small','muted',L([z,full,en,ko,vi,my])));
        out.append(card);
      }
      if(!matches.length)out.append(v15Btn(tr('all'),()=>{search.value='';draw();search.focus();}));
    }
    const has=r=>v15State.contrast.includes(r[0]);
    const categories=[()=>true,r=>!idiom(r),idiom,r=>!overlap.has(r[0]),r=>overlap.has(r[0])];
    // Fold only on demand and once per entry, not once per keystroke.
    const index=data.map(r=>[r,r.map(fold)]);
    function status(){
      saved.setAttribute('aria-pressed',String(onlySaved));saved.textContent='★ '+tr('saved')+' '+v15State.contrast.length;
      quiz.setAttribute('aria-pressed',String(practice));quiz.textContent=tr(practice?'all':'quiz');
    }
    function star(r){
      const b=v15Btn('',()=>{
        const prev=v15State.contrast;
        v15State.contrast=has(r)?prev.filter(k=>k!==r[0]):[...prev,r[0]];
        if(!v15Save()){v15State.contrast=prev;message.textContent=V28.t('fail');return;}
        message.textContent='';status();label();
        if(onlySaved){reset();saved.focus({preventScroll:true});}
      });
      function label(){b.textContent=(has(r)?'★ ':'☆ ')+tr(has(r)?'remove':'save');b.setAttribute('aria-pressed',String(has(r)));}
      label();return b;
    }
    function actions(r){
      const buttons=el('div','pp-row wc-actions'),han=v15Tool('han',v15ItemLabel('tool:han')+' →');
      han.addEventListener('click',()=>{hanMem.char=[...new Set(r[0]+r[2])].join('');},true);
      buttons.append(star(r),han);return buttons;
    }
    function question(items){
      if(!deck.length){
        deck=[...items];
        for(let i=deck.length-1;i>0;i--){
          const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];
        }
        if(deck.length>1&&deck.at(-1)[0]===last)deck.unshift(deck.pop());
      }
      const r=deck.pop(),side=Math.random()<.5?0:1,lang=side?'ja':'zh-CN',answer=L(r[4+side]);
      last=r[0];
      // Avoid using an overlapping sense of the same word as the distractor.
      const pool=data.filter(x=>x!==r&&L(x[4+side])!==answer);
      const other=L(pool[Math.floor(Math.random()*pool.length)][4+side]);
      const card=el('section','wc-question'),answers=el('div','pp-row'),result=el('div','wc-result');
      result.setAttribute('role','status');
      const prompt=el('h2','',tr('ask'));prompt.tabIndex=-1;
      card.append(prompt,source('blockquote',lang,r[6+side]),answers,result);
      for(const choice of Math.random()<.5?[answer,other]:[other,answer]){
        const b=v15Btn(choice,()=>{
          for(const option of answers.children)option.disabled=true;
          const next=v15Btn(tr('next')+' →',()=>{draw();out.querySelector('h2').focus();},'primary');
          result.append(el('strong','',(choice===answer?'✓ '+tr('correct'):tr('check'))+' · '+answer),
            source('p',lang,r[side?2:0]+' · '+r[side?3:1]),
            source('p',side?'zh-CN':'ja',r[side?6:7]),el('p','',L(r[side?4:5])),actions(r),next);
          next.focus({preventScroll:true});
        });
        answers.append(b);
      }
      out.append(card);
    }
    function reset(){practice=false;deck=[];limit=16;draw();}
    function draw(){
      if(shorts)return abbreviations();
      status();
      const q=fold(search.value),items=index.filter(([r,terms])=>(!onlySaved||has(r))&&categories[+kind.value](r)&&(!q||terms.some(s=>s.includes(q)))).map(([r])=>r);
      if(q)items.sort((a,b)=>Number([b[0],b[2]].some(x=>fold(x)===q))-Number([a[0],a[2]].some(x=>fold(x)===q)));
      total.textContent=items.length+' / '+data.length;out.replaceChildren();
      if(!items.length){
        if(onlySaved&&!v15State.contrast.length)out.append(el('p','muted',tr('none')));
        out.append(v15Btn(L('没有匹配项，重置筛选|該当なし、条件をクリア|No results. Clear filters|결과 없음, 필터 초기화|Không tìm thấy, đặt lại|မတွေ့ပါ၊ ပြန်ရှာရန်'),()=>{search.value='';kind.value='0';onlySaved=false;reset();search.focus();}));return;
      }
      if(practice){question(items);return;}
      function appendBatch(start){
        for(const r of items.slice(start,limit)){
          const [z,pinyin,j,kana,zh,ja,exZ,exJ]=r;
          const item=el('details','wc-entry'),summary=el('summary',''),body=el('div','wc-sides');
          summary.append(source('strong','zh-CN',z),el('span','muted','↔'),source('strong','ja',j),el('small','muted',tr(overlap.has(z)?'similar':'different')));
          for(const [lang,sound,meaning,ex] of [['zh-CN',pinyin,zh,exZ],['ja',kana,ja,exJ]]){
            const side=el('div',''),line=el('div','pp-row');
            line.append(source('b',lang,lang==='ja'?'日本語':'中文'),source('span',lang,sound));
            side.append(line,el('p','',L(meaning)),source('blockquote',lang,ex));body.append(side);
          }
          item.append(summary,body);
          if(!overlap.has(z)){
            const tip=el('details','wc-tip'),toJa=el('p',''),toZh=el('p','');
            toJa.append(source('b','zh-CN',z),el('span','',' → '),source('span','ja',zh.split('|')[1]));
            toZh.append(source('b','ja',j),el('span','',' → '),source('span','zh-CN',ja.split('|')[0]));
            tip.append(el('summary','',tr('translate')+' · 中文 ⇄ 日本語'),toJa,toZh);item.append(tip);
          }
          item.append(actions(r));item.open=out.childElementCount===0;out.append(item);
        }
        if(items.length>limit){
          const more=v15Btn(tr('more')+' · '+(items.length-limit),()=>{
            const old=limit;limit+=16;more.remove();appendBatch(old);out.children[old].firstChild.focus();
          });
          more.classList.add('wc-more');out.append(more);
        }
      }
      appendBatch(0);
    }
    search.oninput=kind.onchange=reset;
    const previous=SiteUI.panelState(box,()=>({shorts,onlySaved,query:search.value,kind:kind.value,limit}));
    mode(previous?.shorts||false);
    if(previous){
      search.value=previous.query;kind.value=previous.kind;
      onlySaved=previous.onlySaved;limit=previous.limit;
      draw();
    }
    const refs=el('details','pp-fold');
    refs.append(el('summary','',L('参考资料|参考資料|References|참고 자료|Tài liệu|ကိုးကားချက်များ')));
    for(const [label,url] of [['日本年金機構 · 年金記録','https://www.nenkin.go.jp/service/nenkinkiroku/torikumi/teikibin/kako/2020/2020040302.files/0701.pdf'],['文部科学省 · 日本留学試験','https://www.mext.go.jp/a_menu/koutou/ryugaku/1368417.htm'],['鳥取大学 · 日中同形語','https://repository.lib.tottori-u.ac.jp/record/2461/files/jestu3_59.pdf'],['山口大学 · 日中同形語','https://petit.lib.yamaguchi-u.ac.jp/18339/files/151942'],['インターブックス · 朝三暮四','https://www.interbooks.co.jp/column/chinese/20141224/'],['日中辞典 · 一刀両断','https://kotobank.jp/jazhword/一刀両断'],['中日辞典 · 一刀两断','https://kotobank.jp/zhjaword/一刀两断'],['デジタル大辞泉 · 天衣無縫','https://kotobank.jp/word/天衣無縫-577483'],['中日辞典 · 天衣无缝','https://kotobank.jp/zhjaword/天衣无缝'],['成語典 · 行雲流水','https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=1375&webMd=1'],['日本国語大辞典 · 行雲流水','https://kotobank.jp/word/行雲流水-494056']])refs.append(v17External(url,label));
    box.append(refs);
  }
  return {mount,keywords,get count(){return V282Vocabulary.data.length;}};
})();
