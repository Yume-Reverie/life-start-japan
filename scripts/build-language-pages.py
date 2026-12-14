#!/usr/bin/env python3
"""Localized static entry pages for crawlers and users, with real translated summaries."""
import argparse, pathlib, html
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
index.write_text(head+sep+body,encoding='utf-8')
texts={
'ja':('日本生活スタートナビ','日本での生活を支える多言語ガイド。行政手続き、住まい、仕事、学習、緊急連絡、便利ツールをまとめています。','日本語でサイトを開く'),
'zh-CN':('日本生活指南','在日本生活的多语言指南，涵盖行政手续、住房、工作、学习、紧急联系与生活实用工具。','打开简体中文版'),
'zh-Hant':('日本生活指南','在日本生活的多語言指南，涵蓋行政手續、住房、工作、學習、緊急聯絡與生活實用工具。','開啟繁體中文版'),
'en':('Life in Japan guide','Multilingual practical guidance for everyday life in Japan, including administrative procedures, housing, work, study, emergency contacts and useful tools.','Open in English'),
'ko':('일본 생활 가이드','일본 생활에 필요한 행정 절차, 주거, 일자리, 학습, 긴급 연락처와 생활 도구를 제공하는 다국어 안내입니다.','한국어로 열기'),
'vi':('Hướng dẫn cuộc sống tại Nhật Bản','Hướng dẫn đa ngôn ngữ về thủ tục hành chính, nhà ở, việc làm, học tập, liên hệ khẩn cấp và công cụ hữu ích tại Nhật Bản.','Mở bằng tiếng Việt'),
'my':('ဂျပန်နိုင်ငံတွင် နေထိုင်မှုလမ်းညွှန်','ဂျပန်နိုင်ငံတွင် နေထိုင်ရန် လုပ်ထုံးလုပ်နည်းများ၊ အိမ်ရာ၊ အလုပ်၊ သင်ယူမှု၊ အရေးပေါ်ဆက်သွယ်ရန်နှင့် အသုံးဝင်သော ကိရိယာများကို ဘာသာစကားမျိုးစုံဖြင့် ဖော်ပြထားပါသည်။','မြန်မာဘာသာဖြင့် ဖွင့်ရန်')}
links=''.join(f'<link rel="alternate" hreflang="{c}" href="{base}languages/{c}.html">' for c in texts)+f'<link rel="alternate" hreflang="x-default" href="{base}">'
for c,(title,desc,cta) in texts.items():
    e=html.escape;nav=' · '.join(f'<a lang="{x}" href="{x}.html">{e(t[0])}</a>' for x,t in texts.items())
    page=f'''<!doctype html><html lang="{c}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>LifeStart Japan | {e(title)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{base}languages/{c}.html">{links}<link rel="icon" href="../assets/favicon.png"><style>body{{background:#f7f6f2;color:#272422;font:17px/1.8 system-ui,sans-serif;max-width:720px;margin:4rem auto;padding:0 1.4rem}}h1{{font-size:2rem;line-height:1.4;border-left:4px solid #ad392f;padding-left:1rem}}a{{color:#9b3029}}.go{{display:inline-block;background:#9b3029;color:white;padding:.65rem 1.2rem;text-decoration:none;border-radius:4px}}nav{{margin-top:3rem;border-top:1px solid #d9d5cd;padding-top:1rem;font-size:.86rem}}</style><link rel="stylesheet" href="../seo.css"></head><body class="language-entry"><header>LifeStart Japan</header><main><h1>{e(title)}</h1><p>{e(desc)}</p><a class="go" href="../?lang={c}">{e(cta)} →</a></main><nav aria-label="Languages">{nav}</nav></body></html>'''
    (output/f'{c}.html').write_text(page,encoding='utf-8')
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{base}{x}</loc></url>' for x in ['']+[f'languages/{c}.html' for c in texts])+'</urlset>\n',encoding='utf-8')
