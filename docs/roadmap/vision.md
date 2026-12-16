---
sidebar_position: 1
title: 开发方向与愿景
---

# 开发方向与愿景

:::info
✨ 已落地玩法特色与上游 CDDA 对比请查看 [游戏特色与进化全景](/features)；可视化路线请查看 [《净化协议》开发路线](/roadmap)；架构与开发契约详见 [CCB-Docs ↗](https://crimsoncrossbunker.github.io/CCB-Docs/)。
:::

## 《大灾变：净化协议》是什么

**《大灾变：净化协议》（Cataclysm: Cleanwater Bomb）** 是独立演进的大灾变分支。我们保留末日生存的核心深度，同时通过四层解耦架构、**Lua Platform v1** 原生扩展平台与 **SDL3 GPU** 图形管线重塑工程底座，并专注于**简体中文社区**的使用与创作体验。

## 技术底座与上游关系

```mermaid
flowchart LR
    UP["CDDA / CBN 兼容来源"] -->|"按需选择性模块化移植"| MAIN["《大灾变：净化协议》主干 (L0-L3 四层架构)"]
    MAIN -->|"CMake + Ninja + SDL3"| Release["桌面与 Android 发布版"]
    MAIN -->|"Lua Platform v1"| Mods["CCB-MOD 原生 Lua 生态"]
    MAIN -->|"单向同步"| Docs["CCB-Docs / CCB-GUIDE"]
```

- **选择性模块化移植**：不再盲目整块合并上游巨石 diff，而是按需从 CDDA、Cataclysm-BN 等兼容来源挑选特性，先按 `< 800` 行领域模块拆分，剥离 `g->`、`avatar`、阻塞弹窗与 EOC 后接入 `WorldRuntime&`、`ChoiceSpec` 与 `Lua Platform v1`。
- **100% Lua Platform v1 统一**：全面移除 `effect_on_condition`（EOC）与旧版 Lua v5，`require("ccb")`（`*.data.lua` + `main.lua` + `mod.lua`）成为唯一原生内容与玩法接口；静态 JSON 仅保留用于引擎底层配置与遗留兼容。
- **四层隔离与联机基础**：以 `L0 core/protocol` → `L1 sim/domains/activities`（`WorldRuntime&` / `ccb_sim` / `ccb_headless`）→ `L2 scripting/session`（含 Co-op 联机会话基础）→ `L3 legacy_frontends` 实现无全局状态、无阻塞、可确定性重放的模拟内核。

---

## 核心方向

### 1. 引擎架构与无头 / 多人协同演进

| 子方向 | 说明 |
|---|---|
| **四层单向依赖墙** | 保持 `ccb_sim` 零 UI/前端依赖（`B0 = 0`）、`src/` 根目录冻结与反巨石尺寸限制（`.cpp <= 800L`） |
| **同构角色与非阻塞协议** | 废除 `class avatar`，以 `Character + PlayerSessionState` 与 `ChoiceSpec` 驱动交互和重入 |
| **无头仿真与回放** | 通过 `ccb_headless` 进行确定性种子步进、回归回放与零 UI 自动化测试 |
| **多人 Co-op 联机基础** | 推进 `src/session/multiplayer/` 状态同步、实体绑定与客户端/主机协调能力 |

### 2. SDL3 GPU 渲染与性能

| 子方向 | 说明 |
|---|---|
| **SDL3 统一图形后端与实验性 3D** | 全桌面及 Android 统一使用 SDL3 >= 3.4.0 与多后端着色器管线（`CURSES` / `ImTui` 已退役），支持 GPU 彩色光照、动态爆炸视效与实验性现代 3D 远景渲染 |
| **下一代 SDL3 + RmlUi 图形 UI** | 基于已完成的四层规则解耦（`L0–L3`），逐步替换历史字符网格外壳，推进现代化图形界面与交互体验 |
| **渲染与加载优化** | 改进 draw call、纹理批处理、大型存档序列化（`component_codec`）与异步预取表现 |
| **三层快速验证** | 维持 Tier 1 `tests/standalone/`（`< 3s`）→ Tier 2 `ccb_headless` → Tier 3 `cata_test` 的快速反馈闭环 |

### 3. Lua Platform v1 与 MOD 生态

| 子方向 | 说明 |
|---|---|
| **唯一原生扩展平台** | 通过 `ccb.content`、`ccb.runtime`、`ccb.services`、`ccb.dialogue`、`ccb.state` 与 `ccb.tasks` 统一支撑全部玩法扩展 |
| **开发者工具链** | 提供 `create_lua_mod.py`、`mod_sdk.py`（`ccb_platform_v1.d.lua` LuaLS 类型声明）、`inspect_state.py` 与 0 秒重编验证 |
| **生态目录协同** | 通过 `CCB-MOD` 与 Catapult 分发经过验证的 Lua Platform v1 MOD |

### 4. 内容打磨、本地化与社区

| 子方向 | 说明 |
|---|---|
| **真实世界、载具与长线建设** | 深化北美 GIS 真实地理世界、0.125m 亚格刚体载具动力总成，并向工业化生产与家园重建等长线生存玩法演进 |
| **NPC 与战斗体验** | 扩展类型化 NPC 对话、营地管理、AI 决策、近远程战斗与枪械手感 |
| **贴图与翻译流水线** | 持续补全 `CCB_UNDEAD_PEOPLE` 贴图，并依托 Transifex 与本地化工具链保持简中文本质量 |
| **双语文档与门户导航** | `CCB-Docs` 单向同步源码契约并维护 AI 索引，主站提供玩家、MOD 与贡献者入口 |

---

## 我们的原则

- **契约与测试优先**：以可复现测试、静态架构门禁与真实 `Responsible human` 审查保障主干稳定。
- **反巨石与模块化**：严禁在超大文件继续堆叠逻辑，坚持先拆分再扩展。
- **开放协作**：代码、Lua MOD、像素图、翻译与文档各有清晰可验证的参与路径。

想推动某个方向？欢迎到[社区](/community)讨论，或直接通过[贡献指南](/docs/contribute/intro)动手。当前各线状态见[工作大纲](./status)。
