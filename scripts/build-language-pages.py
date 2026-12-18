#!/usr/bin/env python3
"""Build each localized homepage from the same application shell as the root."""
import argparse, pathlib, html, re, json
LEGACY='https://yume-reverie.github.io/life-start-japan/'
CUSTOM='https://lifestartjapan.com/'
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--root',type=pathlib.Path,default=pathlib.Path('.'))
parser.add_argument('--site-url',choices=[LEGACY,CUSTOM],default=LEGACY)
args=parser.parse_args();root=args.root;base=args.site_url
output=root/'languages';output.mkdir(parents=True,exist_ok=True)
# Only rewrite the two allowed canonical URL bases inside the document head.
index=root/'index.html'; original=index.read_text(encoding='utf-8')
head,sep,body=original.partition('</head>')
if not sep: raise ValueError('Missing index head')
head=head.replace(LEGACY,base).replace(CUSTOM,base)
if f'<link rel="canonical" href="{base}">' not in head or f'<meta property="og:url" content="{base}">' not in head:
    raise ValueError('Index canonical/OG metadata missing')
data=json.loads(pathlib.Path(__file__).with_name('brand.json').read_text('utf-8'))
texts={k:(v['title'],v['desc'],v['open']) for k,v in data.items()}
runtime={l:{k:c[k] for k in ('title','desc','about','release','languageNames','languageNote','release263')} for l,c in data.items()}
(root/'brand-meta.js').write_text('// Generated from scripts/brand.json\nglobalThis.LSJBrand='+json.dumps(runtime,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
# Keep the same reciprocal hreflang set and all app resources on both hosts.
# The relative base resolves scripts, styles, the manifest and lazy data at site root.
def replace_one(source, pattern, value):
    result, count = re.subn(pattern, lambda _: value, source, flags=re.S)
    if count != 1:
        raise ValueError(f'Expected exactly one {pattern}, found {count}')
    return result

head=re.sub(r'<!-- lsj-discovery-schema -->.*?<!-- /lsj-discovery-schema -->', '', head, flags=re.S)
label='LifeStart Japan | '+html.escape(data['ja']['title'])
summary=html.escape(data['ja']['desc'])
head=replace_one(head,'<title>.*?</title>',f'<title>{label}</title>')
head=replace_one(head,'<meta name="description" content="[^"]*">',f'<meta name="description" content="{summary}">')
for name,value in [('title',label),('description',summary)]:
    head=replace_one(head,f'<meta property="og:{name}" content="[^"]*">',f'<meta property="og:{name}" content="{value}">')
index.write_text(head+sep+body,encoding='utf-8')
for c, (title, desc, cta) in texts.items():
    url = base + 'languages/' + c + '.html'
    label = 'LifeStart Japan | ' + html.escape(title)
    summary = html.escape(desc)
    local = replace_one(head, '<html lang="ja">', f'<html lang="{c}">')
    local = replace_one(local, '<meta charset="utf-8">', f'<meta charset="utf-8"><base href="../" data-locale="{c}">')
    local = replace_one(local, '<title>.*?</title>', f'<title>{label}</title>')
    local = replace_one(local, '<meta name="description" content="[^"]*">', f'<meta name="description" content="{summary}">')
    local = local.replace(f'rel="canonical" href="{base}"', f'rel="canonical" href="{url}"')
    for name, value in [('url', url), ('title', label), ('description', summary)]:
        local = replace_one(local, f'<meta property="og:{name}" content="[^"]*">', f'<meta property="og:{name}" content="{value}">')
    # Rebuilding from a previously staged index must not copy root-only structured data.
    local = re.sub(r'<!-- lsj-discovery-schema -->.*?<!-- /lsj-discovery-schema -->', '', local, flags=re.S)
    fallback = (f'<noscript><p>{summary}</p><a href="discover/{c}/index.html">{html.escape(title)}</a>'
                f' · <a href="?lang={c}">{html.escape(cta)}</a></noscript>')
    body_locale = replace_one(body, '<a id="brand-about"[^>]*>.*?</a>', f'<a id="brand-about" class="seo-discover-link" href="about/{c}.html">{html.escape(data[c]["about"])}</a>')
    content = replace_one(body_locale, '<noscript>.*?</noscript>', fallback)
    content = replace_one(content, '<h1 id="hero-title">.*?</h1>', f'<h1 id="hero-title">{html.escape(title)}</h1>')
    content = replace_one(content, '<p id="hero-description">.*?</p>', f'<p id="hero-description">{summary}</p>')
    (output/f'{c}.html').write_text(local+sep+content, encoding='utf-8')
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{base}{x}</loc></url>' for x in ['']+[f'languages/{c}.html' for c in texts])+'</urlset>\n',encoding='utf-8')
