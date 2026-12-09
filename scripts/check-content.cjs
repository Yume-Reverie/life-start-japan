'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');const c=vm.createContext({URL});
for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g))if(m[1]!=='app.js')vm.runInContext(fs.readFileSync(m[1],'utf8'),c,{filename:m[1]});
const translationSource=vm.runInContext('JSON.stringify([V17_EVENTS.map(e=>[e[0],e[3].map(a=>a[2])]),V17_RIGHTS.map(r=>[r[0],r[2][2],r[3][2]])])',c);assert.equal(require('crypto').createHash('sha256').update(translationSource).digest('hex'),'2cb58706ba81b263da47c2158d6990d8ea4c409b76ec4134a3472fdef0f85b48','Source text changed: review matching translations before release');
const result=vm.runInContext(`const state={locale:'zh',lang:'zh'};const rows=ls13Rows();const validURL=s=>{try{const u=new URL(s);return u.protocol==='https:'||u.protocol==='http:';}catch{return false;}};
const routes=new Set([...PAGES.map(x=>x[0]),...PROJECT_PAGES.map(x=>x[0]),...V15_ROUTES.map(x=>x[0]),...V15_GUIDES.map(g=>'knowledge-'+g[1]),...V161_PRIMARY.map(t=>'tools-'+t[0]),...LS13_GROUPS.map(g=>'apps-'+g[0]),'extra-tools-renewal','family-school','housing-guide','career-job','support-1','support-2']);
const keys=new Set([...V17_EVENTS.map(e=>'v17:event:'+e[0]),...V17_RIGHTS.map(e=>'v17:right:'+e[0]),...V17_DOCS.map((_,i)=>'v17:doc:'+i),...V15_GUIDES.map(g=>'knowledge:'+g[1])]);
const failures=[];for(const p of V172_PROBLEMS){if(p[2].length!==6||p[2].some(x=>!x.trim())||V172_ACTIONS[p[0]]?.length!==6||V172_ACTIONS[p[0]].some(x=>!x.trim())||!p[3].length||!routes.has(p[4])||p[1]&&!keys.has(p[1]))failures.push('problem:'+p[0]);}
for(const [k,v] of Object.entries(V172_UI))if(v.length!==6||v.some(x=>!x.trim()))failures.push('UI:'+k);
for(const [k,v] of Object.entries(V172_TRANSLATIONS))if(v.length!==3||v.some(x=>!x.trim()))failures.push('translation:'+k);
for(const r of rows)if(!validURL(r.url)||!r.z||!r.j||!r.e||!LS13_GROUPS.some(g=>g[0]===r.cat))failures.push('resource:'+r.key);
if(new Set(rows.map(r=>r.key)).size!==rows.length)failures.push('duplicate resource key');
for(const g of V15_GUIDES)if(!validURL(g[10])||g.slice(5,9).some(x=>x.length!==3||x.some(t=>!t.trim())))failures.push('guide:'+g[1]);
for(const [k,v] of Object.entries(V17_SOURCES))if(!validURL(v))failures.push('source:'+k);
({version:LSJ_VERSION,failures,counts:{resources:rows.length,resourceCategories:LS13_GROUPS.length,knowledgeGuides:V15_GUIDES.length,lifeEvents:V17_EVENTS.length,rights:V17_RIGHTS.length,documents:V17_DOCS.length,problemScenarios:V172_PROBLEMS.length,localizedControls:Object.keys(V172_TRANSLATIONS).length},scope:'structure, required fields, URL syntax, problem route/key validity; not live link, legal or translation review'})`,c);
assert.deepEqual(Array.from(result.failures),[]);result.checkedUTC=new Date().toISOString();fs.writeFileSync('quality.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
