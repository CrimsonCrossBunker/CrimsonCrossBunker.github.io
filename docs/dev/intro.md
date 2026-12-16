---
sidebar_position: 1
title: 开发者教程总览
description: 理解《大灾变：净化协议》四层架构（L0–L3）、SDL3 与 Lua Platform v1，并导航至 CCB-Docs 核心开发文档。
---

# 开发者教程

:::info[路线档案]
**适合**：准备修改 C++17 引擎、构建系统、Native Lua 绑定或基础设施的贡献者　·　**前置**：Git 与命令行基础　·　**权威手册**：[CCB-Docs 双语开发文档 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)
:::

现代《大灾变：净化协议》采用 **C++17 + SDL3 + Lua Platform v1（`require("ccb")`）** 技术栈，并将核心引擎重整为**四层单向依赖架构（L0–L3）**。本栏目提供快速入门与路由；完整架构规范、构建细节与门禁契约以 [CCB-Docs](https://crimsoncrossbunker.github.io/CCB-Docs/) 及主仓库 `AGENTS.md` 为准。

## 四层单向依赖架构（L0 → L3）

依赖方向严格单向向下：**高层可调用低层，低层严禁反向包含高层或链接前端 UI 库**。

| 层级 | 目录 | 核心类型与职责 | 隔离边界 |
|---|---|---|---|
| **L0** | `src/core/`、`src/protocol/` | `ccb::core::status`、`ChoiceSpec`、`ChoiceAnswer`、`WorldCommand`、`CommandResult`、`component_schema`、`actor_handle` | C++17 基础库（`ccb_core` / `ccb_protocol`），零模拟状态与 UI 依赖 |
| **L1** | `src/sim/`、`src/domains/`、`src/activities/` | `WorldRuntime`、`ContentDatabase`、`CommandDispatcher`、`ChoiceSession`、`IScriptHookRegistry`、`component_codec` 与 19 个领域模块 | 编译为静态库 `ccb_sim`；**零 UI、零 `g->`/`avatar`、零多线程同步原语** |
| **L2** | `src/scripting/`、`src/session/` | `Lua Platform v1`（`sol2` 绑定、`ordered_data_session`、代际安全 `game_handle`）与 `WorldSession` / 回放 / 多人联机会话 | 与 L1 一起组成无界面程序 `ccb_headless`；不得包含 L3 渲染/弹窗头 |
| **L3** | `src/legacy_frontends/` | SDL3 GPU 渲染、ImGui、音频、`ui_adaptor`、菜单与对话框消费 `ChoiceSpec` | 隔离在 `legacy_frontends/`；`CURSES` 与 `ImTui` 已冻结/退役 |

此外，`src/` 根目录文件数冻结在 `<= 5` 边界内，**`EOC`（`effect_on_condition`）与 `class avatar` 已彻底移除**：玩家与 NPC 共用同构 `Character`，玩家会话态归入 `PlayerSessionState`。

## 学习与文档导航

| 课程 / 入口 | 完成标志 / 用途 |
|---|---|
| [准备开发环境](./environment) | 建立 Fork、分支、CMake `compile_commands.json` 与 LuaLS 配置 |
| [编译游戏](./build) | 使用唯一构建系统 `CMake + Ninja + CMakePresets.json` 构建目标 |
| [测试与调试](./testing) | 运行三层测试金字塔（`tests/standalone` → `ccb_headless` → `cata_test`）与 `tools/agent/` 门禁 |
| [提交贡献](./contributing) | 遵守反巨石限制、指定 `Responsible human` 并提交规范 PR |
| [架构与四层边界 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/architecture/overview/) | 深入阅读 L0–L3 架构、扩展契约卡与链接墙约束 |
| [项目地图与权威边界 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/architecture/project-map/) | 按子系统查询 `ai/project-map.yml`、测试路由与文件边界 |

## 仓库核心目录速览

| 目录 | 职责 |
|---|---|
| `AGENTS.md` & `*/AGENTS.md` | 仓库与各子系统的本地规则、边界和验证入口 |
| `src/` | 四层 C++17 引擎、模拟领域、`Lua Platform v1` 绑定与 SDL3 前端 |
| `data/lua/` & `data/mods/` | `Lua Platform v1` 契约（`ccb_platform_v1.d.lua`）、内置 MOD 与 `*.data.lua` |
| `tests/standalone/` & `tests/` | Tier 1 独立 L0/L1 测试与 Tier 3 Catch2 核心集成测试 |
| `tools/agent/` & `tools/lua_api/` | 架构边界、零弹窗审计、反巨石棘轮与 Lua 契约检查脚本 |
| `CMakePresets.json` & `.github/workflows/` | 全平台 CMake 预设与 CI 验证矩阵 |

:::warning[禁止扫描的路径]
严禁扫描、索引、读取或修改本地构建缓存目录 `obj-lua/` 与 `tests/obj-lua/`。
:::
