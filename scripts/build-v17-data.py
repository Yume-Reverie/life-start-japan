#!/usr/bin/env python3
"""Generate municipality suggestions from installed Japan Post shards, and contextual Japanese ruby from site-authored JS strings. No visitor data."""
import pathlib,json,re,collections,argparse
P=argparse.ArgumentParser();P.add_argument('--root',default='.');P.add_argument('--without-tokenizer',action='store_true');P.add_argument('--keep-vendor',action='store_true',help='Reuse the existing tokenizer and PDF reader when rebuilding locally');a=P.parse_args();root=pathlib.Path(a.root)
municipal=collections.defaultdict(set)
for p in (root/'assets/postal').glob('[0-9][0-9][0-9].json'):
    for addresses in json.loads(p.read_text(encoding='utf8')).values():
        for address in addresses:
            parts=address.split(' ',2)
            if len(parts)==3 and parts[0] and parts[1]: municipal[parts[0]].add(parts[1]);
            # Postal data often uses a designated city's ward; include the city too.
            if len(parts)==3 and re.match(r'^.+市.+区$',parts[1]): municipal[parts[0]].add(parts[1].split('市',1)[0]+'市')
terms=collections.defaultdict(set);phrases={};ambiguous=set();kanji=re.compile(r'[\u3400-\u9fff々]');kana=re.compile(r'[ぁ-ゖァ-ヺ]');
if not a.without_tokenizer:
    from janome.tokenizer import Tokenizer
    tok=Tokenizer()
    # Conservative scan of string literals, including Japanese sentences only. Do not treat Chinese as Japanese.
    literal=re.compile(r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"")
    texts=set()
    for f in root.glob('*.js'):
        if f.name in ('v17-generated.js','v2500-readings.js','v2500-verses.js','v2500-catalog.js','v2600-index.js','sw.js','hant.js'):continue
        for match in literal.finditer(f.read_text(encoding='utf8')):
            s=match.group()[1:-1]
            if 1<=len(s)<=320 and kanji.search(s) and (kana.search(s) or re.fullmatch(r'[\u3400-\u9fff々・、。・　 0-9（）()／/]+',s)) and not re.search(r'[<>\\\[\]{}]|https?://',s):texts.add(s)
    # Resource names and descriptions are structured; collect the explicit Japanese fields.
    resource_src=(root/'resource-directory-data.js').read_text(encoding='utf8')
    resource_rows=json.loads(resource_src.split('const LS13_RESOURCES=',1)[1].strip().rstrip(';'))
    explicit={r[5] for r in resource_rows if len(r)>5 and kanji.search(r[5])}
    # Only Japanese-script resource names with kana are safe to treat as Japanese independently of UI language.
    explicit.update(r[1] for r in resource_rows if kana.search(r[1]) and kanji.search(r[1]))
    texts.update(explicit)
    for s in sorted(texts):
        spans=[];pos=0
        for t in tok.tokenize(s):
            word=t.surface; reading=t.reading
            if kanji.search(word) and reading!='*' and re.fullmatch('[ァ-ヺー]+',reading):
                hira=''.join(chr(ord(c)-96) if 'ァ'<=c<='ヶ' else c for c in reading)
                spans.append([pos,pos+len(word),hira]);
                if len(word)>=2 and (kana.search(s) or s in explicit):terms[word].add(hira)
            pos+=len(word)
        if spans and pos==len(s):phrases[s]=spans
# Conflicting token readings excluded from context-free fallback.
output={'LSJ_MUNICIPALITIES':{k:sorted(v) for k,v in sorted(municipal.items())},'LSJ_READING_TERMS':{k:next(iter(v)) for k,v in sorted(terms.items()) if len(v)==1},'LSJ_READING_PHRASES':phrases}
# Keep common readings on hand. Contextual spans are only used with furigana enabled.
import hashlib
payload='globalThis.LSJ_READING_PHRASES='+json.dumps(output.pop('LSJ_READING_PHRASES'),ensure_ascii=False,separators=(',',':'))+';\n'
(root/'v2500-readings.js').write_bytes(payload.encode('utf8'))
output['LSJ_READING_REV']=hashlib.sha256(payload.encode('utf8')).hexdigest()[:16]
(root/'v17-generated.js').write_text('/* Generated from installed Japan Post data and site text using Janome (Apache-2.0, MeCab-IPADIC). */\n'+''.join('globalThis.'+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';\n' for k,v in output.items()),encoding='utf8')
print('Municipality suggestions:',sum(map(len,municipal.values())),'Japanese terms:',len(output['LSJ_READING_TERMS']),'contextual strings:',len(phrases))

# Pinned browser Japanese tokenizer, generated at build time, never downloaded on
# behalf of a user's input. npm pack verifies registry package integrity.
if not a.without_tokenizer and not a.keep_vendor:
    import subprocess, tempfile, tarfile, shutil
    vendor=root/'assets/furigana'
    vendor.mkdir(parents=True,exist_ok=True)
    (vendor/'dict').mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['npm','pack','kuromoji@0.1.2','--ignore-scripts','--pack-destination',tmp],check=True)
        with tarfile.open(pathlib.Path(tmp)/'kuromoji-0.1.2.tgz','r:gz') as package:
            mapping={'package/build/kuromoji.js':'kuromoji.js','package/LICENSE-2.0.txt':'LICENSE-2.0.txt','package/NOTICE.md':'NOTICE.md'}
            for name in package.getnames():
                if re.fullmatch(r'package/dict/[a-z_]+\.dat\.gz',name):
                    mapping[name]='dict/'+name.rsplit('/',1)[-1]
            assert len(mapping)==15,sorted(mapping)
            for name,dest in mapping.items():
                with package.extractfile(name) as src, (vendor/dest).open('wb') as target:
                    shutil.copyfileobj(src,target)
    print('Local Kuromoji 0.1.2 browser tokenizer and dictionaries prepared.')

# On-demand PDF.js reader. Build assets are public library code, never textbook files.
if not a.without_tokenizer and not a.keep_vendor:
    vendor=root/'assets/pdf-reader'
    vendor.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['npm','pack','pdfjs-dist@5.4.624','--ignore-scripts','--pack-destination',tmp],check=True)
        with tarfile.open(pathlib.Path(tmp)/'pdfjs-dist-5.4.624.tgz','r:gz') as package:
            files={'package/legacy/build/pdf.mjs':'pdf.mjs','package/legacy/build/pdf.worker.mjs':'pdf.worker.mjs','package/LICENSE':'LICENSE'}
            for member in package.getmembers():
                if member.isfile() and re.fullmatch(r'package/(?:cmaps|standard_fonts|wasm|iccs)/[A-Za-z0-9_.-]+',member.name):
                    files[member.name]=member.name.removeprefix('package/')
            for name,dest in files.items():
                target=vendor/dest
                target.parent.mkdir(parents=True,exist_ok=True)
                with package.extractfile(name) as src, target.open('wb') as out:
                    shutil.copyfileobj(src,out)
    print('Local PDF.js 5.4.624 legacy-compatible reader and support assets prepared.')
