---
sidebar_position: 3
title: 使用 ccb.content 定义内容
description: 使用 Lua Platform v1（ccb.content）定义物品、配方、怪物、对话与钩子，并快速直达 6 篇实战 Cookbook。
---

# 使用 ccb.content 定义内容

:::info[本课目标]
**完成标志**：理解《大灾变：净化协议》两阶段内容定义模型，用纯 Lua 写出一个物品与一条配方，并通过 `--check-mods` 与游戏内制作验证
:::

在《净化协议》中，**Lua Platform v1（`ccb.content`）** 是定义游戏内容的原生入口，不再使用 `effect_on_condition`（EOC）或 `doc/JSON/` 旧式手动字段拼装。

## 1. 两阶段内容模型（`*.data.lua` 与 `main.lua`）

| 阶段 / 文件 | 主要接口 | 适用场景 |
|---|---|---|
| **Stage 1：有序静态数据**（`*.data.lua`，需在 `mod.lua` 启用 `ordered_data_files = true`） | `ccb.content.define_item`、`define_construction`、`define_monster`、`define_mapgen` 等 | 纯静态声明数据，支持引擎 FlatBuffer 缓存加速冷启动 |
| **Stage 2：事务化构造器**（`main.lua` 及其 `require` 的子模块） | `ccb.content.Item`、`Recipe`、`Requirement`、`Monster` + `ccb.content.add(...)` | 链式构造对象并绑定 `on_use` / `on_complete` 运行时回调；校验失败自动逆序回滚 |

详细机制见 [两阶段生命周期与运行时架构 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/lifecycle-and-architecture/)。

## 2. 从真实契约查起

不要凭记忆猜测字段或沿用旧版 CDDA JSON 写法。在《净化协议》源码仓库中按需查询权威接口与内置示例：

```bash
rg -n "class ItemDefinitionOptions|class RecipeDefinitionOptions" data/lua/types/ccb_platform_v1.d.lua
ls data/mods/Lua_First_Example/content/
```

推荐拆分组织（目录结构由作者自定，通过普通 Lua `require(...)` 加载）：

```text
survivor_toolkit/
├── mod.lua
├── main.lua
└── content/
    └── beacon.lua
```

## 3. 定义物品与配方（纯 Lua 垂直切片）

新建 `mods/survivor_toolkit/content/beacon.lua`：

```lua
local M = {}

function M.register(ccb)
    local content = ccb.content

    local beacon = content.Item {
        id = "st_practice_beacon",
        name = content.plural_text("练习信标", "练习信标"),
        description = content.text("一个用于验证 Lua Platform v1 加载与配方的简易信标。"),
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

然后在 `mods/survivor_toolkit/main.lua` 中加载注册：

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1)

local beacon_content = require("content.beacon")
beacon_content.register(ccb)
```

### 关键设计说明

- **统一 ID 前缀**：全部自有定义（如 `st_practice_beacon`）保持一致的短前缀 `st_`，避免与本体或其他 MOD 冲突；
- **组件语义**：`recipe:component("scrap", 1)` 表示必需组件（“且”），`recipe:component_any { ... }` 表示多选一替代组件（“或”）；
- **原生本地化**：静态文本使用 `ccb.content.text(...)` 与 `ccb.content.plural_text(...)` 延迟翻译，无需手写 JSON 翻译标记；
- **继承修改**：如需基于现有物品增量修补而非整份复制，在构造选项中使用 `copy_from = "<目标 id>"`（完整参数见 [ccb.content API 参考 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/reference/content/)）。

## 4. 6 篇实战 Cookbook 直达路由

不同玩法领域在 `CCB-Docs` 都有可直接对照改写的完整 Lua 示例：

| 你想实现的内容 | 直达 Cookbook | 核心接口 |
|---|---|---|
| 武器、护甲、多 Pocket 容器、合成/拆解配方与建造 | [物品、护甲、多口袋与配方/建造 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/items-and-recipes/) | `Item`、`armor_portion`、`container_pocket`、`Recipe`、`Construction` |
| 主动物品、增益效果、突变、CBM、法术与定时任务 | [主动道具、增益效果、突变、CBM、法术与定时任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/active-items-buffs-and-tasks/) | `on_use`、`EffectType`、`Mutation`、`Bionic`、`Spell`、`ccb.tasks` |
| 怪物、特殊攻击、物品掉落组与程序化地图生成 | [怪物、特殊攻击、掉落组与地图生成 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/monsters-and-mapgen/) | `Monster`、`MonsterAttack`、`extend_item_group`、`define_mapgen` |
| 类型化 NPC 对话树、派系、营地与任务 | [NPC 对话树、阵营、营地与任务 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/dialogue-and-missions/) | `ccb.dialogue`、`Faction`、`Mission`、`ccb.services.camps` |
| 事件订阅、行为拦截、持久状态与多人协同规范 | [事件钩子、交互拦截、持久状态与多人协同 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/hooks-state-and-coop/) | `ccb.runtime.on` / `hook`、`ccb.state`、Co-op 所有权规则 |
| 将上游 CDDA JSON 与 EOC 改写迁入《净化协议》 | [CDDA JSON + EOC 迁入《净化协议》Lua 速查表 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/cdda-eoc-migration/) | CDDA JSON / EOC 到 Lua Platform v1 逐项对照表 |

:::note[静态 JSON 的定位]
JSON 在《净化协议》中仅保留用于引擎底层配置（UI、按键、配色、字体等）及遗留静态内容兼容（如部分尚未迁完的 `mapgen` / `vehicles` 静态定义），**EOC 已完全移除**。详情参阅 [JSON 契约总览 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/json/overview/)。
:::

下一课：[调试与验证](./debugging)
