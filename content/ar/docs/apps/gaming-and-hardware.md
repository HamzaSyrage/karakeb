---
title: "أدوات الألعاب والعَتاد"
description: "Wine ومشغلات الألعاب وأدوات الشركات للحواسيب المحمولة والملحقات."
order: 4
---

ألعاب لينكس غالباً Wine مع مشغّل مع إصدار Proton. الأدوات التالية تجعل هذه الطبقة قابلة للإدارة.

## Wine

يشغّل Wine برامج ويندوز دون رخصة ويندوز. هو طبقة توافق لا محاكي.

~~~shell
sudo dnf install wine
wine --version
winecfg
~~~

استخدم بادئة منفصلة لكل تطبيق عند تعارض الإصدارات. `WINEPREFIX=~/.wine-app wine app.exe` يعزل الإعدادات.

## المشغلات

- **Lutris** — مشغّل عام مع سكربتات تثبيت مجتمعية لألعاب ومحاكيات كثيرة.
- **Heroic Games Launcher** — Epic و GOG و Amazon في تطبيق واحد مع إدارة Wine و Proton.
- **Steam** — Proton مدمج؛ فعّله في إعدادات Steam Play.

## Weylus

يحوّل هاتفاً أو لوحاً إلى لوح رسم أو شاشة ثانية عبر الشبكة.

~~~shell
git clone https://github.com/H-M-H/Weylus
~~~

ابنِه وشغّله من مستودعه. أبقِه على شبكة محلية موثوقة.

## حواسيب ASUS المحمولة

لأجهزة ASUS، يحزم المجتمع `asusctl` و `supergfxctl` ومركز تحكم ROG.

~~~shell
sudo dnf copr enable lukenukem/asus-linux
sudo dnf install asusctl supergfxctl rog-control-center
sudo mkdir -p /etc/asusd
sudo systemctl enable --now asusd.service
sudo systemctl enable --now supergfxd.service
~~~

تتحكم منحنيات المراوح وإضاءة لوحة المفاتيح وتبديل الرسوميات. اقرأ توثيق المشروع قبل تغيير نمط كرت الرسوميات.

## إعادة تعيين المدخلات

**Input Remapper** يربط أزرار الفأرة ولوحة المفاتيح الإضافية بإجراءات.

~~~shell
sudo dnf install input-remapper
~~~

مفيد للملحقات التي برمجياتها لويندوز فقط.

## فوتوشوب وأوفيس

يمكن تشغيل فوتوشوب ومايكروسوفت أوفيس عبر Wine، لكن الإعداد هش ويعتمد على الترخيص. فضّل الأدوات الأصلية (GIMP و Krita و ONLYOFFICE) إلا إذا احتجت صيغ Adobe أو Microsoft تحديداً.
