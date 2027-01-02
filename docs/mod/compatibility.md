---
sidebar_position: 5
title: 依赖、联动与存档兼容
description: 在 mod.lua 写清前置与冲突，做多 MOD 可选联动，并避免更新 MOD 时搞坏玩家老存档。
---

# 依赖、联动与存档兼容

自己玩的小脚本怎么改都行，但一旦发出来给别人装，最怕两件事：一是跟热门 MOD 一起开就报错，二是你发了个 `0.2.0` 更新，老玩家一升级存档直接读不出来。做好下面几条就能避开这两类坑（完整底层规则见 [CCB-Docs：Mod 兼容 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/mods/) 与 [存档兼容 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/save/)）。

## 1. 在 `mod.lua` 里写清前置依赖与互斥冲突

谁先加载、谁不能一起开，都在根目录 `mod.lua` 里声明：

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

写的时候记住这几条规矩：

- **`dependencies` 决定加载先后顺序**：写在里面的前置 MOD 一定会比你的 MOD 先跑完注册，这样你在 `copy_from` 或配方里引用它的物品才不会报找不到 ID。
- **游戏核心包写 `"dda"` 即可**：引擎内部会自动把它对应到《净化协议》核心内容包 `"ccb"`。
- **别把“可选联动”写进 `dependencies`**：只有没装对方就根本跑不起来的硬前置才放进 `dependencies`，同时严禁自己依赖自己或者 `A 依赖 B、B 又依赖 A`。
- **只有真没法共存才填 `conflicts`**：比如两个大型改版改了同一套底层规则，同时勾上必崩，才写进 `conflicts` 让游戏列表拦住玩家；平时尽量靠加专属 ID 前缀和事件钩子和平共处。
- **在 README 写清测试过的游戏版本**：`version` 字段主要给玩家和目录看，引擎不会只看版本号就自动拦截旧版依赖。

## 2. 做“装了某 MOD 才生效”的可选联动

比如你想做个兼容补丁：玩家如果同时开了心灵超能（`mindovermatter`），就多给一条联动合成配方；没开也能正常单跑。官方支持两种做法：

### 做法一：直接在 Lua 里用 `is_mod_active` 判断（最省事）

```lua
local ccb = require("ccb")

if ccb.content.is_mod_active("mindovermatter") then
    -- 只有本局世界同时启用了 mindovermatter 时，才注册下面这些联动配方或事件钩子
end
```

### 做法二：按对方 MOD ID 建 `mod_interactions/` 子目录

```text
survivor_toolkit/
├── mod.lua
├── main.lua
└── mod_interactions/
    └── mindovermatter/
        └── mom_compat.json
```

用这个目录时注意：
- 子文件夹名字必须和对方 MOD 的真实 `id` 一字不差；
- 游戏会先把所有已启用 MOD 的主体内容加载完，最后再统一扫一遍匹配的 `mod_interactions/<对方id>/`；
- 只认一层直接子目录，不支持 `mod_interactions/modA/modB/` 这种多层嵌套；
- 引擎记录加载来源时内部会拼成 `<你的mod_id>#<对方mod_id>`，所以任何 MOD 的 `id` 里都严禁带 `#` 号。

## 3. 怎么更新版本才不弄坏玩家的老存档

- **所有自建 ID 一律带你的专属前缀**：物品、配方、怪物、回调函数名、定时任务名全加上统一前缀（比如 `st_practice_beacon`、`st_welcome`、`st_pulse_tick`），从源头上杜绝和本体新版本或其他社区 MOD 撞名。
- **别往 `ccb.state` 和 `ccb.tasks` 里塞临时对象句柄**：`GameHandle`（角色/怪物/物品运行期句柄）、`MapTileToken` 和 Lua 函数只能在当次运行内存里用，一存档就会失效，引擎也禁止直接序列化它们。跨存档只能存字符串 ID、三维坐标 `TripointCoord`、数字、布尔值和普通表。
- **改了定时任务的数据结构时补一段升级函数**：假如你 `0.1.0` 版在存档里挂了 `version = 1` 的定时任务，`0.2.0` 版给任务参数表新增了 `stage` 字段，用 `migrate_task_payload` 写个三行转换，老存档升上来就能平滑接着跑：

```lua
local ccb = require("ccb")

ccb.runtime.migrate_task_payload("st_pulse_tick", 1, 2, function(payload)
    payload.stage = payload.stage or 1
    return payload
end)
```

平时改内容时，对老存档的影响从小到大差不多是这样：

1. **最安全**：只改名字翻译、描述文字、伤害/耗时等不写进存档结构的数值；
2. **很安全**：给 `ccb.state` 增加新字段，同时在代码里写好老档读不到该字段时的默认值（`state.foo or 默认值`）；
3. **要留神**：改动背包口袋容量结构，或者改已经发到玩家手里的容器/充能工具属性；
4. **最容易坏档**：直接删掉或改名某个已经被玩家造出来揣在兜里的物品/怪物 ID（真要废弃老物品，最好先留一个同 ID 的占位兼容定义，只把合成配方拿掉，免得老存档读档报错）。

## 4. 发更新前建议测哪几种组合

| 测试组合 | 主要看什么 |
|---|---|
| 只开 `核心 + 你的 MOD` | `--check-mods` 能不能过，有没有偷偷漏写某个硬依赖 |
| `核心 + 硬依赖 MOD + 你的 MOD` | 加载顺序和跨 MOD 引用正不正常 |
| `核心 + 可选联动 MOD + 你的 MOD` | `is_mod_active` 或 `mod_interactions/` 里的联动内容有没有生效 |
| `你的 MOD + 写了 conflicts 的冲突对象` | 新建世界勾选时能不能正常提示互斥拦截 |
| **拿上一版建的老测试档 + 换上新版 MOD** | 读档报不报错、兜里的老物品和定时任务还能不能接着用 |

都验稳当之后，看最后一篇 [打包检查与发布登记](./test-and-publish) 把它发出来。
