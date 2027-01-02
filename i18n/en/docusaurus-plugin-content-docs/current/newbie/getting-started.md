---
sidebar_position: 2
title: Download and First Launch
description: "Download and install Cataclysm: Cleanwater Bomb, configure language, tileset scaling, and your first practice world."
---

# Download and First Launch

## How to Download

For desktop players, we recommend using the officially supported **[Catapult Launcher](https://github.com/CrimsonCrossBunker/Catapult/releases/latest)**, which lets you download and update the game, back up saves, and install community mods in one click. You can also download the installer or archive for your OS directly from the **[GitHub Releases page](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/releases)**:

| Platform | Download and Launch Notes |
|---|---|
| Windows | Install via the Catapult Launcher, or download the 64-bit `.zip` archive from Releases, extract it completely, and run `cataclysm-tiles.exe` |
| Android | Download the `.apk` package from Releases. On first launch, you can choose where saves and user data are stored in settings; pinch-to-zoom and on-screen virtual keys are supported |
| Linux | Use the Catapult Launcher, download the Linux release archive, or build locally following the [Build Guide](/docs/dev/build) |
| macOS | Download the macOS package provided on Releases. If Gatekeeper blocks it on first launch, go to **System Settings → Privacy & Security** and click **Open Anyway** |

:::warning[Windows: Do not launch directly from inside an archive preview window]
The game needs to read and write tilesets, fonts, and the `config/` and `save/` directories next to the executable at startup. Double-clicking the executable inside a zip viewer will cause missing assets or prevent saving. Always extract the entire archive to a normal folder first (avoid `C:\Program Files`, which requires administrator permissions).
:::

## Four Settings to Check on First Launch

Open **Options** from the main menu and check these four settings before starting:

1. **Language**: In General settings, switch the language to **English** (or your preferred language; skip this if the game already launched in the language you want), then restart when prompted.
2. **Tileset**: In Graphics settings, verify that tilesets are enabled; the game uses the bundled `UNDEAD_PEOPLE` tileset by default.
3. **Window and Font Size**: On high-DPI displays, if text looks too small or tiles feel cramped, increase the font size and map zoom scale in Graphics/Interface settings (you can also zoom the view in and out anytime in-game).
4. **Autosave**: Turn on autosave. That way, if you make a fatal mistake or hit an occasional crash, you will not lose an hour or two of progress. Keep the default keybindings for now—you can customize them once you are comfortable.

## Creating Your First Practice World

Treat your very first save as a sandbox for getting comfortable with the interface and controls:

- **Do not enable a dozen massive mods right away**: The game comes bundled with 55 large mods (Magic, Psionics, Near-Future Sci-Fi, Sky Island, etc.). Stick with the default mod list for your first run so unfamiliar high-tier monsters do not ambush you right out of the gate.
- **Start with a default random town or regular North America region**: Pick the classic **Evacuee** start, and do not stress over optimizing every character point—getting comfortable with moving, looting, and fighting is already a win.

## Common Startup Issues

| Symptom | How to Fix It |
|---|---|
| Text displays as empty boxes or garbled characters | Make sure the archive was extracted completely, then select a font installed on your system that supports your language in Font settings |
| Window flashes open and closes immediately | Do not extract a new version directly over an old installation folder—extract into a clean empty folder instead. If it still fails, check `config/crash.log` or `debug.log` in the game directory |
| Android fails to install the `.apk` | Check that your device has enough free storage and that your browser or file manager has permission to install unknown apps. Back up/export your saves before upgrading across differently signed legacy builds |
| Screen shows ASCII letters instead of sprites | Go to **Options → Graphics**, enable **Use Tiles**, and confirm that a valid tileset name is selected |

Once you reach the main menu, continue to [Interface and Basic Controls](./controls).
