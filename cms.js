/* Load CMS-managed content before starting the site. */
window.loadCMSContent = async function () {
  const site = window.SITE;
  if (location.protocol === 'file:') return; // original content for offline preview
  const sections = {
    about: {values:['defaultLanguage','portrait','facts'], text:['displayName','heroLine','heroIntro','aboutLead','aboutText']},
    research: {values:['research','publications'], text:['researchIntro']},
    blog: {values:['posts'], text:['blogIntro']},
    gallery: {values:['gallery'], text:['galleryIntro']},
    cv: {values:['cvFile','education','skills'], text:[]},
    contact: {values:['email','links'], text:['contactLead','contactText']}
  };
  await Promise.all(Object.entries(sections).map(async ([key, spec]) => {
    const page = document.body.dataset.page;
    if (key !== 'about' && key !== (page === 'home' ? 'contact' : page)) return;
    try {
      const response = await fetch('data/' + key + '.json', {cache:'no-cache'});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      for (const name of spec.values) {
        if (Array.isArray(site[name])) site[name] = Array.isArray(data[name]) ? data[name] : [];
        else site[name] = typeof data[name] === 'string' ? data[name] : '';
      }
      for (const name of spec.text) {
        const v = data[name] || {};
        site.text[name] = [v.en || '', v.zh || ''];
      }
    } catch (error) { console.warn('Could not load CMS section ' + key + '; using original content.', error); }
  }));
};
