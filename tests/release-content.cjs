const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});
const files=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>f!=='app.js');
for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const value=vm.runInContext(`({housing:HOUSING_COPY,resources:HOUSING_RESOURCES,apps:LIFE_APPS,translations:APP_TRANSLATIONS,tasks:TASKS,words:LIFE_WORDS,routes:CAREER_ROUTES,copy:RELEASE_COPY,projects:B42_PROJECT})`,ctx);
assert.deepEqual(Object.keys(value.housing).sort(),['zh','zh-Hant','ja','en','ko','vi','my'].sort());
for(const [lang,c] of Object.entries(value.housing)){
 assert.equal(c.steps.length,10,lang);assert.equal(c.descriptions.length,4,lang);assert.equal(c.tools.length,4,lang);
 for(const text of Object.values(c).flat(3))assert(typeof text==='string'&&text.trim(),lang);
 assert(value.copy[lang].length===7&&value.copy[lang].every(Boolean));
}
assert.equal(value.tasks.length,41);assert.equal(value.words.length,140);assert.equal(value.apps.length,27);assert.equal(value.translations.length,27);
assert.equal(new Set(value.apps.map(a=>a[2])).size,27);
assert(value.routes.includes('career-study'));assert.equal(new Set(value.tasks.map(t=>t.id)).size,41);
for(const r of value.resources){assert.match(r.url,/^https:\/\//);if(r.app)assert.match(r.app,/^https:\/\//);}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert(!html.includes('noindex'));assert(html.includes('content="index,follow"'));assert(!/Beta|RC ?1/.test(html));
for(const f of files)assert(fs.existsSync(path.join(root,f)));for(const [,f] of html.matchAll(/href="([^"#]+\.css)"/g))assert(fs.existsSync(path.join(root,f)));
assert.match(fs.readFileSync(path.join(root,'app.js'),'utf8'),/const KEY='study-start-japan-v01'/);
console.log('v1.0: 7 complete housing locales, 10 steps each, 27 resources, 140 words, 41 original tasks, stable study route and storage key; production metadata passed.');
