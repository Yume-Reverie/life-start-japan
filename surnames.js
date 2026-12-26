'use strict';
// A directory entry records an attestation, not a population or a rank.
function v1900Surnames(root){
 const L=v26L, db=V1900_NAMES, {directory,variants,compounds,areas,japan}=SurnameIndex;
 const cn=db.chinaOfficial[1],old=db.extended.china,april=db.extended.japan;
 const jpUrl='https://myoji-yurai.net/prefectureRanking.htm';
 const report='https://www.thepaper.cn/newsDetail_forward_11283308';
 const rank=L('名次|順位|Rank|순위|Hạng|အဆင့်');
 const name=L('姓氏|名字|Surname|성씨|Họ|မျိုးရိုးအမည်');
 const people=L('约计人数|推計人数|Approx. people|추정 인구|Số người ước tính|ခန့်မှန်းလူဦးရေ');
 const origin=L('收录来源|収録資料|Sources|수록 자료|Nguồn|ရင်းမြစ်');
 const locationLabel=L('分布最多的省份及占比|最も多い省とその割合|Leading province and share|최다 분포 지역과 비율|Tỉnh tập trung nhiều nhất và tỷ lệ|အများဆုံးနေထိုင်ရာပြည်နယ်နှင့် အချိုး');
 const directoryLabel=L('中国姓氏名录|中国の姓一覧|Chinese surname directory|중국 성씨 목록|Danh mục họ Trung Quốc|တရုတ်မျိုးရိုးအမည်စာရင်း');
 const multi=L('复姓及多字姓|複姓・多字姓|Multi-character surnames|복성 및 여러 글자 성|Họ nhiều chữ|စာလုံးများစွာပါသောအမည်');
 const single=L('单姓|一字姓|Single characters|한 글자 성|Họ một chữ|တစ်လုံးတည်းအမည်');
 const cn20=L('中国 · 户籍人口|中国・戸籍人口|China · registered population|중국 · 등록 인구|Trung Quốc · hộ tịch|တရုတ် · မှတ်ပုံတင်ဦးရေ')+' 2020';
 const jp10=L('日本 · 估算|日本・推計|Japan · estimate|일본 · 추정|Nhật Bản · ước tính|ဂျပန် · ခန့်မှန်း')+' 2026-10';
 const compare=L('中日对照|日中比較|Side by side|중일 비교|So sánh|နှိုင်းယှဉ်');
 const compoundLabel=L('常见复姓|主な複姓|Common compound surnames|주요 복성|Họ kép thường gặp|အသုံးများသော မျိုးရိုးအမည်တွဲ');
 const labels={clans:'《氏族典》',bai:'《百家姓》',wiki:'中国姓氏列表',xin:'ChineseName',cc:'CC-CEDICT'};
 const lookup=new Map();
 function collect(n,source){
   if(!lookup.has(n))lookup.set(n,[]);
   lookup.get(n).push(source);
 }
 cn.ranks.forEach((n,i)=>collect(n,'2020 · #'+(i+1)));
 old.ranks.forEach((n,i)=>collect(n,'2013 · #'+(i+1)+(i===190?' *':'')));
 Object.keys(compounds).forEach(n=>collect(n,'2020 / 2021'));
 for(const [id,words] of Object.entries(directory))for(const n of words.split(' '))collect(n,labels[id]);
 const catalog=[...lookup].map(([n,s])=>[n,s.join(' · ')]);
 const byLength=flag=>catalog.filter(([n])=>(Array.from(n).length>1)===flag);
 const groups={
   compare:[compare,[rank,cn20,jp10],japan.map(([n],i)=>[i+1,cn.ranks[i]||'—',n])],
   all:[directoryLabel,[name,origin],catalog],
   multi:[multi,[name,origin],byLength(true)],
   single:[single,[name,origin],byLength(false)],
   compound:[compoundLabel,[name,'2020 · '+people,'2021 · '+locationLabel],Object.entries(compounds).map(([n,count])=>[n,count.toLocaleString('en-US'),areas[n][0]+' · '+areas[n][1].toFixed(2)+'%'])],
   cn:[cn20,[rank,'2020','2019'],cn.ranks.map((n,i)=>[i+1,n,db.chinaOfficial[0].ranks[i]])],
   jp:[jp10,[rank,name,people,'2026-04 · '+rank],japan.map(([n,count],i)=>[i+1,n,count.toLocaleString('en-US'),april.ranks.includes(n)?april.ranks.indexOf(n)+1:'—'])],
   CN2013:['中国 · 2013',[rank,name],old.ranks.map((n,i)=>[i+1,n+(i===190?' *':'')])],
   JP202604:['日本 · 2026-04',[rank,name],april.ranks.map((n,i)=>[i+1,n])]
 };
 for(const x of db.japanHistorical.slice().reverse().slice(1)){
   groups['JP'+x.snapshot]=['日本 · '+x.snapshot,[rank,name,people],x.rows.map(r=>[r.rank,r.surname,r.estimatedPeople.toLocaleString('en-US')]),x.source];
 }
 const head=el('div','v1900-head'),title=el('h1','',v1900L('surname-rankings'));
 head.append(title,el('p','muted',L('按姓氏或名次搜索。名录包含历史姓氏，未列名次的姓氏也可以查。|姓や順位で検索。歴史上の姓や順位のない姓も一覧から探せます。|Search by surname or rank. The directory also covers historical and unranked names.|성씨와 순위로 검색하세요. 목록에는 과거의 성과 순위가 없는 성도 포함됩니다.|Tìm theo họ hoặc thứ hạng. Danh mục có cả họ lịch sử và họ chưa xếp hạng.|မျိုးရိုးအမည် သို့မဟုတ် အဆင့်ဖြင့်ရှာပါ။ သမိုင်းဝင်နှင့် အဆင့်မပါသော အမည်လည်း ပါဝင်သည်။')));
 const panel=el('div','surname-controls'),tabs=el('div','surname-tabs');
 const [field,q]=v15Field(L('姓氏或名次|名字または順位|Surname or rank|성씨 또는 순위|Họ hoặc thứ hạng|အမည် သို့မဟုတ် အဆင့်'),'search');
 q.placeholder='包 · 欧阳 · 佐藤 · 100';q.autocomplete='off';
 const select=el('select'),label=el('label','',L('资料集|資料|Dataset|자료|Bộ dữ liệu|အချက်အလက်'));
 for(const [id,[text,,rows]] of Object.entries(groups))select.add(new Option(text+'  ('+rows.length+')',id));
 label.append(select);panel.append(field,label);
 const note=el('p','muted surname-note'),status=el('p','surname-status'),out=el('div','v1900-surname-table');
 status.setAttribute('role','status');
 const more=v15Btn(L('显示更多|さらに表示|Show more|더 보기|Xem thêm|ထပ်ပြရန်'),()=>{limit+=100;draw()});
 const source=el('details','surname-sources');
 source.append(el('summary','',origin),el('p','',L('2013 年转录榜第 191 位有「卓／直」异文，暂录卓。名录合并简繁字形，含古代氏族和罕见写法，不能据此判断今天是否仍在使用。|2013年の転載では191位に卓と直の異同があり、暫定で卓としました。一覧は簡繁を統合し、現在の使用を保証しません。|The 2013 transcription differs at 191 (卓 or 直). We provisionally show 卓. The directory groups script variants and includes historical clans, with no claim of current use.|2013년 191위는 卓과 直 중 卓을 임시 사용합니다. 간체와 번체를 통합했으며 현재 사용 여부는 알 수 없습니다.|Hạng 191 năm 2013 có hai bản 卓 và 直, tạm dùng 卓. Danh mục gộp giản và phồn thể, gồm cả họ xưa.|၂၀၁၃ အဆင့် ၁၉၁ တွင် 卓 နှင့် 直 ကွဲသဖြင့် 卓 ကို သုံးသည်။ သမိုင်းအမည်များ ယခုသုံးကြောင်း အတည်မပြုနိုင်ပါ။')));
 for(const [url,text] of [
   [cn.source,'公安部 · 2020'],[db.chinaOfficial[0].source,'公安部 · 2019'],[report,'2020 · '+compoundLabel],[db.china2021,'公安部 · 2021'],
   [old.source,'《中国四百大姓》· 2013'],[jpUrl,'出典 名字由来net · 2026-10'],[april.source,'名字由来net · 2026-04'],
   ['https://zh.wikisource.org/wiki/欽定古今圖書集成/明倫彙編/氏族典',labels.clans],['https://zh.wikisource.org/wiki/百家姓',labels.bai],
   ['https://zh.wikipedia.org/w/index.php?oldid=95427947','Wikipedia · 中国姓氏列表'],['https://www.mdbg.net/chinese/dictionary?page=cc-cedict','CC-CEDICT · MDBG'],
   ['https://github.com/xinz/chinese_name','ChineseName · Xin Zou'],['https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0 · '+directoryLabel],
   ['https://github.com/Yume-Reverie/life-start-japan/blob/main/docs/surnames.md','SOURCES / LICENSE']
 ])source.append(v1900Ext(url,text));
 root.append(head,tabs,panel,note,status,out,more,source);
 let limit=50;
 for(const id of ['compare','all','multi','compound','jp']){
   const b=v15Btn(groups[id][0],()=>{select.value=id;reset();});
   b.dataset.group=id;tabs.append(b);
 }
 const norm=s=>Array.from(s.normalize('NFKC').trim(),x=>variants[x]||x).join('');
 function draw(){
   const key=select.value,[text,cols,rows,link]=groups[key];
   const query=variants[q.value.trim()]||norm(q.value),numeric=/^[0-9]+$/.test(query),ranked=cols[0]===rank;
   const matches=row=>!query||(numeric?ranked&&row[0]===Number(query):
     (ranked?row.slice(1):row.slice(0,1)).some(n=>norm(String(n)).includes(query)||traditional(String(n)).includes(query)));
   const hits=rows.filter(matches);
   for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.group===key));
   const dir=['single','multi','all'].includes(key);
   note.textContent=dir?L('按资料收录顺序排列，数字为对应年份榜单名次。|資料の収録順です。順位には年を付けています。|In source order. Ranks are marked with their year.|자료 수록순이며 순위에 연도를 표시합니다.|Theo thứ tự nguồn. Hạng đi kèm năm.|ရင်းမြစ်အလိုက် စီထားပြီး အဆင့်တွင် နှစ်ကိုဖော်ပြသည်။'):
    key==='compound'?L('占比指该复姓人口中居住在所列省份的比例。|割合はその複姓の人のうち当該省に住む人の比率です。|Share of people with that surname living in the listed province.|해당 복성 인구 중 표시된 지역에 사는 비율입니다.|Tỷ lệ người mang họ này sống tại tỉnh được nêu.|ထိုအမည်ရှိသူများထဲမှ ဖော်ပြသောပြည်နယ်တွင် နေထိုင်သူအချိုး။'):
    key==='CN2013'?'《中国四百大姓》· 2013 · * 191 卓 / 直':
    key==='cn'?'公安部 · 2019 / 2020':
    (key==='compare'?L('中国列为 2020 年户籍前百，横线表示超出榜单范围。|中国は2020年の戸籍上位100姓。横線は掲載範囲外です。|China covers the registered top 100 in 2020. Dashes mark ranks beyond the list.|중국은 2020년 등록 상위 100위까지입니다. — 는 범위 밖입니다.|Trung Quốc chỉ có 100 họ đầu năm 2020. Dấu gạch là ngoài danh sách.|တရုတ် ၂၀၂၀ ထိပ်ဆုံး ၁၀၀ သာပါသည်။ မျဉ်းသည် စာရင်းပြင်ပဖြစ်သည်။')+' ':'');
   if(key==='compare'||key==='jp'||key.startsWith('JP'))note.append(v1900Ext(link||(key==='JP202604'?april.source:jpUrl),'出典 名字由来net'));
   status.textContent=text+' · '+Math.min(limit,hits.length)+' / '+hits.length;
   out.replaceChildren();
   if(key==='compare'&&query&&!numeric){
     const found=catalog.filter(matchesForCatalog).sort(([a],[b])=>Number(b===query)-Number(a===query));
     if(found.length){
       const result=el('aside','surname-match');
       result.append(v15Btn(directoryLabel+' ('+found.length+') →',()=>{select.value='all';reset()}));
       for(const [n,refs] of found.slice(0,3))result.append(el('p','',n+' · '+refs));
       out.append(result);
     }
   }
   function matchesForCatalog([n]){return norm(n).includes(query)||traditional(n).includes(query)}
   if(hits.length){
     const table=el('table'),head=table.createTHead().insertRow(),body=table.createTBody();
     table.setAttribute('aria-label',text);
     for(const t of cols){const th=el('th','',t);th.scope='col';head.append(th)}
     for(const row of hits.slice(0,limit)){
       const tr=body.insertRow();
       for(const v of row)tr.insertCell().textContent=String(v);
     }
     out.append(table);
   }else if(!out.children.length)out.append(el('p','muted',L('本表无匹配，可切换名录或其他年份。|該当なし。別の資料を選べます。|No match here. Try another list or year.|다른 목록이나 연도를 선택하세요.|Không có kết quả. Thử danh mục hoặc năm khác.|မတွေ့ပါ။ အခြားနှစ် သို့မဟုတ် စာရင်းကိုရွေးပါ။')));
   more.hidden=hits.length<=limit;
 }
 function reset(){limit=50;draw()}
 q.oninput=select.onchange=reset;draw();
}
