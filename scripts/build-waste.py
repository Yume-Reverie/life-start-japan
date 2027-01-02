"""Normalize official collection tables. Run with a fresh cache directory, Python 3 + lxml.
Review municipal notices (including the linked Nerima and Shinjuku PDFs) before
renewing dates. Never infer closures from the Japanese public holiday calendar.
"""
from pathlib import Path
import sys, json, re, time, urllib.request, unicodedata
from lxml import html

cache = Path(sys.argv[1])
cache.mkdir(exist_ok=True, parents=True)
N = "https://www.city.nerima.tokyo.jp/kurashi/gomi/wakekata/ichiran/"
O = "https://www.city.osaka.lg.jp/contents/wdu150/trashmap/text/"
Y = "https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/gomi/shushuyobi/"
S = "https://www.city.shinjuku.lg.jp/seikatsu/file09_01_00001.html"
notices = {
    "練馬区": "https://www.city.nerima.tokyo.jp/kurashi/gomi/oshirase/nennmatunensi.html",
    "新宿区": "https://www.city.shinjuku.lg.jp/seikatsu/seiso01_001002_00005.html",
    "大阪市": "https://www.city.osaka.lg.jp/kankyo/page/0000519901.html",
    "横浜市": Y.replace("shushuyobi/", "nenmatsunenshi.html"),
    "文京区": "https://www.city.bunkyo.lg.jp/b039/p001003.html",
    "川崎市": "https://www.city.kawasaki.jp/300/page/0000191682.html"
}
data = dict(start="2026-12-25", end="2027-03-31", cities={}, rules=[])
for city, url in notices.items():
    start = "2027-01-01" if city in ("大阪市", "川崎市") else "2026-12-31"
    data["cities"][city] = dict(notice=url, closed=[[start, "2027-01-03"]], wards={})

def get(name, url):
    file = cache/name
    if not file.exists():
        time.sleep(.45)
        with urllib.request.urlopen(url, timeout=35) as r:
            file.write_bytes(r.read())
    return html.fromstring(file.read_bytes(), parser=html.HTMLParser(encoding="utf8"))

def rows(h):
    for r in h.xpath("//table/tr|//table/tbody/tr"):
        yield [" ".join(c.text_content().split()) for c in r.xpath("th|td")]

def ward(city, name, url):
    w = dict(url=url, towns={})
    data["cities"][city]["wards"][name] = w
    return w["towns"]

def add(towns, town, chome, detail, rule):
    options = towns.setdefault(town, {}).setdefault(chome or "全域", {})
    key = detail or "その他"
    if rule not in data["rules"]:
        data["rules"].append(rule)
    rid = data["rules"].index(rule)
    options[key] = rid if options.get(key, rid) == rid else -1

def day(raw):
    if raw == "*":
        return ""
    days = "".join(str("日月火水木金土".index(d)) for d in raw.split("（")[0] if d in "月火水木金土")
    nth = "".join(re.findall("[0-9]", raw.split("（")[0]))
    assert days and nth in ("", "13", "24"), raw
    return days + (":" + nth if nth else "")

def split_area(label):
    # The first numeric range describes chome. Keep building and lot notes intact.
    label = unicodedata.normalize("NFKC", label).replace("丁目・", "・").replace("〜", "~")
    label = label.replace("長津田みなみ台7-","長津田みなみ台7丁目")
    m = re.fullmatch(r"([^0-9(【※]*)([0-9・~から]+丁目)?(.*)", label)
    town, nums, detail = m.groups()
    if detail.startswith("(") and detail.endswith(")"):
        detail = detail[1:-1]
    if detail == "10の一部と笹下2丁目30の一部":
        yield town,"2丁目","30の一部"
        detail = "10の一部"
    if not nums:
        yield town, "", detail
    else:
        for n in nums[:-2].replace("から", "~").split("・"):
            span = n.split("~")
            for number in range(int(span[0]), int(span[-1])+1):
                yield town, str(number)+"丁目", detail

index = get("O.html", O+"index.html")
for href in index.xpath('//a[starts-with(@href,"ward/")]/@href'):
    doc = get("os-"+href.split("/")[-1], O+href)
    path = []
    for x in doc.xpath("//h2")[0].getparent():
        if x.tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            path = path[:int(x.tag[1])-1]+[x.text_content().strip()]
            if x.tag == "h1" and path[0]:
                towns = ward("大阪市", path[0], O+href)
        elif x.tag == "ul" and len(path) >= 2:
            labels = {"普通ごみ":"normal", "資源ごみ":"osaka", "プラスチック資源":"plastic", "古紙衣類":"paper", "雑ごみ":"misc"}
            rule = {}
            for li in x.xpath("li"):
                name, text = li.text_content().split("：")
                rule[labels[name]] = day(text)
            has_chome = len(path)>2 and path[2].endswith("丁目")
            add(towns, path[1], path[2] if has_chome else "", " ".join(path[3 if has_chome else 2:]), rule)

towns = ward("練馬区", "練馬区", N+"index.html")
for href in sorted(set(get("N.html", N+"index.html").xpath('//a[contains(@href,"_gyochiiki.html")]/@href'))):
    name = href.split("/")[-1]
    for row in rows(get(name, N+name)):
        if len(row)!=8 or row[0]=="町 名":
            continue
        rule = dict(zip(["burn","nonburn","pack","bottle","pet"],map(day,row[2:7])))
        for portion in re.split(r" (?=\d+丁目)",row[1]):
            for _, chome, detail in split_area(portion) if portion[0].isdigit() else [("", "", portion)]:
                add(towns,row[0],chome,"" if detail in ("全域","下記地域を除く") else detail,rule)

towns = ward("新宿区", "新宿区", S)
for row in rows(get("sj.html", S)):
    if len(row)==7:
        rule = dict(zip(["resource","burn","metal"],map(day,row[2:5])))
        for town, chome, detail in split_area(row[1]):
            add(towns,town,chome,detail,rule)

wards = {a.get("href").split("shushuyobi/")[-1].split("/")[0] for a in
         get("Y.html", Y+"index.html").xpath('//a[contains(@href,"shushuyobi/")]') if "区の収集曜日" in a.text_content()}
for w in sorted(wards):
    url = Y+w+"/"
    doc = get("y-"+w+"-index.html",url+"index.html")
    name = doc.xpath("//h1")[0].text_content().split("の収集曜日")[0].strip()
    towns = ward("横浜市", name, url+"index.html")
    links = doc.xpath('//a[contains(@href,"/shushuyobi/'+w+'/")]/@href')
    for file in sorted({a.split("/")[-1] for a in links if a.endswith(".html")} | {"index.html"}):
        for row in rows(get("y-"+w+"-"+file,url+file)):
            if len(row)==3 and row[1]=="平楽":
                add(towns,row[1],"","",{})
            elif len(row)==8 and row[2]!="月曜日":
                rule = {key:"".join(str(i) for i,s in enumerate(row[2:],1) if s==kind) for key,kind in
                        [("burn","燃やすごみ"),("bcp","缶・びん・ペットボトル"),("plastic","プラスチック資源")]}
                assert sorted("".join(rule.values())) and sorted(map(len,rule.values()))==[1,1,2]
                for town, chome, detail in split_area(row[1].lstrip("※")):
                    add(towns,town,chome,detail,rule)

def normalized(text):
    return "".join(unicodedata.normalize("NFKC", text).split())

def add_chome(towns, name, numbers, detail, rule):
    match = re.fullmatch(r"(\d+)~(\d+)", numbers)
    ids = range(int(match[1]), int(match[2])+1) if match else numbers.split("・")
    for number in ids:
        add(towns, name, f"{int(number)}丁目", detail, rule)

# The first column in Bunkyo spans several rows. Koishikawa has split blocks.
B = "https://www.city.bunkyo.lg.jp/b039/p000926/index.html"
towns = ward("文京区", "文京区", B)
remaining = 0
for tr in get("bunkyo.html", B).xpath("//table//tr")[2:]:
    cells = tr.xpath("td|th")
    if not remaining:
        first = cells.pop(0)
        town = normalized(first.text_content())
        remaining = int(first.get("rowspan", 1))
    remaining -= 1
    area, burn, nonburn, paper, plastic = [normalized(c.text_content()) for c in cells]
    numbers, block = area.split("丁目")
    add_chome(towns, town, numbers, block.replace("~", "～")+"番" if block else "",
              dict(burn=day(burn), nonburn=day(nonburn), bunkyo=day(paper), plastic=day(plastic)))
assert not remaining and len(towns) == 19

# Kawasaki lists small metal together with bulk pickups. Only model small metal.
for idx, number in enumerate([12570, 12568, 12561, 12577]):
    url = f"https://www.city.kawasaki.jp/300/page/{number:010d}.html"
    for table in get(f"k{idx}.html", url).xpath("//table"):
        name = normalized(table.xpath("preceding::h2[1]")[0].text_content())
        towns = ward("川崎市", name, url)
        header, *lines = table.xpath(".//tr")
        columns = [normalized(c.text_content()).replace("ぺ", "ペ") for c in header.xpath("th|td")]
        assert columns[1:] == ["町名", "普通ごみ", "空き缶ペットボトル空きびん使用済み乾電池",
                               "ミックスペーパー", "プラスチック資源", "粗大ごみ小物金属"]
        for line in lines:
            _, label, normal, items, paper, plastic, metal = [
                normalized(c.text_content()) for c in line.xpath("td|th")]
            rule = dict(normal=day(normal), kawasaki=day(items), mixedPaper=day(paper),
                        plastic=day(plastic), smallMetal=day(metal))
            assert rule["smallMetal"].endswith((":13", ":24"))
            group = re.fullmatch(r"(.+?)([\d~・]+)丁目", label)
            if group:
                add_chome(towns, group[1], group[2], "", rule)
            elif label.endswith("号棟"):
                assert label.startswith("河原町団地")
                add(towns, "河原町団地", "", label[5:].replace("~", "～"), rule)
            else:
                add(towns, label, "", "", rule)

for city, record in data["cities"].items():
    assert len(record["wards"]) == {"大阪市":24, "横浜市":18, "川崎市":7}.get(city,1)
    total = 0
    for w in record["wards"].values():
        assert w["towns"]
        for town, areas in w["towns"].items():
            assert town
            if "全域" in areas and len(areas)>1:
                areas["丁目なし"] = areas.pop("全域")
            total += len(areas)
            for chome, opts in areas.items():
                # Ambiguous sub-blocks and conflicting addresses need a local check.
                if any("一部" in k or "1か所" in k for k in opts) and (len(set(opts.values()))>1 or len(opts)==1):
                    for key in opts:
                        if "一部" in key or "1か所" in key or "除く" in key or "以外" in key or key=="その他":
                            opts[key] = -1
                if len(set(opts.values()))==1 and (city=="大阪市" or "その他" in opts):
                    areas[chome] = next(iter(opts.values()))
                elif "その他" in opts:
                    opts["その他"] = opts.pop("その他")
    print(city, total)
    assert total >= (60 if city == "文京区" else 81)
out = Path(__file__).resolve().parents[1]/"waste-data.js"
out.write_text("// Generated by scripts/build-waste.py from municipal timetables.\nwindow.WasteData="+
               json.dumps(data,ensure_ascii=False,separators=(",",":"))+";\n",encoding="utf8",newline="\n")
