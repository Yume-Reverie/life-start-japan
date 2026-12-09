const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const ctx=vm.createContext({});const root=path.join(__dirname,'..');
for(const f of ['data.js','details.js','resources.js','tool-data.js','portal.js','locales.js','i18n-content.js','beta4-words.js','career.js','career-words.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const r=vm.runInContext(`({words:LIFE_WORDS,defs:Object.fromEntries(B4_WORD_DEFS),translations:Object.fromEntries(WORD_TRANSLATIONS),apps:LIFE_APPS,appTranslations:APP_TRANSLATIONS,career:CAREER_DATA,entries:careerEntries()})`,ctx);
assert.equal(r.words.length,130);assert.equal(new Set(r.words.map(x=>x[1])).size,130);
for(const row of r.words){assert.equal(row.length,6);assert.equal(r.translations[row[1]].length,4);for(const l of ['en','ko','vi','my'])assert(r.defs[row[1]][l]?.trim());}
assert.equal(r.apps.length,23);assert.equal(r.appTranslations.length,23);for(const [i,row] of r.apps.entries()){assert.match(row[6],/^https:\/\//);assert(r.appTranslations[i].length===4&&r.appTranslations[i].every(Boolean));}
for(const d of Object.values(r.career)){assert.equal(d.steps.length,6);for(const row of [d.intro,d.caution,...d.steps,...d.phrases])assert(row.length===6&&row.every(Boolean));assert(d.platforms.every(i=>i>=0&&i<12));}
assert.equal(r.entries.length,2);console.log('130 glossary entries and definitions, 23 resources, two career pages and all six-language source rows passed. Traditional Chinese uses the existing conversion layer.');
