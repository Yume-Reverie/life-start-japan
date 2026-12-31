"""Rebuild the theme fragments inside the editable SVGs and their CSS bindings.

Edit paths and their ordinary hex fallback colors in assets/. One shared drawing
per subject keeps the offline package small. SVGs without a fragment stay valid.
"""
from pathlib import Path
from colorsys import rgb_to_hls
import re
import xml.etree.ElementTree as ET

site = Path(__file__).resolve().parents[1]
# Ink, shade, middle, foliage, sky, paper, roof, clay, sunlight, light.
palettes = {
    'washi': '273949 475a73 668199 879d94 b9cbce fff9e9 99382c d95636 f3ae5d f9d8af',
    'seiran': '173c37 265548 497769 7b9d82 b9cbb7 fdfae8 7d513c af7043 d9ad65 ead7a4',
    'editorial': '20282d 30383c 335761 88a599 bdcfc1 fff9e9 922a1c e33a1c f7aa31 fdd499',
    'frost': '2d3654 435377 7290b2 96bada cde6ef fdfdff 70517a a472a2 dba6be f5dceb',
    'aurora': '111e42 293870 486b9e 48dfc4 9df3ea eafaff 885fc4 e29ada ffb360 ffe2a3',
    'aero': '072f56 005184 018cb1 19c6bf 8ce1ee f4fdff 9d392c f56337 ffbd27 ffe19a',
}
subjects = ('brand-mark chapters desks folio foothills guide-card guide-health guide-home '
            'guide-office journey journey-marks ledger scene-care scene-day scene-route '
            'scene-study scene-tools scene-town study-marks folio/abacus folio/aid '
            'folio/atlas folio/daybook folio/district folio/harbor-clock folio/neighborhood '
            'folio/port folio/stationery folio/tally folio/transit folio/wayfinder').split()
sprites = {'chapters','desks','folio/neighborhood','folio/stationery'}
marker = '/* Illustration bindings (scripts/build-illustrations.py) */'
bindings = []

def tint(match):
    value = match[2]
    rgb = value[1:]
    if len(rgb)==3:
        rgb = ''.join(c*2 for c in rgb)
    h,l,s = rgb_to_hls(*(i/255 for i in bytes.fromhex(rgb)))
    if l > .93:
        i = 5
    elif s > .24 and (h < .15 or h > .88) and l > .25:
        i = 9 if l > .79 else 8 if h > .079 and h < .15 else 6 if l < .425 else 7
    else:
        i = sum(l > stop for stop in (.24,.36,.51,.67,.84))
    return match[1] + f'var(--c{i},{value})'

def rebuild(subject):
    path = site/'assets'/(subject+'.svg')
    raw = re.sub(r'<!-- palette -->.*?<!-- /palette -->\n?', '',path.read_text('utf8'), flags=re.S)
    raw = re.sub(r'var\(--c\d,(#[0-9a-fA-F]+)\)',r'\1',raw)
    raw = raw.replace('<g class="print-finish">','').replace('</g><!-- /finish -->','')
    root=ET.fromstring(raw)
    ids=[n.get('id') for n in root if n.get('id')] if subject in sprites else ['']
    # A paint server referenced from a shape inherits the variables through defs.
    raw = re.sub(r'((?:fill|stroke|stop-color)(?:="|:))(#[0-9a-fA-F]{3,6})\b',tint,raw)
    rules, anchors = [],[]
    for theme, colors in palettes.items():
        tone = colors.split()
        if subject == 'brand-mark' and theme in ('aero','aurora'):
            tone[6:8]=['cafafa','ffffff' if theme=='aero' else '5ce6c6']
        properties=';'.join(f'--c{i}:#{color}' for i,color in enumerate(tone))
        rules.append(f'.{theme}:target~*{{{properties}}}')
        for key in ids:
            target = theme+('-'+key if key else '')
            anchors.append(f'<desc class="{theme}" id="{target}"/>')
            if key:
                rules.append(f'#{target}:target~#{key}{{display:inline}}')
            title=subject.split('/')[-1]
            if title=='stationery':title='sign'
            bindings.append((theme,title+('-'+key if key else ''),f'assets/{subject}.svg#{target}'))
    # Use a different finish on the same drawing. Keep very small line details crisp.
    rules.extend([
        '.editorial:target~:is(path,rect,circle,polygon):not([stroke]):not([fill="none"]){stroke:#29261e;stroke-width:.55;paint-order:stroke fill}',
        '.seiran:target~:is(path,rect,circle,g){stroke-linejoin:round;stroke-linecap:round}',
        '.frost:target~:is(path,rect,circle,g){fill-opacity:.89}',
        '.aero:target~:is(path,rect,circle,polygon):not([stroke]){stroke:#efffff;stroke-width:.45;paint-order:stroke fill}',
    ])
    pos=raw.index('>',raw.index('<svg'))+1
    body = raw[pos:]
    finish = ''
    if subject not in sprites and subject not in ('brand-mark','journey','study-marks','journey-marks','foothills'):
        # Filter the small illustration once, never the surrounding text or panel.
        finish = """<defs>
<filter id="pigment" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="2" seed="37" result="grain"/>
<feDisplacementMap in="SourceGraphic" in2="grain" scale="2" xChannelSelector="R" yChannelSelector="G" result="wash"/>
<feComposite in="grain" in2="wash" operator="in" result="speckle"/>
<feComposite in="wash" in2="speckle" operator="arithmetic" k2=".85" k3=".23"/>
</filter></defs>"""
        rules.extend([
            '.washi:target~.print-finish,.seiran:target~.print-finish{filter:url(#pigment)}',
            '.aurora:target~.print-finish{filter:drop-shadow(0 0 4px #8fffe962)}',
            '.frost:target~.print-finish{filter:drop-shadow(0 3px 2px #53619339)}',
            '.editorial:target~.print-finish{filter:drop-shadow(2px 2px #6d351529)}',
        ])
        body = '<g class="print-finish">'+body.replace('</svg>','</g><!-- /finish --></svg>')
    data=raw[:pos]+'<!-- palette --><style>'+''.join(rules)+'</style>'+finish+''.join(anchors)+'<!-- /palette -->\n'+body
    ET.fromstring(data)
    path.write_bytes(data.encode('utf8'))

for name in subjects:
    rebuild(name)
css=site/'folio.css'
text=css.read_text('utf8').split(marker)[0].rstrip()+'\n\n'+marker+'\n'
for name in palettes:
    text+=':root[data-theme='+name+']{\n'
    text+=''.join(f' --pic-{key}:url({url});\n' for theme,key,url in bindings if theme==name)
    text+='}\n'
css.write_bytes(text.encode('utf8'))
