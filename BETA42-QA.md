# LifeStart Japan — Beta 4.2 Preview

2026-12-07. Baseline: Beta 4.1 Preview. This update completes the missing structured localization drafts, not independent editorial or legal review.

## Coverage

| Locale | Structured guides | Glossary definitions | Supplementary guide phrases | Project information, privacy and feedback |
|---|---:|---:|---:|---|
| English | 41/41 | 85/85 | 15/15 | Draft |
| Korean | 41/41 | 85/85 | 15/15 | Draft |
| Vietnamese | 41/41 | 85/85 | 15/15 | Draft |
| Burmese | 41/41 | 85/85 | 15/15 | Draft |

Simplified Chinese and Japanese existing source material and Traditional Chinese conversion preserved. The 31 newly translated guides per language use the five structured procedure fields plus main phrase from the previous English edition, not a certified literal translation of every sentence in the longer Japanese source. The Japanese original remains accessible in collapsed details, and the displayed Japanese phrases remain intentionally bilingual. Prior standalone dialogue, app and navigation translations remain unchanged. About, Schools, Privacy, Disclaimer and Feedback main text localized. Historical release notes may still display Japanese; certain dynamic labels and remaining UI need a comprehensive localization audit. Regional Traditional Chinese usage and kana have not been independently edited. All translations are drafts, not government-approved translations. No claim of native-speaker certification.

## Targeted primary-source recheck

| Topic | Scope checked | Primary reference |
|---|---|---|
| Special re-entry | General rule: within one year of departure and before original stay expiry, whichever is earlier; exceptions and pending applications require attention | https://www.moj.go.jp/isa/immigration/procedures/minashisainyukoku_00001.html ; https://www.moj.go.jp/isa/immigration/faq/kanri_qa.html |
| Affiliated activity institution | Reportable departure/transfer/change under relevant status; within 14 days of reportable event; individual's notification differs from institution's | https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00014.html |
| Lump-sum pension withdrawal | Non-Japanese nationality, qualifying pension periods (generally at least six months), loss of insured status, no Japanese address, prior entitlement conditions and two-year application window; verify all requirements | https://www.nenkin.go.jp/service/jukyu/seido/sonota-kyufu/dattai-ichiji/20150406.html ; https://www.nenkin.go.jp/section/faq/jukyu/seido/sonota-kyufu/dattai-ichiji/2020042801.html |

These were already among the 16 previously marked checked guide IDs. This is a targeted recheck, not an increase to the number of comprehensively audited guides. Direct references added to the relevant guides. Remaining 25 guide entries and the full contents of previously checked entries still need final verification, including all external links, jurisdictional exceptions, documents, fees, language accuracy and changes since preparation. The Japanese example asking about Chinese-language medical support is retained as an exact translation of the existing example, not a claim that support is available or that it matches every user's native language.

## Technical tests

- `node --check` all JS; `node tests/qa-logic.cjs`: 95,064 checks, 2,304 profile combinations; `node tests/beta4-content.cjs`: 41 guides and 85 definitions in each extra language. HTTPS URL format checks only, not all HTTP endpoints verified.
- Browser inline Chromium test of the actual source scripts and CSS with an in-memory localStorage shim: seven locales × four widths × eleven routes = 308 layout checks; no document-level horizontal overflow or page errors observed. All eight navigation links visible.
- Rendered all 41 structured guides in each of four extra languages, verified five sections plus collapsed original; all 85 glossary entries rendered without untranslated-definition fallback in each extra language. About/Schools/Privacy/Disclaimer/Feedback routing checked. Task check retained on language change.
- The three supplemental source links were added after the initial UI test; syntax and data regression rerun. No actual deployed-site persistence or real phone/Safari test in this round. No full linguistic QA, accessibility certification, or live deployment.
- CSS, SVG, planner, tools, data, storage and routing behavior are preserved. No translation API, new tracking service, or login. Do not remove Beta/noindex or the information verification warning yet.
