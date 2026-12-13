#!/usr/bin/env python3
"""Test mirror failure handling and byte-preserving copies without a network."""
import importlib.util
import pathlib
import tempfile
import hashlib

root=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('pdf_mirrors',root/'scripts/build-pdf-mirrors.py')
m=importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
with tempfile.TemporaryDirectory() as tmp:
    out=pathlib.Path(tmp)
    sample=b'%PDF-1.4\nsynthetic test bytes\n%%EOF\n'
    def fetch(e):
        return sample if e['id']=='sbc-0087' else b'<html>not a PDF</html>'
    rows=m.build(out,fetch)['entries']
    assert len(rows)==5 and sum(x['available'] for x in rows)==1
    assert len({x['id'] for x in rows})==5
    assert {x['level'] for x in rows}=={1,2,3}
    assert {x['license'] for x in rows}=={'CC BY 3.0','CC BY 4.0'}
    assert (out/'sbc-0087.pdf').read_bytes()==sample
    assert rows[0]['sha256']==hashlib.sha256(sample).hexdigest()
    assert all(not (out/(x['id']+'.pdf')).exists() for x in rows if not x['available'])
    assert all(not x['available'] for x in m.build(out,lambda e:b'bad')['entries'])
    assert not (out/'sbc-0087.pdf').exists()
print('PDF mirror byte preservation, availability and invalid response tests passed.')
