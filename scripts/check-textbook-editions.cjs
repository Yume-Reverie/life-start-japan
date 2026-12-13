#!/usr/bin/env node
'use strict';
// Compare bibliography snapshots without fetching, downloading or changing any textbook files.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ROOT=path.resolve(__dirname,'..');
function editionKey(b){return [b.stage,b.subject,b.grade,b.volume,b.edition].join('|');}
function normalize(snapshot){
 if(!snapshot||!/^\d{4}-\d{2}-\d{2}$/.test(snapshot.snapshot_date||'')||!Array.isArray(snapshot.books))throw Error('Invalid snapshot');
 const rows=new Map();
 for(const b of snapshot.books){
  if(!b||!['小学','初中'].includes(b.stage)||!Number.isInteger(b.grade)||b.grade<1||b.grade>9||![b.subject,b.volume,b.edition,b.status,b.source].every(x=>typeof x==='string'&&x.trim())||!Number.isSafeInteger(b.pages)||b.pages<1||!Number.isSafeInteger(b.bytes)||b.bytes<1||!(/^[a-f0-9]{64}$/.test(b.sha256||'')))throw Error('Invalid volume metadata');
  const key=editionKey(b);if(rows.has(key))throw Error('Duplicate volume identity: '+key);
  const official=b.platform_url||null,kebiao=b.kebiao_url||null;
  if(official){const u=new URL(official);if(u.origin!=='https://basic.smartedu.cn'||u.pathname!=='/tchMaterial/detail'||!(/^[a-f0-9-]{36}$/i.test(u.searchParams.get('contentId')||'')))throw Error('Invalid official candidate: '+key);}
  if(kebiao&&!/^https:\/\/www\.kebiao\.org\/textbooks\/ed_[a-f0-9]{20}$/.test(kebiao))throw Error('Invalid third-party detail: '+key);
  rows.set(key,{status:b.status,pages:b.pages,bytes:b.bytes,sha256:b.sha256,source:b.source,official,kebiao});
 }
 return rows;
}
function compare(previous,next){
 const a=normalize(previous),b=normalize(next);if(next.snapshot_date<previous.snapshot_date)throw Error('New snapshot is older than current snapshot');
 const result={from:previous.snapshot_date,to:next.snapshot_date,before:a.size,after:b.size,added:[],removed:[],changed:[],unchanged:0};
 for(const [key,now] of b){const old=a.get(key);if(!old){result.added.push({key,now});continue;}const fields=Object.keys(now).filter(k=>old[k]!==now[k]);if(fields.length)result.changed.push({key,fields,previous:old,now});else result.unchanged++;}
 for(const [key,old] of a)if(!b.has(key))result.removed.push({key,previous:old});
 return result;
}
function current(){
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(ROOT,'v2300-textbooks.js'),'utf8'),c);
 const catalog=vm.runInContext('V2300_TEXTBOOKS.communityCatalog',c);
 return {snapshot_date:catalog.snapshot,books:catalog.records.map(b=>({stage:b.stage,subject:b.subject,grade:b.grade,volume:b.volume,edition:b.edition,status:b.status,pages:b.pages,bytes:b.reportedBytes,sha256:b.reportedSha256,source:b.sourceLabel,platform_url:b.official,kebiao_url:b.kebiao}))};
}
module.exports={compare,current};
if(require.main===module){
 if(process.argv.length!==3){console.error('Usage: node scripts/check-textbook-editions.cjs <new-catalog.json>');process.exitCode=2;}
 else{try{console.log(JSON.stringify(compare(current(),JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
}
