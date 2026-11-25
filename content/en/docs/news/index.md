---
title: "News notes"
description: "A dated digest of news the community found worth keeping."
order: 1
---

> [!WARNING]
> Some items below mention cracks, activation tools and repacks. They are archived community notes about what happened, not instructions. Prefer official sources and legal software. Dates are when the note was written, not when the software shipped.

The chat moves fast. This page keeps only items with a lasting consequence: a broken update, a security problem, a new distribution, or a change in how games run.

## 2026-02 - Windows update breaks games

Windows 11 update KB5074109 caused frame drops, tearing and artifacting on some gaming systems. NVIDIA recommended uninstalling it. If you dual boot and saw the problem after that update, roll it back and pause updates until a fix ships.

## 2026-06 - AUR malware

A set of AUR packages was compromised. Anyone using the AUR who updated one of the listed packages in the previous week was advised to remove it and check for persistence. The list was still being updated when the note was written. The lesson: read AUR PKGBUILDs, and do not run an AUR helper blindly.

## 2026-06 - Azure Linux 4.0

Microsoft released Azure Linux 4.0, a Fedora-based, RPM distribution for cloud and AI workloads. It has no desktop environment and is not a replacement for a desktop Linux. It can be tried through WSL, a local VM or Azure.

## 2026-07 - Denuvo and Linux

A crack for a Denuvo-protected game shipped a Linux build that runs at ring 3 instead of requiring kernel-level access. The community discussion focused on the security trade-off: a user-mode crack is safer than a hypervisor crack, but it still requires a custom Proton build and, on some CPUs, disabling UMIP. This is archived piracy discussion, not a recommendation.

## 2026-07 - Hypervisor cracks and VMs

Hypervisor-based cracks cannot run under Wine because they need to sit above the Windows kernel. The workable route is a Windows VM with GPU passthrough, at a 5-10% performance cost. The same notes apply: archived, legally risky, not maintained.

## How to read old news

A dated note is a snapshot. Check the current state of the project or update before acting. A fix that worked in June may be unnecessary or harmful in November.
