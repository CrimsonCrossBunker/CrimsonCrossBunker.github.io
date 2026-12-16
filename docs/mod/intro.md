---
sidebar_position: 1
title: MOD 制作入口
description: 使用唯一原生脚本与内容接口 Lua Platform v1（require("ccb")）开发并发布《大灾变：净化协议》MOD。
---

# MOD 制作入口

:::info[路线档案]
**适合**：想制作《大灾变：净化协议》MOD 的创作者　·　**前置**：会编辑文本文件（零 C++ 基础即可）　·　**最终成果**：一个通过校验并可登记到 CCB-MOD 的 Lua Platform v1 MOD
:::

《净化协议》当前只有一套原生内容定义与玩法脚本接口：**Lua Platform v1**（`local ccb = require("ccb")`）。

- 一个最小 MOD 只需要根目录 `main.lua`，可选的根目录 `mod.lua` 返回 `ccb.ModDefinition { ... }` 声明元数据与依赖；
- `ccb.content` 负责物品、配方、怪物、职业、地图生成等声明式内容定义；
- `ccb.runtime`、`ccb.services`、`ccb.dialogue`、`ccb.state` 与 `ccb.tasks` 负责事件钩子、领域服务、NPC 对话、持久状态与跨存档定时任务；
- **EOC（`effect_on_condition`）、Lua API v5、`game.*` 全局表与能力清单已全部移除**；静态 JSON 仅保留用于底层引擎配置与旧版静态数据兼容，不再推荐用于新 MOD 编写。

| 你要做什么 | 从这里开始 |
|---|---|
| 10 分钟写出第一个 Lua Platform v1 MOD | [创建第一个 Lua Platform v1 MOD](./first-mod) |
| 在 `CCB-Docs` 查看官方零基础入门 | [Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/) |
| 理解两阶段加载与生命周期架构 | [两阶段生命周期与运行时架构 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/lifecycle-and-architecture/) |
| 找 MOD、安装 MOD | [《净化协议》MOD 中心](/mods) |
| 登记作者仓库中的民间 MOD | [民间 MOD 登记说明 ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.zh-Hans.md) |

## 本站 MOD 学习路线

| 课程 | 你会完成 |
|---|---|
| [创建第一个 Lua Platform v1 MOD](./first-mod) | 建立 `main.lua` + 可选 `mod.lua`，配置 LuaLS 类型补全并完成 `--check-mods` 验证 |
| [使用 ccb.content 定义内容](./content) | 掌握 `*.data.lua` / `main.lua` 内容构建，并路由到 6 篇实战 Cookbook |
| [调试与验证](./debugging) | 使用 `luac -p`、`mod_sdk.py`、`--check-mods`、`ccb_headless` 与 `debug.log` 定位问题 |
| [依赖与兼容](./compatibility) | 用 `mod.lua` 声明依赖与冲突，使用 `mod_interactions`、持久状态迁移与存档兼容 |
| [测试与发布](./test-and-publish) | 核对发布清单、声明许可，发布干净压缩包并登记到 CCB-MOD |

## CCB-Docs 实战 Cookbook 与 7 卷 API 参考

深入开发时，直接查阅与引擎源码同步校验的 [CCB-Docs](https://crimsoncrossbunker.github.io/CCB-Docs/) 专题文档：

### 6 篇实战 Cookbook

| 专题 | 内容范围 |
|---|---|
| [物品、护甲、多口袋与配方/建造 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/items-and-recipes/) | `ccb.content.Item`、护甲分部、多 Pocket 容器、`Recipe` 与 `Construction` |
| [主动道具、增益效果、突变、CBM、法术与定时任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/active-items-buffs-and-tasks/) | `on_use`、`EffectType`、`Mutation`、`Bionic`、`Spell` 与 `ccb.tasks` |
| [怪物、特殊攻击、掉落组与地图生成 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/monsters-and-mapgen/) | `Monster`、特殊攻击、`extend_item_group`、`define_mapgen` 与刷怪 |
| [NPC 对话树、阵营、营地与任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/dialogue-and-missions/) | `ccb.dialogue` 类型化对话树、阵营、营地扩展与任务 |
| [事件钩子、交互拦截、持久状态与多人协同 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/hooks-state-and-coop/) | `ccb.runtime.on` / `hook`、`ccb.state` 与 Co-op Actor 所有权规范 |
| [CDDA JSON + EOC 迁入《净化协议》Lua 速查表 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/cdda-eoc-migration/) | 将上游 CDDA JSON 与 `effect_on_condition` 对照改写为 Lua Platform v1 |

### 7 卷生成式 API 参考

1. [入口与核心类型 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/entrypoint-and-core/)
2. [内容定义与构建器 (`ccb.content`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/content/)
3. [运行时与事件钩子 (`ccb.runtime`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/runtime-and-events/)
4. [领域服务接口 (`ccb.services`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/services/)
5. [NPC 对话系统 (`ccb.dialogue`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/dialogue/)
6. [状态、任务与界面表现 (`ccb.state` / `ccb.tasks` / `ccb.presentation`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/state-tasks-presentation/)
7. [完整类与函数索引 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/class-index/)

## Lua Platform v1、遗留静态 JSON 与 C++ 的边界

| 需求 | 权威方案 |
|---|---|
| 新物品、配方、怪物、职业、事件、钩子、对话与任务 | **Lua Platform v1**（`main.lua`、`*.data.lua`、`mod.lua`） |
| 底层引擎配置或尚未迁移的旧版静态兼容数据 | 静态 JSON（仅限无行为数据；参见 [JSON 契约总览 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/json/overview/)） |
| 仅在另一个 MOD 启用时加载兼容逻辑/数据 | `ccb.content.is_mod_active(mod_id)` 或 `mod_interactions/<对方 mod id>/` |
| 扩展引擎底层能力或修改渲染/输入管线 | C++17（L0–L3 四层架构）+ Native 绑定 |

:::warning[勿使用已移除接口]
不要为新 MOD 使用已移除的 **EOC（`effect_on_condition`）**、**Lua API v5**、`game.*` 全局表、能力权限清单或 `modinfo.json` 格式。所有公开签名以《净化协议》主仓库 [`data/lua/types/ccb_platform_v1.d.lua`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua) 为准。
:::

## 事实来源与仓库入口

发生文档与代码不一致时，按以下权威顺序核对，并在[提交 Issue](/docs/contribute/issues)反馈：

1. **当前《净化协议》源码与测试**：`src/scripting/lua_platform/` 与 `src/domains/systems/mod_manager*.cpp`；
2. **Lua Platform v1 契约与声明**：`data/lua/types/ccb_platform_v1.d.lua`、`data/lua/reference/ccb_platform_api_v1.json`、`data/lua/LUA_FIRST_PLATFORM.md`；
3. **内置完整示例与脚手架**：`data/mods/Lua_First_Example/`、`tools/create_lua_mod.py`、`tools/lua_api/mod_sdk.py`；
4. **[CCB-Docs 双语开发文档 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)**；
5. 本站中文入门教程（第三方文章和旧版 CDDA 教程不能覆盖《净化协议》当前契约）。

从[创建第一个 Lua Platform v1 MOD](./first-mod)开始。
