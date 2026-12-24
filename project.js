'use strict';
// Project information is separate from the study guides. Optional aggregate web analytics is configured only at publication.
const PROJECT_PAGES=[['about','关于项目','プロジェクトについて'],['schools','学校及教育机构','学校関係者の方へ'],['privacy-policy','隐私说明','プライバシーについて'],['how-to-use','功能使用说明','使い方'],['disclaimer','免责声明','免責事項'],['feedback','意见反馈','ご意見・情報提供'],['releases','版本记录','更新履歴'],['install-app','安装应用与离线','アプリ・オフライン'],['site-health','网站状态','サイト・データ状況']];
const LSJ_VERSION='1.28.2';
const RELEASES=[
[LSJ_VERSION,'手续助手增加 26 个可选事项，支持跨计划核对材料、按窗口筛选和出示日语卡片。中日对照扩至 100 组，另收录 100 条日语缩略语，新增每日一词、生词本与例句练习。手机生活导航简化为「来日准备」入口。','手続きナビに26項目を追加。持ち物の一括確認、窓口別の絞り込み、日本語カードに対応しました。日中比較100組と日本語の略語100件を収録し、今日の一語・単語帳・例文クイズを追加。スマホの来日準備リンクも整理しました。'],
['1.28.1','第一次来日本新增八阶段时间线、住宿费用对比和行李清单。修复手机生活导航图标，首页新增低频花雨开屏。','初来日の準備を8段階で案内。住居費の比較と持ち物リストを追加。スマホのナビアイコンを修正し、ホームに花のアニメーションを追加しました。'],
['1.28.0','智能手续办理助手支持初到日本、跨区搬家、区内搬家、毕业、入职与离职。可合并事项、核对材料并选择准备日。语言学习新增中日同形异义词和四字成语对照。','来日・転入・転居・卒業・就職・退職の手続きをまとめ、持ち物と準備日を管理できます。日中同形異義語と四字熟語の比較も追加しました。'],
['1.27.2','首页轮换五句标语和 45 组古典、近现代诗句。按四季、节气和节日选诗，标明作者和篇名，译文可切换到原文。快速生活诊断和日程中心已移至日本生活导航。','ホームに5つの見出しと古典・近現代の詩句45組を用意しました。季節・二十四節気・行事に合わせて選び、作者と作品名を表示します。訳文は原文と切り替えられます。3問の生活ナビとカレンダーは日本の生活ナビへ移動しました。'],
['1.27.1','首页轮换两句标语，新增 36 组七语原创短诗，含四季与节日限定，可手动换句。生活场景可查看已选事项数，知识库可按六类主题筛选。更新生活指南、路线图和诊断页，修复生活权益的专题错位。地区手续和日程分区展示，更新实用工具目录和姓名读音界面，汉字读音反查默认展开。下一步将完善智能手续办理助手。','ホームに2つのキャッチコピーと、季節や行事に合わせた全36編のオリジナル短詩を7言語で用意しました。ボタンで別の詩を読めます。生活シーンで選択した件数を表示し、生活ナレッジを6分野で絞り込めるようにしました。ガイド、ロードマップ、診断を見直し、生活と権利の項目のずれを修正しました。地域の手続きと予定を分け、ツール一覧と氏名の読み方の画面を改善しました。漢字の読みからの逆引きは最初から表示されます。次回は手続きナビを拡充します。'],
['1.27.0','地区生活中心新增 50 个市区的详细资料。按地名或邮编查找市区役所、垃圾收集日、医疗、防灾及多语言咨询，确认日期后可加入个人日程。下一版将根据搬家、毕业和就职等情况整理手续与材料清单。','地域生活センターに50市区の詳細情報を追加。地名・郵便番号で役所、ごみ収集日、医療、防災、多言語相談を探し、確認した日付を予定に追加できます。次回は引越し・卒業・就職などに合わせた手続きと準備リストを予定しています。'],
['1.26.4','修复日语注音导致首页资源分类、展开按钮和站内导航文字分散的问题。长分类名可自然换行，数量保持横排。','ふりがなを表示すると、ホームのリソース分類や開閉ボタン、ナビゲーションの文字間隔が広がる問題を修正しました。長い分類名は折り返し、件数は1行に収めます。'],
['1.26.3','为 36 个专题补齐繁体中文、韩语、越南语和缅甸语，更新工具、资源、版本记录和语言说明。调整古诗文专题的参考资料和教材入口。','36件の特集に繁体字中国語、韓国語、ベトナム語、ミャンマー語を追加し、ツール、資料、更新履歴と言語案内を改善しました。古典文学の参考資料と教科書へのリンクも整理しました。'],
['1.26.2','从搜索结果直达七种语言的完整首页。新增独立项目介绍页，更新搜索摘要、站点图标和分享封面。','検索結果から各言語のホームを直接開けるようになりました。プロジェクト紹介、検索用の説明文、アイコン、共有画像を更新しました。'],
['1.26.1','新增 50 个功能使用主题，使用说明与免责声明分开。补全日本生活数据库 33 项指南的韩语、越南语和缅甸语内容，改进常用工具、个人中心和页脚翻译。祝日日历区分周六、周日、祝日和今天。','使い方50項目と免責事項を別ページに分けました。日本生活データベースの全33件に韓国語・ベトナム語・ミャンマー語の本文を追加し、ツール・マイ生活・フッターの翻訳を改善。祝日カレンダーで土日・祝日・今日を見分けやすくしました。'],
['1.26.0','日本生活数据库新增 33 项办事指南，支持按用途选证明、核对官方来源和准备材料、添加个人日程。7 个地区可直达住民票、税务和国保页面。','日本生活データベースに33件の手続きガイドを追加。証明書選び、提出物と出典の確認、予定登録に対応。7自治体の住民票・税・国保ページへ直接移動できます。'],
['1.25.0','全站检索可按内容类型筛选，支持跨语言同义词与关联推荐。诗文和教材按需加载，修正总览排序、和纸手机头图与首页链接样式。','横断検索に多言語の類義語、種別フィルター、関連項目を追加。漢詩・教材の遅延読み込み、概要の並べ替えとモバイル表示を改善。'],
['1.24.1','智能个人生活中心支持按需在首页显示待办数量和常用工具。精简分类与页脚，教材馆分区浏览，词典可筛选收藏，版本记录可检索。','マイ生活の予定数とツールを任意でホームに表示。分類・フッターと教材館を整理し、辞書のお気に入り絞り込みと更新履歴検索を追加。'],
['1.24.0','智能个人生活中心：可定制总览、月周日程、准备清单、工时与收支、物资复查、学习计划、工具与新版备份。','スマート生活センターに、カスタマイズ可能な概要、月・週の予定、準備リスト、勤務と家計、備蓄点検、学習計画、ツール、新しいバックアップを追加。'],
['1.23.3','个人中心增加近期事项、快捷操作及学习管理，独立模块按需渲染；待办状态筛选、工时历史逐步展开、制度指南、情景日语及教材馆统一折叠操作。为智能个人生活中心奠定基础。','マイ生活に直近の予定・クイック操作・学習管理を追加し、管理画面を必要時に描画。予定の絞り込み、勤務履歴の追加表示、制度案内・場面別日本語・教材館の開閉操作を改善。'],
['1.23.2','我的生活分为七个独立标签；教材单册候选匹配254条选用记录，新增山东教育出版社28条单册书目与示意封面，按来源检查链接。外站完整阅读及版本仍待核验。','マイ生活を7つのタブに分割。採用例254件に個別教材候補を対応付け、山東教育出版社28件の書誌・表紙イメージを追加。出典別リンク確認に対応。全文閲覧・版は未確認。'],
['1.23.1','优化个人中心、预算防灾、在留期限及日语标题排版；211条学校选用记录匹配到单册候选，优先国家平台与课标网，出版社保留为备选。教材详情改用弹窗，新增四条开放学习入口。外部可读性仍待核对。','生活管理・予算と防災・在留期限・日本語見出しを改善。採用例211件の個別教材候補を優先し、人教社は予備リンクに変更。詳細ダイアログと公開学習資料4件を追加。閲覧可否は未確認。'],
['1.23.0','新增中国教科书图书馆：327条学校选用记录、257个教材系列、181条精确版本书目、1054条国家平台单册候选、143条课标网详情及20条出版社单册入口；支持个人书架、版本筛选、开放教育资源、PDF单双页阅读、目录、检索和本机进度。全站内页视觉整合，保留七套主题。外部链接及教材版本仍需核验。','中国教科書ライブラリーを追加。採用例327件、257シリーズ、個別版書誌181件、国家平台候補1054件、課標網143件、出版社個別リンク20件。書架・版別検索・公開教材・PDFの単ページ／見開き・目次・検索・端末内の閲覧記録に対応。7テーマを維持し内ページを改善。外部リンク・版の確認は引き続き必要。'],
['1.22.0','258篇古典诗文完整学习参考层；新增日语文章振假名和全文假名转换，扩充名家、语法及典故，优化本地备份和在留更新按钮。','古典詩文258件の学習参考資料、日本語文章のふりがな振り・全文かな変換を追加。作家・文法・典故を拡充し、バックアップと在留更新の操作を改善。'],
['1.21.4','小学75首、初中20首、高中40首诗词曲双语学习；新增日本汉文与文言文译注，全库258篇、153篇双语学习稿。','中国小学校75首・中学校20首・高校40首の対訳、漢文教材と訳注を拡充。全258件、対訳153件。'],
['1.21.3','古诗文逐句对照阅读、紧凑筛选及手机端作品跳转；扩充双语学习数据与日本汉文教材篇目。','漢詩・漢文の対照読解、検索欄のコンパクト化、モバイルの作品移動と対訳・教材の拡充。'],
['1.21.2','中日古诗文扩充至250条，226条原文、76条双语诗词（高中40首全部完成学习正文）；祝日日历、通信比较及快捷入口修正。','漢詩・漢文250件、原文226件、対訳学習76件（高校指定の詩詞曲40件すべて）。祝日カレンダー、通信比較、入口を改善。'],
['1.21.1','扩充古诗词：157篇目、137首原文、40首双语学习版；来源、学段、朝代、作者与完成度筛选。','漢詩157件、原文137件、対訳学習40件。出典・学段・時代・作者・収録状況の絞り込み。'],
['1.21.0','首页导航整合、生活快捷工具对齐、中日古诗词与汉文学习。','ホーム入口の整理、クイックツール整列、漢詩・漢文学習を追加。'],
['1.20.4','手机顶部语言与搜索对齐，读音标注、主题、配色紧凑靠右。','モバイルの言語と検索を整列し、読み方・テーマ・配色をコンパクトに右揃え。'],
['1.20.3','手机顶部读音标注移至搜索左侧，语言、主题、配色等宽排列。','モバイルの読み方設定を検索の左へ移動し、言語・テーマ・配色を均等に配置。'],
['1.20.2','七主题独立头图、和纸默认、手机顶部与语言入口修复、服务比较扩充。','7テーマの個別画像、和紙を初期設定、モバイル・言語入口改善、サービス比較拡充。'],
['1.20.1','独立配色、七主题标题对齐、旧主题快捷入口与工具字体修正。','独立した配色、見出しの整列、旧テーマの入口とツール書体を改善。'],
['1.20.0','现代简约蓝白重构，新增青岚主题；首页入口整理。','モダンテーマを刷新し青嵐を追加。ホームの入口を整理。'],
['1.19.0','制度更新、内容目录、多语言反馈、中日姓氏合并与医疗防灾扩充。','制度更新、コンテンツ一覧、多言語の意見フォーム、日中名字一覧と医療・防災ガイドの拡充。'],
['1.18.0','生活服务比较中心、费用比较、现代简约独立视觉重构。','生活サービス比較、総費用試算、モダンテーマ独自のデザイン。'],
['1.17.1','首页核心栏目等高精简，加入个人生活与工具快捷信息栏。','ホームの主要3欄をコンパクトに整え、生活管理と便利ツールのショートカットを追加。'],
['1.17.0','六主题宽幅设计与统一首页，搜索需求迁入全局搜索；合并发布1.15.0–1.17.0。','6テーマのワイドレイアウトとホーム刷新、目的別検索を全体検索に統合。'],
['1.16.0','统一我的生活中心：待办、期限、工时、预算、防灾。','マイ生活の管理画面を統合。'],
['1.15.0','统一生活导航与语言学习入口，保留既有指南及路线图。','生活ナビと言語学習の入口を統合。'],
['1.14.1','首页精简与现代简约重构：全局搜索面板、需求区紧凑搜索、品牌头图与导航卡片优化。','ホームとモダンテーマを刷新。全体検索パネル、目的別の検索、ブランド見出しと案内カードをコンパクトに。'],
['1.14.0','来日阶段导航、三问生活诊断、可选提醒及个人待办联动；与1.13.0合并发布。','来日前後のステージ案内、3問の生活ナビ、任意の予定登録とマイ生活連携。1.13.0と統合公開。'],
['1.13.0','现代简约第六主题、需求导向首页与Bento布局、品牌副标题和梦想标语。','第6テーマのモダンミニマル、目的別ホームとBentoレイアウト、ブランドメッセージ。'],
['1.12.1','界面细节优化：桌面读音标注移至右侧设置区，统一折叠框右侧展开箭头及首页分类图标的默认颜色；保留全部功能与偏好。','UIの調整：PC版のふりがな設定を右側に移動し、折りたたみの矢印を右側に統一。ホームのカテゴリーアイコンの色を統一し、既存機能と設定を維持。'],
['1.12.0','品牌视觉升级：统一新生活与日出标志、网站与PWA图标，紧凑页眉及日式杂志首页图文融合；保留五主题和全部生活功能。','ブランド刷新：新しい暮らしと日の出を表すマーク、サイト・PWAアイコン、コンパクトなヘッダー、和風エディトリアルのメインビジュアルを改善。5テーマと既存機能を維持。'],
['1.11.2','发布稳定性、IndexNow 失败恢复与移动端我的生活入口；优化两种玻璃主题及五主题底栏。','公開処理・IndexNowの再送信を改善し、モバイルのマイ生活入口、ガラス系2テーマと5テーマのナビゲーションを調整。'],
['1.11.1','中日姓氏历史数据、可选隐私友好访问统计、IndexNow 发布通知与工作流维护。','日中の姓・名字の歴史データ、オプションのアクセス解析、IndexNow通知と公開ワークフローの保守。'],
['1.11.0','搜索优化与网站可发现性：公开指南、工具、地区及年度数据的静态阅读页面；完善站点地图、内部链接、结构化数据及项目说明排版。','検索エンジン向けの静的ガイド・ツール・地域・年度データページ、サイトマップ、内部リンク、構造化データ、プロジェクト説明の読みやすさを改善。'],
['1.10.2','独立域名与迁移适配：同时兼容 GitHub Pages 子目录与独立域名根目录；发布时根据 Pages 配置生成搜索引擎地址；改善旧站 PWA 跳转兼容性及本地数据迁移说明，更新自动发布与维护组件。','独自ドメインに対応し、GitHub Pagesのサブディレクトリと独自ドメインのルートの両方をサポート。公開設定に応じて検索エンジン向けURLを生成し、旧サイトのPWA遷移と端末内データ移行の案内を改善。自動公開・保守のアクションを更新。'],
['1.10.1','全站界面审计与重构：统一内页标题、间距和表单；压缩工具与资源目录，重组制度专题、个人生活管理与税务导航，收纳路线图和指南的辅助入口，情景日语按需展开、词典分批展示，并为长篇指南提供页内导航，保持深层跳转、五主题和本地数据兼容。','全画面のUIを点検し、見出し・余白・フォームを統一。ツールとリソースの一覧を整理し、制度別ガイド・生活管理・税のページ内ナビゲーションを改善。補助リンクと場面別会話を折りたたみ、用語集を分割表示し、長文ガイドのページ内移動を改善。深いリンク・5テーマ・端末内データの互換性を維持。'],
['1.10.0','重构地区生活中心，扩充2021—2026最低工资、2025—2026协会健保与2019—2026国民年金数据；增加地区服务核验样本、制度变更记录、12种文件栏目示意及官方避难CSV本地查询。','地域生活センターを再構成。最低賃金2021～2026年、協会けんぽ2025～2026年、国民年金2019～2026年度のデータ、地域サービス、変更記録、12書類の項目図、避難CSV検索を追加。'],
['1.9.0','建设全国自治体官方目录采集与审核机制；扩充地区官网入口、47都道府县最低工资及生效日、制度来源维护报告；精简学校及教育机构说明。','全国自治体公式サイトの収集・確認基盤、地域別最低賃金47都道府県と発効日、制度資料の確認レポートを追加。学校関係者向け案内を整理。'],
['1.8.2','移除首页常见问题折叠入口，保留统一搜索与独立生活支援资料；更新七语言学校及教育机构页面，补充教育支援场景、隐私、PWA 与功能直达。','ホームのよくある困りごとを削除し、統合検索と生活支援資料は維持。学校関係者向けの7言語案内、活用場面、プライバシー、PWA、機能リンクを更新。'],
['1.8.1','扩展首页头图并整合唯一搜索框；16个常见问题全部收纳于默认折叠的入口；优化桌面与手机端图文构图、主题样式与七语言搜索文案，更新关于项目的设计理念。','メインビジュアルを拡張し、検索欄を統合。16件のよくある困りごとを初期状態で折りたたみ、PC・スマートフォンの構図、テーマ別表示、7言語の検索文言と設計方針を改善。'],
['1.8.0','统一首页搜索与生活问题入口，统一标题；新增全半角转换、年度所得税及年金、社会保险辅助计算；扩充地区官方服务、文件栏目说明、14篇指南办理核对与30天待办付款视图。','検索を統合し見出しを統一。全半角変換、税・年金・保険の試算、地域公式案内、書類・14件のガイド、30日間の予定と支払い表示を追加。'],
['1.7.2','新增七语言生活问题索引、重点操作翻译及未翻译内容标记；改善键盘焦点、阅读辅助、动态内容语义；加入内容结构与来源检查；优化生活计划选择、预算空值处理、保存反馈和网站状态。','7言語の困りごと検索、主要操作の翻訳、未翻訳部分の明示。キーボードフォーカス・読みやすさ・内容検査を改善し、生活計画・予算・保存表示・サイト状態を調整。'],
['1.7.1','资源目录扩充至330项、27类；新增 AI 助手、在线工具与数字阅读、学术研究与文献三个资源分类；扩充中日英资源说明与使用提示，统一首页对齐及新模块主题样式，改善日语标题和动态文本注音，默认关闭。','330件・27分類に拡充。AIアシスタント・オンラインツール・学術文献の分類を追加。中日英の説明と利用上の注意、ホームの整列、新規画面のテーマ、見出し・動的表示のふりがなを改善。初期設定はオフ。'],
['1.7.0','新增生活场景、地区生活、社会制度与权益、生活管理四大模块。生活事件可生成待办；地区索引由邮编构建，加入文件解读、固定费用与防灾清单及可打印求助卡。改进假名标注、状态页及使用说明。','生活場面・地域生活・制度と権利・生活管理を追加。行動計画を予定に連携し、郵便番号から地域索引を構築。書類解説、固定費、防災チェック、印刷カード、ふりがな、状態表示・使い方を改善。'],
['1.6.3','直达选中资源与工具内容；分类与工具链接支持直接访问，保留返回目录入口。统一页脚语言操作，扩充版本记录，并为独立启动的 PWA 增加短暂品牌动画。','選択したリソース・ツールへ直接移動。カテゴリー・ツールへの個別リンクと一覧への戻り口を整備。フッターの言語操作と更新履歴を改善し、単独起動時のPWAに短いブランドアニメーションを追加。'],
['1.6.2','浏览器语言自动识别、手动偏好及指定语言链接；可选 PWA 安装、基础离线缓存与按需邮编及汉字字库下载；新版检测、网站状态、自动链接检查、定期字库审核、CI 测试后部署及多语言 SEO。','ブラウザーの言語自動判定、選択の保存、言語指定リンク。任意のPWAインストール、基本画面と郵便番号・漢字データのオフライン利用。更新確認、サイト状態、リンク検査、定期辞書レビュー、CI後の公開、多言語SEO。'],
['1.6.1','日式杂志成为默认主题，保留已有主题偏好。18项生活工具按三类直接导航，统一生活助手按钮、默认关闭假名标注并扩充本地注音词汇，联动防灾指南、紧急联系和地区导航。','和風エディトリアルを既定に設定し、保存済みテーマは維持。18の生活ツールを3分類で直接案内。ボタンを統一し、ふりがなの初期設定を非表示に変更、地域・緊急連絡・防災ガイドを連携。'],
['1.6.0','统一颜色、字体、按钮及表单设计变量；新增和纸物语、日式杂志、液态玻璃、玻璃拟态和极光夜色五种全站主题。重构首页快捷入口和手机导航，记忆主题偏好并适配减少动态效果设置。','色・書体・ボタン・フォームのデザインを統一。和紙、エディトリアル、液体ガラス、磨りガラス、オーロラの5テーマを追加。ホームとモバイルナビを改善し、設定を保存、動きの軽減にも対応。'],
['1.5.0','个人生活中心支持在留期限、待办、工时、收藏及最近使用记录；新增 JSON 备份和日历导出。新增工资、日期、邮寄地址、日语文书及垃圾分类工具，以及六大类14篇生活知识指南。','在留期限・タスク・勤務時間・お気に入り・最近の利用を管理。JSONバックアップとカレンダー出力、給与・日付・住所・文例・ごみ分別ツール、6分野14件の生活ガイドを追加。'],
['1.4.1','资源目录分为核心与其他分类；新增工具直达入口、同义词及多关键词搜索排序。扩充紧急联系、非紧急咨询及使领馆资料。汉字结果优先、详情默认展开，修复吴语和闽南语解析，并新增 Baxter 中古音构建流程。','主要・その他のリソース分類を整理し、ツール直行リンク、同義語・複数語検索を追加。緊急・非緊急相談と領事情報を拡充。漢字結果を先に表示し、詳細を既定で展開。呉語・閩南語解析を改善し、Baxter中古音の構築手順を追加。'],
['1.4.0','简体姓名通过繁体及日本字形补充音读；在留更新材料独立勾选，兼职指南联动工时检查器。扩充五阶段指南、FAQ、情景会话和词汇；新增五类读音反查、声调忽略、生字本、《广韵》筛选及平水韵本地导入。','簡体字氏名の音読みを繁体字・日本の字体から補完。更新書類の個別チェックと勤務時間ツールへの連携。5段階のガイド、FAQ、会話、用語を拡充。5種類の読みから逆引き、声調を区別しない検索、単語帳、広韻フィルター、平水韻のローカル取込を追加。'],
['1.3.1','修复版本记录顺序与重复项；常用功能移至实用资源前；精简移动端顶部导航及资源目录。沿用全国邮编数据库安装流程。','更新履歴の重複と順序を修正。よく使う機能をリソースの前に移動し、モバイル上部ナビとリソース一覧を簡素化。全国郵便番号データの導入手順を維持。'],
['1.3','实用资源扩充至270项、24类；新增假名转换、日本年号、节假日历、邮编、简繁日字形对照和在留期限工具。新增外国籍儿童就学指南，优化桌面汉字读音布局。','270件・24分類のリソースを整備。かな変換、元号、祝日、郵便番号、字体比較、在留期限ツールと外国籍の子どもの就学ガイドを追加。漢字音比較のPC表示を改善。'],
['1.2.1','多字查询、简繁字形适配、吴语及闽南语、日语吴音与汉音的补充字库构建。','複数漢字検索、言語別字形、呉語・閩南語・呉音・漢音の追加辞書構築。'],
['1.2','新增地区导航、紧急求助、多语言咨询、FAQ、材料清单及汉字数据库构建流程；完整外部数据需另行导入。','地域別生活ナビ、緊急連絡先、多言語相談、FAQ、持ち物リスト、漢字データ構築手順を追加。外部の完全版データは別途導入が必要です。'],
['1.1','燕麦奶油品牌设计、汉字及姓名读音工具（基础字库）。','Oat & Ivory デザイン、漢字音・氏名の読み方ツール（基本辞書）。'],
['1.0','正式版：七语言响应式优化、完整租房流程、官方资源及升学分类调整。','正式版：7言語の表示改善、部屋探しの手順と公式情報、進学ガイドの分類見直し。'],
['1.0 RC 1 · Design 2.0','新增求职实战与升学指南、调整首页标题与路线图进度、复核41项指南的资料依据。','就活実践・進学ガイドを追加し、トップ見出し・進捗表示を改善。41件の案内の根拠を見直し。'],
['1.0 Beta 4.4 · Design 2.0','全站内页视觉统一；新增兼职、就职专题及招聘资源，扩充45个词汇。','全ページのデザインを統一し、アルバイト・就職ガイド、求人情報リンク、45語を追加。'],
['1.0 Beta 4.3 · Design 2.0','全新首页、毛玻璃搜索与手机底部导航；新增生活专题快捷入口，保留原有功能及译文。','トップページ、半透明の検索欄とモバイル下部ナビゲーションを刷新。生活テーマへの入口を追加し、既存機能と翻訳を維持。'],
['1.0 Beta 4.2 Preview','补全韩语、越南语、缅甸语41项结构化指南及85个词汇释义，并扩充项目说明、隐私和补充会话译文。仍待独立审核。','韓国語・ベトナム語・ミャンマー語の41件のガイド、85語の解説、プロジェクト情報、プライバシー説明、補足会話の翻訳草案を整備。独立した校閲は未完了。'],
['1.0 Beta 4.1 Preview','手机端全部八个栏目直接显示；首页、导航与视觉细节调整。译文覆盖范围不变。','モバイルで8項目を常時表示し、トップページとナビゲーションのデザインを改善。翻訳範囲は変更なし。'],
['1.0 Beta 4 Preview','手机导航优化；41项英文详细指南、10项韩越缅重点指南及词汇释义翻译草稿。完整译文与独立审核仍待完成。','モバイルナビゲーションを改善。英語41件、韓国語・ベトナム語・ミャンマー語各10件の詳細ガイドと用語解説を追加。全翻訳と独立した校閲は未完了。'],
['1.0 Beta 3.1','品牌更名为 LifeStart Japan（原 StudyStart Japan），以日本生活支援为长期方向，当前内容仍以留学生为中心。保留原有功能及本地保存标识。','LifeStart Japan（旧 StudyStart Japan）に名称変更。日本での生活支援を長期的な方向性とし、現在は留学生向けの情報が中心です。従来の機能と保存キーを維持しています。'],
['1.0 Beta 3','统一七种语言切换，部分详细译文仍待完成。','7言語の切り替えを統合。一部の詳細翻訳は未完了。'],
['1.0 Beta','公开测试版准备：部署说明、测试版提示、托管隐私与公开反馈入口。资料终审仍未完成。','公開ベータ版の準備：公開手順、ベータ表示、ホスティングのプライバシー説明、公開の意見提供先。全資料の最終確認は未完了。'],
['0.9','重点行政规则复核、计算边界检查及键盘访问改善；未完成全部内容终审。','主要な行政ルールの再確認、計算境界の検証、キーボード操作の改善。全内容の最終確認は未完了。'],
['0.8','项目介绍、学校关系者页面、隐私说明、反馈模板及版本记录。','プロジェクト紹介、学校関係者向け案内、プライバシー、意見提供用テンプレート、更新履歴。'],
['0.7.2','中日文独立字体、字号与微交互优化。','言語別フォント、文字サイズ、軽微な操作アニメーションの改善。'],
['0.7.1','视觉重构，减少重复卡片并改善信息层级。','デザインの整理、カードの削減、情報の階層化。'],
['0.7','独立导航、全站搜索、收藏与情景会话。','独立した画面、サイト内検索、お気に入り、場面別会話。'],
['0.6.1','兼职工时输入框固定冒号。','アルバイト時間入力の改善。'],
['0.6','生活费、租房、工时、期限计算及生活辞典。','生活費・賃貸初期費用・勤務時間・期限の計算、生活用語辞典。'],
['0.5','扩充生活手续指南，增加常用 App 与网站。','生活ガイドの拡充、アプリ・サイトの追加。'],
['0.4','个性化任务推荐及进度统计。','個別ロードマップと進捗集計。'],
['0.3','详细手续指南及假名注音。','手続き詳細とふりがな。'],
['0.2','首页视觉设计及插画。','ホーム画面とイラストの改善。'],
['0.1','初版中日双语任务清单。','中日二言語のチェックリスト。']];
const PROJECT_COPY={
about:{intro:['LifeStart Japan（原 StudyStart Japan）旨在为在日本生活的外国人提供容易理解、便于查找的信息。','LifeStart Japan（旧 StudyStart Japan）は、日本で暮らす外国人が必要な情報を見つけやすくするための個人プロジェクトです。'],sections:[
['开发背景','開発の背景','来日后的困难不仅来自语言，也来自信息分散、手续之间的关联不清楚，以及不知道如何向窗口咨询。项目从开发者自身的留学经历和教育学学习出发，将公开资料整理为可以逐步确认的生活指南。','来日後は、言語の壁だけでなく、情報が分散していることや手続きの順序、窓口での尋ね方が分からないことも課題になります。開発者自身の留学経験と教育学の学びを出発点に、公開情報を確認しやすい生活ガイドに整理しています。'],
['设计理念','設計方針','以在日本生活的人们的实际需求为出发点，将分散的信息、地区服务、行政手续、生活工具与个人计划相互联动，帮助用户从理解信息走向自主行动。视觉上以和纸物语为默认主题，通过统一设计系统提供七种可选主题，兼顾信息密度、阅读舒适度及电脑和移动设备的操作体验。支持七种语言（部分译文仍在完善）、可选假名标注、文字放大和高对比度阅读；无需注册，个人记录尽可能在本机处理和保存，并支持可选 PWA 安装、离线访问与备份。内容优先参考官方资料，通过自动检查与人工审核持续维护，不替代主管机构的正式指导。','日本で暮らす人々の実際のニーズを起点に、分散した情報、地域サービス、行政手続き、生活ツール、個人の計画をつなぎ、情報の理解から自ら行動するまでを支援します。視覚面では、和紙物語を標準テーマとし、共通のデザインシステムによる7つのテーマから選択できます。情報量と読みやすさのバランスを重視し、PC・スマートフォンの双方で使いやすい画面を目指します。7言語（一部翻訳は整備中）、任意のふりがな、文字拡大、高コントラストに対応し、登録不要で個人の記録をできる限り端末内で処理・保存します。PWAの任意インストール、オフライン利用、バックアップにも対応します。公的情報を優先し、自動検査と人による確認を通じて継続的に整備しますが、担当機関の正式な案内に代わるものではありません。'],
['开发方式','制作方法','本项目由个人企划，使用生成式AI辅助编写代码、整理内容及改进界面。现为公开测试版；资料和翻译仍需复核。','個人で企画し、生成AIをコード作成、内容整理、画面改善の補助に利用しています。現在は公開ベータ版であり、資料と翻訳の再確認が必要です。']]},
schools:{"intro":["可作为日本语学校、大学、大学院、专门学校及其他教育与外国人支援机构的免费生活综合信息辅助平台。","日本語学校、大学・大学院、専門学校、その他の教育機関や外国人支援機関で活用できる、無料の総合生活情報支援サイトです。"],"sections":[["来日前与入学指导","渡日前・入学時の案内","利用生活指南、材料清单和个性化路线图，帮助学生确认住址登记、在留、保险、住房、通信与银行等事项。","生活ガイド、必要書類のチェックリスト、個別ロードマップを利用し、住所登録、在留手続き、保険、住居、通信、銀行口座などを確認できます。"],["在学期间与毕业支援","在学中の相談・卒業支援","可在个别咨询时共同查看地区生活中心、社会制度与权益、常见文件解读、兼职工时和税务辅助计算。毕业、退学、入职、搬家及离境场景可生成建议行动计划，并由学生自行加入个人待办。 实用资源中的学术文献和在线工具、支持七种语言、可选假名、文字放大和高对比度；部分译文和自动注音仍需核对。","個別相談では地域生活センター、制度・生活の権利、書類の解説、アルバイトの勤務時間や税・社会保険の試算を一緒に確認できます。卒業・退学、就職、引越し、帰国などの場面別行動計画を作成し、学生自身の予定に追加できます。 実用リソースには学術文献やオンラインツールも掲載しています。7言語、任意のふりがな、文字拡大、高コントラストに対応します。一部の翻訳や自動付与された読みは確認が必要です。"],["使用方式与隐私","利用方法とプライバシー","可通过网页链接或二维码分享，无需注册；PWA 可选安装，首次成功缓存后可使用基础离线内容。个人计划、预算等保存在当前浏览器，可自行备份。共用设备请注意清除个人记录。","URLやQRコードで共有でき、登録は不要です。PWAは任意でインストールでき、初回の保存が完了すれば基本コンテンツをオフラインで利用できます。予定や予算などは利用中のブラウザーに保存され、利用者自身でバックアップできます。共用端末での記録の取り扱いにご注意ください。"]]},
'privacy-policy':{intro:['本站不要求登录，也不要求填写姓名、住址或证件号码。','ログインは不要で、氏名・住所・証明書番号の入力を求めません。'],sections:[
['个人生活中心','マイ生活','日程、工时、时薪、收支、学习目标、防灾联系信息和材料清单保存在当前浏览器。站内提醒默认关闭，不发送系统通知。导出文件包含个人信息和教材链接，未加密，请妥善保管。','予定・勤務時間・時給・家計・学習目標・防災連絡先・書類リストはこのブラウザーに保存されます。サイト内通知は初期設定でオフです。暗号化されていないバックアップには個人の記録と教科書リンクが含まれます。'],
['浏览器内持久保存的信息','ブラウザー内に保存する情報','任务勾选、当前阶段、语言和注音偏好、个性化选项（年龄范围等）、手动任务调整、视图设置、收藏项目编号。使用 localStorage 保存；这些信息可能反映个人情况，请在共用设备上注意。','チェック状況、現在の段階、言語・ふりがな設定、個別計画の選択肢（年齢層など）、手動での項目調整、表示設定、お気に入りの項目IDを localStorage に保存します。個人の状況を推測できる場合があるため、共用端末ではご注意ください。'],
['不进行持久保存的输入','永続保存しない入力','普通计算器金额、临时兼职工时、临时期限日期、搜索词仅在当前页面运行期间使用，重新加载后清除。个人中心主动登记的到期日、工时、待办、置顶与最近使用项目另存于当前浏览器；不自动保存普通计算器的输入。主动下载的日历文件可能包含填写的日期，由使用者自行管理。','通常の計算ツールの金額・勤務時間・期限日・検索語はページ内で利用し、再読み込みで消えます。生活管理に登録した満了日・勤務・予定・固定項目・最近利用した項目は別途端末内に保存します。自分でダウンロードしたカレンダーファイルには入力した日付が含まれる場合があり、利用者が管理します。'],
['网络与第三方服务','通信と外部サービス','本站代码不向服务器发送个人中心记录或普通计算器输入；垃圾分类工具仅在主动点击外部搜索时向搜索服务发送搜索词。不集成广告或外部AI接口。独立域名如启用 Cloudflare Web Analytics，会加载其统计脚本，用于汇总访问页面、来源、设备类别及性能数据；不使用 Cookie 或持久化用户标识进行统计。本站不会将个人中心记录或计算器输入作为统计事件发送。浏览器可阻止该脚本。详情见 Cloudflare 隐私政策。通过 GitHub Pages 访问时，GitHub 会出于安全目的记录并保存访问者 IP 地址。点击外部链接后适用相应服务的隐私政策；GitHub Issues 是外部公开反馈服务，需由用户主动提交。','生活管理の記録や通常の計算入力をサーバーに送信しません。ごみ検索は外部検索を選んだ時に検索語を外部へ送ります。広告や外部AI APIは組み込んでいません。独自ドメインで Cloudflare Web Analytics を有効にした場合、閲覧ページ、参照元、端末の種類、表示性能などの集計用スクリプトを読み込みます。Cookie や永続的な利用者識別子を使った計測ではありません。生活管理の記録や計算入力を計測イベントとして送信しません。ブラウザーでスクリプトをブロックできます。詳細は Cloudflare のプライバシーポリシーをご覧ください。GitHub Pages での閲覧時には、安全確保のため GitHub が訪問者のIPアドレスを記録・保存します。外部リンク先では各サービスの方針が適用されます。GitHub Issues は外部の公開意見受付サービスで、利用者自身による投稿が必要です。'],
['教材与PDF阅读记录','教科書・PDFの閲覧記録','教材收藏、手动页码与状态、个人官方链接、开放PDF的版本指纹及最后阅读页保存在本机。不会读取外站阅读历史；本地自选PDF的文件、名称与页码不持久保存。教材附加阅读记录不包含在现有个人中心JSON备份中。删除本站本地数据会同时清除这些教材记录。','教科書の保存、手動のページ・状態、個人用公式リンク、公開PDFの版の指紋と最終閲覧ページは端末内に保存します。外部サイトの閲覧履歴は取得せず、端末から選んだPDFのファイル・名称・ページは永続保存しません。追加の閲覧記録は現行の生活管理JSONバックアップの対象外です。ローカルデータ削除でこれらの記録も消去します。'],
['清除本地记录','ローカルデータの削除','可使用下方按钮删除本站保存的数据并重新加载页面，也可以在浏览器设置中删除相关站点数据。此操作不会删除已经下载的文件或外部服务的信息。','下のボタンで本サイトの保存データを削除して再読み込みできます。ブラウザーの設定から対象サイトのデータを削除することも可能です。ダウンロード済みのファイルや外部サービスの情報は削除されません。']]},
disclaimer:{intro:['本站是非官方生活辅助工具，不提供行政许可、法律判断或个别专业咨询。','本サイトは非公式の生活支援ツールであり、行政上の許可、法的判断、個別の専門相談を提供するものではありません。'],sections:[
['行政手续与时效','手続きと情報の時点','材料、费用、期限及适用条件可能随制度、自治体、学校和个人情况变化。请打开各指南的官方资料入口，确认最新要求；遇到不明确的情况请向办理机构咨询。资料整理日期并不表示每一项信息均已复核。','必要書類、費用、期限、適用条件は制度、自治体、学校、個別の状況により異なります。各ガイドの公式リンクから最新情報を確認し、不明点は担当窓口にお問い合わせください。資料整理日は全項目の検証完了を意味しません。'],
['工具与会话的限度','計算ツール・会話例の限界','推荐计划与勾选不代表法律义务或完成证明。计算结果仅供准备与估算，不保证兼职安排合法或手续申请获准。情景会话属于练习示例；不保证窗口答复一致。','推奨計画やチェックは法的義務や完了証明ではありません。計算結果は準備・概算の参考であり、就労の適法性や申請の許可を保証しません。会話は練習例で、窓口の回答と一致するとは限りません。'],
['公开资料与外部链接','公開資料と外部リンク','外部链接的内容和服务由各机构管理。本站不代表所列机构，也不保证其持续可用。资料与译文仍可能存在错误或过时信息。请勿仅依据本站作出重要行政决定。','リンク先の内容・サービスは各機関が管理しています。本サイトは掲載機関を代表せず、リンク先の継続利用を保証しません。情報や翻訳に誤り・更新遅れが残る場合があります。重要な手続きの判断は本サイトだけに依拠しないでください。']]}};
// Only infer the feedback destination for the intended standard GitHub Pages project URL.
function betaIssuesUrl(host,path,protocol){
 const match=/^([a-z0-9][a-z0-9-]*)\.github\.io$/i.exec(host);
 const repo=/^\/(study-start-japan|life-start-japan)(?:\/(?:index\.html)?)?$/.exec(path);
 if(protocol!=='https:'||!match||!repo)return null;
 return 'https://github.com/'+match[1]+'/'+repo[1]+'/issues';
}
// Keep original text and section headings; group complete sentences into readable paragraphs.
function projectParagraphs(text){
 const raw=String(text).trim(); if(!raw)return [];
 const chunks=raw.split(/(?<=[。！？။])(?=\s*\S)|(?<=[.!?])(?=\s+[\p{L}])/u);
 const out=[];let group='',count=0;const limit=/[。！？။]/u.test(raw)?125:240;
 for(const chunk of chunks){if(!chunk.trim())continue;if(group&&(count>=2||group.length+chunk.length>limit)){out.push(group.trim());group='';count=0;}group+=chunk;count++;}if(group.trim())out.push(group.trim());return out.map(x=>el('p','project-paragraph',x));
}
function append126Outlook(item,z,j){
 const L=v111T;
 const summary=L(z,j,
  '33 guides now cover everyday procedures in Japan. Choose certificates, check materials and sources, and add reminders. Seven municipalities have direct links for resident records, tax and health insurance.',
  '일본 생활 절차 안내 33건을 추가했습니다. 증명서 선택, 준비물과 출처 확인, 일정 등록이 가능합니다. 7개 지자체의 주민표·세금·국민건강보험 페이지로 바로 이동할 수 있습니다.',
  'Thêm 33 hướng dẫn thủ tục tại Nhật. Chọn giấy tờ, kiểm tra hồ sơ và nguồn chính thức, thêm lịch nhắc. Có liên kết trực tiếp về cư trú, thuế và bảo hiểm y tế tại 7 địa phương.',
  'ဂျပန်တွင် လုပ်ဆောင်ရမည့် လုပ်ငန်းစဉ် ၃၃ ခုအတွက် လမ်းညွှန်များ ထည့်ထားသည်။ လိုအပ်သည့် စာရွက်စာတမ်းနှင့် ရင်းမြစ်များကို စစ်ဆေးပြီး သတိပေးချက် ထည့်နိုင်သည်။ ဒေသ ၇ ခုအတွက် အိမ်ထောင်စုစာရင်း၊ အခွန်နှင့် ကျန်းမာရေးအာမခံ လင့်ခ်များ ပါရှိသည်။');
 const body=el('div','v26-release'),link=el('a','',v26Title()+' →');
 link.href='#life-db';
 body.append(el('p','',summary),link);
 const plan=el('section','v26-outlook'),list=el('ol');
 plan.append(el('h3','',L('接下来计划更新','今後の更新予定','Planned updates','다음 업데이트 계획','Kế hoạch cập nhật','လာမည့် အစီအစဉ်များ')));
 const rows=[
  ['1.27.0',L('地区生活中心深化','地域の生活情報を拡充','More local services','지역 생활 정보 확대','Mở rộng thông tin địa phương','ဒေသဆိုင်ရာ အချက်အလက် တိုးချဲ့ရန်'),
   L('覆盖更多市区町村，补充垃圾回收、防灾和多语言咨询窗口。','対象の自治体を増やし、ごみ収集・防災・多言語相談の窓口を掲載。','Find waste collection, disaster preparedness and multilingual help in more municipalities.','더 많은 지자체의 쓰레기 수거, 방재, 다국어 상담 창구를 안내합니다.','Thêm địa phương, lịch thu gom rác, thông tin phòng chống thiên tai và tư vấn đa ngôn ngữ.','ဒေသအလိုက် အမှိုက်သိမ်းခြင်း၊ ဘေးအန္တရာယ် ကြိုတင်ပြင်ဆင်ခြင်းနှင့် ဘာသာစုံ အကူအညီများ။')],
  ['1.28.0',L('智能手续办理助手','手続きナビ','Personal procedure planner','맞춤형 절차 도우미','Trợ lý thủ tục','လုပ်ငန်းစဉ် အကူအညီ'),
   L('根据搬家、毕业、就职等情况，生成材料清单和办理日程。','引越し・卒業・就職などに合わせて必要書類と手続きの日程を作成。','Build a checklist and schedule for moving, graduating or starting work.','이사, 졸업, 취업 상황에 맞춰 서류 목록과 일정을 만듭니다.','Lập danh sách hồ sơ và lịch làm thủ tục khi chuyển nhà, tốt nghiệp hoặc đi làm.','အိမ်ပြောင်း၊ ဘွဲ့ရ၊ အလုပ်ဝင်ချိန်အတွက် လိုအပ်သည့်စာရင်းနှင့် အချိန်ဇယား။')],
  ['1.29.0',L('行政文件与表格中心','行政文書・申請書ガイド','Notices and forms','행정 문서와 서식','Văn bản và biểu mẫu','အစိုးရစာနှင့် ပုံစံများ'),
   L('解读常见通知书，提供申请表逐栏填写示例。','よく届く通知書の読み方と申請書の項目別記入例を紹介。','Understand common notices and see field-by-field examples for applications.','자주 받는 통지서를 설명하고 신청서 항목별 작성 예시를 제공합니다.','Giải thích thông báo thường gặp và minh họa cách điền từng mục trong đơn.','အများသုံး အကြောင်းကြားစာ ရှင်းလင်းချက်နှင့် လျှောက်လွှာ တစ်ကွက်ချင်း ဖြည့်နည်း။')]
 ];
 for(const [version,title,detail] of rows){
  const row=el('li');row.dataset.plannedVersion=version;
  row.append(el('span','','v'+version),el('strong','',title),el('p','',detail));list.append(row);
 }
 plan.append(list,el('small','',L('以上为初步计划，内容和顺序可能调整。','内容や順序は変更になる場合があります。','Plans and order may change.','내용과 순서는 변경될 수 있습니다.','Nội dung và thứ tự có thể thay đổi.','အစီအစဉ်နှင့် အစဉ်အတိုင်း ပြောင်းလဲနိုင်သည်။')));
 body.append(plan);item.append(body);
}
function languageCoverage(){
 const panel=el('aside','lsj-languages');
 const copy=LSJBrand[LSJLocale.html(activeLocale())],names=copy.languageNames;
 const title=v111T('7 种界面语言','7つの表示言語','7 interface languages','화면 언어 7종','7 ngôn ngữ giao diện','မျက်နှာပြင် ဘာသာစကား ၇ မျိုး');
 const list=el('p','lsj-locale-list');
 if(['zh','zh-Hant','ja'].includes(activeLocale())){
  const parts=names.split('、');
  parts.forEach((name,i)=>list.append(el('span','',name+(i<parts.length-1?'、':''))));
 }else list.textContent=names;
 panel.append(el('strong','',title),list);
 panel.append(el('p','muted',copy.languageNote));
 return panel;
}
function renderReleaseArchive(root){
 const L=v111T,search=el('input'),bar=el('div','archive-controls'),count=el('span','muted');
 search.type='search';search.placeholder=L('搜索版本号或关键词','バージョン・キーワードを検索','Search versions or keywords','버전 검색','Tìm phiên bản','ဗားရှင်းရှာရန်');
 search.setAttribute('aria-label',search.placeholder);count.setAttribute('role','status');
 const toggle=el('button','secondary'),groups=new Map();toggle.type='button';
 bar.append(search,toggle,count);root.append(bar);
 function sync(){
  const open=[...groups.values()].every(d=>d.open);toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?L('收起历史','履歴を閉じる','Collapse history','기록 접기','Thu gọn','ခေါက်ရန်'):L('展开全部','すべて表示','Expand all','모두 펼치기','Mở tất cả','အားလုံးပြရန်');
 }
 const entries=RELEASES.map(([v,z,j,year=2026],i)=>{
  const item=el('section','release-entry');item.append(el('h2','','v'+v));
  if(v==='1.28.2'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,
    'Added 26 procedure topics, shared checklists, office filters and Japanese counter cards. Look up 100 Japanese abbreviations, compare 100 word pairs, save words and practice with examples. Simplified the mobile arrival link.',
    '절차 26개, 준비물 통합 보기, 창구 필터와 일본어 카드를 추가했습니다. 일본어 약어 100개와 중일 단어 100쌍, 오늘의 단어, 단어장, 예문 연습을 제공하고 모바일 입국 준비 링크를 간소화했습니다.',
    'Thêm 26 mục thủ tục, danh sách hồ sơ chung, bộ lọc theo quầy và thẻ tiếng Nhật. Tra 100 từ viết tắt tiếng Nhật, so sánh 100 cặp từ, lưu từ và luyện ví dụ. Rút gọn liên kết chuẩn bị đến Nhật trên điện thoại.',
    'လုပ်ငန်းစဉ် ၂၆ ခု၊ ပေါင်းစည်းစာရင်း၊ ကောင်တာအလိုက် စစ်ထုတ်မှုနှင့် ဂျပန်စာကတ် ထည့်ထားသည်။ ဂျပန်အတိုကောက် ၁၀၀ ရှာနိုင်သည်။ စကားလုံးအတွဲ ၁၀၀ ကို နှိုင်းယှဉ်၊ သိမ်းပြီး လေ့ကျင့်နိုင်သည်။ ဖုန်းပေါ်ရှိ ခရီးပြင်ဆင်ရန် လင့်ခ်ကို တိုစေသည်။')),
    ...['procedure-planner','word-contrast'].map(id=>v15A(id,V28.t(id)+' →')),languageCoverage());
   item.append(body);
  }else if(v==='1.28.1'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,'Plan your first arrival in eight stages, compare housing costs and pack for the season. Fixed the mobile navigation icon and added an occasional floral welcome.','8단계 입국 준비, 주거비 비교와 짐 목록을 추가했습니다. 모바일 아이콘을 수정하고 가끔 꽃 애니메이션을 표시합니다.','Chuẩn bị theo 8 giai đoạn, so sánh chi phí chỗ ở và soạn hành lý. Sửa biểu tượng di động và thêm màn hoa chào đón không thường xuyên.','ပြင်ဆင်မှု ၈ ဆင့်၊ နေစရိတ်နှိုင်းယှဉ်မှုနှင့် အထုပ်စာရင်း ထည့်ထားသည်။ ဖုန်းမီနူးပုံ ပြင်ပြီး ရံဖန်ရံခါ ပန်းအဖွင့်ပြသသည်။')),el('p','',L('新增 32 个日本汉字的普通话拟音（草案），首页增选中日英诗句各三组。','日本漢字32字の普通話の提案音（草案）と日中英の詩句各3編を追加。','Added draft Mandarin readings for 32 kanji and nine verses in Chinese, Japanese and English.','일본 한자 32자의 중국어 제안음(초안)과 중·일·영 시구 각 3편을 추가했습니다.','Thêm âm Quan thoại dự thảo cho 32 chữ và 9 câu thơ Trung, Nhật, Anh.','ခန်းဂျီး ၃၂ လုံးအတွက် တရုတ်အသံမူကြမ်းနှင့် တရုတ်၊ ဂျပန်၊ အင်္ဂလိပ် ကဗျာ ၉ ပုဒ် ထည့်ထားသည်။')),Arrival.link(),v15Tool('han',JapanReadings.title()+' →'));
   item.append(body);
  }else if(v==='1.28.0'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,'Combine six life events into a personal checklist. Review documents, offices and preparation dates. Compare Chinese and Japanese words and idioms in context.','여섯 가지 생활 변화를 한 계획으로 묶고 서류와 창구, 준비일을 확인하세요. 중일 동형이의어와 사자성어도 예문으로 비교할 수 있습니다.','Gộp sáu tình huống vào một kế hoạch, kiểm tra hồ sơ, nơi làm và ngày chuẩn bị. So sánh từ và thành ngữ Trung–Nhật qua ví dụ.','အခြေအနေခြောက်မျိုးကို ပေါင်း၍ စာရွက်စာတမ်း၊ ရုံးနှင့် ပြင်ဆင်ရက်ကို စီစဉ်နိုင်သည်။ တရုတ်နှင့် ဂျပန်စကားလုံး၊ စကားပုံများကို ဥပမာဖြင့် နှိုင်းယှဉ်နိုင်သည်။')),
    el('p','',L('来日前可估算首月开销，按阶段查看优先事项。统一个人中心导航，补齐专题导航并区分工具分组。','来日前に初月の費用を試算し、段階ごとに優先事項を確認できます。マイページのナビを統一し、特集のナビとツールの分類を改善しました。','Estimate your first month before arrival and see what to do first at each stage. Personal pages now share navigation, topics have clearer links and tools are grouped.','입국 전 첫 달 비용을 계산하고 단계별 우선순위를 확인하세요. 개인 메뉴를 통일하고 주제 탐색과 도구 분류를 개선했습니다.','Ước tính chi phí tháng đầu trước khi đến Nhật và xem việc ưu tiên theo từng giai đoạn. Các trang cá nhân dùng chung menu, chuyên đề và nhóm công cụ dễ tìm hơn.','ဂျပန်မလာမီ ပထမလကုန်ကျစရိတ်ကို ခန့်မှန်းပြီး အဆင့်အလိုက် ဦးစားပေးလုပ်ရန်များကို ကြည့်နိုင်သည်။ ကိုယ်ပိုင်စာမျက်နှာများတွင် မီနူးကို တူညီစေပြီး အကြောင်းအရာနှင့် ကိရိယာအုပ်စုများကို ရှာရလွယ်စေသည်။')),
   ...['procedure-planner','word-contrast'].map(k=>v15A(k,V28.t(k)+' →')));
   item.append(body);
  }else if(v==='1.27.2'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,
    'Five headlines and 45 credited excerpts from classic and modern poems rotate with the seasons, solar terms and holidays. Switch between the translation and the original. Find Quick life check and Calendar in Your life in Japan.',
    '홈에서 문구 5개와 고전·근현대 시구 45개를 계절, 절기, 기념일에 맞춰 보여 줍니다. 작가와 제목을 확인하고 원문과 번역을 전환할 수 있습니다. 생활 진단과 달력은 일본 생활 안내에서 이용하세요.',
    'Trang chủ có 5 khẩu hiệu và 45 trích đoạn thơ cổ điển và hiện đại theo mùa, tiết khí và ngày lễ. Có tên tác giả, tác phẩm và nút xem bản gốc. Kiểm tra nhanh và lịch đã chuyển vào mục hướng dẫn cuộc sống tại Nhật.',
    'ပင်မစာမျက်နှာတွင် ဆောင်ပုဒ် ၅ ခုနှင့် ရာသီ၊ ပွဲတော်အလိုက် ကဗျာဟောင်းနှင့် ခေတ်သစ်ကဗျာ ကောက်နုတ်ချက် ၄၅ ခု ပါဝင်သည်။ ကဗျာဆရာနှင့် ခေါင်းစဉ်ကို ဖော်ပြပြီး ဘာသာပြန်နှင့် မူရင်းကို ပြောင်းဖတ်နိုင်သည်။ အမြန်လမ်းညွှန်နှင့် ပြက္ခဒိန်ကို ဂျပန်ဘဝလမ်းညွှန်သို့ ရွှေ့ထားသည်။')),
    v15A('life-journey',v1700L('title')+' →'));
   item.append(body);
  }else if(v==='1.27.1'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,
    'The homepage rotates two headlines and offers 36 original verses in seven languages, including seasonal and holiday poems. Tap to read another. See how many tasks you selected for a life event and filter guides by six topics. We updated the roadmap and self-check and aligned the rights topics. Local procedures and reminders now have separate sections. The tools directory and name reading form have a new layout. Reverse kanji lookup opens by default. A personal procedure planner is next.',
    '홈 화면에서 두 가지 표어와 계절 및 기념일을 담은 창작시 36편을 7개 언어로 만나 보세요. 버튼을 눌러 다른 시를 읽을 수 있습니다. 생활 상황별로 선택한 항목 수를 확인하고 생활 지식을 6개 주제로 필터링할 수 있습니다. 가이드, 로드맵, 진단과 생활 권리 화면을 정리했습니다. 지역 절차와 일정을 구분하고 도구 목록과 이름 읽기 화면을 개선했습니다. 한자 독음 역검색은 기본으로 펼쳐집니다. 다음은 맞춤형 절차 도우미입니다.',
    'Trang chủ luân phiên hai khẩu hiệu và có 36 bài thơ ngắn bằng 7 ngôn ngữ, gồm cả thơ theo mùa và dịp đặc biệt. Nhấn để đổi bài. Xem số việc đã chọn theo tình huống và lọc hướng dẫn theo 6 chủ đề. Cải tiến lộ trình, trang tự đánh giá và bố cục mục quyền lợi. Tách thủ tục và lịch địa phương, sắp xếp lại danh mục công cụ và phần đọc tên. Khung tìm chữ Hán theo âm đọc được mở sẵn. Tiếp theo là trợ lý thủ tục.',
    'ပင်မစာမျက်နှာမှာ ဆောင်ပုဒ် ၂ ခုနဲ့ ရာသီအလိုက်၊ ပွဲတော်အလိုက် ကဗျာတို အပါအဝင် မူရင်းကဗျာ ၃၆ ပုဒ်ကို ဘာသာစကား ၇ မျိုးဖြင့် ဖတ်နိုင်ပါပြီ။ ခလုတ်နှိပ်ပြီး ကဗျာပြောင်းနိုင်ပါတယ်။ ရွေးထားသော လုပ်စရာအရေအတွက်ကို ကြည့်နိုင်ပြီး လမ်းညွှန်များကို ကဏ္ဍ ၆ ခုဖြင့် စစ်ထုတ်နိုင်သည်။ လုပ်ငန်းစဉ်၊ စစ်ဆေးချက်နှင့် အခွင့်အရေးစာမျက်နှာများကို ပြင်ဆင်ထားသည်။ ဒေသဆိုင်ရာ လုပ်ထုံးလုပ်နည်းများနှင့် အချိန်ဇယားကို ခွဲထားပြီး ကိရိယာစာရင်းနှင့် အမည်ဖတ်နည်း စာမျက်နှာကို ပြင်ဆင်ထားသည်။ အသံထွက်ဖြင့် ခန်းဂျီးရှာရန် အကွက်ကို ဖွင့်ထားသည်။ နောက်တစ်ဆင့်တွင် လုပ်ထုံးလုပ်နည်း အကူအညီကို ထည့်မည်။')),
    v15A('life-journey',v1700L('title')+' →'));
   item.append(body);
  }else if(v==='1.27.0'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,
    'Find 50 cities and wards by name or postcode. Check offices, waste calendars, healthcare, disaster maps and multilingual advice. Add confirmed dates to your calendar. Next up, personal checklists for moving, graduation and work.',
    '지역명이나 우편번호로 50개 시·구의 관공서, 쓰레기 수거일, 의료, 방재 및 다국어 상담 정보를 찾고 확인한 날짜를 일정에 추가하세요. 다음 버전은 이사·졸업·취업 절차와 준비물 안내입니다.',
    'Tra 50 thành phố và quận bằng tên hoặc mã bưu điện. Xem cơ quan, lịch rác, y tế, phòng thiên tai và tư vấn đa ngôn ngữ. Thêm ngày đã xác nhận vào lịch. Bản tới sẽ có danh sách thủ tục chuyển nhà, tốt nghiệp và đi làm.',
    'မြို့နှင့် ရပ်ကွက် ၅၀ ကို အမည် သို့မဟုတ် စာပို့ကုဒ်ဖြင့်ရှာပါ။ ရုံး၊ အမှိုက်၊ ဆေးခန်း၊ ဘေးအန္တရာယ်နှင့် ဘာသာစုံအကူအညီကြည့်ပြီး ရက်ထည့်နိုင်သည်။ နောက်တစ်ကြိမ်တွင် အိမ်ပြောင်း၊ ဘွဲ့ရ၊ အလုပ်စဝင်အတွက် လုပ်ငန်းစာရင်း ထည့်ပါမည်။')),v15A('local-life',V27.title()+' →'));
   item.append(body);
  }else if(v==='1.26.4'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,
    'Fixed uneven spacing in resource categories, the expand button and navigation when Japanese readings are on. Long labels wrap without splitting the counts.',
    '일본어 후리가나를 켰을 때 홈의 자료 분류, 펼치기 버튼과 메뉴 글자가 벌어지는 문제를 수정했습니다. 긴 분류명은 줄을 바꾸고 개수는 한 줄에 표시합니다.',
    'Đã sửa lỗi giãn chữ ở các danh mục tài nguyên trên trang chủ, nút mở rộng và thanh điều hướng khi bật furigana. Tên dài có thể xuống dòng nhưng số lượng vẫn nằm trên một dòng.',
    'ဂျပန်စာ အသံထွက်ဖော်ပြချိန်တွင် ပင်မစာမျက်နှာရှိ ရင်းမြစ်အမျိုးအစားများ၊ ဖြန့်ကြည့်ရန် ခလုတ်နှင့် မီနူးတို့၌ စာလုံးများ ကွာနေခြင်းကို ပြင်ဆင်ထားသည်။ အမည်ရှည်များကို စာကြောင်းခွဲပြီး အရေအတွက်ကို တစ်ကြောင်းတည်း ပြထားသည်။')));
   item.append(body);
  }else if(v==='1.26.3'){
   const code=LSJLocale.html(activeLocale()),copy=LSJBrand[code];
   const body=el('div','v26-release'),link=el('a','',v15ItemLabel('knowledge')+' →');
   link.href='discover/'+code+'/index.html';
   body.append(el('p','',copy.release263),link);
   item.append(body);
  }else if(v==='1.26.2'){
   const code=LSJLocale.html(activeLocale()),copy=LSJBrand[code];
   const body=el('div','v26-release'),about=el('a','',copy.about+' →');
   about.href='about/'+code+'.html';
   body.append(el('p','',copy.release),about);
   item.append(body);
  }else if(v==='1.26.1'){
   const body=el('div','v26-release');
   body.append(el('p','',L(z,j,
    'Added a 50-topic user guide separate from the disclaimer. Added Korean, Vietnamese and Burmese text for all 33 procedure guides. Improved tool, dashboard and footer translations. The calendar highlights weekends, holidays and today.',
    '사용법 50개와 면책 사항을 분리했습니다. 절차 안내 33건에 한국어·베트남어·미얀마어 본문을 추가했습니다. 도구, 내 생활, 하단 메뉴 번역과 달력의 주말·공휴일·오늘 표시를 개선했습니다.',
    'Tách 50 mục hướng dẫn khỏi trang miễn trừ. Đã bổ sung tiếng Hàn, Việt và Myanmar cho 33 hướng dẫn. Cải thiện bản dịch công cụ, trang cá nhân và chân trang. Lịch làm nổi bật cuối tuần, ngày lễ và hôm nay.',
    'သုံးနည်း ၅၀ နှင့် တာဝန်ကင်းလွတ်ချက် ခွဲထားသည်။ လမ်းညွှန် ၃၃ ခုတွင် ကိုရီးယား၊ ဗီယက်နမ်နှင့် မြန်မာစာ ဖြည့်ထားသည်။ ကိရိယာ၊ ကိုယ်ပိုင်စာမျက်နှာနှင့် အောက်ခြေ ဘာသာပြန်ကိုပြင်ပြီး စနေ၊ တနင်္ဂနွေ၊ ရုံးပိတ်ရက်နှင့် ယနေ့ကို ခွဲပြထားသည်။')));
   const manual=el('a','',loc('功能使用说明','使い方')+' →');manual.href='#how-to-use';body.append(manual);
   item.append(body);
  }else if(v==='1.26.0')append126Outlook(item,z,j);
  else item.append(el('p','',releaseTranslation(z,j)));
  if(i<3)root.append(item);
  else{
   if(!groups.has(year)){
    const d=el('details','archive-year');d.append(el('summary'));d.ontoggle=sync;groups.set(year,d);root.append(d);
   }
   groups.get(year).append(item);
  }
  return item;
 });
 function filter(){
  const q=search.value.trim().toLowerCase();
  let hits=0;
  for(const item of entries){item.hidden=!item.textContent.toLowerCase().includes(q);if(!item.hidden)hits++;}
  for(const [year,d] of groups){
   const n=d.querySelectorAll('.release-entry:not([hidden])').length;
   d.firstChild.textContent=year+' · '+L('历史版本','以前のバージョン','Previous releases')+' ('+n+')';d.hidden=!n;d.open=!!q&&!!n;
  }
  count.textContent=hits?hits+' / '+entries.length:L('没有匹配版本','該当する履歴なし','No matching versions');
  toggle.hidden=!!q;sync();
 }
 toggle.onclick=()=>{const expand=toggle.getAttribute('aria-expanded')!=='true';for(const d of groups.values())d.open=expand;sync();};
 search.oninput=filter;filter();
}
function renderProject(){
 const toggle=$('footer-toggle');
 toggle.textContent=v172L(['项目与资源','サイト情報・資料','Project & resources','프로젝트 및 자료','Dự án và tài liệu','ပရောဂျက်နှင့် ရင်းမြစ်များ']);
 toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
 const surname=$('seo-surnames-link');
 if(surname){
  const code=LSJLocale.html(activeLocale());
  surname.href='discover/'+code+'/data/surnames.html';
  surname.hreflang=code;
  surname.textContent=v172L(['中日姓氏排行','日中名字ランキング','Surname rankings','중일 성씨 순위','Xếp hạng họ Trung – Nhật','မျိုးရိုးအမည် အဆင့်']);
 }
 const discovery=$('seo-discover-link');if(discovery){const locale=activeLocale(),code=locale==='zh'?'zh-CN':locale;discovery.href='discover/'+(['ja','zh-CN','zh-Hant','en','ko','vi','my'].includes(code)?code:'ja')+'/index.html';discovery.textContent=v172L(['生活指南与数据（阅读版）','生活ガイド・データ（読み物）','Life guides & data','생활 가이드와 데이터','Hướng dẫn và dữ liệu đời sống','လူနေမှု လမ်းညွှန်နှင့် ဒေတာ']);}
 const nav=$('project-nav');nav.setAttribute('aria-label',loc('项目信息','プロジェクト情報'));nav.replaceChildren(...PROJECT_PAGES.map(([id,z,j])=>{const a=el('a','',loc(z,j));a.href='#'+id;if(page===id)a.setAttribute('aria-current','page');return a;}));
 const info=PROJECT_PAGES.find(x=>x[0]===page);if(!info)return;
 const root=$('project-page');const heading=el('div','project-heading');heading.append(el('p','project-status',releaseCopy()[2]),el('h1','',loc(info[1],info[2])));root.replaceChildren(heading);const content=el('div','project-body');root.append(content);
 if(page==='how-to-use'){
  heading.append(el('p','project-intro',v1400L('subtitle')+' · '+v1401L('privacy')));
  heading.append(el('p','project-intro',v111T('按功能查找说明，展开查看操作步骤和实例。','項目を開いて手順を確認し、各機能へ移動できます。','Find a topic, expand the steps and open the feature.','주제를 펼쳐 사용법을 확인하고 기능으로 이동하세요.','Mở chủ đề để xem hướng dẫn rồi tới chức năng.','အကြောင်းအရာဖွင့်၍ သုံးနည်းကြည့်ပြီး လုပ်ဆောင်ချက်ဖွင့်ပါ။')));
  renderUserGuide(content);
 }
 if(['about','schools','how-to-use'].includes(page))root.insertBefore(languageCoverage(),content);
 const copy=PROJECT_COPY[page];if(B42_PROJECT[activeLocale()]?.[page]){const v=B42_PROJECT[activeLocale()][page];heading.append(el('p','project-intro',v.intro));for(const [title,text] of v.sections){const sec=el('section','project-section');sec.append(el('h2','',title),...projectParagraphs(text));content.append(sec);}}else if(copy&&extraIndex()>=0&&POLICY_ROWS[page]){content.append(el('p','',POLICY_ROWS[page][0][extraIndex()]));}else if(copy){heading.append(el('p','project-intro',loc(...copy.intro)));for(const [z,j,cz,cj] of copy.sections){const s=el('section','project-section');s.append(el('h2','',loc(z,j)),...projectParagraphs(loc(cz,cj)));content.append(s);}}
 if(page==='about'){
  content.append(v15Btn(FlowerIntro.label(),()=>FlowerIntro.play(true)));
  const code=LSJLocale.html(activeLocale()),link=el('a','guide-link',LSJBrand[code].about+' →');
  link.href='about/'+code+'.html';heading.append(link);
  const section=el('section','project-section');section.append(el('h2','',loc('体验网站功能','主な機能')));const links=el('div','project-inline-links');for(const [id,z,j] of PAGES.filter(x=>['planner','guide','phrases','tools'].includes(x[0]))){const a=el('a','',loc(z,j)+' →');a.href='#'+id;links.append(a);}section.append(links);content.append(section);}
 if(page==='schools'){const section=el('section','project-section');section.append(el('h2','',v172L(['可直接使用的功能','主な機能へのリンク','Explore relevant features','주요 기능 바로가기','Các chức năng liên quan','သက်ဆိုင်သော လုပ်ဆောင်ချက်များ'])));const links=el('div','project-inline-links');for(const [id,labels] of [["planner",["个性化路线图","個別ロードマップ","Personal roadmap","개인별 로드맵","Lộ trình cá nhân","ကိုယ်ပိုင်အစီအစဉ်"]],["guide",["生活指南","生活ガイド","Life guides","생활 가이드","Hướng dẫn đời sống","လူနေမှုလမ်းညွှန်"]],["life-events",["生活场景中心","生活場面ガイド","Life events","생활 상황","Tình huống đời sống","လူနေမှုအခြေအနေများ"]],["local-life",["地区生活中心","地域生活センター","Local life","지역 생활","Dịch vụ địa phương","ဒေသဝန်ဆောင်မှု"]],["life-rights",["制度与生活权益","制度・生活の権利","Life and rights","제도와 권리","Chế độ và quyền lợi","စနစ်နှင့် အခွင့်အရေး"]],["tools",["生活实用工具","生活便利ツール","Practical tools","생활 도구","Công cụ đời sống","လူနေမှုကိရိယာများ"]],["apps",["实用资源","リソース","Resources","자료","Tài nguyên","ရင်းမြစ်များ"]],["my-life",["我的日本生活","マイ生活管理","My life","내 생활","Cuộc sống của tôi","ကျွန်ုပ်၏ လူနေမှု"]],["install-app",["安装与离线","アプリ・オフライン","Install & offline","설치 및 오프라인","Cài đặt và ngoại tuyến","တပ်ဆင်ခြင်းနှင့် အော့ဖ်လိုင်း"]],["feedback",["意见反馈","ご意見・情報提供","Feedback","의견 보내기","Góp ý","အကြံပြုချက်"]]]){const a=el('a','',v172L(labels)+' →');a.href='#'+id;links.append(a);}section.append(links);content.append(section);}
 if(page==='privacy-policy'){const a=el('a','guide-link',loc('GitHub 隐私声明 ↗','GitHub プライバシー声明 ↗'));a.href='https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';a.target='_blank';a.rel='noopener noreferrer';const cf=el('a','guide-link','Cloudflare Privacy Policy ↗');cf.href='https://www.cloudflare.com/privacypolicy/';cf.target='_blank';cf.rel='noopener noreferrer';content.append(a,cf);const b=el('button','secondary',loc('删除本站本地数据','本サイトの保存データを削除'));b.type='button';const status=el('p','muted');status.setAttribute('role','status');b.onclick=()=>{if(!confirm(loc('确定删除进度、收藏、计划和偏好设置？此操作不可撤销。','進捗・お気に入り・計画・設定を削除しますか？元に戻せません。')))return;try{sessionStorage.removeItem('lsj-library-selects');}catch{}try{localStorage.removeItem(KEY);localStorage.removeItem(HAN_NOTEBOOK_KEY);localStorage.removeItem(V15_KEY);localStorage.removeItem('lsj-access-v172');for(const key of ['lsj-textbook-progress-v1','lsj-textbook-official-links-v1','lsj-open-pdf-progress-v1'])localStorage.removeItem(key);location.reload();}catch{status.textContent=loc('无法直接清除，请在浏览器设置中删除本站的数据。','削除できませんでした。ブラウザーの設定から本サイトのデータを削除してください。');}};content.append(el('p','muted',v14Text('生字本仅在本机保存你主动收藏的汉字（最多500字），不会保存查询的姓名。删除本地数据也会清空生字本。','漢字帳には保存を選んだ漢字のみ（最大500字）を端末内に保存し、検索した氏名は保存しません。ローカルデータの削除で漢字帳も消えます。','The character notebook stores only characters you explicitly save (up to 500) on this device, not queried names. Clearing local data also clears the notebook.')),b,status);}
 if(page==='feedback'){heading.append(el('p','project-intro',loc('欢迎提供内容错误、翻译问题、使用体验或功能建议。','内容・翻訳の誤り、使いにくい点、機能の提案などをお寄せいただくための準備ページです。')));const s=el('section','project-section');s.append(el('h2','',loc('反馈模板','意見提供用テンプレート')),el('p','',loc('以下模板可以复制或下载。本站不会发送或保存你的反馈；线上 GitHub Pages 项目可通过下方公开 Issues 入口自行提交（需仓库启用 Issues 并登录）。请勿填写姓名、证件号码或其他个人信息。','以下のテンプレートをコピー・保存できます。本サイトから送信・保存は行いません。GitHub Pages では下の公開 Issues から投稿できます（リポジトリでの有効化・ログインが必要）。氏名・証明書番号などの個人情報は記載しないでください。')));const template=el('textarea','feedback-template');template.id='feedback-template';template.rows=8;template.setAttribute('aria-label',loc('反馈模板','意見提供用テンプレート'));template.value=loc('版本：v1.0 Beta 3.1\n问题类别（内容／翻译／功能／设计）：\n涉及页面或项目：\n问题描述：\n建议修改：\n官方参考链接（如有）：','バージョン：v1.0 Beta 3.1\n種類（内容／翻訳／機能／デザイン）：\n該当ページ・項目：\n気づいた点：\n改善案：\n公式参考URL（あれば）：');template.value=B42_FEEDBACK_TEMPLATE[activeLocale()]||template.value.replace(/Beta 3\.1/g,'Beta 4.2 Preview');template.value=template.value.replace(/Beta 4\.2 Preview|Beta 3\.1|v1\.0 RC1/g,'v'+LSJ_VERSION);if(activeLocale()==='zh-Hant')template.value=traditional(template.value);const copyBtn=el('button','secondary',loc('复制模板','テンプレートをコピー'));copyBtn.type='button';const result=el('p','muted');result.setAttribute('role','status');copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(template.value);result.textContent=loc('已复制。','コピーしました。');}catch{template.focus();template.select();result.textContent=loc('已选中文本，请按 Ctrl+C 或使用系统复制。','テキストを選択しました。Ctrl+Cなどでコピーしてください。');}};const dl=el('button','secondary',loc('下载文本','テキストを保存'));dl.type='button';dl.onclick=()=>{const url=URL.createObjectURL(new Blob([template.value],{type:'text/plain;charset=utf-8'}));const a=el('a');a.href=url;a.download='lifestart-feedback.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};const controls=el('div','project-inline-links');controls.append(copyBtn,dl);s.append(template,controls,result);const url=betaIssuesUrl(location.hostname,location.pathname,location.protocol);if(url){const a=el('a','guide-link',loc('打开公开 GitHub Issues ↗','公開 GitHub Issues を開く ↗'));a.href=url;a.target='_blank';a.rel='noopener noreferrer';s.append(el('p','muted',loc('注意：公开反馈可被他人查看。不要发布任何个人信息或私人文件。','注意：投稿は第三者も閲覧できます。個人情報や私的な資料は投稿しないでください。')),a);}else{s.append(el('p','muted',loc('当前为本地或非标准部署地址，线上反馈入口暂不显示。','ローカルまたは非標準の公開先のため、オンライン受付リンクは表示されません。')));}content.append(s);}
 if(['about','schools','how-to-use','disclaimer'].includes(page)){
  const links=el('nav','usage-links');
  for(const [id,z,j] of PROJECT_PAGES.filter(r=>['how-to-use','disclaimer'].includes(r[0])&&r[0]!==page)){
   const a=el('a','',loc(z,j)+' →');a.href='#'+id;links.append(a);
  }
  if(page==='about'||page==='schools')root.querySelector('.lsj-languages').append(links);
  else content.append(links);
 }
 if(page==='releases'){heading.append(el('p','project-intro',loc('从初版任务清单到日本生活综合平台的开发记录。','初期チェックリストから生活支援ポータルへの開発記録。')));renderReleaseArchive(content);}
}
