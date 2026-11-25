---
title: "Communication"
description: "Messaging clients and all-in-one apps for Linux."
order: 3
---

Most chat services have an official web client. A desktop wrapper gives you notifications, a tray icon and a separate window.

## WhatsApp

**ZapZap** is a GTK client for WhatsApp Web with native notifications and tray support.

~~~shell
flatpak install flathub com.rtosta.zapzap
~~~

## Many services in one app

**Ferdium** wraps multiple web services into one window with per-service notifications.

~~~shell
flatpak install flathub org.ferdium.Ferdium
~~~

**Texts** is a desktop messenger that supports several services and a unified inbox.

## Matrix and Telegram

- **Element** - the reference Matrix client.
- **Telegram Desktop** - official client, available from Flathub and most repositories.

## Rules

- Use the official service where possible; wrappers depend on the web client staying compatible.
- Check the project's last release date. A wrapper that has not been updated in a year may break silently.
- Do not enter credentials into an unofficial wrapper you do not trust.
