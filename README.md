# LifeStart Japan｜日本生活スタートナビ

**v1.0 RC 1 · Design 2.0 — 公開候補版 / 发布候选版**

日本で暮らす外国人のための多言語生活支援ツールです。旧名称は StudyStart Japan。現在は留学生向けの情報を中心に提供しています。留学経験と教育学の学びをもとに個人で企画し、生成AIをコード作成・情報整理の補助として活用しています。行政機関・教育機関の公式サービスではありません。

面向在日外国人的多语言生活辅助工具，现阶段以留学生支援为中心。无需注册。当前为 Beta 测试版本，部分资料和译文仍在审核，不应作为个别行政判断或学校正式指导的唯一依据。

## 主な機能 / 功能

- 5段階・41項目の生活ガイドと個別ロードマップ / 五阶段、41项生活指南及个性化计划
- 7言語対応（翻訳プレビューを含む）・ふりがな（ひらがな・カタカナ） / 七种语言与假名注音（部分译文仍待完成）
- 生活費、賃貸初期費用、勤務時間、期限の計算 / 四个计算器
- 130語の辞典、10場面の会話、23件のアプリ・サイト / 词汇、会话与实用资源
- サイト内検索、お気に入り、ローカル進捗保存 / 搜索、收藏、本地进度

## 起動 / 运行

Open `index.html` in a browser. No dependencies, build command, or API key are required. For deployment, see [发布操作指南](DEPLOY.md).

## プライバシー / 隐私

計画・進捗・設定・お気に入りはブラウザーの localStorage に保存します。計算入力はページ内メモリのみ。広告、アクセス解析、外部AI API は組み込んでいません。GitHub Pages で公開する場合、GitHub は安全確保のため訪問者のIPアドレスを記録・保存します。[GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)。公開 Issues への投稿には個人情報を記載しないでください。

## 品質確認 / 质量状态

`node tests/qa-logic.cjs` (optional; Node.js needed only for testing). See [QA-REPORT.md](QA-REPORT.md) and [BETA-CHECKLIST.md](BETA-CHECKLIST.md). 16 of 41 guide entries have had selected core rules checked against official sources; 25 have not received that round of review. All materials, links, translations and accessibility have not been fully independently verified. No institutional adoption or certification is claimed.

## 開発履歴 / 开发记录

[DEVELOPMENT-HISTORY.md](DEVELOPMENT-HISTORY.md) records earlier development stages and their limitations. The source is visible in the public repository; no blanket third-party redistribution license is granted by this document. Official linked materials remain subject to the relevant providers' terms. Select a project license separately if desired.

## v1.0 Beta 2 — 多言語ナビゲーション（翻訳プレビュー）

日本語・簡体字中国語の従来版に加え、英語、ネパール語、ベトナム語、ミャンマー語、シンハラ語、ベンガル語、韓国語、インドネシア語、タイ語、繁体字中国語の簡易ナビを追加。各言語に41項目のタイトルと5項目の短い案内を収録。詳細ガイド・計算ツール・辞書・会話・利用規約等は未翻訳で、従来の日中版で利用可能。各訳文はAI支援による草案で、母語話者による独立した確認は未実施。日本語用語・ふりがな、項目ID、完了状態、ブックマークは従来版と共通。言語設定は既存のローカル保存領域を利用。外部翻訳APIなし。タミル語・フィリピノ語等は追加候補。

Sources for language prioritization: JASSO 2025 enrollment survey (2026-05 release): https://www.studyinjapan.go.jp/ja/statistics/enrollment/data/2605291000.html ; ISA multilingual living guide: https://www.moj.go.jp/isa/support/portal/daily.html . This is a translation preview, not a new legal review.

## v1.0 Beta 3 — language selector
Use the selector in the header to change the language without leaving the current page. Seven languages are available: Simplified Chinese, Traditional Chinese, Japanese, English, Korean, Vietnamese and Burmese. The additional languages are draft localizations: summaries and primary controls are translated, full Japanese references remain available. See `MULTILINGUAL-QA.md` for exact coverage and limitations. This independent project remains a public beta pending review.

## v1.0 Beta 3.1 — LifeStart Japan

Brand rename from StudyStart Japan. The broader brand allows future expansion beyond international students; existing guidance remains student-focused. No new administrative review or full translation is claimed. Existing task IDs and browser storage key are unchanged. Feedback supports both the old `study-start-japan` and new `life-start-japan` GitHub Pages paths. A future custom domain needs an explicit feedback configuration. See [RENAME.md](RENAME.md).

## Beta 4 Preview (2026-12-07)

Mobile navigation and localization update; see `BETA4-QA.md` for exact coverage and limits. English structured guides and glossary definitions are available; Korean, Vietnamese and Burmese detailed translations remain partial. This remains a public beta; confirm official sources. No account or translation service is required.

## Beta 4.1 Preview

- Mobile navigation exposes all eight sections directly in a two-row grid with compact language-specific labels and accessible full names. No More menu.
- Search is placed immediately below the mobile brand row. The home hero and navigation tiles have a revised visual hierarchy, light gradients, and restrained motion with reduced-motion support.
- Translation coverage, guide sources, calculation logic, storage keys and routing are unchanged from Beta 4 Preview.
- Browser inline test: 7 languages × 4 widths (1440, 768, 390, 320) × 11 views = 308 layout checks; eight visible navigation links, no reported document overflow, no page errors. Direct navigation and task retention across language changes checked. Real device and origin persistence not tested in this run.

## Beta 4.2 Preview — localization coverage

All 41 structured guides (five information fields and the main phrase), all 85 glossary definitions, and 15 supplementary phrases are now available as drafts in English, Korean, Vietnamese and Burmese. The existing Simplified Chinese and Japanese content and Traditional Chinese conversion remain. About, Schools, Privacy, Disclaimer and Feedback have localized main text and controls. The Japanese reference text is collapsed by default. These are structured translations based on the previous English edition, not a claim of sentence-for-sentence equivalence with the original Japanese/Chinese or of independent language certification. Some dynamic UI, historical release notes, and regional Traditional Chinese terminology remain to be reviewed. No change to visual design, core calculators, task IDs or storage keys. See [BETA42-QA.md](BETA42-QA.md).

## Design 2.0 (Beta 4.3)

A responsive home page with a locally hosted AI-generated Japan-inspired landscape (illustrative, not documentary photography), new mountain logo, topic shortcuts, four illustrated guide shortcuts, and a fixed translucent five-link mobile dock. The three other navigation items remain directly visible at the top. Help links open existing medical/support and disaster guides; this is not a new emergency service. See `DESIGN2-QA.md` for test scope and limitations.

## Beta 4.4 — Interior design and employment

The approved home design remains. Interior pages now share the same visual system, with tinted page headers, solid reading surfaces, cohesive form styles, and mobile navigation. Two supplementary guides (part-time work and job hunting) are linked from the life guide and work topic. They do not change the 41-task progress denominator. Adds 45 glossary terms, 12 resources, 6 example Japanese phrases and searchable/bookmarkable career pages. See [BETA44-QA.md](BETA44-QA.md).

## RC 1
- 就活実践ガイド（履歴書、求人票、待遇、面接、メール、電話）と進学ガイドを追加。7言語対応。
- 進捗をマイ計画内に移動。中国語のホーム見出しを調整。
- 41項目の根拠確認・一般案内の点検。詳細は `RC1-AUDIT.md`。翻訳はAI補助による校正であり、公的翻訳ではありません。
