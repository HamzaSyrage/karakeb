---
title: "Game compatibility"
description: "Notes from running games under Wine and Proton, and how to record your own results."
order: 2
---

> [!WARNING]
> This is an archived community compatibility table. Some rows name repacks and cracks; they are recorded as history, not recommended. Where possible, buy the game or use a demo. Steps below refer to software you already have.

The community keeps a compatibility database: game name, source, steps, issues and whether it works out of the box. The point is to save the next person an evening.

## What the notes record

- **Game** - the exact title, including edition or remaster.
- **Source** - store, repack or abandonware archive. Keep it factual.
- **Steps** - DLL overrides, `protontricks` packages, launch options.
- **Issues** - controller support, cutscenes, frame caps, audio.
- **Verdict** - works out of the box, works with steps, or broken.

## Common fixes

- **Cutscenes do not play**: try Proton GE, or install a media codec in the prefix with `protontricks`.
- **Controller not detected**: enable Steam Input, or use `SDL_GAMECONTROLLERCONFIG`.
- **Launcher opens, game does not**: check the game's own log and the Proton log:

~~~shell
PROTON_LOG=1 %command%
~~~

The log appears as `steam-<appid>.log` in your home directory.

- **Old game needs a DLL**: copy the DLL into the game folder and set a DLL override in the launcher.
- **Frame rate capped**: disable in-game v-sync, then check the compositor and the driver control panel.

## Selected results

| Game | Notes |
| --- | --- |
| Hollow Knight | Works out of the box. |
| Hollow Knight: Silksong | Works out of the box. |
| Sekiro: Shadows Die Twice | Works; controller needs Steam Input. |
| Shadowrun | Needs `xlive.dll` and `vcrun2005`; locked at 60 fps. |
| OMORI | Launch `launch_OMORI.bat`, not the exe; occasional white blink. |
| For the King | Use Proton GE to fix the opening cutscene. |
| Celeste | Works out of the box. |
| Hades | Works out of the box. |
| Elden Ring | Works; check anti-cheat status before online play. |
| Balatro | Works out of the box. |

## Record your own

Write the result in the same shape and keep it with the game. A short, honest note is more useful than a score. If a game breaks after a Proton update, try the previous major version before changing anything else.
