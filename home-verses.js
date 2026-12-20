'use strict';
// Each line is one scene in the same order, so changing language keeps the scene.
// Original lines for LifeStart Japan. Order: zh, zh-Hant, ja, en, ko, vi, my.
const HomeVerses=(()=>{
 const locales=['zh','zh-Hant','ja','en','ko','vi','my'];
 const lines=rows=>rows.map(row=>row.split('|'));
 const titles=lines([
  '在日本，开启新的生活。|在日本，開啟新的生活。|日本で、新しい暮らしを。|A new life in Japan starts here.|일본에서 새로운 생활을 시작하세요.|Bắt đầu cuộc sống mới tại Nhật Bản.|ဂျပန်တွင် ဘဝသစ် စတင်လိုက်ပါ။',
  '心有所向，生活有方。|心有所向，生活有方。|心に夢を、暮らしに道しるべを。|A dream to follow, a way forward.|마음엔 꿈을, 일상엔 길잡이를.|Có ước mơ dẫn lối, có cách lo toan mỗi ngày.|စိတ်ထဲမှာ အိပ်မက်၊ နေ့စဉ်ဘဝမှာ လမ်းပြ။'
 ]);
 const next='换一句诗|換一句詩|別の詩を読む|Show another verse|다른 시 읽기|Đọc câu thơ khác|နောက်ထပ်ကဗျာ ဖတ်ရန်'.split('|');
 const everyday=lines([
  '车票夹进书里，那一页便有了远方。|車票夾進書裡，那一頁便有了遠方。|切符を挟んだページから、旅が始まる。|A ticket marks the page where the journey begins.|차표를 끼운 책장 너머로 여행이 시작된다.|Kẹp vé tàu vào sách, trang ấy mở ra chân trời xa.|လက်မှတ်ညှပ်ထားတဲ့ စာမျက်နှာက ခရီးစတယ်။',
  '从前问路的街角，今天我来指路。|從前問路的街角，今天我來指路。|道を尋ねたあの角で、今日は道を教えた。|Today I give directions where I once asked the way.|길을 묻던 그 모퉁이에서 오늘은 길을 알려 준다.|Góc phố từng hỏi đường, nay tôi chỉ lối cho người qua.|လမ်းမေးဖူးတဲ့ လမ်းထောင့်မှာ ဒီနေ့ ကိုယ်က လမ်းညွှန်ပေးတယ်။',
  '小小的信箱，第一次认得我的名字。|小小的信箱，第一次認得我的名字。|小さな郵便受けが、私の名前を覚えた。|A little mailbox has learned my name.|작은 우편함이 내 이름을 익혔다.|Hòm thư nhỏ đã nhớ tên tôi.|စာတိုက်ပုံးလေးက ကိုယ့်နာမည် မှတ်မိသွားပြီ။',
  '两地的月亮，落在同一通电话里。|兩地的月亮，落在同一通電話裡。|電話の向こうも、こちらも、同じ月。|One moon shines at both ends of the call.|전화기 너머에도 이곳에도 같은 달이 떴다.|Hai đầu điện thoại, chung một vầng trăng.|ဖုန်းတစ်ဖက်စီမှာ လမင်းက တစ်စင်းတည်း။',
  '一声早安，巷子就近了一点。|一聲早安，巷子就近了一點。|おはようのひと言で、路地が少し近くなる。|One good morning brings the whole lane closer.|아침 인사 한마디에 골목이 한결 가까워진다.|Một lời chào sớm, cả ngõ bỗng thân quen.|မင်္ဂလာပါ တစ်ခွန်းနဲ့ လမ်းလေးက ပိုရင်းနှီးလာတယ်။',
  '沿河慢慢走，给晚霞一点时间。|沿河慢慢走，給晚霞一點時間。|川沿いをゆっくり。夕焼けを待ちながら。|Walk slowly by the river. Give dusk a little time.|강가를 천천히 걸으며 노을을 기다린다.|Đi chậm bên sông, đợi chiều lên màu.|မြစ်ကမ်းဘေး ဖြည်းဖြည်းလျှောက်ရင်း ညနေခင်းကို စောင့်တယ်။',
  '租来的小屋，煮出了家里的香。|租來的小屋，煮出了家裡的香。|借りた部屋の小さな鍋から、実家の匂い。|A pot on a rented stove fills the room with home.|자취방 작은 냄비에서 집밥 냄새가 난다.|Căn phòng trọ nhỏ thơm mùi cơm nhà.|အခန်းငှားလေးထဲ အိမ်ကထမင်းနံ့ သင်းလာတယ်။',
  '第一把钥匙，轻轻转动一座城。|第一把鑰匙，輕輕轉動一座城。|初めての合鍵を回すと、街がそっと動き出す。|My first key turns. A city opens.|첫 열쇠를 돌리니 도시 하나가 열린다.|Chìa khóa đầu tiên xoay nhẹ, cả thành phố mở ra.|ပထမဆုံးသော့ကို လှည့်လိုက်တော့ မြို့တစ်မြို့ ပွင့်လာတယ်။',
  '电车穿过清晨，窗里坐着一排朝阳。|電車穿過清晨，窗裡坐著一排朝陽。|朝の電車、窓ごとに一つずつの朝日。|On the early train, a sunrise in every window.|첫차의 창마다 아침 해가 하나씩 뜬다.|Chuyến tàu sớm, mỗi ô cửa một bình minh.|မနက်ရထားရဲ့ ပြတင်းပေါက်တိုင်းမှာ နေထွက်တယ်။',
  '学会的新词，傍晚就用来买了花。|學會的新詞，傍晚就用來買了花。|朝に覚えた言葉で、夕方、花を買った。|With a word I learned at dawn, I bought flowers at dusk.|아침에 배운 말로 저녁에 꽃을 샀다.|Chiều mua hoa bằng lời vừa học sáng nay.|မနက်က သင်ခဲ့တဲ့ စကားနဲ့ ညနေမှာ ပန်းဝယ်တယ်။',
  '地图折起的地方，已经成了日常。|地圖摺起的地方，已經成了日常。|地図の折り目のあたりが、今はいつもの道。|The crease in my map is now my daily walk.|지도에 접힌 자리가 이제는 늘 걷는 길이다.|Nếp gấp trên bản đồ giờ là con đường quen.|မြေပုံခေါက်ရာလေးက အခု နေ့တိုင်းလျှောက်တဲ့လမ်း။',
  '走过许多站，终于有一站叫回家。|走過許多站，終於有一站叫回家。|いくつもの駅を過ぎて、ただいまと言える街へ。|After so many stops, one finally means home.|수많은 역을 지나 드디어 집이라 부를 곳에 닿았다.|Qua bao nhiêu ga, cuối cùng có một ga tên là nhà.|ဘူတာတွေ အများကြီးလွန်မှ အိမ်လို့ခေါ်ရမယ့် တစ်နေရာ ရောက်လာတယ်။'
 ]);
 const seasons=[
  lines([
   '樱花落进车篮，陪我骑过小桥。|櫻花落進車籃，陪我騎過小橋。|かごに桜をひとひら乗せて、橋を渡る。|A cherry petal rides in my basket across the bridge.|자전거 바구니에 벚잎 한 장 싣고 다리를 건넌다.|Cánh anh đào trong giỏ xe cùng tôi qua cầu.|စက်ဘီးခြင်းထဲက ချယ်ရီပွင့်ဖတ်နဲ့အတူ တံတားဖြတ်တယ်။',
   '春风翻开了新课本的第一页。|春風翻開了新課本的第一頁。|新しい教科書の一ページ目を、春風がめくる。|A spring breeze turns the first page of a new book.|봄바람이 새 교과서의 첫 장을 넘긴다.|Gió xuân lật trang đầu cuốn sách mới.|နွေဦးလေက စာအုပ်သစ်ရဲ့ ပထမစာမျက်နှာကို လှန်လိုက်တယ်။',
   '河堤一夜新绿，上学的路长高了。|河堤一夜新綠，上學的路長高了。|一晩で土手が緑に。通学路も背が伸びた。|Overnight the school path grew a little taller and green.|밤새 푸르러진 둑길 따라 등굣길도 키가 컸다.|Qua đêm bờ đê xanh biếc, đường đến trường cũng lớn lên.|တစ်ညတည်းနဲ့ မြစ်ကမ်းစိမ်းပြီး ကျောင်းသွားလမ်းလည်း ကြီးလာတယ်။',
   '晾起白衬衫，阳台便有了春帆。|晾起白襯衫，陽臺便有了春帆。|干した白シャツ、ベランダに春の帆が立つ。|White shirts set sail on a spring balcony.|널어 둔 흰 셔츠가 베란다에 봄 돛을 올린다.|Áo trắng phơi ban công, cánh buồm mùa xuân.|ဝရန်တာက ရှပ်အဖြူလေး နွေဦးရွက်လွှင့်တယ်။',
   '春雨刚停，鞋尖沾了几瓣晴天。|春雨剛停，鞋尖沾了幾瓣晴天。|春雨のあと、靴先に青空がひとひら。|After spring rain, a petal of blue sky on my shoe.|봄비가 그치자 신발 끝에 푸른 하늘 한 잎.|Mưa xuân vừa tạnh, mũi giày vương một cánh trời xanh.|နွေဦးမိုးအပြီး ဖိနပ်ဦးမှာ ကောင်းကင်ပြာ တစ်စ။'
  ]),
  lines([
   '风铃轻响，夏天有了回音。|風鈴輕響，夏天有了回音。|風鈴がひとつ鳴って、夏にこだまが生まれる。|A wind chime gives summer an echo.|풍경이 울리자 여름에 메아리가 생겼다.|Chuông gió khẽ ngân, hè có tiếng vọng.|လေခေါင်းလောင်းသံနဲ့ နွေမှာ ပဲ့တင်သံ ရှိလာတယ်။',
   '烟花散了，河里还亮着半个夏天。|煙火散了，河裡還亮著半個夏天。|花火が消えても、川にはまだ夏の半分。|Fireworks fade. Half of summer still glows in the river.|불꽃이 져도 강에는 여름이 반쯤 남아 빛난다.|Pháo hoa đã tắt, nửa mùa hè còn sáng trên sông.|မီးပန်းတွေ ငြိမ်းပေမဲ့ မြစ်ထဲမှာ နွေတစ်ဝက် လင်းနေဆဲ။',
   '梅雨把小巷洗成绣球花的蓝。|梅雨把小巷洗成繡球花的藍。|梅雨の路地は、あじさい色に洗われて。|June rain washes the lane hydrangea blue.|장맛비가 골목을 수국 빛으로 씻어 놓았다.|Mưa tháng sáu nhuộm ngõ xanh màu cẩm tú cầu.|ဇွန်မိုးက လမ်းကြားလေးကို ဟိုက်ဒရိန်းဂျားပန်းပြာရောင် ဆေးပေးတယ်။',
   '西瓜切开来，分你一弯红月亮。|西瓜切開來，分你一彎紅月亮。|すいかを切って、赤い三日月を君に。|A slice of watermelon, a red crescent for you.|수박을 잘라 빨간 초승달 하나를 네게.|Bổ dưa hấu, chia bạn một vành trăng đỏ.|ဖရဲသီးလှီးပြီး လခြမ်းနီလေး မင်းကိုပေးမယ်။',
   '蝉声追着单车，一直追到海边。|蟬聲追著單車，一直追到海邊。|自転車を追う蝉の声、海までずっと。|Cicadas chase my bicycle all the way to the sea.|매미 소리가 바다까지 자전거를 따라온다.|Tiếng ve đuổi theo xe đạp đến tận bờ biển.|ပုစဉ်းရင်ကွဲသံက စက်ဘီးနောက် ပင်လယ်အထိ လိုက်လာတယ်။'
  ]),
  lines([
   '一枚银杏叶，替秋天签了名。|一枚銀杏葉，替秋天簽了名。|いちょうの葉が一枚、秋の署名を残した。|A ginkgo leaf signs autumn’s name.|은행잎 한 장이 가을의 이름을 쓴다.|Một lá ngân hạnh ký tên mùa thu.|ဂင်ကိုရွက်လေးက ဆောင်းဦးရဲ့ လက်မှတ်ကို ထိုးပေးတယ်။',
   '车窗收下了整座山的红。|車窗收下了整座山的紅。|車窓にすっぽり、山ひとつぶんの紅葉。|A whole mountain of red fits in the train window.|차창 하나에 산 하나의 단풍이 담겼다.|Một ô cửa tàu ôm trọn sắc đỏ cả ngọn núi.|ရထားပြတင်းတစ်ပေါက်မှာ တောင်တစ်လုံးလုံးရဲ့ အနီရောင်။',
   '烤红薯的香气，先到了街角。|烤地瓜的香氣，先到了街角。|角を曲がる前に、焼きいもの香りが来た。|Roasted sweet potatoes turn the corner by scent alone.|모퉁이에 먼저 닿은 건 군고구마 냄새였다.|Hương khoai nướng đã tới góc phố trước tôi.|ကန်စွန်းဥမီးဖုတ်နံ့က လမ်းထောင့်ကို အရင်ရောက်နေတယ်။',
   '今夜月圆，饭团也捏得圆一些。|今夜月圓，飯糰也捏得圓一些。|今夜は満月。おむすびも少し丸くしよう。|Full moon tonight. I shape the rice a little rounder.|보름달 뜬 밤, 주먹밥도 좀 더 동그랗게.|Đêm nay trăng tròn, nắm cơm cũng tròn hơn một chút.|ဒီည လပြည့်တော့ ထမင်းဆုပ်ကိုလည်း ပိုဝိုင်းအောင် ဆုပ်တယ်။',
   '扫过的石阶，又落下一封秋信。|掃過的石階，又落下一封秋信。|掃いたばかりの石段に、また秋からの手紙。|Another letter from autumn lands on the swept steps.|막 쓸어 놓은 돌계단에 가을 편지가 또 한 장.|Trên bậc đá vừa quét, thu lại gửi một lá thư.|လှည်းပြီးစ ကျောက်လှေကားပေါ် ဆောင်းဦးဆီက စာတစ်စောင် ထပ်ကျလာတယ်။'
  ]),
  lines([
   '初雪悄悄，给站台画了一条白边。|初雪悄悄，給月臺畫了一條白邊。|初雪がそっと、ホームに白い縁を描いた。|First snow draws a quiet white line along the platform.|첫눈이 승강장에 살며시 흰 테를 두른다.|Tuyết đầu mùa khẽ viền trắng sân ga.|ပထမနှင်းက ဘူတာစင်္ကြံကို အဖြူရောင် အနားကွပ်ပေးတယ်။',
   '冬日很短，橘子一瓣一瓣地甜。|冬日很短，橘子一瓣一瓣地甜。|短い冬の日、みかんの甘さをひと房ずつ。|A short winter day, sweet one orange segment at a time.|짧은 겨울날, 귤 한 쪽씩 달아진다.|Ngày đông ngắn, quýt ngọt từng múi.|ဆောင်းနေ့တိုတို လိမ္မော်တစ်စိတ်စီ ချိုတယ်။',
   '两手捧着热茶，掌心也有了暖炉。|兩手捧著熱茶，掌心也有了暖爐。|両手で包む湯のみ、手のひらの小さな暖炉。|A cup of tea, a tiny hearth between my hands.|두 손으로 감싼 찻잔, 손안의 작은 난로.|Chén trà nóng, bếp lửa nhỏ trong hai bàn tay.|လက်နှစ်ဖက်ကြားက လက်ဖက်ရည်ခွက် အပူပေးမီးဖိုလေးလို။',
   '窗上呵一口气，画一座冒烟的家。|窗上呵一口氣，畫一座冒煙的家。|息で曇った窓に、煙突のある家を描く。|On a misted window I draw a house with a chimney.|입김 서린 창에 굴뚝 달린 집을 그린다.|Hà hơi lên kính, vẽ một mái nhà có khói bay.|အငွေ့တက်နေတဲ့ မှန်ပေါ်မှာ မီးခိုးခေါင်းတိုင်နဲ့ အိမ်လေးဆွဲတယ်။',
   '街灯亮得早，像有人等我回家。|街燈亮得早，像有人等我回家。|早く灯る街灯。誰かが帰りを待っているようだ。|Streetlights come on early, as if expecting me home.|일찍 켜진 가로등, 누군가 나를 기다리는 듯하다.|Đèn phố lên sớm như có ai mong tôi về.|လမ်းမီးတွေ စောစောလင်းတယ်၊ ကိုယ်ပြန်လာမှာ စောင့်နေသလိုပဲ။'
  ])
 ];
 const specials=lines([
  '新年第一缕光，照亮还没写下的日子。|新年第一縷光，照亮還沒寫下的日子。|初日の光が、まだ白い手帳を照らす。|New Year’s light falls on the days still unwritten.|새해 첫빛이 아직 쓰지 않은 날들을 비춘다.|Nắng đầu năm soi những ngày chưa viết.|နှစ်သစ်ရဲ့ ပထမအလင်းက မရေးရသေးတဲ့ နေ့တွေကို ထွန်းလင်းပေးတယ်။',
  '毕业照里并肩，往后的路各自生花。|畢業照裡並肩，往後的路各自生花。|卒業写真では隣同士。別々の道にも花が咲く。|Side by side in the class photo, we bloom on different roads.|졸업 사진 속 나란히 선 우리, 각자의 길에 꽃이 핀다.|Kề vai trong ảnh tốt nghiệp, mỗi lối đi rồi sẽ nở hoa.|ဘွဲ့ဓာတ်ပုံထဲမှာ ပခုံးချင်းယှဉ်လို့၊ ကိုယ့်လမ်းကိုယ်စီမှာ ပန်းပွင့်ကြမယ်။',
  '七夕的竹枝，挂满了写给星星的信。|七夕的竹枝，掛滿了寫給星星的信。|七夕の笹に、星への手紙が揺れている。|Tanabata letters to the stars sway on bamboo branches.|칠석 밤 대나무에 별에게 쓴 편지가 흔들린다.|Đêm Thất Tịch, thư gửi sao đung đưa trên cành trúc.|တနာဘာတာည ဝါးကိုင်းပေါ်မှာ ကြယ်တွေဆီ ရေးတဲ့စာတွေ လှုပ်နေတယ်။',
  '岁末钟声里，向这一年的自己道声辛苦。|歲末鐘聲裡，向這一年的自己道聲辛苦。|除夜の鐘。今年の自分にも、おつかれさま。|Year-end bells. A quiet thank you to the self who got me here.|제야의 종소리, 올해의 나에게도 수고했다고.|Chuông giao thừa, khẽ cảm ơn mình đã đi hết một năm.|နှစ်ကုန်ခေါင်းလောင်းသံနဲ့ ဒီနှစ် ကြိုးစားခဲ့တဲ့ ကိုယ့်ကိုယ်ကို ကျေးဇူးတင်တယ်။'
 ]);

 // The date and the two choices belong to a visit, not to a particular render.
 function calendar(date){
  const parts=new Intl.DateTimeFormat('en',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric'}).formatToParts(date);
  const value=key=>Number(parts.find(p=>p.type===key).value);
  const m=value('month'),d=value('day');
  const special=m===1&&d<=3?0:m===3&&d>=15&&d<=25?1:m===7&&d===7?2:m===12&&d===31?3:-1;
  return {season:Math.floor(((m+9)%12)/3),special};
 }
 function shuffle(items){
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }
 function begin(){
  const {season,special}=calendar(new Date());
  const local=seasons[season],holiday=specials[special];
  const all=[...everyday,...local];
  if(holiday)all.push(holiday);
  let headline=Math.floor(Math.random()*titles.length);
  // Avoid repeating the headline on reload, even when visiting from an inner page.
  try{
   const previous=sessionStorage.getItem('lsj-headline');
   if(previous==='0'||previous==='1')headline=1-Number(previous);
   sessionStorage.setItem('lsj-headline',String(headline));
  }catch{/* Storage is optional. */}
  let current=holiday||shuffle(Math.random()<.6?local:everyday)[0];
  let remaining=shuffle(all.filter(line=>line!==current));
  return {headline,get verse(){return current;},advance(){
   if(!remaining.length)remaining=shuffle(all.filter(line=>line!==current));
   current=remaining.pop();
  }};
 }
 let visit;
 function render(locale){
  visit??=begin();
  const i=locales.includes(locale)?locales.indexOf(locale):3;
  const title=$('hero-title');
  title.textContent=titles[visit.headline][i];
  if(locale==='ja'){
   const [start,end]=title.textContent.split('、');
   title.replaceChildren(el('span','hero-title-part',start+'、'),el('span','hero-title-part',end));
  }
  let row=$('home-verse');
  if(!row){
   row=el('span','');row.id='home-verse';
   const line=el('span','');line.setAttribute('aria-live','polite');line.setAttribute('aria-atomic','true');
   const button=el('button','');button.type='button';
   button.innerHTML='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14-4L4 9m0-5v5h5m-5 4a8 8 0 0 0 14 4l2-2m0 5v-5h-5"/></svg>';
   row.append(line,button);$('hero-description').replaceChildren(row);
  }
  const button=row.querySelector('button'),line=row.firstElementChild;
  button.title=next[i];button.setAttribute('aria-label',next[i]);
  line.textContent=visit.verse[i];
  button.onclick=()=>{visit.advance();line.textContent=visit.verse[i];};
 }
 return {render,calendar};
})();
