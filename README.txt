XING LIU — 个人网站 / Personal website
====================================

一、在电脑上打开（Windows / macOS）
1. 将 ZIP 文件解压到任意文件夹，不要只打开压缩包中的 index.html。
2. 双击 index.html，选择 Chrome、Edge 或 Safari 浏览器。
3. 网站无需安装程序、联网或运行服务器。右上角 EN / 中文可切换语言。
4. 如要修改代码，可用 VS Code 或任意纯文本编辑器打开文件夹；保存后刷新网页。

二、文件说明
index.html  页面结构与栏目
style.css   字体、颜色、间距、响应式布局和打印样式
content.js  中英文内容、研究、论文、博客、照片、简历和联系方式
app.js      语言切换、内容渲染、移动端导航、照片查看和简历打印
assets/     存放图片和 PDF 简历

三、更新网站内容
最常修改的是 content.js。请保留对象的逗号、引号和括号。
默认语言：defaultLanguage: 'en' 改为 'zh' 即可（已有浏览器语言偏好时优先使用偏好）。
个人照片：把照片放入 assets 文件夹，例如 portrait.jpg；将 portrait: '' 改成 portrait: 'assets/portrait.jpg'。
邮箱：把 email: '' 改为自己的公开邮箱（不要填写不希望公开的私人信息）。
完整简历：将 PDF 放入 assets，例如 CV.pdf，然后把 cvFile: '' 改成 cvFile: 'assets/CV.pdf'。网页也可直接打印现有教育与技能摘要。
社交链接示例：links: [{label: 'ORCID', url: 'https://orcid.org/你的编号'}],
论文示例（请替换为真实信息）：
  publications: [{title:{en:'Paper title',zh:'论文标题'},detail:{en:'Authors · Journal · Year',zh:'作者 · 期刊 · 年份'},url:'https://doi.org/真实DOI'}],
博客示例：
  posts: [{date:'2026-12-15',category:{en:'Notes',zh:'随笔'},title:{en:'My first post',zh:'我的第一篇博客'},body:{en:'First paragraph.\n\nSecond paragraph.',zh:'第一段。\n\n第二段。'}}],
相册示例（先将 photo-01.jpg 放入 assets）：
  gallery: [{src:'assets/photo-01.jpg',title:{en:'A winter morning',zh:'冬日清晨'},alt:{en:'Snow on trees',zh:'树上的积雪'}}],

四、上线
当前是静态网站源代码，没有自动发布到互联网，也不需要付费托管才能本地使用。
如使用 GitHub Pages：在 GitHub 建立仓库，将本目录内容上传至仓库根目录（不是上传 ZIP）；在仓库 Settings → Pages 中选择从分支部署，再选择 main 分支及根目录。按页面提示获取网址。也可以部署至其他静态网站托管服务。
网站部署前请确认个人资料、论文作者信息、照片版权和简历公开范围。不要在静态代码中放置密码或 API 密钥。
当前博客与相册通过编辑 content.js 更新，没有后台登录、在线编辑或评论系统。
