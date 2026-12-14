import sys, tempfile, pathlib,json,subprocess,shutil
script=pathlib.Path(__file__).resolve().parent.parent/'scripts/build-offline-catalog.py'
with tempfile.TemporaryDirectory() as t:
 p=pathlib.Path(t);(p/'version.json').write_text('{"version":"1.6.2"}')
 def write(name,obj,js=False):
  x=p/name;x.parent.mkdir(parents=True,exist_ok=True);x.write_text(('window.test=' if js else '')+json.dumps(obj)+(';' if js else ''))
 write('assets/postal/SOURCES.json',{'postalCodes':1,'shards':1,'builtUTC':'test'});write('assets/postal/100.json',{'1000001':['test']})
 write('assets/han/unihan-index.js',{'count':1,'shards':['66'],'guangyunSha256':'test'},True);write('assets/han/unihan-66.js',{'明':{}},True)
 write('assets/han-extra/index.js',{'count':1,'shards':['66'],'buildId':'test-v'},True);write('assets/han-extra/extra-66.js',{'明':{}},True)
 write('assets/han-baxter/index.js',{'count':1,'shards':['66'],'guangyunSha256':'test'},True);write('assets/han-baxter/baxter-66.js',{'明':['mjaeng']},True)
 subprocess.run([sys.executable,str(script),t],check=True);c=json.loads((p/'offline-catalog.json').read_text());assert [x['id'] for x in c['packs']]==['postal','han','extra','baxter'];assert c['packs'][2]['files'][0]['url'].endswith('?v=test-v');assert all(len(f['sha256'])==64 for x in c['packs'] for f in x['files']);print('four dataset manifests, shard URL versions and SHA passed')
 (p/'assets/han-extra/extra-66.js').unlink();assert subprocess.run([sys.executable,str(script),t],capture_output=True).returncode!=0;print('missing shard correctly rejected')
