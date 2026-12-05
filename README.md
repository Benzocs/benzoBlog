# benzo — Red Team Notes

Personal static blog hosted on GitHub Pages, with a local Markdown publishing workspace. The public site remains plain HTML/CSS/JS: no Node build chain and no database.

## Run benzo Writer v3

From the repository root:

```bash
python3 writer/server.py
```

Open http://127.0.0.1:8765/writer/. Keep the terminal running while writing. The local server binds to `127.0.0.1` only and writes directly into this project.

## Writer v3 features

- **Draft manager:** drafts are stored as JSON under `writer/data/drafts/` and survive browser restarts.
- **Server autosave:** editor changes are saved automatically after a short pause; use **SAVE DRAFT** to force a save.
- **Published post manager:** browse existing articles, reopen them in the editor, and update their content and homepage card.
- **Delete controls:** delete a draft, or delete a published post and its homepage card after confirmation.
- **Media workflow:** upload multiple images/GIFs, drag files into the editor, or paste a screenshot from the clipboard. PNG, JPG, WEBP, GIF and sanitized SVG are supported (12 MB each). SVGs are stored under `assets/diagrams/`.
- **Markdown preview:** GFM Markdown, fenced code blocks, syntax highlighting, callouts, live Mermaid rendering and SVG diagram uploads. Mermaid diagrams retain their source in a collapsible section in published posts.
- **Safe publishing modes:** creating a post refuses to overwrite an existing slug. Editing a published post explicitly uses update mode; its URL slug is locked to protect inbound links.

### Publish workflow

1. Start the local Writer server.
2. Create a new post or select an existing draft/article from the left sidebar.
3. Write in Markdown. Drafts autosave to your local project.
4. Drop or paste media into the editor when needed.
5. Review the preview and choose **PUBLISH TO BLOG** or **UPDATE PUBLISHED POST**.
6. Open the generated post locally and verify it, then commit and push:

```bash
git status
git add -A
git commit -m "new post: your title"
git push
```

The Writer creates `posts/<slug>.html`, stores uploaded media under `assets/posts/`, and updates the homepage post card. Drafts are local working files and should not be published to GitHub unless you intentionally want to keep them in the repository.

## Markdown syntax

- `## Heading`, `### Subheading`, bold, italic, links
- Fenced code blocks with language labels, inline code
- Lists, blockquotes, tables and horizontal rules
- `![alt](../assets/posts/image.png)` for media and `![alt](../assets/diagrams/diagram.svg)` for SVG vectors
- Mermaid diagrams use fenced blocks tagged `mermaid`; the Writer renders them to inline SVG for crisp display and retains the source in a collapsible section.
- `:::info ... :::` and `:::warning ... :::` callouts

The editor loads Marked, DOMPurify, Highlight.js, Turndown and Mermaid.js from public CDNs, so internet access is required for editor libraries and web fonts. Published Mermaid diagrams are saved as inline SVG and do not need Mermaid.js at reader time. Published articles remain static HTML.

## Reactions and comments

See `writer/COMMENTS.md` to enable Giscus via GitHub Discussions. For vector and Mermaid diagrams, see `writer/README-DIAGRAMS.md`. Standard GitHub reactions and threaded comments are supported. A custom “100% useful” reaction is not available in the standard Giscus widget.

## Structure

```text
benzoBlog/
├── index.html
├── about.html
├── style.css
├── site.js
├── assets/
│   ├── diagrams/
│   └── posts/
├── posts/
└── writer/
    ├── index.html
    ├── writer.css
    ├── writer.js
    ├── server.py
    └── data/drafts/  (local autosaved drafts)
```

GitHub Pages: Settings → Pages → deploy from `main` / root.
