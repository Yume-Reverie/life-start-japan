// Derive Baxter 2014 transcription from already-installed CC0 Guangyun positions.
// Build-time only: no browser network dependency, no edits to Unihan or supplement.
import fs from 'node:fs';
import path from 'node:path';
import * as T from 'tshet-uinh';
import * as E from 'tshet-uinh-examples';
const ts=T.default||T, derive=E.baxter({版本:'2014'});
const src='assets/han', out='assets/han-baxter';
function read(file){return JSON.parse(fs.readFileSync(file,'utf8').replace(/^.*?=/s,'').trim().replace(/;$/,''));}
const index=read(path.join(src,'unihan-index.js'));if(!index.guangyunCharacters||index.guangyunCharacters<10000)throw Error('Full Guangyun must be installed.');
const shards=new Map();let total=0,skipped=0,positions=0;const failures=new Set();
for(const key of index.shards){const rows=read(path.join(src,`unihan-${key}.js`)), result={};for(const [c,r] of Object.entries(rows)){const vals=new Set();for(const g of r.guangyun||[]){const desc=g['音韻地位'];if(!desc)continue;positions++;try{const reading=derive(ts.音韻地位.from描述(desc));if(typeof reading==='string'&&reading.trim())vals.add(reading);}catch{skipped++;failures.add(desc);}}if(vals.size){result[c]=[...vals];total++;}}if(Object.keys(result).length)shards.set(key,result);}
const ming=shards.get((0x660e>>8).toString(16))?.['明'];console.log('明:',ming,'coverage:',total,'skipped positions:',skipped,'sample errors:',[...failures].slice(0,20));if(total<10000||!ming?.includes('mjaeng')||skipped>positions*.05)throw Error('Baxter validation failed; no publication.');
fs.mkdirSync(out,{recursive:true});for(const f of fs.readdirSync(out))if(/^baxter-.*\.js$/.test(f))fs.unlinkSync(path.join(out,f));
for(const [key,data] of shards)fs.writeFileSync(path.join(out,`baxter-${key}.js`),`window.LS_HAN_BAXTER_SHARDS[${JSON.stringify(key)}]=${JSON.stringify(data)};\n`);
const meta={count:total,shards:[...shards.keys()],version:'Baxter 2014',guangyunCommit:index.guangyunCommit,guangyunSha256:index.guangyunSha256,skipped,source:'https://github.com/nk2028/tshet-uinh-data',algorithm:'https://github.com/nk2028/tshet-uinh-examples',packages:{'tshet-uinh':'0.15.4','tshet-uinh-examples':'20260629.0.1'}};
fs.writeFileSync(path.join(out,'index.js'),`window.LS_HAN_BAXTER_INDEX=${JSON.stringify(meta)};\n`);fs.writeFileSync(path.join(out,'SOURCES.json'),JSON.stringify(meta,null,2)+'\n');console.log(meta);
