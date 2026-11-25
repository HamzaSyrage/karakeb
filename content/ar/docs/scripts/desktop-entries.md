---
title: "ملفات سطح المكتب"
description: "أضف سكربتاً أو ملفاً تنفيذياً أو AppImage إلى قائمة التطبيقات بملف .desktop."
order: 2
---

ملف `.desktop` يخبر سطح المكتب باسم البرنامج وأيقونته وطريقة تشغيله. هكذا تتحول التثبيتات اليدوية إلى مدخلات عادية في القائمة.

## القالب

~~~ini
[Desktop Entry]
Encoding=UTF-8
Version=1.0
Type=Application
Terminal=false
Exec=/path/to/executable
Name=Name of Application
Icon=/path/to/icon
~~~

## تثبيت ملف

1. احفظ الملف بامتداد `.desktop`.
2. انقله إلى `~/.local/share/applications` لمستخدمك، أو `/usr/share/applications` للجميع.
3. اجعله قابلاً للتنفيذ:

~~~shell
chmod +x ~/.local/share/applications/your-app.desktop
~~~

يظهر في قائمة التطبيقات فوراً في معظم أسطح المكتب. إن لم يظهر، اخرج من الجلسة وادخل.

## تمرير الوسائط

ضع الأمر الكامل في `Exec`. استخدم `%U` أو `%F` فقط إذا كان التطبيق يقبل روابط أو ملفات.

~~~ini
Exec=/home/you/.local/bin/script.sh --flag %U
~~~

## البرامج الطرفية

اضبط `Terminal=true` ليفتح سطح المكتب نافذة طرفية للبرنامج. لسكربت يعرض إشعاراً فقط، أبقِ `Terminal=false`.

## AppImage

ملف AppImage ملف تنفيذي واحد. ضعه في مكان ثابت، واجعله قابلاً للتنفيذ، ووجّه `Exec` إليه:

~~~shell
mkdir -p ~/Applications
mv App.AppImage ~/Applications/
chmod +x ~/Applications/App.AppImage
~~~

## التحقق

~~~shell
desktop-file-validate ~/.local/share/applications/your-app.desktop
~~~

المسار الخاطئ في `Exec` هو السبب الأشهر لعدم فعل المدخل شيئاً.
