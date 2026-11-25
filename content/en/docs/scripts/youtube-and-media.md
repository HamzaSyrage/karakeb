---
title: "YouTube and media"
description: "Download playlists with yt-dlp, convert media with ffmpeg and mirror a phone with scrcpy."
order: 3
---

A few command-line tools cover almost all media work. Install `yt-dlp` and `ffmpeg` from your distribution first.

~~~shell
# Fedora
sudo dnf install yt-dlp ffmpeg

# Debian / Ubuntu
sudo apt install yt-dlp ffmpeg
~~~

## Download a playlist

~~~shell
yt-dlp \
  -f 'bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/best[height<=720]' \
  -o '%(playlist_index)s - %(title)s.%(ext)s' \
  '<playlist-url>'
~~~

Change `720` to the resolution you want. Add `--embed-chapters` and subtitle flags when the source has them.

## A reusable playlist script

~~~bash
#!/usr/bin/env bash
res="${1:-720}"
url="$2"
subs_lang="$3"
options=()

if [ -n "$subs_lang" ]; then
  options+=(
    --write-subs
    --write-auto-subs
    --embed-subs
    --sub-langs "$subs_lang"
  )
fi

yt-dlp \
  -f "bestvideo[height<=$res][ext=mp4]+bestaudio/best[height<=$res][ext=m4a]" \
  -o '%(playlist)s/%(playlist_index)s - %(title)s.%(ext)s' \
  --embed-chapters "${options[@]}" "$url"
~~~

Usage: `ytpl 720 "<url>" en`.

## Audio only

~~~shell
yt-dlp -f 'ba*[ext=m4a]' '<url>'
~~~

## Convert video to audio

~~~bash
#!/bin/bash
find . -type f -iname "*.webm" -exec bash -c '
  FILE="$1"
  ffmpeg -i "$FILE" -vn -ab 128k -ar 44100 -y "${FILE%.webm}.mp3"
' _ '{}' \;
~~~

Change `.webm` and `.mp3` for other formats.

## Mirror an Android phone

With USB debugging enabled, connect once over USB, then switch ADB to TCP:

~~~shell
adb tcpip 5555
~~~

A small script finds the phone address and starts scrcpy:

~~~bash
#!/bin/bash
ip=$(ip neighbor | grep -o -E "[0-9]+.[0-9]+.[0-9]+.[0-9]+")
if [ -z "$SCRCPY_PATH" ]; then
  SCRCPY_PATH="$HOME/Documents/Apps/scrcpy-linux-x86_64-v4.0"
fi
adb connect "$ip"
"$SCRCPY_PATH/scrcpy" --stay-awake --window-borderless --shortcut-mod=lctrl -s "$ip"
~~~

## Quick system checks

~~~shell
watch -n 1 -d sensors   # temperatures
lspci | grep -i vga     # GPU
journalctl -p err       # errors
journalctl -b           # this boot
nautilus admin:///      # browse root files in GNOME Files
~~~

Use root file browsing only when you need it, and close the window afterwards.
