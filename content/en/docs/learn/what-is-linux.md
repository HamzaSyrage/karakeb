---
title: "What Linux is"
description: "The kernel, the distribution and user space, and how they fit together."
order: 1
---

Linux is a kernel: the part of the system that talks to hardware, manages memory, schedules processes and provides the interfaces other programs build on. People say "Linux" for the whole operating system, but a usable system is the kernel plus a large set of tools.

## The three layers

- **Kernel** - drivers, memory, CPU scheduling, filesystems, networking.
- **User space** - the shell, desktop, services and applications.
- **Distribution** - the project that packages the kernel, tools and installer together and maintains them.

A distribution decides which package manager you use, how often software updates, and what the default desktop looks like. The kernel underneath is the same family everywhere.

## What happens at boot

1. Firmware (UEFI or BIOS) runs the boot loader.
2. The boot loader loads the kernel and an initial RAM filesystem.
3. The kernel mounts the real root filesystem and starts the init system.
4. The init system starts services and the login screen.

On most modern distributions the init system is systemd. That is why `systemctl` appears in almost every guide.

## Why people use it

- It runs on old and new hardware, servers, phones and single-board computers.
- The source is open, so behaviour can be inspected and changed.
- Package managers install and update software from signed repositories.
- The same shell skills work across distributions and servers.

## First safe commands

~~~shell
uname -a          # kernel version
cat /etc/os-release  # distribution name and version
whoami            # current user
pwd               # current directory
df -h             # disk usage
free -h           # memory usage
~~~

These only read information. Nothing is changed.
