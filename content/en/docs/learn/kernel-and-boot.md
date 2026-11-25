---
title: "Kernel and boot"
description: "Kernel modules, initramfs, boot loaders and reading boot logs."
order: 5
---

The kernel is the first real program that runs. Everything else depends on it.

## What the kernel does

- Loads drivers and detects hardware.
- Manages memory and CPU time between processes.
- Provides filesystems, networking and device interfaces.
- Enforces permissions between processes and users.

Drivers are usually **kernel modules**. List them with `lsmod`, inspect one with `modinfo name`, load one with `sudo modprobe name`.

## The boot chain

1. **Firmware** selects a boot entry (UEFI) or reads the first sector (BIOS).
2. **Boot loader** - GRUB, systemd-boot or rEFInd - loads the kernel and initramfs.
3. **initramfs** is a small temporary filesystem with the modules needed to find the real root.
4. **init system** - usually systemd - mounts the rest and starts services.

If the kernel cannot find the root filesystem, the boot drops to an emergency shell. That usually means a missing storage driver in initramfs, a wrong root UUID, or a damaged `fstab`.

## Updating the boot configuration

~~~shell
# Fedora / Arch
sudo grub-mkconfig -o /boot/grub/grub.cfg

# Debian / Ubuntu
sudo update-grub

# rebuild initramfs
sudo dracut --force        # Fedora
sudo mkinitcpio -P         # Arch
sudo update-initramfs -u   # Debian / Ubuntu
~~~

Only run these after changing kernels or boot files. Keep at least one older kernel installed.

## Logs

~~~shell
journalctl -b          # this boot
journalctl -b -1       # previous boot
journalctl -k          # kernel messages
journalctl -p err -b   # errors this boot
dmesg                  # kernel ring buffer
~~~

When a boot problem appears, note the first error, not the last. The first failure usually causes the rest.

## Secure Boot and signed modules

Some distributions sign kernel modules for Secure Boot. Third-party modules, such as some NVIDIA or VirtualBox drivers, may need to be signed or Secure Boot disabled. Prefer the distribution's packaged driver; it handles signing for you.
