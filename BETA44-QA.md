# Beta 4.4 — Interior design / Career QA

2026-12-08. Derived from Beta 4.3; the approved homepage layout, original 41 task identifiers, 7 locale codes, calculators and storage key are preserved. No live deployment was performed.

## New content

Two independent supplementary guides (`#career-parttime`, `#career-job`), reachable via the life guide, homepage work topic, search and favorites. Each contains six steps, a caution section, three original example phrases, relevant resource links and official references. They are not mandatory tasks. 45 unique employment glossary entries (130 total); 12 additional resources (23 total); search index contains 210 entries. App / Web / Office labels distinguish online platforms and physical support; Career-tasu UC depends on school adoption and account access. No job listing scraping, recruitment, credential collection or application submission. All resource links open official destinations.

## Source checks

Key rules and provider scope checked against the following public pages on 2026-12-08:
- Immigration Services Agency: https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00045.html and https://www.moj.go.jp/isa/immigration/faq/kanri_qa.html — student work permission, 28h/week, 8h/day in designated long school holidays, restricted work and continued job search conditions.
- MHLW: https://www.check-roudou.mhlw.go.jp/foreign_workers/ — multilingual labor conditions resources and consultation.
- JASSO: https://www.jasso.go.jp/ryugaku/after_study_j/job/guide.html and https://www.studyinjapan.go.jp/ja/work-in-japan/employment/ — graduate job hunting guidance and status-of-residence requirements.
- Mynavi Baito: https://baito.mynavi.jp/contents/internationalstudent/ja/ ; Baitoru: https://www.baitoru.com/lp/internationalstudent/ ; Indeed: https://jp.indeed.com/ ; Hello Work: https://www.hellowork.mhlw.go.jp/member/mem_top.html and https://www.mhlw.go.jp/hellowork/ ; Mynavi: https://job.mynavi.jp/ ; Rikunabi: https://job.rikunabi.com/ ; Career-tasu: https://job.career-tasu.jp/top/ ; Career-tasu UC: https://uc.career-tasu.jp/student/appli/ ; foreign employment centers: https://www.mhlw.go.jp/stf/newpage_12638.html ; Tokyo center: https://jsite.mhlw.go.jp/tokyo-foreigner/ryugakusei.html . Service descriptions reviewed; not all deep links, app installations, registration flows, or individual vacancies tested.

## Tests

- Existing `node tests/qa-logic.cjs`: 95,064 checks passed on baseline data and logic; `node tests/beta4-content.cjs` passed for baseline 41 guides and 85 glossary terms per extra locale.
- New `node tests/career-content.cjs` verifies expanded data, unique terms, all translation slots, URLs and career guide structures.
- Browser inline rendering with simulated local storage: 476 layout checks (7 locales × 4 widths 320/390/768/1440 × 17 routes), no reported document horizontal overflow or JavaScript page errors.
- Browser interactions checked: ten interior views, new job page Vietnamese switch, career bookmarking, kana search for ガクチカ, homepage work topic links, site search, and fixed-colon work-hours input.
- Real online deployment, device font rendering, Safari, real local storage persistence, clipboard permissions, and native speaker independent translation review remain unverified. New translated content is a draft; Traditional Chinese uses existing local conversion with regional terminology review pending. Existing 41-guide comprehensive policy/link audit is not completed by this update. No change to existing calculation formulas.
