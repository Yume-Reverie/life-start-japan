# StudyStart Japan v0.9 — 品質確認 / 质量审核

日期 / 確認日：2026-12-07。发布前测试版本（正式公开前须继续核实）。

## 核实范围 / 確認範囲

以下 16 个指南对主要规则进行了官方来源核对；不表示所有材料、每句话、每个地区或个人的适用条件均已审核。其他 25 个指南保持初步资料状态。网页中逐项标注区别。

| 项目 | 核对内容 | 官方来源 |
|---|---|---|
| 住址登记、搬家 | 确定住址或迁入后14日内 | https://www.moj.go.jp/isa/publications/faq/newimmiact_4_port-city.html |
| 国民健康保险 | 适用人群、资格取得及丧失的14日申报期限 | https://www.mhlw.go.jp/stf/newpage_21539.html |
| 国民年金 | 一般20岁以上60岁未满 | https://www.nenkin.go.jp/section/faq/kokunen/seido/kanyu/20_gakusei/20120625-01.html |
| 学生納付特例 | 所得标准、学校条件、延期、追缴 | https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html |
| 资格外活动许可 | 包括许可、28小时与学校长假每日8小时 | https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html |
| 在留期间更新 | 申请窗口、材料入口、2026-10-01费用改定、特例期间 | https://www.moj.go.jp/isa/applications/procedures/16-3.html ; https://www.moj.go.jp/isa/applications/status/student ; https://www.moj.go.jp/isa/applications/procedures/tokureikikan_00001.html |
| 在留卡遗失 | 发现遗失后14日内、境外发现的起算 | https://www.moj.go.jp/isa/publications/faq/newimmiact_4_q-and-a_page2.html |
| 所属机构变更 | 14日届出 | https://www.moj.go.jp/isa/publications/faq/newimmiact_4_port-city.html |
| 一时回国 | 视同再入国的一年及在留期限限制 | https://www.moj.go.jp/isa/immigration/procedures/minashisainyukoku_00001.html |
| 电气 | 东京电力的开通与立会例外 | https://www4.tepco.co.jp/ep/private/moving2/moving01.html |
| 燃气 | 东京燃气开栓需立会 | https://home.tokyo-gas.co.jp/gas_power/procedure/moving/index.html |
| 水道 | 东京地区搬家前3–4日建议 | https://www.waterworks.metro.tokyo.lg.jp/faq/qa-4 |
| 脱退一时金 | 一般申请资格及2年期限 | https://www.nenkin.go.jp/section/faq/jukyu/seido/sonota-kyufu/dattai-ichiji/2020042801.html |
| 毕业后在留 | 日本语学校毕业者继续求职的特定活动条件 | https://www.moj.go.jp/isa/applications/status/designatedactivities14.html |
| 医院就诊 | 官方医疗机构及外语查询 | https://kakarikata.mhlw.go.jp/kakaritsuke/nabii.html |

App 部分复核了マイナアプリ名称与用途：https://services.digital.go.jp/mynaapp/news/20260825-01 。其他 App 不视为逐项复核。

## 技术检查 / 技術確認

在项目目录运行 `node tests/qa-logic.cjs`。检查41个指南、85词数据结构、10场景及11个资源条目、2,304种个性化选项组合及94,464次推荐规则输出、工时边界、日期计算、费用、ICS内容、HTTPS链接格式。格式检查不等于链接可访问性。所有 JS 文件使用 node --check。

Chromium 内联页面：搜索（片假名）、收藏、个性化计划与全部指南切换、情景会话注音、固定冒号输入、六个项目页面×两语言×三宽度（1440/390/320）、反馈下载、取消删除本地数据、无 JS 页面错误。浏览器环境拒绝 file:// 访问，使用模拟存储；真实刷新持久化及删除后重载未能验证。

## 发布前未完成事项 / 残課題

其余25个指南的主要规则复核；全部41项的材料、地方差异、所有链接的实际可访问性及适用性；85词及50句对话的独立人工语言校对；所有页面无障碍与真实手机测试；实际 GitHub Pages 托管隐私说明、反馈渠道、正式部署及上线后的 smoke test。无第三方机构认可或使用记录。不要将本次质量确认视为法律咨询、专业认证或全部资料终审。
