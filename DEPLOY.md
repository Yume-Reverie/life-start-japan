# GitHub Pages 发布操作指南

目标：部署公开 Beta，而非经过全面资料终审的正式版。

1. 登录 GitHub，验证邮箱；在 Settings → Emails 中启用 Keep my email addresses private。检查公开个人资料，避免不想公开的真实姓名、邮箱等。
2. 打开 https://github.com/new ，创建名为 `life-start-japan`（已存在旧仓库时不要重复创建，见 RENAME.md） 的 Public 仓库（免费 Pages 需要公开仓库）。可以勾选 Add a README file 来初始化 main 分支；暂不自动添加 License，除非已经决定授权条款。
3. 解压本包，进入解压后的项目文件夹内部。在仓库 Code → Add file → Upload files 上传其中的文件及 assets、tests 文件夹（不是 ZIP，也不是最外层文件夹）。确保 index.html 在仓库根目录，assets/journey.svg 保持原路径。若文件选择器隐藏 .nojekyll，普通本项目文件仍可尝试部署；也可用 Add file → Create new file 创建 `.nojekyll` 并提交。
4. Commit message 填 `Prepare v1.0 Beta for GitHub Pages`，提交至 main。检查 README.md 为新版而非 GitHub 初始化内容。
5. Settings → General → Features → Issues，确认启用 Issues。它是公开反馈渠道，不应接收个人信息。通过项目标准地址的反馈页会显示对应仓库 Issues 链接。
6. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save。等待部署成功后点击 Visit site。默认 URL 为 `https://你的用户名.github.io/life-start-japan/`（旧仓库地址仍可用于更名版）。
7. 确保使用 HTTPS，按 BETA-CHECKLIST.md 逐项进行真实在线测试。线上地址与本地文件地址的 localStorage 不共享，因此初次在线使用时进度从零开始属正常。
8. 给少量熟悉的试用者发送链接并说明 Beta 状态。在关键指南、译文及全部链接复核之前，不建议作为正式办事指南进行大规模宣传。发生重大错误时暂停发布并修正。

说明：网站使用 noindex,follow 元标签请求支持该指令的搜索引擎不索引测试版；这不是访问控制，也不能阻止他人查看或分享网站/仓库。公开仓库包括源码与历史记录。GitHub Pages 会记录访问者 IP 地址。不要将私人文件、凭据或真实学生资料上传。

官方文档：
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
