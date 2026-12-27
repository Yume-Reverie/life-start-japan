'use strict';
const ScienceModel=(()=>{
 const data=typeof module==='undefined'?ScienceData:require('./science-data.js');
 const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const norm=s=>hira(s.normalize('NFKC')).toLowerCase().normalize('NFD').replace(/u\u0308/g,'v')
   .replace(/[\u0300-\u0304\u030c\s]/g,'').normalize('NFC');
 const elements=data.elements.map(([symbol,en,weight,zh,tw,py,ja,reading],index)=>{
   const z=index+1,period=[2,10,18,36,54,86,118].findIndex(end=>z<=end)+1;
   const f=(z>=57&&z<=71)||(z>=89&&z<=103);
   const end=[0,2,10,18,36,54,86,118][period];
   const pos=z-[0,0,2,10,18,36,54,86][period];
   const group=f?null:pos<=2&&z!==2?pos:18+z-end;
   const block=f?'f':group<=2||z===2?'s':group<=12?'d':'p';
   return {z,period,group,block,symbol,en,weight,zh,tw,py,ja,reading:reading||hira(ja),
     col:f?z-(period===6?54:86):group,row:f?period+2:period};
 });
 const bySymbol=new Map(elements.map(e=>[e.symbol,e]));
 const typeset=formula=>formula.normalize('NFKC').split('·').map(part=>part.replace(/(?<=[A-Za-z)\]0-9])\d+/g,
   (digits,at)=>/^\d*$/.test(part.slice(0,at))?digits:digits.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]))).join('·');
 // One neutral formula, with optional hydrate segments. A period could be a decimal point.
 function analyze(raw){
   const formula=raw.trim().normalize('NFKC').replace(/[⋅・]/g,'·');
   const fail=(reason,symbol)=>{throw Object.assign(new Error(reason),{reason,symbol})};
   if(!formula||formula.length>180||/[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(raw))fail('syntax');
   let i=0;
   function number(){
     const start=i;
     while(/[0-9]/.test(formula[i]))i++;
     if(start===i)return 1;
     if(formula[start]==='0'||i-start>6)fail('syntax');
     return Number(formula.slice(start,i));
   }
   function merge(acc,part,n){
     for(const [s,k] of part){
       const count=(acc.get(s)||0)+n*k;
       if(count>1e7)fail('syntax');
       acc.set(s,count);
     }
   }
   function group(close='',depth=0){
     if(depth>10)fail('syntax');
     const result=new Map();
     while(i<formula.length&&formula[i]!==close&&formula[i]!=='·'){
       const c=formula[i++];
       if(c==='('||c==='['){
         const nested=group(c==='('?')':']',depth+1);
         merge(result,nested,number());
       }else{
         if(!/[A-Z]/.test(c))fail('syntax');
         const symbol=c+(i<formula.length&&/[a-z]/.test(formula[i])?formula[i++]:'');
         if(!bySymbol.has(symbol))fail('unknown',symbol);
         merge(result,[[symbol,1]],number());
       }
     }
     if(!result.size||close&&formula[i++]!==close)fail('syntax');
     return result;
   }
   const atoms=group();
   while(i<formula.length){
     if(formula[i++]!=='·')fail('syntax');
     const coefficient=number();
     merge(atoms,group(),coefficient);
   }
   const parts=Array.from(atoms,([symbol,count])=>{
     const {weight}=bySymbol.get(symbol);
     if(!weight)fail('missing',symbol);
     return {symbol,count,weight,subtotal:count*Number(weight)};
   });
   const mass=parts.reduce((sum,p)=>sum+p.subtotal,0);
   return {formula:typeset(formula),parts,mass};
 }
 function convert(mass,value,mode,ml){
   if(!['g','mol'].includes(mode)||!Number.isFinite(value)||value<0||!Number.isFinite(mass)||mass<=0)return null;
   const mol=mode==='g'?value/mass:value,g=mode==='g'?value:value*mass;
   const concentration=ml==null?null:mol/(ml/1000);
   if(!Number.isFinite(mol+g)||ml!=null&&(!(ml>0)||!Number.isFinite(ml)||!Number.isFinite(concentration)))return null;
   return {mol,g,concentration};
 }
 return {elements,typeset,analyze,convert,norm};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ScienceModel;
