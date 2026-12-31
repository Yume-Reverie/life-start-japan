'use strict';
// Language order in the lesson text: Chinese, Japanese, English.
// The catalog and site controls also follow the other site locales.
const LabData = (() => {
 const sources = [
 [
  "https://www.mathsisfun.com/pythagoras.html"
 ],
 [
  "https://www.mathsisfun.com/algebra/quadratic-equation-graphing.html"
 ],
 [
  "https://www.mathsisfun.com/geometry/unit-circle.html"
 ],
 [
  "https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall"
 ],
 [
  "https://openstax.org/books/college-physics-2e/pages/9-section-summary"
 ],
 [
  "https://openstax.org/books/physics/pages/16-2-refraction",
  "https://openstax.org/books/college-physics/pages/25-4-total-internal-reflection"
 ],
 [
  "https://chemguide.co.uk/14to16/atoms/electrons.html"
 ],
 [
  "https://openstax.org/books/chemistry/pages/7-6-molecular-structure-and-polarity",
  "https://mccord.cm.utexas.edu/courses/vsepr/tetrahedral.php"
 ],
 [
  "https://www.acs.org/education/resources/k-8/inquiryinaction/fifth-grade/chapter-1-investigating-matter-at-the-particle-level/matter-is-made-of-tiny-particles.html",
  "https://www.acs.org/middleschoolchemistry/simulations/chapter1/lesson4.html"
 ],
 [
  "https://spaceplace.nasa.gov/years-on-other-planets/en/",
  "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/"
 ],
 [
  "https://science.nasa.gov/moon/moon-phases/"
 ],
 [
  "https://spaceplace.nasa.gov/seasons/en/",
  "https://science.nasa.gov/earth/facts/"
 ]
];
 const slugs = ["pythagoras","quadratic","trigonometry","fall","lever","refraction","atom","molecule","states","solar","moon","seasons"];
 const lessons = [
 {
 title:'勾股定理|三平方の定理|Pythagorean theorem|피타고라스 정리|Định lý Pythagoras|ပိုင်သာဂိုရ သီအိုရမ်',
 prompt:'改变两条直角边，比较三个正方形的面积。|直角をはさむ二辺を変え、三つの正方形の面積を比べよう。|Change the legs and compare the three square areas.',
 why:'直角对面的边是斜边 c。以两条直角边为边长的正方形，面积之和恰好等于斜边上正方形的面积。|直角の向かいの辺が斜辺 c。直角をはさむ二辺に作った正方形の面積の和は、斜辺に作った正方形の面積に等しくなります。|The hypotenuse c lies opposite the right angle. The areas of the squares on the two legs add up to the area of the square on c.',
 note:'图形自动缩放，只比较同一幅图中的面积。|図は自動で拡大縮小します。同じ図の中で面積を比べましょう。|The drawing rescales. Compare areas within one drawing.',
 terms:['直角边|直角をはさむ辺|leg','斜边|斜辺|hypotenuse','面积|面積|area'],
 q:'直角边长为 5 和 12，斜边多长？|直角をはさむ辺が 5 と 12。斜辺の長さは？|The legs measure 5 and 12. How long is the hypotenuse?',
 answers:['17','13','169'], correct:1, hint:'5² + 12² = 169 = 13²'
 },
 {
 title:'二次函数|二次関数|Quadratic functions|이차함수|Hàm bậc hai|နှစ်ထပ်ကိန်း ဖန်ရှင်',
 prompt:'把顶点移到 (2, 1)，再让抛物线向下开口。|頂点を (2, 1) に動かし、下に開くようにしよう。|Move the vertex to (2, 1), then make the curve open down.',
 why:'在 y = a(x − h)² + k 中，x = h 时平方项为零，顶点就在 (h, k)。a 为正时开口向上，为负时向下。|y = a(x − h)² + k では x = h のとき二乗の項が 0 になり、頂点は (h, k) です。a が正なら上に、負なら下に開きます。|In y = a(x − h)² + k, the squared term vanishes at x = h. The vertex is (h, k). Positive a opens the curve up and negative a opens it down.',
 note:'只画出坐标窗内的部分。a 不能为零。|表示範囲内だけを描きます。a は 0 以外です。|Only the visible interval is plotted. Here a is nonzero.',
 terms:['顶点|頂点|vertex','对称轴|対称軸|axis of symmetry','抛物线|放物線|parabola'],
 q:'y = −2(x + 1)² + 3 的顶点在哪？|y = −2(x + 1)² + 3 の頂点は？|Where is the vertex of y = −2(x + 1)² + 3?',
 answers:['(1, 3)','(−2, 3)','(−1, 3)'],correct:2,hint:'x + 1 = 0  →  x = −1, y = 3'
 },
 {
 title:'三角函数|三角関数|Trigonometry|삼각함수|Hàm lượng giác|တြိဂံမိတ္တိ',
 prompt:'转过半圈，观察圆上点的高度如何画出正弦曲线。|半周させて、点の高さが正弦曲線になる様子を見よう。|Turn halfway around the circle. Watch the height trace a sine wave.',
 why:'从正 x 轴逆时针量角。单位圆上点的横坐标是 cos θ，纵坐标是 sin θ。右图把角度展开到横轴上。|x 軸の正の向きから反時計回りに測ります。単位円上の x 座標が cos θ、y 座標が sin θ。右図の横軸は角度です。|Measure counterclockwise from the positive x-axis. On a unit circle x is cos θ and y is sin θ. The graph on the right uses angle along its horizontal axis.',
 note:'半径为 1，角度用度数表示。|半径は 1、角度は度数法です。|Radius 1. Angles are in degrees.',
 terms:['单位圆|単位円|unit circle','正弦|正弦|sine','余弦|余弦|cosine'],
 q:'θ = 90° 时，sin θ 等于多少？|θ = 90° のとき sin θ は？|What is sin θ at 90°?',
 answers:['1','0','−1'],correct:0,hint:'(cos 90°, sin 90°) = (0, 1)'
 },
 {
 title:'自由落体|自由落下|Free fall|자유 낙하|Rơi tự do|လွတ်လပ်စွာ ကျဆင်းခြင်း',
 prompt:'从 40 米处放手。时间加倍，下落距离会加倍吗？|高さ 40 m から落とそう。時間が 2 倍になると落下距離も 2 倍かな？|Drop the ball from 40 m. Does doubling the time double the distance?',
 why:'从静止释放，取向下为正。速度 v = gt，距离 s = gt²/2。在落地前，时间加倍，速度加倍，距离变成四倍。|静かに放し、下向きを正とします。速度 v = gt、距離 s = gt²/2。着地前なら時間が 2 倍で速度は 2 倍、距離は 4 倍です。|Start from rest and take down as positive. Speed v = gt and distance s = gt²/2. Before impact, doubling time doubles speed and quadruples distance.',
 note:'忽略空气阻力，g = 9.8 m/s²。半速播放，停在触地前一刻。|空気抵抗なし。g = 9.8 m/s²。半速で着地直前まで再生。|No air drag. g = 9.8 m/s². Half-speed playback stops just before impact.',
 terms:['重力加速度|重力加速度|gravitational acceleration','速度|速度|velocity','下落距离|落下距離|distance fallen'],
 q:'从 40 m 处静止释放，2 秒下落多少米？|40 m から静かに放すと 2 秒間の落下距離は？|Released from rest at 40 m, how far does it fall in 2 seconds?',
 answers:['9.8 m','19.6 m','39.2 m'],correct:1,hint:'9.8 × 2² / 2 = 19.6 m'
 },
 {
 title:'杠杆原理|てこの原理|Levers|지레의 원리|Đòn bẩy|မောင်းတံ',
 prompt:'初始时右边的力是左边的一半。移动作用点，试着找平衡。|最初は右の力が左の半分。力を加える位置を変えて、つり合わせよう。|The right force starts at half the left force. Move its point of application to balance the lever.',
 why:'力垂直于杆时，力矩大小是力乘以到支点的距离。左右力矩大小相同、方向相反，合力矩为零。|棒と力が直角なら、力のモーメントの大きさは力と支点までの距離の積です。左右が等しければ回転の効果が打ち消し合います。|For perpendicular forces, torque magnitude is force times distance from the pivot. Equal and opposite torques cancel.',
 note:'轻杆保持水平，箭头表示向下的力。只判断松手瞬间的转动趋势。|軽い棒を水平に保持します。矢印は下向きの力。放す瞬間の回転方向を示します。|A weightless bar is held level. Arrows show downward forces. Only the initial turning tendency is predicted.',
 terms:['支点|支点|pivot','力臂|腕の長さ|lever arm','力矩|力のモーメント|torque'],
 q:'左边 6 N 作用在 2 m 处，右边 3 N 应放多远？|左は 6 N で 2 m。右の 3 N は支点から何 m でつり合う？|Left side 6 N at 2 m. How far out should 3 N act on the right?',
 answers:['1 m','2 m','4 m'],correct:2,hint:'6 × 2 = 3 × 4'
 },
 {
 title:'光的折射|光の屈折|Refraction|빛의 굴절|Khúc xạ ánh sáng|အလင်းယိုင်ခြင်း',
 prompt:'交换两侧介质，找出折射光消失的角度。|媒質を入れ替え、屈折光が消える角度を探そう。|Swap the media and find where the refracted ray disappears.',
 why:'角度从虚线法线量起。垂直入射不偏折。从高折射率介质斜射向低折射率介质时，若有折射，折射角大于入射角。入射角超过临界角后，光发生全反射。|角度は破線の法線から測ります。垂直入射では曲がりません。屈折率が高い側から低い側へ斜めに進むと、屈折光がある場合は屈折角が入射角より大きくなります。臨界角を超えると全反射します。|Measure from the dashed normal. Going from higher to lower index, an oblique ray bends away from the normal. Beyond the critical angle it reflects completely.',
 note:'理想界面，只显示折射光或全反射光，不比较亮度。|理想的な境界で屈折光または全反射光だけを示します。明るさは比較しません。|Ideal boundary. Partial reflections and intensity are omitted.',
 terms:['法线|法線|normal','折射率|屈折率|refractive index','全反射|全反射|total internal reflection'],
 q:'n₁ = 1.5，n₂ = 1，入射角 60° 时会怎样？|n₁ = 1.5、n₂ = 1、入射角 60° では？|What happens at 60° with n₁ = 1.5 and n₂ = 1?',
 answers:['全反射|全反射|Total reflection','直行|直進|Straight through','折射|屈折|Refraction'],correct:0,hint:'1.5 × sin 60° ≈ 1.30 > 1'
 },
 {
 title:'原子结构|原子の構造|Atomic structure|원자 구조|Cấu tạo nguyên tử|အက်တမ် ဖွဲ့စည်းပုံ',
 prompt:'从氖调到钠。多出来的一个电子去了哪一层？|ネオンからナトリウムへ。増えた電子はどの殻に入る？|Move from neon to sodium. Which shell gets the extra electron?',
 why:'中性原子的电子数等于质子数，也就是原子序数。氖的前两层分别有 2 和 8 个电子，钠的第 11 个电子进入第三层。|中性原子では電子数と陽子数は等しく、原子番号と一致します。ネオンは 2、8。ナトリウムの 11 個目の電子は第 3 殻に入ります。|In a neutral atom the electron count equals the proton count, the atomic number. Neon has 2 then 8. Sodium’s eleventh electron starts the third shell.',
 note:'仅示意前 18 种元素的基态电子分层，圆圈不代表实际运动轨迹。|最初の18元素の基底状態を示します。円は電子の通り道ではありません。|Ground states of elements 1–18 only. Rings group electrons by shell and do not show paths.',
 terms:['原子序数|原子番号|atomic number','电子层|電子殻|electron shell','原子核|原子核|nucleus'],
 q:'中性钠原子 (Z = 11) 的电子怎样分层？|中性の Na 原子 (Z = 11) の電子配置は？|Which shell counts describe neutral sodium (Z = 11)?',
 answers:['2 · 9','2 · 8 · 1','2 · 7 · 2'],correct:1,hint:'Na → K 2 + L 8 + M 1'
 },
 {
 title:'分子结构|分子の形|Molecular shapes|분자 구조|Hình dạng phân tử|မော်လီကျူး ဖွဲ့စည်းပုံ',
 prompt:'比较水和二氧化碳。都是三个原子，为什么形状不同？|水と二酸化炭素はどちらも原子が三つ。形はどう違う？|Both water and carbon dioxide have three atoms. Why do their shapes differ?',
 why:'水中氧原子上的两对孤电子也占据空间，分子呈折线形。二氧化碳的碳原子两侧各有一个双键，两个方向相反，三个原子排成直线。|水では酸素の二組の非共有電子対も空間を占め、折れ線形になります。二酸化炭素では炭素の二つの二重結合が反対を向き、直線形になります。|Two lone pairs on oxygen also take up space, so water is bent. In carbon dioxide the two double bonds point in opposite directions and the atoms lie in a line.',
 note:'平面示意，淡色点对表示中心原子上的孤电子对。键长和原子大小未按比例。|平面図。淡い点の組は中心原子の非共有電子対です。大きさや結合長は模式的です。|Flat view. Pale dot pairs show lone pairs on the central atom. Sizes and lengths are schematic.',
 terms:['键角|結合角|bond angle','孤电子对|非共有電子対|lone pair','双键|二重結合|double bond'],
 q:'哪种分子的键角是 180°？|結合角が 180° の分子は？|Which has a 180° bond angle?',
 answers:['CO₂','H₂O','两者|両方|Both'],correct:0,hint:'O=C=O  →  180°'
 },
 {
 title:'物质三态|物質の三態|States of matter|물질의 세 가지 상태|Ba thể của chất|ဒြပ်၏ အခြေအနေသုံးမျိုး',
 prompt:'播放后切换三种状态，跟踪标出的粒子和它的邻居。|再生して三つの状態を切り替え、印の粒子と隣の粒子を追おう。|Press play, then switch states. Follow the marked particle and its neighbors.',
 why:'固体中的粒子在固定位置附近振动。液体中的粒子仍靠得很近，却能彼此滑过。气体粒子分散得多，可以在整个容器中运动。|固体の粒子は決まった位置の周りで振動します。液体では近くの粒子が互いにすべり、気体では大きく離れて容器全体を動きます。|In a solid, particles vibrate around fixed sites. In a liquid they stay close but slide past each other. In a gas they spread out and move throughout the container.',
 note:'三段独立的运动示意。粒子数不变，未模拟相变过程、碰撞或真实速率。|三つの独立した模式図です。粒子数は一定。状態変化の過程、衝突、実際の速度は省略。|Three separate sketches with the same particle count. Transitions, collisions and actual speeds are omitted.',
 terms:['固态|固体|solid','液态|液体|liquid','气态|気体|gas'],
 q:'哪种状态的粒子靠得近，又能相互滑过？|粒子が近くにあり、互いにすべる状態は？|Where do close neighbors slide past each other?',
 answers:['固态|固体|Solid','气态|気体|Gas','液态|液体|Liquid'],correct:2,hint:'近距离，邻居会变。|近いまま隣が入れ替わります。|Close together, changing neighbors.'
 },
 {
 title:'太阳系|太陽系|Solar system|태양계|Hệ Mặt Trời|နေအဖွဲ့အစည်း',
 prompt:'把时间推到第 365 天。地球绕了一圈，火星呢？|365 日まで進めよう。地球が一周したとき、火星は？|Advance 365 days. Earth has made one circuit. What about Mars?',
 why:'行星绕太阳一周所需的时间是它的公转周期。八颗行星中，轨道越靠外，周期越长。同样的地球日数，水星能比地球多绕好几圈。|太陽を一周する時間が公転周期です。八つの惑星では外側ほど周期が長く、同じ日数でも水星は地球より何周も多く回ります。|An orbital period is the time for one trip around the Sun. Among the eight planets, outer orbits take longer. Mercury completes several trips in one Earth year.',
 note:'从同一直线出发，按近似周期匀速绕圆，斜看呈椭圆。大小、间距未按比例，不能用来定位行星。|一直線から始め、概算周期で等速円運動。斜めから見た円です。大きさと間隔は模式的で、実際の位置は示しません。|Aligned start and projected circular orbits using rounded periods. Sizes and spacing are schematic. Not a sky locator.',
 terms:['行星|惑星|planet','公转周期|公転周期|orbital period','轨道|軌道|orbit'],
 q:'地球公转一周时，哪颗已绕太阳四圈以上？|地球が一周する間に四周以上する惑星は？|Which planet makes over four trips in one Earth year?',
 answers:['火星|火星|Mars','水星|水星|Mercury','金星|金星|Venus'],correct:1,hint:'365 ÷ 88 ≈ 4.15'
 },
 {
 title:'月相变化|月の満ち欠け|Moon phases|달의 위상|Các pha Mặt Trăng|လ၏ အသွင်များ',
 prompt:'从新月走到满月，对照左边的位置和右边的月面。|新月から満月まで進め、左の位置と右の月の姿を比べよう。|Go from new to full. Compare orbital position on the left with the Moon seen on the right.',
 why:'太阳始终照亮月球约一半的表面。随着月球绕地球运行，我们能看见的受光部分不断变化。到上弦时，月球走过约四分之一的月相周期，月面看起来亮了一半。|太陽は月のほぼ半分を照らします。月が地球を回ると、明るい部分の見え方が変化します。周期の約 4 分の 1 にあたる上弦では半月に見えます。|Sunlight illuminates about half the Moon. As it orbits Earth, we see different amounts of that lit half. A quarter of the way through the cycle we see half a bright disk.',
 note:'阳光从右侧来，右图为北半球示意方向。忽略月食、轨道倾角和实际距离。|光は右から。右図は北半球での向きの例です。月食、軌道の傾き、実距離は省略。|Light from the right. Northern Hemisphere example orientation. Eclipses, inclination and distance are omitted.',
 terms:['新月|新月|new moon','上弦月|上弦の月|first quarter','满月|満月|full moon'],
 q:'上弦月的明亮部分占可见圆面的多少？|上弦の月で明るく見える割合は？|How much of the visible disk is bright at first quarter?',
 answers:['¼','全部|全部|All','½'],correct:2,hint:'周期的 ¼，圆面的 ½。|周期の ¼、円盤の ½。|¼ of the cycle, ½ of the disk.'
 },
 {
 title:'四季形成|季節のしくみ|The seasons|계절의 원리|Các mùa|ရာသီများ',
 prompt:'比较六月和十二月，再把地轴倾角调到零。|6 月と 12 月を比べ、次に地軸の傾きをゼロにしよう。|Compare June and December, then set the axial tilt to zero.',
 why:'地球公转时，地轴的指向近似不变。北极朝太阳倾斜时，北半球中纬度白昼更长，阳光更直射，南半球正相反。半年后，两半球的季节互换。|公転中、地軸の向きはほぼ一定です。北極が太陽側に傾くと北半球の中緯度では昼が長く、光もより直角に届きます。南半球では逆になり、半年後に入れ替わります。|Earth’s axis points in nearly the same direction throughout the year. When the north tilts sunward, northern midlatitudes get longer days and more direct sunlight. The south experiences the reverse. Six months later they swap.',
 note:'视角跟随阳光，让光始终从左侧照来。倾角为 23.4° 时，分点的地轴朝画面内外倾斜，实际方向没变。圆轨道假设下，零倾角用于对照，不预测气温。|光が左から来るように視点を変えています。傾きが 23.4° の場合、分点では地軸が奥行き方向に傾き、実際の向きは一定です。円軌道とし、傾きゼロは比較用です。気温は予測しません。|The view turns to keep sunlight on the left. At equinox the 23.4° tilt is into or out of the page. The axis stays fixed in space. Circular orbit assumed. Zero tilt is a comparison, not a temperature forecast.',
 terms:['地轴|地軸|rotation axis','夏至|夏至|summer solstice','冬至|冬至|winter solstice'],
 q:'地轴倾角为 23.4° 时，六月至日哪个半球朝太阳倾斜？|地軸の傾きが 23.4° のとき、6 月の至点で太陽側に傾くのは？|With a 23.4° tilt, which hemisphere tilts toward the Sun at the June solstice?',
 answers:['北半球|北半球|Northern','南半球|南半球|Southern','都没有|どちらでもない|Neither'],correct:0,hint:'6 月 → 北半球夏季|6 月 → 北半球は夏|June → northern summer'
 }
 ];
 const guides=[
  '橙色和绿色方块内是面积。用它们的和对照蓝色方块，最后再开平方得到边长。|橙と緑の面積を足して青と比べ、最後に平方根を取って辺の長さを求めます。|Compare the orange and green areas with the blue one. Take the square root to get the length.',
  '先看红点的横坐标，再读纵坐标。虚线经过顶点，把曲线分成对称的两半。|赤い点の x 座標、次に y 座標を読みます。破線は曲線の対称軸です。|Read the red point horizontally first, then vertically. The dashed line splits the curve into mirror halves.',
  '盯住圆上的深色点，沿虚线向右读出同一高度。|円周上の点から破線を右へたどり、同じ高さを読みます。|Follow the dotted line from the dark point on the circle to the same height on the graph.',
  '左边刻度是离地高度。小圆点每隔 0.25 秒标一次位置，蓝箭头表示速度。|左は地面からの高さ。点は 0.25 秒ごとの位置で、青い矢印は速度です。|The scale shows height above ground. Dots mark positions at 0.25 s intervals. The blue arrow represents velocity.',
  '对每侧分别计算力乘力臂，观察两个乘积何时相等。|左右で力と腕の長さを掛け、積が同じになる位置を探します。|Multiply force by arm length on each side. Move a force until the products match.',
  '橙色是入射光。看蓝色光线是在分界线的另一侧，还是折回原来一侧。|橙は入射光です。青が境界を越えるか、同じ側に戻るかを見ます。|Orange marks the incoming ray. Watch if the blue ray crosses the boundary or turns back.',
  '从内向外数 K、L、M 层的圆点，检查总数是否等于 Z。|内側から K、L、M 殻の点を数え、合計が Z か確かめます。|Count the dots from the innermost shell outward. The total should match Z.',
  '沿着两条键看向中心原子。转动整幅图，两条键之间的夹角不变。|中心原子に集まる結合を見ます。全体を回しても結合角は変わりません。|Find the angle where the two bonds meet. Rotate the drawing and check that it stays the same.',
  '追踪橙色粒子。观察它是否离开原位，以及周围粒子间的空隙。|橙色の粒子が元の位置を離れるか、粒子間にどれだけ隙間があるかを見ます。|Track the orange particle. Does it leave its original spot? How far apart are its neighbors?',
  '金色圆环标出选中的行星。用经过的地球日数除以公转周期，得到公转圈数。|金色の輪が選んだ惑星です。経過日数を公転周期で割ると周回数になります。|The gold ring follows the selected planet. Divide elapsed Earth days by its period to count orbits.',
  '左图中心是地球。想象自己站在地球上看向月球，只能看到朝向自己的一面。|左の中央は地球です。地球からは月の手前の半球だけが見えます。|Earth is at the center on the left. Imagine looking out from Earth. Only the near hemisphere is visible.',
  '红线是地轴，虚线是赤道。观察北极 N 靠近受光面还是暗面。|赤線は地軸、破線は赤道です。北極 N が明るい側か暗い側かを見ます。|Red marks the axis, dashes the equator. Look for the north pole N on the lit or dark side.'
 ];
 return lessons.map((l,i)=>({...l,guide:guides[i],id:'lab-'+slugs[i],sources:sources[i],group:Math.floor(i/3)}));
})();
if(typeof module!=='undefined')module.exports=LabData;
