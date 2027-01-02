---
sidebar_position: 3
title: 提交 Pull Request
description: 从 Fork 建分支、跑本地检查到按模板填好 Responsible human 与验证记录的完整 PR 流程。
---

# 提交 Pull Request

往《大灾变：净化协议》主仓库 [CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb) 交代码、Lua 脚本、内置 MOD 或构建修改，全部走 GitHub Pull Request（PR）。你不需要先有组织写权限，直接 Fork 一份到自己账号下提 PR 就行。

## 动手前先看五条硬规矩

1. **可以用 AI 辅助，但每个 PR 必须填真人 `Responsible human`**：允许用 AI 写代码、补测试或写注释（不用汇报用了哪个模型），但 PR 模板里必须填一个真人的 GitHub `@用户名` 负责（详见 [Responsible human 责任说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/responsible-human/)）。填名字的人必须自己逐行读完 `git diff`、确认许可证合规、亲自编过跑过测试，并能回答审查提问；自己都没看懂、编译都没跑就整包甩上来的 AI 稿直接关。
2. **一个 PR 只干一件事**：别把几千行上游搬运、全文件格式重排和自己的新功能混进同一个 PR；严禁扫描、修改或提交 `obj-lua/` 与 `tests/obj-lua/`。
3. **默认游玩路径不收缺贴图半成品**：往默认流程里加日常能见到的新载具、车体部件、常见怪物、地形家具或物品，必须同步在 `CCB_UNDEAD_PEOPLE` 配好可用贴图，且保证电脑端和 Android 端都能正常操作。贴图还没画完的内容必须先挂在默认关闭的实验开关或实验 MOD 下。
4. **标了 `Performance`（性能优化）必须贴前后实测数据**：写清同一存档/种子、同一场景修改前后的帧率或耗时对比，不收只有“理论上更快”却没实测数字的优化 PR。
5. **大改先沟通**：破坏旧存档兼容、改公共 Lua 接口或跨模块大改前，先开 Issue 把方案聊透再写代码。

## 1. Fork 仓库并配好远端

在 GitHub 点右上角 **Fork** 把主仓库复刻到你自己的账号下，然后克隆到本地并加上官方 `upstream` 远端：

```bash
git clone https://github.com/<你的GitHub账号>/Cataclysm-Cleanwater-Bomb.git
cd Cataclysm-Cleanwater-Bomb
git remote add upstream https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb.git
git fetch upstream
```

这里 `origin` 是你自己的 Fork，`upstream` 是官方主仓库。

## 2. 同步最新 `master` 并单开功能分支

每次做新任务都从最新的 `upstream/master` 切一个干净分支出来，千万别直接在 `master` 分支上改：

```bash
git switch master
git pull --ff-only upstream master
git push origin master
git switch -c fix/short-topic-name
```

分支名起得直白点就行，比如 `fix/android-touch-crash`、`feat/lua-camp-dialogue`。做第二件事就回 `master` 另开一个新分支，别在同一个分支上连着堆好几件不相干的事。

## 3. 写代码时守住模块边界与文件行数上限

改完随时用 `git status -sb` 和 `git diff` 看一眼有没有带进多余改动：

- **四层单向依赖（`L0 → L3`，底层不准反调上层界面）**：`src/core/`、`src/protocol/` → `src/sim/`、`src/domains/`、`src/activities/` → `src/scripting/`、`src/session/` → `src/legacy_frontends/`；
- **单文件与函数行数硬上限**：模块化 `.cpp <= 800` 行、`.h <= 600` 行、单个函数 `<= 120` 行。如果你要改的 `.cpp` 已经超过 `650` 行、或者目标函数已经超过 `90` 行，**必须先把独立子逻辑拆成单独的辅助函数或 `<模块>_*.cpp` 子文件**，再往里加新逻辑（详见 [核心开发指南 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/core-dev-guide/)）；
- **新玩法一律写 Lua**：用 `Lua Platform v1`（`require("ccb")`）写玩法与内容，不再收已移除的 JSON EOC 或旧版 Lua v5；
- **代码格式与自动生成文件**：C++17 格式遵循仓库 `.astylerc`（AStyle 3.1，只格式化你动过的代码段）；不要手改 `ai/generated-files.yml` 里列出的自动生成文件，改了公开接口要跑对应生成脚本刷新。

## 4. 按你改动的范围跑完本地验证

别靠 GitHub CI 替你试编译——没在自己环境编过测过、或者弄挂了现成测试的 PR 会直接退回自修。按你动了哪一块挑最贴近的一档检查跑通（完整命令表见 [验证命令速查 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/) 与 [三层测试说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/testing/)）：

| 你改了哪块 | 本地至少跑什么检查 |
|---|---|
| 头文件包含、目录分层、仓库元数据 | `python3 tools/agent/check_project_metadata.py`、`check_arch_boundaries.py --check --strict-target`、`check_ui_blocking.py --check` |
| `L0 / L1` 纯模拟与协议逻辑 | **第一层独立测试**：`cmake -S tests/standalone -B out/standalone -G Ninja && ctest --test-dir out/standalone --output-on-failure` |
| Lua 接口契约或内置 Lua MOD | **第二层无头校验**：`python3 -m unittest discover -s tools/lua_api -p 'test_*.py'`、`mod_sdk.py check`、`--check-mods`、`ccb_headless --verify-only` |
| 核心玩法、跨系统集成、存档读写 | **第三层完整目标**：编译 `cataclysm-tiles` 与 `ccb_headless`，跑对应过滤器的 `cata_test-tiles "<标签或用例名>"` 并进游戏实测 |
| 底层静态 JSON 配置契约 | `python3 tools/json_api/generate_contracts.py --check` |
| Android 工程与触控前端 | `cd android && ./gradlew test` / `./gradlew assembleDebug` |

跑了什么就如实往 PR 里贴什么；没跑的项写明为什么没跑，绝不能编造没跑过的测试结果。

## 5. 提交 Commit 并推上你的 Fork

只把这次任务相关的文件加进去：

```bash
git add path/to/file1 path/to/file2
git diff --cached
git commit
git push -u origin fix/short-topic-name
```

如果搬运或参考了上游 CDDA / CBN 等兼容开源仓库的代码，务必在 Commit 正文和 PR 说明里写清来源仓库、原 commit 哈希并保留原作者署名（如 `Co-authored-by`）。还没写完但想先给别人看一眼思路时，可以在 GitHub 上先开成 **Draft PR**。

## 6. 按主仓库模板填全 PR 说明

创建 PR 时保留 [`.github/pull_request_template.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/pull_request_template.md) 里的所有 `####` 小标题（CI 脚本会按标题自动解析检查）：

### `#### Summary`（严格只写一行，用来生成更新日志）

```markdown
#### Summary
Bugfixes "修复双手持握切换射击模式时的空指针崩溃"
```

开头分类词只能从这几个里面选：`Features`、`Content`、`Interface`、`Mods`、`Balance`、`Bugfixes`、`Performance`、`Infrastructure`、`Build`、`I18N`；纯内部重构不需要写进玩家更新日志时，单独写一行 `None`（详细分类口径见主仓 [`doc/CHANGELOG_GUIDELINES.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/doc/CHANGELOG_GUIDELINES.md)）。

### `#### Responsible human`（必填一个真人 GitHub 账号）

```markdown
#### Responsible human
@你的GitHub用户名
```

### `#### Purpose of change` / `Describe the solution` / `Testing`

- 如果这个 PR 彻底修好了某个 Issue，在 `Purpose of change` 里写英文 `Fixes #123`（或 `Closes #123`，写中文“修复 #123”GitHub 不会自动关单）；
- `Describe the solution` 简明扼要写清改了哪条数据流、怎么避开旧存档兼容问题；
- `Testing` 贴出你实际跑过的命令行、CMake preset、测试用例名以及进游戏手测的步骤。

### 末尾四个文档影响字段

- `#### Documentation impact`
- `#### Related CCB-Docs PR`
- `#### Affected documentation IDs`
- `#### Generated reference impact`

如果动了主仓库 `ai/docs-impact.yml` 监控的公开 Lua 接口或 JSON 契约，这四项不能留默认的 `None`，需按 [CCB-Docs 单向同步规则 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/contributing/documentation-policy/) 写明影响的文档 ID（主仓源码 PR 通过自身 CI 后可独立合入，随后由 `CCB-Docs` 单向拉取刷新）。

## 7. 跟进 CI 报错与代码审查

1. 提交后盯一下 PR 底部的 GitHub Actions 检查；红了就点进日志看最早报出的那条错误，在本地复现修好后直接 `git push` 到同一个分支（不要动不动把 PR 关了重开一个新的）。
2. 如果等待期间主仓库 `master` 合入了别人的冲突改动，在本地同步变基后用 `--force-with-lease` 更新自己的分支：
   ```bash
   git fetch upstream
   git rebase upstream/master
   git push --force-with-lease
   ```
3. 审查意见全部改完回复、CI 全绿后，由对应模块维护者或项目主管合并；合入后如引出了自身改动的回归 Bug，请继续跟进把尾巴收干净。

想了解你的 PR 推上去之后系统怎么自动打标签，接着看 [标签与分流规则](./labels)。
