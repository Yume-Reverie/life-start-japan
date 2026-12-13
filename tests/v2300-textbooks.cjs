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

assert.equal(D.series.length,257);
assert.equal(new Set(D.series.map(b=>b.id)).size,257);
const seriesCounts={math:22,english:36,japanese:1,russian:1,geography:10,ethics:4,chinese:4,history:3,atlas:9,science:13,physics:9,chemistry:9,biology:9,pe:10,music:30,art:28,dance:20,film:19,drama:20};
for(const [k,n] of Object.entries(seriesCounts))assert.equal(D.series.filter(b=>b.subject===k).length,n,k);
for(const b of D.series){assert.equal(b.source,'moe2024');assert.equal(b.year,2024);assert(D.subjects[b.subject]||D.seriesSubjects[b.subject]);assert(['63','54'].includes(b.scheme));assert(b.start>=1&&b.end<=9&&b.start<=b.end);const cutoff=b.scheme==='54'?5:6;assert.equal(b.stage,b.end<=cutoff?'primary':b.start>cutoff?'middle':'both');assert(b.page>=1&&b.page<=33);assert(b.publisher&&b.editor&&b.volume);assert(!b.reader&&!b.url);}
assert(D.series.some(b=>b.subject==='math'&&b.publisher==='江苏凤凰教育出版社'&&b.start===1&&b.end===6));
assert(D.series.some(b=>b.subject==='english'&&b.editor==='张祖春'&&b.volume.includes('六年级全一册')));
assert.equal(D.rows.filter(b=>b.reader).length,20);
console.log('257 national 2024 series with distinct scope, grade ranges and original page references validated.');

assert.equal(D.series.filter(b=>b.stage==='both').length,11);
assert(D.series.some(b=>b.subject==='science'&&b.scheme==='54'&&b.start===1&&b.end===6&&b.stage==='both'));
assert(D.series.some(b=>b.subject==='physics'&&b.publisher==='人民教育出版社'&&b.scheme==='63'&&b.volume.includes('九年级全一册')));
assert(D.series.some(b=>b.subject==='music'&&b.variant==='简谱/五线谱'));
assert(D.series.some(b=>b.subject==='film'&&b.page===33&&b.scheme==='54'));

assert.equal(D.portals.length,7);
assert.equal(D.portals.filter(p=>p.status==='product').length,1);
assert.equal(D.portals.filter(p=>p.status==='historical').length,3);
for(const p of D.portals){assert(D.sources[p.source]);assert(p.note.length===3&&p.note.every(Boolean));assert(p.subjects.every(k=>D.subjects[k]));if(p.evidence)assert(D.sources[p.evidence]);assert(!p.reader&&!p.embed);}
console.log('Publisher product and historical notices are separately classified; no new individual reader links.');

assert.equal(D.portals.filter(p=>p.status==='regional').length,3);
assert.equal(D.integration.status,'authorization-required');assert.equal(D.integration.authorizedVolumeCount,0);assert(D.sources[D.integration.source]&&D.sources[D.integration.terms]);
