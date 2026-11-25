---
title: "حل المشاكل"
description: "حلول لمشاكل حدثت فعلاً، مع إبقاء سببها."
order: 1
---

كل صفحة تصف فشلاً حقيقياً وسببه وطريقة إصلاحه. غيّر الأوامر لتطابق توزيعتك وأسماء أجهزتك.

## الصفحات

- [الترميزات والتشغيل](/docs/troubleshooting/codecs) — H.265 و H.264 والترميزات الناقصة في VLC أو GStreamer.
- [الإقلاع و GRUB](/docs/troubleshooting/boot-and-grub) — انحراف الوقت، وفقدان مدخلات EFI، وإصلاح GRUB.
- [التثبيت اليدوي](/docs/troubleshooting/manual-install) — ثبّت تطبيقاً بلا حزمة.
- [الشبكة والخصوصية](/docs/troubleshooting/network-and-privacy) — Cloudflare WARP وتغيير MAC.
- [ذاكرة GNOME Software](/docs/troubleshooting/gnome-software-memory) — أوقف المحدّث الخلفي عن أكل الذاكرة.
- [نقطة اتصال Wi-Fi](/docs/troubleshooting/hotspot) — شارك اتصالاً من الحاسوب المحمول.
- [سكربت إعداد فيدورا](/docs/troubleshooting/fedora-setup) — أعد إنتاج مجموعة حزم عاملة على تثبيت جديد.

## خطوات أولى لأي مشكلة

1. اقرأ الخطأ الحرفي. السطر الأول عادةً هو المفيد.
2. افحص السجلات: `journalctl -b -p err` و `journalctl -xe`.
3. ابحث نص الخطأ مع توزيعتك وإصدارها.
4. غيّر شيئاً واحداً ثم اختبر. اكتب ما غيّرته.
5. إذا كنت على وشك لمس الإقلاع أو الأقسام، خذ نسخة احتياطية أولاً.
