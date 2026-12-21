'use strict';
// Headwords and examples stay in their source languages. Glosses follow the UI.
const WordContrast=(()=>{
  const L=v26L;
  const data=[
    ['勉强','miǎn qiǎng','勉強','べんきょう','困难地做到，或不情愿|無理に、やっと|Reluctantly or with difficulty|마지못해, 간신히|Miễn cưỡng, cố lắm mới được|မတတ်သာ၍ သို့မဟုတ် ခက်ခက်ခဲခဲ','学习、用功|学ぶこと|Studying|공부|Học tập|စာလေ့လာခြင်း','他勉强赶上了末班车。','図書館で日本語を勉強します。'],
    ['手纸','shǒu zhǐ','手紙','てがみ','大陆普通话中常指卫生纸|中国大陸では主にトイレットペーパー|Usually toilet paper in mainland China|중국 본토에서 주로 화장지|Ở Trung Quốc đại lục thường là giấy vệ sinh|တရုတ်ပြည်မကြီးတွင် အိမ်သာသုံးစက္ကူ','书信|便り、書簡|A letter|편지|Thư|ပေးစာ','洗手间的手纸用完了。','祖母から手紙が届いた。'],
    ['大丈夫','dà zhàng fu','大丈夫','だいじょうぶ','有志气、有担当的男子|志のある立派な男性|A man of courage and integrity|기개 있는 남자|Người đàn ông có chí khí|သတ္တိနှင့် သိက္ခာရှိသူ','没问题、不要紧，也可委婉谢绝|問題ない、遠慮する時にも使う|Okay, safe, or a polite “no thanks”|괜찮다, 완곡한 거절도 가능|Ổn, cũng có thể dùng để từ chối lịch sự|အဆင်ပြေသည်၊ ယဉ်ကျေးစွာ ငြင်းရာတွင်လည်းသုံး','大丈夫要言而有信。','袋ですか？ 大丈夫です。'],
    ['迷惑','mí huò','迷惑','めいわく','困惑，也可指使人迷失判断|戸惑う、惑わせる|Confusion or misleading someone|혼란스럽다, 현혹하다|Bối rối hoặc làm ai lầm lẫn|နားမလည်ခြင်း သို့မဟုတ် လှည့်စားခြင်း','给别人带来的困扰、麻烦|人にかける負担や不快感|Inconvenience or nuisance|민폐|Phiền toái cho người khác|သူတစ်ပါးကို အနှောင့်အယှက်ပေးခြင်း','这道题让我很迷惑。','ご迷惑をおかけしました。'],
    ['爱人','ài ren','愛人','あいじん','大陆普通话中可称自己的配偶|中国大陸では配偶者の呼び方にもなる|Can mean spouse in mainland China|중국 본토에서는 배우자|Có thể chỉ vợ hoặc chồng ở Trung Quốc đại lục|တရုတ်ပြည်မကြီးတွင် အိမ်ထောင်ဖက်','常指婚外情人|不倫相手を指すことが多い|Often a lover outside marriage|주로 불륜 상대|Thường chỉ người tình ngoài hôn nhân|အများအားဖြင့် အိမ်ထောင်ပြင်ပချစ်သူ','这是我的爱人。','小説の主人公には愛人がいる。'],
    ['汽车','qì chē','汽車','きしゃ','汽车、机动车|自動車|Automobile|자동차|Ô tô|ကား','蒸汽列车，部分地区泛指火车|蒸気機関車の列車、地域によっては列車一般|Steam train, regionally any train|증기 열차, 일부 지역에서는 기차|Tàu hơi nước, có nơi chỉ tàu hỏa nói chung|ရေနွေးငွေ့ရထား၊ ဒေသအလိုက် ရထား','他开汽车去上班。','汽車が汽笛を鳴らして走る。'],
    ['床','chuáng','床','ゆか','睡觉用的床|寝台、ベッド|Bed|침대|Giường|အိပ်ရာ','读作 ゆか 时指地板|部屋の床面|Floor of a room|바닥|Sàn nhà|ကြမ်းပြင်','他躺在床上看书。','床にかばんを置いた。'],
    ['新闻','xīn wén','新聞','しんぶん','新近发生的消息、报道|ニュース、報道|News|뉴스|Tin tức|သတင်း','报纸、新闻报刊|報道を載せる新聞紙|Newspaper|신문|Báo|သတင်းစာ','今晚的新闻讲了什么？','駅で朝の新聞を買った。'],
    ['约束','yuē shù','約束','やくそく','限制、管束|制限する、律する|Restrain or regulate|제약, 단속|Ràng buộc, kiềm chế|ကန့်သတ်ထိန်းချုပ်ခြင်း','约定、承诺|取り決め、誓い|Promise or arrangement|약속|Lời hứa, cuộc hẹn|ကတိ၊ ချိန်းဆိုချက်','规则约束着每一位成员。','友達と会う約束がある。'],
    ['丈夫','zhàng fu','丈夫','じょうぶ','已婚女子的配偶|夫|Husband|남편|Chồng|ခင်ပွန်း','结实、健康|頑丈、健康|Sturdy or healthy|튼튼하다|Bền, khỏe|ခိုင်ခံ့သော၊ ကျန်းမာသော','她的丈夫是老师。','このかばんは軽くて丈夫です。'],
    ['人间','rén jiān','人間','にんげん','人世、世间|人の世|The human world|인간 세상|Nhân gian|လူ့လောက','人、人类|人、人類|Human being|사람|Con người|လူသား','春天又回到了人间。','人間は失敗から学ぶ。'],
    ['料理','liào lǐ','料理','りょうり','处理、照料，也可指菜肴|処理する、世話をする。食事の意味もある|Handle or attend to, also cuisine|처리하다, 돌보다, 요리|Lo liệu, cũng chỉ món ăn|စီမံသည်၊ ချက်ပြုတ်မှုလည်းဆိုနိုင်','日常多指烹饪或菜肴|主に調理や食べ物|Usually cooking or a dish|주로 음식이나 요리|Thường là nấu ăn hoặc món ăn|အများအားဖြင့် ဟင်းချက်ခြင်း သို့မဟုတ် ဟင်းလျာ','她在家料理家务。','父は料理が得意だ。'],
    ['朝三暮四','zhāo sān mù sì','朝三暮四','ちょうさんぼし','常指反复无常、心意不定|気が変わりやすく一貫しない|Often fickle or changeable|주로 변덕스러움|Thường chỉ sự hay thay đổi|မကြာခဏ စိတ်ပြောင်းခြင်း','拘泥眼前差别，忽视结果相同|目先の違いに気を取られ、結果が同じと気づかない|Missing the same outcome behind superficial differences|눈앞의 차이에 얽매여 같은 결과를 놓침|Chỉ thấy khác biệt trước mắt mà bỏ qua kết quả như nhau|အပေါ်ယံကွဲပြားမှုကြောင့် ရလဒ်တူသည်ကို သတိမပြုမိခြင်း','做事要有恒心，不能朝三暮四。','総額は同じなのに、前払いが安いと喜ぶのは朝三暮四だ。'],
    ['一刀两断','yī dāo liǎng duàn','一刀両断','いっとうりょうだん','常比喻彻底断绝关系|関係をきっぱり断つ|Often severing ties completely|관계를 단호히 끊음|Thường chỉ cắt đứt quan hệ|ဆက်ဆံရေးကို ပြတ်ပြတ်သားသား ဖြတ်ခြင်း','也常形容果断地处理或批驳|物事を決然と処理・批判する意味もある|Also to settle or dismiss decisively|단호히 처리하거나 비판함|Cũng chỉ giải quyết hoặc bác bỏ dứt khoát|ပြတ်သားစွာ ဆုံးဖြတ်ဝေဖန်ခြင်းလည်းဆိုနိုင်','他决定和过去的一切一刀两断。','その評論家は新案を一刀両断にした。'],
    ['天衣无缝','tiān yī wú fèng','天衣無縫','てんいむほう','严密完美，没有破绽|隙や欠点がなく完璧|Seamless and flawless|빈틈없이 완벽함|Hoàn hảo, không sơ hở|အပြစ်အနာအဆာမရှိခြင်း','也可以形容人的天真、不做作|人柄が無邪気で飾らない意味もある|Also a naturally uninhibited personality|천진난만한 성격도 뜻함|Cũng tả tính cách tự nhiên, hồn nhiên|ဟန်ဆောင်မှုမရှိ ဖြူစင်သောသဘာဝလည်းဆိုနိုင်','两人的配合天衣无缝。','彼女の天衣無縫な人柄にひかれた。'],
    ['行云流水','xíng yún liú shuǐ','行雲流水','こううんりゅうすい','常形容文章、动作自然流畅|文章や動作の流れるような自然さ|Often the fluidity of writing or movement|주로 글이나 동작이 자연스럽고 유려함|Thường tả văn hoặc động tác trôi chảy|စာဟန်၊ လှုပ်ရှားမှု သဘာဝကျ ချောမွေ့ခြင်း','也形容顺其自然、无所执着的生活态度|執着せず自然に任せる生き方にも使う|Also living freely without attachment|집착 없이 자연을 따르는 삶도 표현|Cũng chỉ cách sống thuận tự nhiên, không vướng bận|တွယ်တာမှုမရှိ သဘာဝအတိုင်း နေထိုင်ခြင်းလည်းဆိုနိုင်','这篇散文写得如行云流水。','行雲流水の境地で暮らしたい。']
  ];
  const fold=s=>traditional(s.normalize('NFKC').toLowerCase()).normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').normalize('NFC').replace(/[ァ-ヶ]/g,x=>String.fromCharCode(x.charCodeAt(0)-96));
  const keywords='日中 同形異義語 四字熟語 四字成语 中日 同形异义词 false friends '+data.map(x=>x.slice(0,4).join(' ')).join(' ');
  function mount(root){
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
    function draw(){
      const q=fold(search.value),items=data.filter(r=>(!+kind.value||+kind.value===(r[0].length===4?2:1))&&r.some(s=>fold(s).includes(q)));
      total.textContent=items.length+' / '+data.length;out.replaceChildren();
      for(const [z,pinyin,j,kana,zh,ja,exZ,exJ] of items){
        const item=el('details','wc-entry'),summary=el('summary',''),body=el('div','wc-sides');
        summary.append(source('strong','zh-CN',z),el('span','muted','↔'),source('strong','ja',j),el('small','muted',L(types[z.length===4?2:1])));
        for(const [lang,word,sound,meaning,ex] of [['zh-CN',z,pinyin,zh,exZ],['ja',j,kana,ja,exJ]]){
          const side=el('div',''),line=el('div','pp-row');
          line.append(source('b',lang,lang==='ja'?'日本語':'中文'),source('span',lang,sound));
          side.append(line,el('p','',L(meaning)),source('blockquote',lang,ex));body.append(side);
        }
        item.append(summary,body);item.open=out.childElementCount===0;out.append(item);
      }
      if(!items.length)out.append(v15Btn(L('没有匹配项，重置筛选|該当なし、条件をクリア|No results. Clear filters|결과 없음, 필터 초기화|Không tìm thấy, đặt lại|မတွေ့ပါ၊ ပြန်ရှာရန်'),()=>{search.value='';kind.value='0';draw();search.focus();}));
    }
    search.oninput=kind.onchange=draw;draw();
    const refs=el('details','pp-fold');
    refs.append(el('summary','',L('参考资料|参考資料|References|참고 자료|Tài liệu|ကိုးကားချက်များ')));
    for(const [label,url] of [['山口大学 · 日中同形語','https://petit.lib.yamaguchi-u.ac.jp/18339/files/151942'],['インターブックス · 朝三暮四','https://www.interbooks.co.jp/column/chinese/20141224/'],['日中辞典 · 一刀両断','https://kotobank.jp/jazhword/一刀両断'],['中日辞典 · 一刀两断','https://kotobank.jp/zhjaword/一刀两断'],['デジタル大辞泉 · 天衣無縫','https://kotobank.jp/word/天衣無縫-577483'],['中日辞典 · 天衣无缝','https://kotobank.jp/zhjaword/天衣无缝'],['成語典 · 行雲流水','https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=1375&webMd=1'],['日本国語大辞典 · 行雲流水','https://kotobank.jp/word/行雲流水-494056']])refs.append(v17External(url,label));
    box.append(refs);
  }
  return {mount,keywords};
})();
