'use strict';
// Validate the two local-life bundles and refresh the lazy data URL after edits.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const assert=require('node:assert/strict');
const file=n=>path.resolve(__dirname,'..',n);
const read=n=>fs.readFileSync(file(n),'utf8').replace(/\r\n/g,'\n');
const parse=s=>JSON.parse(s.slice(s.indexOf('=')+1).trim().replace(/;$/,''));
const index=read('v2700-index.js'), source=read('v2700-data.js');
const {rows,rev}=parse(index), {checked,details,support}=parse(source);
const ids=new Set(rows.map(r=>r.code)), urls=new Set();
assert.equal(ids.size,rows.length);
assert.equal(ids.size,Object.keys(details).length);
assert.match(checked,/^\d{4}-\d{2}-\d{2}$/);
assert.equal(new Date(checked).toISOString().slice(0,10),checked);
const secure=u=>{
  const url=new URL(u);
  assert(url.protocol==='https:' && !url.username && !url.password && !url.port,u);
  return url.hostname;
};
for(const r of rows){
  const d=details[r.code], key=r.pref+r.city;
  assert.match(r.code,/^\d{6}$/,key);
  assert.match(r.zip,/^\d{3}-\d{4}$/,key);
  assert(d && r.en && r.kana && r.aliases.every(Boolean) && d.address && d.tel,key);
  assert.match(d.hours,/^\d{2}:\d{2}–\d{2}:\d{2}$/,key);
  assert.equal(secure(d.source),'www.j-lis.go.jp',key);
  const host=secure(d.url);
  for(const k of ['waste','calendar','bulk','disaster'])assert(d.links[k],key+' '+k);
  for(const [k,u] of Object.entries(d.links)){
    assert(['waste','calendar','bulk','disaster','access','hours','advice','health','address','copy','nhi','pension','tax'].includes(k),key+' '+k);
    assert.equal(secure(u),host,key);
    urls.add(u);
  }
  const [name,,url,langs]=support[r.pref];
  assert(name&&langs,key);secure(url);
}
const digest=crypto.createHash('sha256').update(source).digest('hex').slice(0,16);
assert.match(rev,/^[0-9a-f]{16}$/);
if(process.argv.includes('--check'))assert.equal(rev,digest,'Run node scripts/build-local-life.cjs');
else fs.writeFileSync(file('v2700-index.js'),index.replace(rev,digest));
console.log('Local life:',ids.size,'municipalities,',urls.size,'distinct municipal URLs,',Object.keys(support).length,'regional contacts');
