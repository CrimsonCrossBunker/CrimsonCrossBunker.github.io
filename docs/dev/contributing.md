---
sidebar_position: 5
title: 提交贡献
description: 遵守反巨石编码限制、Responsible human 责任制度与 CCB-Docs 单向同步政策。
---

# 提交贡献

:::info[本课目标]
**完成标志**：代码满足四层边界与反巨石尺寸上限，PR 指定真实 `Responsible human` 并附带诚实可复现的验证证据
:::

详细规范参阅：[核心开发与贡献指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/) 与 [AI 辅助开发 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/ai-assisted-development/)。

## 1. 反巨石编码硬线与预拆分铁律

为防止大文件与巨石函数回潮，所有 `src/` 修改必须遵守：

- **单文件与函数上限**：模块化 `.cpp <= 800` 行（建议 300–600 行）、`.h <= 600` 行；单函数体 `<= 120` 行且控制流嵌套深度 `<= 4`；
- **预拆分铁律**：凡准备修改超过 **`650` 行的 `.cpp` 文件**或超过 **`90` 行的函数**，**必须先将高内聚子职责拆分为独立 helper 或 `<domain>_*.cpp` 领域文件**，再添加新分支；
- **`src/` 根目录冻结**：严禁向 `src/` 根目录新增玩法、UI 或 Lua 文件；
- **零全局单例与零阻塞弹窗**：模拟/领域代码传参使用 `WorldRuntime&` 与只读 `ContentDatabase&`，玩家控制使用 `Character` + `PlayerSessionState`（`class avatar` 已退役），交互请求通过 `ChoiceSpec` / `ChoiceSession` 非阻塞发出；
- **C++17 + AStyle 3.1**：格式化仅作用于自己修改的区域，检查差异时不混入无关重构。

## 2. `Responsible human` 与 PR 模板契约

《大灾变：净化协议》允许 AI 辅助与自动化提交，无需披露工具或模型，但每个 PR 必须指定一名真实的 **`Responsible human`**（详见 [Responsible human 政策 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/)）：

- 理解修改意图、四层影响与兼容边界，亲自审阅最终完整 `git diff`；
- 对 PR 中记录的构建与测试结果负责，严禁虚报未运行的检查；
- 核对复制、改写与上游移植材料的许可证及原始署名；
- 回答审阅问题并跟进 PR 直到合并或关闭。

主仓库 [`.github/pull_request_template.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/pull_request_template.md) 要求保留并填写：

- `#### Summary`（单行分类，如 `Features "..."`、`Bugfixes "..."` 或 `None`）
- `#### Responsible human`（真实人类的 GitHub `@username`）
- `#### Purpose of change` / `Describe the solution` / `Describe alternatives you've considered` / `Testing`
- `#### Documentation impact`、`Related CCB-Docs PR`、`Affected documentation IDs`、`Generated reference impact`（按主仓库 `ai/docs-impact.yml` 分级规则填写）

完整 Git 与 PR 实操步骤见[完整 PR 提交教程](/docs/contribute/pull-requests)。

## 3. `CCB-Docs` 单向同步政策

《净化协议》已废除跨仓库 Draft PR 互锁流程，改用**主仓库自闭环合并 + `CCB-Docs` 单向拉取同步**（详见 [文档政策 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/documentation-policy/)）：

1. 主仓库源码与契约 PR 通过自身 CI（含 `lua-contract`、`tools/agent/` 与测试门禁）即可独立合并，不在主仓库 `doc/` 新增说明散文；
2. 源码合入后，由 `CCB-Docs` 从最终 commit 单向拉取权威源码信息、刷新参考页面并校验指纹。

## 4. 选择性上游移植

从 CDDA / CBN 等兼容来源移植特性时（见 [上游同步说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/maintenance/upstream-sync/)）：

- **严禁整块合入数千行巨石 diff**：必须先拆分为 `< 800L` 领域文件；
- 剥离 `g->`、`avatar`、阻塞式 `uilist` 及已移除的 `effect_on_condition`（EOC），改写为 `WorldRuntime&`、`ChoiceSpec` 与 `Lua Platform v1`；
- 明确标注来源仓库、commit 范围、原作者署名、许可证以及《净化协议》有意分歧，并核对 `SYNC_EXCLUDED_PRS.md`。
