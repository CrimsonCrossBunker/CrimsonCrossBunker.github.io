---
sidebar_position: 4
title: 测试与调试
description: 按改动范围选用三层快速测试与 tools/agent 静态边界检查脚本。
---

# 测试与调试

改完代码不用每次都把几千条全量集成测试从头跑到尾。按你动了哪一层选最贴近的一档检查，几秒到几十秒就能验出有没有改坏东西（完整命令清单见 [CCB-Docs：验证快速入门 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/) 与 [三层测试说明 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/testing/)）。

## 1. 三层测试分别什么时候用

| 层级 | 测试目标 | 速度与特点 | 适合验什么改动 |
|---|---|---|---|
| **第一层** | `tests/standalone/`（31 组纯 L0/L1 独立测试） | **3 秒内跑完、内存不到 50 MB**；不依赖 SDL3 和 Lua，方便开内存越界检测 | `src/core/`、`src/protocol/`、`src/sim/`、非阻塞交互协议与序列化组件 |
| **第二层** | `ccb_headless` 无头回放 + Lua 接口与 MOD 检查 | 改纯 Lua 脚本 **0 秒重编 C++** | 固定随机种子多回合步进、`--verify-only`、`--check-mods`、`tools/lua_api/` 单测 |
| **第三层** | `cata_test` / `cata_test-tiles` 核心集成测试 | 加载完整游戏数据验跨模块联动 | 务必加上标签或用例名过滤（别不带参数硬跑全量）并记录 `--rng-seed` |

### 常用命令

```bash
# 第一层：纯底层与模拟独立测试
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel 2
ctest --test-dir out/standalone --output-on-failure

# 第二层：无头确定性回合步进与 Lua 接口单测
./out/build/linux-tiles-sounds-x64/src/RelWithDebInfo/ccb_headless \
  --seed 424242 --turns 20 --datadir data --user-dir /tmp/ccb_run
python3 -m unittest discover -s tools/lua_api -p 'test_*.py'

# 第三层：按标签筛选跑核心集成测试
./out/build/linux-tiles-sounds-x64/tests/RelWithDebInfo/cata_test-tiles "[refactor_safety]" --rng-seed 12345
```

## 2. 静态架构边界检查脚本（3 秒内跑完）

只要动了 `src/` 下的头文件包含、新增了 `.cpp/.h` 文件或者改了大文件，提交前先在本地跑一遍 `tools/agent/` 下的静态检查（同样严禁扫描 `obj-lua/`）：

| 检查脚本 | 查什么问题 |
|---|---|
| `python3 tools/agent/check_arch_boundaries.py --check --strict-target` | 四层是否出现反向引用、单文件是否超过 `800` 行、`src/` 根目录是否违规加文件、是否混回旧全局指针 |
| `python3 tools/agent/check_ui_blocking.py --check` | 模拟层、玩法领域层与活动层是否偷偷调了阻塞式界面弹窗 |
| `python3 tools/agent/check_sim_link_wall.py --link-probe` | `ccb_sim` 静态库是否零前端/SDL/ImGui 符号依赖 |
| `python3 tools/agent/check_include_hygiene.py --manifest-only` | 头文件包含规范与宏保护检查 |
| `python3 tools/agent/check_refactor_completion.py --wp` | 全仓库大文件拆分与架构指标防退化检查 |
| `python3 tools/agent/check_project_metadata.py` | 仓库配置元数据与文档影响字段一致性 |

## 3. 查崩溃与存档状态的实用技巧

- **先固定复现现场再改代码**：记下出问题时的 commit、CMake 预设、最小坏档、`--seed` 随机种子以及 `config/debug.log` 里报出的第一条错误；
- **直接查看存档里的 Lua 持久数据**：跑 `python3 tools/lua_api/inspect_state.py <存档世界目录>/lua_platform_world.json --mod <模组ID>` 就能直接看存进去的表结构；
- **查内存越界与野指针**：优先把复现写成 `tests/standalone/` 用例并加上 `-fsanitize=address,undefined` 编译，比直接挂着完整图形客户端重编快几十倍。

本地验证通过后，最后看 [代码规范与提交要求](./contributing)。
