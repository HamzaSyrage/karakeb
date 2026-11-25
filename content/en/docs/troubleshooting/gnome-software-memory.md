---
title: "GNOME Software memory"
description: "Stop GNOME Software from running in the background and consuming memory."
order: 5
---

GNOME Software can keep a background service alive for updates and metadata. On machines with little RAM this shows up as hundreds of megabytes and disk activity at idle.

## Stop background updates

~~~shell
gsettings set org.gnome.software download-updates false
~~~

## Disable autostart

~~~shell
mkdir -p ~/.config/autostart
cp /etc/xdg/autostart/gnome-software-service.desktop ~/.config/autostart/
~~~

Edit the copy and add:

~~~ini
X-GNOME-Autostart-enabled=false
~~~

## Stop the current process

~~~shell
killall gnome-software
gnome-software --quit
~~~

## Disable the D-Bus service

~~~shell
sudo mv /usr/share/dbus-1/services/org.gnome.Software.service \
  /usr/share/dbus-1/services/org.gnome.Software.service_disabled
~~~

This can stop update notifications. Keep a way to run updates: `sudo dnf upgrade` or your package manager.

## Remove it entirely

~~~shell
sudo dnf remove gnome-software
~~~

Only do this if you do not use the graphical software centre. Flatpak apps can still be managed with the `flatpak` command.

## Check the result

~~~shell
ps aux | grep gnome-software
free -h
~~~

If memory is still high, look for other suspects: `gnome-shell`, a browser, or a tracker indexer.
