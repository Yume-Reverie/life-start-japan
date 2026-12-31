# LifeStart Japan｜日本生活スタートナビ

[![LifeStart Japan，富士山下驶过湖畔的红色电车](assets/github-cover.png)](https://lifestartjapan.com/)

[打开网站](https://lifestartjapan.com/) · [日本語](https://lifestartjapan.com/?lang=ja) · [English](https://lifestartjapan.com/?lang=en) · [全部语言](https://lifestartjapan.com/about/) · [更新记录](CHANGELOG.md)

LifeStart Japan 是一个面向在日外国居民和留学生的个人项目。你可以在这里查办事手续、找当地服务，也可以记排班、算生活费、学日语。免费使用，无需注册。

日本で暮らす外国人や留学生のための生活ガイドです。引っ越しの手続きや自治体の窓口を調べたり、アルバイトの勤務時間や毎月の支出を記録したりできます。登録は不要です。

LifeStart Japan is a free, independent guide for international residents and students in Japan. Find local services, plan a move, track work hours and practice Japanese without an account.

## 从一件要办的事开始

比如下个月要搬家。先用[租房初期费用计算器](https://lifestartjapan.com/?lang=zh-CN#tools-rent)算算签约时要准备多少钱，再到[地区生活](https://lifestartjapan.com/?lang=zh-CN#local-life)查新住址的办事窗口和垃圾收集日。确定搬家日期后，把需要办理的手续记进[日程中心](https://lifestartjapan.com/?lang=zh-CN#my-life-calendar)。

| 想做什么 | 从这里开始 |
| --- | --- |
| 第一次来日本，按自己的情况整理准备清单 | [我的路线图](https://lifestartjapan.com/#planner) |
| 记下在留期限，核对这个月的工时和收支 | [我的生活](https://lifestartjapan.com/#my-life) |
| 估算房租和生活费，换算日期，查询邮编 | [实用工具](https://lifestartjapan.com/#tools) |
| 给日语文章标假名，查汉字和姓名读音，读中日古诗文 | [语言学习](https://lifestartjapan.com/#language-learning) |
| 查小学、初中教材版本，找出版社的阅读入口 | [教材图书馆](https://lifestartjapan.com/#textbook-library) |
| 找交通、购物、银行和学习类网站或 App | [实用资源](https://lifestartjapan.com/#apps) |

也可以用右上角的搜索直接查「住民票」「搬家」或「工资」。电脑上按 `Ctrl + K` 或 `⌘ + K` 打开搜索。

## 语言、阅读与外观

界面支持简体中文、繁体中文、日语、英语、韩语、越南语和缅甸语。日语页面可以开启假名标注。办事指南保留了证件和机构的日文原名，方便对照通知书。

右上角的调色盘里有六套主题。和纸物语的富士山随四季和昼夜变化，日式杂志和青岚松影把一周的日程排在头图下方。喜欢浅色或深色界面，可以试试玻璃拟态和极光夜色。海湾星轨里，电车穿过长桥，驶入山间隧道。

## 记录、备份与离线使用

日程、工时、收藏和偏好保存在当前浏览器里，换设备后不会自动同步。清除浏览器数据或更换设备前，先到[设置与备份](https://lifestartjapan.com/#my-life-settings)导出 JSON。部分教材阅读记录不在备份范围内。用阅读器打开的本地 PDF 不会上传或保存。

[安装与离线](https://lifestartjapan.com/#install-app)里可以按需下载邮编、汉字等数据。外部网站和部分教材仍需联网。使用外部搜索时，所选地区和关键词会发送给搜索服务。详见[隐私说明](https://lifestartjapan.com/#privacy-policy)。

## 本地预览

网站使用 HTML、CSS 和 JavaScript。在仓库根目录用 Python 3 启动本地服务。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)。首页和常用工具可以直接预览。文章注音词典、PDF 阅读器和离线数据清单等资源需要在构建时准备，具体步骤见 [GitHub Actions 工作流](.github/workflows/validate-and-deploy.yml)。

## 资料来源与反馈

[公开指南与数据](https://lifestartjapan.com/discover/index.html)列出了办事资料和地区信息。项目使用生成式 AI 辅助开发与整理资料。译文和计算结果供参考，办理手续前请核对主管机关的最新说明。

发现链接失效、译文有误或页面显示异常，可以用[意见反馈](https://lifestartjapan.com/#feedback)里的模板整理问题。请附上页面地址和界面语言，截图中请遮住姓名、住址和证件号码。

[项目介绍](https://lifestartjapan.com/about/zh-CN.html) · [维护文档](docs/README.md) · [教材索引来源与许可](TEXTBOOK-INDEX-LICENSE.md)
