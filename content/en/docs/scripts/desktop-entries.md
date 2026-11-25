---
title: "Desktop entries"
description: "Add a script, binary or AppImage to the applications menu with a .desktop file."
order: 2
---

A `.desktop` file tells the desktop what a program is called, which icon it uses and how to launch it. It is how manual installs become normal menu entries.

## Template

~~~ini
[Desktop Entry]
Encoding=UTF-8
Version=1.0
Type=Application
Terminal=false
Exec=/path/to/executable
Name=Name of Application
Icon=/path/to/icon
~~~

## Install one

1. Save the file with a `.desktop` extension.
2. Move it to `~/.local/share/applications` for your user, or `/usr/share/applications` for all users.
3. Make it executable:

~~~shell
chmod +x ~/.local/share/applications/your-app.desktop
~~~

It appears in the applications menu immediately in most desktops. If not, log out and back in.

## Passing arguments

Put the full command in `Exec`. Use `%U` or `%F` only if the application accepts URLs or files.

~~~ini
Exec=/home/you/.local/bin/script.sh --flag %U
~~~

## Terminal programs

Set `Terminal=true` so the desktop opens a terminal window for the program. For a script that only shows a notification, keep `Terminal=false`.

## AppImages

An AppImage is a single executable file. Put it somewhere stable, make it executable, and point `Exec` at it:

~~~shell
mkdir -p ~/Applications
mv App.AppImage ~/Applications/
chmod +x ~/Applications/App.AppImage
~~~

## Verify

~~~shell
desktop-file-validate ~/.local/share/applications/your-app.desktop
~~~

A wrong path in `Exec` is the most common reason an entry does nothing.
