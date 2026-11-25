---
title: "Install and recover"
description: "Dual boot, EFI boot repair and a recovery USB that fixes most boot problems."
order: 1
---

Installation is mostly preparation. The installers are good; the damage usually comes from changing partitions or boot order without a backup.

## Before installing

1. Back up your files. A full disk image is better if you can afford the space.
2. Note the current boot order and the EFI partition.
3. Download the ISO from the official site and verify its checksum.
4. Write it to a USB stick and boot the live session.
5. Test Wi-Fi, sound, suspend and the GPU before installing.

## Dual boot with Windows

- Install Windows first if you need it; its boot loader overwrites the EFI entry.
- Shrink the Windows partition from Windows' disk management, not from the Linux installer.
- Leave the Windows EFI partition in place. Share it; do not format it.
- Install Linux, then update GRUB so both systems appear.
- Disable Windows Fast Startup and hibernation, or the shared filesystem may be left dirty.

## Boot repair

The **Boot Repair Disk** repairs EFI entries for Windows and Linux distributions:

- Download: [SourceForge boot-repair-cd](https://sourceforge.net/projects/boot-repair-cd/files/)

Boot it from a USB, choose the recommended repair, and read the report before applying. It can reinstall GRUB and recreate missing EFI entries, but it cannot recover a deleted Linux partition.

## Recovery checklist

- `lsblk` to identify disks and partitions.
- `efibootmgr -v` to list EFI entries.
- `blkid` to find UUIDs.
- A live USB with the same distribution family.
- A written note of the commands you ran.

## After install

~~~shell
sudo dnf upgrade --refresh   # Fedora
sudo apt update && sudo apt upgrade  # Debian / Ubuntu
~~~

Install updates, set up backups, and keep the live USB for a month. Most post-install surprises appear in that window.
