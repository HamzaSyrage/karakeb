---
title: "جنوم"
description: "إضافات وتعديلات صغيرة تجعل سطح مكتب جنوم يعمل كما تعمل أنت."
order: 1
---

يأتي جنوم بسطح مكتب نظيف ويتوقع منك إضافة ما تحتاجه. الإضافات هي الآلية. الإضافة الجيدة تذوب في سير العمل؛ والسيئة تبطئ الصدفة.

## الصفحات

- [الإضافات](/docs/gnome/extensions) - كتالوج عملي، مع إضافات مجتمعية وتثبيت يدوي.

## قبل التثبيت

- افحص إصدارات جنوم المدعومة في extensions.gnome.org.
- حدّث الصدفة والإضافة بعد إصدار جنوم رئيسي.
- أبقِ القائمة قصيرة. خمس إضافات تعمل أفضل من عشرين تتصارع.
- إذا تجمدت الصدفة بعد الدخول، عطّل الإضافات من طرفية TTY:

~~~shell
gnome-extensions disable extension-id
~~~

## إدارة الإضافات

~~~shell
gnome-extensions list
gnome-extensions enable extension-id
gnome-extensions disable extension-id
gnome-extensions info extension-id
~~~

**Extension Manager** و **GNOME Tweaks** يوفران واجهة رسومية للعمليات نفسها.
