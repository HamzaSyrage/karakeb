---
title: "ذاكرة GNOME Software"
description: "أوقف GNOME Software عن العمل في الخلفية وأكل الذاكرة."
order: 5
---

قد يبقي GNOME Software خدمة خلفية حية للتحديثات والبيانات الوصفية. على أجهزة بذاكرة قليلة يظهر ذلك بمئات الميغابايت ونشاط قرص عند الخمول.

## أوقف التحديثات الخلفية

~~~shell
gsettings set org.gnome.software download-updates false
~~~

## عطّل البدء التلقائي

~~~shell
mkdir -p ~/.config/autostart
cp /etc/xdg/autostart/gnome-software-service.desktop ~/.config/autostart/
~~~

حرّر النسخة وأضف:

~~~ini
X-GNOME-Autostart-enabled=false
~~~

## أوقف العملية الحالية

~~~shell
killall gnome-software
gnome-software --quit
~~~

## عطّل خدمة D-Bus

~~~shell
sudo mv /usr/share/dbus-1/services/org.gnome.Software.service \
  /usr/share/dbus-1/services/org.gnome.Software.service_disabled
~~~

قد يوقف هذا إشعارات التحديث. أبقِ طريقة للتحديث: `sudo dnf upgrade` أو مدير حزمك.

## أزله كلياً

~~~shell
sudo dnf remove gnome-software
~~~

افعل هذا فقط إن كنت لا تستخدم مركز البرامج الرسومي. يمكن إدارة تطبيقات Flatpak بأمر `flatpak`.

## افحص النتيجة

~~~shell
ps aux | grep gnome-software
free -h
~~~

إذا بقيت الذاكرة مرتفعة، ابحث عن مشتبهين آخرين: `gnome-shell` أو متصفح أو مفهرس tracker.
