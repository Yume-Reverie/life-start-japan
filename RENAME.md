# LifeStart Japan — 品牌更名与部署 / 名称変更

本更新基于 v1.0 Beta 3 原始 ZIP。保留所有指南、任务 ID、规则、计算逻辑和 localStorage 键 `study-start-japan-v01`。旧名称在历史记录及兼容路径中有意保留。

建议先在现有仓库根目录覆盖更新文件、提交并验证，再选择是否重命名仓库。无需删除原仓库、重新创建或更改 Pages 分支。

- 旧仓库 https://github.com/Yume-Reverie/study-start-japan
- 可选仓库新名称 `life-start-japan`（Settings → General → Repository name → Rename）。
- 若更名，预计新网址 https://yume-reverie.github.io/life-start-japan/ 。GitHub Pages 旧项目网址不保证重定向；先确认新地址，再更新分享链接。
- 同一 HTTPS origin 的 localStorage 通常跨路径共享，因此仓库路径改名不会自行清空数据；改用独立域名则是不同 origin。
- 反馈链接支持上述两个 GitHub Pages 路径；将来绑定自定义域名需要额外配置反馈地址。
- 不包含 CNAME，不购买或绑定域名。Beta/noindex 和原有翻译审核限制保持不变。
- GitHub 仓库 About 描述可以改为：日本で暮らす外国人のための多言語生活支援ポータル。現在は留学生向けの生活ガイド、手続きナビ、便利ツール、場面別日本語を中心に提供しています。

GitHub 官方说明：https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository

## 本轮测试

全部 JS 语法检查通过；既有 QA 测试 95,064 项通过。Chromium 内联渲染检查七语言标题与品牌、21 项首页布局（1440、390、320px）、模拟旧进度及收藏继承，以及两个仓库路径的反馈链接。未发现运行错误。真实 HTTP 本地访问被环境阻止，因此未验证真实 localStorage 及线上部署；新增译文未进行母语审核。
