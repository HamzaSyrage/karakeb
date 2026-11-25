---
title: "Boot and GRUB"
description: "Fix time drift between Windows and Linux, restore a lost EFI entry and repair GRUB."
order: 2
---

Dual boot problems usually fall into three groups: clock, EFI entries and GRUB configuration.

## Windows and Linux disagree about the time

Linux stores hardware time in UTC. Windows stores local time by default. Fix Windows to use UTC:

~~~text
reg add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f
~~~

Run that in PowerShell as administrator, then reboot. The alternative is to make Linux use local time, but UTC is the better default.

## GRUB entry disappeared after installing Windows

Windows overwrites the EFI boot order but usually leaves the Linux files intact. Add the entry from the firmware setup:

1. Open the BIOS/UEFI settings.
2. Find the boot entries.
3. Add a new entry and name it.
4. Point it at the EFI partition and choose `\EFI\fedora\grubx64.efi` (or your distribution's path).
5. Move it to the top of the boot order.

If the entry exists but GRUB does not list Windows, regenerate the configuration:

~~~shell
sudo grub-mkconfig -o /boot/grub/grub.cfg   # Fedora / Arch
sudo update-grub                             # Debian / Ubuntu
~~~

## Back up the EFI partition before dual boot

~~~shell
sudo dd if=/dev/sda1 of=~/efi_backup.img bs=4M status=progress
~~~

Replace `/dev/sda1` with your EFI partition, found with `lsblk` or GParted. To restore files later:

~~~shell
sudo cp -r ~/efi_backup/* /mnt/boot/efi/
~~~

## GRUB rescue

If the machine drops to `grub>`, boot a live USB, mount the root and EFI partitions, chroot, and reinstall GRUB:

~~~shell
sudo mount /dev/sda2 /mnt
sudo mount /dev/sda1 /mnt/boot/efi
sudo arch-chroot /mnt          # Arch
sudo chroot /mnt /bin/bash     # others
grub-install --target=x86_64-efi --efi-directory=/boot/efi --bootloader-id=fedora
grub-mkconfig -o /boot/grub/grub.cfg
~~~

Adjust device names. A wrong device here can destroy data, so confirm with `lsblk` first.
