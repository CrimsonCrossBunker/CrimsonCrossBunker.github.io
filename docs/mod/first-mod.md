---
sidebar_position: 2
title: 创建第一个 Lua Platform v1 MOD
description: 在《大灾变：净化协议》中建立 main.lua 与可选 mod.lua，配置 LuaLS 智能补全并通过命令行加载检查。
---

# 创建第一个 Lua Platform v1 MOD

:::info[本课目标]
**完成标志**：完成 `mods/survivor_toolkit/` 目录创建、Lua 语法与 LuaLS 检查，并使用 `--userdir ... --check-mods survivor_toolkit` 成功通过加载验证
:::

从零编写一个完整入门流程，还可以直接对照官方参考：[Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/)。

## 1. 选择安装位置

《净化协议》会扫描内置 MOD 目录与用户 MOD 目录：

| 位置 | 适合 |
|---|---|
| 源码仓库 `data/mods/<目录>/` | 准备提交进《净化协议》的内置 MOD |
| 游戏安装目录 `mods/<目录>/` | 便携安装、随这份游戏一起移动 |
| `USER_DIR/mods/<目录>/` | 个人开发与测试 MOD，游戏更新时不易被覆盖 |

推荐目录结构：

```text
mods/
└── survivor_toolkit/
    ├── main.lua
    └── mod.lua        # 可选，用于显式声明 ID、版本与依赖
```

Lua Platform v1 MOD **不需要** `modinfo.json`、`manifest.json` 或单独的 `lua/` 子目录。若省略 `mod.lua`，引擎默认以目录名 `survivor_toolkit` 作为 MOD ID、以 `main.lua` 作为入口。

## 2. 编写最小入口 `main.lua`

在 `mods/survivor_toolkit/main.lua` 写入：

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1,
    "需要《大灾变：净化协议》Lua Platform v1，当前为 " .. tostring(ccb.platform_version))

ccb.runtime.handler("st_welcome", function()
    ccb.services.message("幸存者工具箱已通过 Lua Platform v1 加载。")
end, 1)

ccb.runtime.on("world_ready", "st_welcome")
```

这里做了三件事：

1. 通过唯一入口 `require("ccb")` 取得当前 MOD 专属的 `CcbPlatformV1` 表，并校验 `ccb.platform_version == 1`；
2. 用 `ccb.runtime.handler(id, callback, payload_version)` 注册命名回调；
3. 用 `ccb.runtime.on("world_ready", "st_welcome")` 订阅世界就绪生命周期事件，并在进入世界后输出提示。

## 3. 编写可选元数据 `mod.lua`

需要显式声明展示名称、作者、版本号或依赖顺序时，在根目录新增 `mods/survivor_toolkit/mod.lua`：

```lua
local ccb = require("ccb")

return ccb.ModDefinition {
    id = "survivor_toolkit",
    name = ccb.content.text("幸存者工具箱"),
    description = ccb.content.text("用于学习《净化协议》Lua Platform v1 的小型 MOD。"),
    category = "items",
    version = "0.1.0",
    authors = { "你的名字" },
    maintainers = { "你的 GitHub 用户名" },
    dependencies = { "dda" },
}
```

### `ModDefinition` 常用字段说明

| 字段 | 类型 | 作用 |
|---|---|---|
| `id` | `string` | 稳定 MOD 唯一 ID（1–256 字节，不能包含 `#`）；省略时默认取目录名 |
| `name` | `string \| LocalizedText` | MOD 列表显示名；推荐用 `ccb.content.text(...)` 支持延迟翻译 |
| `description` | `string \| LocalizedText` | 选择界面的说明文本 |
| `category` | `string` | 列表分类（见下表） |
| `version` | `string` | 作者维护的版本号字符串（1–128 字节） |
| `authors` / `maintainers` | `string[]` | 各自去重的作者与维护者数组 |
| `dependencies` | `string[]` | 必须先加载的 MOD ID 列表；核心内容可使用 `"dda"`（由引擎自动映射至核心包 `"ccb"`） |
| `conflicts` | `string[]` | 不能同时启用的 MOD ID 列表 |
| `entry` | `string` | 自定义入口文件相对路径（默认 `"main.lua"`） |
| `data_path` / `ordered_data_files` | `string` / `boolean` | 配合 `*.data.lua` 有序静态数据目录使用 |
| `obsolete` | `boolean` | 仅对旧存档可见，新世界禁止选中 |

当前加载器支持的合法 `category` 包括：`total_conversion`、`content`、`items`、`creatures`、`misc_additions`、`buildings`、`vehicles`、`rebalance`、`magical`、`item_exclude`、`monster_exclude`、`graphical`、`accessibility`。

## 4. 配置 VS Code / LuaLS 智能补全

《净化协议》主仓库提供 [`data/lua/types/ccb_platform_v1.d.lua`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua) 完整 LuaLS 类型声明，配合官方工具可一键获得补全与参数诊断：

```bash
# 方式一：直接从完整模板创建新 MOD（自动生成 .luarc.json 与 .ccb-sdk/）
python3 tools/create_lua_mod.py /tmp/ccb-mod-test/mods/survivor_toolkit --template complete

# 方式二：为已有 MOD 目录初始化 LuaLS 声明快照并运行静态类型检查
python3 tools/lua_api/mod_sdk.py init /tmp/ccb-mod-test/mods/survivor_toolkit \
  --declarations /path/to/Cataclysm-Cleanwater-Bomb/data/lua/types/ccb_platform_v1.d.lua
python3 tools/lua_api/mod_sdk.py check /tmp/ccb-mod-test/mods/survivor_toolkit
```

`.luarc.json` 和 `.ccb-sdk/` 仅用于编辑器与 `lua-language-server` 检查，游戏运行时不会读取它们。

## 5. 命令行加载验证

先检查 Lua 语法，再用隔离用户目录让《净化协议》实际校验该 MOD：

```bash
# 1. 本地 Lua 语法检查
/usr/bin/luac -p - < mods/survivor_toolkit/mod.lua
/usr/bin/luac -p - < mods/survivor_toolkit/main.lua

# 2. 使用隔离用户目录运行 --check-mods
mkdir -p /tmp/ccb-mod-test/config /tmp/ccb-mod-test/mods
cp -r mods/survivor_toolkit /tmp/ccb-mod-test/mods/
./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit
```

命令以退出码 `0` 结束，代表 MOD 已被发现、元数据有效且 `main.lua` 事务注册无误。接着再启动游戏新建测试世界，确认屏幕消息提示“幸存者工具箱已通过 Lua Platform v1 加载。”。

:::tip[常见排查]
- 若提示找不到 MOD，检查目录是否位于当前 `--userdir` 下的 `mods/survivor_toolkit/`；
- 若出现 `mod.lua` 解析错误，优先检查 `return ccb.ModDefinition { ... }` 是否有拼写错误、非法 `category` 或多余的 `modinfo.json`；
- 更多无界面仿真命令见 [Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/)。
:::

下一课：[使用 ccb.content 定义内容](./content)
