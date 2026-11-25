---
title: "GNOME"
description: "Extensions and small changes that make the GNOME desktop work the way you do."
order: 1
---

GNOME ships a clean desktop and expects you to add what you need. Extensions are that mechanism. A good extension disappears into the workflow; a bad one slows the shell.

## Pages

- [Extensions](/docs/gnome/extensions) — a working catalogue, plus community extensions and manual installation.

## Before you install

- Check the extension's supported GNOME versions on extensions.gnome.org.
- Update the shell and the extension after a major GNOME release.
- Keep the list short. Five extensions that work beat twenty that fight.
- If the shell freezes after login, disable extensions from a TTY:

~~~shell
gnome-extensions disable extension-id
~~~

## Managing extensions

~~~shell
gnome-extensions list
gnome-extensions enable extension-id
gnome-extensions disable extension-id
gnome-extensions info extension-id
~~~

**Extension Manager** and **GNOME Tweaks** provide a GUI for the same operations.
