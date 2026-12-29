'use strict';
const assert=require('node:assert/strict');
global.ScienceData=require('../science-data.js');
const D=require('../lab-data.js'),M=require('../lab-model.js');
assert.equal(new Set(D.map(l=>l.id)).size,12);
assert.equal(M.controls.length,D.length);
for(const [i,l] of D.entries()){
 assert.equal(l.group,Math.floor(i/3));
 assert.equal(l.title.split('|').length,6);
 for(const str of [l.prompt,l.why,l.note,l.guide,l.q,...l.terms])assert.equal(str.split('|').length,3,str);
 assert.ok(l.answers[l.correct]&&l.sources.length&&l.sources.every(url=>url.startsWith('https://')));
 const values=M.controls[i].map(c=>c[1]);
 for(const [j,[,,min,max]] of M.controls[i].entries()){
   for(const v of Array.isArray(min)?min.map((x,n)=>typeof x==='number'?x:n):[min,max]){
     const inputs=values.slice();inputs[j]=v;
     const {svg,stats}=M.renderers[i](inputs,2.5,s=>s.split('|')[0]);
     assert.doesNotMatch(svg+stats,/NaN|undefined|Infinity/);
     assert.ok(svg.length>100&&stats.length);
     if(i===8)assert.equal(svg.match(/<circle/g).length,32);
   }
 }
}
assert.deepEqual(M.shells(11),[2,8,1]);
for(let n=1;n<=18;n++)assert.equal(M.shells(n).reduce((a,b)=>a+b),n);
assert.equal(M.bend(60,1.5,1),null);
assert.equal(M.bend(0,1.5,1),0);
assert.ok(Math.abs(M.bend(Math.asin(2/3)*180/Math.PI,1.5,1)-90)<1e-5);
assert.equal(M.renderers[0]([5,12]).stats[1],'c ≈ 13');
assert.equal(M.renderers[3]([40,2]).stats[0],'s = 19.6 m');
assert.equal(M.renderers[3]([5,9]).stats[0],'s = 5 m');
assert.equal(M.renderers[4]([6,2,3,4],0,s=>s.split('|')[2]).stats[1],'Balanced');
assert.equal(M.periods[2],365);
console.log('Discovery Lab: 12 trilingual lessons, control boundaries and numeric checks passed');
