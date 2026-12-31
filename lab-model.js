'use strict';
// Each control is [label, initial value, options or minimum, maximum, step, unit].
// Animation advances a single parameter. Manual changes and playback use the same renderer.
const LabModels=(()=>{
 const rad=Math.PI/180, {sin,cos,sqrt,abs}=Math;
 const fmt=(v,p=2)=>String(+v.toFixed(p));
 const fallTime=h=>sqrt(2*h/9.8);
 function bend(angle,n1,n2){
   const s=n1*sin(angle*rad)/n2;
   return s>1+1e-12 ? null : Math.asin(Math.min(1,s))/rad;
 }
 const shells=z=>[Math.min(2,z),Math.min(8,z-2),z-10].filter(n=>n>0);
 const periods=[88,225,365,687,4333,10756,30687,60190];
 const planets=['水星|水星|Mercury','金星|金星|Venus','地球|地球|Earth','火星|火星|Mars','木星|木星|Jupiter','土星|土星|Saturn','天王星|天王星|Uranus','海王星|海王星|Neptune'];
 const phases=['新月|新月|New moon','娥眉月|三日月ごろ|Waxing crescent','上弦月|上弦の月|First quarter','盈凸月|満月前|Waxing gibbous','满月|満月|Full moon','亏凸月|満月後|Waning gibbous','下弦月|下弦の月|Third quarter','残月|新月前|Waning crescent'];
 const controls=[
 [['a',3,1,12,1],['b',4,1,12,1]],
 [['a',1,[-2,-1,-.5,.5,1,2]],['h',-1,-4,4,1],['k',-2,-3,3,1]],
 [['θ',45,0,360,1,'°']],
 [['高度|高さ|Height',40,5,100,5,' m'],['时间|時間|Time',0,0,4.52,.01,' s']],
 [['左侧力|左の力|Left force',6,1,8,1,' N'],['左力臂|左の腕|Left arm',2,1,5,1,' m'],['右侧力|右の力|Right force',3,1,8,1,' N'],['右力臂|右の腕|Right arm',3,1,5,1,' m']],
 [['n₁ → n₂',0,['1 → 1.5','1.5 → 1']],['入射角|入射角|Incidence',48,0,85,1,'°']],
 [['Z',10,1,18,1]],
 [['分子|分子|Molecule',0,['H₂O','CO₂']],['旋转|回転|Turn',0,-180,180,5,'°']],
 [['状态|状態|State',1,['固态|固体|Solid','液态|液体|Liquid','气态|気体|Gas']],['速度|再生速度|Playback',1,[.5,1,2]]],
 [['行星|惑星|Planet',2,planets],['地球日|地球日|Earth days',0,0,730,1]],
 [['月相|月相|Phase',2,0,7,1]],
 [['时节|時期|Date',1,['三月分点|3月の分点|March equinox','六月至日|6月の至点|June solstice','九月分点|9月の分点|September equinox','十二月至日|12月の至点|December solstice']],['地轴倾角|地軸の傾き|Tilt',1,['0°','23.4°']]]
 ];
 // Static markup and numeric model output only. No URL, clipboard or storage data enters SVG.
 const ink='#183947',teal='#007e78',coral='#be472b',gold='#ffbc50',blue='#2a60ab',rule='#9cb6b8',light='#fffdf6';
 const pt=(x,y,r,deg)=>[x+r*cos(deg*rad),y-r*sin(deg*rad)];
 const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const line=(x,y,u,v,c=ink,w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
 const dot=(x,y,r,c=ink,s='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const text=(x,y,s,c=ink,size=19)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="'+size+'" font-family="system-ui,sans-serif" font-weight="650" fill="'+c+'">'+s+'</text>';
 const path=(d,c=ink,w=2,f='none')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const join=(pts,c=ink,w=2,f)=>path('M'+pts.join(' L')+(f?' Z':''),c,w,f);
 const arc=(x,y,r,a,b,c)=>path('M'+pt(x,y,r,a)+' A'+r+','+r+' 0 '+(b-a>180?1:0)+' 0 '+pt(x,y,r,b),c,3);
 function arrow(x,y,u,v,c,w=3){
   const a=Math.atan2(v-y,u-x)/rad;
   return line(x,y,u,v,c,w)+join([[u,v],pt(u,v,10,160-a),pt(u,v,10,200-a)],c,2,c);
 }
 const box=(x,y,w,h,f,s='none',r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
 const result=(svg,...stats)=>({svg,stats});
 const sum=(n)=>n===0?'':n>0?' + '+n:' − '+(-n);
 function triangle([a,b]){
   const k=Math.min(222/(2*a+b),436/(a+2*b)),x=240-k*a/2,y=132+k*b/2;
   const parts=[[[0,0],[a,0],[a,a],[0,a]],[[0,0],[0,-b],[-b,-b],[-b,0]],[[a,0],[0,-b],[b,-b-a],[a+b,-a]]];
   let svg='';
   parts.forEach((shape,i)=>{
     const points=shape.map(([u,v])=>[x+u*k,y+v*k]),cx=(points[0][0]+points[2][0])/2,cy=(points[0][1]+points[2][1])/2;
     svg+=join(points,[teal,coral,blue][i],2,['#a9e4d5','#ffc9ae','#b6d5ff'][i]);
     if([a,b,Math.hypot(a,b)][i]*k>32)svg+=text(cx,cy,[a*a,b*b,a*a+b*b][i],ink,17);
   });
   const r=Math.min(10,k*.4);
   svg+=join([[x+r,y],[x+r,y-r],[x,y-r]]);
   return result(svg,a+'² + '+b+'² = '+(a*a+b*b),'c ≈ '+fmt(Math.hypot(a,b)));
 }
 function quadratic([a,h,k]){
   const fx=x=>240+24*x,fy=y=>132-24*y;
   let s=each(19,i=>line(fx(i-9),12,fx(i-9),252,'#ccdddc',1))+each(11,i=>line(24,fy(i-5),456,fy(i-5),'#ccdddc',1));
   s+=arrow(15,132,463,132,ink,1.5)+arrow(240,256,240,8,ink,1.5)+text(465,151,'x')+text(258,16,'y');
   s+=line(fx(h),8,fx(h),256,coral,2,'4 5');
   const extent=sqrt((6-Math.sign(a)*k)/abs(a));
   const point=t=>[fx(h+t),fy(k+a*t*t)];
   s+=path('M'+point(-extent)+' Q'+[fx(h),fy(k-a*extent**2)]+' '+point(extent),teal,4);
   const px=fx(h)+(h>0?65:-65),py=fy(k);
   s+=dot(fx(h),py,6,coral,light)+box(px-44,py-16,88,32,light)+text(px,py,'('+h+', '+k+')',coral);
   return result(s,'y = '+(a===1?'':a===-1?'−':a)+'(x'+sum(-h)+')²'+sum(k),'x = '+h);
 }
 function trig([angle]){
   const [x,y]=pt(117,132,86,angle),u=248+angle*0.58;
   let s=dot(117,132,86,'#e7f5ed',rule)+line(13,132,465,132)+line(117,24,117,239)+line(248,28,248,237,rule);
   s+=join(Array.from({length:181},(_,i)=>[248+i*1.16,132-86*sin(2*i*rad)]),teal,3.5);
   s+=line(x,y,u,y,teal,1.5,'4 5')+line(117,132,x,132,coral,5)+line(x,132,x,y,teal,4)+line(117,132,x,y,ink,2.5);
   if(angle>0)s+=arc(117,132,23,0,Math.min(angle,359.99),blue);
   s+=dot(x,y,6,ink,light)+dot(u,y,6,teal,light)+text(248,247,'0°')+text(352.4,247,'180°')+text(456.8,247,'360°')+text(137,25,'1')+text(141,235,'−1');
   return result(s,'cos θ = '+fmt(cos(angle*rad),3),'sin θ = '+fmt(sin(angle*rad),3));
 }
 function fall([h,time]){
   const t=Math.min(time,fallTime(h)),s=4.9*t*t,y=33+192*s/h;
   let svg=box(100,24,280,212,'#dfefed')+line(90,236,390,236,ink,3);
   svg+=each(5,i=>line(112,33+48*i,123,33+48*i,teal)+text(63,33+48*i,fmt(h*(1-i/4))+' m',ink,17));
   svg+=each(Math.floor(t*4),i=>dot(240,33+192*4.9*(i/4)**2/h,3,'#76a9ac'));
   svg+=dot(240,y,11,coral)+line(133,y,224,y,teal,1.5,'5 4');
   svg+=text(316,42,'v',blue);
   if(t>0)svg+=arrow(316,57,316,57+3.8*9.8*t,blue);
   return result(svg,'s = '+fmt(s)+' m','v = '+fmt(9.8*t)+' m/s','t ≈ '+fmt(t)+' s');
 }
 function lever([f,l,g,r],_,T){
   const x=240-l*37,z=240+r*37;
   let s=box(182,187,116,6,'#597b83')+join([[240,144],[217,188],[263,188]],teal,2,'#b4e3d8');
   s+=join([[240,144],[240,188],[263,188]],teal,1,'#5cafa1')+box(33,130,414,14,ink)+dot(240,144,6,gold,ink);
   s+=line(39,140,441,140,'#557b81',1.6);
   s+=each(11,i=>line(55+i*37,130,55+i*37,136,light))+line(185,190,295,190);
   for(const [u,v,d,c] of [[x,f,l,coral],[z,g,r,blue]])s+=arrow(u,120-9*v,u,126,c,4)+text(u,100-9*v,v+' N',c)+line(u,154,u,212,c,1,'3 4')+line(u,212,240,212,c)+text((u+240)/2,233,d+' m',c);
   return result(s,f*l+' N·m '+(f*l===g*r?'=':f*l>g*r?'>':'<')+' '+g*r+' N·m',T(f*l===g*r?'平衡|つり合い|Balanced':f*l>g*r?'左端下沉|左が下がる|Left down':'右端下沉|右が下がる|Right down'));
 }
 function refraction([swap,a],_,T){
   const n=swap?1.5:1,m=swap?1:1.5,b=bend(a,n,m);
   let s=box(0,swap?0:132,480,132,'#c8e9f3','none',0)+line(0,132,480,132,teal)+line(240,3,240,260,ink,1.7,'4 5');
   s+=text(61,26,'n₁ = '+n)+text(61,236,'n₂ = '+m)+arrow(...pt(240,132,124,90+a),240,132,coral,4);
   s+=arrow(240,132,...pt(240,132,124,b===null?90-a:270+b),blue,4);
   if(a)s+=arc(240,132,42,90,90+a,coral);
   if(b)s+=arc(240,132,42,270,270+b,blue);
   s+=dot(240,132,4,ink);
   return result(s,b===null?T('全反射|全反射|Total reflection'):'θ₂ ≈ '+fmt(b,1)+'°',swap?'θc ≈ '+fmt(bend(90,1,1.5),1)+'°':'n₁ sin θ₁ = n₂ sin θ₂');
 }
 function atom([z],_,T){
   const counts=shells(z),[symbol,en,,zh,hant,,ja]=ScienceData.elements[z-1];
   let s=dot(240,132,26,ink)+text(240,132,symbol,light,22);
   counts.forEach((n,i)=>{
     const r=46+i*34,c=[teal,blue,coral][i];
     s+=dot(240,132,r,'none',rule,1.6)+each(n,j=>dot(...pt(240,132,r,90+j*360/n+i*18),7,c,light));
     s+=text(63,91+i*41,'KLM'[i]+'   '+n,c);
   });
   return result(s,'Z = '+z+' · '+T(zh+'|'+ja+'|'+en),'e⁻   '+counts.join(' · '));
 }
 function molecule([co2,rotation]){
   const a=co2?180:104.5,mid=[240,132],base=rotation+(co2?90:-90);
   const pts=[pt(...mid,93,base-a/2),pt(...mid,93,base+a/2)];
   let s=arc(...mid,41,base-a/2,base+a/2,teal);
   pts.forEach(([x,y])=>{
     for(const k of (co2?[-1,1]:[0])){
       const u=(y-mid[1])/93*k*4,v=-(x-240)/93*k*4;
       s+=line(240+u,mid[1]+v,x+u,y+v,ink,3);
     }
     s+=dot(x,y,co2?22:16,co2?coral:'#cee5ff',co2?coral:blue)+text(x,y,co2?'O':'H',co2?light:ink);
   });
   if(!co2)for(const u of [-1,1])for(const v of [-1,1])s+=dot(...pt(...mid,39,base+180+u*43+v*8),4,'#549d95');
   s+=dot(...mid,25,co2?ink:coral)+text(...mid,co2?'C':'O',light,22);
   return result(s,co2?'O=C=O':'H₂O',a+'°');
 }
 function matter([state],t){
   const bounce=(a,max)=>max-abs(a%(max*2)-max);
   let s=box(54,16,372,232,'#edf6f6',ink,12);
   s+=each(32,n=>{
     const i=n===31?11:n===11?31:n;
     const j=i%8,k=Math.floor(i/8),p=t*5+i*31;
     let x=156+24*j+sin(p)*1.2,y=162+k*24+cos(1.3*p)*1.2;
     if(state===1){
       x=117+j*35+(k%2?1:-1)*47*sin(t*.65);
       y=154+26*k+sin(p*.35)*3;
     }
     if(state===2){
       x=70+bounce((j*46+k*67)+t*(53+25*cos(i)),340);
       y=32+bounce(k*59+j*11+t*(42+31*sin(i*51)),200);
     }
     return dot(x,y,i===11?10:9,i===11?coral:teal,light);
   });
   return result(s,'N = 32');
 }
 // A constant sky keeps the stars still when the orbit model redraws.
 const stars=each(72,i=>dot((i*137+11)%480,(i*i*23+i*31+19)%264,i%5===0?1.05:.55,i%3?'#83acc4':'#ffdfa3'));
 const night=stars+each(5,i=>{
   const x=[33,162,311,447,56][i],y=[34,221,40,199,158][i];
   return path('M'+x+' '+(y-4)+'l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z','none',0,'#fcf2c7');
 });
 const sunGlow=(x,y,r)=>dot(x,y,r*1.6,'#fdac3530')+dot(x,y,r*1.25,'#ffbd4844')+dot(x,y,r,gold,'#ffda81',2);
 function solar([index,days],_,T){
   let s=night+sunGlow(240,132,15);
   const colors=['#bbc4d0','#e5b16f','#54c3dd','#f08368','#f0a970','#e4ce91','#6fd6c4','#79a2e2'];
   // Horizontal ellipse is a projection of a circular orbit.
   periods.forEach((p,i)=>{
     const r=32+i*22;
     s+='<ellipse cx="240" cy="132" rx="'+r+'" ry="'+r*.62+'" fill="none" stroke="'+(i===index?'#a1c9dc':'#41607d')+'" stroke-width="'+(i===index?2:1)+'"/>';
   });
   periods.forEach((p,i)=>{
     const r=32+i*22,a=2*Math.PI*days/p,x=240+r*cos(a),y=132-.62*r*sin(a);
     if(i===index)s+=dot(x,y,11,'none','#ffdc78',2);
     s+=dot(x,y,[4,5,6,5,9,8,6,6][i],colors[i],'#0e2036',1);
     if(i===5)s+='<ellipse cx="'+x+'" cy="'+y+'" rx="12" ry="3" fill="none" stroke="#fff1cc" transform="rotate(-21 '+x+' '+y+')"/>';
   });
   return result(s,T(planets[index])+' · '+T('周期|周期|Period')+' '+periods[index]+' d',T('公转圈数|公転回数|Orbits')+' ≈ '+fmt(days/periods[index],3));
 }
 function moon([i],_,T){
   const a=i*45,[x,y]=pt(139,132,88,a);
   let s=night+each(5,j=>arrow(268,52+j*40,247,52+j*40,'#ffcf77',2));
   s+=dot(139,132,88,'none','#789ab6',1)+each(8,k=>dot(...pt(139,132,88,k*45),3,'#86a9c3'));
   s+=line(139,132,x,y,'#c9e3f3',1,'3 4')+dot(139,132,25,'#67b3d229')+dot(x,y,18,'none','#ffda8d',1);
   for(const [u,v,r,c] of [[139,132,20,'#57b7cc'],[x,y,15,gold]]){
     s+=dot(u,v,r,'#33496c','#bddbef',1)+path('M'+u+','+(v-r)+' a'+r+','+r+' 0 0 1 0,'+(2*r)+'Z',c,1,c);
   }
   s+=path('M140 114l7 4 2 5-6 4 4 6 8-1-4 8-6 7-2-9-4-3Z','none',0,'#ace2bd');
   s+=line(282,24,282,240,'#66869e',1)+dot(378,132,82,'#bcd6f00c')+dot(378,132,72,'#304366','#7393af',1);
   if(i){
     const R=72,pts=[];
     for(let k=0;k<=180;k+=2)pts.push([378+R*sin(k*rad),132-R*cos(k*rad)]);
     for(let k=180;k>=0;k-=2)pts.push([378+R*sin(k*rad)*cos(a*rad),132-R*cos(k*rad)]);
     if(i>4)pts.forEach(p=>p[0]=756-p[0]);
     s+=join(pts,'none',0,'#ffe1a0');
   }
   for(const [cx,cy,r] of [[347,105,16],[336,125,8],[381,91,11],[410,112,14],[406,140,6],[365,169,10],[351,162,4],[423,162,5],[390,179,4]]){
     s+=dot(cx,cy,r,'#17254524')+arc(cx,cy,r,212,310,'#fff4c324');
   }
   return result(s,T(phases[i]),T('左图为轨道位置，右图为地球所见|左は位置、右は地球からの姿|Orbit on left · Earth view on right'));
 }
 function seasons([i,tilted],_,T){
   // Looking across the incoming rays. At equinox the axis is tipped out of the page.
   const a=tilted?[0,23.4,0,-23.4][i]:0,x=294,y=132;
   let s=night+sunGlow(-32,132,91)+each(5,j=>arrow(77,46+j*43,167,46+j*43,'#ffd585'));
   s+=dot(x,y,96,'#8abbfa20')+dot(x,y,91,'#365779','#94cde1',1)+path('M294,41 a91,91 0 0 0 0,182 Z','#8dd8d1',1,'#8dd8d1');
   s+='<g transform="rotate('+(-a)+' 294 132)" fill="none" stroke="#20324848" stroke-width="1.5">'+
      '<ellipse cx="294" cy="132" rx="51" ry="91"/><path d="M215 87h158M215 177h158"/></g>';
   s+=line(x,17,x,247,rule,1,'5 5')+line(...pt(x,y,91,a),...pt(x,y,91,a+180),light,3,'5 4');
   s+=line(...pt(x,y,107,90+a),...pt(x,y,107,270+a),'#ec6746',3);
   s+=text(...pt(x,y,119,90+a),'N',light,18)+text(...pt(x,y,119,270+a),'S',light,18);
   return result(s,T(!tilted?'无季节性倾斜|傾きなし|No tilt':a>0?'北半球夏季 · 南半球冬季|北は夏・南は冬|North summer · South winter':a<0?'北半球冬季 · 南半球夏季|北は冬・南は夏|North winter · South summer':'太阳直射赤道|赤道に垂直な日差し|Sun overhead at equator'));
 }
 const renderers=[triangle,quadratic,trig,fall,lever,refraction,atom,molecule,matter,solar,moon,seasons];
 return {controls,renderers,fallTime,bend,shells,periods,phases};
})();
if(typeof module!=='undefined')module.exports=LabModels;
