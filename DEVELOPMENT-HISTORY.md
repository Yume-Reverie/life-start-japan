# StudyStart Japan｜留学生スタートナビ

Version 0.9 · 個人開発の試作版 / 个人开发原型

日本に留学する人のための、中日二言語の準備チェックリストです。来日前、来日直後、生活準備、留学生活、進学・就職の5ステージを用意しています。

## 本地运行 / 起動方法

解压后，在 VS Code 中打开包含 index.html 的文件夹。双击 index.html 即可在浏览器中运行。无需安装 Node.js、Python、数据库或额外依赖。部分浏览器可能限制 file:// 下的 localStorage；若无法保存，页面会在尝试保存时显示提示。正式使用可通过本地 HTTP 服务或 GitHub Pages 访问。

## ファイル構成

- index.html: 页面结构
- style.css: 布局与样式
- data.js: 中日双语界面文字、任务数据及参考链接
- details.js: 中日双语手续指南、注音及来源
- planner.js: 个性化规则与表单选项
- app.js: 交互逻辑、进度统计与浏览器本地保存

## 功能 / 機能

- 简体中文、日本語切换
- 5 个阶段、17 个准备任务
- 完成进度、任务详情、参考链接、实用日语
- LocalStorage 保存勾选、当前阶段、语言；可清空进度
- 手机与电脑响应式布局

## プライバシー・注意事項

不要求注册，不录入姓名、地址、证件号等个人资料。页面代码不包含统计、追踪、外部 API 或第三方脚本。任务进度、语言及当前阶段保存在浏览器本地；点击外部链接时会访问相应第三方网站。部署平台可能有自己的访问日志和隐私政策。

この試作版は行政手続の詳細を確定したものではありません。任务仅为准备与确认方向，不代表办理结果；具体条件、期限、材料尚需逐项核实。非官方个人项目。

参考入口确认日：2026-12-07

- 出入国在留管理庁 https://www.moj.go.jp/isa/support/portal/
- Study in Japan https://www.studyinjapan.go.jp/ja/planning/flow-chart/
- 中文 https://www.studyinjapan.go.jp/sc/planning/flow-chart/
- 日本での生活 https://www.studyinjapan.go.jp/ja/life/

## 次の開発課題

核实逐项手续说明与具体官方链接；完善适用条件、所需材料、时间；进行桌面和移动端浏览器测试；根据试用者反馈改进；发布前确认内容、隐私与使用说明。

## 開発メモ

初期代码由 ChatGPT 辅助生成，项目需求由用户与 AI 讨论形成。开发者应自行运行、测试、审阅和维护，不应将试作版描述成已实际部署或使用的正式系统。

## v0.2 更新

视觉重构：暖白、靛蓝与朱红配色；本地 SVG 插画；阶段图标；独立进度区域；响应式布局。沿用原版任务及存储键。`assets/journey.svg` 为本地代码绘制的插画。行政资料未作新增核实。

## v0.3 手続きガイド・ふりがな

- 全17項目（国民年金を追加）。各項目に時期、窓口、準備書類の例、流れ、注意事項、場面別日本語、公式参考リンクを掲載。
- details.js に内容を分離。日本語の手続き名と会話例の主要漢字に手動で読みを付与。ひらがな・カタカナ・非表示を選択可能。設定を既存の進捗と同じローカル保存に保持。
- 2026-12-07 に公的機関の公開情報を参照して整理した一般案内。学校・自治体・金融機関の個別条件や全リンク、全文は未確認。公開前に個別の要件と訳文を再確認すること。
- 古い進捗キーを維持。同じURL／同じブラウザー環境で開く場合に引き継ぎ可能。ローカルファイルの保存場所変更などでは引き継がれない場合あり。

## v0.4 マイ留学ロードマップ

- 以阶段、学校类型、年龄范围、打工计划、住宿方式、未来方向生成个性化计划；年龄可不回答。学校类型与住宿类型影响相关任务提示，不据此判断法律义务。
- 四种优先级：优先确认、视情况办理、建议准备、暂不列入计划。可切换全部任务、手动加入/移除，恢复自动推荐。
- 进度按当前视图统计，完成状态全局共享。重新生成计划会重置手动调整，但保留完成状态；取消个性化不会清空勾选。
- 选项、计划及进度保存在浏览器 localStorage，不向站点服务器发送。共享设备可取消个性化并清空进度。
- 本版只做准备建议，不判定法律适用性；尚未新增回国等专题。保留 v0.3 的 17 项详细指南及三种注音模式。
- 本次确认的规则依据：日本年金機構（一般年龄范围20～59岁）https://www.nenkin.go.jp/tokusetsu/English/gaikoku-kokutetu.html ；出入国在留管理庁（资格外活动许可）https://www.moj.go.jp/isa/applications/procedures/shikakugai_00001.html 。原有全部行政内容仍需逐项审核。
- 开发测试：Node.js 规则组合及代码检查；浏览器访问本地文件和本地 HTTP 均被环境策略阻止，需在实际设备进行界面测试。

## v0.5 — 生活ガイド拡充 / 生活指南扩充
41件のタスク、学生納付特例の独立ガイド、在留期間更新の書類・流れ、電気・ガス・水道、追加の場面別日本語、11件のアプリ・サイトを追加。新規タスクの推薦は条件付きまたは手動追加。従来の保存キーを維持。アプリは進捗集計外。行政資料は2026-12-07時点の参照先を調査した一般的な案内であり、個別要件や全リンク・訳文の完全な監査は未実施。電気・ガス・水道は東京の事業者を地域例として掲載。公開前に学校・自治体別の要件を確認すること。

## v0.6 — 便利ツール / 留学生活实用工具

既存41項目・11アプリ／サイト・個別ロードマップを保持。新規ファイル `tools.js`（画面と計算）と `tool-data.js`（85語・7分類の辞典）。トップの「便利ツール」から移動できます。

- 生活費：月額支出＋年額学費÷12、額面時給×週平均時間×52÷12。税金の自動計算なし。金額は入力例ではなく利用者の見積もりを使用。
- 賃貸初期費用：月額賃料、共益費、敷金・礼金、前払い月数、日割り、各種費用を合計。契約ごとに確認し、二重計上に注意。
- バイト：連続14日・3勤務先欄（その他合計可）、H:MM。通常期間は8つの連続7日窓、学校の長期休業中は日計を確認。期間混在は判定しない。法的適合性の保証なし。範囲外の勤務や労働法上の制限は別途確認。
- 期限：端末の現地日付との日数差、任意の準備日、在留期間6か月以上の場合の3暦月前の目安。月末は該当月末に丸める。ICS終日予定を手動ダウンロード。自動通知なし。
- 辞典：日本語・中国語・ひらがな・カタカナ検索、7分類、既存ふりがな設定対応。コピーはブラウザー権限に依存。

ツール入力はメモリ内のみ。タブ・言語変更時は保持するが再読み込みで消去。既存ロードマップのチェック・設定のみ従来どおりlocalStorage。外部リンク先のプライバシーは別途確認。日付を含むICSをユーザーが保存・共有した場合、その取扱いはユーザーに委ねられる。

### 新規ツールの公式参考（2026-12-07 確認）
- 入管・留学の資格外活動許可: https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html
- 入管・在留期間更新許可申請: https://www.moj.go.jp/isa/applications/procedures/16-3.html
- Study in Japan・生活費: https://www.studyinjapan.go.jp/ja/life/cost-of-living/
- 国土交通省・外国人の民間賃貸住宅への円滑な入居: https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html

### 検証
JS構文、計算境界（28h/8h、閏年、過去日、形式）、辞典整合性、Chromiumインライン画面で5ツールの操作・ICSダウンロード・言語/ルビ・既存計画・390px幅・模擬ストレージを確認。環境制限により実ファイル直接表示と実localStorageの再読み込み試験は未実施。旧版全ガイドと辞典の全訳・外部リンクの最終レビューは公開前に必要。

## v0.6.1 — バイト時間入力の改善 / 工时输入优化
時間・分を別々に入力し、コロンを固定表示。分の空欄は00分、両方空欄は0時間。数字キーボード、全角数字、H:MM貼り付け、Tab移動に対応。分はフォーカス離脱時に2桁化。計算規則とデータ保存方針はv0.6から変更なし。

## v0.7 — ポータル構造・検索・お気に入り

- ハッシュルーティングによる独立画面（静的HTMLのまま、サーバー不要）。ホーム、マイ計画、生活ガイド、計算ツール、生活用語、場面別日本語、アプリ・サイト、お気に入り。
- 全文検索：既存41ガイド、85用語、4計算ツール、11アプリ・サイト、10会話例。中日・かな正規化、種類別フィルター。検索語は永続保存しない。
- お気に入り：項目IDを既存のローカル保存キーに追加。既存進捗・設定を保持。入力値は保存しない。
- 会話例は自主制作の練習用。実際の窓口対応・法的判断を保証しない。既存の行政ガイドは今回変更していないため、公開前の資料・翻訳チェックは引き続き必要。
- v0.6.1 の時間入力および計算ロジックは維持。

### v0.7.1 — Visual refinement / デザイン改善
- Refined navigation, typography, editorial hero and flat directories; reduced decorative headings, shadows, rounded cards and repeated icon panels.
- Search and reference results are now predominantly divider-based; content guides, app directory, dialogue, and calculators retain their functions and data.
- No new third-party fonts or external resources. Existing storage keys and recommendation/calculation rules are unchanged.

### v0.7.2 — Language-specific typography / 言語別の文字組み
- Simplified Chinese and Japanese use separate local system font stacks; Japanese ruby annotations retain Japanese language tags. No font downloads or external font service.
- Main body 16px (previously 15px), important descriptions and controls slightly larger. Plain-language homepage title, restrained gradient and brief navigation feedback; reduced-motion setting respected.
- No changes to guide records, calculation rules, recommendation logic, or storage key. Chinese/Japanese glyph appearance depends on fonts available on the visitor's device.


## v0.8 — 公開準備 / 发布准备

- 追加した `project.js` はプロジェクト紹介、学校関係者向け案内、プライバシー説明、利用上の注意、意見提供テンプレート、更新履歴を管理。全ページのフッターからアクセス可能。中日二言語に対応。
- 個人の氏名・学校名・連絡先は掲載していない。フィードバック受付先は未設定で、テンプレートのコピー・テキスト保存のみ。公開時に実際の窓口を決定してから案内する。
- プライバシー説明から、既存の保存キーのデータを確認付きで削除できる。ガイドデータ、計算・推薦ロジック、保存キーは変更なし。
- 本バージョンは正式公開前の開発版。公開前に公式リンク・制度・翻訳の全件確認、実際のホスティングのプライバシー説明、利用条件・素材ライセンス、連絡先、GitHub公開範囲、端末別試験を確認すること。

## v0.9 — 品質確認 / 质量审核

重点行政规则、计算边界及键盘访问改善。详细范围和剩余事项见 QA-REPORT.md。仍为发布前测试版。

## v1.0 Beta 3
- Replaced separate multilingual directory with a persistent, shared seven-language selector; localized core interface, summaries, glossary terms, dialogue lines, app descriptions and key policy notices.
- Traditional Chinese script conversion; localized font stacks and responsive wrapping; original task/storage/route IDs preserved.
- Retained beta/noindex and explicitly identified untranslated and unreviewed areas.

## v1.0 Beta 3.1 — LifeStart Japan

旧名称 StudyStart Japan から改称。日本での生活支援を長期的な方向性とし、現時点では留学生向けの情報が中心。サイト名・各言語のホーム見出し・メタデータ・日付ファイル出力・文書・GitHub Pages のフィードバック経路を更新。既存のタスクIDと保存キー、計算式は維持。行政情報や詳細翻訳の新規審査は行っていない。

## 1.0 Beta 4 Preview

- Mobile: primary navigation + expandable menu, larger tap targets, readable type and short motion with reduced-motion support.
- Localization: English 41 structured guides and 85 glossary definitions; 10 structured guides and 15 definitions per Korean/Vietnamese/Burmese; expanded Traditional Chinese conversion. English core project information. Remaining content and independent review explicitly pending.
- QA: targeted primary-source checks, 308 inline layout checks, existing logic regression test. See `BETA4-QA.md`.

## 1.0 Beta 4.1 Preview
- 全部八个主栏目直接显示，不再折叠到「更多」。手机端短标签、图标和完整无障碍名称。
- 首页及导航视觉调整：轻微渐变、主要入口突出、保留原插画及短动效；尊重减少动态效果设置。
- 未修改翻译数据或行政资料；剩余翻译和独立审核仍待完成。

## 1.0 Beta 4.2 Preview
- 韩、越、缅：各新增31项结构化指南、70个详细词汇释义及15句补充情景会话。
- 四种新增语言主要项目介绍、学校关系者说明、隐私、免责声明、反馈模板均提供译文草稿。
- 复核再入国、所属机构变更及脱退一时金的关键规则，补充直达官方参考链接。
- 保留4.1视觉及核心逻辑。未完成独立母语校对、全部外链验证、正式发布前终审。

## 1.0 Beta 4.3 · Design 2.0

- New home layout, local WebP background and vector artwork.
- Desktop navigation preserved; mobile five-item dock plus three visible header links.
- Topic lists, recommended guide shortcuts and help links reuse existing guide data.
- No new administrative claims, no change to storage keys or calculation logic.
- Existing translations retained; new design text is draft localized copy.

### v1.0 Beta 4.4 · Design 2.0 (2026-12-08)

- Consistent interior design across the portal; retain the approved homepage.
- New part-time and full-time job guides with six steps each, safety cautions, official references and example Japanese.
- 45 employment glossary terms (130 total), 12 new resources (23 total), seven language modes.
- Preserve original task IDs, 41-task count, calculators, and browser storage keys.
- See BETA44-QA.md for verification limits.

## 1.0 RC 1 (2026-12-08)
Practical career skills and further-study guides, planner-only progress and mobile Chinese heading adjustment. Source audit of all 41 existing entries (scope and remaining limitations in RC1-AUDIT.md). No live deployment.

### v1.1 — Oat & Ivory / 漢字音比較・中国語氏名

Based on the supplied final v1.0 source. Added selected logo, consistent warm palette and background, two locally processed lookup tools, optional Unihan file import/build script, and footer notice relocation. Preserved original 41 tasks, 140 terms, 27 resources and four calculations. Dictionary coverage is partial; see V1.1-README.md.
