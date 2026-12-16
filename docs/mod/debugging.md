---
sidebar_position: 4
title: 调试与验证
description: 使用 luac -p、mod_sdk.py、--check-mods、ccb_headless 与 debug.log 定位并验证 Lua Platform v1 MOD。
---

# 调试与验证

:::info[本课目标]
**完成标志**：能逐层定位 Lua 语法、LuaLS 类型、事务注册、`ccb_headless` 重放与游戏内状态问题，并输出可复现验证记录
:::

对应引擎级参考见 [Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/) 与 [调试与故障定位 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/debugging/)。

## 验证分成四层

| 层级 | 证明什么 | 工具 |
|---|---|---|
| **1. Lua 语法与类型** | 无语法错误、API 调用签名符合 `ccb_platform_v1.d.lua` | `/usr/bin/luac -p`、`tools/lua_api/mod_sdk.py check` |
| **2. 事务加载与结构** | `mod.lua` / `main.lua`、`ccb.content` 定义、ID 引用与依赖有效 | `--userdir ... --check-mods`、`./ccb_headless --verify-only` |
| **3. 运行时与游戏行为** | 物品生成、配方制作、`on_use`/Hook/任务按预期工作，无运行时报错 | `ccb_headless --seed ... --turns ...`、`inspect_state.py`、调试菜单 |
| **4. 兼容与存档往返** | 多 MOD 组合、保存重载、`ccb.state` / `ccb.tasks` 恢复正常 | 最小测试世界、旧存档副本升级测试 |

## 1. 本地语法与 LuaLS 静态诊断（0 秒重编）

修改 `.lua` 文件不需要重新编译 C++。先做静态检查：

```bash
# 检查语法错误
/usr/bin/luac -p - < mods/survivor_toolkit/mod.lua
/usr/bin/luac -p - < mods/survivor_toolkit/main.lua

# 若环境已配置 lua-language-server，用 mod_sdk.py 检查类型与 API 签名
python3 tools/lua_api/mod_sdk.py check mods/survivor_toolkit
```

## 2. 使用隔离用户目录与 `--check-mods`

不要让测试 MOD 或测试存档污染日常目录。始终通过 `--userdir` 隔离：

```bash
mkdir -p /tmp/ccb-mod-test/config /tmp/ccb-mod-test/mods
cp -r mods/survivor_toolkit /tmp/ccb-mod-test/mods/

# 检查指定 MOD（参数为 mod.lua 中声明的 id；省略 mod.lua 时为目录名）
./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit
```

若手头有 `ccb_headless` 纯模拟可执行文件，还可不启动图形窗口直接跑全量校验与确定性多回合步进：

```bash
./ccb_headless --verify-only --datadir data --user-dir /tmp/ccb-mod-test
./ccb_headless --seed 424242 --turns 20 --datadir data --user-dir /tmp/ccb-mod-test
```

## 3. 从第一条有效错误开始定位

Lua Platform v1 在 `main.lua` 阶段采用事务化暂存与原子提交：任意定义校验失败都会按注册逆序回滚，并在 `debug.log` 打印首条根因错误。按顺序排查：

1. 检查 `debug.log` 中最早提到目标 MOD ID、文件名与行号的日志；
2. 确认是 `mod.lua` 元数据被拒、`main.lua` 脚本报错，还是 `finalize` 阶段的跨对象引用错误；
3. 对 `ccb.services.*` 调用，务必检查返回的 `CcbResult`（`if res.ok then ... end`）及句柄 `handle:is_valid()`；
4. 修复首条错误后立即重跑 `--check-mods`，不要一次盲改多处。

常见报错与原因：

| 表现 | 常见原因 |
|---|---|
| 找不到 MOD | 目录不在当前 `--userdir` 的 `mods/` 下、套了两层目录、或 ID 包含 `#` |
| `mod.lua` 被拒绝 | 未返回单一 `ccb.ModDefinition`、使用非法 `category`、或依赖了不存在的 MOD ID |
| `ccb.content` 校验失败并回滚 | 引用了尚未加载的材质/技能/类别 ID，或构造参数字段拼写与 `ccb_platform_v1.d.lua` 不符 |
| 运行时静默失效或报错 | 未检查 `handle:is_valid()` 或 `res.ok`，或把瞬态 `GameHandle` 存进了 `ccb.state` |
| `Reload Lua Mod scripts` 热重载失败 | 修改了静态 `ccb.content` 定义（热重载仅允许在静态内容指纹未变时替换运行时脚本） |

## 4. 离线检视存档状态与留存日志

对于使用 `ccb.state` 或 `ccb.tasks` 的 MOD，可以用主仓库脚本离线只读检视世界存档：

```bash
python3 tools/lua_api/inspect_state.py /tmp/ccb-mod-test/save/<世界名>/lua_platform_world.json --mod survivor_toolkit
```

提交 Bug 或请求排查时，请附上：

- 《大灾变：净化协议》版本号或 Git commit；
- MOD 的 `mod.lua`、`main.lua`（或可复现最小片段）及完整依赖列表；
- 实际执行的命令；
- `debug.log` 中第一条相关错误及上下文（崩溃时一并附 `crash.log`）。

## 5. 游戏内验证与记录模板

在仅启用核心与目标 MOD 的测试世界中验证：

1. 通过调试菜单生成新增物品/怪物，核对名称、描述与属性；
2. 沿正常玩法验证合成、消耗、`on_use`、任务或对话分支；
3. 保存、退出并重新加载，确认 `ccb.state` 与 `ccb.tasks` 跨存档正常恢复；
4. 离开并重新进入区块，确认长效或定时机制不会丢失或重复执行。

```markdown
### Test environment
- Game version: <《大灾变：净化协议》完整版本或 commit>
- Platform: <系统与 SDL3 图形 / ccb_headless>
- Mods: ccb/dda, survivor_toolkit
- User dir: /tmp/ccb-mod-test

### Automated
- `/usr/bin/luac -p -`: passed
- `python3 tools/lua_api/mod_sdk.py check mods/survivor_toolkit`: passed
- `./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit`: passed

### Manual
- New world created; world_ready message shown
- Item spawned and recipe crafted
- Save/reload and scheduled task verified
```

下一课：[依赖与兼容](./compatibility)
