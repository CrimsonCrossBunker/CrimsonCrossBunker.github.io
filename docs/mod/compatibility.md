---
sidebar_position: 5
title: 依赖与兼容
description: 在 mod.lua 中声明依赖与冲突，使用 mod_interactions、持久状态迁移与跨版本存档保护策略。
---

# 依赖与兼容

:::info[本课目标]
**完成标志**：加载器能按依赖顺序正确加载，跨 MOD 兼容仅在目标组合生效，更新 MOD 后旧存档不会因破坏性变更失效
:::

完整引擎级兼容契约请同步参阅：[Mod 兼容 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/mods/) 与 [存档兼容 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/save/)。

## 1. 在 `mod.lua` 声明依赖与冲突

在 Lua Platform v1 中，依赖与冲突通过根目录 `mod.lua` 的 `ccb.ModDefinition` 声明（`modinfo.json` 已对新 MOD 退役，仅保留给历史或测试数据兼容；EOC 也已从引擎彻底移除）：

```lua
local ccb = require("ccb")

return ccb.ModDefinition {
    id = "survivor_toolkit",
    name = ccb.content.text("幸存者工具箱"),
    version = "0.1.0",
    dependencies = { "dda", "another_required_mod" },
    conflicts = { "another_total_conversion" },
}
```

规则要点：

- `dependencies` 会强制调整加载顺序，确保前置 MOD 先完成注册；
- 核心内容可使用 `"dda"`（引擎通过 `mod_id_compat.h` 透明映射到核心包 `"ccb"`）；
- 不要把可选联动写成硬依赖，也不能出现自依赖或 `A → B → A` 循环依赖；
- `version` 用于作者标注与展示，加载器不会按语义版本号自动拒绝依赖；请在 README 写明测试过的《大灾变：净化协议》commit 与依赖版本；
- 只有两个 MOD 确实无法共存时才填写 `conflicts`。

## 2. 条件联动：`ccb.content.is_mod_active` 与 `mod_interactions`

当只希望在“另一个可选 MOD 已启用”时才增加兼容内容，有两种官方路径：

### 方式一：Lua 运行期条件判定

```lua
local ccb = require("ccb")

if ccb.content.is_mod_active("mindovermatter") then
    -- 注册仅在 mindovermatter 启用时才生效的配方或交互逻辑
end
```

### 方式二：按目录组织的 `mod_interactions/`

```text
survivor_toolkit/
├── mod.lua
├── main.lua
└── mod_interactions/
    └── mindovermatter/
        └── mom_compat.json
```

精确规则：

- 只有目录名与已加载 MOD 规范 ID **完全一致**的直接子目录会被读取；
- 普通内容先加载，所有 MOD 的 `mod_interactions/` 内容随后加载；
- 不支持 `a/b/` 这种嵌套多 MOD 条件目录；
- 加载来源内部会拼接成 `<mod_id>#<other_mod_id>`，因此 MOD ID 禁止包含 `#`。

## 3. 避免 ID 冲突与保护存档

- **统一前缀**：所有自有物品、配方、怪物、事件 Handler 与任务 ID 使用独立前缀（如 `st_practice_beacon`、`st_welcome`、`st_task_pulse`），发布前先核对核心库与热门 MOD；
- **严禁序列化瞬态句柄**：`ccb.state` 与 `ccb.tasks` 严禁存入 `GameHandle`、`MapTileToken` 或 Lua 函数；只存稳定字符串 ID、`TripointCoord` 与受限标量/稠密数组；
- **升级定时任务载荷**：当新版本 MOD 修改了持久任务的 `payload` 结构，注册迁移回调避免旧存档崩溃：

```lua
local ccb = require("ccb")

ccb.runtime.migrate_task_payload("st_pulse_tick", 1, 2, function(payload)
    payload.stage = payload.stage or 1
    return payload
end)
```

修改稳定性风险从低到高排序：

1. 调整描述、本地化文本或非持久数值；
2. 增加可选字段或向后兼容的 `ccb.state` 键（需提供默认值）；
3. 修改会进入存档的物品属性或容器结构；
4. 删除或重命名已进入存档的稳定 ID（无迁移数据时应保留过渡兼容定义）；
5. 直接从既有存档移除被世界依赖的整个 MOD。

## 4. 组合测试矩阵与《净化协议》/ CDDA 边界

| 组合 | 必测内容 |
|---|---|
| `ccb/dda + 当前 MOD` | 基础 `--check-mods`、加载与核心玩法 |
| `ccb/dda + 每个硬依赖 + 当前 MOD` | 依赖加载顺序与引用有效性 |
| `ccb/dda + 可选对象 + 当前 MOD` | `is_mod_active` 与 `mod_interactions` 兼容逻辑 |
| `当前 MOD + 冲突对象` | MOD 列表正确提示或阻止同时启用 |
| `上一版存档副本 + 新版 MOD` | 读档、定时任务迁移与旧物品可用性 |

《大灾变：净化协议》保留独立的 `Lua Platform v1` 公共契约与架构边界（详见 [ccb_platform_v1.d.lua ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua)）。不要直接假设 CDDA 上游 JSON/EOC 写法在《净化协议》中可用；若同步上游内容，先按 [CDDA JSON + EOC 迁入速查表 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/cdda-eoc-migration/) 改写后再实测。

下一课：[测试与发布](./test-and-publish)
