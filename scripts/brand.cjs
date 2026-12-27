'use strict';
const copy = require('./brand.json');
const langs = Object.keys(copy);
const brand = 'LifeStart Japan';
const esc = x => String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const title = l => brand+' | '+copy[l].title;
function schema(obj){
 return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...obj}).replaceAll('<','\\u003c')+'</script>';
}
function sharing(base){
 return '<meta property="og:site_name" content="LifeStart Japan"><meta property="og:image" content="'+base+'assets/share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="LifeStart Japan · 日本生活スタートナビ"><meta name="twitter:card" content="summary_large_image">';
}
function crumbs(items){
 return {'@type':'BreadcrumbList',itemListElement:items.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))};
}
const website = base => ({'@id':base+'#website'});
function homeSchema(base,l,root){
 const url=root?base:base+'languages/'+l+'.html';
 const info={'@type':'WebPage','@id':url+'#page',url,name:title(l),description:copy[l].desc,inLanguage:l,isPartOf:website(base)};
 if(!root)return schema(info);
 return schema({'@graph':[
  {...website(base),'@type':'WebSite',url:base,name:brand,alternateName:['日本生活スタートナビ','ライフスタートジャパン',new URL(base).hostname],inLanguage:langs,description:copy.ja.desc,isAccessibleForFree:true},
  {...info,mainEntity:{'@id':base+'#app'}},
  {'@type':'WebApplication','@id':base+'#app',name:brand,url:base,inLanguage:langs,operatingSystem:'Any',applicationCategory:'LifestyleApplication',isAccessibleForFree:true,offers:{'@type':'Offer',price:0,priceCurrency:'JPY'}}
 ]});
}
function aboutPages(base,write){
 const urls=[];
 const versions=[...langs,'x-default'];
 const path=l=>l==='x-default'?'about/':'about/'+l+'.html';
 const alts=versions.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+base+path(l)+'">').join('');
 for(const code of versions){
  const hub=code==='x-default',l=hub?'ja':code,c=copy[l],url=base+path(code);
  const heading=hub?'LifeStart Japan · 7 languages':c.about;
  const desc=hub?'日本生活スタートナビ（ライフスタートジャパン）のプロジェクト紹介。言語を選んで、運営方針、出典、個人データの取り扱いをご覧ください。':c.desc;
  const languages=langs.map(k=>'<a hreflang="'+k+'" lang="'+k+'" href="'+k+'.html"'+(code===k?' aria-current="page"':'')+'>'+copy[k].lang+'</a>').join('');
  const ld={'@type':hub?'CollectionPage':'AboutPage',url,name:heading,description:desc,inLanguage:l,isPartOf:website(base),about:website(base),breadcrumb:crumbs([[brand,base],[heading,url]])};
  const home='../languages/'+l+'.html';
  const sections=hub?langs.map(k=>'<section lang="'+k+'"><h2><a href="'+k+'.html">'+esc(copy[k].about)+' →</a></h2><p>'+esc(copy[k].desc)+'</p></section>').join(''):
    c.sections.map(([h,b],i)=>{
      const note=i===c.sections.length-1?'<p><strong>'+esc(c.languageNames)+'</strong></p><p>'+esc(c.languageNote)+'</p>':'';
      return '<section><h2>'+esc(h)+'</h2>'+note+'<p>'+esc(b)+'</p></section>';
    }).join('');
  write(hub?'about/index.html':path(code),`<!doctype html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(heading)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">${alts}
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(heading)}"><meta property="og:description" content="${esc(desc)}">${sharing(base)}${schema(ld)}
<link rel="icon" href="../assets/favicon.png"><script src="../theme-init.js"></script><link rel="stylesheet" href="../v16.css"><link rel="stylesheet" href="../about.css"></head>
<body class="brand-page"><header><a class="brand" href="${home}"><img src="../assets/brand-mark.svg" width="38" height="38" alt="">LifeStart Japan</a><nav aria-label="Languages">${languages}</nav></header>
<main><div class="intro"><div><h1>${esc(heading).replace('LifeStart Japan','<span>LifeStart Japan</span>')}</h1><p>${esc(desc)}</p><a class="start" href="${home}">${esc(c.open)} →</a></div><img src="../assets/fuji-express.svg" width="1000" height="400" alt=""></div>
<article>${sections}</article></main>
<footer><a href="../discover/${l}/index.html">${esc(c.guide)}</a><a href="${home}#feedback">${esc(c.feedback)}</a><a href="https://github.com/Yume-Reverie/life-start-japan">GitHub ↗</a></footer></body></html>`);
  urls.push(path(code));
 }
 return urls;
}
module.exports={copy,sharing,website,homeSchema,crumbs,aboutPages};
