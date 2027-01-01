// Share the hero calendar with the reading pages before CSS starts a background request.
const japanSolarDate=(()=>{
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
 return function(date){
  const timeZone='Asia/Tokyo';
  const parts=new Intl.DateTimeFormat('en',{timeZone,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date);
  const value=key=>Number(parts.find(p=>p.type===key).value);
  const m=value('month'),d=value('day'),year=value('year'),schedule=days[year];
  const term=schedule?schedule.findIndex((day,i)=>(i>>1)===m-1&&day===d):-1;
  // Change seasons on 立春, 立夏, 立秋 and 立冬, including the first day.
  const season=schedule?[2,8,14,20].filter(i=>m>1+(i>>1)||m===1+(i>>1)&&d>=schedule[i]).length-1:Math.floor(((m+9)%12)/3);
  return {m,d,year,term,season:season<0?3:season};
 };
})();

/* Read appearance before first paint, without touching existing personal data. */
(()=>{if(typeof document==='undefined')return;const keys=['washi','editorial','frost','aurora','seiran','aero'];let value='washi';try{const saved=localStorage.getItem('lifestart-theme-v1');if(keys.includes(saved))value=saved;else if(saved)localStorage.setItem('lifestart-theme-v1',value);}catch{}document.documentElement.dataset.theme=value;
if(value==='washi'){
 const seasons=['spring','summer','autumn','winter'];
 let prefs;
 try{prefs=JSON.parse(localStorage.getItem('lifestart-appearance-v1'))}catch{}
 const now=new Date(),hour=(now.getUTCHours()+9)%24;
 const season=seasons.includes(prefs?.season)?prefs.season:seasons[japanSolarDate(now).season];
 document.documentElement.dataset.washiSeason=season;
 if(document.currentScript?.hasAttribute('data-preload-hero')&&(!location.hash||location.hash==='#home')){
  const light=['day','night'].includes(prefs?.light)?prefs.light:(hour>=6&&hour<18?'day':'night');
  const link=document.createElement('link');
  link.rel='preload';link.as='image';link.fetchPriority='high';
  link.href=washiImageURL(season,light);
  document.head.append(link);
 }
}
if(value==='aero'){
 let period;
 try{period=JSON.parse(localStorage.getItem('lifestart-aero-v1'))?.period;}catch{}
 const hour=(new Date().getUTCHours()+9)%24;
 document.documentElement.dataset.aeroTime=['day','night','dawn','dusk'].includes(period)?period:
  hour<5?'night':hour<8?'dawn':hour<17?'day':hour<19?'dusk':'night';
}
let palette='auto';try{const saved=localStorage.getItem('lifestart-palette-v1');if(['auto','indigo','jade','rose','amber','violet','slate'].includes(saved))palette=saved;}catch{}document.documentElement.dataset.palette=palette;})();

function washiImageURL(season,light){
 const sheet=light==='night'?(['spring','summer'].includes(season)?'moon-spring':'moon-autumn'):'sun-'+season;
 return 'assets/folio/'+sheet+'.webp';
}
