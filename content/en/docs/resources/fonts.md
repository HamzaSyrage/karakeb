---
title: "Fonts"
description: "Arabic font families from the community, and how to install fonts on Linux."
order: 3
---

Arabic typography on Linux is good once the right font is installed. The community archive collects a few families that cover interface, body text and display use.

## Installing a font

Copy the `.ttf` or `.otf` files into a font directory and refresh the cache:

~~~shell
mkdir -p ~/.local/share/fonts
cp *.ttf ~/.local/share/fonts/
fc-cache -fv
fc-list | grep -i font-name
~~~

For a system-wide install, use `/usr/local/share/fonts` or `/usr/share/fonts`.

## Families in the archive

- **Cairo** — a variable sans family with static weights, a good interface and body font.
- **Thmanyah** — a modern Arabic family with serif, text and sans styles, intended for editorial use.
- **American Scribe** — a display script font. Fun for a poster; not for body text.

The archive also contains the licence files. Read them before redistributing a font.

## Download

- [Arabic font collection](/downloads/fonts.zip)

## Choosing a font

- Interface: a sans with clear numerals and a tall x-height.
- Long text: a naskh style with comfortable line spacing.
- Headings: a display or kufi style, used sparingly.

Set the font in GNOME with **Tweaks → Fonts** or in the application's own settings. For the terminal, set a separate monospace font; Arabic in a terminal usually needs a font with good Arabic shaping and Latin coverage.

## A note on the archive

The archive was shared by community members. It is provided as-is. If a family's licence does not allow redistribution in your jurisdiction, remove it and install the font from its official source.
