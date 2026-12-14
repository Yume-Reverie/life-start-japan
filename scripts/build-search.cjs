'use strict';
// Extract public catalog metadata only. Full lessons and source text stay in the on-demand bundles.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const dir=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const ctx=vm.createContext({});
for(const name of ['v2100-poems.js','v2300-textbooks.js'])vm.runInContext(read(name),ctx);
const [works,D]=vm.runInContext('[[...V2100_POEMS,...V2100_LITERATURE],V2300_TEXTBOOKS]',ctx);
const generate=(file,body)=>{
 if(process.argv.includes('--check')){
  if(read(file).replace(/\r\n/g,'\n')!==body)throw Error(file+' is stale. Run node scripts/build-search.cjs');
 }else fs.writeFileSync(path.join(dir,file),body);
};
const write=(file,key,rows)=>generate(file,"'use strict';\nconst "+key+'='+JSON.stringify(rows)+';\n');
const lines=works.map(w=>[w.id,[...w.original,...w.traditional,...w.kun.map(v=>v.replace(/\[[^\]]+\]/g,'')),...w.pinyin].join(' ')]);
write('v2500-verses.js','V25_VERSES',Object.fromEntries(lines));
const select=(fields,rows)=>rows.map(r=>fields.split(' ').map(k=>r[k]));
const catalog={
 // A compact list of Latin three-letter sequences rules out impossible pinyin searches.
 latin:[...new Set(lines.flatMap(([,line])=>Array.from(line.normalize('NFD').toLowerCase()
  .replace(/[\u0300-\u036f]/g,'').matchAll(/(?=([a-z]{3}))/g),m=>m[1])))].sort(),
 works:select('id z t j reading author authorJ authorReading period genre',works),
 books:select('id title scheme stage grade term subject publisher year extra',D.rows),
 editions:select('editionKey subject grade volume edition status',D.communityCatalog.records),
 subjects:D.subjects,publishers:D.publishers,
 revisions:Object.fromEntries(['v2100-poems.js','v2300-textbooks.js','v2500-verses.js'].map(f=>[f,crypto.createHash('sha256').update(read(f).replace(/\r\n/g,'\n')).digest('hex').slice(0,16)]))
};
write('v2500-catalog.js','V25_CATALOG',catalog);
console.log('Search metadata:',works.length,'works,',D.rows.length,'textbooks,',catalog.editions.length,'editions');
