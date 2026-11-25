---
title: "Contributing"
description: "How pages are structured, and how to add one without breaking the build."
order: 2
---

The site is plain Markdown and MDX. There is no database and no admin panel. You add a file, and it becomes a page.

## Where files go

~~~text
content/en/   English pages
content/ar/   Arabic pages, same folder structure
~~~

Folders become sections. `content/en/docs/learn/commands.md` becomes `/en/docs/learn/commands`. An `index.md` in a folder becomes the section page itself: `content/en/docs/learn/index.md` becomes `/en/docs/learn`.

## Front matter

Every page starts with a block between two `---` lines:

~~~yaml
---
title: "Choosing a distribution"
description: "Fixed-release and rolling distributions, and the main families."
order: 2
---
~~~

- `title` and `description` are required.
- `order` controls the position inside its section. Lower numbers come first.
- `date` and `updated` are optional and use `YYYY-MM-DD`.
- `tags` is an optional list.

A file named `2026-08-02-nixos.md` gets the date from its name, and its URL becomes `/articles/nixos`.

## Writing rules

- Write original prose. Do not paste a PDF or a chat log.
- Put commands in a fenced code block and name the language: `bash`, `shell`, `ini`, `text`.
- Say which distribution a command is for when it matters. Examples use Fedora's `dnf`.
- Explain how to undo a destructive step, or say that it cannot be undone.
- Do not include personal names, phone numbers, email addresses or chat handles. The author is "Karakeb community".
- Mark archived or risky material with a callout:

~~~md
> [!WARNING]
> Archived note. Not maintained and not recommended.
~~~

## Both languages

Every page needs an Arabic counterpart at the same path under `content/ar/`. The Arabic page is a translation, not a stub. Code stays in its original form and is rendered left to right automatically.

## Check before you commit

~~~shell
npm run type-check
npm run build
~~~

The build fails on broken front matter and on invalid MDX. Read the error: it names the file and the line.

## Images

Put images under `public/images/`. Use WebP, keep them under about 2000 pixels wide, and write alt text that describes the image. Do not commit AppImages, raw PDFs or unknown binaries.
