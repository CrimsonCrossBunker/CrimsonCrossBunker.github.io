---
sidebar_position: 3
title: 编译游戏
description: 用 CMake + Ninja + CMakePresets.json 编译《大灾变：净化协议》图形客户端、无头模拟程序与独立测试。
---

# 编译游戏

本项目统一使用 **`CMake + Ninja + CMakePresets.json`** 编译。老旧的 `Makefile`、手工维护的旧工程文件以及字符终端前端均已停用，所有桌面与移动端图形版统一基于 **SDL3 (>= 3.4.0)** 构建（完整参数说明见 [CCB-Docs：构建总览 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/build/overview/)）。

## 1. 常用编译目标

| 目标名 | 涉及层级 | 编出来是什么 |
|---|---|---|
| `cataclysm-tiles` | L0–L3 | SDL3 桌面图形版游戏主程序（含多后端着色器编译） |
| `ccb_headless` | L0 + L1 + L2 | 不弹窗的无头模拟与 Lua 校验程序（支持 `--seed` / `--turns` / `--verify-only`） |
| `ccb_sim` | L0 + L1 | 纯模拟内核静态库（完全不链接 SDL3 或界面库） |
| `tests/standalone` | 第一层测试 | 纯 L0/L1 独立快速测试集（配置加跑完不到 3 秒） |
| `cata_test-tiles` | 第三层测试 | 核心集成测试程序 |

## 2. 查看并选择 `CMakePresets.json` 预设

在源码根目录可以列出所有现成预设：

```bash
cmake --list-presets
```

| 系统环境 | 预设名称 | 用途说明 |
|---|---|---|
| Linux（图形 + 音频 + 测试） | `linux-tiles-sounds-x64` | `Ninja Multi-Config`，开启 SDL3 贴图、音效与测试 |
| Linux（使用 vcpkg 依赖） | `linux-tiles-sounds-x64-vcpkg` | 自动读取 `$VCPKG_ROOT` 依赖清单 |
| Windows MSYS2 | `windows-tiles-sounds-x64` | MinGW64 + Ninja 构建图形与音频版 |
| Windows MSVC / ClangCL | `windows-tiles-sounds-x64-msvc` / `windows-tiles-sounds-x64-clang-cl` | Visual Studio 2022 / ClangCL 配合 `vcpkg` |

## 3. Linux 编译与独立测试命令示例

```bash
# 1. 生成构建目录（产物固定在 out/build/<预设名>，不污染源码目录）
cmake --preset linux-tiles-sounds-x64

# 2. 编译 SDL3 图形主程序与无头模拟程序
cmake --build --preset linux-tiles-sounds-x64 --target cataclysm-tiles ccb_headless --parallel

# 3. 如果只改了底层协议或纯模拟代码，可单独秒级编译第一层独立测试
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel 2
ctest --test-dir out/standalone --output-on-failure
```

如果机器没装图形依赖、只想编无界面模拟内核验逻辑，可以单独关掉图形开关配置：

```bash
cmake -B out/build/pure-sim -G Ninja -DTILES=OFF -DCURSES=OFF -DHEADLESS=OFF -DTESTS=OFF
cmake --build out/build/pure-sim --target ccb_sim ccb_headless --parallel
```

## 4. macOS 与 Android 构建

- **macOS**：按 [macOS 编译说明](./macos-sdl2) 装好 SDL3 依赖栈后用 CMake + Ninja 构建；
- **Android**：进 `android/` 子目录直接跑仓库自带的 `gradlew`（不要用系统全局装的旧版 Gradle）：

```bash
cd android
./gradlew test
./gradlew assembleDebug
```

## 5. 编译注意事项

- **Lua 平台固定开启**：`CATA_ENABLE_LUA_PLATFORM=ON` 为必开项，`src/lua/*.c` 按标准 C 编译并通过 `src/sol/config.hpp` 衔接，不要开启 `SOL_USE_CXX_LUA`；
- **构建产物一律放进 `out/`**：不要直接在源码根目录里生成编译中间文件；
- **如实填写测试平台**：提 PR 时写清你实际在哪个系统、用哪个预设编过，别在 Linux 上编过就填 Windows/Android 已验证。

编译跑通后，接着看 [测试与调试](./testing)。
