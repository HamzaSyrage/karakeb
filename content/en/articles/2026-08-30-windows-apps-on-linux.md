---
title: "Windows apps on Linux"
description: "Wine, virtual machines and the practical trade-offs between them."
date: 2026-08-30
tags: ["wine", "virtualization"]
---

There are three ways to run a Windows program on Linux: a native replacement, Wine, or a Windows virtual machine. Each solves a different problem.

## Native replacement

For most work, a native app is better: faster, updates with the system, no licence questions. GIMP or Krita for images, ONLYOFFICE or LibreOffice for documents, Darktable for raw photos. The exception is a file format or plugin that only Adobe or Microsoft implements.

## Wine

Wine implements Windows system calls in user space. It is not an emulator, so performance can be close to native. The hard parts are installers, DRM and anti-cheat.

Useful tools:

- **Bottles** - manages Wine prefixes per app.
- **Lutris** - game and app install scripts.
- **winetricks** - installs common Windows components.
- **protontricks** - the same for Steam Proton prefixes.

A separate prefix per application keeps a broken install from poisoning the rest.

## Virtual machines

A Windows VM is the most compatible option and the most expensive. With KVM/QEMU and GPU passthrough, a VM can run games and creative apps at near-native speed, at a 5-10% cost and with a second GPU or a supported single-GPU setup.

**WinApps** and **WinBoat** make the integration nicer: Windows applications appear in the Linux application menu, with shared folders and clipboard. Under the hood, Windows still runs in a VM.

## Choosing

| Need | Best option |
| --- | --- |
| Office documents | ONLYOFFICE or LibreOffice |
| Photo editing | GIMP, Krita, Darktable |
| One Windows-only utility | Wine prefix or Bottles |
| Adobe Creative Suite | Windows VM with GPU passthrough |
| Competitive game with anti-cheat | Windows, or do not play it on Linux |

## Security

A Wine prefix runs with your user permissions. Treat a Windows program in Wine as you would any program you download. A VM is isolated until you enable shared folders; then it is only as isolated as the share.

Do not download "preconfigured" Windows images from strangers. Install Windows from official media.
