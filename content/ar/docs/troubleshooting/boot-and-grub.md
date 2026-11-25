---
title: "الإقلاع و GRUB"
description: "أصلح انحراف الوقت بين ويندوز ولينكس، واستعد مدخل EFI مفقوداً، وأصلح GRUB."
order: 2
---

مشاكل الإقلاع المزدوج تقع عادةً في ثلاث مجموعات: الساعة، ومدخلات EFI، وإعداد GRUB.

## ويندوز ولينكس يختلفان على الوقت

يخزّن لينكس وقت العَتاد بتوقيت UTC. ويخزّن ويندوز الوقت المحلي افتراضياً. اجعل ويندوز يستخدم UTC:

~~~text
reg add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f
~~~

شغّله في PowerShell كمسؤول ثم أعد الإقلاع. البديل أن يجعل لينكس يستخدم الوقت المحلي، لكن UTC افتراض أفضل.

## اختفى مدخل GRUB بعد تثبيت ويندوز

ويندوز يكتب فوق ترتيب إقلاع EFI لكنه يترك ملفات لينكس سليمة عادةً. أضف المدخل من إعدادات البرنامج الثابت:

1. افتح إعدادات BIOS/UEFI.
2. ابحث عن مدخلات الإقلاع.
3. أضف مدخلاً جديداً وسمّه.
4. وجّهه إلى قسم EFI واختر `\EFI\fedora\grubx64.efi` (أو مسار توزيعتك).
5. انقله إلى أعلى ترتيب الإقلاع.

إذا وُجد المدخل لكن GRUB لا يسرد ويندوز، أعد توليد الإعداد:

~~~shell
sudo grub-mkconfig -o /boot/grub/grub.cfg   # فيدورا / آرتش
sudo update-grub                             # دبيان / أوبونتو
~~~

## انسخ قسم EFI قبل الإقلاع المزدوج

~~~shell
sudo dd if=/dev/sda1 of=~/efi_backup.img bs=4M status=progress
~~~

استبدل `/dev/sda1` بقسم EFI لديك، تجده بـ `lsblk` أو GParted. لاستعادة الملفات لاحقاً:

~~~shell
sudo cp -r ~/efi_backup/* /mnt/boot/efi/
~~~

## إنقاذ GRUB

إذا هبط الجهاز إلى `grub>`، أقلع من USB حيّ، وركّب قسمي الجذر و EFI، وادخل chroot، وأعد تثبيت GRUB:

~~~shell
sudo mount /dev/sda2 /mnt
sudo mount /dev/sda1 /mnt/boot/efi
sudo arch-chroot /mnt          # آرتش
sudo chroot /mnt /bin/bash     # أخرى
grub-install --target=x86_64-efi --efi-directory=/boot/efi --bootloader-id=fedora
grub-mkconfig -o /boot/grub/grub.cfg
~~~

عدّل أسماء الأجهزة. جهاز خاطئ هنا قد يتلف بيانات، لذا تأكد بـ `lsblk` أولاً.
