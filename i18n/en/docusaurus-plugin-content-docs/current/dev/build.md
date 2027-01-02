---
sidebar_position: 3
title: Build the Game
description: "Build Cataclysm: Cleanwater Bomb's graphical client, headless simulator, and standalone tests using CMake + Ninja + CMakePresets.json."
---

# Build the Game

This project builds uniformly with **`CMake + Ninja + CMakePresets.json`**. The legacy `Makefile`, manually maintained project files, and curses terminal frontend have all been retired; all desktop and mobile graphical builds target **SDL3 (>= 3.4.0)** (see [CCB-Docs: Build Overview ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/build/overview/) for full option details).

## 1. Common Build Targets

| Target Name | Layers Involved | Output Binary / Library |
|---|---|---|
| `cataclysm-tiles` | L0–L3 | SDL3 desktop graphical game executable (including multi-backend shader compilation) |
| `ccb_headless` | L0 + L1 + L2 | Windowless headless simulator and Lua validator (supports `--seed` / `--turns` / `--verify-only`) |
| `ccb_sim` | L0 + L1 | Pure simulation kernel static library (does not link SDL3 or any UI libraries) |
| `tests/standalone` | Tier 1 Tests | Pure L0/L1 standalone fast test suite (configures and runs in under 3 seconds) |
| `cata_test-tiles` | Tier 3 Tests | Core integration test suite executable |

## 2. Inspect and Choose a `CMakePresets.json` Preset

List all available presets from the source root:

```bash
cmake --list-presets
```

| Environment | Preset Name | Description |
|---|---|---|
| Linux (Tiles + Audio + Tests) | `linux-tiles-sounds-x64` | `Ninja Multi-Config`, enables SDL3 tiles, sound effects, and tests |
| Linux (with vcpkg dependencies) | `linux-tiles-sounds-x64-vcpkg` | Automatically reads the `$VCPKG_ROOT` dependency manifest |
| Windows MSYS2 | `windows-tiles-sounds-x64` | MinGW64 + Ninja build with graphics and audio enabled |
| Windows MSVC / ClangCL | `windows-tiles-sounds-x64-msvc` / `windows-tiles-sounds-x64-clang-cl` | Visual Studio 2022 / ClangCL paired with `vcpkg` |

## 3. Linux Build & Standalone Test Examples

```bash
# 1. Generate the build directory (artifacts stay in out/build/<preset-name> without polluting the source tree)
cmake --preset linux-tiles-sounds-x64

# 2. Build the SDL3 graphical client and headless simulator
cmake --build --preset linux-tiles-sounds-x64 --target cataclysm-tiles ccb_headless --parallel

# 3. If you only touched core protocol or pure simulation code, run the Tier 1 standalone tests in seconds
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel 2
ctest --test-dir out/standalone --output-on-failure
```

If your machine lacks graphical dependencies and you only want to build the headless simulation kernel to verify logic, you can disable graphics options explicitly:

```bash
cmake -B out/build/pure-sim -G Ninja -DTILES=OFF -DCURSES=OFF -DHEADLESS=OFF -DTESTS=OFF
cmake --build out/build/pure-sim --target ccb_sim ccb_headless --parallel
```

## 4. macOS and Android Builds

- **macOS**: Install the SDL3 dependency stack as described in the [macOS Build Guide](./macos-sdl2), then build with CMake + Ninja.
- **Android**: Enter the `android/` subdirectory and run the repository's bundled `gradlew` directly (do not use an older system-wide Gradle installation):

```bash
cd android
./gradlew test
./gradlew assembleDebug
```

## 5. Build Notes

- **Lua Platform Is Always Enabled**: `CATA_ENABLE_LUA_PLATFORM=ON` is mandatory; `src/lua/*.c` is compiled as standard C and bridged via `src/sol/config.hpp`—do not enable `SOL_USE_CXX_LUA`.
- **Keep All Build Outputs in `out/`**: Never generate intermediate build artifacts directly in the source root directory.
- **Report Tested Platforms Accurately**: When opening a PR, clearly state which OS and preset you actually built and tested—never claim Windows or Android verification if you only built on Linux.

Once your build succeeds, continue to [Testing & Debugging](./testing).
