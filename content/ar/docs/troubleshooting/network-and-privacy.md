---
title: "الشبكة والخصوصية"
description: "ثبّت Cloudflare WARP على فيدورا وغيّر عنوان MAC أو عشوّنه."
order: 4
---

طلبان شائعان: توجيه الحركة عبر Cloudflare WARP، ومنع شبكة من تتبع الجهاز بعنوان MAC.

## Cloudflare WARP على فيدورا

أضف المستودع:

~~~shell
sudo tee /etc/yum.repos.d/cloudflare-warp.repo <<'EOF'
[cloudflare-warp]
name=Cloudflare WARP Client
baseurl=https://pkg.cloudflareclient.com/rpm
enabled=1
gpgcheck=1
gpgkey=https://pkg.cloudflareclient.com/pubkey.gpg
EOF
~~~

ثم ثبّته وشغّله:

~~~shell
sudo dnf update
sudo dnf install cloudflare-warp
warp-cli registration new
warp-cli connect
warp-cli status
~~~

يغيّر WARP نظام DNS والتوجيه. إذا صارت خدمة محلية غير قابلة للوصول، افحص `warp-cli status` قبل تشخيص الخدمة.

## تغيير عنوان MAC أو عشوّنته

يستطيع NetworkManager نسخ MAC جهاز آخر أو عشوّنته.

### نسخ MAC

افتح **الإعدادات ← Wi-Fi**، اختر الشبكة، افتح إعداداتها، واضبط **Cloned MAC address**. أعد الاتصال. استخدم هذا لعبور بوابة أو قائمة سماح، ثم استعد عنوانك الأصلي. لا تشغّل جهازين بعنوان MAC نفسه على شبكة واحدة.

### عشوّنة عند كل اتصال

~~~shell
sudo nano /etc/NetworkManager/conf.d/00-macrandomize.conf
~~~

~~~ini
[device]
wifi.scan-rand-mac-address=yes

[connection]
wifi.cloned-mac-address=random
ethernet.cloned-mac-address=random
connection.stable-id=${CONNECTION}/${BOOT}
~~~

~~~shell
sudo systemctl restart NetworkManager
~~~

استخدم `stable` بدل `random` إذا توقع الشبكة العنوان نفسه كل مرة.

### شبكة واحدة فقط

~~~shell
nmcli connection modify "MyHomeNetwork" 802-11-wireless.cloned-mac-address random
nmcli connection down "MyHomeNetwork"
nmcli connection up "MyHomeNetwork"
~~~

افحص النتيجة بـ `ip link show wlp1s0` مع استبدال اسم الواجهة.

## الأخلاق والقانون

تغيير MAC والشبكات الافتراضية أدوات خصوصية مشروعة، لكن استخدامها للتهرب من حظر أو فاتورة أو تحكم وصول قد يخالف شروط الشبكة أو القانون المحلي. أنت مسؤول عن استخدامك.
