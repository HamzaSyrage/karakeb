---
title: Where files go
description: The folder you put a file in is the address it gets on the site.
updated: 2026-11-24
---

The `content` folder holds only `.md` and `.mdx` files. Its structure is the structure of the site, and nothing needs to be registered anywhere.

```text
content/
  about.md
  docs/
    index.md
    linux/
      thing.md
    bash/
      01-variables-and-quoting.md
  articles/
    index.md
    2026-11-20-my-first-article.md
```

| File | Address |
| --- | --- |
| `content/about.md` | `/about` |
| `content/docs/linux/thing.md` | `/docs/linux/thing` |
| `content/docs/bash/01-variables-and-quoting.md` | `/docs/bash/variables-and-quoting` |
| `content/articles/2026-11-20-my-first-article.md` | `/articles/my-first-article` |

## Rules

- A **folder** becomes a section with its own menu. Folders can be nested as deep as you like
- A **file** becomes a page, and its name becomes the address
- `index.md` is the introduction of a folder. Its title and description name the section
- A number at the start of a name sets the order and is hidden from the address
- A date at the start, like `2026-11-20-`, sets the date. Folders with dated pages show a list, newest first
- Lowercase letters, numbers and dashes only. No spaces
- Names starting with `_` are ignored, handy for drafts

## Optional header fields

| Field | Use |
| --- | --- |
| `title` | Page title. Required unless the file starts with a `#` heading |
| `description` | One sentence shown under the title and in search results |
| `order` | A number to place the page in the menu |
| `date` | Publish date, like `2026-11-20`. Also set by the file name |
| `updated` | Date of the last update |
| `author` | Name shown on dated pages |
| `tags` | Words such as `bash, beginners` |
| `draft` | Set to `true` to hide the page from the live site |

## Images

Put the image in the `public/images` folder and use it like this:

```md
![The terminal showing ls output](/images/terminal-ls.png)
```

Always describe the image in the brackets. Screen readers and search engines use it.

## Menu, home page and site name

These are settings, not content, so they live in `src/config`: `site.json` for the name, top menu and footer, and `home.json` for the home page. A new top-level folder appears on the home page by itself. Add it to the top menu in `site.json`.
