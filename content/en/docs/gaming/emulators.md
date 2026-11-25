---
title: "Emulators"
description: "Switch emulation with Eden, and the keys and firmware the setup expects."
order: 3
---

Emulators are legal software. The games, keys and firmware are not automatically licensed to you; use dumps of content you own, and follow your local law.

## Nintendo Switch: Eden

Eden is a Switch emulator with Linux and Windows builds.

- Project page: [eden-emu.dev](https://eden-emu.dev/)
- Linux AppImage: [Eden Linux v0.2.0](https://stable.eden-emu.dev/v0.2.0/Eden-Linux-v0.2.0-amd64-clang-pgo.AppImage)
- Linux room binary: [eden-room](https://stable.eden-emu.dev/v0.2.0/eden-room-x86_64-unknown-linux-musl)
- Windows MinGW build: [Eden Windows](https://stable.eden-emu.dev/v0.2.0/Eden-Windows-v0.2.0-amd64-clang-pgo.zip)

Place the room binary in the same folder as the AppImage. It is required for online and LAN room play.

## Keys and firmware

The emulator needs a `prod.keys` file and Switch firmware. The community links that circulated were:

- Product keys: [ProdKeys.NET](https://files.prodkeys.net/ProdKeys.NET-v22.1.0.zip)
- Firmware: [NX_Firmware 22.1.0](https://github.com/THZoria/NX_Firmware/releases/download/22.1.0/Firmware.22.1.0.zip)

Treat those files as copyrighted material. Dump them from your own console where the law allows it. This page does not host them.

## Install on Linux

~~~shell
chmod +x Eden-Linux-v0.2.0-amd64-clang-pgo.AppImage
./Eden-Linux-v0.2.0-amd64-clang-pgo.AppImage
~~~

In the emulator, open the settings, point it at the keys file, then install the firmware from the downloaded zip. Add your game folder to the library.

## Performance

- Use Vulkan where the driver supports it.
- Update Mesa or the NVIDIA driver before blaming the emulator.
- Test one setting at a time: resolution, accuracy, async shaders.
- Laptop GPUs may need the performance profile and a charger.

## Other systems

The same pattern applies to other emulators: install the emulator, supply firmware or BIOS if required, then point it at your own game dumps. Prefer projects with an active repository and a clear licence.
