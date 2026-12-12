const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const init=read('theme-init.js'),css=read('v16.css'),index=read('index.html');
for(const [saved,want] of [[null,'editorial'],['washi','washi'],['editorial','editorial'],['liquid','liquid'],['frost','frost'],['aurora','aurora'],['modern','modern'],['seiran','seiran'],['unknown','editorial']]){const doc={documentElement:{dataset:{}}};vm.runInNewContext(init,{document:doc,localStorage:{getItem:()=>saved}});assert.equal(doc.documentElement.dataset.theme,want);}
const doc={documentElement:{dataset:{}}};vm.runInNewContext(init,{document:doc,localStorage:{getItem(){throw Error('blocked');}}});assert.equal(doc.documentElement.dataset.theme,'editorial');
for(const theme of ['editorial','liquid','frost','aurora','modern'])assert.ok(css.includes(`data-theme=${theme}`));
assert.ok(read('v2000.css').includes('data-theme=seiran'));for(const file of ['v2000.css','v2000.js','v16.css','v16-legacy.css','theme-init.js','v16.js'])assert.ok(index.includes(file));assert.ok(index.indexOf('theme-init.js')<index.indexOf('style.css'));assert.ok(!read('design2.js').includes('当前以留学生为中心'));assert.ok(index.includes('v1.20.1'));assert.ok(fs.existsSync('assets/washi-landscape.svg'));console.log('v1.6: seven themes, invalid preference fallback, blocked storage, loading order and current homepage copy passed.');

for(const [saved,want] of [['jade','jade'],['violet','violet'],['bad','auto'],[null,'auto']]){const d={documentElement:{dataset:{}}};vm.runInNewContext(init,{document:d,localStorage:{getItem:k=>k==='lifestart-palette-v1'?saved:'modern'}});assert.equal(d.documentElement.dataset.palette,want);assert.equal(d.documentElement.dataset.theme,'modern');}
