---
title: "أدوات سطر الأوامر"
description: "أدوات طرفية صغيرة تغني عن كثير من النقر."
order: 2
---

الطرفية أسرع حين تعرف خمس أدوات جيداً. هذه هي الخمس.

## ffmpeg

حصان عمل الفيديو والصوت خلف VLC وتلغرام و yt-dlp وكثير من المحررات.

~~~shell
ffmpeg -i input.mp4 -c:v libx264 -crf 23 output.mp4
ffmpeg -i input.mkv -vn -c:a libmp3lame -b:a 192k output.mp3
ffmpeg -i input.mp4 -vf scale=1280:-2 output.mp4
~~~

## yt-dlp

ينزّل الفيديو والصوت من يوتيوب ومواقع كثيرة. راجع [يوتيوب والوسائط](/docs/scripts/youtube-and-media) لأمثلة كاملة.

~~~shell
yt-dlp -f 'bestvideo[height<=1080]+bestaudio/best' '<url>'
~~~

## htop و btop

مراقبان تفاعليان للعمليات والموارد. `htop` كلاسيكي؛ و `btop` يضيف رسوماً ودعماً للفأرة.

~~~shell
sudo dnf install htop btop
~~~

## journalctl

يقرأ سجل systemd. أسرع طريقة للإجابة عن «لماذا فشل؟».

~~~shell
journalctl -b -p err
journalctl -u NetworkManager --since "10 min ago"
journalctl -f
~~~

## sensors

يطبع درجات الحرارة وسرعات المراوح من مراقبة العَتاد في النواة.

~~~shell
sudo dnf install lm_sensors
sensors
watch -n 1 -d sensors
~~~

## المزيد

- `ripgrep` (`rg`) — بحث تكراري سريع.
- `fd` — `find` ألطف.
- `bat` — `cat` مع تلوين الصياغة.
- `tree` — أشجار المجلدات.
- `ncdu` — استخدام القرص تفاعلياً.
- `tmux` — جلسات طرفية دائمة.

ثبّتها من مستودع التوزيعة إلا إذا ذكرت صفحة غير ذلك. صغيرة وتُزال بنظافة.
