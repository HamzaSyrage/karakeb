# Karakeb

Community docs for a Linux community. Next.js, Markdown and MDX, no database.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build for production with `npm run build`.

## The content folder is the site

`content/` holds only `.md` and `.mdx` files. The path of a file is its address:

| File | Address |
| --- | --- |
| `content/about.md` | `/about` |
| `content/docs/linux/thing.md` | `/docs/linux/thing` |
| `content/articles/2026-11-20-my-post.md` | `/articles/my-post` |

Folders become sections with a sidebar, `index.md` introduces a folder, a leading number sets the order, a leading date sets the date. The full guide is in the docs: `content/docs/contributing`.

Images go in `public/images/` and are used as `/images/name.png`.

## Everything else lives in src

| Path | What it is |
| --- | --- |
| `src/config/site.json` | Name, URL, top menu, footer, interface wording |
| `src/config/home.json` | Home page text and buttons |
| `src/app/globals.css` | All styles. Colours are variables at the top |
| `src/components/mdx.tsx` | Components available inside MDX |
| `src/lib/content.ts` | Reads the content folder |

## File types

- `.md` is plain Markdown with code blocks, tables and `> [!NOTE]` style notes
- `.mdx` adds `<Callout>` and `<Tabs>` for per-distro commands

## SEO and LLM support

Per page title, description, canonical URL, Open Graph and Twitter tags, generated preview images (`/og/...`), JSON-LD, `sitemap.xml`, `robots.txt` and `feed.xml`.

For LLMs and agents:

- `/llms.txt` lists every page with its description
- `/llms-full.txt` contains the full text of every page
- Any page is available as Markdown by adding `.md` to its address, for example `/docs/bash/scripts.md`
- Requests with `Accept: text/markdown` get the Markdown version of the same address
- Every page advertises its Markdown version in a `<link rel="alternate">` tag, and every response carries a `Link` header pointing to `llms.txt`

Folder names `og` and `md` are reserved, as are `llms.txt`, `llms-full.txt`, `feed.xml`, `search.json` and `sitemap.xml`.
