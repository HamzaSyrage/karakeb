---
title: "Commands you will use every day"
description: "Files, permissions, packages and the commands that cover most work."
order: 3
---

You do not need hundreds of commands. A small set, learned well, covers almost everything.

## Move around and look

~~~shell
pwd              # where am I
ls -la           # list, including hidden files
cd /path/to/dir  # change directory
cd -             # back to the previous directory
tree -L 2        # directory tree, two levels
~~~

## Work with files

~~~shell
cp source target
mv old new
rm file
mkdir -p a/b/c
touch file
cat file
less file        # scroll, search with /
head -n 20 file
tail -f log      # follow a growing log
find . -name "*.conf"
grep -r "text" .
~~~

## Permissions

~~~shell
ls -l file        # owner, group, mode
chmod +x script   # make executable
chmod 644 file    # rw-r--r--
chown user:group file
~~~

Read the mode as three groups: owner, group, others. `r` is 4, `w` is 2, `x` is 1. `chmod 755` is `rwxr-xr-x`.

## Packages

~~~shell
# Fedora
sudo dnf install package
sudo dnf remove package
sudo dnf search word
sudo dnf upgrade

# Debian / Ubuntu
sudo apt install package
sudo apt remove package
sudo apt search word
sudo apt update && sudo apt upgrade

# Arch
sudo pacman -S package
sudo pacman -R package
sudo pacman -Ss word
sudo pacman -Syu
~~~

## Services and logs

~~~shell
systemctl status service
sudo systemctl start service
sudo systemctl enable --now service
journalctl -b            # this boot
journalctl -u service    # one service
journalctl -p err        # errors only
~~~

## Help

~~~shell
command --help
man command
tldr command    # short examples, if installed
~~~

If a command is destructive, stop and read its manual page first. `rm`, `dd`, `mkfs` and partition tools do not ask twice.
