---
title: "Manual install"
description: "Install a binary, AppImage or source build that has no distribution package."
order: 3
---

Some projects ship a zip, a tarball or a single binary. The steps are the same every time: get the files, read the README, test the program, then add a menu entry.

## 1. Get the files

Download the release for Linux and your architecture. Prefer the project's official release page or repository. Check the checksum if one is published.

## 2. Find the executable

Linux binaries have no `.exe` extension. The README names the file, often something like `app`, `app.sh` or `App.AppImage`. Some programs are a folder with a launcher inside.

## 3. Test it

~~~shell
chmod +x ./appname
./appname
~~~

For a web app packaged as a folder, open its `index.html` in the browser. For an AppImage, it runs directly after `chmod +x`.

If the program complains about a missing library, install the matching package (for example `libfuse2` for older AppImages).

## 4. Put it somewhere stable

~~~shell
mkdir -p ~/Applications
mv appname ~/Applications/
~~~

Do not leave it in `~/Downloads`. The file will be deleted by cleanup or forgotten.

## 5. Add a desktop entry

Create `~/.local/share/applications/appname.desktop`:

~~~ini
[Desktop Entry]
Type=Application
Name=App Name
Exec=/home/you/Applications/appname
Icon=/home/you/Applications/icon.png
Terminal=false
~~~

~~~shell
chmod +x ~/.local/share/applications/appname.desktop
desktop-file-validate ~/.local/share/applications/appname.desktop
~~~

The application appears in the menu. If it does not launch, run the `Exec` line in a terminal to see the error.

## 6. Remove it

Delete the program folder and the `.desktop` file. Manual installs leave no package database entry, so nothing else is needed.
