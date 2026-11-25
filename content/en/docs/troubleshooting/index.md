---
title: "Troubleshooting"
description: "Fixes for problems that actually happened, with the reasoning kept."
order: 1
---

Each page describes a real failure, what caused it and how to fix it. Change commands to match your distribution and your device names.

## Pages

- [Codecs and playback](/docs/troubleshooting/codecs) — H.265, H.264 and missing codecs in VLC or GStreamer.
- [Boot and GRUB](/docs/troubleshooting/boot-and-grub) — time drift, lost EFI entries and GRUB repair.
- [Manual install](/docs/troubleshooting/manual-install) — install an app that has no package.
- [Network and privacy](/docs/troubleshooting/network-and-privacy) — Cloudflare WARP and MAC spoofing.
- [GNOME Software memory](/docs/troubleshooting/gnome-software-memory) — stop the background updater from eating RAM.
- [Wi-Fi hotspot](/docs/troubleshooting/hotspot) — share a connection from the laptop.
- [Fedora setup script](/docs/troubleshooting/fedora-setup) — reproduce a working package set on a fresh install.

## First steps for any problem

1. Read the exact error. The first line is usually the useful one.
2. Check the logs: `journalctl -b -p err` and `journalctl -xe`.
3. Search the error text with your distribution and version.
4. Change one thing, then test. Write down what you changed.
5. If you are about to touch boot or partitions, take a backup first.
