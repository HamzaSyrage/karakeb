---
title: "Windows notes"
description: "Archived Windows notes: LTSC, local accounts, debloat and the time fix."
order: 1
---

> [!WARNING]
> This page is archived community material. Activation tools and untrusted download links are not maintained or recommended. Prefer official Microsoft media and a valid licence. Keep Windows off the same disk as irreplaceable data.

## Windows 11 without a Microsoft account

During setup, open a command prompt with `Shift+F10` (or `Fn+Shift+F10`) and run:

~~~text
start ms-cxh:localonly
~~~

That opens the local-account flow on recent builds. The old `oobe\bypassnro` method was removed in some versions, so the `ms-cxh` route is the one that still works on many systems.

## Time drift with Linux

Windows stores local time by default. Set it to UTC so both systems agree:

~~~text
reg add "HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f
~~~

## Debloat and tweak

**Winhance** is a C# utility that removes bundled apps, changes privacy defaults and adjusts performance settings on Windows 10 and 11.

- Repository: [github.com/memstechtips/Winhance](https://github.com/memstechtips/Winhance)

Read what each toggle does before applying it. A debloat tool can remove a component you need later.

## Architecture and runtimes

- **DirectX End-User Runtime** - for old games that need legacy D3D libraries: [Microsoft download](https://www.microsoft.com/en-us/download/details.aspx?id=8109)
- **Visual C++ redistributables** - required by many applications: [Microsoft docs](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-170)

## LTSC media

Windows 10 IoT Enterprise LTSC is a long-support image without the Store and most bundled apps. The community linked archive.org copies; verify checksums and prefer official evaluation media where available. LTSC is not a free licence.

## Activation (archived)

The chat contained tools and KMS commands for activation. They are not repeated here. Use a valid licence. Archived activation notes are the kind of material that breaks silently and carries legal and security risk.
