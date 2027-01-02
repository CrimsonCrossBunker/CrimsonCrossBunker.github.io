---
sidebar_position: 1
title: 贡献指南总览
description: 按你擅长的方向参与《大灾变：净化协议》：报 Bug、做社区 MOD、翻词条、画贴图或改 C++ 代码。
---

# 参与贡献

给《大灾变：净化协议》帮忙不需要先学会 C++，也不用先申请进组织。哪怕只是把一个闪退 Bug 的复现步骤和坏档打包发清楚，或者在网页上校对十几条翻译、补两张缺贴图的载具像素图，都是实打实的贡献，合入仓库或写进更新说明都会保留署名。

## 按你想做的事选入口

| 你想干什么 | 需要会什么 | 直接从哪篇看起 |
|---|---|---|
| 报游戏 Bug、交坏档，或者提机制改动建议 | 能写清版本号和怎么稳定触发问题 | [报 Bug 与提建议（Issue）](./issues) |
| 加新物品、配方、怪物、对话或做社区 MOD | 会用文本编辑器写简单 Lua（不用编译 C++） | [MOD 制作指南](/docs/mod/intro) |
| 翻译多语言词条、修错别字或统一游戏术语 | 懂对应语种和游戏内语境，直接在网页操作 | [多语言翻译贡献](./translation) |
| 给没贴图的载具、物品、怪物补像素图 | 会用像素画工具，或经人工精修达标且无版权纠纷 | [贴图贡献](./tileset) |
| 修引擎 Bug、做性能优化、改 SDL3 / 安卓 / 联机 | 熟悉 Git、C++17 / Lua 绑定与 CMake 编译环境 | [代码贡献](./code) · [提交 Pull Request](./pull-requests) |
| 帮社区筛选整理玩家报的 Bug 表格 | 熟悉游戏、常玩最新实验版，愿意帮忙核对复现 | [管理与制度：社区 Bug 收集表](/team#bug-table) |
| 改本站教程里的错漏或过时说明 | 会改 Markdown 文档 | [官网仓库 ↗](https://github.com/CrimsonCrossBunker/CrimsonCrossBunker.github.io) |

## 第一次交东西最省心的做法

- **从小处下手，一次只改一件事**：第一次提 PR 或交贴图，挑一个范围清楚的小问题做完验通，比一上来铺开改几十个文件容易合入得多。
- **别跑错仓库**：
  - 游戏本体代码、内置 55 个大型 MOD 和源码级 Issue → [主仓库 Cataclysm-Cleanwater-Bomb ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb)
  - 默认像素贴图 → [贴图仓 CCB_UNDEAD_PEOPLE ↗](https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE)
  - 在线多语言词条翻译与校对 → [Crowdin 翻译平台 ↗](https://zh.crowdin.com/project/cataclysm-cleanwater-bomb)（自动同步到 [CCB-Translations ↗](https://github.com/CrimsonCrossBunker/CCB-Translations)，不用往主仓库手提 `.po` 翻译 PR）
  - 社区作者做的独立 Lua MOD 收录登记 → [社区 MOD 目录仓 CCB-MOD ↗](https://github.com/CrimsonCrossBunker/CCB-MOD)
  - 引擎架构与 Lua 接口参考手册 → [开发文档仓 CCB-Docs ↗](https://github.com/CrimsonCrossBunker/CCB-Docs)
- **大改动动手前先通个气**：打算大改某个机制、动公共 Lua 接口、重画一整套系列贴图之前，先在主仓库开个 Issue 或去对应的 [专项协作 QQ 群](/community) 问一声确认方向没撞车，免得白忙活。

关于谁负责审合、AI 辅助代码与贴图怎么验收、仓库权限怎么管，统一写在了 **[管理与制度](/team)** 页。第一次报问题或提代码，接着往下看 [报 Bug 与提建议](./issues) 和 [提交 Pull Request](./pull-requests)（也可对照 [CCB-Docs：第一次贡献 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/getting-started/first-contribution/)）。
