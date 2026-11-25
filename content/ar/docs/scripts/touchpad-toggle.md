---
title: "تبديل لوحة اللمس"
description: "سكربت جنوم يعطّل لوحة اللمس ويعيد تشغيلها من اختصار لوحة مفاتيح."
order: 1
---

الحواسيب المحمولة ذات لوحة اللمس الحساسة أسهل استخداماً حين تستطيع إطفاءها فوراً. هذا السكربت يقرأ إعداد جنوم الحالي ويقلبه.

~~~bash
#!/usr/bin/env bash

key="org.gnome.desktop.peripherals.touchpad"
setting="send-events"
current_state=$(gsettings get "$key" "$setting")

case "$current_state" in
    "'enabled'")
        gsettings set "$key" "$setting" "disabled"
        notify-send -i input-touchpad-symbolic "Touchpad" "Touchpad disabled"
        ;;
    "'disabled'" | "'disabled-on-external-mouse'")
        gsettings set "$key" "$setting" "enabled"
        notify-send -i input-touchpad-symbolic "Touchpad" "Touchpad enabled"
        ;;
    *)
        notify-send -u critical "Touchpad Toggle Error" "Unknown state: $current_state"
        echo "Unknown state: $current_state"
        exit 1
        ;;
esac
~~~

## تثبيته

~~~shell
mkdir -p ~/.local/bin
nano ~/.local/bin/touchpad-toggle
chmod +x ~/.local/bin/touchpad-toggle
~~~

اربطه في **الإعدادات ← لوحة المفاتيح ← اختصارات مخصصة** بشيء تصل إليه بيد واحدة، مثل `Super+T`.

## ملاحظات

- يستخدم السكربت `gsettings`، لذا هو لجنوم. على KDE استخدم لوحة لوحة اللمس أو `input-remapper`.
- إذا كان `notify-send` ناقصاً، ثبّت `libnotify` من توزيعتك.
- لفحص القيمة بنفسك: `gsettings get org.gnome.desktop.peripherals.touchpad send-events`.
