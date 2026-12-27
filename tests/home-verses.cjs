// Exercise the public render path with a reproducible random stream, including reloads.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'home-verses.js');
const source = fs.readFileSync(file, 'utf8');
assert.doesNotMatch(source,/绿蚁新醅酒|茵尼斯弗里|go to Innisfree/);
assert.match(source,/两岸猿声啼不住，轻舟已过万重山/);
assert.match(source,/莫愁前路无知己，天下谁人不识君/);
const init = fs.readFileSync(path.join(__dirname, '..', 'theme-init.js'), 'utf8');
const script = new vm.Script(init + '\n' + source + '\nHomeVerses');
const nodes = new Map();
const store = new Map();
let seed = 239;
const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2**32);
function el(tag, css, textContent) {
  const node = {textContent, setAttribute(){}, append(){}, replaceChildren(){}};
  nodes.set(css, node);
  return node;
}
function openPage(date) {
  return script.runInNewContext({
    el, $: () => el(), traditional:s=>s, state:{reading:'off'},
    Math: Object.assign(Object.create(Math), {random}),
    Date: class extends Date {constructor(){super(date);}},
    sessionStorage: {getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
  });
}

const locales = ['zh','zh-Hant','ja','en','ko','vi','my'];
const hits = new Map();
const line = () => nodes.get('verse-line').textContent;
const next = () => nodes.get('verse-next').onclick();
for(let i=0;i<150;i++){
  const home=openPage('2026-12-25T03:00Z');
  for(const locale of locales){
    home.render(locale);
    const lang=nodes.get('verse-work').lang;
    if(lang.split('-')[0]===locale.split('-')[0])hits.set(locale,(hits.get(locale)||0)+1);
    const first=line();
    home.render(locale);
    assert.equal(line(),first);
    if(!i){
      const seen=new Set([first]);
      for(let n=1;n<57;n++){ next(); assert(line()?.trim(),locale); seen.add(line()); }
      assert.equal(seen.size,57,locale);
    }
  }
}
for(const locale of locales.slice(0,4)){
  const rate=hits.get(locale)/150;
  assert(rate>.68&&rate<.91,locale+' '+rate);
}
const festival=openPage('2026-07-07T03:00Z');
for(const locale of locales){
  nodes.clear();
  festival.render(locale);
  if(!nodes.has('verse-occasion'))next();
  assert(nodes.get('verse-occasion')?.textContent,locale);
}
console.log('Localized poetry draws, rotation and date-specific verses passed.');
