(() => {
'use strict';
const site=window.SITE, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=site.defaultLanguage==='zh'?'zh':'en';
try { const saved=localStorage.getItem('xing-liu-language'); if(['en','zh'].includes(saved)) lang=saved; } catch (_) {}
const t=k=>site.text[k][lang==='zh'?1:0];
const tr=v=>typeof v==='string'?v:(v?.[lang]||v?.en||v?.zh||'');
const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node;};
const empty=(parent,key)=>parent.append(el('p','empty',t(key)));
function safeURL(v){try{const u=new URL(v,location.href);return ['http:','https:','file:'].includes(u.protocol)?u.href:null;}catch(_){return null;}}
function render(){
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 document.title=lang==='zh'?'Xing Liu — 个人网站':'Xing Liu — Personal Website';
 $$('[data-i]').forEach(n=>n.textContent=t(n.dataset.i));
 $$('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===lang)));
 $('#navigation').setAttribute('aria-label',t('navLabel'));$('.language').setAttribute('aria-label',t('languageLabel'));$('.brand').setAttribute('aria-label',t('homeLabel'));$('#lightbox').setAttribute('aria-label',t('dialogLabel'));$('.dialog-close').setAttribute('aria-label',t('close'));updateMenuLabel();
 if(site.portrait){const url=safeURL(site.portrait);if(url){let img=$('#hero-art img');if(!img){img=el('img');img.src=url;img.addEventListener('error',()=>img.remove());$('#hero-art').append(img);}img.alt=t('portraitAlt');}}
 let root=$('#facts');root.replaceChildren();site.facts.forEach(f=>{const item=el('div','fact');item.append(el('span','',tr(f.label)),el('strong','',tr(f.value)));root.append(item);});
 root=$('#research-list');root.replaceChildren();site.research.forEach(r=>{const item=el('article','research-card');item.append(el('p','eyebrow',tr(r.tag)),el('h3','',tr(r.title)),el('p','',tr(r.description)));root.append(item);});
 root=$('#publications');root.replaceChildren();if(!site.publications.length)empty(root,'pubEmpty');site.publications.forEach(p=>{const item=el('article','publication-item'),title=el('h3');const url=p.url&&safeURL(p.url);if(url){const a=el('a','',tr(p.title)+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';title.append(a);}else title.textContent=tr(p.title);item.append(title,el('p','',tr(p.detail)));root.append(item);});
 root=$('#posts');const openPosts=new Set([...root.querySelectorAll('details[open]')].map(n=>n.dataset.post));root.replaceChildren();if(!site.posts.length){const item=el('div','journal-empty'),copy=el('div');copy.append(el('h3','',t('blogEmptyTitle')),el('p','empty',t('blogEmpty')));const symbol=el('span','symbol','✳');symbol.setAttribute('aria-hidden','true');item.append(symbol,copy);root.append(item);}site.posts.slice().sort((a,b)=>b.date.localeCompare(a.date)).forEach((p,i)=>{const item=el('details','post');item.dataset.post=String(i);item.open=openPosts.has(String(i));const summary=el('summary'),copy=el('div'),plus=el('span','plus','+');plus.setAttribute('aria-hidden','true');copy.append(el('span','date',p.date+'  /  '+tr(p.category)),el('h3','',tr(p.title)));summary.append(copy,plus);item.append(summary,el('div','post-body',tr(p.body)));root.append(item);});
 root=$('#gallery-list');root.replaceChildren();if(!site.gallery.length){['galleryNames','galleryNames2','galleryNames3'].forEach((key,i)=>{const fig=el('figure','photo-tile'),box=el('div','photo-placeholder'),symbol=el('span','',['◇','○','✳'][i]);box.setAttribute('aria-hidden','true');box.append(symbol);fig.append(box,el('figcaption','',t(key)));root.append(fig);});root.append(el('p','empty gallery-note',t('galleryEmpty')));}site.gallery.forEach(g=>{const url=safeURL(g.src);if(!url)return;const fig=el('figure','photo-tile'),button=el('button','photo-button'),img=el('img');button.type='button';button.setAttribute('aria-label',t('dialogLabel')+': '+tr(g.title));img.src=url;img.alt=tr(g.alt)||tr(g.title);img.loading='lazy';button.append(img);button.addEventListener('click',()=>{const d=$('#lightbox');$('#lightbox-image').src=url;$('#lightbox-image').alt=img.alt;$('#lightbox-caption').textContent=tr(g.title);d.showModal();});fig.append(button,el('figcaption','',tr(g.title)));root.append(fig);});
 root=$('#education-list');root.replaceChildren();site.education.forEach(e=>{const row=el('div','timeline-item'),copy=el('div');copy.append(el('h3','',tr(e.school)),el('p','',tr(e.detail)));row.append(el('span','period',tr(e.period)),copy);root.append(row);});
 root=$('#skills-list');root.replaceChildren();site.skills.forEach(s=>root.append(el('span','chip',tr(s))));
 const cv=$('#cv-file');const cvURL=site.cvFile&&safeURL(site.cvFile);cv.hidden=!cvURL;if(cvURL)cv.href=cvURL;
 root=$('#contact-links');root.replaceChildren();if(site.email){const a=el('a','',site.email);a.href='mailto:'+site.email;root.append(a);}site.links.forEach(l=>{const url=safeURL(l.url);if(url){const a=el('a','',tr(l.label)+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';root.append(a);}});if(!root.children.length)empty(root,'contactEmpty');
}
function updateMenuLabel(){const btn=$('.menu-toggle');btn.setAttribute('aria-label',t(btn.getAttribute('aria-expanded')==='true'?'menuClose':'menuOpen'));}
function closeMenu(){ $('#navigation').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');updateMenuLabel(); }
$$('[data-lang]').forEach(button=>button.addEventListener('click',()=>{lang=button.dataset.lang;try{localStorage.setItem('xing-liu-language',lang);}catch(_){}render();}));
$('.menu-toggle').addEventListener('click',()=>{const isOpen=$('#navigation').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(isOpen));updateMenuLabel();});
$$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
$('#print-cv').addEventListener('click',()=>window.print());$('.dialog-close').addEventListener('click',()=>$('#lightbox').close());$('#lightbox').addEventListener('click',e=>{if(e.target===$('#lightbox'))$('#lightbox').close();});
$('#year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){$$('#navigation a').forEach(a=>{const active=a.getAttribute('href')==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -55% 0px'});$$('main section').forEach(s=>observer.observe(s));}
render();
})();
