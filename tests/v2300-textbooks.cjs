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
const html=fs.readFileSync('index.html','utf8');assert(html.includes('textbook-library'));assert(!html.includes('src="v2300-textbooks.js"'));assert(html.includes('v2500-catalog.js'));assert(fs.readFileSync('v2500.js','utf8').includes('v2300-textbooks.js'));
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

const index=D.platformIndex;
assert.equal(index.records.length,946);
assert.equal(index.snapshot,'2026-06-15');
assert.equal(index.license,'MIT');
assert.equal(new Set(index.records.map(a=>a[5])).size,946);
for(const a of index.records){assert.equal(a.length,7);assert(['小学','初中','小学（五•四学制）','初中（五•四学制）'].includes(a[0]));assert(a.every(x=>typeof x==='string'&&x.trim()));assert(/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(a[5]));assert(a[3]!=='教师用书'&&!/教师用书|教师教学用书/.test(a[6]));assert(!a.some(x=>/^https?:\/\//.test(x)));}
assert.equal(index.records.filter(a=>a[0]==='小学').length,168);
assert.equal(index.records.filter(a=>a[0]==='小学（五•四学制）').length,102);
assert.equal(index.records.filter(a=>a[0]==='初中').length,519);
assert.equal(index.records.filter(a=>a[0]==='初中（五•四学制）').length,157);
assert.equal(new Set(index.records.map(a=>a[1])).size,22);
assert(fs.readFileSync('assets/textbook-index-license.txt','utf8').includes('Copyright (c) 2025 Textbook Library Contributors'));
console.log('946 third-party resource-ID candidates, no remote file URLs, and upstream index license validated.');

assert.equal(D.communityCatalog.records.length,181);
assert.equal(D.communityCatalog.snapshot,'2026-12-13');
const communityLinks=D.communityCatalog.records.filter(x=>x.official);
assert.equal(communityLinks.length,158);
const officialIds=new Set(communityLinks.map(x=>new URL(x.official).searchParams.get('contentId')));
assert.equal(officialIds.size,158);
assert.equal([...officialIds].filter(id=>index.records.some(x=>x[5]===id)).length,50);
for(const b of D.communityCatalog.records){assert(b.grade>=1&&b.grade<=9&&b.edition&&b.subject);assert(!b.pdf&&!b.path&&!b.download);if(b.official){const u=new URL(b.official);assert.equal(u.origin,'https://basic.smartedu.cn');assert.equal(u.pathname,'/tchMaterial/detail');assert.equal(u.searchParams.get('subCatalog'),'dzjc');}}
assert.equal(D.oer.license,'CC BY 4.0');assert.equal(D.oer.embedPolicy.official.length,0);
assert(D.oer.embedPolicy.open.every(p=>p.license==='CC BY 4.0'&&p.evidence.startsWith('https://')));
const oerSeed=JSON.parse(fs.readFileSync('assets/oer/libremath-seed.json','utf8'));assert.equal(oerSeed.entries.length,3);assert.equal(oerSeed.mode,'adapted-seed');assert(oerSeed.entries.every(e=>e.url.startsWith('https://libremath.cn/')&&e.summary&&e.examples));
console.log('181 community bibliographic records, 158 official candidates, 108 new resource IDs; OER source and embed policy validated.');

assert.equal(D.oer.openBook.lessons.length,4);
for(const lesson of D.oer.openBook.lessons){assert.equal(lesson.grade,7);assert(lesson.markdown.startsWith('# '));assert(lesson.source.startsWith('https://github.com/knightren/open-textbook-library/'));assert(/^[a-f0-9]{40}$/.test(lesson.blob));}
assert.equal(D.oer.openBook.lessons.find(l=>l.id==='practice').quiz.length,3);
assert.equal(communityLinks.filter(b=>new URL(b.official).searchParams.get('contentType')==='thematic_course').length,9);
console.log('Four original CC BY open textbook lessons and precise official content types validated.');

const versions=D.communityCatalog.versionPolicy;
assert.equal(versions.snapshot,D.communityCatalog.snapshot);
assert.equal(versions.sourceBlob,D.communityCatalog.blob);
assert.equal(new Set(D.communityCatalog.records.map(b=>b.editionKey)).size,181);
assert.equal(D.communityCatalog.records.filter(b=>b.revision==='revised').length,142);
assert.equal(D.communityCatalog.records.filter(b=>b.revision==='current').length,35);
assert.equal(D.communityCatalog.records.filter(b=>b.revision==='atlas').length,4);
const details=D.communityCatalog.records.filter(b=>b.kebiao);
assert.equal(details.length,143);assert.equal(new Set(details.map(b=>b.kebiao)).size,143);
for(const b of D.communityCatalog.records){assert.equal(b.editionKey,[b.stage,b.subject,b.grade,b.volume,b.edition].join('|'));assert(/^[a-f0-9]{64}$/.test(b.reportedSha256));assert(Number.isSafeInteger(b.reportedBytes)&&b.reportedBytes>0);assert(b.sourceLabel);if(b.kebiao){const u=new URL(b.kebiao);assert.equal(u.origin,'https://www.kebiao.org');assert(/^\/textbooks\/ed_[a-f0-9]{20}$/.test(u.pathname));assert(!u.search&&!u.hash);}}
assert.equal(versions.thirdPartyDetails,143);
console.log('181 stable edition identities, 142 revised / 35 current / 4 atlases, 143 third-party detail URLs; checksums are upstream-reported, not verified files.');

const {compare,current}=require('../scripts/check-textbook-editions.cjs');
const previous=current();const next=JSON.parse(JSON.stringify(previous));next.snapshot_date='2026-12-14';
next.books[0].sha256='a'.repeat(64);next.books[0].status='修订版测试';
const removed=next.books.pop();next.books.push({...removed,edition:'测试不同出版社版本'});
const diff=compare(previous,next);assert.equal(diff.changed.length,1);assert(diff.changed[0].fields.includes('sha256')&&diff.changed[0].fields.includes('status'));
assert.equal(diff.added.length,1);assert.equal(diff.removed.length,1);assert.equal(diff.unchanged,179);
assert.throws(()=>compare(previous,{...next,books:[...next.books,next.books[0]]}),/Duplicate/);
console.log('Snapshot diff: revision changes, new editions and removed editions remain separate.');

const {inventory,classify,probe}=require('../scripts/audit-textbook-links.cjs');
const links=inventory();assert.equal(links.filter(x=>x.type==='official').length,1054);assert.equal(links.filter(x=>x.type==='kebiao').length,143);assert.equal(links.filter(x=>x.type==='publisher').length,20);
assert.equal(links.filter(x=>x.type==='publisher-catalog').length,28);assert.equal(new Set(links.map(x=>x.url)).size,1245);assert.equal(D.publisherVolumes.filter(x=>x.detailObserved).length,18);assert(links.every(x=>x.http==='unchecked'&&x.structure==='valid'));
assert.equal(classify(200),'http-ok-not-readability-verified');assert.equal(classify(302),'redirect-unfollowed');assert.equal(classify(403),'restricted-or-blocked');assert.equal(classify(404),'http-not-found');assert.equal(classify(405),'head-not-supported');assert.equal(classify(429),'rate-limited');
(async()=>{const a=await probe(links[0],async(url,opts)=>{assert.equal(opts.method,'HEAD');assert.equal(opts.redirect,'manual');return {status:200};});assert.equal(a.http,'http-ok-not-readability-verified');assert.equal((await probe(links[0],async()=>{throw Error('offline');})).http,'network-unconfirmed');console.log('1245 distinct direct URLs, structural and mocked HTTP classifications passed');})().catch(e=>{console.error(e);process.exitCode=1;});

/* v1.23.1: test the exact production link resolver independently of browser/network. */
const js2310=fs.readFileSync('v2300.js','utf8');
const matchStart=js2310.indexOf('function v2310ReadingCandidates'),matchEnd=js2310.indexOf('const v2300CommunityMatch',matchStart);
const platformStart=js2310.indexOf('function v2300PlatformURL'),platformEnd=js2310.indexOf('function v2300PlatformIndex',platformStart);
assert(matchStart>=0&&matchEnd>matchStart&&platformStart>=0&&platformEnd>platformStart);
vm.runInContext(js2310.slice(platformStart,platformEnd)+js2310.slice(matchStart,matchEnd),c);
const matched=vm.runInContext('V2300_TEXTBOOKS.rows.map(b=>({id:b.id,scheme:b.scheme,reader:!!b.reader,hits:v2310ReadingCandidates(b)}))',c);
assert.equal(matched.filter(x=>x.hits.length).length,254);
assert.equal(matched.filter(x=>x.hits.length===1).length,250);
assert.equal(matched.filter(x=>x.hits.length>1).length,4);
assert.equal(matched.filter(x=>x.hits.some(h=>h.kebiao)).length,106);
assert.equal(matched.filter(x=>x.scheme==='54'&&x.hits.length).length,133);
assert.equal(matched.filter(x=>x.reader||x.hits.length).length,256);
const firstMatch=matched.find(x=>x.id==='1-upper-ethics-pep').hits;
assert.equal(firstMatch.length,1);assert(firstMatch[0].official.includes('bdc00134-465d-454b-a541-dcd0cec4d86e'));assert.equal(firstMatch[0].kebiao,'https://www.kebiao.org/textbooks/ed_f7992bf9ce09b3760ce8');
for(const row of matched){for(const h of row.hits){assert(h.official||h.kebiao);assert(h.source==='community'||h.source==='index');if(row.scheme==='54')assert.equal(h.source,'index');if(h.official)assert.equal(new URL(h.official).origin,'https://basic.smartedu.cn');if(h.kebiao)assert.equal(new URL(h.kebiao).origin,'https://www.kebiao.org');}}
console.log('v1.23.2: 254 adoption records with catalog candidates (250 single, 4 multiple); 256 including publisher-only fallbacks; 133 five-four matches; no live access assertion.');
