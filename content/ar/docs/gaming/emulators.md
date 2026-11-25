---
title: "المحاكيات"
description: "محاكاة Switch بـ Eden، والمفاتيح والبرنامج الثابت الذي يتوقعه الإعداد."
order: 3
---

المحاكيات برمجيات قانونية. الألعاب والمفاتيح والبرنامج الثابت ليست مرخصة لك تلقائياً؛ استخدم نسخاً من محتوى تملكه، واتبع قانون بلدك.

## Nintendo Switch: Eden

Eden محاكي Switch ببناءات لينكس وويندوز.

- صفحة المشروع: [eden-emu.dev](https://eden-emu.dev/)
- AppImage لينكس: [Eden Linux v0.2.0](https://stable.eden-emu.dev/v0.2.0/Eden-Linux-v0.2.0-amd64-clang-pgo.AppImage)
- ملف room للينكس: [eden-room](https://stable.eden-emu.dev/v0.2.0/eden-room-x86_64-unknown-linux-musl)
- بناء ويندوز MinGW: [Eden Windows](https://stable.eden-emu.dev/v0.2.0/Eden-Windows-v0.2.0-amd64-clang-pgo.zip)

ضع ملف room في مجلد AppImage نفسه. مطلوب للعب عبر الإنترنت والشبكة المحلية.

## المفاتيح والبرنامج الثابت

يحتاج المحاكي ملف `prod.keys` وبرنامج Switch الثابت. الروابط المجتمعية التي انتشرت كانت:

- مفاتيح المنتج: [ProdKeys.NET](https://files.prodkeys.net/ProdKeys.NET-v22.1.0.zip)
- البرنامج الثابت: [NX_Firmware 22.1.0](https://github.com/THZoria/NX_Firmware/releases/download/22.1.0/Firmware.22.1.0.zip)

تعامل مع تلك الملفات كمواد محمية بحقوق النشر. استخرجها من جهازك حيث يسمح القانون. هذه الصفحة لا تستضيفها.

## التثبيت على لينكس

~~~shell
chmod +x Eden-Linux-v0.2.0-amd64-clang-pgo.AppImage
./Eden-Linux-v0.2.0-amd64-clang-pgo.AppImage
~~~

في المحاكي، افتح الإعدادات، وجّهه إلى ملف المفاتيح، ثم ثبّت البرنامج الثابت من zip المنزّل. أضف مجلد ألعابك إلى المكتبة.

## الأداء

- استخدم Vulkan حيث يدعمه التعريف.
- حدّث Mesa أو تعريف NVIDIA قبل لوم المحاكي.
- جرّب إعداداً واحداً في كل مرة: الدقة، الدقة الحسابية، التظليل غير المتزامن.
- كروت الحواسيب المحمولة قد تحتاج نمط الأداء والشاحن.

## أنظمة أخرى

النمط نفسه ينطبق على محاكيات أخرى: ثبّت المحاكي، ووفّر البرنامج الثابت أو BIOS إن لزم، ثم وجّهه إلى نسخ ألعابك. فضّل المشاريع ذات المستودع النشط والترخيص الواضح.
