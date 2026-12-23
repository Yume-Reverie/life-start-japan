'use strict';
const FlowerIntro=(()=>{
  const key='lsj-flower-intro',month=30*86400000;
  const label=()=>v26L('重播花雨开屏|花のオープニングを再生|Replay floral welcome|꽃 오프닝 다시 보기|Xem lại màn hoa|ပန်းအဖွင့် ပြန်ကြည့်ရန်');
  function blossom(pair){
    const c=document.createElement('canvas');c.width=c.height=96;
    const g=c.getContext('2d');g.translate(48,48);
    const grad=g.createLinearGradient(0,0,0,-45);
    grad.addColorStop(0,pair[0]);grad.addColorStop(1,pair[1]);
    for(let i=0;i<5;i++){
      g.rotate(2*Math.PI/5);g.fillStyle=grad;
      g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-18,-9,-22,-48,-4,-44);
      g.lineTo(0,-39);g.lineTo(4,-44);g.bezierCurveTo(22,-48,18,-9,0,0);g.fill();
      g.strokeStyle='#ffffff38';g.beginPath();g.moveTo(0,-5);g.lineTo(-3,-32);g.stroke();
    }
    for(let i=0;i<14;i++){
      g.rotate(2.4);g.fillStyle='#ffe4a9';g.beginPath();g.arc(0,-4-i%7,1.1,0,7);g.fill();
    }
    return c;
  }
  function scene(layer,canvas){
    const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,1.6,1800/Math.max(w,h));
    function setup(c){c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.scale(d,d);return g;}
    const bg=setup(layer),fx=setup(canvas),rnd=Math.random,size=Math.min(w*.09,h*.072,68);
    const flowers=[['#17244d','#526fb3'],['#10295c','#749fe8'],['#36498b','#adc7ff'],['#223965','#667fca'],['#5169ad','#f2f4ff']].map(blossom);
    function draw(g,f,x,y,r,a,s,o){
      g.save();g.globalAlpha=o;g.translate(x,y);g.rotate(a);g.scale(1,s);g.drawImage(f,-r/2,-r/2,r,r);g.restore();
    }
    const count=Math.min(4500,Math.floor(w*h/(size*size)*6));
    for(let i=0;i<count;i++){
      const x=rnd()*w,p=rnd(),y=(1-p**1.4)*h*(.47+.06*Math.sin(8*x/w)+.05*Math.sin(17*x/w));
      const r=size*(.26+.62*rnd())*(.6+p*.58);
      draw(bg,flowers[rnd()<.055?4:Math.floor(rnd()*4)],x,y,r,rnd()*6,.55+rnd()*.45,.17+.8*p);
    }
    for(let i=0;i<900;i++){
      bg.fillStyle=rnd()<.3?'#fff2b6aa':'#aecfff77';bg.fillRect(rnd()*w,rnd()*h,rnd()*1.6,1.2);
    }
    const particles=Array.from({length:w<620?65:135},()=>({x:rnd()*w,y:rnd()*h,s:rnd(),a:rnd()*6}));
    return secs=>{
      fx.clearRect(0,0,w,h);
      for(const {x,y,s,a} of particles){
        const z=a+secs*(.45+s),cx=x+Math.sin(z)*18,cy=(y+secs*(10+30*s))%(h+size)-size/2;
        const alpha=Math.abs(cx/w-.5)<.29&&cy/h>.57?.24:.85;
        draw(fx,flowers[Math.floor(a*.82)],cx,cy,size*(.14+s*.82),z,.7+.28*Math.sin(z*2),alpha*(1-cy/h*.67));
        const b=.5+.5*Math.sin(3*z);
        fx.fillStyle='rgba(255,239,203,'+b+')';fx.shadowColor='#ffdfae';fx.shadowBlur=5;
        fx.beginPath();fx.arc(w-x,y,1.7*b,0,7);fx.fill();fx.shadowBlur=0;
      }
    };
  }
  function play(manual=false){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(document.getElementById('flower-intro'))return;
    if(!manual){
      if(reduced||navigator.connection?.saveData||document.hidden||page!=='home'||(location.hash&&location.hash!=='#home')||
         performance.getEntriesByType('navigation')[0]?.type!=='navigate'||scrollY>0||document.activeElement!==document.body)return;
      try{if(Date.now()-Number(localStorage.getItem(key))<month)return;}catch{return;}
    }
    const sheet=el('dialog'),bg=el('canvas'),sky=el('canvas');
    sheet.id='flower-intro';sheet.setAttribute('aria-label','LifeStart Japan');
    const skip=v15Btn(v26L('跳过|スキップ|Skip|건너뛰기|Bỏ qua|ကျော်ရန်')+'  ×',null);
    const brand=el('strong','','LifeStart Japan');
    sheet.append(bg,sky,brand,skip);
    let frame,timer;
    function outside(e){if(!sheet.contains(e.target))close();}
    function close(){
      cancelAnimationFrame(frame);clearTimeout(timer);
      for(const e of ['hashchange','pagehide','wheel','resize'])window.removeEventListener(e,close);
      document.removeEventListener('visibilitychange',close);
      document.removeEventListener('change',close,true);
      document.removeEventListener('keydown',close,true);
      document.removeEventListener('focusin',outside,true);
      sheet.close();sheet.remove();
    }
    try{
      const animate=scene(bg,sky);animate(0);
      if(!manual)localStorage.setItem(key,String(Date.now()));
      document.body.append(sheet);
      // A passive welcome must not trap keyboard focus or block the page's commands.
      sheet.open=true;
      document.addEventListener('keydown',close,true);
      document.addEventListener('change',close,true);
      document.addEventListener('focusin',outside,true);
      sheet.onclick=close;sheet.oncancel=close;
      for(const e of ['hashchange','pagehide','wheel','resize'])window.addEventListener(e,close,{passive:true});
      document.addEventListener('visibilitychange',close);
      timer=setTimeout(close,2500);
      const start=performance.now();
      function tick(now){animate((now-start)/1000);frame=requestAnimationFrame(tick);}
      if(!reduced)frame=requestAnimationFrame(tick);
    }catch{if(sheet.isConnected)close();}
  }
  if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>play(),{once:true});
  return {label,play};
})();
