import importlib.util,pathlib,tempfile,json
from unittest.mock import patch
from urllib.error import HTTPError
root=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('idx',root/'scripts/indexnow.py');idx=importlib.util.module_from_spec(spec);spec.loader.exec_module(idx)
base=idx.BASE;key='test-key-12345678'
with tempfile.TemporaryDirectory() as d:
    p=pathlib.Path(d);(p/'index.html').write_text('hello');(p/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base+'</loc></url></urlset>')
    assert idx.prepare(p,base,'')==[] and not (p/(key+'.txt')).exists()
    with patch.object(idx,'get',side_effect=HTTPError(base,404,'not found',None,None)):assert idx.prepare(p,base,key)==[base]
    prior=(p/'indexnow-manifest.json').read_bytes();assert (p/(key+'.txt')).read_text()==key
    with patch.object(idx,'get',return_value=prior):assert idx.prepare(p,base,key)==[]
    with patch.object(idx,'get',return_value=prior):assert idx.prepare(p,base,key,True)==[base]
    (p/'index.html').write_text('changed')
    with patch.object(idx,'get',return_value=prior):assert idx.prepare(p,base,key)==[base]
    with patch.object(idx,'get',side_effect=TimeoutError()):assert idx.prepare(p,base,key)==[]
    with patch.object(idx,'get',side_effect=TimeoutError()):assert idx.prepare(p,base,key,True)==[base]
    assert idx.prepare(p,'https://yume-reverie.github.io/life-start-japan/',key)==[]
print('IndexNow opt-in, first/changed/unchanged, network failure and legacy skip passed; no real request sent.')
