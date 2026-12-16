---
sidebar_position: 2
title: 准备开发环境
description: 配置《大灾变：净化协议》Fork、功能分支、CMake compile_commands.json 与 LuaLS 开发环境。
---

# 准备开发环境

:::info[本课目标]
**完成标志**：拥有独立功能分支、可检索的 C++ `compile_commands.json` 以及与当前平台匹配的权威工具链文档
:::

各平台完整工具链与包清单参阅：[平台矩阵 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/matrix/) 与 [核心开发指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/)。

## 1. Fork 与克隆

在 GitHub Fork `CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb`，克隆后添加 `upstream`：

```bash
git clone https://github.com/<你的账号>/Cataclysm-Cleanwater-Bomb.git
cd Cataclysm-Cleanwater-Bomb
git remote add upstream https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb.git
git fetch upstream
```

约定：`origin` 指向你的个人 Fork，`upstream` 指向《净化协议》官方仓库。

## 2. 每个任务一个分支

```bash
git switch master
git pull --ff-only upstream master
git switch -c fix/short-description
```

不要直接在 `master` 上提交，也不要把互不相关的重构或格式化混入功能分支。

## 3. 阅读规则与定位代码

动手前请先阅读仓库根 [`AGENTS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/AGENTS.md) 与目标目录最近的嵌套 `AGENTS.md`（如 `src/AGENTS.md`、`tests/AGENTS.md`、`data/lua/AGENTS.md`），并使用 `rg` 精准定位符号：

```bash
rg -n "WorldRuntime" src/sim/
```

:::danger[严禁触碰 `obj-lua/`]
不要扫描、索引、修改或把忽略规则写入 `obj-lua/` 与 `tests/obj-lua/`。
:::

## 4. C++ `compile_commands.json` 与 LuaLS 配置

- **C++ 索引（`clangd` / IDE）**：使用 `CMakePresets.json` 配置后，在对应构建目录 `out/build/<preset>/` 生成 `compile_commands.json`（或配置 `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON`）。将编辑器的 `clangd` / C++ 工具指向该文件，以保证 L0–L3 头文件路径与宏定义与实际编译一致；
- **代码格式与规范**：启用 EditorConfig（`.editorconfig`），C++17 格式遵循 **Artistic Style 3.1**（`.astylerc`），不整文件重排未修改代码；
- **Lua Platform v1 智能补全**：编辑 `data/lua/` 或 MOD 脚本时，可通过 `tools/lua_api/mod_sdk.py` 接入 `data/lua/types/ccb_platform_v1.d.lua` 进行 LuaLS 类型检查。

## 5. 平台工具链入口

| 平台 | 推荐工具链 | 权威参考 |
|---|---|---|
| **Linux** | GCC/Clang (C++17) + CMake (>= 3.20) + Ninja + SDL3 (>= 3.4.0) / vcpkg | [Linux 开发 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/linux/) |
| **Windows (MSYS2)** | MinGW64 + Ninja Multi-Config + SDL3 | [MSYS2 与 MinGW ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/msys2/) |
| **Windows (MSVC / ClangCL)** | Visual Studio 2022 + ClangCL + `vcpkg` 清单 | [MSVC 与 vcpkg ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/msvc/) |
| **WSL** | WSL2 Linux 工具链（注明源码所在文件系统） | [WSL 开发 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/wsl/) |
| **macOS** | Xcode CLT + CMake + Ninja + SDL3 stack | [macOS 构建说明（SDL3 + CMake）](./macos-sdl2) |
| **Android** | Android SDK/NDK + `android/gradlew` | [Android 开发 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/android/) |

下一课：[编译游戏](./build)
