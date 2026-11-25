---
title: "Gaming and hardware tools"
description: "Wine, game launchers and vendor utilities for laptops and peripherals."
order: 4
---

Linux gaming is mostly Wine plus a launcher plus a Proton version. The tools below make that stack manageable.

## Wine

Wine runs Windows programs without a Windows licence. It is a compatibility layer, not an emulator.

~~~shell
sudo dnf install wine
wine --version
winecfg
~~~

Use a separate prefix per application when versions conflict. `WINEPREFIX=~/.wine-app wine app.exe` keeps settings isolated.

## Launchers

- **Lutris** — a general launcher with community install scripts for many games and emulators.
- **Heroic Games Launcher** — Epic, GOG and Amazon Games in one app, with Wine and Proton management.
- **Steam** — Proton is built in; enable it in Steam Play settings.

## Weylus

Turns a phone or tablet into a drawing tablet or a second screen over the network.

~~~shell
git clone https://github.com/H-M-H/Weylus
~~~

Build and run it from its repository. Keep it on a trusted local network.

## ASUS laptops

For ASUS notebooks, the community packages `asusctl`, `supergfxctl` and the ROG control centre.

~~~shell
sudo dnf copr enable lukenukem/asus-linux
sudo dnf install asusctl supergfxctl rog-control-center
sudo mkdir -p /etc/asusd
sudo systemctl enable --now asusd.service
sudo systemctl enable --now supergfxd.service
~~~

These control fan curves, keyboard lighting and graphics switching. Read the project documentation before changing GPU mode.

## Input remapping

**Input Remapper** maps extra mouse and keyboard buttons to actions.

~~~shell
sudo dnf install input-remapper
~~~

It is useful for peripherals whose vendor software is Windows-only.

## Photoshop and Office

Photoshop and Microsoft Office can run through Wine, but the setup is fragile and licence-dependent. Prefer native tools (GIMP, Krita, ONLYOFFICE) unless you specifically need the Adobe or Microsoft file formats.
