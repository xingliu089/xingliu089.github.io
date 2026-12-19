(async () => {
'use strict';
await window.loadCMSContent();
const site=window.SITE, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=site.defaultLanguage==='zh'?'zh':'en';
try { const saved=localStorage.getItem('xing-liu-language'); if(['en','zh'].includes(saved)) lang=saved; } catch (_) {}
const t=k=>site.text[k][lang==='zh'?1:0];
const tr=v=>typeof v==='string'?v:(v?.[lang]||v?.en||v?.zh||'');
const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node;};
const empty=(parent,key)=>parent.append(el('p','empty',t(key)));
function safeURL(v){try{const u=new URL(v.replace(/^\/assets\//,'assets/'),location.href);return ['http:','https:','file:'].includes(u.protocol)?u.href:null;}catch(_){return null;}}
function richBody(value){
 const root=el('div','post-body rich-body');
 const template=document.createElement('template'); template.innerHTML=String(value||'');
 const allowed=new Set(['P','BR','STRONG','B','EM','I','U','S','DEL','H1','H2','H3','H4','H5','H6','UL','OL','LI','BLOCKQUOTE','CODE','PRE','HR','A','TABLE','THEAD','TBODY','TR','TH','TD']);
 const blocked=new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','FORM','SVG','MATH','IMG','VIDEO','AUDIO','LINK','META','TEMPLATE']);
 function add(node,parent){
   if(node.nodeType===3){parent.append(document.createTextNode(node.textContent));return;}
   if(node.nodeType!==1||blocked.has(node.tagName))return;
   if(!allowed.has(node.tagName)){for(const child of node.childNodes)add(child,parent);return;}
   const next=el(node.tagName.toLowerCase());
   if(node.tagName==='A'){const raw=node.getAttribute('href');const url=raw&&safeURL(raw);if(url&&/^https?:/i.test(url)){next.href=url;next.target='_blank';next.rel='noopener noreferrer';}}
   for(const child of node.childNodes)add(child,next);parent.append(next);
 }
 for(const child of template.content.childNodes)add(child,root);
 return root;
}
function render(){
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 const name = site.text.displayName?.[lang === 'zh' ? 1 : 0]
    || (lang === 'zh' ? '刘行' : 'Xing Liu');
 const page=document.body.dataset.page;
 document.title=page==='home' ? name+(lang==='zh'?' — 个人网站':' — Personal Website') : t(page+'Title')+' — '+name;
 $('.brand').firstChild.nodeValue = name;
 if ($('.hero-copy h1')) $('.hero-copy h1').firstChild.nodeValue = name;
 if ($('.cv-print-name')) $('.cv-print-name').textContent = name;
 $('#year').parentElement.lastChild.nodeValue = ' ' + name;
 $$('[data-i]').forEach(n=>n.textContent=t(n.dataset.i));
 const aboutLead = document.querySelector('[data-i="aboutLead"]');

if (aboutLead) {
    const name = "Olena Vatamaniuk";
    const text = aboutLead.textContent;
    const index = text.indexOf(name);

    if (index !== -1) {
        const link = document.createElement("a");

        link.href = "https://cals.cornell.edu/people/olena-k-vatamaniuk";
        link.textContent = name;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "professor-link";

        aboutLead.replaceChildren(
            text.slice(0, index),
            link,
            text.slice(index + name.length)
        );
    }
}
 $$('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===lang)));
 $('#navigation').setAttribute('aria-label',t('navLabel'));$('.language').setAttribute('aria-label',t('languageLabel'));$('.brand').setAttribute('aria-label',name+(lang==='zh'?' — 首页':' — Home'));$('#lightbox')?.setAttribute('aria-label',t('dialogLabel'));$('.dialog-close')?.setAttribute('aria-label',t('close'));updateMenuLabel();
 if($('#hero-art') && site.portrait){const url=safeURL(site.portrait);if(url){let img=$('#hero-art img');if(!img){img=el('img');img.src=url;img.addEventListener('error',()=>img.remove());$('#hero-art').append(img);}img.alt=t('portraitAlt');}}
 {
   const root=$('#facts');
   if (root) {
     root.replaceChildren();site.facts.forEach(f=>{const item=el('div','fact');item.append(el('span','',tr(f.label)),el('strong','',tr(f.value)));root.append(item);});
   }
 }
 {
   const root=$('#research-list');
   if (root) {
     root.replaceChildren();site.research.forEach(r=>{const item=el('article','research-card');item.append(el('p','eyebrow',tr(r.tag)),el('h3','',tr(r.title)),el('p','',tr(r.description)));root.append(item);});
   }
 }
 {
   const root=$('#publications');
   if (root) {
     root.replaceChildren();if(!site.publications.length)empty(root,'pubEmpty');site.publications.forEach(p=>{const item=el('article','publication-item'),title=el('h3');const url=p.url&&safeURL(p.url);if(url){const a=el('a','',tr(p.title)+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';title.append(a);}else title.textContent=tr(p.title);item.append(title,el('p','',tr(p.detail)));root.append(item);});
   }
 }
 {
   const root=$('#posts');
   if (root) {
     const openPosts=new Set([...root.querySelectorAll('details[open]')].map(n=>n.dataset.post));root.replaceChildren();if(!site.posts.length){const item=el('div','journal-empty'),copy=el('div');copy.append(el('h3','',t('blogEmptyTitle')),el('p','empty',t('blogEmpty')));const symbol=el('span','symbol','✳');symbol.setAttribute('aria-hidden','true');item.append(symbol,copy);root.append(item);}site.posts.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).forEach((p,i)=>{const item=el('details','post');item.dataset.post=String(i);item.open=openPosts.has(String(i));const summary=el('summary'),copy=el('div'),plus=el('span','plus','+');plus.setAttribute('aria-hidden','true');copy.append(el('span','date',(p.date||'')+'  /  '+tr(p.category)),el('h3','',tr(p.title)));summary.append(copy,plus);item.append(summary,richBody(tr(p.body)));root.append(item);});
   }
 }
 {
   const root=$('#gallery-list');
   if (root) {
     root.replaceChildren();if(!site.gallery.length){['galleryNames','galleryNames2','galleryNames3'].forEach((key,i)=>{const fig=el('figure','photo-tile'),box=el('div','photo-placeholder'),symbol=el('span','',['◇','○','✳'][i]);box.setAttribute('aria-hidden','true');box.append(symbol);fig.append(box,el('figcaption','',t(key)));root.append(fig);});root.append(el('p','empty gallery-note',t('galleryEmpty')));}site.gallery.forEach(g=>{const url=g.src&&safeURL(g.src);if(!url)return;const fig=el('figure','photo-tile'),button=el('button','photo-button'),img=el('img');button.type='button';button.setAttribute('aria-label',t('dialogLabel')+': '+tr(g.title));img.src=url;img.alt=tr(g.alt)||tr(g.title);img.loading='lazy';button.append(img);button.addEventListener('click',()=>{const d=$('#lightbox');$('#lightbox-image').src=url;$('#lightbox-image').alt=img.alt;$('#lightbox-caption').textContent=tr(g.title);d.showModal();});fig.append(button,el('figcaption','',tr(g.title)));root.append(fig);});
   }
 }
 {
   const root=$('#education-list');
   if (root) {
     root.replaceChildren();site.education.forEach(e=>{const row=el('div','timeline-item'),copy=el('div');copy.append(el('h3','',tr(e.school)),el('p','',tr(e.detail)));row.append(el('span','period',tr(e.period)),copy);root.append(row);});
   }
 }
 {
   const root=$('#skills-list');
   if (root) {
     root.replaceChildren();site.skills.forEach(s=>root.append(el('span','chip',tr(s))));
   }
 }
 {
   const cv=$('#cv-file');
   if (cv) {
     const cvURL=site.cvFile&&safeURL(site.cvFile);cv.hidden=!cvURL;if(cvURL)cv.href=cvURL;
   }
 }
 {
   const root=$('#contact-links');
   if (root) {
     root.replaceChildren();if(site.email){const a=el('a','',site.email);a.href='mailto:'+site.email;root.append(a);}site.links.forEach(l=>{const url=safeURL(l.url);if(url){const a=el('a','',tr(l.label)+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';root.append(a);}});if(!root.children.length)empty(root,'contactEmpty');
   }
 }
}
function updateMenuLabel(){const btn=$('.menu-toggle');btn.setAttribute('aria-label',t(btn.getAttribute('aria-expanded')==='true'?'menuClose':'menuOpen'));}
function closeMenu(){ $('#navigation').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');updateMenuLabel(); }
$$('[data-lang]').forEach(button=>button.addEventListener('click',()=>{lang=button.dataset.lang;try{localStorage.setItem('xing-liu-language',lang);}catch(_){}render();}));
$('.menu-toggle').addEventListener('click',()=>{const isOpen=$('#navigation').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(isOpen));updateMenuLabel();});
$$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
$('#print-cv')?.addEventListener('click',()=>window.print());$('.dialog-close')?.addEventListener('click',()=>$('#lightbox').close());$('#lightbox')?.addEventListener('click',e=>{if(e.target===$('#lightbox'))$('#lightbox').close();});
$('#year').textContent=new Date().getFullYear();
// Keep links from the original single-page site working.
if (document.body.dataset.page==='home') {
 const oldLinks={'#research':'research.html','#blog':'journal.html','#gallery':'gallery.html','#cv':'cv.html'};
 if(oldLinks[location.hash]) return location.replace(oldLinks[location.hash]);
 function highlight(){
   const hash=location.hash;
   document.querySelectorAll('nav a').forEach(a=>{
     if(hash && a.hash===hash) a.setAttribute('aria-current','location');
     else a.removeAttribute('aria-current');
   });
 }
 window.addEventListener('hashchange',highlight);
 highlight();
}
render();
})();
