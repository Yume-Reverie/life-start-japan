'use strict';
/* Reviewed readings, then context-specific build-time morphological readings. Never annotate Chinese text. */
const V17_RUBY={
 '成田国際空港':'なりたこくさいくうこう','羽田空港':'はねだくうこう','新宿駅':'しんじゅくえき','東京駅':'とうきょうえき','空港':'くうこう','鉄道':'てつどう','東海道':'とうかいどう','新幹線':'しんかんせん','改札':'かいさつ','接続':'せつぞく','無料':'むりょう','公衆':'こうしゅう','質問':'しつもん','飲食店':'いんしょくてん','商業':'しょうぎょう','観光':'かんこう','施設':'しせつ','現地':'げんち','店舗':'てんぽ','新宿':'しんじゅく','渋谷':'しぶや','休止中':'きゅうしちゅう','通信':'つうしん','登録':'とうろく','季節':'きせつ','昼夜':'ちゅうや','自動':'じどう',
 '実用情報':'じつようじょうほう','生活情報':'せいかつじょうほう','学術研究':'がくじゅつけんきゅう','学術文献':'がくじゅつぶんけん','大規模言語':'だいきぼげんご','国立国会図書館':'こくりつこっかいとしょかん','国立情報学研究所':'こくりつじょうほうがくけんきゅうじょ','科学技術振興機構':'かがくぎじゅつしんこうきこう','青空文庫':'あおぞらぶんこ','電子書籍':'でんししょせき','利用条件':'りようじょうけん','利用上の注意':'りようじょうのちゅうい','関連情報':'かんれんじょうほう','分類':'ぶんるい','提供元':'ていきょうもと','文献':'ぶんけん','資料':'しりょう','研究者':'けんきゅうしゃ','全文':'ぜんぶん','査読':'さどく','引用':'いんよう','出典':'しゅってん','参考文献':'さんこうぶんけん','検索結果':'けんさくけっか','利用方法':'りようほうほう','画像':'がぞう','圧縮':'あっしゅく','変換':'へんかん','文章作成':'ぶんしょうさくせい','情報整理':'じょうほうせいり','個人情報':'こじんじょうほう','著作権':'ちょさくけん','公開範囲':'こうかいはんい','利用料金':'りようりょうきん','無料枠':'むりょうわく','本人確認書類':'ほんにんかくにんしょるい','入出金':'にゅうしゅっきん','営業情報':'えいぎょうじょうほう','更新日時':'こうしんにちじ','現在の言語':'げんざいのげんご','生活便利':'せいかつべんり',

 '所得税':'しょとくぜい','住民税':'じゅうみんぜい','年末調整':'ねんまつちょうせい','確定申告':'かくていしんこく','源泉徴収票':'げんせんちょうしゅうひょう','社会保険':'しゃかいほけん','厚生年金':'こうせいねんきん','国民年金':'こくみんねんきん','雇用保険':'こようほけん','労働条件':'ろうどうじょうけん','有給休暇':'ゆうきゅうきゅうか','最低賃金':'さいていちんぎん','離職票':'りしょくひょう','退職':'たいしょく','就職':'しゅうしょく','転職':'てんしょく','入社':'にゅうしゃ','扶養':'ふよう','控除':'こうじょ','納付':'のうふ','納期限':'のうきげん','免除':'めんじょ','猶予':'ゆうよ','資格取得':'しかくしゅとく','資格喪失':'しかくそうしつ','児童手当':'じどうてあて','子育て':'こそだて','出産':'しゅっさん','出生届':'しゅっしょうとどけ','婚姻届':'こんいんとどけ','転出届':'てんしゅつとどけ','転入届':'てんにゅうとどけ','転居届':'てんきょとどけ','住居地':'じゅうきょち','在留資格':'ざいりゅうしかく','在留期間':'ざいりゅうきかん','再入国':'さいにゅうこく','再交付':'さいこうふ','紛失':'ふんしつ','盗難':'とうなん','遺失物':'いしつぶつ','領事館':'りょうじかん','大使館':'たいしかん','旅券':'りょけん','証明':'しょうめい','申告':'しんこく','届出':'とどけで','所属機関':'しょぞくきかん','許可':'きょか','申込':'もうしこみ','申し込み':'もうしこみ','引継ぎ':'ひきつぎ','光熱費':'こうねつひ','固定費':'こていひ','支出':'ししゅつ','収入':'しゅうにゅう','手取り':'てどり','残額':'ざんがく','予算':'よさん','支払日':'しはらいび','支払い':'しはらい','備蓄':'びちく','点検':'てんけん','飲料水':'いんりょうすい','食料':'しょくりょう','照明':'しょうめい','予備電池':'よびでんち','充電器':'じゅうでんき','常用薬':'じょうようやく','衛生用品':'えいせいようひん','現金':'げんきん','避難経路':'ひなんけいろ','避難先':'ひなんさき','家族':'かぞく','連絡方法':'れんらくほうほう','印刷':'いんさつ','自治体公式サイト':'じちたいこうしきさいと','公共施設':'こうきょうしせつ','図書館':'としょかん','役所':'やくしょ','収集日':'しゅうしゅうび','国際交流':'こくさいこうりゅう','医療機関':'いりょうきかん','診療時間':'しんりょうじかん','生活場面':'せいかつばめん','生活管理':'せいかつかんり','地域生活':'ちいきせいかつ','制度':'せいど','権利':'けんり','予定':'よてい','重要日':'じゅうようび','任意':'にんい','追加':'ついか','削除':'さくじょ','確認中':'かくにんちゅう','公開前':'こうかいまえ','合格':'ごうかく','現在':'げんざい','更新履歴':'こうしんりれき','生成日時':'せいせいにちじ','記録':'きろく','未取得':'みしゅとく','個人':'こじん','開発':'かいはつ','外部':'がいぶ','利用上':'りようじょう','使い方':'つかいかた','免責事項':'めんせきじこう','利用規約':'りようきやく','端末':'たんまつ','言語':'げんご','設定':'せってい','使用':'しよう','変更':'へんこう','対象':'たいしょう','場合':'ばあい','条件':'じょうけん','金額':'きんがく','年度':'ねんど','年分':'ねんぶん','適用':'てきよう','書類名':'しょるいめい','発行元':'はっこうもと','有効期限':'ゆうこうきげん','賃料':'ちんりょう','管理費':'かんりひ','更新料':'こうしんりょう','解約予告':'かいやくよこく','退去':'たいきょ','通常損耗':'つうじょうそんもう','経年変化':'けいねんへんか','損傷':'そんしょう','契約':'けいやく','契約期間':'けいやくきかん','賃金':'ちんぎん','休憩':'きゅうけい','基本給':'きほんきゅう','割増':'わりまし','交通費':'こうつうひ','振込額':'ふりこみがく','消費者':'しょうひしゃ','詐欺':'さぎ','請求':'せいきゅう','暗証番号':'あんしょうばんごう','認証':'にんしょう','相談':'そうだん','東京':'とうきょう','横浜市':'よこはまし','練馬区':'ねりまく','豊島区':'としまく','新宿区':'しんじゅくく','大阪市':'おおさかし','札幌市':'さっぽろし','福岡市':'ふくおかし','名古屋市':'なごやし','京都市':'きょうとし','川崎市':'かわさきし','神戸市':'こうべし','千葉市':'ちばし','仙台市':'せんだいし','広島市':'ひろしまし'
};
let v17RubyMap=null,v17RubyRegex=null,v17ManualRuby=null;
function v17BuildRuby(){if(v17RubyMap)return;v161BuildReadings();v17ManualRuby=new Map(v161ReadingMap);for(const [k,v] of Object.entries(V17_RUBY))v17ManualRuby.set(k,v);PREFS.forEach((p,i)=>v17ManualRuby.set(p[0],V17_PREF_READINGS[i]));V17_DOCS.forEach(x=>v17ManualRuby.set(x[0],x[1]));v17RubyMap=new Map([...Object.entries(globalThis.LSJ_READING_TERMS||{}),...v17ManualRuby]);v17RubyRegex=new RegExp([...v17RubyMap.keys()].filter(x=>x.length>1).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');}
function v17RubySpans(text){
 if(v17ManualRuby.has(text))return [[0,text.length,v17ManualRuby.get(text)]];
 const exact=globalThis.LSJ_READING_PHRASES?.[text];
 const matches=(str,offset=0)=>[...str.matchAll(v17RubyRegex)].map(m=>[offset+m.index,offset+m.index+m[0].length,v17RubyMap.get(m[0])]);
 if(!Array.isArray(exact))return matches(text);
 let end=0;const result=[];for(const [a,b,r] of exact){if(a<end||b>text.length||b<=a)continue;result.push(...matches(text.slice(end,a),end),[a,b,v17ManualRuby.get(text.slice(a,b))||r]);end=b;}result.push(...matches(text.slice(end),end));return result;
}
// Keep okurigana outside ruby where the literal kana matches the token reading.
function v171TrimRuby(word,reading){if(!reading||!/[\u3400-\u9fff々]/.test(word))return null;let a=0,b=word.length,r=reading;const hira=c=>c.replace(/[ァ-ヶ]/g,x=>String.fromCharCode(x.charCodeAt(0)-96));while(a<b&&/[ぁ-ゖァ-ヶ]/.test(word[a])&&r.startsWith(hira(word[a]))){r=r.slice(1);a++;}while(b>a&&/[ぁ-ゖァ-ヶ]/.test(word[b-1])&&r.endsWith(hira(word[b-1]))){r=r.slice(0,-1);b--;}return r&&b>a?[a,b,r]:null;}

// Reassemble complete text nodes before switching reading dictionaries or turning ruby off.
function v17ClearRuby(root){
 const parents=new Set();
 for(const ruby of root.querySelectorAll('ruby[data-v161-ruby]')){
  parents.add(ruby.parentNode);
  ruby.replaceWith(document.createTextNode(ruby.firstChild.textContent));
 }
 for(const parent of parents){
  parent.normalize();
  if(parent.hasAttribute('data-ruby-run'))parent.replaceWith(...parent.childNodes);
 }
}

v161Ruby=function(root=document.body){
 if(!root)return;
 if(state.reading==='off')return v17ClearRuby(root);
 v25RequestReadings();
 v17BuildRuby();
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const groups=new Map(),pending=[];
 let node;
 while(node=walker.nextNode()){
  const p=node.parentElement,text=node.nodeValue;
  if(!p||!text||!/[\u3400-\u9fff々]/.test(text)||p.closest('[hidden],ruby,rt,rp,script,style,textarea,input,select,option,code,pre,svg,[contenteditable],.han-root,.han-card,.han-batch-card,.han-result,.ls13-result,.word-card strong,.translation,.v15-metrics,.v15-task,.v17-print-card,.v17-personal-text,[data-ruby-exclude]'))continue;
  const lang=p.closest('[lang]')?.lang;
  if(lang?lang!=='ja'&&!lang.startsWith('ja-'):activeLocale()!=='ja')continue;
  const spans=v17RubySpans(text).map(([a,b,r])=>{
   const t=v171TrimRuby(text.slice(a,b),r);
   return t?[a+t[0],a+t[1],t[2]]:null;
  }).filter(Boolean);
  if(!spans.length)continue;
  // Read layout before any DOM writes. A flex/grid item must contain the
  // entire label, including punctuation and kana outside the ruby elements.
  if(!groups.has(p))groups.set(p,/flex|grid/.test(getComputedStyle(p).display));
  pending.push({node,text,spans,group:groups.get(p)});
 }
 for(const {node,text,spans,group} of pending){
  const frag=group?el('span'):document.createDocumentFragment();
  if(group)frag.dataset.rubyRun='';
  let last=0;
  for(const [a,b,r] of spans){
   if(a<last||!r)continue;
   if(a>last)frag.append(text.slice(last,a));
   const ruby=el('ruby');
   ruby.lang='ja';
   ruby.dataset.v161Ruby='true';
   const reading=state.reading==='kata'?r.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)):r;
   ruby.append(text.slice(a,b),el('rt','',reading));
   frag.append(ruby);
   last=b;
  }
  if(last<text.length)frag.append(text.slice(last));
  node.replaceWith(frag);
 }
};
