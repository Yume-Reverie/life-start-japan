'use strict';
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const ctx=vm.createContext({window:{}});
for(const name of ['waste-data.js','waste.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',name),'utf8'),ctx);
const {collect,shift}=vm.runInContext('WasteCalendar',ctx);
const table=ctx.window.WasteData;
const {cities,rules}=table;
const towns=(city,ward=city)=>cities[city].wards[ward].towns;
const get=(city,id,day)=>collect(table,cities[city],rules[id],day);
assert.equal(Object.keys(cities['大阪市'].wards).length,24);
assert.equal(Object.keys(cities['横浜市'].wards).length,18);
assert.equal(Object.keys(cities['川崎市'].wards).length,7);
const blocks=towns('文京区')['小石川']['1丁目'];
assert.ok(get('文京区',blocks['1～16番'],'2027-01-04').items.includes('burn'));
assert.ok(get('文京区',blocks['17～28番'],'2027-01-04').items.includes('plastic'));
assert.ok(get('文京区',blocks['1～16番'],'2026-12-31').closed);
const kawasaki=towns('川崎市','幸区')['河原町団地']['全域'];
assert.equal(Object.keys(kawasaki).length,3);
assert.ok(get('川崎市',kawasaki['1～3号棟'],'2026-12-31').items.includes('normal'));
assert.ok(get('川崎市',kawasaki['4～9号棟'],'2027-01-01').closed);
assert.ok(get('川崎市',kawasaki['4～9号棟'],'2027-01-11').items.includes('kawasaki'));
assert.ok(get('川崎市',kawasaki['12～15号棟'],'2027-01-06').items.includes('smallMetal'));
assert.ok(!get('川崎市',kawasaki['12～15号棟'],'2027-01-13').items.includes('smallMetal'));
let schedules=0;
for(const {wards} of Object.values(cities)){
  for(const w of Object.values(wards)){
    assert.match(w.url,/^https:\/\/www\.city\./);
    for(const areas of Object.values(w.towns)){
      for(const option of Object.values(areas)){
        for(const id of typeof option==='number'?[option]:Object.values(option)){
          if(id===-1)continue;
          assert.ok(rules[id]);
          for(const key of Object.values(rules[id]))if(key)assert.match(key,/^[1-6]{1,2}(?::13|:24)?$/);
          schedules++;
        }
      }
    }
  }
}
const os=towns('大阪市','中央区')['安土町'];
assert.notEqual(os['2丁目']['4番 シティタワー大阪本町'],os['2丁目']['4番 上記以外']);
assert.ok(get('大阪市',os['1丁目'],'2026-12-31').items.includes('paper'));
assert.ok(get('大阪市',os['1丁目'],'2027-01-01').scheduled.includes('osaka'));
assert.equal(get('大阪市',os['1丁目'],'2027-01-01').items.length,0);
assert.ok(get('大阪市',os['1丁目'],'2027-01-05').items.includes('plastic'));
const ner=towns('練馬区')['練馬'];
assert.ok(get('練馬区',ner['1丁目'],'2026-12-31').closed);
assert.ok(get('練馬区',ner['1丁目'],'2027-01-07').items.includes('nonburn'));
assert.ok(!get('練馬区',ner['1丁目'],'2027-01-14').items.includes('nonburn'));
assert.ok(get('練馬区',ner['1丁目'],'2027-01-21').items.includes('nonburn'));
assert.ok(get('練馬区',ner['4丁目'],'2027-01-11').items.includes('nonburn'));
assert.ok(!get('練馬区',ner['4丁目'],'2027-03-29').items.includes('nonburn'));
assert.equal(get('練馬区',ner['1丁目'],'2027-04-01'),null);
assert.ok(!Object.values(rules[towns('新宿区')['新宿']['3丁目']]).some(Boolean));
assert.ok(get('横浜市',towns('横浜市','青葉区')['あざみ野']['1丁目'],'2027-01-04').items.includes('burn'));
assert.ok(Object.hasOwn(towns('横浜市','港北区')['大倉山'],'6丁目'));
assert.equal(shift('2026-12-31',1),'2027-01-01');
console.log('Collection calendar passed:',schedules,'area options including partial tables.');
