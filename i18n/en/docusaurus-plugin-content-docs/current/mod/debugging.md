---
sidebar_position: 4
title: Debugging and Load Checks
description: Quickly pinpoint errors with luac, mod_sdk.py, --check-mods, ccb_headless, and debug.log.
---

# Debugging and Load Checks

Editing `.lua` scripts doesn't require recompiling C++, nor do you need to launch the main menu, create a world, and wait through loading screens every time to see if something is wrong. By checking in order from fastest to slowest across the four steps below, most typos and reference errors can be tracked down in seconds (for the low-level troubleshooting guide, see [CCB-Docs: Debugging & Troubleshooting ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/debugging/)).

| Check Step | What It Catches | What to Run |
|---|---|---|
| **1. Syntax & Type Checks** | Missing parentheses/`end`, or function names and argument types that don't match `ccb_platform_v1.d.lua` | `/usr/bin/luac -p`, `tools/lua_api/mod_sdk.py check` |
| **2. CLI Load Validation** | Invalid `mod.lua` fields, `ccb.content` referencing nonexistent material/skill IDs, or missing dependencies | `--userdir ... --check-mods`, `./ccb_headless --verify-only` |
| **3. Runtime Behavior Testing** | Errors when spawning items, crafting, triggering `on_use`, running event hooks, or NPC dialogue | In-game debug menu, `ccb_headless --seed ... --turns ...` |
| **4. Save/Load & Multi-Mod Testing** | Data loss in `ccb.state` / `ccb.tasks` after saving and reloading, or conflicts with other mods | Standalone test save load/save checks, `inspect_state.py` |

## 1. Run Syntax and Static Type Checks First (Results in One Second)

After saving your edits, run the system `luac` compiler and the repository's SDK check script for a quick pass:

```bash
# Check for basic Lua syntax errors
/usr/bin/luac -p - < mods/survivor_toolkit/mod.lua
/usr/bin/luac -p - < mods/survivor_toolkit/main.lua

# If lua-language-server is installed, use mod_sdk.py to check parameter names and types against the official API declarations
python3 tools/lua_api/mod_sdk.py check mods/survivor_toolkit
```

## 2. Run `--check-mods` with a Temporary User Directory

Make a habit of always passing `--userdir /tmp/ccb-mod-test` while testing so you neither corrupt your regular save files nor get tripped up by stale settings:

```bash
mkdir -p /tmp/ccb-mod-test/config /tmp/ccb-mod-test/mods
cp -r mods/survivor_toolkit /tmp/ccb-mod-test/mods/

# Pass the id from mod.lua (or the folder name if mod.lua is omitted)
./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit
```

If you have built or downloaded the headless binary `ccb_headless`, you don't even need to initialize a graphical window—you can also run dozens of simulation turns directly using a fixed random seed:

```bash
./ccb_headless --verify-only --datadir data --user-dir /tmp/ccb-mod-test
./ccb_headless --seed 424242 --turns 20 --datadir data --user-dir /tmp/ccb-mod-test
```

## 3. Always Fix the "First Error" First

When the engine executes `main.lua` to register content, if even a single definition fails validation mid-load, it rolls back everything registered so far in that batch in reverse order and prints the root cause to `/tmp/ccb-mod-test/config/debug.log` (the in-game Lua error panel also displays it). The string of errors that follows is usually just a cascade. Checking in this order is the fastest way to isolate the problem:

1. Open `debug.log`, search directly for your mod ID, and check which `.lua` file and line number the **earliest** error points to.
2. Identify which stage failed: invalid `mod.lua` metadata, a runtime error while executing `main.lua`, or a cross-table reference check failure after all files finished running (for example, a recipe referencing a nonexistent material ID).
3. Whenever calling `ccb.services.*` in your script, check the return status first with `if res.ok then ... end`, and verify any entity handle with `handle:is_valid()` before using it (for example, in case a monster died on the previous turn).
4. Re-run `--check-mods` immediately after fixing the first error instead of blindly editing a dozen places at once.

### Five Most Common Error Causes

| Symptom | Most Likely Cause |
|---|---|
| Mod cannot be found | Not placed inside `mods/` under the active `--userdir`, nested inside an extra folder layer, or the ID contains the forbidden `#` character |
| `mod.lua` rejected by loader | Missing `return ccb.ModDefinition { ... }` at the end, unsupported `category` value, or a typo in a prerequisite mod ID in `dependencies` |
| `ccb.content` validation failed and rolled back | Misspelled material, skill, or crafting category ID (or referencing something from another mod that hasn't loaded yet), or constructor table field names don't match `ccb_platform_v1.d.lua` |
| Skill does nothing or throws a script error in-game | Forgot to check `handle:is_valid()` / `res.ok`, or stored a turn-scoped `GameHandle` directly inside persistent `ccb.state` |
| In-game "Hot Reload Lua Scripts" fails | Hot reload only refreshes runtime callback functions **without modifying static `ccb.content` item/recipe definitions**; if you added, removed, or modified items or recipes, exit to the main menu and reload the save |

## 4. Inspect Lua Save Data Directly Without Launching the Game

If your mod stores custom data in `ccb.state` or schedules multi-day timed tasks with `ccb.tasks`, you can inspect what was actually saved in a test world using the helper script included in the main repository:

```bash
python3 tools/lua_api/inspect_state.py /tmp/ccb-mod-test/save/<world_name>/lua_platform_world.json --mod survivor_toolkit
```

When asking for help with an error in the [Mod Community](/community) or on GitHub, include all four pieces of information below at once so others can pinpoint the issue right away:

- The exact version (or Git commit) of *Cataclysm: Cleanwater Bomb* you are running;
- The relevant code snippets from `mod.lua` and `main.lua`, plus any other mods enabled at the same time;
- The exact command line you ran;
- The earliest raw error excerpt from `config/debug.log` (and `config/crash.log` if the game crashed).

## 5. Run a Quick Manual Playtest Before Releasing

Once all CLI checks are green, launch a clean test world with only "Core + your mod" enabled and walk through the full flow:

1. Use the in-game debug menu to spawn your newly added items and monsters, and verify their names, descriptions, icon colors, and stats.
2. Test crafting, item usage, `on_use` effects, or NPC dialogue as a normal player would.
3. **Save the game, exit completely, and reload the save**, confirming that variables saved in `ccb.state` and scheduled tasks in `ccb.tasks` are preserved.
4. Drive far enough away to unload the current map area and then return, making sure long-running mechanics neither break nor trigger twice.

If your mod needs to run alongside other major mods or will receive future updates, continue to [Dependencies, Cross-Mod Integration, and Save Compatibility](./compatibility).
