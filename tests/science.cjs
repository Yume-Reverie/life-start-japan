'use strict';
const assert=require('node:assert/strict');
const M=require('../science-model.js'),D=require('../science-data.js');
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8, x+' vs '+y);
assert.equal(M.elements.length,118);
assert.equal(new Set(M.elements.map(e=>e.symbol)).size,118);
assert.equal(new Set(M.elements.map(e=>e.row+'/'+e.col)).size,118);
assert.equal(M.elements.filter(e=>e.weight).length,84);
for(const e of M.elements){
  for(const k of ['zh','tw','ja','reading','py','en'])assert.ok(e[k],e.symbol+' '+k);
  assert.ok(e.col>=1&&e.col<=18&&e.row>=1&&e.row<=9);
  if(e.weight)near(M.analyze(e.symbol).mass,Number(e.weight));
  else assert.throws(()=>M.analyze(e.symbol),{reason:'missing',symbol:e.symbol});
}
assert.deepEqual([2,8,26,79,118].map(z=>M.elements[z-1].group),[18,16,8,11,18]);
assert.equal(M.norm('Ａｌ₂Ｏ₃'),'al2o3');
assert.equal(M.norm('lǚ'),M.norm('lv'));
assert.equal(M.norm('マグネシウム'),'まぐねしうむ');
for(const [rows,n,min,cats] of [[D.comp,66,6,5],[D.math,36,6,5],[D.terms,170,4,6]]){
  assert.ok(rows.length>=n);
  for(const row of rows){
    assert.ok(+row[0]>=0&&+row[0]<cats);
    assert.equal(row.slice(0,min).filter(x=>String(x).trim()).length,min);
  }
}
for(const [,form] of D.comp)near(M.analyze(form).mass,M.analyze(M.typeset(form)).mass);
assert.equal(D.comp.filter(r=>r[1]==='C6H12O6').length,2);
near(M.analyze('H₂O').mass,18.015);
near(M.analyze('Ca(OH)2').mass,74.092);
near(M.analyze('CuSO4·5H2O').mass,249.677);
assert.equal(M.analyze('Na2CO3·10H2O').formula,'Na₂CO₃·10H₂O');
assert.deepEqual(M.analyze('K4[Fe(CN)6]').parts.map(p=>p.count),[4,1,6,6]);
assert.notEqual(M.analyze('CO').mass,M.analyze('Co').mass);
for(const raw of ['','2H2O','H0','H02','H²','H2.5','H·','H·0H','(H','(H]','[]','H)','Na+','no','(N999999)19','C'.repeat(181),'<script>'])
  assert.throws(()=>M.analyze(raw),{reason:'syntax'});
assert.throws(()=>M.analyze('Xx'),{reason:'unknown'});
assert.deepEqual(M.convert(18.015,36.03,'g',500),{mol:2,g:36.03,concentration:4});
near(M.convert(18.015,2,'mol').g,36.03);
for(const args of [[0,1,'g'],[1,0,'kg'],[1,0,'mol',0],[1,NaN,'g'],[1,-1,'mol'],[1,1,'mol',Infinity]])assert.equal(M.convert(...args),null);
console.log('Science data, formulas, Unicode input, conversions and invalid input passed');
