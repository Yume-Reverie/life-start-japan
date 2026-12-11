# LifeStart Japan｜日本生活スタートナビ

**v1.11.0 · SEO & Discoverability**

新增七语言地区静态信息与生活问答、中日英详细阅读页、年度数据、自动生成站点地图及可选 IndexNow；保留 SPA、五主题与离线体系。详细说明见 [v1.11.0 更新说明](V1.11.0-UPDATE.md)。

**v1.10.2 · Custom Domain & Migration**

兼容独立域名与旧 GitHub Pages 路径，发布时自动识别 Pages 配置并生成 SEO 元数据；升级自动测试、发布及数据维护组件。迁移、回退与数据备份见 [v1.10.2 更新说明](V1.10.2-UPDATE.md)。

**v1.10.1 · Unified Interface & Navigation**

重构地区中心、建设工资与社保历年数据、地方服务、制度变更记录及文件栏目图解；支持国土地理院全国 CSV 本地导入。详见 [v1.10.0 更新说明](V1.10.0-UPDATE.md)。

本次全站 UI 审计与导航优化详见 [v1.10.1 更新说明](V1.10.1-UPDATE.md)。

**v1.7.1 · Resource & Reading Refinements**

新增 AI、在线工具与数字阅读、学术文献资源；丰富中日英说明及使用提示，优化首页对齐、五主题及注音。详见 [v1.7.1 更新说明](V1.7.1-UPDATE.md)。

**v1.7.0 · Connected Life / 生活支援の連携**

生活场景计划、地区官方资源导航、制度与文件解读、个人预算及防灾管理。直达资源分类与工具内容、页脚语言操作统一、PWA 短启动动画。浏览器语言自动识别、指定语言链接、页脚可选 PWA 安装、离线基础页面和按需字库、版本提示、GitHub 自动链接检查、定期数据构建及 CI 发布门槛。详见 [v1.6.3 更新说明](V1.6.3-UPDATE.md) 和 [v1.6.2 基础设施说明](V1.6.2-UPDATE.md)。既有数据库不必重建。

**v1.6.1 · 交互细节与生活工具 / 操作性と生活ツール**

日式杂志为默认主题，统一快捷入口，生活工具直接导航，扩展可靠词汇注音及防灾联动。已保存的主题与注音偏好继续有效。详见 [v1.6.1 更新说明](V1.6.1-UPDATE.md)。所有已有数据库无需重建。

**v1.5.0 · 个人生活管理与生活知识库 / マイ生活管理・生活ナレッジ**

新增个人中心、14天工时联动、本地备份、工资实发估算、日期计算、邮寄格式、文书助手与垃圾分类官方信息导航；六类14篇专题指南。详见 [v1.5.0 更新说明](V1.5.0-UPDATE.md)。既有汉字及邮编数据库无需重建。

**v1.4.1 · 清晰导航与检索优化 / ナビ・検索改善**

详见 [v1.4.1 更新说明](V1.4.1-UPDATE.md)。

**v1.4.0 · 留学生活与汉字检索增强 / 生活ガイド・漢字検索の拡充**

新增姓名字形回退、独立材料清单、兼职工时入口、生活指南补充、FAQ、会话和词汇、汉字反查与生字本。详见 [v1.4.0 更新说明](V1.4.0-UPDATE.md)。

[更新记录 / Changelog](CHANGELOG.md) · [GitHub Releases](https://github.com/Yume-Reverie/life-start-japan/releases)

本版本包含 v1.3 的资源导航、生活便利工具和就学指南；v1.3.1 修复版本顺序及重复项，交换首页常用功能与实用资源，简化移动端顶部和目录。全国邮编数据须按 [安装说明](V1.3.1-UPDATE.md) 另行构建。

面向在日外国人的独立多语言生活辅助网站。无需注册；静态 HTML、CSS、JavaScript，无构建依赖、广告、统计追踪或外部 AI API。开发与内容整理使用生成式 AI 辅助，不是行政机关或学校的官方服务。

## v1.0 更新

- 日语首页按语义分组，七语言响应式排版；桌面主内容区扩至最高 1480px。
- 手机词典、情景日语、App 三个入口直接可达，紧凑导航保留至少 44px 触控高度。
- 玻璃材质、高光及轻微动效；支持 reduced motion 与无模糊效果的回退。
- 新增十步租房专题：预算、搜索、内见、材料、审查、费用、签约、入住、生活手续、续约退租。
- 新增 SUUMO、アットホーム、LIFULL HOME'S、国土交通省租房资料，接入搜索、收藏和住房专题。新增内容含七套明确的语言文本。
- 升学归入「留学与升学」，从「工作与打工」入口移出；保留 #career-study 及收藏键，旧链接可用。
- 当前界面移除测试版标识，robots 元标签为 index,follow，保留行政与翻译免责声明。
- 保存失败时所有页面显示可见提示；存储格式、任务编号和计算公式保持不变。

## 内容

七语言：简体中文、繁體中文、日本語、English、한국어、Tiếng Việt、မြန်မာဘာသာ。

41 项原有生活任务、140 个词汇、10 组情景会话、330 项资源、27 个分类（含既有 App/网站），另有兼职、就职、求职实战、升学、住房专题。补充专题不计入 41 项任务的进度分母。支持个性化路线图、注音、搜索、收藏及四个计算工具。

## 运行与测试

可直接打开 index.html；如需稳定验证本地保存与剪贴板，请用本地 HTTP 服务。网站无安装依赖，测试使用 Node.js：

```text
node tests/qa-logic.cjs
node tests/beta4-content.cjs
node tests/career-content.cjs
node tests/rc-content.cjs
node tests/release-content.cjs
```

前四项是历史回归测试，按其原有模块分层统计；例如旧 career 测试只加载 130 个词、23 个资源。最终整站数量由 release-content.cjs 检查。浏览器测试见 V1-TEST-REPORT.md。

## 数据与隐私

保存键仍为 study-start-japan-v01。完成状态、语言、注音、个性化设置、手动调整与收藏只保存在当前浏览器。计算输入和搜索词不持久保存。升级无需迁移或清空数据。不同域名、协议、端口或浏览器之间不共享记录；隐私模式、清除数据及存储限制可能影响保存。

本站不接收证件、住址或收入资料。租房申请材料请向正规机构按要求办理。外部服务适用各自的隐私规则；GitHub Pages 的托管隐私说明保留。

## 来源与范围

V1-SOURCE-AUDIT.md 记录本轮核查及未能直接读取的来源。RC1-AUDIT.md 保留上一版本 41 项审核记录，不代表本轮对全部译文逐字重新审定。学校、自治体、房东和服务商的个别要求须确认。译文为辅助说明，非官方认证译文；本轮未进行独立母语校对。

商业平台为各服务商的官方入口，不表示政府推荐或保证房源与审查结果。本站不提供行政许可、个别法律判断或专业咨询。

## 交付

差分包须由维护者上传并检查 GitHub Pages 部署状态；发布说明见 V1.3.1-UPDATE.md。历史版本记录和原 beta/rc 文件名保留用于兼容与追溯，不表示当前版本状态。原有素材、第三方资料的权利归属及项目授权条款不变。

## v1.1 — Oat & Ivory

New brand mark, warm editorial visual system, two language tools and a footer-only independent-project notice. See [V1.1-README.md](V1.1-README.md) for exact dictionary coverage, source attribution, optional full Unihan installation, and limitations. Existing tasks, guides, housing/career pages, locales and storage are retained.


## v1.2

五个日本生活支援页面（47都道府县、紧急联系、多语言咨询、FAQ、41项材料检查清单）；保留原任务与存储标识。汉字工具扩充了 Unihan 字段与《广韵》展示，完整数据文件需要执行字库构建流程。详见 `V1.2-README.md`。

### v1.11.1 publishing settings

Optional GitHub Actions repository variables `INDEXNOW_KEY` and `CF_WEB_ANALYTICS_TOKEN`. No token means no analytics script. Configure only the official custom domain. IndexNow manual force is available for recovery, not routine publishing. Surname sources and frozen data: `scripts/surnames-data.json`.
