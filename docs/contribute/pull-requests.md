---
sidebar_position: 3
title: 提交 Pull Request
description: 从 Fork、分支和反巨石审查开始，按《大灾变：净化协议》PR 模板填写 Responsible human、验证证据与文档影响。
---

# 提交 Pull Request

:::info[本课目标]
**完成标志**：PR 只解决一个问题，指定真实人类 `Responsible human`，`Summary`、分层验证记录、文档影响与 Issue 关联完整
:::

《大灾变：净化协议》的代码、Lua Platform v1、底层配置、内置 MOD 与构建脚本都通过 [CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb) 的 Pull Request 合入。Fork 后从自己的仓库提交即可。

## 0. 开始前确认

- 改动符合项目许可（CC-BY-SA 3.0 及兼容条款），你有权提交全部内容并保留原作者与来源署名；
- **指定真实的 `Responsible human`**：《净化协议》允许 AI 辅助开发及自动化 PR，不强制披露工具或模型，但每个 PR **必须指定一名真实的 `Responsible human`**（详见 [Responsible human 政策 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/)），由其理解实现、亲自审阅完整 `git diff`、对所有报告的测试负责并回应审阅；
- 一个 PR 只处理一个问题及其必要测试与契约更新，严禁把数千行上游补丁或无关格式混入同一 PR；
- 大型设计、破坏存档/API 兼容的修改或新内置 MOD 先通过 Issue 或社区确认范围；
- 从最新 `master` 开始，严禁扫描、修改或提交 `obj-lua/` 与 `tests/obj-lua/`。

## 1. Fork、克隆和远端

```bash
git clone https://github.com/<你的账号>/Cataclysm-Cleanwater-Bomb.git
cd Cataclysm-Cleanwater-Bomb
git remote add upstream https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb.git
git fetch upstream
```

约定：`origin` 指向你的 Fork，`upstream` 指向《净化协议》官方仓库。

## 2. 更新主分支并建立任务分支

```bash
git switch master
git pull --ff-only upstream master
git push origin master
git switch -c fix/clear-short-name
```

分支名应简短表达任务，例如 `fix/android-input-crash`、`feat/lua-beacon-item`。不要直接在 `master` 上开发，也不要在一个分支连续堆叠无关改动。

## 3. 修改时遵守反巨石与架构边界

随时检查变更范围：

```bash
git status -sb
git diff
```

- **四层单向依赖（L0 → L3）**：`src/core/`、`src/protocol/` → `src/sim/`、`src/domains/`、`src/activities/` → `src/scripting/`、`src/session/` → `src/legacy_frontends/`；
- **反巨石尺寸上限与预拆分铁律**：模块化 `.cpp <= 800` 行、`.h <= 600` 行、单函数 `<= 120` 行；修改 `> 650L` 的 `.cpp` 或 `> 90L` 的函数前**必须先拆分子职责**（详情见 [核心开发指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/)）；
- **Lua-first**：新玩法与内容通过 `Lua Platform v1`（`require("ccb")`）编写，禁止引入已移除的 EOC（`effect_on_condition`）或 Lua v5；
- **格式化与生成文件**：C++17 遵循 `.astylerc`（AStyle 3.1）；不要手改 `ai/generated-files.yml` 列出的生成文件，如调整公开 API 契约需同步重新生成并检查。

## 4. 提交可审查的 Commit

只暂存本任务文件：

```bash
git add path/to/file1 path/to/file2
git diff --cached
git commit
```

提交标题用祈使语气说明结果（约 50–72 字符），正文解释“为什么”并在需要时保留上游作者署名（`Co-authored-by` / 来源 commit）：

```text
Fix choice session re-entry on item use

Validate active ChoiceSpec state before dispatching follow-up commands.

Fixes #123
```

## 5. 按三层金字塔与门禁验证

根据改动类型选择最窄且充分的检查（完整清单见 [验证快速入门 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/) 与 [三层测试金字塔 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/testing/)）：

| 改动类型 | 首选验证 |
|---|---|
| 架构分层 / 头文件 / 元数据 | `python3 tools/agent/check_project_metadata.py`、`check_arch_boundaries.py --check --strict-target`、`check_ui_blocking.py --check` |
| L0/L1 纯模拟与协议逻辑 | **Tier 1**：`cmake -S tests/standalone -B out/standalone -G Ninja` + `ctest --test-dir out/standalone --output-on-failure` |
| Lua Platform v1 契约 / Mod | **Tier 2**：`python3 -m unittest discover -s tools/lua_api -p 'test_*.py'`、`mod_sdk.py check`、`--check-mods`、`ccb_headless --verify-only` |
| 全引擎核心集成 / 存档 | **Tier 3**：`cmake --build --preset linux-tiles-sounds-x64 --target cataclysm-tiles ccb_headless`、`cata_test-tiles "<filter>" --rng-seed ...` |
| 底层 JSON 配置 / 静态兼容 | `python3 tools/json_api/generate_contracts.py --check` |
| Android | `cd android && ./gradlew test` / `./gradlew assembleDebug` |

在 PR 中只记录实际运行通过（或失败）的命令、CMake preset、seed 与未运行项，严禁虚报验证。

## 6. 推送并创建 PR

```bash
git push -u origin fix/clear-short-name
```

在 GitHub 创建 Pull Request 时确认 `base` 为 `CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb` 的 `master`，`compare` 为你自己的功能分支。多步骤或待讨论改动可先开 **Draft PR**。

## 7. 正确填写 PR 模板

主仓库当前模板位于 [`.github/pull_request_template.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/pull_request_template.md)，请保留全部 `####` 标题：

### `#### Summary`：精确一行

```markdown
#### Summary
Bugfixes "修复重入 ChoiceSession 时的状态校验遗漏"
```

可选分类：`Features`、`Content`、`Interface`、`Mods`、`Balance`、`Bugfixes`、`Performance`、`Infrastructure`、`Build`、`I18N`，不入更新日志时单独写 `None`（语义见 [`doc/CHANGELOG_GUIDELINES.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/doc/CHANGELOG_GUIDELINES.md)）。

### `#### Responsible human`：必填真实人类账号

```markdown
#### Responsible human
@your-github-handle
```

机器人或 AI 工具不能替代真实人类承担实现错误、兼容性或策略冲突责任。

### `#### Purpose of change` / `Describe the solution` / `Testing`

- 若 PR 完全解决某个 Issue，在 `Purpose of change` 写英文关闭关键词（`Fixes #123` / `Closes #123` / `Resolves #123`；中文“修复 #123”不会自动关闭 Issue）；
- 在 `Describe the solution` 解释关键数据流、四层边界影响与兼容取舍；
- 在 `Testing` 列出实际执行命令、CMake preset、测试用例与手测步骤。

### 文档影响四字段与 `CCB-Docs` 单向同步

模板末尾要求填写：

- `#### Documentation impact`
- `#### Related CCB-Docs PR`
- `#### Affected documentation IDs`
- `#### Generated reference impact`

根据主仓库 `ai/docs-impact.yml`，改动公开 Lua 契约或 JSON 注册契约时不得保留模板占位 `None`；日常遵循 [CCB-Docs 单向同步政策 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/documentation-policy/)，源码 PR 独立合入后由 `CCB-Docs` 单向拉取刷新。

## 8. 处理 CI 与审查

1. 先定位第一条属于当前改动的有效 CI 错误并在本地复现修复；
2. 推送到同一分支更新 PR，不要频繁关闭重开；
3. 若 `upstream/master` 前进，使用 `git fetch upstream && git rebase upstream/master && git push --force-with-lease` 同步（切勿对共享分支强推）；
4. 所有审查对话解决、门禁通过后由维护者合并。

## 常见退回原因

- `Summary` 缺失、分类错误或超过一行；
- 未填写真实的 `Responsible human`，或责任人无法解释改动与复现验证；
- 触犯四层边界、反巨石尺寸上限或未先拆分超标文件/函数；
- 测试只写“应该可以”，未给出实际命令或复现证据；
- 混入不相关改动、`obj-lua/`、本地缓存或未经审查的 `.po/.pot` 修改；
- 公开契约变动但未同步刷新生成清单或填写文档影响。

PR 标签如何由 `Summary` 和文件路径自动添加，见[标签与分流规则](./labels)。
