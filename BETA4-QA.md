# LifeStart Japan — Beta 4 Preview quality notes

2026-12-07. This is a partial localization and mobile navigation update, not a completed translation or publication audit. The previous Beta 3.1 is the baseline.

## Translation coverage

- English: 41/41 structured guides (five information fields plus main example phrase); 15 supplementary phrases; 85/85 glossary definitions; About, Schools, Privacy, Disclaimer main text. Translations are drafts of the existing source, not official translations or independently proofread versions. Some interface text, release history and feedback page remain unfinished.
- Korean, Vietnamese, Burmese: 10/41 structured guides each (address, insurance, pension, gakutoku, work, renew, electric, gas, water, lostcard), 15/85 glossary definitions each; pre-existing summaries, names and dialogues kept. Remaining 31 guides use their earlier local-language summary with the Japanese original collapsed; 70 glossary definitions are explicitly marked as Japanese and collapsed. Other auxiliary pages and parts of the UI still need translation.
- Traditional Chinese: existing conversion supplemented with ICU character mappings and selected terminology substitutions. Not an independent Taiwan/Hong Kong editorial review. Japanese terms marked lang=ja remain Japanese.
- Simplified Chinese / Japanese: existing source content preserved. No claim of new comprehensive language review.
- All languages: one shared navigation, stable task IDs and storage key, no new external translation API. Japanese originals and official links remain available.

## Targeted official information checks (2026-12-07)

These checks concern specific rules; not all sentences, document lists, local conditions, or 54 links have been checked. Do not confuse with independent linguistic proofreading.

| Topic | Confirmed scope | Source |
|---|---|---|
| Address | 14 days from establishing address for newly arrived mid/long-term residents | https://www.moj.go.jp/isa/support/guidance/ |
| National Health Insurance | Notify within 14 days of gaining/losing eligibility | https://www.mhlw.go.jp/stf/newpage_21539.html |
| Pension | Residents aged 20 through 59 generally covered | https://www.nenkin.go.jp/tokusetsu/20kanyu.html |
| Student special payment | Prior-year income criterion, postponement, eligibility | https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html |
| Work permission | 28 hours per week, 8 hours per day during school long holidays, general permission | https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html |
| Renewal | Student category document lists, online application, fee change applying to applications accepted 2026-10-01 onwards, applicable special period ends earlier of decision or 2 months after original expiry | https://www.moj.go.jp/isa/applications/status/student ; https://www.moj.go.jp/isa/applications/procedures/16-3.html ; https://www.moj.go.jp/isa/applications/procedures/tokureikikan_00001.html |
| Electricity | Tokyo Gas and TEPCO examples: generally no attendance; exceptions | https://home.tokyo-gas.co.jp/column/gas_power/0058 |
| Gas | Tokyo Gas requires attendance at activation; confirm provider's arrangement | https://home.tokyo-gas.co.jp/gas_power/procedure/moving/index.html |
| Water | Tokyo water bureau recommends applying 3–4 days ahead | https://www.waterworks.metro.tokyo.lg.jp/faq/qa-4 |
| Lost card | Apply within 14 days of learning of loss; if abroad, first subsequent entry | https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00010.html |

Official multilingual guide: https://www.moj.go.jp/isa/guidebook_all.html (language editions may differ in revision date). The site's translations are not official texts. Earlier QA-REPORT.md remains historical; unresolved topics remain unresolved.

## Technical verification

- All JS passed node --check; prior `node tests/qa-logic.cjs` returned 95,064 checks, 2,304 combinations, 54 URL format checks, 16 historical verified guide IDs.
- Chromium inline page test: 7 languages × 4 widths (1440,768,390,320) × 11 routes = 308 checks, no document-level horizontal overflow, no page errors. Menu open/close and glossary navigation, English glossary definition, detailed student pension English content, English-to-Burmese switching while preserving checked and expanded state, simulated storage write verified. Tested with the actual source scripts and CSS inlined, not deployed HTTPS; browser policy blocked direct test-origin navigation. Real persistence, actual phones and live deployment still need user validation. Font availability differs by device.
- Mobile navigation: three visible primary links plus More, two-column layout, 48px minimum targets and 15px text (Burmese 14px with increased line-height), full-width search, separate reading settings, two-column stages, small reveal animation with prefers-reduced-motion override. Desktop keeps all 8 nav items visible.

## Remaining before full Beta 4 / RC

Finish all remaining detailed guides, definitions, auxiliary pages, static and dynamic UI labels in Korean/Vietnamese/Burmese; finish remaining English labels and auxiliary pages; validate Traditional Chinese regional terms and Japanese readings. Independent fluent/native reviewers must compare all versions with source and current primary official references, including document lists, fees, jurisdictional variations, and each external URL. Conduct actual mobile Safari/Chrome and desktop keyboard testing; then deploy and test the published version. No claim of comprehensive verification.

### Beta 4.1 visual regression
- 308 inline browser layout checks (7 locales, 4 widths, 11 views): no reported page overflow or page errors; all eight primary links visible. Direct navigation and task state across language change verified with simulated storage.
- `node tests/qa-logic.cjs`: 95,064 checks passed. `node tests/beta4-content.cjs`: coverage unchanged.
- Native-device rendering, actual deployed storage persistence and independent language/content review remain pending.
