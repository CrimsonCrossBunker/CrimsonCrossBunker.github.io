---
sidebar_position: 1
title: 编译与开发总览
description: 了解《大灾变：净化协议》的四层单向依赖架构（L0–L3）、SDL3 与 Lua 接口，并直达 CCB-Docs 开发文档。
---

# 编译与开发总览

《大灾变：净化协议》底层采用 **C++17 + SDL3 + Lua（`require("ccb")`）** 技术栈，并把核心源码拆分为**四层单向依赖结构（L0–L3）**。这里列出本地配环境、编译和跑测试的上手步骤；各模块完整的接口说明以 **[CCB-Docs 开发文档 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)** 与主仓库根目录的 `AGENTS.md` 为准。

## 四层单向依赖结构（L0 → L3）

依赖方向只准从上层调下层，**底层代码严禁反向引用高层头文件或前端界面库**：

| 层级 | 源码目录 | 主要负责内容 | 隔离边界 |
|---|---|---|---|
| **L0** | `src/core/`、`src/protocol/` | 基础状态类型、非阻塞交互请求与应答结构、世界指令、组件结构与实体句柄 | 纯 C++17 基础库（`ccb_core` / `ccb_protocol`），不带任何模拟状态和界面依赖 |
| **L1** | `src/sim/`、`src/domains/`、`src/activities/` | 世界运行时、静态内容库、指令分发、脚本钩子注册表与 19 个玩法领域模块 | 编译为静态库 `ccb_sim`；不绑任何界面弹窗、旧版全局单例或多线程锁 |
| **L2** | `src/scripting/`、`src/session/` | Lua 原生接口绑定、有序静态数据加载、安全实体句柄，以及单机/回放/多人联机会话管理 | 与 L1 一起组成无窗口程序 `ccb_headless`，不引用 L3 渲染和弹窗代码 |
| **L3** | `src/legacy_frontends/` | SDL3 图形渲染、ImGui 界面、音频播放、菜单与输入交互 | 集中隔离在前端目录；旧版字符终端前端已停用退役 |

此外，`src/` 根目录已冻结不再新增杂散文件，旧版 JSON `EOC` 与玩家专属旧类已彻底移除，玩家和 NPC 统一共用同一套角色结构与会话状态。

## 上手步骤与常用手册

| 你要做的事 | 看哪篇 |
|---|---|
| Fork 仓库、建分支、配好编辑器代码跳转与 Lua 补全 | [1. 准备开发环境](./environment) |
| 用 `CMake + Ninja + CMakePresets.json` 编译图形版与无窗口模拟版 | [2. 编译游戏](./build) |
| 按改动范围选最快的测试层级与静态架构检查脚本 | [3. 测试与调试](./testing) |
| 了解单文件行数上限、大文件预拆分与真人负责人要求 | [4. 代码规范与提交要求](./contributing) |
| 查阅四层边界细节与子系统目录地图 | [CCB-Docs：项目架构总览 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/architecture/overview/) · [项目目录地图 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/architecture/project-map/) |

## 主仓库关键目录

| 目录或文件 | 作用 |
|---|---|
| `AGENTS.md` 与各子目录 `AGENTS.md` | 仓库与各个子模块的边界规矩和推荐测试命令 |
| `src/` | L0–L3 四层 C++17 源码、Lua 绑定与 SDL3 图形前端 |
| `data/lua/` 与 `data/mods/` | Lua 类型声明（`ccb_platform_v1.d.lua`）、55 个内置大型 MOD 与数据脚本 |
| `tests/standalone/` 与 `tests/` | 第一层秒级独立测试与第三层完整集成测试 |
| `tools/agent/` 与 `tools/lua_api/` | 架构边界检查、阻塞弹窗检查、文件行数检查与 Lua 接口校验脚本 |
| `CMakePresets.json` 与 `.github/workflows/` | 各系统平台统一编译预设与自动检查流水线 |

:::warning[禁止触碰的本地缓存路径]
切勿扫描、读取、索引或修改 `obj-lua/` 与 `tests/obj-lua/` 目录。
:::
