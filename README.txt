Xing Liu 多页面个人网站
首页 index.html 包含个人简介与联系方式。research.html、journal.html、gallery.html 和 cv.html 共用同一套导航、样式与 CMS 数据。
解压后把所有文件和 data、assets 文件夹上传到 xingliu089.github.io 仓库根目录（不要上传外层文件夹或 ZIP），Commit changes。
3. 确认 .pages.yml 在仓库根目录（Windows 隐藏文件可在文件资源管理器查看→显示→隐藏的项目；如果上传遗漏，可在 GitHub Add file → Create new file 手动创建 .pages.yml 并粘贴本包内同名文件全部内容）。.nojekyll 可选，建议保留。
4. 登录 https://app.pagescms.org/，通过 GitHub 授权，安装 GitHub App 时仅选择本站仓库，打开 main 分支。
5. 左侧六个栏目可填写中英文，博客正文支持富文本（HTML），相册/头像可上传图片，简历可选择 PDF。保存后写入 GitHub，等待 Pages 部署完成。
6. 公共仓库内容和附件均公开，不上传私人信息。无需修改 JS。博客通过文章列表新增条目，保存后公开显示，无草稿机制。整体设计仍由 CSS/HTML 控制。
7. 直接双击 index.html 可预览打包时的内容；CMS 更新后的内容必须通过 HTTP 访问（正式网站或本地运行 python -m http.server 8000）。
