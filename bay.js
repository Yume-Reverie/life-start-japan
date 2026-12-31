// Landscape and overlay use the same 1536 × 1024 coordinates.
function createBay(host){
  function layer(name,w=1536,h=512){
    const node=document.createElement('canvas');
    node.className=name;
    node.width=w;node.height=h;
    host.append(node);
    return node.getContext('2d');
  }
  const c=layer('bay-water',1536,432), stars=layer('bay-sky');
  // A 32-unit strip can update at display cadence without repainting the bay.
  const railTop=534, tunnel=181, station=1304;
  const track=layer('bay-rail',3072,64);
  if(!c||!stars||!track)return ()=>{};
  const car=document.createElement('canvas');
  car.width=520;car.height=56;
  const ink=car.getContext('2d');
  if(!ink)return ()=>{};
  let selected,t=0,light=0;
  const {sin,cos,PI,min,max,abs}=Math,TAU=PI*2
  let seed=998
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  const flicker=Array.from({length:120},()=>[rand()*1536,rand(),rand()*6.28,rand()])
  function brushes(c){
   const paths=new Map();
   function path(p){
    if(!paths.has(p))paths.set(p,new Path2D(p));
    return paths.get(p);
   }
  function fill(p,col){c.fillStyle=col;c.fill(path(p))}
  function line(p,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke(path(p))}
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function grad(y1,y2,...colors){
   const g=c.createLinearGradient(0,y1,0,y2);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
  }
  function dot(x,y,r,col,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);c.fillStyle=col;c.fill()}
  function glow(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');dot(x,y,r,g)
  }
   return {fill,line,rect,grad,dot,glow,path};
  }
  const {fill,line,rect,grad,dot,glow,path}=brushes(c);
  const sprite=brushes(ink);
  function rollingStock(){
   const c=ink,{fill,line,rect,grad,dot,glow}=sprite;
   c.setTransform(2,0,0,2,260,48);
   c.clearRect(-130,-24,260,28);
   const shell=grad(-18,0,'#eefaff','#fff','#f6fcff','#bed7e2','#f2fcff','#7f99a8')
   const glass=grad(-15,-6,'#102939','#235371','#4083a4','#174966')
   const paint='M-121 -4Q-118 -8 -111 -13Q-106 -17 -96 -17H96Q106 -17 111 -13Q118 -8 121 -4L118 -2H-118Z'
   rect(-111,-2,222,1.65,'#1e3441')
   for(const x of [-90,-53,-23,23,53,90]){rect(x-6,-3,12,2.9,'#172f3f');dot(x-4,-1.4,1.4,'#172530');dot(x+4,-1.4,1.4,'#172530')}
   fill(paint,shell)
   c.save();c.globalAlpha=light*.84;fill(paint,'#264162');c.restore()
   for (const mid of [-75,0,75]){

    rect(mid-29,-17.9,16,1,'#9cbcca')
    rect(mid-7,-17.9,23,.8,'#a7bbc1')
    for(const j of [-1,1]){
     if(mid*j>0)continue
     rect(mid+j*29-4,-15,8.1,12,'#50627384')
     rect(mid+j*29-3.5,-14.7,7,11.4,light>.5?'#496378':'#cbdfe7')
     rect(mid+j*29-2.8,-13,5.6,5.8,glass)
     rect(mid+j*29-.25,-14,.5,11,'#324a5c')
    }
    for(let k=-2;k<=2;k++){
     const x=mid+k*9.5
     rect(x-4.2,-13.6,8.4,6.1,glass)
     c.save();c.globalAlpha=light;rect(x-4,-13.4,8,5.65,grad(-14,-7,'#dd9043','#ffefa1','#ffce80','#c07531'));c.restore()
     rect(x+1.5,-13.3,.7,5.6,'#ffffff57')
    }
   }
   for(const sign of [-1,1]){
    c.save();c.scale(sign,1)
    fill('M101 -14Q110 -14 117 -6L103 -7Z',glass)
    rect(36,-16,2.8,14,'#1a3646');rect(36.4,-15,.55,12,'#7093a7')
    line('M0 -5.5H98L116 -4.6','#007689',1.65)
    line('M0 -4.3H100L116 -3.8','#5bd3d8',.63)
    dot(117,-5.5,1.6,sign===1?'#fffdec':'#da553e',1)
    c.globalAlpha=light;glow(117,-5.5,sign===1?10:5,sign===1?'#ffe693':'#df3535')
    c.restore()
   }
   line('M-111 -13Q-102 -17 -94 -17H94Q102 -17 111 -13','#fffefaab',.8)
  }
  function trainPosition(second){
   // 14 s per run including four seconds of braking, three seconds at the platform.
   const phase=(second+6.5)%32
   const u=max(0,min(14,phase,31-phase))
   const progress=u<10?u:12-(14-u)**2/8
   return {x:74+1120*progress/12,dir:phase<15.5?1:-1}
  }
  // The near jamb is x=181, the far lip x=220 in all four backgrounds.
  // Darken the paint inside the arch. Only stone and platform posts hide it.
  const shade=track.createLinearGradient(tunnel*2,0,220*2,0);
  shade.addColorStop(0,'rgba(5,12,22,.83)');
  shade.addColorStop(.5,'rgba(7,16,28,.38)');
  shade.addColorStop(1,'rgba(8,17,28,0)');
  const foreground=document.createElement('canvas');
  foreground.width=track.canvas.width;foreground.height=track.canvas.height;
  const railings=foreground.getContext('2d');
  railings.setTransform(2,0,0,2,0,-railTop*2);
  const bar=brushes(railings).rect;
  bar(1092,537,215,26,'#0006');
  for(const column of [1118,1173,1229,1285])bar(column-2,537,4,26,'#000');
  for(let x=1093;x<1300;x+=11)bar(x,537,1,26,'#0009');
  bar(1092,555,214,8,'#0005');
  bar(228,557,862,1,'#0008');
  for(let x=238;x<1090;x+=12)bar(x,558,.9,5,'#0005');
  let lastX,lastDirection;
  function rail(){
   const {x,dir}=trainPosition(t);
   if(x===lastX&&dir===lastDirection)return;
   lastX=x;lastDirection=dir;
   track.clearRect(0,0,3072,64);
   if(x+105<tunnel)return;
   track.save();
   track.beginPath();
   track.rect(tunnel*2,0,(station-tunnel)*2,64);
   track.clip();
   track.save();
   track.translate(x*2,(562.7-railTop)*2);
   track.scale(dir*.804,.88);
   track.drawImage(car,-260,-48);
   track.restore();
   if(x<325){
    track.globalCompositeOperation='source-atop';
    track.fillStyle=shade;
    track.fillRect(tunnel*2,0,(220-tunnel)*2,64);
   }
   track.globalCompositeOperation='destination-out';
   track.drawImage(foreground,0,0);
   track.restore();
  }
  function boat(){
   const a=.24*t+.36, x=845+188*sin(a*.32),y=732+10*sin(a*.32+.7)+1.6*sin(t*1.94)+.65*sin(t*3.12)
   const yaw=cos(a*.32), lean=sin(t*1.94+.9)*.026+.013*sin(t*1.17)
   c.save();c.translate(x,y);c.scale(.89+.025*sin(a),.89+.025*sin(a))
   for(let j=0;j<56;j++){
    let yy=j*1.85, k=1-j/62
    c.globalAlpha=.38*k
    rect(-35*k+6*sin(j*2+t*1.7)+3*cos(j*3-t),yy,65*k*(.74+.26*cos(j*7+t)),1.4,light>.5?'#ffdfa8':'#ebfdff')
   }
   c.globalAlpha=1
   dot(0,0,48,'#0a374d62',2.3)
   c.scale(yaw<0?-1:1,1)
   for(let j=0;j<105;j++){
    const q=(j/105+t*.135)%1
    c.globalAlpha=(1-q)*.64
    rect(-30-q*160*abs(yaw),.2+q*(6*sin(98*j)+3*sin(q*11+t)),1+q*7,1.2,'#efffff')
   }
   c.globalAlpha=1;c.rotate(lean);c.scale(.34+.66*abs(yaw),1)
   const sail='M5 -106Q-15 -65 -42 -19Q-20 -17 4 -18Z M9 -99Q14 -57 44 -17Q27 -21 9 -16Z'
   fill(sail,grad(-105,-14,'#effcff','#eaf1fc','#b5d3df','#fffdf6'))
   fill('M4 -97L-6 -21L3 -19Z M12 -76Q15 -38 36 -21L11 -22Z','#ffffff92')
   for(let j=1;j<5;j++)line('M3 '+(-100+j*16)+' l'+(-j*8.5)+' 1','#60728455',.6)
   c.save();c.globalAlpha=light*.63;fill(sail,'#142753');c.restore()
   line('M6 -109V-6M-40 -18H5M7 -106L48 -10M4 -104L-46 -11','#5b6e78',1)
   fill('M-50 -10Q3 -6 51 -12L38 -2Q0 3 -43 -2Z',grad(-10,0,'#fff','#b2c9d7','#23536b'))
   fill('M-25 -9L-18 -14H7L19 -9Z','#fff');rect(-17,-13,23,3,'#334959')
   line('M-48 -10Q0 -6 49 -12','#aa6740',1.4)
   c.globalAlpha=light;glow(1,-11,12,'#ffc270');dot(6,-108,1,'#ffecd7')
   c.restore()
  }
  function fish(i){
   const phase=t*.097-.68-i*.31, side=cos(phase)
   const beat=t*(4.8+i*.5)+i*2
   const x=746+281*sin(phase)+9*sin(beat*.36),y=872-i*46+25*sin(phase*2.4+i)+4*sin(beat*.47)
   c.save();c.translate(x,y);c.scale((i?.81:1.13)*(side<0?-1:1),i?.81:1.05)
   c.globalAlpha=.81-light*.54
   c.rotate(.09*sin(beat*.4)+.06*cos(phase*2))
   c.scale(.18+.82*abs(side),1)
   c.save();c.translate(-20,0);c.scale(.8+.27*cos(beat),1);c.rotate(sin(beat)*.19)
   fill('M0 -3Q-11 -4 -21 -12Q-17 -1 -21 11Q-12 5 0 3Z',grad(-10,9,'#fff8a2','#f2c932','#b0a228'));c.restore()
   fill('M12 -14Q-4 -32 -45 -32Q-13 -29 -10 -11L-20 4Q-22 14 -28 20Q-6 20 11 10Z',grad(-32,20,'#eefbff','#adc1c6','#e9d038','#0d685e'))
   const body='M-23 -4Q-15 -22 -2 -20Q12 -19 26 0L32 5Q30 8 22 7Q-3 25 -23 4Z'
   fill(body,grad(-20,18,'#e7fffc','#f9fff1','#b2dfe0','#398288'))
   c.save();c.clip(path(body))
   fill('M-14 -21Q-4 -7 -20 16L-9 20Q9 -4 -7 -22ZM2 -22Q18 -2 -2 20L11 19Q23 8 13 -19Z M21 -6L24 11L29 8L26 -4Z',grad(-18,15,'#52686e','#0b2a40','#07415b'))
   fill('M-22 -1Q-8 -7 12 -1Q2 0 -1 2Z','#ffffff5c')
   c.restore()
   dot(20,0,2.5,'#d7cf7b');dot(20,0,1.8,'#0c2731');dot(20.5,-.7,.65,'white')
   c.rotate(.28*sin(beat));fill('M6 0Q-5 -2 -11 6Q-3 10 6 0','#aacdcfb0')
   c.restore()
  }
  function glints(){
   for (const [x,r,q,k] of flicker){
    if(x<220 || x>1390)continue
    const f=max(0,sin(q+t*(.64+k*.94)))**5
    if(f<.05)continue
    c.globalAlpha=f*(.18+k*.45)*(1-light*.4)
    rect(x+2*sin(t+q),610+r*166,1+k*5,.7+k,'#fffdef')
    if(k>.84)rect(x+2*sin(t+q)+2,608+r*166,.9,5,'white')
   }
   c.globalAlpha=1
   for(let j=0;j<6;j++){
    const u=(t*.09+j*.177)%1,x=586+j*12+sin(t*1.8+j)*4,y=964-u*135
    c.globalAlpha=.42*sin(u*PI)*(1-light*.7)
    c.beginPath();c.arc(x,y,1.8+j*.5,0,TAU);c.lineWidth=1;c.strokeStyle='#efffff';c.stroke()
    dot(x-1,y-1,.95,'white')
   }
   c.globalAlpha=1
  }
  function water(){
   c.setTransform(1,0,0,1,0,-592);c.clearRect(0,592,1536,432);
   boat();fish(0);fish(1);glints();
  }
  function sky(){
   stars.clearRect(0,0,1536,512);
   if(selected!==3)return;
   stars.fillStyle='#e3f8ff';
   for(const [x,r,q,k] of flicker){
    stars.globalAlpha=.22*(1+sin(t*k+q));
    stars.fillRect(x,r*380,.6+k,.6+k);
   }
   stars.globalAlpha=1;
  }
  let request=0,previous=0,waterTick=-1,skyTick=-1;
  function frame(now){
    if(!host.isConnected)return;
    t+=max(0,min(.1,(now-previous)/1000));
    previous=now;
    rail();
    // Quantize elapsed time, not frame intervals. Keep the slower layers in phase.
    const surface=Math.floor(t*30),night=Math.floor(t*12);
    if(surface!==waterTick){waterTick=surface;water()}
    if(selected===3&&night!==skyTick){skyTick=night;sky()}
    request=requestAnimationFrame(frame);
  }
  return function sync(time,run,seconds){
    cancelAnimationFrame(request);
    const next=['dawn','day','dusk','night'].indexOf(time);
    const changed=next!==selected;
    if(changed){
      selected=next;
      light=[.25,0,.7,1][selected]??0;
      rollingStock();
      lastX=undefined;
    }
    if(Number.isFinite(seconds))t=seconds;
    if(changed||Number.isFinite(seconds)){rail();water();sky()}
    previous=performance.now();
    if(run)request=requestAnimationFrame(frame);
  };
}
