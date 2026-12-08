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
a=m.extract(text); assert a=={'wu':['1thi'],'min':['tw:thiⁿ/thian'],'go':['てん'],'kan':['てん']},a
assert m.extract('==Chinese==\n{{zh-pron|w=sz:1thie}}')=={}
assert m.extract('==Japanese==\n{{ja-readings|on=チ}}')=={}
assert m.extract('==Japanese==\n{{jpx-hcj-readings|goon=じ<ぢ|kanon=ち}}')=={'go':['じ'],'kan':['ち']}
assert m.is_han('𠀀') and not m.is_han('abc')
with tempfile.TemporaryDirectory() as t:
    q=pathlib.Path(t); (q/'sample.xml').write_text('<mediawiki xmlns="http://www.mediawiki.org/xml/export-0.11/"><page><title>天</title><ns>0</ns><revision><id>1</id><text>'+text.replace('<','&lt;')+'</text></revision></page></mediawiki>');m.build(q/'sample.xml',q/'out',True)
    meta=json.loads((q/'out/SOURCES.json').read_text());assert meta['count']==1 and all(v==1 for v in meta['coverage'].values());assert (q/'out/extra-59.js').exists()
print('v1.2.1 supplement fixture passed')
