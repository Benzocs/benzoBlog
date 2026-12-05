# benzo — Red Team Notes

Personal static blog hosted on GitHub Pages, with a local Markdown publishing workspace.
The public site remains plain HTML/CSS/JS: no Node build chain and no database.

## Run the local Writer

From the repository root:

```bash
python3 writer/server.py
```

Open http://127.0.0.1:8765/writer/. Keep the terminal running while writing.
The Writer binds to localhost only and writes directly into this project.

### Writer workflow

1. Fill in title, date, slug, excerpt and comma-separated tags.
2. Write Markdown; the reader preview updates live.
3. Use IMAGE / GIF to upload PNG, JPG, WEBP or GIF files (up to 12 MB).
4. Review the preview and choose PUBLISH TO BLOG.
5. Review the generated page, then commit and push:

```bash
git add -A
git commit -m "new post: your title"
git push
```

The Writer creates `posts/<slug>.html`, saves media under `assets/posts/`, and adds a
post card to the homepage. It refuses to overwrite an existing slug.

## Markdown features

- `## Heading`, `### Subheading`, bold, italic, links
- Fenced code blocks with language labels, inline code
- Lists, blockquotes, tables and horizontal rules
- Images/GIFs uploaded through the toolbar
- Callouts: `:::info ... :::` and `:::warning ... :::`

The preview uses Marked, DOMPurify and Highlight.js from public CDNs, so internet access
is needed for editor libraries and web fonts. Published articles remain static HTML.

## Reactions and comments

See `writer/COMMENTS.md` to enable Giscus via GitHub Discussions. Standard GitHub
reactions and threaded comments are supported. A custom “100% useful” reaction is not
available in the standard Giscus widget.

## Structure

```text
benzoBlog/
├── index.html
├── about.html
├── style.css
├── site.js
├── assets/ (profile and post media)
├── posts/
└── writer/ (local authoring tool)
```

GitHub Pages: Settings → Pages → deploy from `main` / root.
