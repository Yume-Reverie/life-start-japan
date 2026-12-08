"""Synthetic fixture only. Exercises the same sharding code as full data."""
from pathlib import Path
import tempfile, subprocess, sys, json, zipfile
base=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as td:
    d=Path(td); z=d/'Unihan.zip'; g=d/'廣韻.csv'; out=d/'out'
    with zipfile.ZipFile(z,'w') as f:
        f.writestr('Unihan_Readings.txt','# Unicode version: 17.0.0\nU+5B78\tkMandarin\txué\nU+5B78\tkCantonese\thok6\nU+5B78\tkJapaneseOn\tGAKU\nU+5B78\tkFanqie\t胡覺\nU+6771\tkMandarin\tdōng\n')
        f.writestr('Unihan_Variants.txt','U+5B66\tkTraditionalVariant\tU+5B78\n')
        f.writestr('license.txt','TEST ONLY')
    g.write_text('字頭,反切,小韻號,音韻地位\n學,胡覺,001,TEST ONLY\n學,胡覺,001,TEST ONLY\n東,德紅,002,TEST ONLY\n',encoding='utf8')
    cmd=[sys.executable,str(base/'scripts/import-unihan.py'),str(z),'--guangyun',str(g),'--out',str(out)]
    r=subprocess.run(cmd,capture_output=True,text=True);assert r.returncode!=0 and not out.exists(),'tiny production data must fail'
    subprocess.run(cmd+['--allow-test-fixture'],check=True,capture_output=True)
    m=json.loads((out/'DATA-SOURCES.json').read_text());assert m['count']==3 and m['guangyunCharacters']==2 and m['guangyunRecords']==2
    assert m['coverage']['kMandarin']==2 and m['coverage']['kFanqie']==1
    assert '胡覺' in (out/'unihan-5b.js').read_text() and '德紅' in (out/'unihan-67.js').read_text()
    assert 'TEST ONLY' in (out/'UNICODE-LICENSE.txt').read_text()
    print('v1.2 dictionary builder: synthetic input, full-input guard, counts, deduplication, shards and license preservation passed')
