"""Offline regression tests: no requests to real IndexNow endpoints."""
import hashlib,importlib.util,io,json,pathlib,tempfile
from unittest.mock import patch,MagicMock
from urllib.error import HTTPError
root=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('idx',root/'scripts/indexnow.py')
idx=importlib.util.module_from_spec(spec);spec.loader.exec_module(idx)
key='test-key-12345678';base=idx.BASE
def http(code):return HTTPError(idx.ENDPOINTS[0],code,'test',{},io.BytesIO(b'example response'))
def response(code):
    r=MagicMock();r.__enter__.return_value.status=code;return r
with tempfile.TemporaryDirectory() as d:
    p=pathlib.Path(d);state=p/'accepted.json'
    (p/'index.html').write_text('first');(p/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base+'</loc></url></urlset>')
    assert idx.prepare(p,base,key,accepted_path=state)==[base]
    data=(p/'indexnow-manifest.json').read_bytes();digest=hashlib.sha256(data).hexdigest()
    assert idx.prepare(p,base,key,accepted_path=state)==[base] # failed submission is not forgotten
    with patch.object(idx,'verify_published',return_value=data),patch.object(idx.time,'sleep'),patch.object(idx.urllib.request,'urlopen',side_effect=[http(403),http(403),response(200)]) as send:
        assert idx.notify(key,[base],digest,state)
        assert [c.args[0].full_url for c in send.call_args_list]==[idx.ENDPOINTS[0],idx.ENDPOINTS[0],idx.ENDPOINTS[1]]
    assert state.read_bytes()==data and idx.prepare(p,base,key,accepted_path=state)==[]
    (p/'index.html').write_text('next');assert idx.prepare(p,base,key,accepted_path=state)==[base]
    with patch.object(idx,'verify_published',return_value=data),patch.object(idx.urllib.request,'urlopen',side_effect=http(429)) as send:
        assert not idx.notify(key,[base],digest,state) and send.call_count==1
    assert state.read_bytes()==data
    with patch.object(idx,'get',side_effect=[b'wrong',key.encode(),data]),patch.object(idx.time,'sleep'):
        assert idx.verify_published(key,digest)==data
    with patch.object(idx,'get',return_value=b'wrong'),patch.object(idx.time,'sleep'),patch.object(idx.urllib.request,'urlopen') as send:
        try:idx.notify(key,[base],digest,state)
        except ValueError:pass
        else:raise AssertionError('unverified key submitted')
        assert not send.called
    with patch.object(idx,'verify_published',return_value=data),patch.object(idx.urllib.request,'urlopen',return_value=response(202)):
        assert idx.notify(key,[base],digest,state)
print('IndexNow acknowledgment cache, bounded retry, Bing fallback, rate-limit stop and live manifest verification passed.')
