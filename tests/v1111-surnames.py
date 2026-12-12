import pathlib,json
root=pathlib.Path(__file__).resolve().parent.parent
d=json.loads((root/'scripts/surnames-data.json').read_text())
assert [x['year'] for x in d['china']]==[2019,2020]
for c in d['china']:
    assert len(set(c['ranks']))==len(c['ranks'])==100
    assert ''.join(c['ranks'][:10])=='王李张刘陈杨黄赵吴周'
    assert c['source'].startswith('https://') and c['table'].startswith('https://')
    assert not 'people' in c
assert d['china'][0]['ranks'][18:20]==['高','罗'] and d['china'][1]['ranks'][18:20]==['罗','高']
assert d['china'][0]['ranks'][26:28]==['邓','韩'] and d['china'][1]['ranks'][26:28]==['韩','邓']
assert d['china'][0]['ranks'][-4:]==['欧','莫','孔','向'] and d['china'][1]['ranks'][-4:]==['莫','孔','向','常']
assert [x['snapshot'] for x in d['japan']]==['2024-09-18','2025-09-17','2026-04-22','2026-10']
assert [sum(r['estimatedPeople'] for r in x['rows']) for x in d['japan'][:3]]==[22850000,22677000,22507000]
for j,n in zip(d['japan'],[30,30,30,10]):
    rs=j['rows'];assert len(rs)==len({r['surname'] for r in rs})==n;assert [r['rank'] for r in rs]==list(range(1,n+1));assert [r['estimatedPeople'] for r in rs]==sorted([r['estimatedPeople'] for r in rs],reverse=True);assert j['source'].startswith('https://')
assert [r['estimatedPeople'] for r in d['japan'][-1]['rows']]==[1782000,1732000,1351000,1284000,1029000,1020000,1005000,1003000,989000,855000]
print('Surname data: 200 household-registration ranks, 100 dated estimated ranks, annual totals, ordering and sources checked.')

c=d['extended']['china'];j=d['extended']['japan'];assert c['year']==2013 and j['snapshot']=='2026-04'
assert len(c['ranks'])==len(set(c['ranks']))==400 and len(j['ranks'])==len(set(j['ranks']))==500
assert c['ranks'][138]=='包' and c['ranks'][190]=='卓' and c['ranks'][-1]=='由'
assert j['ranks'][349]=='大場' and j['ranks'][499]=='小嶋'
assert '暂' in c['note'] and '名字由来net' in j['reference']
print('Extended historical/estimated surname data: 400 China, 500 Japan; unique names and source labels checked.')
