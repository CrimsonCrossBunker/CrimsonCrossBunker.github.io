---
sidebar_position: 2
title: 创建第一个 Lua MOD
description: 建一个带 main.lua 和 mod.lua 的最小 MOD，配好编辑器代码提示并跑通命令行加载检查。
---

# 创建第一个 Lua MOD

这一节我们动手建一个叫 `survivor_toolkit`（幸存者工具箱）的最小 MOD：进世界时在消息栏刷出一行欢迎提示，并学会怎么在不开游戏窗口的情况下用命令行验过加载。完整底层细节也可对照 [CCB-Docs：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/)。

## 1. MOD 文件夹放哪儿

游戏启动时会扫下面三个位置的 `mods/` 目录：

| 存放目录 | 适合干什么 |
|---|---|
| 用户数据目录 `USER_DIR/mods/<目录名>/` | 平时自己写和调试社区 MOD 首选这里，更新游戏本体时不会被覆盖 |
| 游戏解压目录 `mods/<目录名>/` | 随便携版游戏一起打包带走 |
| 源码仓库 `data/mods/<目录名>/` | 准备向官方主仓库提 PR 申请内置的 MOD |

目录结构只需要这样：

```text
mods/
└── survivor_toolkit/
    ├── main.lua
    └── mod.lua        # 可选：用来写中文显示名、作者、版本号和前置依赖
```

注意：**不要**建 `modinfo.json`、`manifest.json`，也不用套一层 `lua/` 子文件夹。如果不写 `mod.lua`，游戏默认把文件夹名 `survivor_toolkit` 当作 MOD ID，直接找根目录下的 `main.lua` 运行。

## 2. 写入口文件 `main.lua`

新建 `mods/survivor_toolkit/main.lua`：

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1,
    "需要《大灾变：净化协议》Lua Platform v1，当前为 " .. tostring(ccb.platform_version))

ccb.runtime.handler("st_welcome", function()
    ccb.services.message("幸存者工具箱已加载。")
end, 1)

ccb.runtime.on("world_ready", "st_welcome")
```

这几行代码干了三件事：

1. `require("ccb")` 拿到当前 MOD 的接口表，并用 `assert` 确认平台接口版本是 `1`；
2. `ccb.runtime.handler("st_welcome", ..., 1)` 注册一个名字叫 `st_welcome` 的回调函数；
3. `ccb.runtime.on("world_ready", "st_welcome")` 让游戏在进入世界准备就绪时触发刚才注册的函数，往消息栏打印一句话。

## 3. 写展示信息与依赖 `mod.lua`（推荐）

想在新建世界的模组列表里显示漂亮的中文名、分类、作者和依赖顺序，就在同目录加一个 `mods/survivor_toolkit/mod.lua`：

```lua
local ccb = require("ccb")

return ccb.ModDefinition {
    id = "survivor_toolkit",
    name = ccb.content.text("幸存者工具箱"),
    description = ccb.content.text("用于练习《净化协议》Lua MOD 编写的示例模组。"),
    category = "items",
    version = "0.1.0",
    authors = { "你的名字" },
    maintainers = { "你的 GitHub 用户名" },
    dependencies = { "dda" },
}
```

### `ModDefinition` 常用字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | `string` | MOD 的唯一内部标识（1–256 字节，**不能含 `#`**）；不填就默认取文件夹名 |
| `name` | `string \| LocalizedText` | 游戏列表里显示的名字；用 `ccb.content.text(...)` 包起来支持多语言翻译 |
| `description` | `string \| LocalizedText` | 列表右侧显示的简介 |
| `category` | `string` | 模组列表分类（可选值见下方列表） |
| `version` | `string` | 版本号字符串（1–128 字节），方便玩家核对更新 |
| `authors` / `maintainers` | `string[]` | 作者与当前维护者名单（各自不能有重复项） |
| `dependencies` | `string[]` | 必须排在它前面先加载的 MOD ID；核心游戏内容填 `"dda"`（引擎会自动映射到核心包 `"ccb"`） |
| `conflicts` | `string[]` | 互斥、不能同时勾选的 MOD ID 列表 |
| `entry` | `string` | 自定义入口脚本相对路径，不填默认就是 `"main.lua"` |
| `data_path` / `ordered_data_files` | `string` / `boolean` | 配合 `*.data.lua` 批量加载纯静态数据时使用 |
| `obsolete` | `boolean` | 标为停用：只有已启用它的老存档还看得到，新建世界不让选 |

`category` 只能填以下合法值之一，填别的会被加载器直接报错拦下：
`total_conversion`、`content`、`items`、`creatures`、`misc_additions`、`buildings`、`vehicles`、`rebalance`、`magical`、`item_exclude`、`monster_exclude`、`graphical`、`accessibility`。

## 4. 给 VS Code 配上代码自动补全

主仓库自带完整的类型声明文件 [`data/lua/types/ccb_platform_v1.d.lua`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua)。手头有主仓库源码时，跑一条脚本就能自动配好 VS Code 的 `Lua`（`lua-language-server`）插件提示和拼写检查：

```bash
# 方法一：直接用脚手架生成带完整配置的新 MOD 目录
python3 tools/create_lua_mod.py /tmp/ccb-mod-test/mods/survivor_toolkit --template complete

# 方法二：给已经建好的 MOD 目录补上类型声明并跑一次静态检查
python3 tools/lua_api/mod_sdk.py init /tmp/ccb-mod-test/mods/survivor_toolkit \
  --declarations /path/to/Cataclysm-Cleanwater-Bomb/data/lua/types/ccb_platform_v1.d.lua
python3 tools/lua_api/mod_sdk.py check /tmp/ccb-mod-test/mods/survivor_toolkit
```

生成的 `.luarc.json` 和 `.ccb-sdk/` 只给编辑器看，游戏运行时会忽略它们。

## 5. 用命令行验一下能不能正常加载

先用 `luac` 看一眼有没有低级语法错，再用 `--userdir` 指一个干净临时目录跑 `--check-mods`（这样不会弄乱你平时玩游戏的正式存档）：

```bash
# 1. 检查 Lua 语法
/usr/bin/luac -p - < mods/survivor_toolkit/mod.lua
/usr/bin/luac -p - < mods/survivor_toolkit/main.lua

# 2. 放进临时用户目录，让游戏实测加载该 MOD
mkdir -p /tmp/ccb-mod-test/config /tmp/ccb-mod-test/mods
cp -r mods/survivor_toolkit /tmp/ccb-mod-test/mods/
./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit
```

只要命令退出码是 `0`、终端没报错，就说明 `mod.lua` 元数据和 `main.lua` 注册全部合格。这时再打开游戏建个勾选了“幸存者工具箱”的测试世界，进场就能在右侧消息栏看到那句 `幸存者工具箱已加载。` 了。

:::tip[第一次跑不通先看这两处]
- **提示找不到 `survivor_toolkit`**：看一下 `--userdir /tmp/ccb-mod-test` 底下是不是正好有 `mods/survivor_toolkit/main.lua`（很多新手解压或复制时多套了一层同名文件夹）。
- **报 `mod.lua` 解析失败**：检查开头有没有写 `return ccb.ModDefinition { ... }`、`category` 是不是拼错了，以及目录里是不是多放了旧版 `modinfo.json`。
:::

架子跑通之后，下一篇看 [用 ccb.content 加物品和配方](./content)。
