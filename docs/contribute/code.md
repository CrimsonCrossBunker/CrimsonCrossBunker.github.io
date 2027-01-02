---
sidebar_position: 5
title: 代码贡献
description: 修 C++17 引擎、Lua 绑定、SDL3 渲染、联机同步或 Android 端问题的上手顺序。
---

# 代码贡献

如果你想修 C++17 引擎底层、四层模块解耦、Lua C++ 绑定、SDL3 渲染与性能、多人联机同步、CMake 构建或 Android 触控端问题，走这条线。

> 如果你只是想加新武器、新护甲、新怪物、新配方、NPC 对话或事件机制，**不用碰 C++ 编译**，直接去 [MOD 制作指南](/docs/mod/intro) 用纯 Lua 写更快。

## 动手前按这四步准备

1. **挑一个范围清楚的具体问题**：可以先从主仓库挂了 `good first issue`、`help wanted` 的 [GitHub Issues](./issues) 或者 [社区在线 Bug 收集表](/team#bug-table) 里找已经附了坏档和稳定复现步骤的单子；如果想大改某个底层设计，先开 Issue 对齐方案再动手。
2. **先看一眼主仓库的模块边界说明**：读一遍源码根目录的 [`AGENTS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/AGENTS.md)、你要改的那个子目录下的局部 `AGENTS.md`，以及 [CCB-Docs：项目架构与四层边界 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/architecture/overview/)，弄清楚 `L0 → L3` 哪层不能反向引哪层的头文件。
3. **先把本地干净基线编译跑通**：照着本站的 [编译与开发教程](/docs/dev/intro)，用项目唯一使用的 `CMake + Ninja + CMakePresets.json` 在没改代码前先编过一次。
4. **单开分支、先复现再下刀**：切出独立功能分支后，先用最小测试或坏档把问题复现出来，改完跑过对应层级的测试再提 PR。

## 站内开发与提交流程目录

- [1. 准备开发环境](/docs/dev/environment)（Fork 仓库、生成 `compile_commands.json` 供 C++ 跳转、配置 LuaLS）
- [2. 编译游戏](/docs/dev/build)（选择 `CMakePresets.json` 预设，编译 `cataclysm-tiles`、`ccb_headless` 与独立测试）
- [3. 测试与调试](/docs/dev/testing)（三层测试金字塔：`tests/standalone` → `ccb_headless` → `cata_test` + `tools/agent/` 静态边界检查）
- [4. 代码规范与文件拆分要求](/docs/dev/contributing)（单文件 `<= 800` 行预拆分、`Responsible human` 与 `CCB-Docs` 同步规则）
- [5. 提交 Pull Request 完整步骤](./pull-requests)

## `CCB-Docs` 深入开发手册

写底层代码时常查的详细契约都在 **[CCB-Docs 开发文档 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)**（与主仓库源码同步校验）：

| 要查什么 | 直接点哪篇 |
|---|---|
| 新贡献者三轨分流导览 | [第一次贡献 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/getting-started/first-contribution/) |
| C++ 编码规范、大文件预拆分与禁止事项 | [核心开发与贡献指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/) |
| 各模块最快跑哪条测试命令 | [验证命令速查 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/) |
| AI 辅助写代码与真人负责制细则 | [Responsible human 与贡献责任 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/) |

配编译环境时卡住或者拿不准某个 Bug 该改哪一层，带上你的系统平台、用的 CMake preset 和报错日志，直接来 [开发讨论群（252513599）或 Discord](/community) 问就行。
