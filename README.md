# benzo — Red Team Notes

Personal blog template. No build tools, no Node, no framework — pure HTML/CSS.
Works directly on GitHub Pages.

## File structure

```
benzoBlog/
├── index.html              ← homepage (post list)
├── about.html              ← about page
├── style.css               ← single stylesheet
├── assets/
│   ├── profile.jpg         ← YOUR PROFILE PHOTO goes here
│   └── ...                 ← post images and GIFs go here
└── posts/
    └── amsi-bypass-concepts.html   ← example post / template
```

## Adding your profile photo

1. Put your photo in `assets/profile.jpg` (or `.png`, `.webp`)
2. In `index.html` and `about.html`, find the `avatar-placeholder` div and
   replace it with:
   ```html
   <img src="assets/profile.jpg" alt="benzo" class="avatar-sm">
   ```
   For the about page, use `about-avatar` class instead:
   ```html
   <img src="assets/profile.jpg" alt="benzo" class="about-avatar">
   ```
3. For the hero on the homepage, uncomment the `<img>` line and delete
   the `avatar-placeholder-lg` div.

## Writing a new post

1. Copy `posts/amsi-bypass-concepts.html` → `posts/your-post-slug.html`
2. Update: `<title>`, `.post-head .date`, `<h1>`, `.meta` tags
3. Replace everything inside `<div class="prose">` with your content

### HTML you'll use inside `.prose`

```html
<!-- Paragraph -->
<p>Your text here.</p>

<!-- Heading -->
<h2>Section title</h2>
<h3>Sub-section</h3>

<!-- Inline code -->
<p>The <code>AmsiScanBuffer</code> function...</p>

<!-- Code block -->
<pre><code>your
multiline
code here</code></pre>

<!-- Image -->
<figure>
  <img src="../assets/your-image.png" alt="description">
  <figcaption>Optional caption under the image.</figcaption>
</figure>

<!-- GIF (same as image — just use .gif) -->
<figure>
  <img src="../assets/demo.gif" alt="demo">
  <figcaption>Live demo.</figcaption>
</figure>

<!-- Warning box (red left border) -->
<div class="callout">
  <strong>Heads up:</strong> message here.
</div>

<!-- Info box (amber left border) -->
<div class="info">
  <strong>Note:</strong> message here.
</div>

<!-- List -->
<ul>
  <li>Item one</li>
  <li>Item two</li>
</ul>
```

4. Add the post to `index.html` — copy the `<article class="post-item">` block
   and update date, title, link, excerpt, and tags.

## Deploy to GitHub Pages

```bash
git add -A
git commit -m "new post: your title"
git push
```

After the first setup (Settings → Pages → main/root), every push goes live
at `https://benzocs.github.io/benzoBlog/` within ~1 minute.
