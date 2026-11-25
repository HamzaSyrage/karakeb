---
title: "Extensions"
description: "A catalogue of useful GNOME Shell extensions and how to install the community ones."
order: 1
---

Install published extensions from [extensions.gnome.org](https://extensions.gnome.org) or with **Extension Manager**. The list below is what the community actually keeps installed.

## Desktop and appearance

- **GNOME Wallpaper Engine** — animated wallpapers. [Extension page](https://extensions.gnome.org/extension/9558/gnome-wallpaper-engine/)
- **Gradia Capture** — a screenshot tool closer to Snipping Tool, with annotation. Not published on the extension site; build it from [the repository](https://github.com/AlexanderVanhee/gradia-capture).
- **Media Controls** — redesigns the quick-settings media player. [Repository](https://github.com/sakithb/media-controls)

## Workflow

- **Selective Focus** — focuses new windows only for apps on a whitelist, so notifications from chat do not steal focus. [Extension page](https://extensions.gnome.org/extension/10100/selective-focus/)
- **Auto New Workspace** — opens each new window in an empty workspace. [Repository](https://github.com/MaouNour/auto-new-workspace-gnome-extension)
- **Command Menu** — runs commands and scripts from the overview. [Repository](https://github.com/MaouNour/command-menu-extension)
- **Ambed Fly** — small quality-of-life additions for the shell. [Extension page](https://extensions.gnome.org/extension/10787/ambed-fly/)

## Hardware and network

- **Hotspot Toggle** — starts and stops a Wi-Fi hotspot from the top bar. [Repository](https://github.com/MaouNour/hotspot-gnome-extension)
- **Per-application volume** — a volume slider for each app, built into recent GNOME versions. On other desktops use **pavucontrol**.

## Files

- **Nautilus open any terminal** — adds "Open in Terminal" to the file manager for any terminal emulator.

~~~shell
sudo dnf copr enable monkeygold/nautilus-open-any-terminal
sudo dnf install nautilus-open-any-terminal
~~~

Alternatively, add a Nautilus script:

~~~bash
#!/bin/bash
DIR="${NAUTILUS_SCRIPT_CURRENT_URI#file://}"
tilix --working-directory="$DIR" &
~~~

Save it as `~/.local/share/nautilus/scripts/Open Terminal`, make it executable, and add the shortcut in `~/.config/nautilus/scripts-accels`:

~~~text
<Control><Alt>t Open Terminal
~~~

Then run `nautilus -q`.

## Installing a community extension manually

Some extensions are not published. Clone them into the shell extension directory, compile schemas if present, and enable:

~~~shell
git clone <repository> ~/.local/share/gnome-shell/extensions/<uuid>
glib-compile-schemas ~/.local/share/gnome-shell/extensions/<uuid>/schemas/
gnome-extensions enable <uuid>
~~~

Log out and back in after installing a shell extension manually. The `uuid` is the folder name and the value in `metadata.json`.

## Removing

~~~shell
gnome-extensions disable <uuid>
rm -rf ~/.local/share/gnome-shell/extensions/<uuid>
~~~

Remove an extension if it stops being maintained or causes shell warnings. The shell log is visible with `journalctl -f -o cat /usr/bin/gnome-shell`.
