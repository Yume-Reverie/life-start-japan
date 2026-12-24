const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');const c=vm.createContext({URL});
for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g))if(m[1]!=='app.js')vm.runInContext(fs.readFileSync(m[1],'utf8'),c,{filename:m[1]});
vm.runInContext(`const rows=ls13Rows();if(rows.length!==331||LS13_GROUPS.length!==27||new Set(rows.map(r=>r.key)).size!==rows.length)throw Error('directory count/keys');
for(const [id,n] of [['ai',16],['online-tools',18],['academic',28]])if(rows.filter(r=>r.cat===id).length!==n||!V141_CORE.includes(id))throw Error('category '+id);
for(const r of rows)if(!r.z||!r.j||!r.e||!V171_USAGE[r.cat]||!ls13URL(r.url)||r.j===r.e)throw Error('resource '+r.name);
if(rows.filter(r=>r.name==='ChatGPT').length!==1||rows.find(r=>r.name==='ChatGPT').cat!=='ai')throw Error('migration');
const kling=rows.find(r=>r.url==='https://klingai.com/');
if(!kling||kling.cat!=='ai'||!kling.hay.includes('可灵4.5')||!kling.hay.includes('二维动画')||!ls13IsApp(kling))throw Error('Kling AI discovery');
for(const lang of ['zh','zh-Hant','ja','en','ko','vi','my']){
 const desc=topicText([kling.z,kling.j,kling.e],lang);
 if(!desc.includes('2D')||(lang!=='en'&&desc===kling.e))throw Error('Kling description '+lang);
}
if(JSON.stringify(v171TrimRuby('申し込み','もうしこみ'))!==JSON.stringify([0,3,'もうしこ']))throw Error('ruby suffix');
if(JSON.stringify(v171TrimRuby('お支払い','おしはらい'))!==JSON.stringify([1,3,'しはら']))throw Error('ruby prefix/suffix');
`,c);console.log('331 unique resources, 27 categories, multilingual descriptions, usage notes and ruby trimming passed.');
