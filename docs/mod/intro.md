---
sidebar_position: 1
title: MOD 制作指南
description: 用 Lua Platform v1（require("ccb")）编写、调试并发布《大灾变：净化协议》社区 MOD。
---

# MOD 制作指南

在《大灾变：净化协议》里做 MOD 不需要会 C++，也不用重新编译游戏，有个趁手的文本编辑器（推荐 VS Code 配 Lua 插件）就能直接写。

目前游戏统一使用 **Lua Platform v1**（`local ccb = require("ccb")`）写 MOD：

- **目录极简**：一个最简单的 MOD 只要在文件夹根目录放一个 `main.lua` 就能跑；需要写清展示名称、版本号和前置依赖时，再加一个 `mod.lua` 返回 `ccb.ModDefinition { ... }`。
- **数据与玩法都在一套接口里**：`ccb.content` 用来定义物品、合成配方、护甲、怪物、职业、变异和地图生成；`ccb.runtime`、`ccb.services`、`ccb.dialogue`、`ccb.state` 和 `ccb.tasks` 用来挂载事件钩子、调用游戏功能、写 NPC 对话树、存跨档数据和跑定时任务。
- **旧版 JSON EOC 已移除**：原版那套写在 JSON 里的 `effect_on_condition`（EOC）、旧版 Lua API v5、`game.*` 全局表和 `modinfo.json` 都不再用于新 MOD；静态 JSON 现在只留给底层界面配置和少量历史静态数据兼容。

## 快速跳转

| 你想干什么 | 直接看哪篇 |
|---|---|
| 10 分钟跑通第一个最小 Lua MOD | [1. 创建第一个 Lua MOD](./first-mod) |
| 用 Lua 加一件新物品和合成配方 | [2. 用 ccb.content 加物品和配方](./content) |
| 不进图形界面快速查错、看日志和验存档 | [3. 调试与加载检查](./debugging) |
| 设置前置 MOD、可选联动和跨版本存档兼容 | [4. 依赖、联动与存档兼容](./compatibility) |
| 打包 ZIP 并登记到社区 MOD 目录 | [5. 打包检查与发布登记](./test-and-publish) |
| 安装别人做好的社区 MOD | [社区 MOD 页](/mods) |
| 登记你自己仓库里的社区 MOD | [社区 MOD 登记说明 ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.zh-Hans.md) |

## `CCB-Docs` 实战示例与完整 API 手册

本站这 5 篇教程负责带你把架子搭起来、跑通检查并发布；具体写某类复杂机制时，直接查和游戏源码同步生成的 **[CCB-Docs 开发文档 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)**，里面有现成代码可以照着改：

- **入门与运行机制**：
  - [Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/)
  - [两阶段加载与运行时结构 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/lifecycle-and-architecture/)
- **6 篇分主题实战示例（Cookbook）**：
  - [物品、护甲、多口袋容器与配方/建造 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/items-and-recipes/)
  - [主动道具、增益状态、突变、CBM、法术与定时任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/active-items-buffs-and-tasks/)
  - [怪物、特殊攻击、掉落组与地图生成 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/monsters-and-mapgen/)
  - [NPC 对话树、阵营、营地与任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/dialogue-and-missions/)
  - [事件钩子、动作拦截、持久状态与多人联机规范 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/hooks-state-and-coop/)
  - [上游 CDDA JSON + EOC 改写为《净化协议》Lua 对照表 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/cdda-eoc-migration/)
- **7 卷 API 字典（自动从源码生成）**：
  1. [入口与基础类型 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/entrypoint-and-core/)
  2. [内容定义与构建器 (`ccb.content`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/content/)
  3. [运行时与事件钩子 (`ccb.runtime`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/runtime-and-events/)
  4. [游戏领域服务 (`ccb.services`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/services/)
  5. [NPC 对话系统 (`ccb.dialogue`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/dialogue/)
  6. [持久状态、定时任务与界面提示 (`ccb.state` / `ccb.tasks` / `ccb.presentation`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/state-tasks-presentation/)
  7. [全部类与函数索引 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/class-index/)

## 遇到文档和代码对不上时看哪里

网上的老版 CDDA JSON/EOC 教程不能直接套用在本分支上。如果怀疑某个字段名或函数参数变了，按下面顺序查最准（发现本站教程过时也欢迎提 [Issue](/docs/contribute/issues)）：

1. 主仓库类型声明文件 [`data/lua/types/ccb_platform_v1.d.lua`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua) 与 `data/lua/reference/ccb_platform_api_v1.json`；
2. 主仓库自带的完整示例 `data/mods/Lua_First_Example/`，以及脚手架脚本 `tools/create_lua_mod.py`、`tools/lua_api/mod_sdk.py`；
3. 主仓库 C++ 绑定源码 `src/scripting/lua_platform/` 与加载器 `src/domains/systems/mod_manager*.cpp`。

准备动手的话，直接翻到 [创建第一个 Lua MOD](./first-mod)。
