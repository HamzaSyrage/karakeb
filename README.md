# Karakeb

Community docs for a Linux community. Next.js, Markdown and MDX, no database.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build for production with `npm run build`.

## Everything is content

All text on the site comes from the `content` folder.

| File or folder | Controls |
| --- | --- |
| `content/site.json` | Name, menu, footer, SEO defaults, interface wording |
| `content/home.json` | Home page text and buttons |
| `content/docs/` | Docs. Folders are sections, files are pages |
| `content/articles/` | Dated articles with tags |
| `content/pages/` | Single pages such as About |
| `public/images/` | Images, used as `/images/name.png` |

Add a file and it shows up in the menu, search, sitemap, RSS and `llms.txt` on the next build. The in-site guide for contributors is `content/docs/contributing`.

## File types

- `.md` is plain Markdown with code blocks, tables and `> [!NOTE]` style notes
- `.mdx` adds `<Callout>` and `<Tabs>` for things like per-distro commands

## Change the site

- Name, URL and language: `content/site.json`. Set `"dir": "rtl"` for right to left languages
- Repository link for the "Edit this page" buttons: `repo` in `content/site.json`
- Colours and spacing: the variables at the top of `src/app/globals.css`
- Extra MDX components: `src/components/mdx.tsx`

## SEO

Per page title, description, canonical URL, Open Graph and Twitter tags, generated preview images (`/og/...`), JSON-LD, `sitemap.xml`, `robots.txt`, `feed.xml` and `llms.txt`.
