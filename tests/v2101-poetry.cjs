const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('v2100-poems.js','utf8'),c);
const p=vm.runInContext('V2100_POEMS',c),lit=vm.runInContext('V2100_LITERATURE',c),all=[...p,...lit];
assert.equal(p.length,157);assert.equal(all.length,258);assert.equal(new Set(all.map(x=>x.id)).size,all.length);
for(const [stage,count] of [['primary',75],['middle',40],['senior',40]]){const rows=p.filter(x=>x.cn===stage);assert.equal(rows.length,count);assert.equal(new Set(rows.map(x=>x.curriculumOrder)).size,count);}
assert.equal(p.filter(x=>x.cn==='senior'&&x.level==='study').length,40);
assert.equal(p.filter(x=>x.cn==='primary'&&x.level==='study').length,75);
assert.equal(p.filter(x=>x.cn==='middle'&&x.level==='study').length,20);
for(const id of ['snipe-clam','souseki','danchou'])assert(lit.some(x=>x.id===id&&x.level==='study'&&x.jpSources.length));
assert.equal(lit.filter(x=>x.cn==='middle'&&x.kind==='prose').length,22);
assert.equal(lit.filter(x=>x.cn==='senior'&&x.kind==='prose').length,37);
assert.equal(lit.filter(x=>!x.cn&&x.kind==='poetry').length,23);
assert.equal(all.filter(x=>x.level==='study').length,153);assert.equal(all.filter(x=>x.level==='index').length,0);
assert.equal(all.filter(x=>x.jp).length,21);assert.equal(all.filter(x=>x.cn&&x.jp).length,11);
for(const x of all){
 assert(x.z&&x.t&&x.j&&x.author&&x.period,x.id);assert.equal(Boolean(x.jp),Boolean(x.jpSources.length),x.id);
 assert(x.original.length,x.id);assert.equal(x.original.length,x.traditional.length,x.id);
 if(x.level==='study'){
  assert([x.kun,x.pinyin,x.translation,x.translationRuby,x.meaning].every(a=>a.length===x.original.length&&a.every(s=>s.trim())),x.id);
  assert(x.translationRuby.every((s,i)=>s.replace(/\[[^\]]+\]/g,'')===x.translation[i]),x.id);
  assert(x.original.every((s,i)=>(s.match(/\p{Script=Han}/gu)||[]).length===x.pinyin[i].trim().split(/\s+/).length),x.id);
 }else{assert.equal(x.level,'text',x.id);assert([x.kun,x.pinyin,x.translation,x.meaning].every(a=>a.length===0),x.id);}
}
assert.equal(lit.filter(x=>x.jp&&x.kind==='prose'&&x.level==='study').length,8);
assert(lit.find(x=>x.z.startsWith('逍遥游')).original.join('').includes('魏王贻我大瓠之种'));
console.log('v1.21.4: 258 unique texts, 153 aligned study editions, 21 Japanese-source records, no index-only entries.');
