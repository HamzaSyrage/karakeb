---
title: "Fedora setup script"
description: "A repeatable way to rebuild a working Fedora package set on a fresh install."
order: 7
---

A reinstall is faster when your package list lives in a script. This pattern keeps the list readable and re-runnable.

## The shape of the script

~~~bash
#!/usr/bin/env bash
set -euo pipefail

packages=(
  # desktop
  gnome-tweaks
  gnome-extensions-app
  # media
  ffmpeg
  gstreamer1-plugins-good
  # tools
  htop
  btop
  git
  curl
)

sudo dnf install -y "${packages[@]}"
~~~

## Third-party repositories

Keep repository setup separate from packages and make it idempotent:

~~~bash
sudo dnf install -y \
  "https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm" \
  "https://mirrors.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-$(rpm -E %fedora).noarch.rpm"
~~~

For Docker:

~~~bash
sudo dnf-3 config-manager --add-repo https://download.docker.com/linux/fedora/docker-ce.repo
~~~

## Flatpaks

~~~bash
flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
flatpak install -y flathub com.rtosta.zapzap org.ferdium.Ferdium
~~~

## Rules that keep it safe

- Run it as your user, not root. The script calls `sudo` where needed.
- Test on a virtual machine before a real reinstall.
- Keep the package list in version control.
- Never pipe a remote script straight into a shell. Download it, read it, then run it.
- Record manual steps that are not packages: fonts in `~/.fonts`, `.desktop` files, dotfiles.

## After the script

Log out and back in, then check:

~~~shell
systemctl --failed
journalctl -b -p err
flatpak list
~~~

A setup script is documentation that executes. Keep it honest and small.
