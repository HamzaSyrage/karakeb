---
title: "CLI tools"
description: "Small terminal tools that replace a lot of pointing and clicking."
order: 2
---

The terminal is faster when you know five tools well. These are the five.

## ffmpeg

The video and audio workhorse behind VLC, Telegram, yt-dlp and many editors.

~~~shell
ffmpeg -i input.mp4 -c:v libx264 -crf 23 output.mp4
ffmpeg -i input.mkv -vn -c:a libmp3lame -b:a 192k output.mp3
ffmpeg -i input.mp4 -vf scale=1280:-2 output.mp4
~~~

## yt-dlp

Downloads video and audio from YouTube and many other sites. See [YouTube and media](/docs/scripts/youtube-and-media) for full examples.

~~~shell
yt-dlp -f 'bestvideo[height<=1080]+bestaudio/best' '<url>'
~~~

## htop and btop

Interactive process and resource monitors. `htop` is the classic; `btop` adds graphs and mouse support.

~~~shell
sudo dnf install htop btop
~~~

## journalctl

Reads the systemd journal. The fastest way to answer "why did it fail?".

~~~shell
journalctl -b -p err
journalctl -u NetworkManager --since "10 min ago"
journalctl -f
~~~

## sensors

Prints temperatures and fan speeds from the kernel's hardware monitoring.

~~~shell
sudo dnf install lm_sensors
sensors
watch -n 1 -d sensors
~~~

## A few more

- `ripgrep` (`rg`) - fast recursive search.
- `fd` - friendlier `find`.
- `bat` - `cat` with syntax highlighting.
- `tree` - directory trees.
- `ncdu` - interactive disk usage.
- `tmux` - persistent terminal sessions.

Install them from the distribution repository unless a page says otherwise. They are small and remove cleanly.
