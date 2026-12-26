const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');const c=vm.createContext({URL});
for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g))if(m[1]!=='app.js')vm.runInContext(fs.readFileSync(m[1],'utf8'),c,{filename:m[1]});
vm.runInContext(`const expectedThemes=['washi','editorial','liquid','frost','aurora','modern','seiran','aero'];if(DS_THEMES.length!==expectedThemes.length||expectedThemes.some(id=>!DS_THEMES.some(t=>t[0]===id)))throw Error('theme inventory: '+DS_THEMES.map(t=>t[0]).join(','));
for(const s of V1400_STAGES)for(const role of Object.keys(V1400_ROLE))for(const need of ['all',...V1400_NEEDS.map(x=>x[0])]){
 const r=v1400Recommendations(s[0],role,need);if(!r.length||new Set(r).size!==r.length||r.some(id=>!TASKS.some(t=>t.id===id)))throw Error('recommendations '+s[0]+' '+role+' '+need);
 if(role!=='student'&&r.some(id=>V1400_STUDENT_ONLY.has(id)))throw Error('student-only task');
}
if(v1400Recommendations('unknown','other','all').length||v1400Recommendations('before','unknown','all').length)throw Error('invalid input');
if(v1400Recommendations('week','other','procedures')[0]!=='address')throw Error('priority');
if(Object.values(V1400_TX).some(r=>r.length!==6||r.some(x=>!x.trim())))throw Error('language inventory');
const savedBefore=v15Save;v15Save=()=>true;v15State=V15_DEFAULT();v15State.tasks.push({id:'original',title:'existing',date:'',done:true});
const items=[{id:'address',title:'Address',date:'2027-01-08'}];if(v1400Add(items)!==1||v1400Add(items)!==0||v15State.tasks.length!==2||!v15State.tasks[0].done)throw Error('dedupe or data preservation');
v15Save=()=>false;if(v1400Add([{id:'bank',title:'Bank',date:''}])!==-1||v15State.tasks.length!==2)throw Error('storage rollback');
v15Save=savedBefore;`,c);console.log('v1.14.0 eight themes, five stages, role/need matching, language inventory, existing data and deduplication passed.');

// All scripts must load in the data-only VM without browser globals.
vm.runInContext("if(v2020Narrow!==null)throw Error('unexpected browser media object');v2020Header();if(Object.values(V2020_SERVICES).flat().length!==47)throw Error('service inventory');for(const [key,rows] of Object.entries(V2020_SERVICES)){if(rows.some(r=>r.length!==6||!V2020_FILTERS[key].some(f=>f[0]===r[2])||(r[1]&&!r[1].startsWith('https://'))))throw Error('invalid service data '+key);}",c);
console.log('v1.20.2 non-browser initialization and 47 comparison entries passed.');
