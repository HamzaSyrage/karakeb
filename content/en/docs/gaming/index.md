---
title: "Gaming"
description: "A games library, compatibility notes and emulators for Linux."
order: 1
---

Linux gaming works best when you treat it as a stack: game, launcher, Proton version, driver. Most fixes change one layer.

## Pages

- [Games library](/docs/gaming/games-library) - the community's curated list across indie, AAA and emulation.
- [Game compatibility](/docs/gaming/game-compatibility) - notes from testing games under Wine and Proton.
- [Emulators](/docs/gaming/emulators) - Switch emulation and the files it needs.
- [Linux games archive](/docs/linux-games) - old community notes, kept for reference with a warning.

## The stack

1. **Driver** - Mesa for Intel/AMD, the proprietary driver for NVIDIA.
2. **Wine or Proton** - Proton is Valve's Wine build with game-specific patches.
3. **Launcher** - Steam, Lutris or Heroic.
4. **Game fixes** - DLL overrides, `protontricks`, `winetricks`, launch options.

Change one layer at a time, and note the Proton version that worked. A game that breaks after an update often works again with the previous Proton build.
