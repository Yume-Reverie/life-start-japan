const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const ctx=vm.createContext({});const root=path.join(__dirname,'..');
for(const f of ['data.js','details.js','resources.js','tool-data.js','portal.js','locales.js','i18n-content.js','beta4-guides.js','beta4-words.js','career.js','career-words.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
vm.runInContext('function renderDesignTopic(){}',ctx);
for(const f of ['learning.js','rc-audit.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const r=vm.runInContext(`({words:LIFE_WORDS,defs:Object.fromEntries(B4_WORD_DEFS),translations:Object.fromEntries(WORD_TRANSLATIONS),learning:LEARNING_CONTENT,routes:CAREER_ROUTES,entries:careerEntries(),audit:RC_SOURCE_REVIEW,ids:Object.keys(GUIDE),guides:B4_GUIDES})`,ctx);
assert.equal(new Set(r.words.map(x=>x[1])).size,r.words.length);
for(const row of r.words){assert.equal(row.length,6);assert.equal(r.translations[row[1]].length,4);for(const l of ['en','ko','vi','my'])assert(r.defs[row[1]][l]?.trim());}
assert.equal(r.routes.length,4);assert.equal(r.entries.length,4);
for(const d of Object.values(r.learning)){for(const row of [d.title,d.intro,...d.sections.map(s=>s.title)])assert(row.length===6&&row.every(Boolean));for(const row of d.sections.flatMap(s=>s.rows))assert(row.length===7&&row.every(Boolean));for(const row of d.phrases)assert(row.length===7&&row.every(Boolean));for(const ref of d.refs)assert.match(ref[1],/^https:\/\//);}
assert.equal(r.ids.length,41);assert.deepEqual([...r.ids].sort(),Object.keys(r.audit).sort());for(const [id,row] of Object.entries(r.audit)){assert.match(row[1],/^https:\/\//);assert(['direct','variable'].includes(row[2]));for(const l of ['en','ko','vi','my'])assert(r.guides[l][id].length===6&&r.guides[l][id].every(Boolean));}
console.log(JSON.stringify({words:r.words.length,routes:r.routes.length,audit:Object.keys(r.audit).length,direct:Object.values(r.audit).filter(x=>x[2]==='direct').length,variable:Object.values(r.audit).filter(x=>x[2]==='variable').length,topics:Object.entries(r.learning).map(([id,d])=>({id,rows:d.sections.reduce((n,s)=>n+s.rows.length,0),phrases:d.phrases.length}))}));
if(process.argv.includes('--audit'))console.log(JSON.stringify(r.audit));
