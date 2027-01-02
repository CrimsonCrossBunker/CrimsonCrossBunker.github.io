---
sidebar_position: 6
title: 打包检查与发布登记
description: 按清单做好发版前自检、写清安装说明、打包干净 ZIP 并登记到社区 MOD 目录。
---

# 打包检查与发布登记

MOD 写完准备发给玩家用之前，花五分钟照着下面过一遍，能省掉发包后八成的“装不上”“读档报错”返工。

## 1. 发包前自检清单

### 命令行与加载检查

- [ ] 所有 `.lua` 文件跑过 `/usr/bin/luac -p -` 语法检查；配了 `lua-language-server` 的话跑过 `python3 tools/lua_api/mod_sdk.py check`；
- [ ] `main.lua` 开头校验了 `ccb.platform_version == 1`，没有混入已废弃的 JSON EOC、旧版 Lua v5 或 `game.*`；
- [ ] 放进全新的空目录跑 `./cataclysm-tiles --userdir /tmp/ccb-mod-clean --check-mods <你的 mod id>`，退出码为 `0`；
- [ ] 有 `ccb_headless` 的话跑过 `--verify-only` 和固定种子回合测试；
- [ ] 打开 `/tmp/ccb-mod-clean/config/debug.log` 看过一眼，没有因为你这个 MOD 报出的警告或回滚错误。

### 游戏内实测

- [ ] 新加的物品、配方、怪物、NPC 对话或事件在游戏里按正常流程能触发；
- [ ] 存一次档、彻底关掉游戏再重新读档，`ccb.state` 和 `ccb.tasks` 里的状态恢复正常；
- [ ] 如果是更新老版本，拿上一版的旧存档读过一次确认没崩（不兼容老档的话必须在更新说明里醒目写出来）。

### 压缩包与许可证

- [ ] `mod.lua` 里的 `id`、`name`、`version`、`authors`、`maintainers`、`dependencies`、`conflicts` 和 `category` 都填准了；
- [ ] 明确写上了开源许可证（比如与游戏一致的 `CC-BY-SA-3.0`），确保代码、贴图、音效都没有搬运未授权的侵权素材；
- [ ] 打出来的 `.zip` 压缩包里删干净了 `.luarc.json`、`.ccb-sdk/`、测试存档、`debug.log`、`.git/` 等开发杂物，并且解压后只有一层 `<mod目录名>/main.lua`，没多套无意义的文件夹。

## 2. 推荐的发布包目录结构

```text
survivor_toolkit/
├── mod.lua            # 固定写明 id、中文名、版本号、作者与依赖
├── main.lua           # 入口脚本
├── content/           # 你的物品、配方、怪物定义模块
├── runtime/           # 你的事件钩子、对话与运行时逻辑
├── mod_interactions/  # 可选：与其他 MOD 的联动文件
├── README.md          # 安装说明与适配游戏版本
├── CHANGELOG.md       # 每次更新改了什么、影不影响老档
└── LICENSE            # 开源许可证全文
```

## 3. `README.md` 至少给玩家交代清楚这几件事

玩家装不上 MOD 九成是因为不知道适配哪一天的游戏包、或者解压套错了层。`README.md` 不用写长篇大论，把下面几条列清楚就行：

1. **这 MOD 是干什么的**：一两句话说清加了什么玩法或改了哪块平衡；
2. **实测适配的游戏版本**：写清楚你在《大灾变：净化协议》哪个具体发布包日期（或 commit）上测过，不要只写一句模糊的“支持最新版”；
3. **怎么装、怎么开**：用 Catapult 启动器一键装还是手动解压到 `mods/`，新建世界需要勾选哪些前置 MOD，能不能中途塞进老存档；
4. **已知冲突与联动**：跟哪些常见 MOD 互斥，又跟哪些 MOD 做了联动；
5. **代码和素材许可证 + 报 Bug 入口**：贴上你自己的 GitHub Issues 地址或在 [MOD 群](/community) 找谁反馈。

## 4. 登记到官方社区 MOD 目录（让启动器能直接搜到）

打好固定版本的 GitHub Release `.zip` 包之后，你可以把它登记到 `CCB-MOD` 公开目录——审核通过后，所有玩家打开官网 [社区 MOD](/mods) 页和 **Catapult 启动器** 的 MOD 标签就能直接看到并一键安装：

- 查看当前已收录列表：[《净化协议》社区 MOD 目录 ↗](https://crimsoncrossbunker.github.io/CCB-MOD/)
- 网页填表生成收录申请（不用手写配置）：[在线提交收录草稿 ↗](https://crimsoncrossbunker.github.io/CCB-MOD/submit.html)
- 完整登记要求与字段说明：[社区 MOD 登记说明 ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.zh-Hans.md)

## 5. 如果想申请合入主仓库变成随游戏内置的 MOD（`data/mods/`）

放进主仓库 `data/mods/` 意味着每次引擎改接口、每次发版跑全仓 CI 都要跟着一起维护，门槛会比独立社区 MOD 严格得多：

- 必须完全采用 **Lua Platform v1** 编写，玩法边界清晰，许可证完全兼容 `CC-BY-SA-3.0`，且有明确维护人持续跟进修 Bug；
- 所依赖的前置内容也必须都在主仓库内，如果加了日常可见的新物品/怪物/载具，需按主线标准配好可用贴图（或放在实验选项下）；
- 先在主仓库开 Issue 沟通收录意向，再按 [提交 Pull Request 指南](/docs/contribute/pull-requests) 提 PR（`Summary` 用 `Mods "..."` 分类，填写真人 `Responsible human` 并附上 `--check-mods`、`ccb_headless` 与进游戏实测记录）。

## 常用参考链接

- [Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/)
- [Mod 兼容规范 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/mods/)
- [存档兼容规范 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/save/)
- [验证命令速查 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/)
- [Responsible human 责任说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/)
