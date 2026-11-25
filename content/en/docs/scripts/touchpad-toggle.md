---
title: "Toggle the touchpad"
description: "A GNOME script that disables and re-enables the touchpad from a keyboard shortcut."
order: 1
---

Laptops with a sensitive touchpad are easier to use when you can switch it off instantly. This script reads the current GNOME setting and flips it.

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

## Install it

~~~shell
mkdir -p ~/.local/bin
nano ~/.local/bin/touchpad-toggle
chmod +x ~/.local/bin/touchpad-toggle
~~~

Bind it in **Settings → Keyboard → Custom Shortcuts** to something you can reach with one hand, for example `Super+T`.

## Notes

- The script uses `gsettings`, so it is for GNOME. On KDE, use the touchpad panel or `input-remapper`.
- If `notify-send` is missing, install `libnotify` from your distribution.
- To check the value yourself: `gsettings get org.gnome.desktop.peripherals.touchpad send-events`.
