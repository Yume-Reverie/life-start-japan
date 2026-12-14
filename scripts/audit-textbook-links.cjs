#!/usr/bin/env node
'use strict';
// Read-only link inventory. HTTP reachability is not textbook readability or edition verification.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ROOT=path.resolve(__dirname,'..');
function inventory(){
 const context=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(ROOT,'v2300-textbooks.js'),'utf8'),context);
 const D=vm.runInContext('V2300_TEXTBOOKS',context),rows=new Map(),known=new Map();
 for(const b of D.communityCatalog.records)if(b.official)known.set(new URL(b.official).searchParams.get('contentId'),b.official);
 function add(raw,type,id){const u=new URL(raw);const safe=u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!u.hash;let valid=false;
  if(type==='official'){valid=u.origin==='https://basic.smartedu.cn'&&u.pathname==='/tchMaterial/detail'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(u.searchParams.get('contentId')||'')&&['assets_document','thematic_course'].includes(u.searchParams.get('contentType'))&&[...u.searchParams.keys()].every(k=>['contentId','contentType','catalogType','subCatalog'].includes(k));}
  if(type==='kebiao')valid=u.origin==='https://www.kebiao.org'&&/^\/textbooks\/ed_[a-f0-9]{20}$/.test(u.pathname)&&!u.search;
  if(type==='publisher-catalog')valid=u.origin==='https://www.sjs.com.cn'&&u.pathname==='/BookStore/BookStoreDetail.aspx'&&/^\d+$/.test(u.searchParams.get('bId')||'')&&[...u.searchParams.keys()].length===1;
  if(type==='publisher')valid=u.origin==='https://book.pep.com.cn'&&/^\/[0-9]+\/$/.test(u.pathname)&&!u.search;
  if(!safe||!valid)throw Error('Invalid '+type+' link: '+id);
  if(!rows.has(u.href))rows.set(u.href,{url:u.href,type,records:[],structure:'valid',http:'unchecked'});
  rows.get(u.href).records.push(id);
 }
 for(const p of D.publisherVolumes||[])add(p.url,'publisher-catalog',p.id);
 for(const b of D.rows)if(b.reader)add(b.reader.url,'publisher',b.id);
 for(const b of D.communityCatalog.records){if(b.official)add(b.official,'official',b.editionKey);if(b.kebiao)add(b.kebiao,'kebiao',b.editionKey);}
 for(const a of D.platformIndex.records){const id=a[5],u=known.get(id)||'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId='+id+'&catalogType=tchMaterial&subCatalog=tchMaterial';add(u,'official',id);}
 return [...rows.values()];
}
function classify(status){if(status>=200&&status<300)return 'http-ok-not-readability-verified';if(status>=300&&status<400)return 'redirect-unfollowed';if(status===401||status===403)return 'restricted-or-blocked';if(status===404||status===410)return 'http-not-found';if(status===405||status===501)return 'head-not-supported';if(status===429)return 'rate-limited';return 'other-http-status';}
async function probe(row,fetcher=fetch){
 try{const r=await fetcher(row.url,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(8000),headers:{'User-Agent':'LifeStartJapan link audit (HEAD only)'}});return {...row,http:classify(r.status),status:r.status,checkedAt:new Date().toISOString()};}
 catch{return {...row,http:'network-unconfirmed',checkedAt:new Date().toISOString()};}
}
async function main(){
 const args=process.argv.slice(2),network=args.includes('--network'),read=(k,d)=>{const i=args.indexOf(k);return i<0?d:args[i+1];};
 const offset=Number(read('--offset','0')),limit=Number(read('--limit','20'));if(!Number.isInteger(offset)||offset<0||!Number.isInteger(limit)||limit<1||limit>50)throw Error('offset >=0; limit 1..50');
 const type=read('--type','all');if(!['all','official','kebiao','publisher','publisher-catalog'].includes(type))throw Error('Invalid link type');const rows=inventory().filter(r=>type==='all'||r.type===type),counts={};for(const r of rows)counts[r.type]=(counts[r.type]||0)+1;
 if(network){for(let i=offset;i<Math.min(rows.length,offset+limit);i++){rows[i]=await probe(rows[i]);if(rows[i].http==='rate-limited')break;await new Promise(r=>setTimeout(r,300));}}
 const report={generatedAt:new Date().toISOString(),counts,type,offset,limit,network,checked:rows.filter(r=>r.http!=='unchecked').length,note:'URL structure and optional HEAD response only. No PDF download, login, redirects, edition verification or reading guarantee.',rows};
 const output=read('--output','');if(output){fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');}
 console.log(JSON.stringify({counts,checked:report.checked,network}));
}
module.exports={inventory,classify,probe};
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});
