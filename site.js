(() => {
  function closeLightbox(lightbox) {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.querySelector('.lightbox-image').removeAttribute('src');
    lightbox.querySelector('.lightbox-vector').replaceChildren();
  }

  function getLightbox() {
    let box = document.querySelector('.media-lightbox');
    if (box) return box;
    box = document.createElement('div');
    box.className = 'media-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Media preview');
    const image = document.createElement('img');
    image.className = 'lightbox-image';
    image.alt = '';
    const vector = document.createElement('div');
    vector.className = 'lightbox-vector';
    box.append(image, vector);
    box.addEventListener('click', () => closeLightbox(box));
    document.body.append(box);
    return box;
  }

  function showImage(image) {
    const box = getLightbox();
    const large = box.querySelector('.lightbox-image');
    const vector = box.querySelector('.lightbox-vector');
    vector.replaceChildren();
    large.src = image.currentSrc || image.src;
    large.alt = image.alt || '';
    large.hidden = false;
    box.classList.add('open');
  }

  function showVector(svg) {
    const box = getLightbox();
    const large = box.querySelector('.lightbox-image');
    const vector = box.querySelector('.lightbox-vector');
    large.removeAttribute('src');
    large.hidden = true;
    vector.replaceChildren(svg.cloneNode(true));
    box.classList.add('open');
  }

  // BENZO_CODEBLOCK_UPGRADE_FUNCTION_V2

  async function copyPlainText(text) {
    if (navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {
        // Use fallback below.
      }
    }

    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');

    field.style.position = 'fixed';
    field.style.left = '-9999px';
    field.style.top = '0';

    document.body.appendChild(field);
    field.focus();
    field.select();
    field.setSelectionRange(0, field.value.length);

    let copied = false;

    try {
      copied = document.execCommand('copy');
    } finally {
      field.remove();
    }

    if (!copied) {
      throw new Error('Clipboard access was denied.');
    }
  }

  function bindCopyButton(button, raw) {
    if (!button) return;

    // Keep the pure source code, never the line-number UI.
    button.__benzoCopyText = String(raw ?? '');

    if (button.dataset.copyBound === '1') return;

    button.dataset.copyBound = '1';
    button.type = 'button';
    button.title = 'Copy code to clipboard';

    button.addEventListener('click', async () => {
      try {
        await copyPlainText(button.__benzoCopyText ?? '');

        button.textContent = 'COPIED';
        button.dataset.state = 'copied';
      } catch (error) {
        console.warn('[benzo Reader] Clipboard copy failed:', error);

        button.textContent = 'FAILED';
        button.dataset.state = 'failed';
      }

      if (button.__benzoResetTimer) {
        window.clearTimeout(button.__benzoResetTimer);
      }

      button.__benzoResetTimer = window.setTimeout(() => {
        button.textContent = 'COPY';
        button.dataset.state = '';
      }, 1400);
    });
  }

  function createCodeGutter(raw) {
    const gutter = document.createElement('div');
    gutter.className = 'code-gutter';
    gutter.setAttribute('aria-hidden', 'true');

    const lineText = String(raw || '').replace(/\n$/, '');
    const lines = lineText.length ? lineText.split('\n') : [''];

    lines.forEach((_, index) => {
      const number = document.createElement('span');
      number.textContent = String(index + 1);
      gutter.append(number);
    });

    return gutter;
  }

  function enhanceCodeBlocks(root) {
    if (!root || !root.querySelectorAll) return;

    root.querySelectorAll('pre > code').forEach(code => {
      const pre = code.parentElement;
      if (!pre) return;

      const raw = code.textContent || '';

      const language =
        [...code.classList]
          .find(name => name.startsWith('language-'))
          ?.slice(9) || 'code';

      const existingFrame = pre.closest('.code-frame');

      // Repair an existing frame without creating duplicates.
      if (existingFrame) {
        let bar = existingFrame.querySelector('.code-frame-bar');

        if (!bar) {
          bar = document.createElement('div');
          bar.className = 'code-frame-bar';
          existingFrame.insertBefore(bar, existingFrame.firstChild);
        }

        let label = bar.querySelector('.code-language');

        if (!label) {
          label = document.createElement('span');
          label.className = 'code-language';
          bar.append(label);
        }

        label.textContent = language.toUpperCase();

        let copy = bar.querySelector('.copy-code');

        if (!copy) {
          copy = document.createElement('button');
          copy.className = 'copy-code';
          copy.type = 'button';
          copy.textContent = 'COPY';
          copy.setAttribute('aria-label', 'Copy code');
          bar.append(copy);
        }

        bindCopyButton(copy, raw);

        let layout = existingFrame.querySelector('.code-layout');

        if (!layout) {
          layout = document.createElement('div');
          layout.className = 'code-layout';
          existingFrame.append(layout);
        }

        if (pre.parentElement !== layout) {
          layout.append(pre);
        }

        if (!layout.querySelector('.code-gutter')) {
          layout.insertBefore(createCodeGutter(raw), pre);
        }

        pre.classList.add('code-pre');
        return;
      }

      const parent = pre.parentNode;
      if (!parent) return;

      const frame = document.createElement('div');
      frame.className = 'code-frame';

      const bar = document.createElement('div');
      bar.className = 'code-frame-bar';

      const label = document.createElement('span');
      label.className = 'code-language';
      label.textContent = language.toUpperCase();

      const copy = document.createElement('button');
      copy.className = 'copy-code';
      copy.type = 'button';
      copy.textContent = 'COPY';
      copy.setAttribute('aria-label', 'Copy code');

      bindCopyButton(copy, raw);
      bar.append(label, copy);

      const layout = document.createElement('div');
      layout.className = 'code-layout';

      const gutter = createCodeGutter(raw);

      pre.classList.add('code-pre');

      /*
       * IMPORTANT:
       * First replace PRE in its original parent.
       * Then move PRE into the frame.
       */
      parent.replaceChild(frame, pre);

      layout.append(gutter, pre);
      frame.append(bar, layout);
    });
  }

  function enhanceMedia(root) {
    root.querySelectorAll('img:not([data-zoom-bound])').forEach(image => {
      image.dataset.zoomBound = '1';
      image.addEventListener('click', () => showImage(image));
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Open image: ${image.alt || 'image'}`);
      image.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showImage(image); }
      });
    });
    root.querySelectorAll('.mermaid svg:not([data-zoom-bound])').forEach(svg => {
      svg.dataset.zoomBound = '1';
      svg.style.cursor = 'zoom-in';
      svg.addEventListener('click', () => showVector(svg));
      svg.setAttribute('role', 'button');
      svg.setAttribute('aria-label', 'Open Mermaid diagram enlarged');
      svg.tabIndex = 0;
      svg.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showVector(svg); }
      });
    });
  }

  function enhanceContent(root) {
    if (!root) return;
    if (window.hljs) root.querySelectorAll('pre code').forEach(code => {
      if (!code.dataset.highlighted) window.hljs.highlightElement(code);
    });
    enhanceCodeBlocks(root);
    enhanceMedia(root);
  }

  window.BenzoReader = { enhanceContent };

  const article = document.querySelector('.prose');
  const isWriter = /\/writer\/?$/.test(location.pathname);
  if (!article || isWriter) return;

  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  document.body.prepend(progress);
  enhanceContent(article);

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

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLightbox(document.querySelector('.media-lightbox'));
  });
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  };
  addEventListener('scroll', update, { passive: true }); update();
})();
