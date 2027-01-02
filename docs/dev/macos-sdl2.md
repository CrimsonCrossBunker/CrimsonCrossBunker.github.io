---
sidebar_position: 4
title: macOS 编译说明
description: 在 macOS 上安装 SDL3 依赖栈并用 CMake + Ninja 编译《大灾变：净化协议》。
---

# macOS 编译说明

:::info[版本提示]
本项目已全面切到 **SDL3 + CMake + Ninja**，老的 `SDL2`、`USE_SDL3=OFF` 和字符终端构建参数都已经废弃，请按本页参数配置。
:::

跨平台通用编译说明也可对照 [CCB-Docs：构建总览 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/build/overview/) 与 [平台支持矩阵 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/matrix/)。

## 1. 安装基础编译工具与 SDL3 依赖

1. 先装好 Xcode 命令行工具：

```bash
xcode-select --install
```

2. 用 Homebrew 装好 CMake、Ninja、pkg-config 和翻译编译工具：

```bash
brew install cmake ninja pkg-config gettext
```

3. **准备 SDL3 依赖库**：图形版需要 **SDL3 (>= 3.4.0)**、`SDL3_image`、`SDL3_ttf` 和 `SDL3_mixer`。官方 macOS 自动打包用的完整编译参数见主仓库 [`.github/actions/setup-sdl3-stack-macos/action.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/actions/setup-sdl3-stack-macos/action.yml)；本地装好后把对应安装前缀加进 `CMAKE_PREFIX_PATH` 与 `PKG_CONFIG_PATH`。

## 2. 配置并编译

在源码根目录执行（构建文件统一生成到 `out/build/macos-sdl3`）：

```bash
# 配置图形版（开启 SDL3 贴图、音效与多语言支持）
cmake -B out/build/macos-sdl3 -G Ninja \
  -DCMAKE_BUILD_TYPE=RelWithDebInfo \
  -DTILES=ON \
  -DSOUND=ON \
  -DCURSES=OFF \
  -DLOCALIZE=ON

# 编译图形主程序和无头模拟程序
cmake --build out/build/macos-sdl3 --target cataclysm-tiles ccb_headless --parallel
```

如果只是调 L0/L1 纯模拟代码，不用等整套 SDL3 编完，直接跑第一层独立测试最快：

```bash
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel
ctest --test-dir out/standalone --output-on-failure
```

## 3. 启动本地测试包

本地跑自编版本时，建议带上 `--userdir` 指定一个单独的测试目录，免得和你平时玩游戏的正式存档混在一起：

```bash
./out/build/macos-sdl3/cataclysm-tiles --userdir /tmp/ccb-macos-test
```

启动时保持工作目录在包含 `data/`、`gfx/` 的源码根目录下。碰到图形着色器或运行报错，可对照 [CCB-Docs：SDL3 着色器说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/resources/shaders/) 与 [调试与故障定位 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/debugging/) 排查。
