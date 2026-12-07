# v1.0 Beta 3 · Internationalization progress / 多言語化の進捗

## Scope
Single persistent language selector: zh, zh-Hant, ja, en, ko, vi, my. The former separate 12-language directory is retired; the old `#languages` route redirects to guides. All locales share the existing task IDs, completion, favorites, route and tool state. No external translation service or additional network requests are used. Chinese and Japanese original guides and calculations are retained.

- Simplified Chinese / Japanese: existing detailed guides; outstanding source review from v0.9 remains.
- Traditional Chinese: automated local script conversion of Simplified Chinese content (ICU-derived character mapping plus selected Taiwan vocabulary); context-sensitive characters and localized terminology require native review. Japanese ruby text is excluded from conversion.
- English, Korean, Vietnamese, Burmese: main navigation and planner controls; 41 localized procedure titles and condensed summaries each; full Japanese guides are available in a clearly labeled collapsed disclosure. These summaries are not complete translations of every original field, and should not be used as authoritative administrative advice.
- Four calculators: main labels, input controls, explanatory notes and key result warnings localized; some auxiliary or dynamic strings may remain Japanese.
- 85 glossary title equivalents per new language, full definitions remain Japanese. 10 practice scenes / 50 translated dialogue lines per language. 11 app descriptions per language. Condensed privacy and disclaimer translations. Some project pages and miscellaneous UI strings still fall back to Japanese.
- Translation drafts have not been independently reviewed by native speakers. No new legal source verification is claimed. Keep `noindex` and beta status; do not recommend broad public use before language and legal review.

## Tests run
- Node syntax checks on all JS files.
- Existing `tests/qa-logic.cjs`: 95,064 assertions, 2,304 profile combinations; all passed.
- Chromium inline-page tests with mocked storage: seven languages, nine routes, 1440/390/320px viewport widths (189 layout checks); route switching, search in English and result navigation, cross-language task completion, favorite, split-duration 4:30 entry; no uncaught page errors. Myanmar navigation overflow found and fixed during test.
- Translation counts checked (41 guides, 85 terms, 50 dialogue lines, 11 apps). This is structural verification, not linguistic validation.
- Remaining: native-speaker review, link and policy review, real local-file/hosted storage and refresh, device font coverage especially Myanmar, comprehensive accessibility and untranslated-string audit. No live deployment performed.
