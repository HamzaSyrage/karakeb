---
title: "Scripts"
description: "Small shell scripts and desktop tweaks that solve one job well."
order: 1
---

These scripts are short on purpose. Read one, change the paths, test it, then keep it.

## Pages

- [Touchpad toggle](/docs/scripts/touchpad-toggle) — turn the touchpad on and off from a shortcut.
- [Desktop entries](/docs/scripts/desktop-entries) — put a script or an AppImage in your applications menu.
- [YouTube and media](/docs/scripts/youtube-and-media) — yt-dlp, ffmpeg, scrcpy and quick system checks.

## How to run a script

~~~shell
chmod +x script.sh
./script.sh
~~~

Put personal scripts in `~/.local/bin` and make sure that directory is in your `PATH`. Do not run a downloaded script as root before reading it.
