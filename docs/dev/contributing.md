---
sidebar_position: 5
title: 代码规范与提交要求
description: 遵守单文件行数上限与大文件预拆分规矩、填写真人负责人并同步开发文档。
---

# 代码规范与提交要求

完整的底层工程规范详见 [CCB-Docs：核心开发与贡献指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/) 与 [AI 辅助开发说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/ai-assisted-development/)。

## 1. 文件行数硬上限与“超长先拆”规矩

为了防止老代码那种几千行塞在一个文件里改不动的老毛病复发，所有 `src/` 代码改动固定卡下面几条：

- **单文件与单函数上限**：模块化 `.cpp <= 800` 行（建议控制在 300–600 行）、`.h <= 600` 行；单个函数体 `<= 120` 行，条件循环嵌套不超过 `4` 层。
- **改大文件前必须先拆分**：凡是准备动手修改**已经超过 `650` 行的 `.cpp` 文件**，或者**已经超过 `90` 行的函数**，必须先把独立的子逻辑拆成单独的辅助函数或 `<模块名>_*.cpp` 子文件，再往里加新分支。
- **`src/` 根目录冻结**：严禁往 `src/` 最外层根目录直接新建玩法、界面或脚本源码文件，一律放进对应的四层子目录。
- **零全局指针与零阻塞弹窗**：模拟和领域逻辑统一通过 `WorldRuntime&` 与只读 `ContentDatabase&` 传参，遇到需要玩家做选择的交互统一走非阻塞 `ChoiceSpec` 协议，不准在模拟层直接弹窗卡住线程。
- **只格式化改动区**：遵循 `.astylerc`（AStyle 3.1），检查 `git diff` 确保没把整份无关旧代码顺手重排。

## 2. 真人负责人制度与 PR 模板必填项

项目允许使用 AI 工具辅助写代码、写测试和整理文档（不需要汇报用了哪款工具），但**每一个 PR 都必须在模板的 `#### Responsible human` 栏填上一名真人的 GitHub `@用户名`**（详见 [责任人说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/)）：

- 填名字的人必须真正搞懂了这段代码怎么跑、对四层边界和旧存档有什么影响，并亲自逐行看完完整 `git diff`；
- 对 PR 里贴出的编译命令和测试结果真实性负责，绝不虚报没跑过的检查；
- 核对所有移植或参考代码的开源许可证与原作者署名；
- 负责回复审查意见、跟进修改直到合并（合入后若引出自身回归 Bug 也需负责收尾）。

主仓库 PR 模板 [`.github/pull_request_template.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/pull_request_template.md) 里的所有 `####` 标题都要保留（机器检查会按标题读取），详细填法见 [提交 Pull Request 指南](/docs/contribute/pull-requests)。

## 3. `CCB-Docs` 开发文档单向同步

我们不搞“主仓 PR 和文档仓 PR 互相卡死等对方先合”的繁琐流程（详见 [文档同步政策 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/documentation-policy/)）：

1. 主仓库源码 PR 只要填清模板末尾的文档影响字段、跑过主仓库自身的测试和契约检查，就可以独立合并（不在主仓库 `doc/` 目录堆砌长篇说明文章）；
2. 源码合入主分支后，由 `CCB-Docs` 从最新提交单向拉取公开接口声明并刷新双语参考手册。

## 4. 从上游选择性搬运内容的规矩

从 CDDA、CBN 等兼容开源分支搬运好用的特性或修复时（详见 [上游同步说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/maintenance/upstream-sync/)）：

- **不准整块硬塞几千行大补丁**：先按 `<= 800` 行的模块边界拆干净；
- 把里面旧式的全局单例、阻塞弹窗和已经废弃的 JSON EOC 改写为本分支的 `WorldRuntime&`、非阻塞交互协议和 `Lua` 接口；
- 在提交记录和 PR 里写清楚原仓库、原 commit 范围、原作者署名和许可证，并先看一眼 `SYNC_EXCLUDED_PRS.md` 确认不是已被本分支明确排除的设计。
