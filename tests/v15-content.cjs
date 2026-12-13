const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});
for(const m of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)){if(m[1]!=='app.js')vm.runInContext(fs.readFileSync(path.join(root,m[1]),'utf8'),ctx,{filename:m[1]});}
const expectedVersion=JSON.parse(fs.readFileSync(path.join(root,'version.json'),'utf8')).version;
ctx.expectedVersion=expectedVersion;
vm.runInContext(`if(V15_GUIDES.length!==14||V15_CATS.length!==6||new Set(V15_GUIDES.map(x=>x[1])).size!==14)throw Error('guides');
for(const g of V15_GUIDES){if(g.slice(5,9).some(x=>x.length!==3||x.some(t=>!t.trim()))||!g[10].startsWith('https://'))throw Error('guide content');if(g[11].startsWith('task:')&&!TASKS.some(t=>t.id===g[11].slice(5)))throw Error('task');}
if(v15Diff('2024-02-28','2024-03-01')!==2||v15Shift('2024-02-28',1)!=='2024-02-29'||v15Diff('2026-02-30','2026-03-01')!==null)throw Error('dates');
if(v15PayCalc([[1200,10,2,1,0,25,25,35,500,100]]).net!==13300||v15PayCalc([[1200,1,2,0,0,25,25,35,0,0]])!==null)throw Error('pay');
if(v15Weekly([{date:'2026-12-01',minutes:100},{date:'2026-12-02',minutes:200},{date:'2026-12-08',minutes:240}], '2026-12-08')!==440)throw Error('weekly');
const normalized=v15Normalize({expiry:'bad',tasks:[{id:'a',title:'task',date:'2026-12-01',done:true},{id:'a',title:'duplicate'}],hours:[{date:'2026-12-08',minutes:500},{date:'2026-12-08',minutes:1000},{date:'wrong',minutes:20}]});if(normalized.expiry||normalized.tasks.length!==1||normalized.hours.length!==1)throw Error('validation');
if(LSJ_VERSION!==expectedVersion||RELEASES[0][0]!==expectedVersion||new Set(RELEASES.map(r=>r[0])).size!==RELEASES.length||RELEASES.slice(RELEASES.findIndex(r=>r[0]==='1.21.2'),RELEASES.findIndex(r=>r[0]==='1.21.2')+37).map(r=>r[0]).join(',')!=='1.21.2,1.21.1,1.21.0,1.20.4,1.20.3,1.20.2,1.20.1,1.20.0,1.19.0,1.18.0,1.17.1,1.17.0,1.16.0,1.15.0,1.14.1,1.14.0,1.13.0,1.12.1,1.12.0,1.11.2,1.11.1,1.11.0,1.10.2,1.10.1,1.10.0,1.9.0,1.8.2,1.8.1,1.8.0,1.7.2,1.7.1,1.7.0,1.6.3,1.6.2,1.6.1,1.6.0,1.5.0')throw Error('version');`,ctx);
console.log('v1.5.0: 14 original guides, 6 topics, links, dates, pay, work log, import validation and release history passed.');
