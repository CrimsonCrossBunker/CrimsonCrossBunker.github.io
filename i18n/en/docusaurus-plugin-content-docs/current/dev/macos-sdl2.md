---
sidebar_position: 4
title: macOS Build Guide
description: "Install the SDL3 dependency stack on macOS and build Cataclysm: Cleanwater Bomb using CMake + Ninja."
---

# macOS Build Guide

:::info[Version Notice]
This project has fully migrated to **SDL3 + CMake + Ninja**. Legacy `SDL2`, `USE_SDL3=OFF`, and curses terminal build flags are deprecated—please use the configuration options on this page.
:::

For general cross-platform build instructions, refer to [CCB-Docs: Build Overview ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/build/overview/) and the [Platform Support Matrix ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/matrix/).

## 1. Install Base Build Tools and SDL3 Dependencies

1. Install Xcode Command Line Tools first:

```bash
xcode-select --install
```

2. Install CMake, Ninja, pkg-config, and translation build tools via Homebrew:

```bash
brew install cmake ninja pkg-config gettext
```

3. **Prepare SDL3 Libraries**: The graphical build requires **SDL3 (>= 3.4.0)**, `SDL3_image`, `SDL3_ttf`, and `SDL3_mixer`. You can inspect the exact build flags used by official macOS CI packaging in [`.github/actions/setup-sdl3-stack-macos/action.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/actions/setup-sdl3-stack-macos/action.yml) in the main repository; once installed locally, add the installation prefix to `CMAKE_PREFIX_PATH` and `PKG_CONFIG_PATH`.

## 2. Configure and Build

Run the following from the source root directory (build files are placed under `out/build/macos-sdl3`):

```bash
# Configure the graphical build (enabling SDL3 tiles, audio, and localization)
cmake -B out/build/macos-sdl3 -G Ninja \
  -DCMAKE_BUILD_TYPE=RelWithDebInfo \
  -DTILES=ON \
  -DSOUND=ON \
  -DCURSES=OFF \
  -DLOCALIZE=ON

# Build the graphical client and headless simulator
cmake --build out/build/macos-sdl3 --target cataclysm-tiles ccb_headless --parallel
```

If you are only iterating on L0/L1 pure simulation code, you do not need to wait for the full SDL3 build—running the Tier 1 standalone tests is much faster:

```bash
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel
ctest --test-dir out/standalone --output-on-failure
```

## 3. Launch Your Local Build

When testing a locally compiled build, pass `--userdir` to specify an isolated test directory so you do not mix test saves with your regular playthroughs:

```bash
./out/build/macos-sdl3/cataclysm-tiles --userdir /tmp/ccb-macos-test
```

Keep your working directory at the source root containing `data/` and `gfx/` when launching. If you encounter shader or runtime issues, consult [CCB-Docs: SDL3 Shaders Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/resources/shaders/) and [Debugging & Troubleshooting ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/debugging/).
