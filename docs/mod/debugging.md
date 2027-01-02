---
sidebar_position: 4
title: 调试与加载检查
description: 用 luac、mod_sdk.py、--check-mods、ccb_headless 和 debug.log 快速查错。
---

# 调试与加载检查

改 `.lua` 脚本不用编译 C++，也不用每次都点开游戏主菜单、建世界、等读条才能看到有没有写错。按下面从快到慢的四步查，绝大多数拼写和引用问题几秒钟就能定位出来（底层排查手册也可看 [CCB-Docs：调试与故障定位 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/debugging/)）：

| 检查步骤 | 能抓出什么问题 | 用什么跑 |
|---|---|---|
| **1. 语法与类型检查** | 漏写括号/`end`、函数名或参数类型和 `ccb_platform_v1.d.lua` 对不上 | `/usr/bin/luac -p`、`tools/lua_api/mod_sdk.py check` |
| **2. 命令行加载校验** | `mod.lua` 字段不合法、`ccb.content` 引用了不存在的材质/技能 ID、依赖缺失 | `--userdir ... --check-mods`、`./ccb_headless --verify-only` |
| **3. 运行时行为测试** | 刷物品、合成、`on_use` 触发、事件钩子或 NPC 对话运行报错 | 游戏内调试菜单、`ccb_headless --seed ... --turns ...` |
| **4. 存读档与多 MOD 同开** | 保存退出再读档后 `ccb.state` / `ccb.tasks` 丢数据，或跟别的 MOD 冲突 | 独立测试档存读测试、`inspect_state.py` |

## 1. 先跑语法和静态类型检查（一秒出结果）

每次改完保存后，先用系统自带的 `luac` 和仓库脚本扫一眼：

```bash
# 检查有没有基础 Lua 语法错误
/usr/bin/luac -p - < mods/survivor_toolkit/mod.lua
/usr/bin/luac -p - < mods/survivor_toolkit/main.lua

# 如果机器上装了 lua-language-server，用 mod_sdk.py 对照官方接口声明查参数拼写
python3 tools/lua_api/mod_sdk.py check mods/survivor_toolkit
```

## 2. 用临时目录跑 `--check-mods`

测试时养成固定带 `--userdir /tmp/ccb-mod-test` 的习惯，既不会搞坏你平时玩的存档，也不会被旧配置干扰：

```bash
mkdir -p /tmp/ccb-mod-test/config /tmp/ccb-mod-test/mods
cp -r mods/survivor_toolkit /tmp/ccb-mod-test/mods/

# 参数填 mod.lua 里的 id（没写 mod.lua 就填文件夹名）
./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit
```

如果你本地编译或下载了无窗口版的 `ccb_headless`，连图形界面都不用初始化，还能直接用固定随机种子跑几十回合模拟：

```bash
./ccb_headless --verify-only --datadir data --user-dir /tmp/ccb-mod-test
./ccb_headless --seed 424242 --turns 20 --datadir data --user-dir /tmp/ccb-mod-test
```

## 3. 报错时永远先修“第一条错误”

引擎在跑 `main.lua` 注册内容时，只要中间有一条定义校验没过，就会把这批刚注册到一半的内容按反顺序全部撤回，并在 `/tmp/ccb-mod-test/config/debug.log`（游戏内也会在 Lua 报错面板提示）打出根因。后面跟着的一串报错往往只是连锁反应，按这个顺序看最快：

1. 打开 `debug.log`，直接搜你的 MOD ID，看**最早出现**的那条报错指着哪个 `.lua` 文件第几行；
2. 分清是哪一步挂了：是 `mod.lua` 本身格式不对、`main.lua` 运行时报错，还是所有文件跑完最后核对跨表引用（比如配方引用的材料 ID 不存在）时挂了；
3. 在脚本里调 `ccb.services.*` 接口时，记得先判断返回结果 `if res.ok then ... end`，拿到的实体句柄先用 `handle:is_valid()` 验一下有没失效（比如怪物上一回合已经死了）；
4. 改完第一条错马上重跑 `--check-mods`，别一口气乱改十几个地方。

### 最常见的五种报错原因

| 看到的现象 | 八成是哪儿出了问题 |
|---|---|
| 报找不到这个 MOD | 没放进当前 `--userdir` 下面的 `mods/` 里、文件夹多套了一层，或者 ID 里带了禁用的 `#` 号 |
| `mod.lua` 被加载器退回 | 末尾忘了 `return ccb.ModDefinition { ... }`、`category` 填了不支持的词，或者 `dependencies` 里写了拼错的前置 MOD ID |
| `ccb.content` 校验失败并回滚 | 填的材质、技能、制作分类 ID 拼错了（或者引用了还没加载的别的 MOD 里的东西），或者构造表字段名跟 `ccb_platform_v1.d.lua` 不一致 |
| 进游戏触发技能没反应或弹脚本错 | 没检查 `handle:is_valid()` / `res.ok`，或者把只能在当回合临时用的 `GameHandle` 直接塞进了跨存档的 `ccb.state` |
| 点游戏内“热重载 Lua 脚本”失败 | 热重载只支持在**不改 `ccb.content` 静态物品/配方定义**的前提下刷新运行时回调函数；只要增删改了物品或配方，就得退回主菜单重新进档 |

## 4. 不进游戏直接检查存档里的 Lua 数据

如果你的 MOD 用了 `ccb.state` 存自定义数据，或者用了 `ccb.tasks` 挂跨天定时任务，可以用主仓库自带的脚本直接打开测试存档看里面到底存了什么：

```bash
python3 tools/lua_api/inspect_state.py /tmp/ccb-mod-test/save/<世界名>/lua_platform_world.json --mod survivor_toolkit
```

去 [MOD 群](/community) 或 GitHub 提问找人帮忙看报错时，把下面四样东西一次发全，别人一眼就能帮你定位：

- 你用的《大灾变：净化协议》具体版本号（或 Git commit）；
- 出问题的 `mod.lua`、`main.lua` 代码片段以及同时开了哪些别的 MOD；
- 你跑的命令行；
- `config/debug.log` 里最早报出来的那段错误原文（闪退的话再带上 `config/crash.log`）。

## 5. 发版前进游戏手测一遍

命令行全绿之后，最后开个只勾选“核心 + 你的 MOD”的干净测试世界过一遍流程：

1. 用游戏内调试菜单直接刷出新加的物品和怪物，看名字、简介、图标颜色和数值对不对；
2. 按正常玩家流程走一遍合成、使用、`on_use` 效果或 NPC 对话；
3. **存一次档、彻底退出游戏、再重新读档进来**，确认 `ccb.state` 保存的变量和 `ccb.tasks` 挂的定时任务没有丢；
4. 开车跑远让当前地图卸载、再折返回来，确认长效机制不会失效或重复触发两次。

需要和其他大型 MOD 一起开或者以后要发更新版，接着看下一篇 [依赖、联动与存档兼容](./compatibility)。
