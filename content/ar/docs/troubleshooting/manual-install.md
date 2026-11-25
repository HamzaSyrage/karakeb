---
title: "التثبيت اليدوي"
description: "ثبّت ملفاً تنفيذياً أو AppImage أو بناءً من المصدر بلا حزمة توزيعة."
order: 3
---

بعض المشاريع تشحن zip أو tarball أو ملفاً تنفيذياً واحداً. الخطوات نفسها كل مرة: أحضر الملفات، اقرأ README، جرّب البرنامج، ثم أضف مدخل قائمة.

## 1. أحضر الملفات

نزّل إصدار لينكس لمعماريتك. فضّل صفحة الإصدار الرسمية أو المستودع. تحقق من البصمة إن نُشرت.

## 2. اعثر على الملف التنفيذي

ملفات لينكس التنفيذية بلا امتداد `.exe`. يسمّي README الملف، غالباً `app` أو `app.sh` أو `App.AppImage`. بعض البرامج مجلد فيه مشغّل.

## 3. جرّبه

~~~shell
chmod +x ./appname
./appname
~~~

لتطبيق ويب محزوم كمجلد، افتح `index.html` في المتصفح. ولـ AppImage يعمل مباشرة بعد `chmod +x`.

إذا شكا البرنامج من مكتبة ناقصة، ثبّت الحزمة المطابقة (مثل `libfuse2` لإصدارات AppImage القديمة).

## 4. ضعه في مكان ثابت

~~~shell
mkdir -p ~/Applications
mv appname ~/Applications/
~~~

لا تتركه في `~/Downloads`. سيمسحه التنظيف أو يُنسى.

## 5. أضف مدخل سطح مكتب

أنشئ `~/.local/share/applications/appname.desktop`:

~~~ini
[Desktop Entry]
Type=Application
Name=App Name
Exec=/home/you/Applications/appname
Icon=/home/you/Applications/icon.png
Terminal=false
~~~

~~~shell
chmod +x ~/.local/share/applications/appname.desktop
desktop-file-validate ~/.local/share/applications/appname.desktop
~~~

يظهر التطبيق في القائمة. إن لم يشتغل، شغّل سطر `Exec` في طرفية لترى الخطأ.

## 6. إزالته

احذف مجلد البرنامج وملف `.desktop`. التثبيت اليدوي لا يترك مدخلاً في قاعدة الحزم، فلا حاجة لشيء آخر.
