/* Edit this file to personalize the website. English and Chinese are kept together.
   修改本文件即可更新个人资料、科研、博客、照片和联系方式。 */
window.SITE = {
  defaultLanguage: 'en', // 'zh' for Chinese by default / 改成 zh 默认中文
  portrait: '', // e.g. 'assets/portrait.jpg'
  email: '', // your public email address / 公开邮箱
  cvFile: '', // e.g. 'assets/Xing-Liu-CV.pdf'
  links: [], // e.g. { label: 'ORCID', url: 'https://orcid.org/...' }
  facts: [
    { label: {en:'Education',zh:'教育背景'}, value:{en:'Cornell University',zh:'康奈尔大学'} },
    { label: {en:'Field',zh:'研究领域'}, value:{en:'Plant molecular physiology',zh:'植物分子生理学'} },
    { label: {en:'Interests',zh:'研究兴趣'}, value:{en:'Plant nutrition & stress biology',zh:'植物营养与逆境生物学'} }
  ],
  research: [
    { tag:{en:'01 / Mineral nutrition',zh:'01 / 矿质营养'}, title:{en:'Mitochondrial copper transport',zh:'线粒体铜转运'}, description:{en:'Investigating the roles of PHT3-family transporters in Arabidopsis and their contributions to mitochondrial copper homeostasis.',zh:'研究拟南芥 PHT3 家族转运蛋白及其在线粒体铜稳态中的作用。'} },
    { tag:{en:'02 / Gene regulation',zh:'02 / 基因调控'}, title:{en:'Copper–iron crosstalk',zh:'铜铁营养互作'}, description:{en:'Exploring how transcriptional regulation coordinates copper and iron homeostasis in plants under nutrient stress.',zh:'探索营养胁迫下植物如何通过转录调控协调铜与铁的稳态。'} },
    { tag:{en:'03 / Stress biology',zh:'03 / 逆境生物学'}, title:{en:'Root responses to drought',zh:'根系干旱响应'}, description:{en:'Previous work on root suberin formation and its transcriptional regulation in Brachypodium, with an interest in crop resilience.',zh:'曾开展短柄草根系木栓质形成及其转录调控研究，关注作物抗逆性。'} }
  ],
  publications: [], // { title:{en:'Paper title',zh:'论文标题'}, detail:{en:'Authors · Journal · Year',zh:'作者 · 期刊 · 年份'}, url:'https://doi.org/...' }
  posts: [], // { date:'2026-12-15', category:{en:'Notes',zh:'随笔'}, title:{en:'Title',zh:'标题'}, body:{en:'Paragraph one.\n\nParagraph two.',zh:'第一段。\n\n第二段。'} }
  gallery: [], // { src:'assets/photo-01.jpg', title:{en:'A winter morning',zh:'冬日清晨'}, alt:{en:'Description of the photograph',zh:'照片的文字描述'} }
  education: [
    { period:{en:'Master’s studies',zh:'硕士阶段'}, school:{en:'Cornell University',zh:'康奈尔大学'}, detail:{en:'Soil & Crop Sciences · Plant molecular physiology',zh:'土壤与作物科学 · 植物分子生理学'} },
    { period:{en:'Undergraduate studies',zh:'本科阶段'}, school:{en:'Agronomy',zh:'农学'}, detail:{en:'Academic training in crop and agricultural sciences',zh:'作物与农业科学相关专业训练'} }
  ],
  skills: [{en:'Molecular biology',zh:'分子生物学'},{en:'qRT-PCR',zh:'qRT-PCR'},{en:'Yeast functional assays',zh:'酵母功能实验'},{en:'Confocal microscopy',zh:'共聚焦显微成像'},{en:'Plant physiology',zh:'植物生理学'},{en:'R / JMP',zh:'R / JMP'}],
  text: {
    skip:['Skip to content','跳至主要内容'], navAbout:['About','关于我'], navResearch:['Research','科研'], navBlog:['Journal','博客'], navGallery:['Gallery','摄影'], navCV:['CV','简历'], navContact:['Contact','联系'],
    heroKicker:['PERSONAL WEBSITE / EST. 2026','个人网站 / 2026'], heroLine:['Exploring life through science and curiosity.','以科学探索生命，以好奇心观察世界。'], heroIntro:['Plant science researcher with a background in agronomy and plant molecular physiology. A small corner of the internet for my research, reflections, and everyday life.','拥有农学与植物分子生理学背景的植物科学研究者。这里是我的个人空间，用来记录科研、思考与日常生活。'], heroResearch:['Explore my research','了解我的研究'], heroAbout:['More about me','关于我'], indexLabel:['A PERSONAL ARCHIVE','个人记录'], indexDesc:['Research / Reflections / Everyday moments','科研 / 思考 / 生活片段'],
    aboutKicker:['A LITTLE BACKGROUND','个人背景'], aboutTitle:['About me','关于我'], aboutLead:['Hi, I’m Xing Liu. My curiosity about plants brought me from agronomy to molecular research at Cornell University.','你好，我是 Xing Liu。对植物的好奇心，让我从农学走向康奈尔大学的分子生物学研究。'], aboutText:['My research interests lie in how plants acquire nutrients, maintain cellular homeostasis, and adapt to environmental stress. Beyond science, this website is a place to collect ideas, record experiences, and share perspectives.','我的研究兴趣包括植物如何获取营养、维持细胞稳态以及适应环境胁迫。除了科研，我也希望在这里积累想法、记录经历与分享不同的视角。'],
    researchKicker:['QUESTIONS I EXPLORE','探索的问题'], researchTitle:['Research','科研成果'], researchIntro:['My work connects molecular mechanisms with plant nutrition, physiology, and adaptation.','我的研究将分子机制与植物营养、生理及环境适应联系起来。'], pubTitle:['PUBLICATIONS','学术论文'], pubEmpty:['Publication details will be added here.','论文详细信息将在此更新。'],
    blogKicker:['THOUGHTS & NOTES','思考与记录'], blogTitle:['Journal','个人博客'], blogIntro:['A space for research notes, personal reflections, and things worth remembering.','记录科研笔记、个人思考，以及值得记住的事情。'], blogEmptyTitle:['The journal is taking shape.','博客即将开始。'], blogEmpty:['New entries will appear here.','新的文章将在这里发布。'], readMore:['Read entry','阅读文章'],
    galleryKicker:['A DIFFERENT PERSPECTIVE','另一种视角'], galleryTitle:['Photography','摄影相册'], galleryIntro:['A collection of moments, places, and details from everyday life.','收集日常生活中的时刻、风景与细节。'], galleryEmpty:['Photographs to come.','摄影作品待更新。'], galleryNames:['01 / Nature','01 / 自然'], galleryNames2:['02 / Places','02 / 风景'], galleryNames3:['03 / Everyday','03 / 日常'],
    cvKicker:['EXPERIENCE & EDUCATION','经历与教育'], cvTitle:['Curriculum vitae','个人简历'], education:['EDUCATION','教育背景'], skills:['SELECTED SKILLS','专业技能'], printCV:['Print / save CV as PDF','打印 / 保存简历 PDF'], downloadCV:['Open full CV ↗','打开完整简历 ↗'],
    contactKicker:['KEEP IN TOUCH','保持联系'], contactTitle:['Contact','联系方式'], contactLead:['Good conversations begin with curiosity.','每一次有意义的交流，都始于好奇。'], contactText:['I welcome conversations about plant science, research, and new ideas.','欢迎交流植物科学、科研以及各种新想法。'], contactEmpty:['Contact details will be added here.','联系方式待更新。'], emailLabel:['Email','电子邮件'], footerText:['Made with curiosity.','保持好奇。'], backTop:['Back to top','返回顶部'], menuOpen:['Open menu','打开菜单'], menuClose:['Close menu','关闭菜单'], navLabel:['Main navigation','主导航'], dialogLabel:['Photo preview','照片预览'], close:['Close','关闭'], languageLabel:['Language','语言'], homeLabel:['Xing Liu — Home','Xing Liu — 首页'], portraitAlt:['Portrait of Xing Liu','Xing Liu 的个人照片']
  }
};
