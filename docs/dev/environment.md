---
sidebar_position: 2
title: 准备开发环境
description: 配置《大灾变：净化协议》Fork、功能分支、C++ 代码跳转索引与 Lua 补全环境。
---

# 准备开发环境

各操作系统详细的编译器与依赖包安装清单见 [CCB-Docs：平台支持矩阵 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/matrix/) 与 [核心开发指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/)。

## 1. Fork 并克隆仓库

在 GitHub 把 `CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb` Fork 到你自己的账号下，克隆到本地并加上官方 `upstream` 远端：

```bash
git clone https://github.com/<你的账号>/Cataclysm-Cleanwater-Bomb.git
cd Cataclysm-Cleanwater-Bomb
git remote add upstream https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb.git
git fetch upstream
```

其中 `origin` 指向你自己的 Fork，`upstream` 指向官方主仓库。

## 2. 每次改动单开一个分支

```bash
git switch master
git pull --ff-only upstream master
git switch -c fix/short-description
```

不要直接在 `master` 分支上写代码，也不要把顺手格式化的无关文件混进功能分支。

## 3. 动手前先看局部规则并搜清位置

改某个模块前，先看一遍仓库根目录的 [`AGENTS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/AGENTS.md) 和目标子目录下的 `AGENTS.md`，用 `rg` 搜准类型与调用位置：

```bash
rg -n "WorldRuntime" src/sim/
```

:::danger[切勿触碰 `obj-lua/`]
不要扫描、索引、修改或提交 `obj-lua/` 与 `tests/obj-lua/`。
:::

## 4. 配好编辑器 C++ 跳转与 Lua 代码提示

- **C++ 代码跳转（`clangd` / IDE）**：跑完 CMake 预设配置后，会在 `out/build/<预设名>/` 下生成 `compile_commands.json`（或手动加 `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON`）。把编辑器的 `clangd` 指向这份文件，头文件包含路径和宏定义就跟实际编译完全一致。
- **代码格式**：开启编辑器的 `.editorconfig` 支持；C++17 缩进与括号风格按仓库根目录 `.astylerc`（AStyle 3.1）执行，只格式化你改动过的片段。
- **Lua 自动补全**：改 `data/lua/` 或内置 MOD 时，用 `tools/lua_api/mod_sdk.py` 接入 `data/lua/types/ccb_platform_v1.d.lua` 即可获得完整的函数提示和参数类型检查。

## 5. 各平台环境配置入口

| 平台 | 常用编译链 | 详细配置文档 |
|---|---|---|
| **Linux** | GCC 或 Clang (C++17) + CMake (>= 3.20) + Ninja + SDL3 (>= 3.4.0) | [Linux 环境配置 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/linux/) |
| **Windows (MSYS2)** | MinGW64 + Ninja + SDL3 | [MSYS2 与 MinGW 配置 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/msys2/) |
| **Windows (MSVC / ClangCL)** | Visual Studio 2022 + ClangCL + `vcpkg` | [MSVC 与 vcpkg 配置 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/msvc/) |
| **WSL2** | WSL2 Linux 编译链（源码建议放在 Linux 文件系统内以防编译变慢） | [WSL 开发说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/wsl/) |
| **macOS** | Xcode 命令行工具 + CMake + Ninja + SDL3 依赖栈 | [macOS 编译说明](./macos-sdl2) |
| **Android** | Android SDK / NDK + `android/gradlew` | [Android 编译说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/android/) |

配好环境后，接着看 [编译游戏](./build)。
