---
sidebar_position: 5
title: 代码贡献
description: 沿《大灾变：净化协议》四层架构、CMake 构建与三层测试金字塔完成代码开发与 PR 提交。
---

# 代码贡献

:::info[适合你吗？]
如果你想修复 C++17 引擎、四层架构边界、Native Lua 绑定、CMake 构建、Android 或 CI 问题，请走代码贡献路线。只制作物品、配方、怪物、对话或玩法内容时，优先使用零 C++ 编译的 [Lua Platform v1 MOD 教程](/docs/mod/intro)。
:::

## 开始前

1. 在 Issue、路线图或社区中选择一个边界明确的问题；较大设计先讨论范围。
2. 先阅读主仓库根 [`AGENTS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/AGENTS.md)、目标子系统嵌套 `AGENTS.md` 与 [《大灾变：净化协议》项目架构与四层边界 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/architecture/overview/)。
3. 按[开发者教程](/docs/dev/intro)使用 `CMake + Ninja + CMakePresets.json` 完成环境配置和一次基线构建。
4. 为任务建立独立功能分支，先写下可复现现状、受影响层级（`L0`–`L3`）和验收条件。

## 完整流程

- [准备开发环境](/docs/dev/environment)（Fork、`compile_commands.json`、LuaLS）
- [编译游戏](/docs/dev/build)（`CMakePresets.json`、`cataclysm-tiles`、`ccb_headless`、`ccb_sim`）
- [测试与调试](/docs/dev/testing)（Tier 1 `tests/standalone` → Tier 2 `ccb_headless` → Tier 3 `cata_test` + `tools/agent/`）
- [提交贡献](/docs/dev/contributing)（反巨石预拆分、`Responsible human`、`CCB-Docs` 单向同步）
- [完整 PR 提交教程](./pull-requests)

## CCB-Docs 权威路由

| 主题 | 权威参考 |
|---|---|
| 三轨新人导航 | [第一次贡献 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/getting-started/first-contribution/) |
| 编码、预拆分与核心规范 | [核心开发与贡献指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/) |
| 验证命令速查 | [验证快速入门 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/) |
| 责任人政策 | [Responsible human 与贡献责任 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/) |

所有技术细节以主仓库 `CONTRIBUTING.md`、`CMakePresets.json`、`ai/project-map.yml`、`ai/test-matrix.yml` 与 CI 工作流为准。

## 选择 Issue 与标签

开始实现前先阅读[提交 Issue](./issues)和[标签与分流规则](./labels)。适合首次贡献的任务通常带有 `good first issue`，需要社区协助的已确认任务通常带有 `help wanted`。

:::tip[不知道从哪里下手]
带上操作系统、CMake preset 和你感兴趣的子系统，到[开发贡献群或 Discord](/community)询问适合新贡献者的任务。
:::
