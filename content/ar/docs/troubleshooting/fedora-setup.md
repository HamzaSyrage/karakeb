---
title: "سكربت إعداد فيدورا"
description: "طريقة قابلة للتكرار لإعادة بناء مجموعة حزم فيدورا على تثبيت جديد."
order: 7
---

إعادة التثبيت أسرع حين تعيش قائمة حزمك في سكربت. هذا النمط يبقي القائمة مقروءة وقابلة لإعادة التشغيل.

## شكل السكربت

~~~bash
#!/usr/bin/env bash
set -euo pipefail

packages=(
  # سطح المكتب
  gnome-tweaks
  gnome-extensions-app
  # الوسائط
  ffmpeg
  gstreamer1-plugins-good
  # الأدوات
  htop
  btop
  git
  curl
)

sudo dnf install -y "${packages[@]}"
~~~

## مستودعات الطرف الثالث

أبقِ إعداد المستودعات منفصلاً عن الحزم واجعله قابلاً للتكرار:

~~~bash
sudo dnf install -y \
  "https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm" \
  "https://mirrors.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-$(rpm -E %fedora).noarch.rpm"
~~~

لـ Docker:

~~~bash
sudo dnf-3 config-manager --add-repo https://download.docker.com/linux/fedora/docker-ce.repo
~~~

## Flatpak

~~~bash
flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
flatpak install -y flathub com.rtosta.zapzap org.ferdium.Ferdium
~~~

## قواعد تحافظ على السلامة

- شغّله كمستخدمك لا كالجذر. السكربت يستدعي `sudo` عند الحاجة.
- جرّبه على جهاز وهمي قبل إعادة تثبيت حقيقية.
- أبقِ قائمة الحزم تحت إدارة الإصدارات.
- لا تمرر سكربتاً بعيداً إلى الصدفة مباشرة. نزّله، اقرأه، ثم شغّله.
- سجّل الخطوات اليدوية غير المحزومة: الخطوط في `~/.fonts`، ملفات `.desktop`، ملفات الإعداد.

## بعد السكربت

اخرج من الجلسة وادخل، ثم افحص:

~~~shell
systemctl --failed
journalctl -b -p err
flatpak list
~~~

سكربت الإعداد توثيق ينفّذ نفسه. أبقِه صادقاً وصغيراً.
