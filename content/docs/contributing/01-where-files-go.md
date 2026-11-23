---
title: Where files go
description: How folders, file names and the menu are connected.
---

The folders under `content/docs` are the menu. Nothing needs to be registered anywhere.

```text
content/
  docs/
    getting-started/
      index.md
      01-choosing-a-distro.md
    bash/
      index.md
      01-variables-and-quoting.md
  articles/
    2026-11-20-my-first-article.md
  pages/
    about.md
```

## Rules

- A **folder** becomes a section in the menu
- A **file** becomes a page. The file name becomes the address, so `01-variables-and-quoting.md` lives at `/docs/bash/variables-and-quoting`
- `index.md` is the introduction of a section
- A number at the start of a name sets the order and is hidden from the address
- Lowercase letters, numbers and dashes only. No spaces
- Files starting with `_` are ignored, handy for drafts

## Naming a section

Give a folder a nicer title and description with an `index.md`, or with a small `meta.json` next to it:

```json title="meta.json"
{
  "title": "Bash",
  "description": "The shell most Linux systems ship with.",
  "order": 2
}
```

## Images

Put the image in `public/images` and use it like this:

```md
![The terminal showing ls output](/images/terminal-ls.png)
```

Always describe the image in the brackets. Screen readers and search engines use it.

## Articles and pages

- `articles/` files need a date. Start the name with it, like `2026-11-20-my-article.md`, or add `date: 2026-11-20` in the header
- `pages/` files like `about.md` are available at `/about`. Add them to the menu in `content/site.json`
