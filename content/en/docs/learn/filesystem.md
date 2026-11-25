---
title: "The filesystem"
description: "What each top-level directory is for, and how disks are mounted."
order: 4
---

Linux uses one tree. Disks and partitions are mounted somewhere inside it; there are no drive letters.

## The important directories

| Path | What lives there |
| --- | --- |
| `/` | root of everything |
| `/home` | user files and settings |
| `/etc` | system configuration |
| `/var` | logs, caches, databases that change |
| `/usr` | installed programs and shared data |
| `/opt` | optional third-party software |
| `/boot` | kernel, initramfs, boot loader files |
| `/dev` | device files |
| `/proc`, `/sys` | kernel interfaces |
| `/tmp` | temporary files, cleared on reboot |
| `/mnt`, `/media` | manual and removable mounts |

Your personal configuration usually lives in hidden files under `/home/you`: `.config`, `.local`, `.bashrc`, `.ssh`.

## Mounts

~~~shell
lsblk                 # block devices and mount points
df -h                 # usage per mounted filesystem
findmnt               # current mounts
mount /dev/sdb1 /mnt  # mount manually
umount /mnt           # unmount
~~~

Permanent mounts are declared in `/etc/fstab`. A wrong line there can stop the boot. Test with `sudo mount -a` before rebooting.

## Ownership and the home directory

A common mistake after copying files as root is that they end up owned by root. Fix the ownership:

~~~shell
sudo chown -R "$USER":"$USER" ~/folder
~~~

## Where to put your own things

- Documents, projects, notes: `/home/you`.
- A program you compiled yourself: `/usr/local` or `/opt`.
- A service you wrote: a unit file under `/etc/systemd/system`.
- Temporary experiments: `/tmp` or a virtual machine.

Back up `/home` and a list of installed packages before a reinstall. Configuration in `/etc` is often worth copying too.
