const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('v2100-poems.js','utf8'),c);
const p=vm.runInContext('V2100_POEMS',c),lit=vm.runInContext('V2100_LITERATURE',c),all=[...p,...lit];
assert.equal(p.length,157);assert.equal(all.length,258);assert.equal(new Set(all.map(x=>x.id)).size,all.length);
for(const [stage,count] of [['primary',75],['middle',40],['senior',40]]){const rows=p.filter(x=>x.cn===stage);assert.equal(rows.length,count);assert.equal(new Set(rows.map(x=>x.curriculumOrder)).size,count);}
assert.equal(p.filter(x=>x.cn==='senior'&&x.level==='study').length,40);
assert.equal(p.filter(x=>x.cn==='primary'&&x.level==='study').length,75);
assert.equal(p.filter(x=>x.cn==='middle'&&x.level==='study').length,40);
for(const id of ['snipe-clam','souseki','danchou'])assert(lit.some(x=>x.id===id&&x.level==='study'&&x.jpSources.length));
assert.equal(lit.filter(x=>x.cn==='middle'&&x.kind==='prose').length,22);
assert.equal(lit.filter(x=>x.cn==='senior'&&x.kind==='prose').length,37);
assert.equal(lit.filter(x=>!x.cn&&x.kind==='poetry').length,23);
assert.equal(all.filter(x=>x.level==='study').length,258);assert.equal(all.filter(x=>x.level==='index').length,0);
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
for(const id of ['three-gorges','horse','snow-lake','mencius-duty','zhuangzi-fish'])assert(lit.some(x=>x.id===id&&x.level==='study'&&!x.paragraphDraft),id);
assert.equal(lit.filter(x=>x.cn==='middle'&&x.kind==='prose'&&x.level==='study').length,22);
assert.equal(lit.filter(x=>!x.cn&&x.kind==='poetry'&&x.level==='study').length,23);
assert.equal(lit.filter(x=>x.cn==='senior'&&x.kind==='prose'&&x.level==='study').length,37);
assert.equal(all.filter(x=>x.level==='text').length,0);
for(const id of ['xu-shi','shipin','renjian','wolf','mencius-qi','analects-senior','free-wandering','river-stone','orchid','renan','ji-family','actors','han-letter','expulsion','qin-essay','teng-pavilion'])assert(lit.some(x=>x.id===id&&x.level==='study'&&x.note),id);
const partial=all.filter(x=>x.paragraphDraft);
assert.equal(partial.length,0);
assert.equal(all.filter(x=>x.level==='text'&&!x.paragraphDraft).length,0);
assert.equal(partial.reduce((n,x)=>n+x.original.length,0),0);
assert(all.every(x=>x.level==='study'||x.paragraphDraft),'Every original has bilingual translations');
for(const x of partial){assert.equal(x.level,'text');assert.equal(x.paragraphDraft.length,x.original.length,x.id);assert(x.paragraphDraft.every(r=>typeof r.zh==='string'&&r.zh.trim()&&typeof r.ja==='string'&&r.ja.trim()),x.id);}
const knowledge=fs.readFileSync('v2100.js','utf8');
const readData=name=>JSON.parse(knowledge.match(new RegExp('const '+name+'=([\\s\\S]*?\\n[}\\]]);'))[1]);
const authors=readData('V220_AUTHOR_PROFILES'),grammar=readData('V220_GRAMMAR'),notes=readData('V220_WORK_NOTES');
assert.equal(Object.keys(authors).length,22);assert.equal(grammar.length,27);assert.equal(Object.keys(notes).length,47);
for(const [author,profile] of Object.entries(authors)){assert(all.some(x=>x.author===author),author);assert(profile[4].startsWith('https://'));}
for(const g of grammar){const work=all.find(x=>x.id===g[5]);assert(work&&work.original.join('').includes(g[4]),g[0]);}
for(const id of Object.keys(notes))assert(all.some(x=>x.id===id),id);
assert(all.filter(x=>x.jp).every(x=>notes[x.id]),'Japanese-source notes coverage');
console.log('v1.22.0: 258 originals, 258 complete study drafts, 0 bilingual paragraph drafts, zero original-only records, 21 Japanese-source records, 22 author profiles, 27 grammar topics.');

const glosses=JSON.parse(fs.readFileSync('v2100.js','utf8').split('const GRAMMAR_GLOSSES = ')[1].split(';\nfunction grammarExplanation')[0]);
for(const [id] of grammar){
 assert.equal(glosses[id].length,4,id);
 assert(glosses[id].every(s=>typeof s==='string'&&s.trim().length>0),id);
}
