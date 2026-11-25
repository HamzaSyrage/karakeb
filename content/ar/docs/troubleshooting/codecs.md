---
title: "الترميزات والتشغيل"
description: "شغّل H.265 وبقية الترميزات الناقصة في VLC ومشغلات جنوم على فيدورا."
order: 1
---

تشحن فيدورا الترميزات الحرة فقط افتراضياً. H.265/HEVC وبعض ملفات H.264 ناقصة حتى تفعّل RPM Fusion وتثبّت حزم freeworld.

## VLC

~~~shell
sudo dnf install \
  https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm
sudo dnf install libavcodec-freeworld
~~~

## مشغل فيديو جنوم (GStreamer)

~~~shell
sudo dnf install gstreamer1-libav
sudo dnf install \
  gstreamer1-plugins-bad-free \
  gstreamer1-plugins-bad-free-gtk \
  gstreamer1-plugins-bad-freeworld \
  gstreamer1-plugins-good \
  gstreamer1-plugins-ugly
sudo dnf install x265-libs
~~~

على دبيان وأوبونتو تأتي الحزم المكافئة من `ubuntu-restricted-extras` و `libavcodec-extra`.

## معرفة الناقص

~~~shell
ffprobe file.mkv
~~~

إذا سمّى `ffprobe` ترميزاً وأظهر المشغل شاشة سوداء، فالمفكوك ناقص لا الملف تالف.

## فك الترميز بالعَتاد

لكروت Intel و AMD ثبّت تعريفات VA-API:

~~~shell
sudo dnf install ffmpeg-free libva libva-utils
vainfo
~~~

NVIDIA يستخدم `nvidia-vaapi-driver` فوق التعريف الاحتكاري. لا تخلط إصدارات التعريفات.

## ملاحظة

تراخيص الترميز تختلف بين البلدان. حزم RPM Fusion بناءات مجتمعية. استخدمها حيث تكون الصيغة قانونية لك.
