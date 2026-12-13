const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('v2100-poems.js','utf8'),c);
const p=vm.runInContext('V2100_POEMS',c);
assert.equal(p.length,157);assert.equal(new Set(p.map(x=>x.id)).size,157);
for(const [stage,count] of [['primary',75],['middle',40],['senior',40]]){const rows=p.filter(x=>x.cn===stage);assert.equal(rows.length,count);assert.equal(new Set(rows.map(x=>x.curriculumOrder)).size,count);}
assert.equal(p.filter(x=>x.original.length).length,157);assert.equal(p.filter(x=>x.level==='study').length,76);assert.equal(p.filter(x=>x.cn==='senior'&&x.level==='study').length,40);assert.equal(p.filter(x=>x.level==='index').length,0);assert.equal(p.filter(x=>x.jp).length,13);assert.equal(p.filter(x=>x.cn&&x.jp).length,11);
assert(p.filter(x=>x.cn==='primary'||x.cn==='middle').every(x=>x.original.length));
for(const x of p){assert.equal(x.original.length,x.traditional.length,x.id);assert(x.original.every((s,i)=>[...s].length===[...x.traditional[i]].length),x.id);assert(x.z&&x.t&&x.j&&x.author&&x.period,x.id);assert.equal(Boolean(x.jp),Boolean(x.jpSources.length),x.id);
 if(x.level==='study'){assert(x.translationRuby.length===x.translation.length&&x.translationRuby.every((s,i)=>s.replace(/\[[^\]]+\]/g,'')===x.translation[i]),x.id);assert(x.kun.length&&x.pinyin.length&&x.translation.length&&x.meaning.length,x.id);assert([x.kun,x.pinyin,x.translation,x.meaning].every(a=>a.length===x.original.length),x.id);assert(x.original.every((s,i)=>[...s].length===x.pinyin[i].trim().split(/\s+/).length),x.id);}
 else{assert([x.kun,x.pinyin,x.translation,x.meaning].every(a=>a.length===0),x.id);}
 if(x.level==='index')assert.equal(x.original.length,0,x.id);else assert(x.original.length,x.id);
}
for(const id of ['spring-dawn','quiet-night','stork-tower','river-snow','spring-view','youzhou','climbing','bamboo'])assert(p.some(x=>x.id===id&&x.level==='study'));
console.log('v1.21.1 poetry catalog: 157 unique IDs; 155 curriculum records; 157 originals; aligned bilingual records; 13 Japanese sourced entries.');

const lit=vm.runInContext('V2100_LITERATURE',c);const all=[...p,...lit];
assert.equal(all.length,250);assert.equal(new Set(all.map(x=>x.id)).size,250);
assert.equal(lit.filter(x=>x.cn==='middle'&&x.kind==='prose').length,22);
assert.equal(lit.filter(x=>x.cn==='senior'&&x.kind==='prose').length,37);
assert.equal(lit.filter(x=>!x.cn&&x.kind==='poetry').length,23);
for(const x of lit){assert(x.z&&x.t&&x.author&&x.period);assert.equal(x.original.length,x.traditional.length,x.id);assert.equal(x.level,x.original.length?'text':'index',x.id);}
assert(lit.filter(x=>x.cn==='middle').every(x=>x.original.length));
assert.equal(lit.filter(x=>x.level==='index').length,24);
console.log('Extended literature: 250 total records; curriculum prose and extra classics.');
