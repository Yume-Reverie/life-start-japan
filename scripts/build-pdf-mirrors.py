#!/usr/bin/env python3
"""Mirror only individually reviewed, redistributable original PDF files."""
import hashlib
import json
import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets/oer/pdf-mirrors'
LIMIT = 20 * 1024 * 1024
# The original PDF colophons and story pages were reviewed 2026-12-14.
# No official Chinese publisher textbooks are approved for republication.
ENTRIES = (
    dict(id='sbc-0087', title='我喜欢看书', subject='语文 · 中文分级阅读', level=1,
         author='Letta Machoga', illustrator='Wiehan de Jager', translator='dohliam',
         source='https://storybookscanada.ca/stories/zh/0087/',
         pdf='https://storybookscanada.ca/pdf/zh/zh-0087_read.pdf',
         license='CC BY 3.0', licenseUrl='https://creativecommons.org/licenses/by/3.0/',
         pages=10, attribution='African Storybook / Storybooks Canada'),
    dict(id='sbc-0327', title='数数动物', subject='语文 · 数数启蒙', level=1,
         author='Zanele Buthelezi, Thembani Dladla, Clare Verbeek',
         illustrator='Rob Owen', translator='dohliam',
         source='https://storybookscanada.ca/stories/zh/0327/',
         pdf='https://storybookscanada.ca/pdf/zh/zh-0327_counting.pdf',
         license='CC BY 3.0', licenseUrl='https://creativecommons.org/licenses/by/3.0/',
         pages=10, attribution='African Storybook / Storybooks Canada'),
    dict(id='sbc-0302', title='火', subject='语文 · 自然与生活', level=1,
         author='Deborah Namugosa, Beatrice Nabune, Alison Tukei, Rose Sabano',
         illustrator='Rob Owen', translator='dohliam',
         source='https://storybookscanada.ca/stories/zh/0302/',
         pdf='https://storybookscanada.ca/pdf/zh/zh-0302_fire.pdf',
         license='CC BY 3.0', licenseUrl='https://creativecommons.org/licenses/by/3.0/',
         pages=10, attribution='African Storybook / Storybooks Canada'),
    dict(id='sbc-0027', title='决定', subject='语文 · 社区与合作', level=2,
         author='Ursula Nafula', illustrator='Vusi Malindi', translator='Vicky Liu',
         source='https://storybookscanada.ca/stories/zh/0027/',
         pdf='https://storybookscanada.ca/pdf/zh/zh-0027_decision.pdf',
         license='CC BY 4.0', licenseUrl='https://creativecommons.org/licenses/by/4.0/',
         pages=18, attribution='African Storybook / Storybooks Canada'),
    dict(id='sbc-0158', title='母鸡和老鹰', subject='语文 · 寓言故事', level=3,
         author='Ann Nduku', illustrator='Wiehan de Jager', translator='Vicky Liu',
         source='https://storybookscanada.ca/stories/zh/0158/',
         pdf='https://storybookscanada.ca/pdf/zh/zh-0158_hen.pdf',
         license='CC BY 3.0', licenseUrl='https://creativecommons.org/licenses/by/3.0/',
         pages=12, attribution='African Storybook / Storybooks Canada'),
)
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def fetch_pdf(entry):
    opener = urllib.request.build_opener(NoRedirect())
    req = urllib.request.Request(entry['pdf'], headers={
        'User-Agent': 'LifeStartJapan-OER/1.23 (licensed PDF archive)',
        'Accept': 'application/pdf'})
    with opener.open(req, timeout=30) as response:
        if response.geturl() != entry['pdf'] or response.headers.get_content_type() != 'application/pdf':
            raise ValueError('Unexpected PDF origin or content type')
        return response.read(LIMIT + 1)

def build(out=OUT, fetch=fetch_pdf):
    out.mkdir(parents=True, exist_ok=True)
    rows = []
    for entry in ENTRIES:
        target = out / (entry['id'] + '.pdf')
        target.unlink(missing_ok=True)
        row = dict(entry, available=False)
        try:
            data = fetch(entry)
            if not 8 < len(data) <= LIMIT or not data.startswith(b'%PDF-') or b'%%EOF' not in data[-2048:]:
                raise ValueError('Invalid or oversized PDF')
            # Keep the source file unchanged, including its original credit and license page.
            target.write_bytes(data)
            row.update(available=True, bytes=len(data), sha256=hashlib.sha256(data).hexdigest())
        except Exception as exc:
            target.unlink(missing_ok=True)
            print(f"::warning::PDF mirror {entry['id']} unavailable: {exc}")
        rows.append(row)
    manifest = {'schema':1, 'entries':rows}
    (out / 'index.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(f"Licensed PDF mirrors: {sum(r['available'] for r in rows)}/{len(rows)}")
    return manifest

if __name__ == '__main__':
    build()
