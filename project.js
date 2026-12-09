'use strict';
// Project information is separate from the study guides. No external service or tracking.
const PROJECT_PAGES=[['about','关于项目','プロジェクトについて'],['schools','学校及教育机构','学校関係者の方へ'],['privacy-policy','隐私说明','プライバシーについて'],['disclaimer','使用说明与免责声明','利用上の注意'],['feedback','意见反馈','ご意見・情報提供'],['releases','版本记录','更新履歴'],['install-app','安装应用与离线','アプリ・オフライン'],['site-health','网站状态','サイト・データ状況']];
const LSJ_VERSION='1.6.2';
const RELEASES=[
[LSJ_VERSION,'自动语言检测、PWA、离线管理、版本检测与自动维护。','言語自動判定、PWA、オフライン管理、更新確認、自動メンテナンス。'],
['1.6.1','日式杂志默认主题、生活工具直接导航、统一入口样式、假名注音覆盖改善、防灾指南关联。','和風エディトリアルを既定に、生活ツールの直行ナビ、表示統一、ふりがなと防災ガイドの改善。'],
['1.6.0','统一设计系统、五种全站主题、首页与导航重构、移动端交互与无障碍优化。','デザインシステム、5テーマ、ホームとナビゲーション、モバイル操作の改善。'],
['1.5.0','个人生活中心、日期与工时记录、本地备份、生活工具与深度指南。','生活管理、期限・勤務記録、ローカルバックアップ、便利ツールと生活ナレッジ。'],
['1.4.1','紧凑资源导航、直达工具、搜索排序、紧急联系扩充与汉字结果优先显示；改进补充字库解析。','リソース整理、ツール直行、検索改善、緊急連絡の拡充、漢字結果優先表示と追加辞書解析の改善。'],
['1.4.0','简体姓名音读回退、独立材料清单、兼职工时联动、生活指南及语言内容扩充、汉字反查与生字本。','簡体字氏名の音読み補完、書類チェック、勤務時間連携、生活情報・用語・会話の拡充、漢字逆引きと単語帳。'],
['1.3.1','修复版本记录顺序与重复项；常用功能移至实用资源前；精简移动端顶部导航及资源目录。沿用全国邮编数据库安装流程。','更新履歴の重複と順序を修正。よく使う機能をリソースの前に移動し、モバイル上部ナビとリソース一覧を簡素化。全国郵便番号データの導入手順を維持。'],
['1.3','扩充实用资源导航、生活小工具与子女就学指南，优化桌面汉字读音布局。','リソースナビ、生活便利ツール、子どもの就学ガイドを拡充。漢字音比較のPC表示を改善。'],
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
['设计理念','設計方針','通过七种语言（部分译文仍在完善）、假名注音、情景会话和个性化路线图，帮助用户理解信息并自行采取行动。优先使用官方参考资料，不以本站替代行政窗口或学校的个别指导。','7言語対応（一部翻訳は準備中）、ふりがな、場面別会話、個別ロードマップにより、情報の理解と自分で行動することを支援します。公的情報への案内を重視し、行政窓口や学校の個別指導に代わるものではありません。'],
['开发方式','制作方法','本项目由个人企划，使用生成式AI辅助编写代码、整理内容及改进界面。现为公开测试版；资料和翻译仍需复核。','個人で企画し、生成AIをコード作成、内容整理、画面改善の補助に利用しています。現在は公開ベータ版であり、資料と翻訳の再確認が必要です。']]},
schools:{intro:['供日本语学校、大学及其他留学生支援机构参考的辅助资料。','日本語学校・大学などの留学生支援に関わる方に向けた補助資料です。'],sections:[
['可参考的使用场景','活用場面の例','入学前指导：向学生介绍来日准备及生活手续。入学后指导：辅助说明行政窗口、保险、年金、生活基础设施。个别咨询：与学生一起确认其计划，查找相关官方资料或情景日语。','入学前の案内では渡航準備や生活手続きを、入学後のオリエンテーションでは行政窓口、保険・年金、生活インフラを確認する際の参考にできます。個別相談では学生と一緒に計画や公式情報、場面別会話を確認できます。'],
['如何与学校现有系统配合','既存の学校業務との併用','本网站不接收学生名单、不管理在籍或出勤、不接入校内系统。使用时应由学校确认内容适用性，并继续按照本校的指导与主管机构的要求办理。','学生名簿・在籍・出席の管理機能はなく、校内システムとの連携も行いません。学校ごとの指導内容や担当機関の要件に照らしてご活用ください。'],
['使用与发布状态','利用・公開状況','本项目为个人开发的测试版，尚未导入任何教育机构。资料仍在核查；现阶段仅建议作为试用与反馈对象，不作为学校正式指导资料。','個人開発のベータ版であり、教育機関への導入実績はありません。資料は確認中のため、現段階では試用・意見提供の対象とし、学校の正式な指導資料としての使用はお控えください。']]},
'privacy-policy':{intro:['本站不要求登录，也不要求填写姓名、住址或证件号码。','ログインは不要で、氏名・住所・証明書番号の入力を求めません。'],sections:[
['浏览器内持久保存的信息','ブラウザー内に保存する情報','任务勾选、当前阶段、语言和注音偏好、个性化选项（年龄范围等）、手动任务调整、视图设置、收藏项目编号。使用 localStorage 保存；这些信息可能反映个人情况，请在共用设备上注意。','チェック状況、現在の段階、言語・ふりがな設定、個別計画の選択肢（年齢層など）、手動での項目調整、表示設定、お気に入りの項目IDを localStorage に保存します。個人の状況を推測できる場合があるため、共用端末ではご注意ください。'],
['不进行持久保存的输入','永続保存しない入力','普通计算器金额、临时兼职工时、临时期限日期、搜索词仅在当前页面运行期间使用，重新加载后清除。个人中心主动登记的到期日、工时、待办、置顶与最近使用项目另存于当前浏览器；不自动保存普通计算器的输入。主动下载的日历文件可能包含填写的日期，由使用者自行管理。','通常の計算ツールの金額・勤務時間・期限日・検索語はページ内で利用し、再読み込みで消えます。生活管理に登録した満了日・勤務・予定・固定項目・最近利用した項目は別途端末内に保存します。自分でダウンロードしたカレンダーファイルには入力した日付が含まれる場合があり、利用者が管理します。'],
['网络与第三方服务','通信と外部サービス','本站代码不向服务器发送个人中心记录或普通计算器输入；垃圾分类工具仅在主动点击外部搜索时向搜索服务发送搜索词。不集成广告、统计追踪或外部AI接口。通过 GitHub Pages 访问时，GitHub 会出于安全目的记录并保存访问者 IP 地址。点击外部链接后适用相应服务的隐私政策；GitHub Issues 是外部公开反馈服务，需由用户主动提交。','生活管理の記録や通常の計算入力をサーバーに送信しません。ごみ検索は外部検索を選んだ時に検索語を外部へ送ります。広告、アクセス解析、外部AI APIを組み込んでいません。GitHub Pages での閲覧時には、安全確保のため GitHub が訪問者のIPアドレスを記録・保存します。外部リンク先では各サービスの方針が適用されます。GitHub Issues は外部の公開意見受付サービスで、利用者自身による投稿が必要です。'],
['清除本地记录','ローカルデータの削除','可使用下方按钮删除本站保存的数据并重新加载页面，也可以在浏览器设置中删除相关站点数据。此操作不会删除已经下载的文件或外部服务的信息。','下のボタンで本サイトの保存データを削除して再読み込みできます。ブラウザーの設定から対象サイトのデータを削除することも可能です。ダウンロード済みのファイルや外部サービスの情報は削除されません。']]},
disclaimer:{intro:['本站是非官方生活辅助工具，不提供行政许可、法律判断或个别专业咨询。','本サイトは非公式の生活支援ツールであり、行政上の許可、法的判断、個別の専門相談を提供するものではありません。'],sections:[
['行政手续与时效','手続きと情報の時点','材料、费用、期限及适用条件可能随制度、自治体、学校和个人情况变化。请打开各指南的官方资料入口，确认最新要求；遇到不明确的情况请向办理机构咨询。资料整理日期并不表示每一项信息均已复核。','必要書類、費用、期限、適用条件は制度、自治体、学校、個別の状況により異なります。各ガイドの公式リンクから最新情報を確認し、不明点は担当窓口にお問い合わせください。資料整理日は全項目の検証完了を意味しません。'],
['工具与会话的限度','計算ツール・会話例の限界','推荐计划与勾选不代表法律义务或完成证明。计算结果仅供准备与估算，不保证兼职安排合法或手续申请获准。情景会话属于练习示例；不保证窗口答复一致。','推奨計画やチェックは法的義務や完了証明ではありません。計算結果は準備・概算の参考であり、就労の適法性や申請の許可を保証しません。会話は練習例で、窓口の回答と一致するとは限りません。'],
['公开资料与外部链接','公開資料と外部リンク','外部链接的内容和服务由各机构管理。本站不代表所列机构，也不保证其持续可用。本测试版仍需完成资料、译文、链接与使用体验的最终审核。请勿仅依据本站作出重要行政决定。','リンク先の内容・サービスは各機関が管理しています。本サイトは掲載機関を代表せず、リンク先の継続利用を保証しません。本ベータ版では資料、翻訳、リンク、利用体験の最終確認が残っています。重要な手続きの判断は本サイトだけに依拠しないでください。']]}};
// Only infer the feedback destination for the intended standard GitHub Pages project URL.
function betaIssuesUrl(host,path,protocol){
 const match=/^([a-z0-9][a-z0-9-]*)\.github\.io$/i.exec(host);
 const repo=/^\/(study-start-japan|life-start-japan)(?:\/(?:index\.html)?)?$/.exec(path);
 if(protocol!=='https:'||!match||!repo)return null;
 return 'https://github.com/'+match[1]+'/'+repo[1]+'/issues';
}
function renderProject(){
 const nav=$('project-nav');nav.setAttribute('aria-label',loc('项目信息','プロジェクト情報'));nav.replaceChildren(...PROJECT_PAGES.map(([id,z,j])=>{const a=el('a','',loc(z,j));a.href='#'+id;if(page===id)a.setAttribute('aria-current','page');return a;}));
 const info=PROJECT_PAGES.find(x=>x[0]===page);if(!info)return;
 const root=$('project-page');const heading=el('div','project-heading');heading.append(el('p','project-status',releaseCopy()[2]),el('h1','',loc(info[1],info[2])));root.replaceChildren(heading);const content=el('div','project-body');root.append(content);
 const copy=PROJECT_COPY[page];if(B42_PROJECT[activeLocale()]?.[page]){const v=B42_PROJECT[activeLocale()][page];heading.append(el('p','project-intro',v.intro));for(const [title,text] of v.sections){const sec=el('section','project-section');sec.append(el('h2','',title),el('p','',text));content.append(sec);}}else if(copy&&extraIndex()>=0&&POLICY_ROWS[page]){content.append(el('p','',POLICY_ROWS[page][0][extraIndex()]));}else if(copy){heading.append(el('p','project-intro',loc(...copy.intro)));for(const [z,j,cz,cj] of copy.sections){const s=el('section','project-section');s.append(el('h2','',loc(z,j)),el('p','',loc(cz,cj)));content.append(s);}}
 if(page==='about'||page==='schools'){const section=el('section','project-section');section.append(el('h2','',loc('体验网站功能','主な機能')));const links=el('div','project-inline-links');for(const [id,z,j] of PAGES.filter(x=>['planner','guide','phrases','tools'].includes(x[0]))){const a=el('a','',loc(z,j)+' →');a.href='#'+id;links.append(a);}section.append(links);content.append(section);}
 if(page==='privacy-policy'){const a=el('a','guide-link',loc('GitHub 隐私声明 ↗','GitHub プライバシー声明 ↗'));a.href='https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';a.target='_blank';a.rel='noopener noreferrer';content.append(a);const b=el('button','secondary',loc('删除本站本地数据','本サイトの保存データを削除'));b.type='button';const status=el('p','muted');status.setAttribute('role','status');b.onclick=()=>{if(!confirm(loc('确定删除进度、收藏、计划和偏好设置？此操作不可撤销。','進捗・お気に入り・計画・設定を削除しますか？元に戻せません。')))return;try{localStorage.removeItem(KEY);localStorage.removeItem(HAN_NOTEBOOK_KEY);localStorage.removeItem(V15_KEY);location.reload();}catch{status.textContent=loc('无法直接清除，请在浏览器设置中删除本站的数据。','削除できませんでした。ブラウザーの設定から本サイトのデータを削除してください。');}};content.append(el('p','muted',v14Text('生字本仅在本机保存你主动收藏的汉字（最多500字），不会保存查询的姓名。删除本地数据也会清空生字本。','漢字帳には保存を選んだ漢字のみ（最大500字）を端末内に保存し、検索した氏名は保存しません。ローカルデータの削除で漢字帳も消えます。','The character notebook stores only characters you explicitly save (up to 500) on this device, not queried names. Clearing local data also clears the notebook.')),b,status);}
 if(page==='feedback'){heading.append(el('p','project-intro',loc('欢迎提供内容错误、翻译问题、使用体验或功能建议。','内容・翻訳の誤り、使いにくい点、機能の提案などをお寄せいただくための準備ページです。')));const s=el('section','project-section');s.append(el('h2','',loc('反馈模板','意見提供用テンプレート')),el('p','',loc('以下模板可以复制或下载。本站不会发送或保存你的反馈；线上 GitHub Pages 项目可通过下方公开 Issues 入口自行提交（需仓库启用 Issues 并登录）。请勿填写姓名、证件号码或其他个人信息。','以下のテンプレートをコピー・保存できます。本サイトから送信・保存は行いません。GitHub Pages では下の公開 Issues から投稿できます（リポジトリでの有効化・ログインが必要）。氏名・証明書番号などの個人情報は記載しないでください。')));const template=el('textarea','feedback-template');template.id='feedback-template';template.rows=8;template.setAttribute('aria-label',loc('反馈模板','意見提供用テンプレート'));template.value=loc('版本：v1.0 Beta 3.1\n问题类别（内容／翻译／功能／设计）：\n涉及页面或项目：\n问题描述：\n建议修改：\n官方参考链接（如有）：','バージョン：v1.0 Beta 3.1\n種類（内容／翻訳／機能／デザイン）：\n該当ページ・項目：\n気づいた点：\n改善案：\n公式参考URL（あれば）：');template.value=B42_FEEDBACK_TEMPLATE[activeLocale()]||template.value.replace(/Beta 3\.1/g,'Beta 4.2 Preview');template.value=template.value.replace(/Beta 4\.2 Preview|Beta 3\.1/g,'v1.0 RC1');if(activeLocale()==='zh-Hant')template.value=traditional(template.value);const copyBtn=el('button','secondary',loc('复制模板','テンプレートをコピー'));copyBtn.type='button';const result=el('p','muted');result.setAttribute('role','status');copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(template.value);result.textContent=loc('已复制。','コピーしました。');}catch{template.focus();template.select();result.textContent=loc('已选中文本，请按 Ctrl+C 或使用系统复制。','テキストを選択しました。Ctrl+Cなどでコピーしてください。');}};const dl=el('button','secondary',loc('下载文本','テキストを保存'));dl.type='button';dl.onclick=()=>{const url=URL.createObjectURL(new Blob([template.value],{type:'text/plain;charset=utf-8'}));const a=el('a');a.href=url;a.download='lifestart-feedback.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};const controls=el('div','project-inline-links');controls.append(copyBtn,dl);s.append(template,controls,result);const url=betaIssuesUrl(location.hostname,location.pathname,location.protocol);if(url){const a=el('a','guide-link',loc('打开公开 GitHub Issues ↗','公開 GitHub Issues を開く ↗'));a.href=url;a.target='_blank';a.rel='noopener noreferrer';s.append(el('p','muted',loc('注意：公开反馈可被他人查看。不要发布任何个人信息或私人文件。','注意：投稿は第三者も閲覧できます。個人情報や私的な資料は投稿しないでください。')),a);}else{s.append(el('p','muted',loc('当前为本地或非标准部署地址，线上反馈入口暂不显示。','ローカルまたは非標準の公開先のため、オンライン受付リンクは表示されません。')));}content.append(s);}
 if(page==='releases'){heading.append(el('p','project-intro',loc('从初版任务清单到留学生生活支援门户的开发记录。','初期チェックリストから生活支援ポータルへの開発記録。')));for(const [v,z,j] of RELEASES){const item=el('section','release-entry');item.append(el('h2','','v'+v),el('p','',loc(z,j)));content.append(item);}}
}
