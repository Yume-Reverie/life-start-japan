const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const init=read('theme-init.js'),css=read('v16.css'),index=read('index.html');
for(const [hash,theme,season,light,expected,app=true] of [
  ['','washi','spring','day','sun-spring'], ['#home','washi','winter','night','moon-autumn'],
  ['','washi','winter','night',null,false],
  ['#tools-wifi','washi','summer','day',null], ['#home','editorial','winter','day',null]
]){
  const links=[];
  const document={currentScript:{hasAttribute:k=>app&&k==='data-preload-hero'},documentElement:{dataset:{}},head:{append:link=>links.push(link)},createElement:tag=>({tag})};
  const prefs={'lifestart-theme-v1':theme,'lifestart-appearance-v1':JSON.stringify({season,light})};
  vm.runInNewContext(init,{document,location:{hash},localStorage:{getItem:key=>prefs[key]??null}});
  assert.deepEqual(links,expected?[{tag:'link',rel:'preload',as:'image',fetchPriority:'high',href:'assets/folio/'+expected+'.webp'}]:[]);
}
for(const [saved,want] of [[null,'washi'],['washi','washi'],['editorial','editorial'],['liquid','washi'],['frost','frost'],['aurora','aurora'],['modern','washi'],['seiran','seiran'],['aero','aero'],['unknown','washi']]){const doc={documentElement:{dataset:{}}};vm.runInNewContext(init,{document:doc,localStorage:{getItem:()=>saved}});assert.equal(doc.documentElement.dataset.theme,want);}
const doc={documentElement:{dataset:{}}};vm.runInNewContext(init,{document:doc,localStorage:{getItem(){throw Error('blocked');}}});assert.equal(doc.documentElement.dataset.theme,'washi');
for(const theme of ['editorial','frost','aurora','seiran'])assert.ok(css.includes(`data-theme=${theme}`));
assert.ok(read('v2000.css').includes('data-theme=seiran'));for(const file of ['v2000.css','v2000.js','v16.css','v16-legacy.css','theme-init.js','v16.js','aero.css','aero.js'])assert.ok(index.includes(file));assert.ok(index.indexOf('theme-init.js')<index.indexOf('style.css'));assert.ok(!read('design2.js').includes('当前以留学生为中心'));assert.ok(index.includes('v'+JSON.parse(read('version.json')).version));assert.ok(fs.existsSync('assets/washi-landscape.svg'));console.log('v1.6: six themes, invalid preference fallback, blocked storage, loading order and current homepage copy passed.');

for(const [saved,want] of [['jade','jade'],['violet','violet'],['bad','auto'],[null,'auto']]){const d={documentElement:{dataset:{}}};vm.runInNewContext(init,{document:d,localStorage:{getItem:k=>k==='lifestart-palette-v1'?saved:'seiran'}});assert.equal(d.documentElement.dataset.palette,want);assert.equal(d.documentElement.dataset.theme,'seiran');}
