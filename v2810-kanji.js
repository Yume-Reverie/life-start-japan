'use strict';
// Ministry of Education draft, table 7, pp. 4–5. Mandarin proposal is deliberately separate from dictionary readings.
const JapanReadings=(()=>{
  const rows=[
    '匂 におう niou yún','丼 どん don dǎn','辻 つじ tsuji shí','込 こむ komu rù',
    '凧 たこ tako jīn','杣 そま soma shān','枠 わく waku zá','畑 はた・はたけ hata/hatake tián',
    '栃 とち tochi lì','栂 とが toga méi','峠 とうげ touge kǎ','俣 また mata yǔ',
    '籾 もみ momi rèn','畠 はた・はたけ hata/hatake tián','雫 しずく shizuku xià','笹 ささ sasa shì',
    '塀 へい hei píng','椙 すぎ sugi cháng','硲 はざま hazama yǔ','蛯 えび ebi lǎo',
    '喰 くう kuu cān','搾 しぼる・さく shiboru/saku zhà','榊 さかき sakaki shén','働 はたらく・どう hataraku/dou dòng',
    '糀 こうじ kouji huā','鞆 とも tomo bǐng','槇 まき maki zhēn','樫 かし kashi jiān',
    '鴫 しぎ shigi tián','噺 はなし hanashi xīn','簗 やな yana liáng','麿 まろ maro mó'
  ].map(x=>x.split(' '));
  const title=()=>v26L('日本汉字的中文读音|日本漢字の中国語読み|Mandarin readings of Japanese kanji|일본 한자의 중국어 발음|Âm Quan thoại của chữ Hán Nhật|ဂျပန်ခန်းဂျီး၏ တရုတ်အသံထွက်');
  const draft=()=>v26L('普通话拟音（草案）|普通話の提案音（草案）|Proposed Mandarin (draft)|표준 중국어 제안음 (초안)|Âm đề xuất (dự thảo)|တရုတ်အသံ အဆိုပြုမူကြမ်း');
  const source=()=>v17External('https://www.moe.gov.cn/jyb_sjzl/ziliao/A19/201001/t20100115_75698.html','中国教育部 · §7');
  const clean=s=>s.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u030c]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/槙/g,'槇');
  function attach(root,lookup){
    const box=el('details','jp-readings'),summary=el('summary','',title()+' · 32');
    const [field,input]=v15Field(v26L('汉字、假名、罗马字或拼音|漢字・かな・ローマ字・ピンイン|Kanji, kana, romaji or pinyin|한자, 가나, 로마자, 병음|Chữ Hán, kana, romaji hoặc pinyin|ခန်းဂျီး၊ ကာနာ၊ ရိုမဂျီ၊ ပင်းယင်း'),'search');
    input.placeholder='辻 · つじ · tsuji · shí';
    const list=el('div','jp-list'),count=el('small');count.setAttribute('role','status');
    const note=el('p','muted',v26L('中国教育部公布的草案列出 32 个字的普通话拟音，可能与字典读音不同。日语栏示例仅供对照。|中国教育部の草案にある32字の普通話の提案音。辞書の読みと異なる場合があります。日本語は読みの一例です。|China’s Ministry of Education draft proposes readings for 32 characters. Dictionary readings may differ. Japanese readings are examples.|중국 교육부 초안의 32자 제안음은 사전과 다를 수 있습니다. 일본어는 예시입니다.|Âm đề xuất cho 32 chữ trong dự thảo của Bộ Giáo dục Trung Quốc có thể khác từ điển. Âm Nhật chỉ là ví dụ.|တရုတ်ပညာရေးဝန်ကြီးဌာန မူကြမ်းမှ စာလုံး ၃၂ လုံး၏ အဆိုပြုအသံသည် အဘိဓာန်နှင့် ကွာနိုင်သည်။ ဂျပန်အသံသည် ဥပမာသာ ဖြစ်သည်။'));
    note.append(' ',source());
    const paint=()=>{
      const q=clean(input.value);list.replaceChildren();
      for(const row of rows){
        if(!row.some(x=>clean(x).includes(q))&&!clean(q).includes(row[0]))continue;
        const [char,kana,roman,py]=row;
        const btn=v15Btn('',()=>lookup(char));btn.className='jp-reading';
        const jp=el('span','',kana),zh=el('strong','',py),glyph=el('b','',char);
        glyph.lang=jp.lang='ja';zh.lang='zh-CN';jp.append(el('small','',roman));btn.append(glyph,jp,zh);list.append(btn);
      }
      count.textContent=draft()+' · '+list.children.length+' / 32';
    };
    input.oninput=paint;box.ontoggle=()=>{if(box.open)paint();};
    box.append(summary,note,field,count,list);root.append(box);
  }
  function annotate(card,c){
    const row=rows.find(x=>x[0]===clean(c));if(!row)return;
    const info=el('div','jp-note');info.append(el('strong','',draft()+' · '+row[3]),el('span','',row[1]+'　'+row[2]),source());
    card.append(info);
  }
  return {attach,annotate,title};
})();
