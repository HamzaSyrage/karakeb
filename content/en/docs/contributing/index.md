---
title: Contributing
description: Add a page or an article without touching any code.
order: 4
---

Every page on this site is a plain text file in the `content` folder. If you can write an email, you can add a page.

There are two ways to do it, pick whichever feels easier.

## Option 1: on GitHub, in the browser

1. Open the `content` folder in the repository
2. Go into `docs` and then the section you want, for example `bash`
3. Press **Add file**, then **Create new file**
4. Name it like `my-new-page.md` and paste the template below
5. Press **Commit changes**. A maintainer will review it and publish it

Every page also has an **Edit this page** link at the bottom that opens its file directly.

## Option 2: on your computer

Copy a file into the right folder and save. Run `npm run dev` to see it at `http://localhost:3000`.

## The template

Start every page with a short header between two `---` lines, then write below it.

```md title="my-new-page.md"
---
title: Using grep
description: Search inside files from the terminal.
---

Write here. Use blank lines between paragraphs.

## A section

Another paragraph.
```

Only `title` is required. Continue with [where files go](/docs/contributing/where-files-go) and the [writing guide](/docs/contributing/writing-guide).
