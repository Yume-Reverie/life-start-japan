const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL});vm.runInContext(fs.readFileSync('v2300-textbooks.js','utf8'),c);
const D=vm.runInContext('V2300_TEXTBOOKS',c);
assert.equal(D.rows.length,327);assert.equal(D.entries.length,23);
assert.equal(D.rows.filter(b=>b.stage==='primary').length,179);
assert.equal(D.rows.filter(b=>b.stage==='middle').length,148);
assert.equal(new Set(D.rows.map(b=>b.id)).size,D.rows.length);
for(let g=1;g<=9;g++)for(const t of ['upper','lower'])assert(D.rows.some(b=>b.scheme==='63'&&b.grade===g&&b.term===t&&b.subject==='chinese'),g+' '+t);
for(const b of D.rows){assert(b.grade>=1&&b.grade<=9&&['63','54'].includes(b.scheme)&&b.stage===(b.grade<=(b.scheme==='54'?5:6)?'primary':'middle'));assert(['upper','lower','full'].includes(b.term));assert(D.subjects[b.subject]&&D.publishers[b.publisher]&&D.sources[b.source]);assert(b.title&&b.year===2026);assert(!b.url&&!b.pdf);}
assert.equal(D.rows.filter(b=>b.scheme==='63').length,161);assert.equal(D.rows.filter(b=>b.scheme==='54').length,166);
for(let g=1;g<=9;g++)for(const term of ['upper','lower'])assert(D.rows.some(b=>b.scheme==='54'&&b.grade===g&&b.subject==='chinese'&&b.term===term),g+' '+term);
assert.equal(D.rows.filter(b=>b.source==='lihuSpring').length,69);
const readers=D.rows.filter(b=>b.reader);assert.equal(readers.length,20);assert.equal(new Set(readers.map(b=>b.reader.url)).size,20);for(const b of readers){assert.equal(b.scheme,'63');assert.equal(b.reader.status,'publisher-listed');assert.equal(b.reader.source,'pepVolumes');assert(/^https:\/\/book\.pep\.com\.cn\/[0-9]+\/$/.test(b.reader.url));assert(b.reader.edition);}
for(const e of D.entries){const u=new URL(e.url);assert.equal(u.origin,'https://jc.pep.com.cn');assert.equal(u.searchParams.get('filed'),e.stage==='primary'?'小学':'初中');assert.equal(u.searchParams.get('subject'),D.subjects[e.subject][0]);}
for(const s of Object.values(D.sources)){assert.equal(new URL(s.url).protocol,'https:');assert(/^\d{4}-\d{2}-\d{2}$/.test(s.date));}
const html=fs.readFileSync('index.html','utf8');assert(html.includes('textbook-library'));assert(html.includes('v2300-textbooks.js'));assert(html.indexOf('v2300-textbooks.js')<html.indexOf('v2300.js'));
console.log('v1.23.0: 327 documented catalog records, 23 publisher subject entrances, 20 publisher-listed individual links; structural validation, not live reader verification.');
