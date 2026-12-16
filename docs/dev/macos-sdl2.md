---
sidebar_position: 4
title: macOS 构建说明（SDL3 + CMake）
description: 在 macOS 上使用 SDL3 依赖栈与 CMake + Ninja 构建《大灾变：净化协议》图形版与无头模拟目标。
---

# macOS 构建说明（SDL3 + CMake）

:::info[技术栈变更提示]
《大灾变：净化协议》已全面迁移至 **SDL3 + CMake + Ninja + `CMakePresets.json`**。旧版 `SDL2`、`USE_SDL3=OFF` 与 `CURSES` / `ImTui` 构建路径均已退役，请勿继续沿用旧参数。
:::

通用构建与验证规则以 [CCB-Docs：构建《净化协议》 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/build/overview/) 与 [平台矩阵 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/platforms/matrix/) 为准。

## 1. 工具链与 SDL3 依赖

1. 安装 Xcode Command Line Tools：

```bash
xcode-select --install
```

2. 安装基础构建工具（如通过 Homebrew）：

```bash
brew install cmake ninja pkg-config gettext
```

3. **SDL3 依赖栈**：《净化协议》桌面图形版需要 **SDL3 (>= 3.4.0)**、`SDL3_image`、`SDL3_ttf` 与 `SDL3_mixer`（以及着色器编译链）。官方 macOS CI 的完整通用库编译参数与编解码依赖配置见主仓库 [`.github/actions/setup-sdl3-stack-macos/action.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/actions/setup-sdl3-stack-macos/action.yml)，本地可安装或按相同前缀编译并将前缀加入 `CMAKE_PREFIX_PATH` 与 `PKG_CONFIG_PATH`。

## 2. 使用 CMake + Ninja Out-of-Tree 配置与编译

在《净化协议》仓库根目录执行（构建产物统一放入 `out/build/`，不污染源码树）：

```bash
# 配置图形版（SDL3 + 音频 + 本地化）
cmake -B out/build/macos-sdl3 -G Ninja \
  -DCMAKE_BUILD_TYPE=RelWithDebInfo \
  -DTILES=ON \
  -DSOUND=ON \
  -DCURSES=OFF \
  -DLOCALIZE=ON

# 编译 SDL3 图形客户端与无头验证程序
cmake --build out/build/macos-sdl3 --target cataclysm-tiles ccb_headless --parallel
```

如果只开发或验证 L0/L1 纯模拟逻辑，无需等待完整 SDL3 依赖栈即可秒级运行 Tier 1 独立测试：

```bash
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel
ctest --test-dir out/standalone --output-on-failure
```

## 3. 运行时资源与隔离用户目录

启动本地构建时建议指定独立 `--userdir`，避免与已安装发行版的配置和存档混淆：

```bash
./out/build/macos-sdl3/cataclysm-tiles --userdir /tmp/ccb-macos-test
```

确保从包含 `data/`、`gfx/` 与已编译 `.mo` 翻译目录的路径运行（或对应 `.app` 资源包结构）。若排查构建或着色器编译问题，请参阅 [SDL3 shader ↗](https://crimsoncrossbunker.github.io/CCB-Docs/resources/shaders/) 与 [调试与故障定位 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/debugging/)。
