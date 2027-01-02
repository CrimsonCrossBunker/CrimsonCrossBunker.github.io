---
sidebar_position: 3
title: 用 ccb.content 加物品和配方
description: 用 Lua 定义一件新物品和合成配方，了解两阶段数据加载与常用实战示例。
---

# 用 ccb.content 加物品和配方

在《大灾变：净化协议》里新增物品、装备、怪物和配方都通过 `ccb.content` 完成，不用再去翻旧版 CDDA 的 JSON 字段表或拼 EOC。

## 1. 两种定义内容的方式（`*.data.lua` 与 `main.lua`）

引擎加载 MOD 内容分前后两步，按你的需求选就行：

| 加载阶段 | 写在什么文件 | 常用写法 | 什么时候用 |
|---|---|---|---|
| **第一阶段：纯静态数据** | `*.data.lua`（需在 `mod.lua` 里开 `ordered_data_files = true`） | `ccb.content.define_item`、`define_construction`、`define_monster`、`define_mapgen` 等 | 只有大量纯静态数值定义、不挂 Lua 回调函数时用，引擎能直接缓存加速启动 |
| **第二阶段：链式构建 + 挂回调** | `main.lua` 以及它 `require` 进来的子文件 | `ccb.content.Item`、`Recipe`、`Requirement`、`Monster` 配合 `ccb.content.add(...)` | 最常用：既能定义物品配方，又能顺手挂 `on_use` 等运行时脚本；中间哪条写错了会自动整批撤回，不留半截坏数据 |

两边更详细的执行顺序见 [CCB-Docs：两阶段生命周期与运行时架构 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/lifecycle-and-architecture/)。

## 2. 动手前怎么查字段名

别靠猜也别硬套旧版 JSON 字段名。直接在主仓库的 `ccb_platform_v1.d.lua` 类型声明或内置示例 `Lua_First_Example` 里搜一下就一清二楚：

```bash
rg -n "class ItemDefinitionOptions|class RecipeDefinitionOptions" data/lua/types/ccb_platform_v1.d.lua
ls data/mods/Lua_First_Example/content/
```

文件拆分完全按普通 Lua 模块习惯来就行，比如在 `survivor_toolkit` 下建个 `content/` 文件夹专门放物品文件：

```text
survivor_toolkit/
├── mod.lua
├── main.lua
└── content/
    └── beacon.lua
```

## 3. 写一个“练习信标”物品和它的合成配方

新建 `mods/survivor_toolkit/content/beacon.lua`：

```lua
local M = {}

function M.register(ccb)
    local content = ccb.content

    local beacon = content.Item {
        id = "st_practice_beacon",
        name = content.plural_text("练习信标", "练习信标"),
        description = content.text("用来测试 Lua 物品定义与合成流程的小工具。"),
        symbol = "!",
        color = "light_cyan",
        category = "tools",
    }
    beacon:mass_grams(250)
    beacon:volume_ml(250)
    beacon:price_cents(400)
    beacon:material("plastic", 1)
    content.add(beacon)

    local recipe = content.Recipe {
        id = "st_practice_beacon",
        result = "st_practice_beacon",
        category = "CC_OTHER",
        subcategory = "CSC_OTHER_OTHER",
        skill = "fabrication",
        difficulty = 0,
        duration_moves = 300,
        autolearn = true,
    }
    recipe:component_any {
        { id = "plastic_chunk", count = 1 },
        { id = "plastic_sheet", count = 1 },
    }
    recipe:component("scrap", 1)
    content.add(recipe)
end

return M
```

再把 `mods/survivor_toolkit/main.lua` 改成调用它：

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1)

local beacon_content = require("content.beacon")
beacon_content.register(ccb)
```

跑一遍上一节教的 `--check-mods survivor_toolkit` 通过后，进游戏带一块塑料块（`plastic_chunk`）和一块废金属（`scrap`），按 `&` 打开制作菜单就能搜到并搓出“练习信标”了。

### 写的时候注意四点

- **自己的 ID 统一加短前缀**：像上面的 `st_practice_beacon`，整个 MOD 的物品、配方、怪物、事件回调都固定用 `st_` 这类短前缀开头，不容易和游戏本体或其他社区 MOD 撞名。
- **配方材料里的“且”和“或”**：`recipe:component("scrap", 1)` 是必须消耗 1 个废金属；`recipe:component_any { ... }` 是列表里任选一种能凑够数就行（比如 1 个塑料块**或** 1 张塑料片）。
- **显示文本用 `content.text` 包起来**：物品名字和简介用 `content.text(...)` / `content.plural_text(...)`，以后就能直接接入多语言翻译，不用手写旧版翻译标记。
- **在已有物品基础上微调**：不想从零填所有属性时，可以在构造表里加 `copy_from = "<原物品 id>"` 继承现成物品再改差异项（全部可用方法见 [ccb.content API 参考 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/content/)）。

## 4. 想写护甲、怪物、法术或对话看哪篇

更复杂的玩法在 `CCB-Docs` 都有写好的分类示例，直接点过去照着改最快：

| 你要写的东西 | 对应示例文档 | 主要用到的接口 |
|---|---|---|
| 武器、护甲分部、多口袋背包、拆解配方与地形建造 | [物品、护甲、多口袋与配方/建造 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/items-and-recipes/) | `Item`、`armor_portion`、`container_pocket`、`Recipe`、`Construction` |
| 主动使用道具、Buff 状态、变异、CBM 义体、法术与定时任务 | [主动道具、增益效果、突变、CBM、法术与定时任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/active-items-buffs-and-tasks/) | `on_use`、`EffectType`、`Mutation`、`Bionic`、`Spell`、`ccb.tasks` |
| 新怪物、怪物特殊技能、往现有掉落组塞战利品、自定义建筑刷新 | [怪物、特殊攻击、掉落组与地图生成 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/monsters-and-mapgen/) | `Monster`、`MonsterAttack`、`extend_item_group`、`define_mapgen` |
| NPC 对话分支、阵营关系、幸存者营地与任务链 | [NPC 对话树、阵营、营地与任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/dialogue-and-missions/) | `ccb.dialogue`、`Faction`、`Mission`、`ccb.services.camps` |
| 监听/拦截游戏动作、跨存档存变量、兼容多人联机 | [事件钩子、交互拦截、持久状态与多人协同 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/hooks-state-and-coop/) | `ccb.runtime.on` / `hook`、`ccb.state`、联机角色归属规则 |
| 把老的 CDDA JSON + EOC 模组移植过来 | [CDDA JSON + EOC 迁入《净化协议》Lua 速查表 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/cdda-eoc-migration/) | JSON / EOC 与 Lua 写法逐项对照 |

写多了难免碰到报错或字段填错，下一篇看 [调试与加载检查](./debugging)。
