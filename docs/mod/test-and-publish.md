---
sidebar_position: 6
title: 测试与发布
description: 完成 Lua Platform v1 发布清单、README、许可声明、干净压缩包，以及登记到 CCB-MOD 或申请内置。
---

# 测试与发布

:::info[本课目标]
**完成标志**：发布包在隔离干净环境下一次加载成功，所有自动化与游戏内检查通过，依赖、版本、许可与登记信息完整
:::

## 1. 发布前总检查

### 自动与加载

- [ ] 所有 `.lua` 文件通过 `/usr/bin/luac -p -` 语法检查与 `tools/lua_api/mod_sdk.py check`（匹配当前 `ccb_platform_v1.d.lua`）；
- [ ] `main.lua` 检查 `ccb.platform_version == 1`，不依赖已移除的 EOC、Lua v5 或 `game.*`；
- [ ] `./cataclysm-tiles --userdir /tmp/ccb-mod-clean --check-mods <mod id>` 退出码为 `0`；
- [ ] 如可运行 `ccb_headless`，通过 `--verify-only` 与确定性种子多回合检查；
- [ ] 每个硬依赖可发现、无循环依赖，且测试了所有 `mod_interactions` 组合；
- [ ] `debug.log` 没有由当前 MOD 引起的警告或回滚错误。

### 游戏行为

- [ ] 新增物品、怪物、NPC、配方与交互可通过正常玩法与调试菜单到达；
- [ ] 保存、退出与重新加载后，`ccb.state` 与 `ccb.tasks` 状态正常恢复；
- [ ] 若兼容旧存档，已用上一版存档副本验证升级与 `migrate_task_payload`；不兼容则在 README 明确声明。

### 发布质量

- [ ] `mod.lua` 中的 `id`、`name`、`version`、`authors`、`maintainers`、`dependencies`、`conflicts` 与 `category` 准确；
- [ ] README 明确说明适配的《大灾变：净化协议》commit/版本及 `lua_api: 1`；
- [ ] 许可证允许分发全部 Lua 代码、文本、贴图与音频素材；
- [ ] 压缩包内不包含本地存档、`debug.log`、缓存（如 `.luarc.json`/`.ccb-sdk/` 非运行时必需，建议打包时清理或按规范保留）及多余嵌套层；
- [ ] 在一份全新的《净化协议》安装中完全按公开 README 重装验证过。

## 2. 推荐发布结构

```text
survivor_toolkit/
├── mod.lua            # 可选（推荐发布版提供以固定元数据与依赖）
├── main.lua
├── content/
├── runtime/
├── mod_interactions/  # 可选
├── README.md
├── CHANGELOG.md
└── LICENSE
```

## 3. README 必须让玩家顺利安装

建议包含：

1. **MOD 定位**：一句话说明功能与边界；
2. **支持基线**：测试过的《净化协议》版本号/commit 与 `Lua Platform v1`（不要只写含糊的“最新版”）；
3. **安装路径**：解压后如何放入 `USER_DIR/mods/`，确保内层直接可见 `main.lua` / `mod.lua`；
4. **启用与依赖**：新世界还是旧世界、所需依赖及各自来源；
5. **兼容与冲突**：声明冲突、可选联动与已知限制；
6. **升级与卸载**：是否支持从旧版本平滑升级，能否安全移出存档；
7. **作者、许可与反馈**：分别列明代码、文本、图像、音效的作者与许可证，并提供 Issue 入口。

## 4. 登记到 CCB-MOD 目录（民间或组织维护）

第三方开源 MOD 可按 CCB-MOD 规范登记展示，供玩家通过 Catapult 浏览安装：

- 浏览目录：[《净化协议》MOD 目录 ↗](https://crimsoncrossbunker.github.io/CCB-MOD/)
- 登记流程：[民间 MOD 登记说明 ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.zh-Hans.md)
- 在线申请页：[提交收录草稿 ↗](https://crimsoncrossbunker.github.io/CCB-MOD/submit.html)

## 5. 申请成为《净化协议》内置 MOD（`data/mods/`）

随游戏本体发布的内置 MOD 位于 `data/mods/`，会带来全仓 CI、契约校验和长期维护责任：

- 需使用 **Lua Platform v1**，具备清晰主题边界、明确 `maintainers`、完整验证与合法可兼容许可（CC-BY-SA 3.0 等）；
- 依赖必须同样在主仓库内；
- 提交 PR 时在 `Summary` 使用 `Mods "..."`，指定真实人类 **Responsible human**，并完整附上 `--check-mods`、`ccb_headless` 与游戏内测试记录（详见 [提交 PR 教程](/docs/contribute/pull-requests) 与 [Mod 兼容 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/mods/)）。

## 权威依据

- [Lua Platform v1：从零到运行 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/overview/)
- [Mod 兼容规范 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/mods/)
- [存档兼容规范 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/compatibility/save/)
- [验证快速入门 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/)
- [Responsible human 政策 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/)
