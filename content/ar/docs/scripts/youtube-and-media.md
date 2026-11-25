---
title: "يوتيوب والوسائط"
description: "نزّل قوائم التشغيل بـ yt-dlp، وحوّل الوسائط بـ ffmpeg، واعرض هاتفك بـ scrcpy."
order: 3
---

أدوات سطر أوامر قليلة تغطي معظم عمل الوسائط. ثبّت `yt-dlp` و `ffmpeg` من توزيعتك أولاً.

~~~shell
# فيدورا
sudo dnf install yt-dlp ffmpeg

# دبيان / أوبونتو
sudo apt install yt-dlp ffmpeg
~~~

## تنزيل قائمة تشغيل

~~~shell
yt-dlp \
  -f 'bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/best[height<=720]' \
  -o '%(playlist_index)s - %(title)s.%(ext)s' \
  '<playlist-url>'
~~~

غيّر `720` إلى الدقة التي تريدها. أضف `--embed-chapters` ووسائط الترجمة حين يوفرها المصدر.

## سكربت قابل لإعادة الاستخدام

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

الاستخدام: `ytpl 720 "<url>" en`.

## الصوت فقط

~~~shell
yt-dlp -f 'ba*[ext=m4a]' '<url>'
~~~

## تحويل الفيديو إلى صوت

~~~bash
#!/bin/bash
find . -type f -iname "*.webm" -exec bash -c '
  FILE="$1"
  ffmpeg -i "$FILE" -vn -ab 128k -ar 44100 -y "${FILE%.webm}.mp3"
' _ '{}' \;
~~~

غيّر `.webm` و `.mp3` لصيغ أخرى.

## عرض هاتف أندرويد

مع تفعيل تصحيح USB، اتصل مرة عبر USB ثم انقل ADB إلى TCP:

~~~shell
adb tcpip 5555
~~~

سكربت صغير يجد عنوان الهاتف ويشغّل scrcpy:

~~~bash
#!/bin/bash
ip=$(ip neighbor | grep -o -E "[0-9]+.[0-9]+.[0-9]+.[0-9]+")
if [ -z "$SCRCPY_PATH" ]; then
  SCRCPY_PATH="$HOME/Documents/Apps/scrcpy-linux-x86_64-v4.0"
fi
adb connect "$ip"
"$SCRCPY_PATH/scrcpy" --stay-awake --window-borderless --shortcut-mod=lctrl -s "$ip"
~~~

## فحوص نظام سريعة

~~~shell
watch -n 1 -d sensors   # درجات الحرارة
lspci | grep -i vga     # كرت الرسوميات
journalctl -p err       # الأخطاء
journalctl -b           # هذا الإقلاع
nautilus admin:///      # تصفح ملفات الجذر في ملفات جنوم
~~~

استخدم تصفح ملفات الجذر عند الحاجة فقط، وأغلق النافذة بعدها.
