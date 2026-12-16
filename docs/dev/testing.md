---
sidebar_position: 4
title: 测试与调试
description: 使用《大灾变：净化协议》三层快速测试金字塔与 tools/agent 静态门禁完成精准验证。
---

# 测试与调试

:::info[本课目标]
**完成标志**：能根据改动范围选择最窄、最快的验证层级，并在 PR 中如实记录命令、seed 与作用域
:::

完整策略与命令清单见：[验证快速入门 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/quickstart/)、[三层测试金字塔与验证策略 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/testing/) 与 [调试与故障定位 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/validation/debugging/)。

## 1. 三层快速测试金字塔

《净化协议》将绝大多数日常回归收敛在秒级、低内存的隔离测试中：

| 层级 | 入口与目标 | 典型耗时与特性 | 适用场景 |
|---|---|---|---|
| **Tier 1** | `tests/standalone/`（31 个纯 L0/L1 CTest + `sim_link_probe_test`） | **`< 3s`、`< 50 MB` RAM**；零 SDL3/Lua 依赖，支持 ASan/UBSan | `src/core/`、`src/protocol/`、`src/sim/`、`ChoiceSpec`、`component_codec` |
| **Tier 2** | `ccb_headless` 确定性重放 + `Lua Platform v1` 契约/Mod 检查 | **Lua 改动 `0s` C++ 重编** | 多回合 `--seed` 重放、`--verify-only`、`--check-mods`、`tools/lua_api/` 测试 |
| **Tier 3** | `cata_test` / `cata_test-tiles`（Catch2 核心集成测试） | 全数据/跨领域集成 | 配合 `-DCATA_TEST_SUITE=lua\|focused` 与标签过滤器、`--rng-seed` |

### 常用分层命令

```bash
# Tier 1：纯 L0/L1 独立测试
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel 2
ctest --test-dir out/standalone --output-on-failure

# Tier 2：无头确定性步进与 Lua Platform v1 契约检查
./out/build/linux-tiles-sounds-x64/src/RelWithDebInfo/ccb_headless \
  --seed 424242 --turns 20 --datadir data --user-dir /tmp/ccb_run
python3 -m unittest discover -s tools/lua_api -p 'test_*.py'

# Tier 3：聚焦 Catch2 用例（避免无过滤跑全量）
./out/build/linux-tiles-sounds-x64/tests/RelWithDebInfo/cata_test-tiles "[refactor_safety]" --rng-seed 12345
```

## 2. `tools/agent/` 静态架构门禁（`< 3s`）

修改 `src/` 代码边界、头文件或元数据时，提交前应先运行匹配门禁（禁止扫描 `obj-lua/`）：

| 门禁脚本 | 检查内容 |
|---|---|
| `python3 tools/agent/check_arch_boundaries.py --check --strict-target` | 四层单向包含、`.cpp <= 800L` 软上限 / `1000L` 硬上限、`src/` 根目录冻结 `<= 5` 文件、禁止 `g->`/`avatar` |
| `python3 tools/agent/check_ui_blocking.py --check` | 核心/领域/活动零阻塞弹窗（`U1=U2=U3=U5=0`） |
| `python3 tools/agent/check_sim_link_wall.py --link-probe` | `ccb_sim` 对前端/SDL/ImGui/curses 符号未解析引用 `B0 = 0` |
| `python3 tools/agent/check_include_hygiene.py --manifest-only` | 头文件包含卫生与条件宏保护清单 |
| `python3 tools/agent/check_refactor_completion.py --wp` | 全仓反巨石与架构指标棘轮 |
| `python3 tools/agent/check_project_metadata.py` | 仓库元数据、文档影响与路由一致性 |

## 3. 调试与故障定位要点

- **先复现再修**：记录《净化协议》commit、CMake preset、存档副本、MOD 列表、`--seed` 与 `debug.log` 中的第一条有效错误；
- **隔离状态检查**：使用 `python3 tools/lua_api/inspect_state.py <world>/lua_platform_world.json --mod <ID>` 只读排查持久 Lua 状态；
- **内存越界排查**：在 `tests/standalone/` 开启 `-fsanitize=address,undefined` 快速定位，代价远低于全游戏重编。

下一课：[提交贡献](./contributing)
