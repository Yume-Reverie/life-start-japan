import importlib.util,pathlib,tempfile
root=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('analytics',root/'scripts/configure-analytics.py');a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)
with tempfile.TemporaryDirectory() as d:
    p=pathlib.Path(d);(p/'discover/ja').mkdir(parents=True);(p/'languages').mkdir()
    paths=['index.html','languages/ja.html','discover/ja/index.html','404.html']
    for x in paths:(p/x).write_text('<html><body>content</body></html>')
    (p/'sw.js').write_text("const BUILD='1234567890abcdef';")
    token='0123456789abcdef0123456789abcdef'
    assert a.configure(p,a.CUSTOM,'')==0
    assert a.configure(p,a.CUSTOM,token)==3
    worker=(p/'sw.js').read_text();assert '-wa-' in worker
    for x in paths[:-1]:
        s=(p/x).read_text();assert s.count('beacon.min.js')==1 and '"spa":false' in s and token in s
    assert 'beacon.min.js' not in (p/'404.html').read_text()
    assert a.configure(p,a.CUSTOM,token)==3
    assert (p/'index.html').read_text().count('beacon.min.js')==1
    assert (p/'sw.js').read_text()==worker
    assert a.configure(p,a.CUSTOM,'abcdef0123456789abcdef0123456789')==3
    assert (p/'sw.js').read_text()!=worker
    assert a.configure(p,'https://yume-reverie.github.io/life-start-japan/',token)==0
    assert (p/'sw.js').read_text()=="const BUILD='1234567890abcdef';"
    assert all('beacon.min.js' not in (p/x).read_text() for x in paths)
    try:a.configure(p,a.CUSTOM,'<script>');raise AssertionError('invalid token accepted')
    except ValueError:pass
print('Analytics opt-in, custom origin only, duplicate protection, disabled hash tracking, rollback and validation passed.')
