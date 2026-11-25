---
title: "Choosing a distribution"
description: "Fixed-release and rolling distributions, and the main families."
order: 2
---

Every distribution is Linux plus choices: package manager, release model, defaults and support policy. The right choice is the one whose choices you are willing to live with.

## Release models

- **Fixed release** - a new major version every 6–12 months, with security updates in between. Predictable, good for work machines. Examples: Fedora, Ubuntu, Debian stable, Linux Mint.
- **Rolling release** - packages move continuously. Newer software, but you update more often and occasionally fix breakage. Examples: Arch, openSUSE Tumbleweed, EndeavourOS.
- **Immutable / image based** - the system is replaced atomically, and apps live in containers or Flatpaks. Robust updates, different habits. Examples: Fedora Silverblue, openSUSE Aeon.

## The main families

| Family | Package manager | Feel |
| --- | --- | --- |
| Fedora | `dnf` | recent software, GNOME-first, good defaults |
| Debian / Ubuntu / Mint | `apt` | huge ecosystem, long support, stable |
| Arch | `pacman` | minimal, rolling, do-it-yourself |
| openSUSE | `zypper` | polished tools, strong snapshots |
| NixOS | `nix` | declarative whole-system configuration |

## A practical recommendation

- First Linux machine, NVIDIA laptop: **Linux Mint** or **Fedora Workstation**.
- Recent hardware and GNOME: **Fedora Workstation**.
- Old laptop: **Linux Mint XFCE** or **Debian with XFCE**.
- You want to learn the system deeply: **Arch** in a virtual machine first.
- You want reproducible servers: **NixOS** or **Fedora Silverblue**.

## Before installing

Check the distribution's hardware support notes for your Wi-Fi and GPU. Download the ISO from the official site and verify its checksum. Write it to a USB stick with a tool that reports errors, and boot the live session before touching the disk.
