'use strict';
// Run after editing the long-form guides. Only the search directory is in the app shell.
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path'), crypto=require('node:crypto');
const assert=require('node:assert/strict');
const file=n=>path.join(__dirname,'..',n);
const read=n=>fs.readFileSync(file(n),'utf8').replace(/\r\n/g,'\n');
const source=read('v2600-data.js');
const {records,sources,local}=vm.runInNewContext(source+'\nV26DB');
const ids=new Set(records.map(r=>r.id));
assert.equal(ids.size,records.length);
const used=new Set(), groups=new Set();
for(const row of records){
 const {id,group,title,refs,related,materials,audience,timing,steps,office,fee,phrase,route}=row;
 assert.match(id,/^[a-z]+$/);
 groups.add(group);
 assert(office&&fee&&phrase&&route&&refs.length&&related.length,id);
 assert.equal(title.length,6,id);
 for(const field of [materials,audience,timing,steps])assert.equal(field.length,6,id);
 for(const list of [title,audience,timing,steps,...materials])assert(list.every(t=>t.trim()),id);
 assert(materials.every(a=>a.length===materials[0].length&&a.length>=2),id);
 for(const [i,script] of [[3,/\p{Script=Hangul}/u],[4,/\p{Script=Latin}/u],[5,/\p{Script=Myanmar}/u]]){
  for(const list of [title,audience,timing,steps,materials.map(items=>items.join(' '))]){
   assert(script.test(list[i])&&list[i]!==list[2],id+' missing localized guide text '+i);
  }
 }
 for(const k of related)assert(ids.has(k)&&k!==id,id+' -> '+k);
 refs.forEach(k=>used.add(k));
}
for(const [area,[en,...keys]] of Object.entries(local)){
 assert.equal(keys.length,3,area);
 assert.match(en,/^[a-z]+$/i);
 for(const k of keys){
  used.add(k);
  assert.equal(sources[k].agency,area.split('|')[1]);
 }
}
const stale=[];
for(const k of used){
 const s=sources[k];
 assert(s?.agency&&s.label,k);
 const u=new URL(s.url);
 assert.equal(u.protocol,'https:');
 assert(!u.username&&!u.password&&/\.(go|lg|or)\.jp$|\.city\.(sapporo|nagoya)\.jp$/.test(u.hostname),k);
 assert.equal(new Date(s.checked).toISOString().slice(0,10),s.checked);
 if(Date.now()-Date.parse(s.checked)>180*86400000)stale.push(k);
}
assert.equal(used.size,Object.keys(sources).length,'Unlinked sources');
if(stale.length)console.warn('Check source currency:',stale.join(' '));
const index={rev:crypto.createHash('sha256').update(source).digest('hex').slice(0,16),
 rows:records.map(({id,group,title,terms})=>({id,group,title,terms})),local,
 links:Object.fromEntries([...new Set(Object.values(local).flatMap(row=>row.slice(1)))].map(k=>[k,sources[k]]))};
const body="'use strict';\nconst V26Index="+JSON.stringify(index)+";\n";
if(process.argv.includes('--check'))assert(read('v2600-index.js')===body,'Refresh v2600-index.js with node scripts/build-life-db.cjs');
else fs.writeFileSync(file('v2600-index.js'),body);
console.log('Life database:',records.length,'guides,',groups.size,'groups,',used.size,'sources,',Object.keys(local).length,'municipalities with direct links.');
