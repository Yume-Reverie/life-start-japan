/* Deterministic worker control-flow tests; real browser integration is exercised separately. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('sw.js','utf8');
async function exercise(path,network,cached,expected,expectedCalls){
 const handlers={};let calls=0,cacheCalls=0;const origin='https://example.test';
 const sandbox={URL,Request,AbortController,setTimeout,clearTimeout,Response,
  self:{registration:{scope:origin+path},addEventListener:(name,fn)=>handlers[name]=fn},
  caches:{open:async()=>({match:async()=>{cacheCalls++;return cached;}})},
  fetch:async()=>{calls++;if(network instanceof Error)throw network;return network;}};
 vm.runInNewContext(src,sandbox);
 let response;handlers.fetch({request:{method:'GET',url:origin+path+'?lang=ja',mode:'navigate'},respondWith:p=>response=p});
 assert.equal(await response,expected);assert.equal(calls,expectedCalls);
 if(expected?.type==='opaqueredirect')assert.equal(cacheCalls,0);
}
(async()=>{
 const old='/life-start-japan/',cache={status:200,marker:'atomic cached index'},net={status:200,marker:'network index'},redirect={type:'opaqueredirect',status:0};
 await exercise(old,redirect,cache,redirect,1);
 await exercise(old,net,cache,cache,1);
 await exercise(old,new Error('offline'),cache,cache,1);
 await exercise(old,net,undefined,net,1);
 await exercise('/',net,cache,cache,0);
 console.log('v1.10.2 worker navigation: redirect, atomic shell, offline and custom root cases passed');
})().catch(err=>{console.error(err);process.exitCode=1;});
