---
sidebar_position: 2
title: 当前工作大纲
---

# 当前工作大纲

:::info
✨ 已落地玩法特色与上游 CDDA 对比请查看 [游戏特色与进化全景](/features)；可视化总览请查看 [《净化协议》开发路线](/roadmap)；核心工程契约详见 [CCB-Docs ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)。
:::

这里汇总《大灾变：净化协议》各协作线的已交付里程碑与持续推进方向。具体 Issue 与 PR 请看仓库的 [GitHub Issues](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues) 与 Pull Requests。

---

## 引擎、脚本与联机基础线

### 已落地里程碑

| 里程碑 | 状态 | 说明 |
|---|---|---|
| **四层单向依赖架构（L0–L3）** | ✅ 已完成 | 拆分 `core/`、`protocol/`、`sim/`、`domains/`、`activities/`、`scripting/`、`session/`、`legacy_frontends/`，`ccb_sim` 链接墙 `B0 = 0` |
| **100% Lua Platform v1 统一与 EOC 移除** | ✅ 已完成 | `effect_on_condition` 与 Lua v5 已彻底移除；`require("ccb")`（`*.data.lua` + `main.lua` + `mod.lua`）成为唯一原生内容与玩法接口 |
| **同构 `Character` 与非阻塞 `ChoiceSpec`** | ✅ 已完成 | 废除 `class avatar` 与核心模拟阻塞弹窗（`U1=U2=U3=U5=0`），实现 `WorldRuntime&` 双世界隔离与 `ccb_headless` 无头仿真 |
| **SDL3 GPU 管线与多后端着色器** | ✅ 已完成 | 桌面与 Android 统一基于 SDL3（`.spv`/`.dxil`/`.msl`），`CMake + Ninja + CMakePresets.json` 为唯一构建权威，`CURSES` / `ImTui` 冻结退役 |
| **北美 GIS 世界与 0.125m 亚格刚体载具** | ✅ 已落地 · 持续拓展 | 实装北美 DEM 高程/气候/水文/洲际公路、区域越冬作物物候，以及 0.125m 亚格车体、变速箱/RPM 曲线与空调温控 |
| **三层测试金字塔与 `tools/agent/` 门禁** | ✅ 已完成 | `tests/standalone/`（`< 3s`）、`ccb_headless` 确定性重放、`cata_test` 与静态反巨石检查 |

### 进行中与重点推进

| 任务 | 状态 | 备注 |
|---|---|---|
| **多人 Co-op 联机会话与状态同步** | 🟢 进行中 | 基于 `src/session/multiplayer/`、`PlayerSessionState` 与 `component_codec` 持续完善联机同步、物品/交易与战斗稳定性 |
| **选择性模块化上游移植** | 🟢 进行中 | 按 `< 800L` 领域文件拆分并剥离 `g->`/`avatar`/EOC 后选择性引入上游特性与修复 |
| **下一代 `SDL3 + RmlUi` 图形 UI 与实验性 3D 演进** | 🟡 高优先 | 基于四层解耦架构逐步推进现代化图形 UI 替换与实验性 3D 远景地形优化 |
| **SDL3 渲染与性能持续打磨** | 🟡 高优先 | GPU 绘制优化、子图预取、大型存档加载与帧率表现 |
| **工业化与家园重建长线玩法规划** | ⚪ 长期规划 | 面向废土中后期生产建设与社区共创内容持续演进 |
| **全平台 CI 与构建矩阵维护** | 🟢 进行中 | Linux / Windows (MSYS2 & MSVC/ClangCL) / macOS / Android |
| **NPC、战斗与特色玩法扩展** | 🟡 中优先 | 类型化对话树、AI 决策、弹道/近战平衡与 Lua Platform v1 内容生态 |

---

## 贴图线

| 任务 | 状态 | 备注 |
|---|---|---|
| `tileset_coverage.py` / `tileset_workbook.py` / `ingest_contributions.py` | ✅ 已完成 | `CCB_UNDEAD_PEOPLE` compose 工作流与工作表归置工具链 |
| 补全缺失贴图与质量打磨 | 🟢 进行中 | 地图事件（`map_extra`）、新生物、武器与工具贴图持续跟进 |

---

## 翻译线

| 任务 | 状态 | 备注 |
|---|---|---|
| `.po` → `.mo` 本地化构建与《净化协议》Transifex 项目 | ✅ 已完成 | 与 CDDA 上游项目隔离，独立维护《净化协议》词条 |
| 新增内容翻译、术语表与社区校对 | 🟢 进行中 | 覆盖引擎文本、内置内容与 Lua Platform v1 `ccb.content.text(...)` 字符串 |

---

## 文档与生态线

| 任务 | 状态 | 备注 |
|---|---|---|
| `CCB-Docs` 双语契约文档与 AI 索引单向同步 | ✅ 已完成 | 与主仓库 `ccb_platform_v1.d.lua`、`CMakePresets.json`、`AGENTS.md` 同步校验 |
| 主站（`CrimsonCrossBunker.github.io`）与 `CCB-MOD` 对齐 | 🟢 进行中 | 同步 `Lua Platform v1`、四层架构与 `Responsible human` 规范 |
| 新手与 MOD 作者视频/图文引导 | ⚪ 欢迎认领 | 需要内容创作者共建 |

---

## 想认领任务？

- 找具体 Bug 或特性任务：[GitHub Issues](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues)
- 开发架构与测试入口：[CCB-Docs 快速验证 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/)
- 制作与登记 MOD：[制作 Lua Platform v1 MOD](/docs/mod/intro) / [CCB-MOD 目录 ↗](https://crimsoncrossbunker.github.io/CCB-MOD/)
- 加入社区群聊：[社区入口](/community)
