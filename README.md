# benzo — Red Team Notes

A personal static blog for cybersecurity research notes, red-team learning, and technical write-ups.

**Public site:** https://benzocs.github.io/benzoBlog/

## Public site structure

- `index.html`, `about.html` — public pages
- `posts/` — published articles
- `assets/` — public images and animated GIFs
- `style.css`, `site.js` — reader presentation and interactions

The site is published from the `main` branch root using GitHub Pages. This repository intentionally contains only the public website and published media.

## Local authoring

The Markdown Writer is maintained separately in the author's local working copy and is intentionally excluded from this public repository and its Git history. It runs only on the author's machine at `http://127.0.0.1:8765/writer/`; it is not part of the public website.

After reviewing a new article locally, publish the generated HTML and media into `posts/` and `assets/`, then commit only public site files. Do not use `git add -A` for routine publishing.

## Content features

- Markdown articles with syntax-highlighted code blocks, line numbers, and copy controls
- JPG, PNG, WEBP, SVG, and animated GIF media
- Image width and alignment persisted in article markup
- Mermaid diagrams rendered as inline SVG

## GitHub Pages

Repository: `Benzocs/benzoBlog`
Branch: `main`
Folder: `/(root)`
