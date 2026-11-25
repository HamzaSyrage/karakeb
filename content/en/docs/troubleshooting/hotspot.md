---
title: "Wi-Fi hotspot"
description: "Share a laptop's connection over Wi-Fi with create_ap or a GNOME extension."
order: 6
---

GNOME's built-in hotspot is simple but limited. When you need a specific interface, band or password, `create_ap` is the reliable tool.

## Install create_ap

~~~shell
git clone https://github.com/MaouNour/Hotspot-Access-point-On-Linux.git ~/create_ap
cd ~/create_ap
sudo make install
~~~

The fork fixes several issues in the original script. Dependencies on Fedora:

~~~shell
sudo dnf install bash util-linux procps-ng hostapd iproute iw haveged dnsmasq iptables qrencode
~~~

## Start a hotspot

~~~shell
sudo create_ap wlo1 wlo1 nour nour1234
~~~

The first interface is the one connected to the internet; the second is the one broadcasting. Using the same interface for both works on many cards. Replace the SSID and password.

## GNOME extension

A top-bar toggle is available at [hotspot-gnome-extension](https://github.com/MaouNour/hotspot-gnome-extension).

~~~shell
git clone https://github.com/MaouNour/hotspot-gnome-extension.git \
  ~/.local/share/gnome-shell/extensions/hotspot-toggle@maounour
cd ~/.local/share/gnome-shell/extensions/hotspot-toggle@maounour
sudo ./install-helper.sh
glib-compile-schemas schemas/
gnome-extensions enable hotspot-toggle@maounour
~~~

Log out and back in after installing.

## Troubleshooting

- **No internet on clients**: check that IP forwarding is enabled and that the firewall allows the hotspot subnet.
- **Interface busy**: disconnect from the Wi-Fi network first if you are using the same card for uplink and hotspot.
- **Regulatory errors**: set the country code in `/etc/wpa_supplicant/wpa_supplicant.conf` or NetworkManager.
