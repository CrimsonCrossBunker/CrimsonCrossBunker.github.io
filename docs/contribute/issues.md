---
sidebar_position: 2
title: 报 Bug 与提建议
description: 怎么把《大灾变：净化协议》的 Bug 复现、坏档和日志一次发全，让开发者拿到就能修。
---

# 报 Bug 与提建议

报 Bug 最怕只有一句“我闪退了”“某把枪坏了”——没版本号、没存档、没触发步骤，开发者在几千个文件里根本没法猜现场。只要按下面把关键信息一次给齐，修起来通常很快。

## 先选对反馈入口

| 你的情况 | 直接发去哪 |
|---|---|
| 习惯用 GitHub，报崩溃、坏档或明确的代码 Bug | [主仓库 GitHub Bug Report 模板 ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=bug_report.yml) |
| 没有 GitHub 账号，在国内用中文反馈游戏 Bug | 填进 [社区在线 Bug 收集表 ↗](https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p)，或按 [标准格式](/community) 发在官方 1/2 群由表格维护员整理入表 |
| 想提新机制、平衡调整或玩法改动方案 | [主仓库 Feature Proposal 模板 ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=feature_proposal.yml) |
| 翻译错别字、漏翻或术语不统一 | [Crowdin 翻译平台 ↗](https://zh.crowdin.com/project/cataclysm-cleanwater-bomb) |
| 你自己已经知道怎么修的小问题 | 不用先开 Issue，直接提 [Pull Request](./pull-requests) |
| 新手不会装游戏、不知道某个机制怎么玩 | 先去 [官方交流群](/community) 问群友 |
| 官网教程或页面链接写错了 | 提给 [官网仓库 Issues ↗](https://github.com/CrimsonCrossBunker/CrimsonCrossBunker.github.io/issues) |

:::warning[先分清是真 Bug 还是机制建议]
崩溃闪退、存档读不出来、报错弹窗、或者说明写着能做但按下去失效，这叫 **Bug**；如果程序本来就是这么设计的，只是你觉得数值不合理或想换一种玩法，请走**功能/平衡建议**入口，把理由和影响写清楚。
:::

## 发出来之前先做四件小事

1. **看一眼是不是老版本早修过了**：实验版更新很勤，先核对你手头的发布包日期；如果是半个月前的老包，尽量在最新实验版试一下还在不在。
2. **搜一下有没有人报过一模一样的**：在社区在线 Bug 表或 GitHub Issues 搜一下报错关键词或物品名；已经有人报过的，直接在原条目下面补你的存档或复现细节，不用重复开单。
3. **排除外部 MOD 干扰**：如果你装了自己改的脚本或外部 MOD，先开个只勾内置内容的干净档试一下，确认到底是本体问题还是某个外部 MOD 的问题。
4. **把存档停在“再走两步就出事”的位置**：别交一个需要开发者先跑二十分钟图、睡三天觉才触发的大存档。

## 报 Bug 必填的六项内容

主仓库模板在 [`.github/ISSUE_TEMPLATE/bug_report.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/ISSUE_TEMPLATE/bug_report.yml)，不管提 GitHub 还是在群里报，都把这六样写明白：

### 1. 一句话标题（写清“干什么时出了什么错”）

```text
好：给 M4A1 装上 STANAG 弹匣后按 F 切换射击模式必闪退
差：枪有 Bug / 游戏老是崩
```

### 2. 实际发生了什么 vs 正常应该怎样

一两句话写清你看到的异常现象，别把自己的猜测当成既定事实：

```text
实际表现：角色给 M4A1 装入满弹 STANAG 弹匣后，按 F 选“切换射击模式”，窗口直接闪退并生成 crash.log。
预期表现：正常切到全自动模式，不闪退（空枪没插弹匣时按 F 切换是正常的）。
```

### 3. 一步步复现操作（1 → 2 → 3）

每一步只写一个动作，注明是“5 次里必出 5 次”还是“偶尔出”：

```text
1. 载入附件压缩包里的测试存档。
2. 按 i 打开背包，检查手里的 M4A1 并装入背包里的 STANAG 弹匣。
3. 退回主画面按 F，点选“切换射击模式”。
4. 游戏立刻退出，100% 复现。
```

### 4. 导出最小复现存档

在游戏里按 `ESC` 打开菜单，按 `d` 就能一键导出专供报 Bug 用的最小存档压缩包。原样上传这个 `.zip` 就行，别只单拎里面某一个零散文件出来（如果不用读档、在主菜单新建世界必崩，存档栏填 `无需存档` 并写清建档选项）。

### 5. 具体版本号、系统与已开 MOD

别只写“最新版”三个字——过两天别人看的时候早不知道你说的是哪一版了：

- 操作系统（如 `Windows 11 x64`、`Android 14`、`Ubuntu 24.04`）；
- 游戏主菜单左下角显示的**完整版本号 / 发包日期 / Git commit**；
- 这局世界勾选了哪些内置或社区 MOD。

### 6. 报错日志与截图

- 闪退崩溃：把游戏目录 `config/crash.log` 和 `config/debug.log` 作为文件附件传上来（别把几千行日志直接复制刷屏贴在聊天框里）；
- 贴图错位、UI 字叠在一起、地形断层：截一张能看清周围环境的完整画面，别只截指头大的一小块弹窗。

## 提机制或平衡建议怎么写更容易被采纳

功能建议模板在 [`feature_proposal.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/ISSUE_TEMPLATE/feature_proposal.yml)。开发组人手有限，纯许愿一句话“希望能加某某大系统”很难排上日程；下面这种写法最容易被接手：

1. **现在哪儿卡手或不合理**：玩家在什么具体场景下碰到了什么麻烦；
2. **具体打算怎么改**：改成什么规则、数值怎么算、对怪物和玩家分别有什么影响；
3. **依据是什么**：贴出实际游戏测试数据、代码位置或靠谱的现实参考资料（**注意：别拿豆包、ChatGPT 之类聊天 AI 随口编的回答当论据**）；
4. **先做哪一小步**：如果想法很大，先拆出一个两三天就能做完验收的第一步，别把十几个互不相干的愿望塞进同一个单子里。

Issue 提交后维护者怎么打标签分流，见 [标签与分流规则](./labels)。
