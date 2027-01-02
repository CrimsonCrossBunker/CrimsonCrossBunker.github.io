---
sidebar_position: 2
title: Set Up Your Dev Environment
description: "Configure your Cataclysm: Cleanwater Bomb fork, feature branch, C++ code navigation index, and Lua autocompletion environment."
---

# Set Up Your Dev Environment

For detailed per-OS compiler and dependency installation lists, see [CCB-Docs: Platform Support Matrix ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/matrix/) and the [Core Developer Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/core-dev-guide/).

## 1. Fork and Clone the Repository

Fork `CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb` to your own GitHub account, clone it locally, and add the official `upstream` remote:

```bash
git clone https://github.com/<your-username>/Cataclysm-Cleanwater-Bomb.git
cd Cataclysm-Cleanwater-Bomb
git remote add upstream https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb.git
git fetch upstream
```

Here, `origin` points to your personal fork, and `upstream` points to the official main repository.

## 2. Create a Dedicated Branch for Every Change

```bash
git switch master
git pull --ff-only upstream master
git switch -c fix/short-description
```

Never write code directly on `master`, and avoid mixing incidental formatting changes in unrelated files into your feature branch.

## 3. Check Local Rules and Search Before Editing

Before modifying a module, read [`AGENTS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/AGENTS.md) in the repository root and any `AGENTS.md` in the target subdirectory, then use `rg` to locate exact types and call sites:

```bash
rg -n "WorldRuntime" src/sim/
```

:::danger[Never Touch `obj-lua/`]
Do not scan, index, modify, or commit `obj-lua/` or `tests/obj-lua/`.
:::

## 4. Configure C++ Code Navigation and Lua Autocompletion

- **C++ Code Navigation (`clangd` / IDE)**: Running a CMake preset configure step generates `compile_commands.json` under `out/build/<preset-name>/` (or pass `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON` manually). Point your editor's `clangd` to this file so header search paths and preprocessor macros match actual compilation.
- **Code Formatting**: Enable `.editorconfig` support in your editor; follow `.astylerc` (AStyle 3.1) in the repository root for C++17 indentation and brace style, formatting only the lines you modified.
- **Lua Autocompletion**: When editing `data/lua/` or built-in mods, use `tools/lua_api/mod_sdk.py` with `data/lua/types/ccb_platform_v1.d.lua` to get full function hints and parameter type checking.

## 5. Platform Setup Guides

| Platform | Standard Toolchain | Setup Guide |
|---|---|---|
| **Linux** | GCC or Clang (C++17) + CMake (>= 3.20) + Ninja + SDL3 (>= 3.4.0) | [Linux Environment Setup ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/linux/) |
| **Windows (MSYS2)** | MinGW64 + Ninja + SDL3 | [MSYS2 & MinGW Setup ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/msys2/) |
| **Windows (MSVC / ClangCL)** | Visual Studio 2022 + ClangCL + `vcpkg` | [MSVC & vcpkg Setup ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/msvc/) |
| **WSL2** | WSL2 Linux toolchain (keep source inside the Linux filesystem to avoid slow builds) | [WSL Development Notes ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/wsl/) |
| **macOS** | Xcode Command Line Tools + CMake + Ninja + SDL3 dependency stack | [macOS Build Guide](./macos-sdl2) |
| **Android** | Android SDK / NDK + `android/gradlew` | [Android Build Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/platforms/android/) |

Once your environment is ready, continue to [Build the Game](./build).
