---
sidebar_position: 4
title: 标签与分流规则
description: 《大灾变：净化协议》主仓库 Issue 与 PR 的标签分类、Summary 自动打标规则与常用评论指令。
---

# 标签与分流规则

主仓库里的标签用来帮开发者一眼筛出**“这是 Bug 还是建议、现在有没有人复现、动了哪门语言、归哪个模块管”**。

普通玩家提 Issue 时不用自己纠结选什么标签，按模板把复现信息填全就行；提 PR 的作者只需要把模板第一栏 `#### Summary` 的分类词填准，机器人就会顺着正文和修改的文件路径自动把标签挂上。

## 标签分哪四类

| 分类 | 用来标清什么 | 常见标签举例 |
|---|---|---|
| **类型** | 这单是修 Bug、加新功能、改文档还是弄翻译 | `bug`、`<Bugfix>`、`<Enhancement / Feature>`、`<Documentation>`、`Translation` |
| **跟进状态** | 有没有确认复现、是不是重复单、缺不缺人手接活 | `duplicate`、`invalid`、`wontfix`、`stale`、`good first issue`、`help wanted` |
| **技术栈** | 这次改动主要碰了哪种代码或数据文件 | `[C++]`、`[Lua]`、`[JSON]`、`[Markdown]`、`[Python]` |
| **所属游戏模块** | 影响游戏里的哪块玩法系统 | `Map / Mapgen`、`Vehicles`、`NPC / Factions`、`Items: Ammo / Guns`、`Mods` |

同一张单子通常会同时挂好几个标签——比如修了一个载具部件的数据报错，会同时挂上 `<Bugfix>`、`[JSON]` 和 `Vehicles`。

## Issue 怎么排优先级与分流

维护者拿到新 Issue 后，按主仓库 [`ISSUES.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/ISSUES.md) 和 [`LABELS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/LABELS.md) 的轻重缓急处理（和 [社区在线 Bug 表](/team#bug-table) 的 `P0–P3` 对应）：

1. **最优先（P0）**：直接闪退崩溃、坏档、读档卡死；
2. **高优先（P1）**：因为 Bug 导致角色莫名暴毙、贵重物品凭空消失，或核心玩法彻底没法用；
3. **常规修复（P2）**：数值差出数量级、界面操作明显别扭、日常可见内容缺贴图；
4. **低优先与建议（P3）**：文本错漏、细节小偏差，以及具体可行的功能/平衡建议（顺手改两行就能修好的错字不用挂长线 Issue，直接提个小 PR 最快）。

### 常见状态标签是什么意思

| 标签名 | 什么时候会挂这个标 | 接下来怎么处理 |
|---|---|---|
| `duplicate` | 之前已经有人报过同一个问题或提过同一个 PR | 贴上原单链接，把新存档或补充线索并过去，关闭重复单 |
| `invalid` | 查明不是游戏本体问题（比如改坏了第三方包）、或发错了仓库 | 写明原因并指路去对应仓库 |
| `wontfix` | 现象确实存在，但和本分支设计方向冲突、决定不做修改 | 留言交代清楚不改的原因，省得后面的人反复再提 |
| `stale` | 缺关键复现信息、追问后长期没人回 | 后续如果有人补上了能复现的新存档或日志，随时重开 |
| `good first issue` | 改动范围小、位置明确、不容易炸别处，适合新人练手第一单 | 维护者一般会顺手标出大概看哪几个文件 |
| `help wanted` | 问题已经确认复现，欢迎有空的社区开发者认领去修 | 认领前在底下留个言说一声自己在修，免得两个人撞车 |
| `question` | 更像玩法疑问或信息还没问清 | 弄清是真代码缺陷后再转成 `bug` |

## PR 里的 `Summary` 怎么自动触发标签

主仓库的 [`.github/labeler.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/labeler.yml) 会自动读 PR 描述里的 `#### Summary` 第一行分类词：

| 你在 `Summary` 写的分类词 | 机器人自动挂上的标签 |
|---|---|
| `Features` | `<Enhancement / Feature>` |
| `Interface` | `Info / User Interface` |
| `Mods` | `Mods` |
| `Balance` | `Game: Balance` |
| `Bugfixes` | `<Bugfix>` |
| `Performance` | `Code: Performance` |
| `Infrastructure` | `Code: Infrastructure / Style / Static Analysis` |
| `Build` | `Code: Build` |
| `I18N` | `Translation` |

注：`Content` 和 `None` 不单独按 `Summary` 加标，但机器人照样会根据你改了哪些文件路径自动补上模块标和技术标；正文里写了 `Fixes #编号` 也会自动挂上 `<Bugfix>`。**填 `Summary` 时按你改动对玩家的真实性质选，别为了凑某个标签故意填错分类。**

## 按修改文件路径自动挂上的技术栈标签

| 你改动的文件路径 | 自动挂上的标签 |
|---|---|
| `*.cpp`、`*.h` | `[C++]` |
| `*.lua`、`**/lua/**` | `[Lua]` |
| `*.json` | `[JSON]` |
| `*.md` | `[Markdown]`（一般还会加 `<Documentation>`） |
| `*.py` | `[Python]` |
| `tests/**`、`data/mods/TEST_DATA/**` | `Code: Tests` |
| `.github/**`、`utilities/**`、`tools/**` | `Code: Tooling` |
| `build-data/**`、`build-scripts/**`、CMake 构建文件 | `Code: Build` |
| `lang/**` 或本地化相关文件 | `Translation` |
| `gfx/**`、`sound/**` | `SDL: Tiles / Sound` |
| `data/mods/**` 下除测试与核心包外的内置模组 | `Mods`（部分大型内置模组还会挂专属子标，如 `Mods: Magiclysm`） |

## 维护者常用的评论快捷指令

有权限的维护者可以在 Issue 或 PR 评论区单独发一行斜杠命令让机器人改状态：

| 评论指令 | 作用 |
|---|---|
| `/confirm` | 标记该 Bug 已确认复现，同时摘掉 `stale` |
| `/duplicate` | 标为重复单 |
| `/invalid` | 标为无效单 |
| `/good-first-issue` | 挂上适合新人练手标签 |
| `/help-wanted` | 挂上征集社区协助标签 |
| `/retry` 或 `/rerun`（仅限 PR） | 让偶发网络抖动失败的 GitHub Actions 重新跑一遍 |

完整的自动匹配规则与配置文件都在主仓库里公开，改动时直接查原文件：
- [Issue 分流说明 (`ISSUES.md`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/ISSUES.md)
- [标签字典 (`LABELS.md`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/LABELS.md)
- [PR 路径与标签映射 (`.github/labeler.yml`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/labeler.yml)
- [评论指令配置 (`.github/comment-commands.yml`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/comment-commands.yml)
