---
title: "الإضافات"
description: "كتالوج إضافات GNOME Shell المفيدة وكيفية تثبيت إضافات المجتمع."
order: 1
---

ثبّت الإضافات المنشورة من [extensions.gnome.org](https://extensions.gnome.org) أو بـ **Extension Manager**. القائمة التالية هي ما يبقيه المجتمع مثبتاً فعلاً.

## سطح المكتب والمظهر

- **GNOME Wallpaper Engine** — خلفيات متحركة. [صفحة الإضافة](https://extensions.gnome.org/extension/9558/gnome-wallpaper-engine/)
- **Gradia Capture** — أداة لقطات أقرب إلى Snipping Tool مع تعليق. غير منشورة على موقع الإضافات؛ ابنِها من [المستودع](https://github.com/AlexanderVanhee/gradia-capture).
- **Media Controls** — يعيد تصميم مشغل الوسائط في الإعدادات السريعة. [المستودع](https://github.com/sakithb/media-controls)

## سير العمل

- **Selective Focus** — يركز النوافذ الجديدة فقط لتطبيقات في قائمة بيضاء، فلا تسرق إشعارات الدردشة التركيز. [صفحة الإضافة](https://extensions.gnome.org/extension/10100/selective-focus/)
- **Auto New Workspace** — يفتح كل نافذة جديدة في مساحة عمل فارغة. [المستودع](https://github.com/MaouNour/auto-new-workspace-gnome-extension)
- **Command Menu** — يشغّل الأوامر والسكربتات من النظرة العامة. [المستودع](https://github.com/MaouNour/command-menu-extension)
- **Ambed Fly** — إضافات صغيرة لراحة الاستخدام في الصدفة. [صفحة الإضافة](https://extensions.gnome.org/extension/10787/ambed-fly/)

## العَتاد والشبكة

- **Hotspot Toggle** — يشغّل ويوقف نقطة اتصال Wi-Fi من الشريط العلوي. [المستودع](https://github.com/MaouNour/hotspot-gnome-extension)
- **مستوى صوت لكل تطبيق** — شريط صوت لكل تطبيق، مدمج في إصدارات جنوم الحديثة. على أسطح أخرى استخدم **pavucontrol**.

## الملفات

- **Nautilus open any terminal** — يضيف «افتح في الطرفية» لمدير الملفات لأي طرفية.

~~~shell
sudo dnf copr enable monkeygold/nautilus-open-any-terminal
sudo dnf install nautilus-open-any-terminal
~~~

بدلاً من ذلك، أضف سكربت Nautilus:

~~~bash
#!/bin/bash
DIR="${NAUTILUS_SCRIPT_CURRENT_URI#file://}"
tilix --working-directory="$DIR" &
~~~

احفظه باسم `~/.local/share/nautilus/scripts/Open Terminal`، واجعله قابلاً للتنفيذ، وأضف الاختصار في `~/.config/nautilus/scripts-accels`:

~~~text
<Control><Alt>t Open Terminal
~~~

ثم شغّل `nautilus -q`.

## تثبيت إضافة مجتمعية يدوياً

بعض الإضافات غير منشورة. استنسخها إلى مجلد إضافات الصدفة، واجمع المخططات إن وجدت، وفعّلها:

~~~shell
git clone <repository> ~/.local/share/gnome-shell/extensions/<uuid>
glib-compile-schemas ~/.local/share/gnome-shell/extensions/<uuid>/schemas/
gnome-extensions enable <uuid>
~~~

اخرج من الجلسة وادخل بعد تثبيت إضافة صدفة يدوياً. `uuid` هو اسم المجلد والقيمة في `metadata.json`.

## الإزالة

~~~shell
gnome-extensions disable <uuid>
rm -rf ~/.local/share/gnome-shell/extensions/<uuid>
~~~

أزل الإضافة إذا توقف صيانتها أو سببت تحذيرات في الصدفة. سجل الصدفة ظاهر بـ `journalctl -f -o cat /usr/bin/gnome-shell`.
