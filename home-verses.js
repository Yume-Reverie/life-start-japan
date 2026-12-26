'use strict';
// Keep the headline across locale changes. Give the new locale its own verse draw.
// UI copy and quotations. Order: zh, zh-Hant, ja, en, ko, vi, my.
const HomeVerses=(()=>{
 const locales=['zh','zh-Hant','ja','en','ko','vi','my'];
 const lines=rows=>rows.map(row=>row.split('|'));
 const titles=lines([
  '在日本，开启新的生活。|在日本，開啟新的生活。|日本で、新しい暮らしを。|A new life in Japan starts here.|일본에서 새로운 생활을 시작하세요.|Bắt đầu cuộc sống mới tại Nhật Bản.|ဂျပန်တွင် ဘဝသစ် စတင်လိုက်ပါ။',
  '心有所向，生活有方。|心有所向，生活有方。|心に夢を、暮らしに道しるべを。|A dream to follow, a way forward.|마음엔 꿈을, 일상엔 길잡이를.|Có ước mơ dẫn lối, có cách lo toan mỗi ngày.|စိတ်ထဲမှာ အိပ်မက်၊ နေ့စဉ်ဘဝမှာ လမ်းပြ။',
  '山海有期，生活有序。|山海有期，生活有序。|山と海に会う日を、暮らしにリズムを。|Adventures ahead, a rhythm to daily life.|산과 바다를 기약하며, 일상에는 리듬을.|Hẹn ngày gặp núi biển, giữ nhịp sống mỗi ngày.|တောင်ပင်လယ်နဲ့ ဆုံဖို့ရက်ချိန်း၊ နေ့စဉ်ဘဝမှာ စည်းချက်ရှိစေ။',
  '心之所向，步履不停。|心之所向，步履不停。|心の向くまま、歩みを止めず。|Keep walking where your heart leads.|마음이 향하는 곳으로, 걸음을 멈추지 말고.|Cứ bước về nơi trái tim hướng tới.|စိတ်ကူးရှိရာ မရပ်မနား လျှောက်လှမ်းပါ။',
  '生活在此启程，梦想由此延伸。|生活在此啟程，夢想由此延伸。|暮らしはここから、夢はその先へ。|Life starts here. Dreams reach further.|여기서 일상이 시작되고 꿈은 더 멀리 뻗어요.|Cuộc sống bắt đầu từ đây, ước mơ vươn xa.|ဒီကနေ ဘဝစတင်ပြီး အိပ်မက်တွေ ပိုဝေးဝေး ပျံသန်းမယ်။'
 ]);
 const next='换一句诗|換一句詩|別の詩を読む|Show another verse|다른 시 읽기|Đọc câu thơ khác|နောက်ထပ်ကဗျာ ဖတ်ရန်'.split('|');
 // Source locale, author, work, then localized excerpts. See docs/home-poetry.md.
 // Do not load the complete literature database to display one line.
 const quotes={
  waterSky:['zh','王勃','滕王阁序','落霞与孤鹜齐飞，秋水共长天一色。','落霞與孤鶩齊飛，秋水共長天一色。','夕映えと一羽の鴨がともに飛び、秋の水と果てない空がひと色になる。','Sunset and a lone duck fly together. Autumn waters and endless sky share one color.','노을과 외로운 오리가 함께 날고 가을 물과 긴 하늘이 한 빛이네.','Ráng chiều cùng cánh vịt trời bay, nước thu và trời xa chung một sắc.','ညနေတိမ်နီနှင့် ဘဲတစ်ကောင် အတူပျံ၊ ဆောင်းဦးရေနှင့် ကောင်းကင် တစ်ရောင်တည်း။'],
  birdStream:['zh','王维','鸟鸣涧','月出惊山鸟，时鸣春涧中。','月出驚山鳥，時鳴春澗中。','月が昇ると山鳥がはっとして、春の谷間で時おり鳴く。','Moonrise stirs the mountain birds. Now and then they call in the spring ravine.','달이 떠 산새가 놀라니 봄 골짜기에 이따금 울음이 들리네.','Trăng lên làm chim núi giật mình, thi thoảng cất tiếng giữa khe xuân.','လထွက်သော် တောင်ငှက်တို့လန့်နိုးကာ နွေဦးချောင်းကြား တစ်ခါတစ်ရံ မြည်သည်။'],
  flatBoat:['zh','孟浩然','宿建德江','野旷天低树，江清月近人。','野曠天低樹，江清月近人。','野は広く空は木々に低く、川は澄んで月が人に近い。','Over open fields the sky rests low on trees. In the clear river the moon draws near.','넓은 들에 하늘은 나무에 낮게 걸리고 맑은 강에 달은 사람과 가깝네.','Đồng rộng trời thấp ngang cây, sông trong trăng gần người.','ကွင်းပြင်ကျယ်မှာ ကောင်းကင်က သစ်ပင်တိုင်နိမ့်၊ ရေကြည်မှာ လက လူနှင့်နီး။'],
  sado:['ja','松尾芭蕉','おくのほそ道','荒海之上，银河横向佐渡。','荒海之上，銀河橫向佐渡。','荒海や 佐渡によこたふ 天河','Rough sea. The Milky Way stretches across to Sado.','거친 바다여, 사도로 가로놓인 은하수.','Biển động, dải Ngân Hà vắt ngang về phía Sado.','လှိုင်းထန်ပင်လယ်၊ ဆာဒိုသို့ ဖြတ်လျက် နဂါးငွေ့တန်း။'],
  "plumScent": ["ja","紀貫之","古今和歌集","人心如何，我已不知。故地花开，芬芳依旧。","人心如何，我已不知。故地花開，芬芳依舊。","人はいさ 心も知らず ふるさとは 花ぞ昔の 香ににほひける","I cannot tell how hearts have changed. Here the blossoms still smell as they did long ago.","사람 마음은 알 수 없어도 옛 고장의 꽃향기는 예전 그대로네.","Lòng người nay thế nào ai biết, hoa chốn cũ vẫn thơm hương ngày xưa.","လူ့စိတ်ကို မသိနိုင်ပေမဲ့ အရပ်ဟောင်းက ပန်းတွေ အရင်လို မွှေးဆဲ။"],
  mogami:['ja','松尾芭蕉','おくのほそ道','汇集梅雨，最上川奔流。','匯集梅雨，最上川奔流。','五月雨を あつめて早し 最上川','Gathering the summer rains, how swiftly the Mogami flows!','장맛비를 모아 세차게 흐르는 모가미강.','Gom mưa đầu hạ, sông Mogami chảy xiết.','မိုးရေကိုစု၍ မိုဂါမီမြစ် စီးသန်လှသည်။'],
  "softRain": ["en","Sara Teasdale","There Will Come Soft Rains","细雨将至，泥土飘香，燕子盘旋，呢喃声闪着光。","細雨將至，泥土飄香，燕子盤旋，呢喃聲閃著光。","やわらかな雨が来て、土が香り、つばめがきらめく声で輪を描く。","There will come soft rains and the smell of the ground, And swallows circling with their shimmering sound.","보슬비 내리고 흙내음 나면 제비들은 반짝이는 소리로 맴돌리.","Mưa nhẹ sẽ về cùng mùi đất, chim én lượn vòng với tiếng hót lung linh.","မိုးဖွဲနဲ့ မြေသင်းနံ့ လာမယ်၊ ပျံလွှားတွေ တောက်ပတဲ့ တေးသံနဲ့ ဝဲပျံမယ်။"],
  "narrowSea": ["en","Emily Dickinson","The Brain—is wider than the Sky","心比天空辽阔，容得下整片天，还容得下你。","心比天空遼闊，容得下整片天，還容得下你。","心は空より広い。空をすっぽり収め、あなたまでも包み込む。","The Brain—is wider than the Sky— For—put them side by side— The one the other will contain With ease—and You—beside—","마음은 하늘보다 넓어 하늘도 그대도 품을 수 있네.","Tâm trí rộng hơn bầu trời, ôm trọn cả trời và cả bạn.","စိတ်ဟာ မိုးကောင်းကင်ထက် ကျယ်ပြီး ကောင်းကင်ရော မင်းကိုပါ ထည့်ထားနိုင်တယ်။"],
  beautyNight:['en','Lord Byron','She Walks in Beauty','她行于美中，如无云而繁星满天的夜。','她行於美中，如無雲而繁星滿天的夜。','美をまとい歩む人、雲ひとつない星空の夜のように。','She walks in beauty, like the night Of cloudless climes and starry skies;','그녀는 구름 없이 별 가득한 밤처럼 아름답게 걷네.','Nàng bước trong vẻ đẹp như đêm quang đầy sao.','တိမ်ကင်းကြယ်စုံညသဖွယ် သူမ အလှဖြင့် လှမ်းသည်။'],
  "farMoon": ["zh","张九龄","望月怀远","海上生明月，天涯共此时。","海上生明月，天涯共此時。","海に明月が昇り、遠く離れた私たちもこの時を分かち合う。","A bright moon rises over the sea. Far apart, we share this hour.","바다 위로 밝은 달이 떠오르니, 멀리 떨어져도 이 순간을 함께하네.","Trăng sáng mọc trên biển, đôi bờ xa cùng chung giờ phút này.","ပင်လယ်ပေါ် လရောင်သာတော့ ဝေးကွာနေလည်း ဒီအခိုက်အတန့်ကို အတူမျှဝေကြတယ်။"],
  "fineRain": ["zh","韩愈","早春呈水部张十八员外","天街小雨润如酥，草色遥看近却无。","天街小雨潤如酥，草色遙看近卻無。","都を潤すやわらかな雨。遠くに見えた草の緑も、近づくと消える。","Soft rain on the city streets. A haze of green grass vanishes up close.","도성 거리를 적시는 가랑비, 멀리 보이던 풀빛은 다가서면 사라지네.","Mưa bụi dịu êm trên phố kinh thành, cỏ xanh nhìn xa mà lại gần chẳng thấy.","မြို့လမ်းပေါ် မိုးဖွဲဖွဲ၊ အဝေးက မြင်ရတဲ့ မြက်စိမ်းရောင် အနီးကပ်တော့ ပျောက်သွားတယ်။"],
  "hedge": ["zh","陶渊明","饮酒·其五","采菊东篱下，悠然见南山。","採菊東籬下，悠然見南山。","東の垣根で菊を摘むと、ふと南の山が目に入る。","Picking chrysanthemums by the eastern fence, I look up to see the southern hills.","동쪽 울타리 아래 국화를 따다 문득 남산을 바라보네.","Hái cúc bên giậu đông, thảnh thơi trông thấy núi Nam.","အရှေ့ဘက် ခြံစည်းရိုးနား ဂန္ဓမာခူးရင်း တောင်ဘက်တောင်တန်းကို အေးအေးဆေးဆေး လှမ်းမြင်တယ်။"],
  "openRiver": ["zh","李白","渡荆门送别","山随平野尽，江入大荒流。","山隨平野盡，江入大荒流。","平野が開けて山は尽き、川は広大な野を流れゆく。","Mountains give way to plains. The river flows into the great open land.","들판이 펼쳐지자 산이 다하고, 강은 광야로 흘러가네.","Núi dần khuất nhường chỗ cho đồng bằng, sông chảy vào miền đất mênh mông.","လွင်ပြင်ဆီမှာ တောင်တန်းဆုံးပြီး မြစ်က ကျယ်ပြောတဲ့ မြေပြင်ထဲ စီးဝင်သွားတယ်။"],
  "rapeseed": ["ja","与謝蕪村","菜の花や","油菜花开，月在东，日在西。","油菜花開，月在東，日在西。","菜の花や　月は東に　日は西に","Fields of yellow rape blossoms. The moon in the east, the sun in the west.","유채꽃이여, 달은 동쪽에 해는 서쪽에.","Hoa cải vàng, trăng phía đông, mặt trời phía tây.","မုန်ညင်းပန်းတွေကြား အရှေ့မှာ လ၊ အနောက်မှာ နေ။"],
  "cicada": ["ja","松尾芭蕉","おくのほそ道","万籁俱寂，蝉声渗入岩石。","萬籟俱寂，蟬聲滲入岩石。","閑さや　岩にしみ入る　蝉の声","Stillness. The voices of cicadas seep into the rock.","고요하여라, 바위에 스며드는 매미 소리.","Tĩnh lặng thay, tiếng ve thấm vào đá.","တိတ်ဆိတ်လိုက်တာ၊ ကျောက်သားထဲ စိမ့်ဝင်နေတဲ့ ပုစဉ်းရင်ကွဲသံ။"],
  "waterReunion": ["ja","崇徳院","詞花和歌集","急流遇石，暂分两道，终会在下游重逢。","急流遇石，暫分兩道，終會在下游重逢。","瀬をはやみ 岩にせかるる 滝川の われても末に あはむとぞ思ふ","Like a swift stream divided by a rock, we shall meet again downstream.","바위에 갈라진 여울물처럼 우리도 끝내 다시 만나리.","Như dòng nước xiết bị đá chia đôi, rồi ta cũng sẽ gặp lại ở hạ nguồn.","ကျောက်ဆောင်ကြောင့် နှစ်ခွကွဲတဲ့ ရေစီးလိုပဲ အောက်ဘက်မှာ ပြန်ဆုံမယ်။"],
  "thaw": ["ja","小林一茶","雪とけて","雪一化，满村都是孩子。","雪一化，滿村都是孩子。","雪とけて　村一ぱいの　子どもかな","The snow melts. The whole village is full of children.","눈이 녹으니 온 마을에 아이들이 가득하구나.","Tuyết tan, khắp làng đầy trẻ nhỏ.","နှင်းပျော်တော့ တစ်ရွာလုံး ကလေးတွေနဲ့ ပြည့်နေပြီ။"],
  "rainbow": ["en","William Wordsworth","My Heart Leaps Up","望见天边一道彩虹，我的心便雀跃。","望見天邊一道彩虹，我的心便雀躍。","空に虹を見つけると、心が弾む。","My heart leaps up when I behold a rainbow in the sky:","하늘에 무지개를 보면 가슴이 뛰네.","Lòng tôi rộn ràng khi thấy cầu vồng trên trời.","ကောင်းကင်မှာ သက်တံကို မြင်ရင် ရင်ထဲ မြူးကြွလာတယ်။"],
  "summerDay": ["en","William Shakespeare","Sonnet 18","能把你比作夏日吗？你比夏日更可爱，更温柔。","能把你比作夏日嗎？你比夏日更可愛，更溫柔。","君を夏の一日にたとえようか。君はもっと愛らしく、もっと穏やかだ。","Shall I compare thee to a summer’s day? Thou art more lovely and more temperate.","그대를 여름날에 비할까요? 그대는 더 사랑스럽고 온화합니다.","Có nên ví em với một ngày hè? Em còn đáng yêu và dịu dàng hơn thế.","မင်းကို နွေတစ်နေ့နဲ့ နှိုင်းရမလား။ မင်းက ပိုချစ်စရာကောင်းပြီး ပိုနူးညံ့တယ်။"],
  "joy": ["en","John Keats","Endymion","美的事物，给人长久的欢喜。","美的事物，給人長久的歡喜。","美しいものは、いつまでも喜びをくれる。","A thing of beauty is a joy for ever:","아름다운 것은 영원한 기쁨이어라.","Một điều đẹp đẽ là niềm vui mãi mãi.","လှပတဲ့အရာတစ်ခုဟာ ထာဝရပျော်ရွှင်မှုပါ။"],
  "now": ["en","Emily Dickinson","Forever – is composed of Nows –","永恒，由无数个此刻组成。","永恆，由無數個此刻組成。","永遠は、いくつもの今からできている。","Forever – is composed of Nows –","영원은 수많은 지금으로 이루어져 있다.","Vĩnh hằng được tạo nên từ những phút giây hiện tại.","ထာဝရဆိုတာ အခုအခိုက်အတန့်လေးတွေနဲ့ ဖွဲ့ထားတာပါ။"],
  "cloud": ["zh", "王维", "终南别业", "行到水穷处，坐看云起时。", "行到水窮處，坐看雲起時。", "水の尽きるまで歩き、座って雲の湧くのを見る。", "I walk to the water’s end, then sit and watch clouds rise.", "물길 끝까지 걸어가 앉아서 구름이 이는 걸 본다.", "Đi đến tận nguồn nước, ngồi ngắm mây lên.", "ရေဆုံးရာအထိ လမ်းလျှောက်ပြီး တိမ်တက်သည်ကို ထိုင်ကြည့်သည်။"],
  "sail": ["zh", "王湾", "次北固山下", "潮平两岸阔，风正一帆悬。", "潮平兩岸闊，風正一帆懸。", "潮は満ちて両岸は広く、順風に一つの帆が張る。", "Full tide widens the banks. A fair wind fills one sail.", "밀물이 차니 양안이 넓고 순풍에 돛 하나가 걸렸다.", "Triều lên đôi bờ rộng, gió thuận một buồm căng.", "ဒီရေပြည့်လျှင် ကမ်းနှစ်ဖက်ကျယ်ကာ လေသင့်၍ ရွက်တစ်စင်း ဖွင့်ထားသည်။"],
  "birds": ["zh", "李白", "独坐敬亭山", "众鸟高飞尽，孤云独去闲。", "眾鳥高飛盡，孤雲獨去閒。", "鳥たちは高く飛び去り、雲ひとつ悠々と流れる。", "The birds have all flown high away. A cloud drifts on alone.", "새들은 높이 날아 사라지고 외로운 구름만 한가로이 간다.", "Chim bay cao khuất cả, mây lẻ trôi thong dong.", "ငှက်များ အမြင့်သို့ ပျံပျောက်ပြီး တိမ်တစ်စသာ အေးအေးလွင့်သွားသည်။"],
  "pond": ["ja", "松尾芭蕉", "古池や", "古池塘，青蛙跃入，一声水响。", "古池塘，青蛙躍入，一聲水響。", "古池や蛙飛びこむ水の音", "An old pond. A frog jumps in. The sound of water.", "오래된 연못에 개구리 뛰어드는 물소리.", "Ao xưa, ếch nhảy vào, tiếng nước vang.", "ရေကန်ဟောင်းထဲ ဖားခုန်ဆင်းသံ ရေသံ။"],
  "snail": ["ja", "小林一茶", "かたつぶり", "小蜗牛，慢慢爬，爬上富士山。", "小蝸牛，慢慢爬，爬上富士山。", "かたつぶりそろそろ登れ富士の山", "Little snail, climb Mount Fuji slowly, slowly.", "달팽이야, 천천히 올라라 후지산을.", "Ốc sên ơi, cứ từ từ mà leo núi Phú Sĩ.", "ခရုလေးရေ ဖူဂျီတောင်ကို ဖြည်းဖြည်းချင်း တက်လေ။"],
  "sea": ["ja", "与謝蕪村", "春の海", "春日的海，整天悠悠荡荡。", "春日的海，整天悠悠蕩蕩。", "春の海終日のたりのたりかな", "The spring sea rolls gently, all day long.", "봄 바다, 온종일 느릿느릿 일렁인다.", "Biển xuân nhấp nhô êm đềm suốt ngày.", "နွေဦးပင်လယ် တစ်နေ့လုံး ညင်သာစွာ လှိုင်းလူးနေသည်။"],
  "wander": ["en","William Wordsworth","I Wandered Lonely as a Cloud","我的心便盛满欢喜，和水仙花一起起舞。","我的心便盛滿歡喜，和水仙花一起起舞。","すると心は喜びに満ち、水仙とともに踊りだす。","And then my heart with pleasure fills, And dances with the daffodils.","그러면 마음은 기쁨으로 가득 차 수선화와 함께 춤춘다.","Rồi lòng tôi tràn niềm vui và nhảy múa cùng hoa thủy tiên.","နှလုံးသားမှာ ပျော်ရွှင်မှုတွေ ပြည့်ပြီး ဒက်ဖိုဒေးလ်ပန်းတွေနဲ့ အတူ ကခုန်တယ်။"],
  "sand": ["en","William Blake","Auguries of Innocence","一粒沙里看世界，一朵野花里见天堂。","一粒沙裡看世界，一朵野花裡見天堂。","一粒の砂に世界を、一輪の野の花に天国を見る。","To see a World in a Grain of Sand And a Heaven in a Wild Flower","한 알의 모래에서 세계를, 들꽃 한 송이에서 천국을 본다.","Thấy thế giới trong một hạt cát, thấy thiên đường trong một đóa hoa dại.","သဲတစ်ပွင့်မှာ ကမ္ဘာကို၊ တောပန်းတစ်ပွင့်မှာ ကောင်းကင်ဘုံကို မြင်တယ်။"],
  "wind": ["en", "P. B. Shelley", "Ode to the West Wind", "冬天若来，春天还会远吗？", "冬天若來，春天還會遠嗎？", "冬が来れば、春はそう遠いだろうか。", "If Winter comes, can Spring be far behind?", "겨울이 오면 봄이 멀 수 있을까?", "Đông đến rồi, xuân còn xa chăng?", "ဆောင်းရောက်လာလျှင် နွေဦးက ဝေးနိုင်ပါဦးမလား။"],
  "term0": ["zh","高适","别董大","莫愁前路无知己，天下谁人不识君。","莫愁前路無知己，天下誰人不識君。","行く先に知己がいないと嘆くな。天下に君を知らぬ人がいようか。","Fear no lack of friends ahead. Who under heaven does not know you?","앞길에 벗이 없을까 걱정 마오. 세상 누가 그대를 모르랴.","Chớ lo đường trước không tri kỷ, thiên hạ ai người chẳng biết anh.","ရှေ့ခရီးမှာ မိတ်ဆွေမရှိမှာ မပူပါနဲ့။ ကမ္ဘာမှာ မင်းကို မသိသူ ဘယ်ရှိမလဲ။"],
  "term1": ["zh","王安石","梅花","墙角数枝梅，凌寒独自开。","牆角數枝梅，凌寒獨自開。","塀の隅の梅の枝、寒さに耐えひとり咲く。","A few plum branches bloom alone against the cold.","담 모퉁이 매화 몇 가지, 추위를 이겨 홀로 핀다.","Mấy cành mai góc tường, vượt rét nở một mình.","နံရံထောင့်က ဇီးပန်းတွေ အအေးကြား တစ်ပင်တည်းပွင့်တယ်။"],
  "term2": ["zh","朱熹","春日","等闲识得东风面，万紫千红总是春。","等閒識得東風面，萬紫千紅總是春。","東風とすぐわかる。千紫万紅、すべて春。","I know the east wind by a thousand shades of spring.","동풍을 알아보니 울긋불긋 온통 봄이다.","Nhận ra gió đông, muôn hồng nghìn tía đều là xuân.","အရှေ့လေကို မှတ်မိတယ်။ အရောင်စုံတိုင်းမှာ နွေဦးပဲ။"],
  "term3": ["zh","杜甫","春夜喜雨","随风潜入夜，润物细无声。","隨風潛入夜，潤物細無聲。","風に乗って夜に忍び、音もなく万物を潤す。","On the wind it slips into night, softly watering all things.","바람 따라 밤에 스며들어 소리 없이 만물을 적신다.","Theo gió lẻn vào đêm, lặng thầm tưới muôn vật.","လေနဲ့အတူ ညထဲဝင်လာပြီး အရာရာကို တိတ်တိတ်လေး စိုစေတယ်။"],
  "term4": ["zh","孟浩然","春晓","春眠不觉晓，处处闻啼鸟。","春眠不覺曉，處處聞啼鳥。","春眠、暁を覚えず。あちこちに鳥の声。","I sleep through spring dawn. Birds sing everywhere.","봄잠에 날 새는 줄 모르니 곳곳에서 새가 운다.","Giấc xuân chẳng biết trời sáng, khắp nơi chim hót.","နွေဦးအိပ်မောကျလို့ မိုးလင်းမှန်းမသိ၊ နေရာတိုင်းမှာ ငှက်သံ။"],
  "term5": ["zh","杜甫","绝句","迟日江山丽，春风花草香。","遲日江山麗，春風花草香。","長い春の日に山河は麗しく、風に草花が香る。","Hills and rivers glow in long days. Spring air carries flowers and grass.","긴 해에 강산이 곱고 봄바람에 풀꽃이 향기롭다.","Ngày dài non nước đẹp, gió xuân thơm cỏ hoa.","နေ့ရှည်ရက်မှာ တောင်ရေတင့်တယ်၊ နွေဦးလေနဲ့ ပန်းမြက်မွှေးတယ်။"],
  "term6": ["zh","晏殊","破阵子","燕子来时新社，梨花落后清明。","燕子來時新社，梨花落後清明。","燕が帰る頃は春の社日、梨の花が散れば清明。","Swallows return for the spring festival. When the pear blossoms fall, Qingming comes.","제비가 오면 봄 제삿날, 배꽃이 지면 청명이네.","Én về đúng tiết xuân xã, hoa lê rụng đến thanh minh.","ပျံလွှားပြန်လာတော့ နွေပွဲတော်၊ သစ်တော်ပန်းကြွေတော့ ချင်းမင်။"],
  "term7": ["zh","翁卷","乡村四月","绿遍山原白满川，子规声里雨如烟。","綠遍山原白滿川，子規聲裏雨如煙。","山野は緑、川は白く、ほととぎすの声に雨が煙る。","Green hills, white streams. Misty rain fills the cuckoo’s call.","산들은 푸르고 물은 희다. 두견새 소리에 비가 안개 같다.","Đồi xanh sông trắng, mưa như khói trong tiếng chim quyên.","တောင်ကုန်းစိမ်း ရေဖြူဖြူ၊ ဥဩသံကြား မိုးက မြူလိုပဲ။"],
  "term8": ["zh","范成大","四时田园杂兴","梅子金黄杏子肥，麦花雪白菜花稀。","梅子金黃杏子肥，麥花雪白菜花稀。","梅は黄金色、杏はふくらみ、麦の花は雪のように白く、菜の花はまばら。","Plums turn gold, apricots swell. Wheat blooms white as snow and rapeseed flowers grow sparse.","매실은 황금빛, 살구는 통통하고 밀꽃은 눈처럼 희고 유채꽃은 드물다.","Mơ vàng, hạnh trĩu quả, hoa lúa mì trắng như tuyết, hoa cải đã thưa.","ဇီးသီးတွေ ရွှေဝါ၊ အက်ပရိကော့တွေ ဝဖြိုး၊ ဂျုံပန်းတွေ နှင်းလိုဖြူပြီး မုန်ညင်းပန်း ကျဲလာပြီ။"],
  "term9": ["zh","杨万里","小池","小荷才露尖尖角，早有蜻蜓立上头。","小荷才露尖尖角，早有蜻蜓立上頭。","蓮の葉が先を出したばかり、もうとんぼがとまっている。","A lotus leaf just shows its tip. Already a dragonfly rests there.","연잎이 뾰족이 나오자 벌써 잠자리가 앉았다.","Lá sen vừa nhú mũi, chuồn chuồn đã đậu bên trên.","ကြာရွက်ဖျားလေး ပြူရုံနဲ့ ပုစဉ်းက နားနှင့်ပြီ။"],
  "term10": ["zh","范成大","四时田园杂兴","童孙未解供耕织，也傍桑阴学种瓜。","童孫未解供耕織，也傍桑陰學種瓜。","まだ田畑や機織りを知らぬ子も、桑の木陰で瓜を植える。","Too young to plough or weave, children plant melons in mulberry shade.","밭일도 길쌈도 모르는 아이들이 뽕나무 그늘에서 참외 심기를 배운다.","Trẻ chưa biết cày dệt cũng học trồng dưa dưới bóng dâu.","လယ်မထွန်တတ် ရက်မကန်းတတ်သေးတဲ့ ကလေးတွေ ပိုးစာရိပ်မှာ ဖရဲစိုက်သင်တယ်။"],
  "term11": ["zh","范成大","四时田园杂兴","日长篱落无人过，惟有蜻蜓蛱蝶飞。","日長籬落無人過，惟有蜻蜓蛺蝶飛。","長い昼、垣根を過ぎる人はなく、とんぼと蝶だけが飛ぶ。","All the long day no one passes the hedge, only dragonflies and butterflies.","긴 낮 울타리에 인적 없고 잠자리와 나비만 난다.","Ngày dài vắng người qua giậu, chỉ chuồn chuồn và bướm bay.","နေ့ရှည်ရှည် ခြံစည်းရိုးမှာ လူသွားလူလာမရှိ၊ ပုစဉ်းနဲ့ လိပ်ပြာပဲ ပျံတယ်။"],
  "term12": ["zh","杨万里","晓出净慈寺送林子方","接天莲叶无穷碧，映日荷花别样红。","接天蓮葉無窮碧，映日荷花別樣紅。","空まで続く蓮の葉の緑、日に映える花のひときわ赤いこと。","Lotus leaves meet the sky in endless green, flowers glow red in the sun.","하늘에 닿은 연잎은 끝없이 푸르고 햇살 속 연꽃은 유난히 붉다.","Lá sen xanh ngút trời, hoa sen đỏ rực dưới nắng.","မိုးထိစိမ်းတဲ့ ကြာရွက်တွေ၊ နေရောင်မှာ ထူးထူးနီတဲ့ ကြာပန်းတွေ။"],
  "term13": ["zh","苏轼","六月二十七日望湖楼醉书","卷地风来忽吹散，望湖楼下水如天。","卷地風來忽吹散，望湖樓下水如天。","風が雲を吹き払い、望湖楼の下の水は空のよう。","A gust sweeps the clouds away. Below the tower, water mirrors sky.","바람이 구름을 걷어 가니 망호루 아래 물은 하늘 같다.","Gió cuốn mây tan, dưới lầu Vọng Hồ nước tựa trời.","လေက တိမ်ဖယ်လိုက်တော့ မျှော်စင်အောက်က ရေဟာ ကောင်းကင်လိုပဲ။"],
  "term14": ["zh","王维","山居秋暝","空山新雨后，天气晚来秋。","空山新雨後，天氣晚來秋。","静かな山に雨が上がり、夕暮れには秋の気配。","After fresh rain in empty hills, evening brings autumn.","빈산에 비가 막 개니 저녁 기운이 가을이다.","Núi vắng sau mưa mới, chiều xuống đã hơi thu.","တောင်တိတ်တိတ်မှာ မိုးစဲပြီး ညနေရောက်တော့ ဆောင်းဦးရနံ့။"],
  "term15": ["zh","苏轼","饮湖上初晴后雨","水光潋滟晴方好，山色空蒙雨亦奇。","水光瀲灩晴方好，山色空濛雨亦奇。","晴れてきらめく水もよく、雨に霞む山もまた美しい。","Sunlight shimmers on water. Rain works wonders on misty hills.","햇살에 일렁이는 물도 좋고 비에 흐린 산도 묘하다.","Nắng đẹp trên mặt nước, mưa làm núi thêm huyền ảo.","နေပူတော့ ရေပြင်လက်တယ်၊ မိုးရွာတော့ တောင်တွေ မှုန်ဝါးလှတယ်။"],
  "term16": ["zh","诗经","蒹葭","蒹葭苍苍，白露为霜。","蒹葭蒼蒼，白露為霜。","葦は青々と茂り、白露は霜となる。","Reeds grow thick and green. White dew turns to frost.","갈대는 푸르게 우거지고 흰 이슬은 서리가 된다.","Lau sậy xanh um, móc trắng đọng thành sương giá.","ကျူပင်တွေ စိမ်းလန်းထူထပ်၊ နှင်းရည်ဖြူက နှင်းခဲဖြစ်တယ်။"],
  "term17": ["zh","刘禹锡","望洞庭","湖光秋月两相和，潭面无风镜未磨。","湖光秋月兩相和，潭面無風鏡未磨。","湖の光と秋の月が溶け合い、風のない湖面は磨く前の鏡のようだ。","Lake light blends with the autumn moon. The windless water is an unpolished mirror.","호수 빛과 가을 달이 어우러지고 바람 없는 수면은 닦지 않은 거울 같네.","Ánh hồ hòa với trăng thu, mặt nước lặng gió tựa gương chưa mài.","ဆောင်းဦးလနဲ့ ရေကန်အလင်း ရောယှက်ပြီး လေငြိမ်တဲ့ ကန်ပြင်က မတိုက်ရသေးတဲ့ မှန်လိုပဲ။"],
  "term18": ["zh","张继","枫桥夜泊","姑苏城外寒山寺，夜半钟声到客船。","姑蘇城外寒山寺，夜半鐘聲到客船。","蘇州の町はずれの寒山寺から、夜半の鐘が旅の舟に届く。","From Hanshan Temple outside Suzhou, midnight bells reach a traveller’s boat.","고소성 밖 한산사에서 한밤의 종소리가 나그네 배에 닿는다.","Chuông khuya chùa Hàn Sơn ngoài thành Cô Tô vọng tới thuyền khách.","စူးကျိုးမြို့ပြင် ဟန်ရှန်ကျောင်းရဲ့ သန်းခေါင်ခေါင်းလောင်းသံ ခရီးသည်လှေဆီ ရောက်လာတယ်။"],
  "term19": ["zh","杜牧","山行","停车坐爱枫林晚，霜叶红于二月花。","停車坐愛楓林晚，霜葉紅於二月花。","夕暮れの楓林に心ひかれて車を止める。霜を受けた葉は春の花より赤い。","I stop my carriage for the maples at dusk. Frost-touched leaves outshine the red of spring flowers.","저녁 단풍 숲이 좋아 수레를 멈추니 서리 맞은 잎이 봄꽃보다 붉구나.","Dừng xe vì yêu rừng phong chiều, lá sương đỏ hơn hoa tháng hai.","ညနေ မေပယ်တောကို ချစ်လို့ လှည်းရပ်လိုက်တယ်။ နှင်းခဲထိတဲ့ အရွက်တွေ နွေဦးပန်းထက် နီတယ်။"],
  "term20": ["zh","岑参","白雪歌送武判官归京","忽如一夜春风来，千树万树梨花开。","忽如一夜春風來，千樹萬樹梨花開。","一夜に春風が吹いたように、幾千もの木に梨の花。","As if a spring wind blew overnight, pear blossoms fill a thousand trees.","밤새 봄바람이 분 듯 수많은 나무에 배꽃이 피었다.","Tựa gió xuân về một đêm, muôn cây lê nở trắng.","တစ်ညတည်း နွေဦးလေတိုက်သလို သစ်ပင်ထောင်သောင်းမှာ သစ်တော်ပန်းပွင့်တယ်။"],
  "term21": ["zh","王安石","梅花","遥知不是雪，为有暗香来。","遙知不是雪，為有暗香來。","遠くからも雪ではないとわかる。ほのかな香りが届くから。","Even from afar I know it is not snow. A faint fragrance reaches me.","멀리서도 눈이 아님을 아네. 은은한 향기가 실려 오니.","Từ xa đã biết không phải tuyết, vì có hương thầm thoảng đến.","ရနံ့သင်းသင်း လွင့်လာလို့ အဝေးကပင် နှင်းမဟုတ်မှန်း သိတယ်။"],
  "term22": ["zh","柳宗元","江雪","孤舟蓑笠翁，独钓寒江雪。","孤舟蓑笠翁，獨釣寒江雪。","一艘の舟に蓑笠の老人、雪の川でひとり釣る。","One boat, an old man in straw, fishing alone in river snow.","외배에 도롱이 입은 노인, 눈 내리는 강에서 홀로 낚시한다.","Thuyền đơn, ông lão áo tơi một mình câu giữa sông tuyết.","တစ်စင်းတည်းသောလှေပေါ် ကောက်ရိုးဝတ်အဘိုး နှင်းကျတဲ့မြစ်မှာ တစ်ယောက်တည်း ငါးမျှားတယ်။"],
  "term23": ["zh","杜甫","小至","天时人事日相催，冬至阳生春又来。","天時人事日相催，冬至陽生春又來。","季節も人の営みも日々せわしない。冬至を境に陽が満ち、また春が来る。","Seasons and human affairs hurry each other on. From the solstice light grows and spring returns.","계절과 세상일이 날마다 서로 재촉하고 동지에 양기가 돌아 봄이 다시 온다.","Thời trời việc người ngày ngày giục giã, đông chí dương sinh xuân lại về.","ရာသီနဲ့ လူ့အရေး အပြန်အလှန် အလောတကြီး၊ ဆောင်းယဉ်စွန်းချိန်ကစ အလင်းတိုးပြီး နွေဦးပြန်လာမယ်။"],
  "newYear": ["zh","王安石","元日","爆竹声中一岁除，春风送暖入屠苏。","爆竹聲中一歲除，春風送暖入屠蘇。","爆竹の音に年が去り、春風がお屠蘇に暖かさを運ぶ。","Firecrackers see the old year off. Spring wind warms the festival wine.","폭죽 소리에 한 해가 저물고 봄바람이 도소주를 덥힌다.","Pháo tiễn năm cũ, gió xuân đem hơi ấm vào rượu Đồ Tô.","ဗြောက်သံကြား နှစ်ဟောင်းကုန်လို့ နွေဦးလေက နှစ်ကူးအရက်ကို နွေးစေတယ်။"],
  "lunarYear": ["zh","王安石","元日","千门万户曈曈日，总把新桃换旧符。","千門萬戶曈曈日，總把新桃換舊符。","朝日が家々を照らし、古い桃の札を新しくする。","Sunlight fills a thousand doors as new peachwood charms replace the old.","집집마다 해가 밝아 낡은 부적을 새 복숭아나무 부적으로 바꾼다.","Nắng mai khắp ngàn nhà, bùa đào mới thay bùa cũ.","နေခြည်က အိမ်တိုင်းကို လင်းစေတယ်၊ မက်မွန်သားအဆောင်တွေ အသစ်လဲကြတယ်။"],
  "graduation": ["zh","王勃","送杜少府之任蜀州","海内存知己，天涯若比邻。","海內存知己，天涯若比鄰。","心を知る友がいれば、地の果ても隣のよう。","With a true friend, the ends of the earth are next door.","마음 아는 벗이 있으면 하늘 끝도 이웃 같다.","Có tri kỷ trên đời, chân trời cũng như bên cạnh.","နားလည်တဲ့မိတ်ဆွေရှိရင် ကမ္ဘာ့အဆုံးလည်း အိမ်နီးချင်းလိုပဲ။"],
  "children": ["zh","高鼎","村居","儿童散学归来早，忙趁东风放纸鸢。","兒童散學歸來早，忙趁東風放紙鳶。","学校から早く帰った子らは、東風に急いで凧を揚げる。","Home early from school, children hurry to fly kites in the east wind.","일찍 학교를 마친 아이들이 동풍에 서둘러 연을 날린다.","Tan học sớm, lũ trẻ vội theo gió đông thả diều.","ကျောင်းစောစောဆင်းတဲ့ ကလေးတွေ အရှေ့လေနဲ့ စွန်လွှတ်ဖို့ ပြေးကြတယ်။"],
  "tanabata": ["zh","秦观","鹊桥仙","两情若是久长时，又岂在朝朝暮暮。","兩情若是久長時，又豈在朝朝暮暮。","想いがいつまでも続くなら、朝夕を共にせずともよい。","If love endures, must we be together every dawn and dusk?","두 마음이 오래 간다면 어찌 아침저녁 함께해야 하랴.","Tình đôi ta bền lâu, há cần sớm tối bên nhau.","ချစ်ခြင်းတည်မြဲရင် မနက်ညနေတိုင်း အတူရှိဖို့ လိုသေးလား။"],
  "moon": ["zh","苏轼","水调歌头","但愿人长久，千里共婵娟。","但願人長久，千里共嬋娟。","どうか健やかに。千里離れても同じ月を眺めよう。","May we live long and share this moon a thousand miles apart.","오래도록 무탈하여 천 리 밖에서도 이 달을 함께 보기를.","Mong người mãi bình an, ngàn dặm chung vầng trăng.","အသက်ရှည်ပါစေ၊ မိုင်ထောင်ချီဝေးလည်း တစ်လတည်းကို အတူကြည့်ရအောင်။"],
  "yearEnd": ["zh","王湾","次北固山下","海日生残夜，江春入旧年。","海日生殘夜，江春入舊年。","夜の明けぬ間に海から日が昇り、年の暮れに川に春が来る。","The sea gives birth to dawn. River spring steals into the old year.","밤이 채 가기 전 바다에 해가 뜨고 묵은해에 강의 봄이 든다.","Đêm chưa tàn mặt trời lên biển, năm chưa hết xuân đã vào sông.","ညမကုန်ခင် ပင်လယ်မှာ နေထွက်၊ နှစ်မကုန်ခင် မြစ်မှာ နွေဦးရောက်တယ်။"],
  "stork-tower": ["zh","王之涣","登鹳雀楼","欲穷千里目，更上一层楼。","欲窮千里目，更上一層樓。","千里の先を望むなら、さらに一階上へ。","To see a thousand miles, climb one floor higher.","천 리 밖을 보려거든 한 층 더 오르라.","Muốn nhìn xa nghìn dặm, lên thêm một tầng lầu.","မိုင်ထောင်ချီမြင်ချင်ရင် တစ်ထပ်ထပ်တက်ပါ။"],
  "baidi": ["zh","李白","早发白帝城","两岸猿声啼不住，轻舟已过万重山。","兩岸猿聲啼不住，輕舟已過萬重山。","両岸の猿の声がまだ響くうちに、小舟はもう幾重もの山を越えた。","Before the gibbons on either bank fall silent, my little boat has passed ten thousand mountains.","양쪽 기슭 원숭이 울음이 그치기도 전에 가벼운 배는 이미 만 겹 산을 지났다.","Tiếng vượn đôi bờ còn chưa dứt, thuyền nhẹ đã qua muôn lớp núi.","ကမ်းနှစ်ဖက် မျောက်လွှဲကျော်သံ မစဲခင် လှေငယ်က တောင်တန်းအထပ်ထပ်ကို ကျော်ခဲ့ပြီ။"],
  "hard-road": ["zh","李白","行路难","长风破浪会有时，直挂云帆济沧海。","長風破浪會有時，直掛雲帆濟滄海。","風を受け波を切る時は来る。帆を雲まで揚げ大海を渡ろう。","My time will come to ride the wind and sail across the sea.","거센 바람에 파도를 가를 때가 오리니 높은 돛을 달고 바다를 건너리.","Sẽ đến lúc cưỡi gió rẽ sóng, giương buồm mây vượt biển xanh.","လေနဲ့လှိုင်းကို ခွင်းမယ့်အချိန်ရောက်မယ်၊ ရွက်မြင့်တင်ပြီး ပင်လယ်ဖြတ်မယ်။"],
  "shanxi-village": ["zh","陆游","游山西村","山重水复疑无路，柳暗花明又一村。","山重水復疑無路，柳暗花明又一村。","山と川に道が尽きたかと思えば、柳の陰に花咲く村。","Where hills and streams seem to end the road, a village blooms among willows.","산과 물에 길이 끊긴 듯하더니 버들과 꽃 사이에 또 한 마을.","Núi sông trùng điệp ngỡ hết đường, liễu rợp hoa tươi lại một làng.","တောင်နဲ့မြစ်ကြား လမ်းဆုံးပြီထင်တော့ မိုးမခနဲ့ပန်းတွေကြား ရွာတစ်ရွာ။"],
  "mountain-evening": ["zh","王维","山居秋暝","明月松间照，清泉石上流。","明月松間照，清泉石上流。","松の間に月が照り、清水が石の上を流れる。","Moonlight through the pines, clear water over stones.","솔 사이로 달이 비치고 맑은 샘이 돌 위로 흐른다.","Trăng soi qua kẽ thông, suối trong chảy trên đá.","ထင်းရှူးကြား လရောင်ဖြာ၊ ကျောက်ပေါ်မှာ စမ်းရေကြည် စီးတယ်။"],
  "spring-river": ["zh","张若虚","春江花月夜","春江潮水连海平，海上明月共潮生。","春江潮水連海平，海上明月共潮生。","春の川の潮は海とつながり、海の月も潮と昇る。","Spring tides join river and sea. The bright moon rises with them.","봄 강물이 바다에 이어지고 밝은 달은 밀물과 함께 오른다.","Triều xuân nối sông với biển, trăng sáng cùng triều lên.","နွေဦးဒီရေက မြစ်နဲ့ပင်လယ်ဆက်၊ လမင်းက ဒီရေနဲ့အတူ တက်လာတယ်။"],
  "chance": ["zh","徐志摩","偶然","我是天空里的一片云，偶尔投影在你的波心──","我是天空裡的一片雲，偶爾投影在你的波心──","私は空の一片の雲。たまに君の波に影を落とす。","I am a cloud in the sky, sometimes casting a shadow on your waves.","나는 하늘 한 조각 구름, 가끔 그대 물결에 그림자를 드리운다.","Tôi là áng mây trời, đôi khi in bóng vào lòng sóng của em.","ငါဟာ ကောင်းကင်က တိမ်တစ်စ၊ တစ်ခါတလေ မင်းရဲ့လှိုင်းပေါ် အရိပ်ကျတယ်။"],
  "cambridge": ["zh","徐志摩","再别康桥","我挥一挥衣袖，不带走一片云彩。","我揮一揮衣袖，不帶走一片雲彩。","私は袖をひと振りし、雲ひとつ持ち去らない。","I wave my sleeve and take not a single cloud away.","소매를 한 번 흔들고 구름 한 점 가져가지 않는다.","Tôi phất nhẹ tay áo, chẳng mang theo một áng mây.","အင်္ကျီလက်ကို ဝှေ့လိုက်တယ်၊ တိမ်တစ်စတောင် ယူမသွားဘူး။"],
  "simpleJoy": ["zh","苏轼","浣溪沙·细雨斜风作晓寒","人间有味是清欢。","人間有味是清歡。","この世の味わいは、ささやかな喜びにある。","The finest taste of life is simple joy.","세상에서 가장 깊은 맛은 소박한 기쁨.","Vị ngon ở đời là niềm vui thanh đạm.","လောကရဲ့ အရသာက ရိုးရှင်းတဲ့ ပျော်ရွှင်မှုပါ။"],
  "apricot": ["zh","陆游","临安春雨初霁","小楼一夜听春雨，深巷明朝卖杏花。","小樓一夜聽春雨，深巷明朝賣杏花。","小楼で一晩、春の雨を聞く。明朝は路地の奥に杏の花売りの声。","All night, spring rain upstairs. Come morning, apricot blossoms for sale down the lane.","누각에서 밤새 봄비를 듣고 나면 아침엔 골목 깊이 살구꽃 파는 소리.","Gác nhỏ suốt đêm nghe mưa xuân, sáng mai ngõ sâu vang tiếng rao hoa mơ.","အိမ်အပေါ်ထပ်မှာ နွေဦးမိုးသံ တစ်ညလုံး နားဆင်ရင်း မနက်ဖြန် လမ်းကြားထဲမှာ ဆီးပန်းရောင်းသံ ကြားရမယ်။"],
  "dongting": ["zh","张孝祥","念奴娇·过洞庭","悠然心会，妙处难与君说。","悠然心會，妙處難與君說。","ふと心にしみてくる。この妙味は君にも語り尽くせない。","I take it in at ease. How can I tell you the wonder of it?","문득 마음으로 알겠으나 그 묘미를 그대에게 다 말하기 어려워라.","Lòng thảnh thơi tự hiểu, cái thú ấy khó tỏ cùng người.","စိတ်အေးလက်အေးနဲ့ ခံစားမိတယ်။ ဒီအလှကို မင်းကို ပြောပြဖို့တော့ ခက်တယ်။"],
  "violets": ["ja","松尾芭蕉","野ざらし紀行","山路走来，不知怎的，竟爱上这堇花。","山路走來，不知怎的，竟愛上這堇花。","山路来て　何やらゆかし　すみれ草","On the mountain path, what draws me to these violets?","산길을 걷다 어쩐지 마음이 가는 제비꽃.","Đi đường núi, chẳng hiểu sao lòng cứ vấn vương hoa tím.","တောင်လမ်းတစ်လျှောက် လာရင်း ဘာကြောင့်မှန်းမသိ ခရမ်းရောင်ပန်းလေးကို သံယောဇဉ်တွယ်မိတယ်။"],
  "greenHills": ["ja","種田山頭火","草木塔","走进山里，再往里走，还是青山。","走進山裡，再往裡走，還是青山。","分け入つても分け入つても青い山","Deeper and deeper I go, still the green mountains.","들어가도 더 들어가도 푸른 산.","Đi mãi, đi mãi, vẫn là núi xanh.","တိုးဝင်လေ တိုးဝင်လေ စိမ်းလန်းတဲ့တောင်တန်းတွေချည်းပဲ။"],
  "springWater": ["ja","種田山頭火","草木塔","水声传到哪里，春天就到了哪里。","水聲傳到哪裡，春天就到了哪裡。","春が来た水音の行けるところまで","Spring has come as far as the sound of water can travel.","물소리가 닿는 곳까지 봄이 왔다.","Tiếng nước tới đâu, mùa xuân về tới đó.","ရေသံရောက်နိုင်သမျှ နေရာတိုင်းကို နွေဦးရောက်လာပြီ။"],
  "openRoad": ["en","Walt Whitman","Song of the Open Road","脚步轻快，心也轻快，我走上开阔的大路。","腳步輕快，心也輕快，我走上開闊的大路。","心も軽く、広い道を歩き出す。","Afoot and light-hearted I take to the open road.","가벼운 마음으로 탁 트인 길에 걸음을 내딛는다.","Lòng nhẹ tênh, tôi đi bộ trên con đường rộng mở.","စိတ်ပေါ့ပါးစွာနဲ့ လမ်းမကျယ်ပေါ် ခြေလှမ်းချလိုက်တယ်။"],
  "pineRain": ["en","Sara Teasdale","Barter","乐声如一道金弧，雨中有松树的清香。","樂聲如一道金弧，雨中有松樹的清香。","金の弧を描くような音楽、雨に香る松。","Music like a curve of gold, scent of pine trees in the rain.","금빛 호를 그리는 듯한 음악, 빗속의 솔향기.","Nhạc tựa một vòng cung vàng, hương thông trong mưa.","ရွှေရောင်အကွေးလေးလို တေးသံ၊ မိုးထဲက ထင်းရှူးရနံ့။"],
  "happySkies": ["en","William Blake","The Ecchoing Green","太阳升起来，天空也欢喜。","太陽升起來，天空也歡喜。","日が昇り、空も喜びに満ちる。","The sun does arise, and make happy the skies.","해가 떠오르니 하늘도 기뻐한다.","Mặt trời lên, bầu trời cũng vui theo.","နေထွက်လာတော့ ကောင်းကင်လည်း ပျော်ရွှင်လာတယ်။"],
  "rain": ["ja","宮澤賢治","雨ニモマケズ","不向雨低头，也不向风低头。","不向雨低頭，也不向風低頭。","雨ニモマケズ　風ニモマケズ","Unbowed by rain, unbowed by wind.","비에도 지지 않고 바람에도 지지 않고.","Không khuất phục mưa, không khuất phục gió.","မိုးကိုလည်း အရှုံးမပေး၊ လေကိုလည်း အရှုံးမပေး။"],
  "accent": ["ja","石川啄木","一握の砂","想念故乡的口音，我去车站的人群里，听一听乡音。","想念故鄉的口音，我去車站的人群裡，聽一聽鄉音。","ふるさとの訛なつかし　停車場の人ごみの中に　そを聴きにゆく","Missing the accent of home, I go to hear it in the crowd at the station.","고향 사투리가 그리워 역의 인파 속으로 그 말을 들으러 간다.","Nhớ giọng quê, tôi đi vào đám đông ở nhà ga để được nghe lại.","ဇာတိမြေက လေသံကို လွမ်းလို့ ဘူတာရုံ လူကြားမှာ နားထောင်ဖို့ သွားတယ်။"],
  "hope": ["en","Emily Dickinson","Hope (314)","希望是长着羽毛、栖在灵魂里的东西。","希望是長著羽毛、棲在靈魂裡的東西。","希望とは羽のあるもの。魂にとまるもの。","“Hope” is the thing with feathers - That perches in the soul -","희망은 깃털이 달려 영혼에 내려앉는 것.","Hy vọng là thứ có lông vũ, đậu trong tâm hồn.","မျှော်လင့်ချက်ဟာ ဝိညာဉ်ထဲ နားခိုတဲ့ အမွေးအတောင်ရှိတဲ့အရာ။"],
  "road": ["en","Robert Frost","The Road Not Taken","我选了人迹更少的那条路，从此一切都不同了。","我選了人跡更少的那條路，從此一切都不同了。","私は人のあまり通らない道を選んだ。それで何もかもが変わった。","I took the one less traveled by, And that has made all the difference.","나는 사람들이 덜 다닌 길을 택했고, 그것이 모든 차이를 만들었다.","Tôi chọn con đường ít người qua, và điều ấy đã làm nên bao khác biệt.","လူသွားနည်းတဲ့ လမ်းကို ရွေးလိုက်တယ်။ အဲဒါက အရာရာကို ပြောင်းလဲစေခဲ့တယ်။"],
  "resolve": ["en","Alfred, Lord Tennyson","Ulysses","去奋斗，去探寻，去发现，永不屈服。","去奮鬥，去探尋，去發現，永不屈服。","力を尽くし、求め、見いだし、決して屈しない。","To strive, to seek, to find, and not to yield.","힘쓰고, 찾고, 발견하고, 굴하지 않으리.","Phấn đấu, tìm kiếm, khám phá và không khuất phục.","ကြိုးစားမယ်၊ ရှာဖွေမယ်၊ တွေ့ရှိမယ်၊ ဘယ်တော့မှ အရှုံးမပေးဘူး။"],
 };
 // Japan Standard Time. Each pair holds the two days in that month.
 // NAOJ: https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/cande/phenomena_sy.cgi?year=2028
 const days={
  2024:[6,20,4,19,5,20,4,19,5,20,5,21,6,22,7,22,7,22,8,23,7,22,7,21],
  2025:[5,20,3,18,5,20,4,20,5,21,5,21,7,22,7,23,7,23,8,23,7,22,7,22],
  2026:[5,20,4,19,5,20,5,20,5,21,6,21,7,23,7,23,7,23,8,23,7,22,7,22],
  2027:[5,20,4,19,6,21,5,20,6,21,6,21,7,23,8,23,8,23,8,24,8,22,7,22],
  2028:[6,20,4,19,5,20,4,19,5,20,5,21,6,22,7,22,7,22,8,23,7,22,6,21],
  2029:[5,20,3,18,5,20,4,20,5,21,5,21,7,22,7,23,7,23,8,23,7,22,7,21],
  2030:[5,20,4,18,5,20,5,20,5,21,5,21,7,23,7,23,7,23,8,23,7,22,7,22],
  2031:[5,20,4,19,6,21,5,20,6,21,6,21,7,23,8,23,8,23,8,23,8,22,7,22],
  2032:[6,20,4,19,5,20,4,19,5,20,5,21,6,22,7,22,7,22,8,23,7,22,6,21],
  2033:[5,20,3,18,5,20,4,20,5,21,5,21,7,22,7,23,7,23,8,23,7,22,7,21],
  2034:[5,20,4,18,5,20,5,20,5,21,5,21,7,23,7,23,7,23,8,23,7,22,7,22],
  2035:[5,20,4,19,6,21,5,20,6,21,6,21,7,23,8,23,8,23,8,23,7,22,7,22],
  2036:[6,20,4,19,5,20,4,19,5,20,5,21,6,22,7,22,7,22,8,23,7,22,6,21],
 };
 // Lunar New Year and Mid-Autumn, month * 100 + day. HKO calendar tables.
 // https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2027.pdf
 const lunarDates={
  2024:[210,917],
  2025:[129,1006],
  2026:[217,925],
  2027:[206,915],
  2028:[126,1003],
  2029:[213,922],
  2030:[203,912],
  2031:[123,1001],
  2032:[211,919],
  2033:[131,908],
  2034:[219,927],
  2035:[208,916],
  2036:[128,1004],
 };
 const terms=lines([
  '小寒|大寒|立春|雨水|惊蛰|春分|清明|谷雨|立夏|小满|芒种|夏至|小暑|大暑|立秋|处暑|白露|秋分|寒露|霜降|立冬|小雪|大雪|冬至',
  '小寒|大寒|立春|雨水|驚蟄|春分|清明|穀雨|立夏|小滿|芒種|夏至|小暑|大暑|立秋|處暑|白露|秋分|寒露|霜降|立冬|小雪|大雪|冬至',
  '小寒|大寒|立春|雨水|啓蟄|春分|清明|穀雨|立夏|小満|芒種|夏至|小暑|大暑|立秋|処暑|白露|秋分|寒露|霜降|立冬|小雪|大雪|冬至',
  'Minor Cold|Major Cold|Start of Spring|Rain Water|Awakening of Insects|Spring Equinox|Clear and Bright|Grain Rain|Start of Summer|Grain Buds|Grain in Ear|Summer Solstice|Minor Heat|Major Heat|Start of Autumn|End of Heat|White Dew|Autumn Equinox|Cold Dew|Frost’s Descent|Start of Winter|Minor Snow|Major Snow|Winter Solstice',
  '소한|대한|입춘|우수|경칩|춘분|청명|곡우|입하|소만|망종|하지|소서|대서|입추|처서|백로|추분|한로|상강|입동|소설|대설|동지',
  'Tiểu hàn|Đại hàn|Lập xuân|Vũ thủy|Kinh trập|Xuân phân|Thanh minh|Cốc vũ|Lập hạ|Tiểu mãn|Mang chủng|Hạ chí|Tiểu thử|Đại thử|Lập thu|Xử thử|Bạch lộ|Thu phân|Hàn lộ|Sương giáng|Lập đông|Tiểu tuyết|Đại tuyết|Đông chí',
  'အအေးစ|အအေးလွန်|နွေဦးအစ|မိုးရေ|ပိုးမွှားနိုးချိန်|နွေဦးနေ့ညညီ|ကြည်လင်ချိန်|သီးနှံမိုး|နွေရာသီအစ|နှံစို့ချိန်|စပါးစိုက်ချိန်|နွေယဉ်စွန်းချိန်|အပူစ|အပူလွန်|ဆောင်းဦးအစ|အပူလျော့ချိန်|နှင်းရည်ဖြူ|ဆောင်းဦးနေ့ညညီ|နှင်းရည်အေး|နှင်းခဲကျချိန်|ဆောင်းရာသီအစ|နှင်းအနည်းငယ်|နှင်းထူချိန်|ဆောင်းယဉ်စွန်းချိန်'
 ]);
 const events={
  newYear:'新年|新年|お正月|New Year|새해|Năm mới|နှစ်သစ်',
  lunarYear:'春节|春節|旧正月|Lunar New Year|설날|Tết Nguyên đán|တရုတ်နှစ်သစ်ကူး',
  graduation:'毕业季|畢業季|卒業シーズン|Graduation|졸업 시즌|Mùa tốt nghiệp|ကျောင်းဆင်းရာသီ',
  children:'儿童节|兒童節|こどもの日|Children’s Day|어린이날|Ngày Trẻ em|ကလေးများနေ့',
  tanabata:'七夕|七夕|七夕|Tanabata|칠석|Thất Tịch|တနာဘာတာ',
  moon:'中秋|中秋|中秋の名月|Mid-Autumn|한가위|Trung thu|ဆောင်းဦးလယ်ပွဲ',
  yearEnd:'岁末|歲末|大晦日|New Year’s Eve|섣달그믐|Đêm cuối năm|နှစ်ကုန်'
 };
 const translated='译|譯|訳|Translation|번역|Bản dịch|ဘာသာပြန်'.split('|');
 const original='原文|原文|原文|Original|원문|Bản gốc|မူရင်း'.split('|');
 function calendar(date){
  const timeZone='Asia/Tokyo';
  const parts=new Intl.DateTimeFormat('en',{timeZone,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date);
  const value=key=>Number(parts.find(p=>p.type===key).value);
  const m=value('month'),d=value('day'),year=value('year'),schedule=days[year];
  const term=schedule?schedule.findIndex((day,i)=>(i>>1)===m-1&&day===d):-1;
  const featured=[];
  if(m===1&&d<=3)featured.push('newYear');
  if(m===3&&d>=15&&d<=25)featured.push('graduation');
  if(m===5&&d===5)featured.push('children');
  if(m===7&&d===7)featured.push('tanabata');
  if(m===12&&d===31)featured.push('yearEnd');
  const lunar=lunarDates[year],day=m*100+d;
  if(lunar?.[0]===day)featured.push('lunarYear');
  if(lunar?.[1]===day)featured.push('moon');
  if(term>=0)featured.push('term'+term);
  // Change seasons on 立春, 立夏, 立秋 and 立冬, including the first day.
  const season=schedule?[2,8,14,20].filter(i=>m>1+(i>>1)||m===1+(i>>1)&&d>=schedule[i]).length-1:Math.floor(((m+9)%12)/3);
  return {season:season<0?3:season,term,featured};
 }
 function headlineIndex(previous,roll){
  if(previous!==0&&roll<.05)return 0;
  const options=[1,2,3,4].filter(i=>i!==previous);
  const r=previous===0?roll:(roll-.05)/.95;
  return options[Math.floor(r*options.length)];
 }
 function shuffle(items){
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }
 function begin(locale, priorTitle){
  const {season,term,featured}=calendar(new Date());
  // Lines naming Qingming or the winter solstice only appear on the date itself.
  const local=Array.from({length:6},(_,i)=>'term'+((2+season*6+i)%24))
   .filter(k=>k!=='term6'&&k!=='term23');
  const classics=['waterSky','birdStream','flatBoat','sado','plumScent','mogami','softRain','narrowSea','beautyNight','farMoon','fineRain','hedge','openRiver','rapeseed','cicada','waterReunion','thaw','rainbow','summerDay','joy','now','cloud','sail','birds','pond','snail','sea','wander','sand','wind','stork-tower','baidi','hard-road','shanxi-village','mountain-evening','spring-river',
    'simpleJoy','apricot','dongting','violets','openRoad','happySkies'];
  const modern=['chance','cambridge','greenHills','springWater','pineRain','rain','accent','hope','road','resolve'];
  const all=[...new Set([...featured,...local,...classics,...modern])];
  let previous=-1;
  try{previous=Number(sessionStorage.getItem('lsj-headline')??-1);}catch{}
  const headline=priorTitle??headlineIndex(previous,Math.random());
  try{sessionStorage.setItem('lsj-headline',String(headline));}catch{}
  const source=locale==='zh-Hant'?'zh':locale;
  const same=all.filter(key=>quotes[key][0]===source);
  // Keep the date-specific verse within one tap, even on a translated visit.
  let pool;
  if(same.length){
   pool=Math.random()<.8?same:all.filter(key=>quotes[key][0]!==source);
  }else{
   const r=Math.random();
   pool=featured.length?all:r<.45?local:r<.8?modern:classics;
  }
  const slot='lsj-verse-'+source;
  let last;
  try{last=sessionStorage.getItem(slot);}catch{}
  const choices=pool.filter(key=>key!==last);
  const special=featured.find(key=>choices.includes(key));
  let current=special&&Math.random()<.65?special:shuffle(choices.length?choices:pool)[0];
  try{sessionStorage.setItem(slot,current);}catch{}
  let remaining=[...featured.filter(key=>key!==current),...shuffle(all.filter(key=>key!==current&&!featured.includes(key)))];
  return {locale,headline,term,get key(){return current;},advance(){
   if(!remaining.length)remaining=shuffle(all.filter(key=>key!==current));
   current=remaining.shift();
   try{sessionStorage.setItem(slot,current);}catch{}
  }};
 }
 let visit;
 function render(locale){
  if(visit?.locale!==locale)visit=begin(locale,visit?.headline);
  const i=locales.includes(locale)?locales.indexOf(locale):3;
  const title=$('hero-title');
  title.textContent=titles[visit.headline][i];
  if(locale==='ja'||locale.startsWith('zh')){
   const parts=title.textContent.split(/(?<=[、，])/);
   title.replaceChildren(...parts.map(text=>el('span','hero-title-part',text)));
  }
  const row=el('span','');row.id='home-verse';
  const line=el('span','verse-line');line.setAttribute('aria-live','polite');line.setAttribute('aria-atomic','true');
  const credit=el('small','verse-credit');
  const button=el('button','verse-next');button.type='button';
  button.title=next[i];button.setAttribute('aria-label',next[i]);
  button.innerHTML='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14-4L4 9m0-5v5h5m-5 4a8 8 0 0 0 14 4l2-2m0 5v-5h-5"/></svg>';
  function paint(){
   const key=visit.key,[lang,author,work,...texts]=quotes[key];
   const source=locales.indexOf(lang),isTranslation=i!==source&&!(i===1&&source===0);
   const occasion=events[key]?.split('|')[i]||(key==='term'+visit.term?terms[i][visit.term]:'');
   const citation=el('span','verse-work',lang==='en'?author+' · '+work:lang==='ja'?author+'「'+work+'」':author+'《'+work+'》');
   citation.lang=lang==='zh'?(i===1?'zh-Hant':'zh-CN'):lang;
   if(i===1&&lang==='zh')citation.textContent=traditional(citation.textContent).replaceAll('扬','揚').replaceAll('鹊','鵲');
   line.translate=false;line.lang=locale==='zh'?'zh-CN':locale;
   line.textContent=texts[i];
   credit.replaceChildren();
   if(occasion)credit.append(el('span','verse-occasion',occasion));
   credit.append(citation);
   if(isTranslation){
    const toggle=el('button','verse-original',translated[i]+' ⇄');
    toggle.type='button';toggle.title=original[i];toggle.setAttribute('aria-label',original[i]);
    toggle.setAttribute('aria-pressed','false');
    let show=false;
    toggle.onclick=()=>{
     show=!show;
     line.lang=show?citation.lang:locale;
     line.textContent=texts[show?source:i];
     if(line.lang==='ja'&&state.reading!=='off')v161Ruby(line);
     toggle.textContent=(show?original[i]:translated[i])+' ⇄';
     toggle.setAttribute('aria-pressed',String(show));
    };
    credit.append(toggle);
   }
  }
  button.onclick=()=>{visit.advance();paint();if(line.lang==='ja'&&state.reading!=='off')v161Ruby(line);};
  row.append(line,button,credit);
  $('hero-description').replaceChildren(row);
  paint();
 }
 return {render,calendar,headlineIndex};
})();
