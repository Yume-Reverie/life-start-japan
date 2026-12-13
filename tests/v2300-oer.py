"""Verify imported source/grade constraints independently of upstream availability."""
import importlib.util,json,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('oer',root/'scripts/build-oer.py')
oer=importlib.util.module_from_spec(spec);spec.loader.exec_module(oer)
seed=json.loads((root/'assets/oer/libremath-seed.json').read_text(encoding='utf-8'))
snapshot=json.loads((root/'assets/oer/libremath.json').read_text(encoding='utf-8'))
assert snapshot['source']=='https://libremath.cn'
assert snapshot['license']=='CC BY 4.0'
assert snapshot['entries']
assert all(isinstance(e['grade'],int) and 1<=e['grade']<=9 and e['url'].startswith('https://libremath.cn/') for e in snapshot['entries'])
assert len(set(e['url'] for e in snapshot['entries']))==len(snapshot['entries'])
if snapshot['mode']=='adapted-seed': assert snapshot==seed
else: assert snapshot['mode']=='upstream-structured'
fixture={'site':'https://libremath.cn','license':{'content':'CC BY 4.0'},'generatedAt':'fixture','entries':[
{'title':'Good','grade':1,'type':'def','url':'/def/a/','summary':'Example','untrustedHtml':'<script>bad</script>'},
{'title':'High school','grade':10,'url':'/def/b/'},
{'title':'External','grade':2,'url':'https://libremath.cn.evil.example/b/'},
{'title':'Duplicate','grade':1,'url':'/def/a/'}]}
n=oer.normalize(fixture)
assert len(n['entries'])==1
assert 'untrustedHtml' not in n['entries'][0]
assert n['entries'][0]['url']=='https://libremath.cn/def/a/'
try: oer.normalize(dict(fixture,license={'code':'MIT'}))
except ValueError: pass
else: raise AssertionError('Code license cannot authorize content')
print('OER snapshot validated:',snapshot['mode'],len(snapshot['entries']),'entries')
