(() => {
  const article = document.querySelector('.prose');
  if (!article) return;

  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  document.body.prepend(progress);

  if (window.hljs) article.querySelectorAll('pre code').forEach(code => { if (!code.dataset.highlighted) window.hljs.highlightElement(code); });

  const headings = [...article.querySelectorAll('h2, h3')];
  if (headings.length > 2) {
    const toc = document.createElement('details');
    toc.className = 'post-toc';
    toc.open = true;
    const summary = document.createElement('summary');
    summary.textContent = 'ON THIS PAGE';
    const list = document.createElement('ol');
    headings.forEach((heading, index) => {
      if (!heading.id) heading.id = 'section-' + (index + 1);
      const li = document.createElement('li');
      if (heading.tagName === 'H3') li.style.marginLeft = '14px';
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent;
      li.append(link); list.append(li);
    });
    toc.append(summary, list);
    article.insertBefore(toc, article.firstChild);
  }

  article.querySelectorAll('pre').forEach(pre => {
    const code = pre.querySelector('code');
    if (!code) return;
    const lang = [...code.classList].find(c => c.startsWith('language-'));
    if (lang) pre.dataset.language = lang.replace('language-', '');
    const button = document.createElement('button');
    button.className = 'copy-code'; button.type = 'button'; button.textContent = 'COPY';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        button.textContent = 'COPIED';
        setTimeout(() => button.textContent = 'COPY', 1400);
      } catch { button.textContent = 'SELECT CODE'; }
    });
    pre.append(button);
  });

  const lightbox = document.createElement('div');
  lightbox.className = 'image-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-label', 'Image preview');
  const large = document.createElement('img');
  lightbox.append(large); document.body.append(lightbox);
  article.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', () => {
      large.src = img.src; large.alt = img.alt; lightbox.classList.add('open');
    });
  });
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  };
  addEventListener('scroll', update, {passive:true}); update();
})();