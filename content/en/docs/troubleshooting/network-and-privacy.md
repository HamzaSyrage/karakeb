---
title: "Network and privacy"
description: "Install Cloudflare WARP on Fedora and change or randomize your MAC address."
order: 4
---

Two common requests: route traffic through Cloudflare WARP, and stop a network from tracking the device by its MAC address.

## Cloudflare WARP on Fedora

Add the repository:

~~~shell
sudo tee /etc/yum.repos.d/cloudflare-warp.repo <<'EOF'
[cloudflare-warp]
name=Cloudflare WARP Client
baseurl=https://pkg.cloudflareclient.com/rpm
enabled=1
gpgcheck=1
gpgkey=https://pkg.cloudflareclient.com/pubkey.gpg
EOF
~~~

Then install and start it:

~~~shell
sudo dnf update
sudo dnf install cloudflare-warp
warp-cli registration new
warp-cli connect
warp-cli status
~~~

WARP changes DNS and routing. If a local service becomes unreachable, check `warp-cli status` before debugging the service.

## Change or randomize the MAC address

NetworkManager can clone another device's MAC address or randomize it.

### Clone a MAC

Open **Settings → Wi-Fi**, select the network, open its settings, and set **Cloned MAC address**. Reconnect. Use this to pass a captive portal or a MAC allow-list, then restore your original address. Never run two devices with the same MAC on one network.

### Randomize on every connection

~~~shell
sudo nano /etc/NetworkManager/conf.d/00-macrandomize.conf
~~~

~~~ini
[device]
wifi.scan-rand-mac-address=yes

[connection]
wifi.cloned-mac-address=random
ethernet.cloned-mac-address=random
connection.stable-id=${CONNECTION}/${BOOT}
~~~

~~~shell
sudo systemctl restart NetworkManager
~~~

Use `stable` instead of `random` if a network expects the same address each time.

### One network only

~~~shell
nmcli connection modify "MyHomeNetwork" 802-11-wireless.cloned-mac-address random
nmcli connection down "MyHomeNetwork"
nmcli connection up "MyHomeNetwork"
~~~

Check the result with `ip link show wlp1s0`, replacing the interface name.

## Ethics and law

MAC spoofing and VPNs are legitimate privacy tools, but using them to evade a ban, billing or access control may violate the network's terms or local law. You are responsible for how you use them.
