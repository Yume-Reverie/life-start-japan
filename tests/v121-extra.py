import importlib.util, tempfile, pathlib, json
p=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('extra',p/'scripts/build-han-extra.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
text='''==Chinese==
{{zh-pron|w=sh,nb:1thi;sz:1thie|mn=tw:thiⁿ/thian}}
==Japanese==
{{ja-readings|goon=てん<てん|kanon=てん|kun=あめ}}
==English==
{{zh-pron|w=sh:9bogus}}
'''
a=m.extract(text); assert a=={'wu':['1thi'],'min':['tw:thiⁿ/thian'],'go':['てん'],'kan':['てん'],'historical':['go: てん ← てん']},a
assert m.extract('==Chinese==\n{{zh-pron|w=sz:1thie}}')=={}
assert m.extract('==Japanese==\n{{ja-readings|on=チ}}')=={}
assert m.extract('==Japanese==\n{{jpx-hcj-readings|goon=じ<ぢ|kanon=ち}}')=={'go':['じ'],'kan':['ち'],'historical':['go: じ ← ぢ']}
assert m.extract('==Japanese==\n{{ja-readings|toon=とう|kanyoon=かん|soon=そう}}')=={'song':['そう'],'tang':['とう'],'custom':['かん']}
assert m.is_han('𠀀') and not m.is_han('abc')
with tempfile.TemporaryDirectory() as t:
    q=pathlib.Path(t); (q/'sample.xml').write_text('<mediawiki xmlns="http://www.mediawiki.org/xml/export-0.11/"><page><title>天</title><ns>0</ns><revision><id>1</id><text>'+text.replace('<','&lt;')+'</text></revision></page></mediawiki>');m.build(q/'sample.xml',q/'out',True)
    meta=json.loads((q/'out/SOURCES.json').read_text());assert meta['count']==1 and all(meta['coverage'][k]==1 for k in ['wu','min','go','kan','historical']) and meta['coverage']['tang']==0;assert (q/'out/extra-59.js').exists()
print('v1.2.1 supplement fixture passed')
assert m.extract('==Chinese==\n{{zh-pron|m={{foo|x=y}}|w=sh:3men,3min;sz:2min|mn=bêng/bîn|note=[[a|b]]}}')=={'wu':['3men','3min'],'min':['bêng/bîn']}
assert m.extract('==Chinese==\n{{zh-pron|w=sh:³men/³min;nb:2min|mn=tw:bêng}}')=={'wu':['3men','3min'],'min':['tw:bêng']}
print('v1.4.1 nested template and locality tests passed')
