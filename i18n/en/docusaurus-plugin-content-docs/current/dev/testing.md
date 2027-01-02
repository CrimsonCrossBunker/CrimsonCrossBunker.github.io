---
sidebar_position: 4
title: Testing & Debugging
description: Choose the right fast test tier and run static architecture boundary checks under tools/agent based on the scope of your changes.
---

# Testing & Debugging

You do not need to run thousands of full integration tests from start to finish after every edit. Pick the test tier closest to the layer you modified to verify nothing broke in seconds (see [CCB-Docs: Validation Quickstart ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/quickstart/) and [Three-Tier Testing Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/testing/) for the complete command reference).

## 1. When to Use Each of the Three Test Tiers

| Tier | Test Target | Speed & Characteristics | Best Suited For |
|---|---|---|---|
| **Tier 1** | `tests/standalone/` (31 pure L0/L1 standalone test suites) | **Completes in under 3 seconds with < 50 MB RAM**; zero SDL3/Lua dependencies, ideal for sanitizers | `src/core/`, `src/protocol/`, `src/sim/`, non-blocking interaction protocols, and serialization components |
| **Tier 2** | `ccb_headless` headless replay + Lua API & mod checks | **0 seconds to recompile C++** when modifying pure Lua scripts | Deterministic fixed-seed multi-turn stepping, `--verify-only`, `--check-mods`, and `tools/lua_api/` unit tests |
| **Tier 3** | `cata_test` / `cata_test-tiles` core integration tests | Loads full game data to verify cross-module interactions | Always filter by tag or test case name (never run unfiltered full suites unnecessarily) and record `--rng-seed` |

### Common Commands

```bash
# Tier 1: Pure low-level and simulation standalone tests
cmake -S tests/standalone -B out/standalone -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build out/standalone --parallel 2
ctest --test-dir out/standalone --output-on-failure

# Tier 2: Headless deterministic turn stepping and Lua API unit tests
./out/build/linux-tiles-sounds-x64/src/RelWithDebInfo/ccb_headless \
  --seed 424242 --turns 20 --datadir data --user-dir /tmp/ccb_run
python3 -m unittest discover -s tools/lua_api -p 'test_*.py'

# Tier 3: Run core integration tests filtered by tag
./out/build/linux-tiles-sounds-x64/tests/RelWithDebInfo/cata_test-tiles "[refactor_safety]" --rng-seed 12345
```

## 2. Static Architecture Boundary Checks (Under 3 Seconds)

Whenever you modify header includes under `src/`, add new `.cpp`/`.h` files, or edit large files, run the static checks in `tools/agent/` locally before committing (remember: never scan `obj-lua/`):

| Check Script | What It Verifies |
|---|---|
| `python3 tools/agent/check_arch_boundaries.py --check --strict-target` | Detects reverse layer dependencies across L0–L3, files exceeding `800` lines, prohibited files in `src/` root, and legacy global pointers |
| `python3 tools/agent/check_ui_blocking.py --check` | Ensures simulation, domain, and activity layers do not invoke blocking UI popups |
| `python3 tools/agent/check_sim_link_wall.py --link-probe` | Verifies that the `ccb_sim` static library has zero frontend/SDL/ImGui symbol dependencies |
| `python3 tools/agent/check_include_hygiene.py --manifest-only` | Checks header include hygiene and header guards |
| `python3 tools/agent/check_refactor_completion.py --wp` | Checks repo-wide large-file splitting and architecture metrics to prevent regressions |
| `python3 tools/agent/check_project_metadata.py` | Verifies consistency between repository metadata and documentation-impact fields |

## 3. Practical Tips for Debugging Crashes & Save State

- **Lock down a minimal reproduction first**: Record the commit hash, CMake preset, minimal broken save, `--seed` RNG seed, and the first error printed in `config/debug.log` before editing code.
- **Inspect persistent Lua data in saves directly**: Run `python3 tools/lua_api/inspect_state.py <save-world-dir>/lua_platform_world.json --mod <mod-id>` to view the serialized table structure directly.
- **Catch out-of-bounds memory access and dangling pointers**: Prefer writing a reproduction case in `tests/standalone/` compiled with `-fsanitize=address,undefined`—it rebuilds dozens of times faster than the full graphical client.

Once local checks pass, finish by reading [Coding Standards & PR Guidelines](./contributing).
