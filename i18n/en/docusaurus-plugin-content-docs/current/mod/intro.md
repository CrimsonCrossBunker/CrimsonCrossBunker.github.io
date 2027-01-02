---
sidebar_position: 1
title: Modding Guide
description: 'Write, debug, and publish community mods for Cataclysm: Cleanwater Bomb using Lua Platform v1 (require("ccb")).'
---

# Modding Guide

You don't need to know C++ or recompile the game to make mods for *Cataclysm: Cleanwater Bomb*. Any solid text editor (VS Code with a Lua extension is recommended) is all you need to start writing.

The game now standardizes on **Lua Platform v1** (`local ccb = require("ccb")`) for modding:

- **Minimal directory layout**: The simplest mod only needs a `main.lua` at the root of its folder to run. When you want to specify a display name, version number, and upstream dependencies, add a `mod.lua` that returns `ccb.ModDefinition { ... }`.
- **Unified API for data and gameplay**: Use `ccb.content` to define items, crafting recipes, armor, monsters, professions, mutations, and mapgen; use `ccb.runtime`, `ccb.services`, `ccb.dialogue`, `ccb.state`, and `ccb.tasks` to register event hooks, call game services, build NPC dialogue trees, persist cross-save data, and run scheduled tasks.
- **Legacy JSON EOCs removed**: Upstream JSON-based `effect_on_condition` (EOC), legacy Lua API v5, the `game.*` global table, and `modinfo.json` are no longer used for new mods. Static JSON is now reserved only for low-level UI configuration and a small amount of legacy static data compatibility.

## Quick Navigation

| What you want to do | Where to go |
|---|---|
| Get your first minimal Lua mod running in 10 minutes | [1. Create Your First Lua Mod](./first-mod) |
| Add a new item and crafting recipe with Lua | [2. Add Items and Recipes with ccb.content](./content) |
| Quickly troubleshoot errors, inspect logs, and validate saves without launching the GUI | [3. Debugging & Load Checks](./debugging) |
| Configure required dependencies, optional integrations, and cross-version save compatibility | [4. Dependencies, Integrations & Save Compatibility](./compatibility) |
| Package a ZIP archive and register it in the community mod catalog | [5. Packaging Checks & Publishing](./test-and-publish) |
| Install community mods created by other players | [Community Mods Page](/mods) |
| Register a community mod from your own repository | [Community Mod Registration Guide ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.zh-Hans.md) |

## `CCB-Docs` Cookbook & Full API Reference

The five tutorials on this site walk you through setting up your project structure, running validation checks, and publishing. When implementing specific complex mechanics, check the **[CCB-Docs Developer Documentation ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/)**, which is generated directly alongside the game source code and includes ready-to-adapt examples:

- **Getting Started & Architecture**:
  - [Lua Platform v1: From Zero to Running ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/overview/)
  - [Two-Phase Loading & Runtime Architecture ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/lifecycle-and-architecture/)
- **6 Topic-Focused Cookbooks**:
  - [Items, Armor, Multi-Pocket Containers & Recipes/Construction ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/items-and-recipes/)
  - [Active Items, Buffs, Mutations, CBMs, Spells & Scheduled Tasks ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/active-items-buffs-and-tasks/)
  - [Monsters, Special Attacks, Item Groups & Mapgen ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/monsters-and-mapgen/)
  - [NPC Dialogue Trees, Factions, Camps & Missions ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/dialogue-and-missions/)
  - [Event Hooks, Action Interception, Persistent State & Co-op Guidelines ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/hooks-state-and-coop/)
  - [CDDA JSON + EOC to Cleanwater Bomb Lua Migration Reference ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/cdda-eoc-migration/)
- **7-Volume API Reference (Auto-Generated from Source)**:
  1. [Entrypoint & Core Types ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/entrypoint-and-core/)
  2. [Content Definitions & Builders (`ccb.content`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/content/)
  3. [Runtime & Event Hooks (`ccb.runtime`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/runtime-and-events/)
  4. [Game Domain Services (`ccb.services`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/services/)
  5. [NPC Dialogue System (`ccb.dialogue`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/dialogue/)
  6. [Persistent State, Scheduled Tasks & UI Presentation (`ccb.state` / `ccb.tasks` / `ccb.presentation`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/state-tasks-presentation/)
  7. [Complete Class & Function Index ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/class-index/)

## Where to Check When Docs and Code Disagree

Older CDDA JSON/EOC tutorials found online cannot be applied directly to this fork. If you suspect a field name or function parameter has changed, check these sources in order for the most accurate answer (and feel free to open an [Issue](/docs/contribute/issues) if you spot outdated info in these tutorials):

1. The main repository's type declaration file [`data/lua/types/ccb_platform_v1.d.lua`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua) and `data/lua/reference/ccb_platform_api_v1.json`;
2. The built-in complete example `data/mods/Lua_First_Example/` in the main repository, along with the scaffolding scripts `tools/create_lua_mod.py` and `tools/lua_api/mod_sdk.py`;
3. The C++ binding source in `src/scripting/lua_platform/` and loader code in `src/domains/systems/mod_manager*.cpp`.

Ready to get your hands dirty? Head straight to [Create Your First Lua Mod](./first-mod).
