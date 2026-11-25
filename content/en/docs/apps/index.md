---
title: "Apps"
description: "Desktop apps, command-line tools and clients the community uses."
order: 1
---

This is a working list, not a ranking. Every entry earns its place by doing one job well on Linux.

## Pages

- [GUI apps](/docs/apps/gui-apps) — desktop programs for files, images, video, office and system settings.
- [CLI tools](/docs/apps/cli-tools) — small terminal tools worth learning.
- [Communication](/docs/apps/communication) — messaging clients and all-in-one apps.
- [Gaming and hardware](/docs/apps/gaming-and-hardware) — Wine, launchers and vendor tools.

## Installing

Prefer the distribution package, then Flatpak, then the project's official release. Distribution packages update with the system and are easier to remove.

~~~shell
# Fedora
sudo dnf install package

# Flatpak
flatpak install flathub app.id
~~~

If an app is not packaged, read [manual install](/docs/troubleshooting/manual-install).
