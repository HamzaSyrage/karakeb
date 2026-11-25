---
title: "نقطة اتصال Wi-Fi"
description: "شارك اتصال الحاسوب المحمول عبر Wi-Fi بـ create_ap أو إضافة جنوم."
order: 6
---

نقطة الاتصال المدمجة في جنوم بسيطة لكنها محدودة. حين تحتاج واجهة أو نطاقاً أو كلمة مرور محددة، `create_ap` الأداة الموثوقة.

## تثبيت create_ap

~~~shell
git clone https://github.com/MaouNour/Hotspot-Access-point-On-Linux.git ~/create_ap
cd ~/create_ap
sudo make install
~~~

النسخة المتفرعة تصلح مشاكل عدة في السكربت الأصلي. الاعتماديات على فيدورا:

~~~shell
sudo dnf install bash util-linux procps-ng hostapd iproute iw haveged dnsmasq iptables qrencode
~~~

## تشغيل نقطة اتصال

~~~shell
sudo create_ap wlo1 wlo1 nour nour1234
~~~

الواجهة الأولى الموصولة بالإنترنت؛ الثانية هي الباثّة. استخدام الواجهة نفسها للاثنتين يعمل على كروت كثيرة. استبدل اسم الشبكة وكلمة المرور.

## إضافة جنوم

مفتاح في الشريط العلوي متاح في [hotspot-gnome-extension](https://github.com/MaouNour/hotspot-gnome-extension).

~~~shell
git clone https://github.com/MaouNour/hotspot-gnome-extension.git \
  ~/.local/share/gnome-shell/extensions/hotspot-toggle@maounour
cd ~/.local/share/gnome-shell/extensions/hotspot-toggle@maounour
sudo ./install-helper.sh
glib-compile-schemas schemas/
gnome-extensions enable hotspot-toggle@maounour
~~~

اخرج من الجلسة وادخل بعد التثبيت.

## حل المشاكل

- **لا إنترنت على العملاء**: تأكد من تفعيل تمرير IP ومن سماح الجدار الناري لشبكة نقطة الاتصال.
- **الواجهة مشغولة**: افصل عن شبكة Wi-Fi أولاً إذا كنت تستخدم الكرت نفسه للرفع والبث.
- **أخطاء تنظيمية**: اضبط رمز البلد في `/etc/wpa_supplicant/wpa_supplicant.conf` أو NetworkManager.
