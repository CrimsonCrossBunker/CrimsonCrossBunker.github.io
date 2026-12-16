---
sidebar_position: 3
title: 编译游戏
description: 使用《大灾变：净化协议》唯一权威构建系统 CMake + Ninja + CMakePresets.json 构建图形版、无头仿真与独立测试。
---

# 编译游戏

:::info[本课目标]
**完成标志**：使用 `CMakePresets.json` 成功编译 `cataclysm-tiles`、`ccb_headless`、`ccb_sim` 或 `tests/standalone`
:::

**`CMake + Ninja + CMakePresets.json` 是《净化协议》唯一的权威构建系统。** 传统 `Makefile`、旧 `.vcxproj` 以及 `CURSES` / `ImTui` 终端前端已处于冻结或退役状态；所有桌面图形版本均统一基于 **SDL3 >= 3.4.0** 构建。

完整构建说明见：[构建《大灾变：净化协议》（CMake + Ninja + CMakePresets） ↗](https://crimsoncrossbunker.github.io/CCB-Docs/build/overview/) 与 [平台矩阵 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/matrix/)。

## 1. 核心构建目标

| CMake 目标 | 架构层级 | 用途 |
|---|---|---|
| `cataclysm-tiles` | L0–L3 | SDL3 + ImGui 桌面图形主程序（包含 `compile_shaders` 编译 `.spv`/`.dxil`/`.msl`） |
| `ccb_headless` | L0 + L1 + L2 | 无 UI 纯净仿真与 Lua 验证可执行程序（支持 `--seed` / `--turns` / `--verify-only`） |
| `ccb_sim` | L0 + L1 | 纯模拟静态库（零 SDL3 / ImGui / curses 链接依赖） |
| `tests/standalone` | Tier 1 | 纯 L0/L1 独立 CTest 测试集（配置加运行 `< 3s`） |
| `cata_test-tiles` | Tier 3 | Catch2 核心集成测试（支持 `CATA_TEST_SUITE=lua\|focused\|all`） |

## 2. 常用 `CMakePresets.json` 预设

先从仓库列出当前可用预设：

```bash
cmake --list-presets
```

| 平台与场景 | Preset 名称 | 说明 |
|---|---|---|
| Linux（SDL3 + 音频 + 测试） | `linux-tiles-sounds-x64` | `Ninja Multi-Config`，`TILES=True SOUND=True CURSES=False TESTS=True` |
| Linux + vcpkg | `linux-tiles-sounds-x64-vcpkg` | 自动接入 `$VCPKG_ROOT` 与 `msvc-full-features/` 清单 |
| Windows MSYS2（SDL3 + 音频） | `windows-tiles-sounds-x64` | `Ninja Multi-Config`，静态链接 MinGW64 |
| Windows MSVC / ClangCL | `windows-tiles-sounds-x64-msvc` / `windows-tiles-sounds-x64-clang-cl` | Visual Studio 2022 / ClangCL + `vcpkg` |

## 3. Linux 与独立模拟构建示例

```bash
# 1. 配置预设（固定 Out-of-Tree 输出至 out/build/<preset>）
cmake --preset linux-tiles-sounds-x64

# 2. 构建 SDL3 图形版与无头仿真可执行程序
cmake --build --preset linux-tiles-sounds-x64 --target cataclysm-tiles ccb_headless --parallel

# 3. 单独构建 Tier 1 独立测试（无需 SDL3 或 Lua）
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel 2
ctest --test-dir out/standalone --output-on-failure
```

若仅需纯无头模拟二进制定点验证，可关闭图形前端单独配置：

```bash
cmake -B out/build/pure-sim -G Ninja -DTILES=OFF -DCURSES=OFF -DHEADLESS=OFF -DTESTS=OFF
cmake --build out/build/pure-sim --target ccb_sim ccb_headless --parallel
```

## 4. macOS 与 Android

- **macOS**：请参阅 [macOS 构建说明（SDL3 + CMake）](./macos-sdl2)，基于 SDL3 依赖栈与 CMake + Ninja 构建；
- **Android**：进入 `android/` 目录运行仓库自带的 Gradle wrapper（不使用系统全局 Gradle）：

```bash
cd android
./gradlew test
./gradlew assembleDebug
```

## 5. 构建约束提醒

- **`CATA_ENABLE_LUA_PLATFORM=ON` 为强制契约**：`src/lua/*.c` 以 C 编译，C++ 侧通过 `src/sol/config.hpp` 衔接，禁止启用 `SOL_USE_CXX_LUA`；
- **严禁 In-Tree 构建**：始终输出到 `out/` 目录，不污染源码树；
- **记录真实命令**：在 PR 中记录实际执行的 preset、配置与目标，不拿 Linux 构建结果代替 Windows/macOS/Android 结论。

下一课：[测试与调试](./testing)
