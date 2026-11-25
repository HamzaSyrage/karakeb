---
title: "أوامر تستخدمها كل يوم"
description: "الملفات والصلاحيات والحزم والأوامر التي تغطي معظم العمل."
order: 3
---

لا تحتاج مئات الأوامر. مجموعة صغيرة متعلَّمة جيداً تغطي معظم الأشياء.

## التنقل والنظر

~~~shell
pwd              # أين أنا
ls -la           # اسرد مع الملفات المخفية
cd /path/to/dir  # غيّر المجلد
cd -             # ارجع للمجلد السابق
tree -L 2        # شجرة المجلدات، مستويان
~~~

## التعامل مع الملفات

~~~shell
cp source target
mv old new
rm file
mkdir -p a/b/c
touch file
cat file
less file        # تنقّل، وابحث بـ /
head -n 20 file
tail -f log      # تابع سجلاً متنامياً
find . -name "*.conf"
grep -r "text" .
~~~

## الصلاحيات

~~~shell
ls -l file        # المالك، المجموعة، النمط
chmod +x script   # اجعله قابلاً للتنفيذ
chmod 644 file    # rw-r--r--
chown user:group file
~~~

اقرأ النمط كثلاث مجموعات: المالك، المجموعة، الآخرون. `r` تساوي 4، `w` تساوي 2، `x` تساوي 1. `chmod 755` تعني `rwxr-xr-x`.

## الحزم

~~~shell
# فيدورا
sudo dnf install package
sudo dnf remove package
sudo dnf search word
sudo dnf upgrade

# دبيان / أوبونتو
sudo apt install package
sudo apt remove package
sudo apt search word
sudo apt update && sudo apt upgrade

# آرتش
sudo pacman -S package
sudo pacman -R package
sudo pacman -Ss word
sudo pacman -Syu
~~~

## الخدمات والسجلات

~~~shell
systemctl status service
sudo systemctl start service
sudo systemctl enable --now service
journalctl -b            # هذا الإقلاع
journalctl -u service    # خدمة واحدة
journalctl -p err        # الأخطاء فقط
~~~

## المساعدة

~~~shell
command --help
man command
tldr command    # أمثلة قصيرة إن كانت مثبتة
~~~

إذا كان الأمر مدمّراً، توقف واقرأ دليله أولاً. `rm` و `dd` و `mkfs` وأدوات الأقسام لا تسأل مرتين.
