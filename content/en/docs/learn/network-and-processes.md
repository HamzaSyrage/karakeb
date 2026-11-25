---
title: "Network and processes"
description: "Interfaces, routes, sockets, jobs and signals."
order: 6
---

Most "the internet is broken" problems are local: an interface is down, a route is missing, or a service is not running.

## Interfaces and addresses

~~~shell
ip address        # addresses
ip route          # routing table
ip link           # link state
nmcli device      # NetworkManager devices
nmcli connection  # saved connections
ping -c 4 1.1.1.1
ping -c 4 example.com
~~~

If the IP ping works but the name does not, DNS is the problem. Check `/etc/resolv.conf` and the resolver settings in NetworkManager. Try `resolvectl status` on systemd-resolved systems.

## Ports and sockets

~~~shell
ss -tulpn         # listening TCP/UDP ports with processes
ss -tp            # established TCP connections
lsof -i :8080     # what owns port 8080
~~~

A service that "is not reachable" may be listening on `127.0.0.1` only. Check the bind address in its configuration.

## Processes

~~~shell
ps aux            # all processes
pgrep -a name     # find by name
top               # live process view
htop              # friendlier live view
kill PID          # polite stop
kill -9 PID       # force stop, last resort
pkill -f pattern  # stop by command line
~~~

Processes have states: running, sleeping, stopped, zombie. A zombie has finished but its parent has not collected the exit status. Killing the parent usually clears it.

## Jobs in the shell

~~~shell
command &         # run in background
jobs              # list jobs
fg %1             # bring job 1 to the foreground
bg %1             # continue it in the background
Ctrl+Z            # suspend the foreground job
nohup command &   # keep running after logout
~~~

For long tasks, use `tmux` or `screen`. They keep the session alive when the terminal closes.

## Services

~~~shell
systemctl status name
systemctl restart name
systemctl list-units --type=service --state=running
~~~

When debugging, change one thing at a time. Restart the service, check its logs, then move on.
