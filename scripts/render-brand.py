"""Render original SVG marks and HTML social templates using the project's Chromium."""
import os, pathlib, sys
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'assets'
mark='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<circle cx="74" cy="25" r="17" fill="#F1AE40"/>
<path d="M12 69V43L46 15l37 30v17M31 66V48h14v14" stroke="#992F23" stroke-width="10" stroke-linejoin="round" fill="none"/>
<path fill="#AC3828" d="M7 76Q42 56 75 76Q68 88 45 94H7Z M84 78Q80 88 64 94H89V78Z"/>
<path fill="#B33F30" d="M32 47h12v18H32Z"/>
<g transform="translate(82 61)" fill="#D65C49">''' + ''.join(f'<ellipse transform="rotate({a})" cy="-8" rx="5.7" ry="9"/>' for a in range(0,360,72))+'''<circle fill="#fff7e9" r="3.5"/></g></svg>'''
with sync_playwright() as pw:
    b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_EXECUTABLE']} if os.getenv('CHROMIUM_EXECUTABLE') else {}))
    page=b.new_page()
    # Render the README masthead from the same spring scene and mark as the home page.
    page.set_viewport_size({'width':1280,'height':640})
    page.goto((root/'scripts/github-cover.html').as_uri())
    page.evaluate('Promise.all([...document.images].map(img=>img.decode()))')
    page.evaluate('document.fonts.ready')
    page.screenshot(path=out/'github-cover.png')
    if '--cover-only' in sys.argv:
        b.close()
        sys.exit(0)
    for f,size,scale in [('favicon',64,94),('brand-icon',180,81),('pwa-192',192,81),('pwa-512',512,81),('pwa-maskable',512,64)]:
        page.set_viewport_size({'width':size,'height':size})
        page.set_content(f'<style>body{{margin:0;background:#fff8e9;display:grid;place-items:center}}svg{{width:{scale}%}}</style>'+mark)
        page.screenshot(path=out/(f+'.png'))
    page.set_viewport_size({'width':1200,'height':630})
    art=(out/'fuji-express.svg').read_text('utf8')
    page.set_content('''<!doctype html><meta charset=utf-8><style>
    body{background:#fff7e7;margin:0;color:#183637;font-family:"Segoe UI",Arial,sans-serif}
    .view{position:absolute;inset:auto 0 0;height:67%;overflow:hidden}
    .view svg{width:100%;height:100%}
    .view:after{content:"";position:absolute;inset:0;background:linear-gradient(#fff7e7,transparent 26%)}
    header{position:absolute;top:9%;left:6%;display:flex;align-items:center;gap:27px}
    header svg{width:110px}strong{font-size:85px;letter-spacing:-4px;line-height:1.05}
    p{font:600 31px "Yu Gothic","Meiryo",sans-serif;letter-spacing:3px;margin:10px 0}
    aside{position:absolute;right:6%;top:12%;font-size:23px;font-weight:600;color:#9b3225}
    </style><div class=view>'''+art+'''</div><header>'''+mark+'''<div><strong>LifeStart Japan</strong><p>日本生活スタートナビ</p></div></header><aside>lifestartjapan.com</aside>''')
    page.evaluate('document.fonts.ready')
    page.screenshot(path=out/'share.png')
    b.close()
