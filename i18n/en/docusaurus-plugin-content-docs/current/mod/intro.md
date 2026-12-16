---
sidebar_position: 1
title: Create a MOD
description: 'Build Cataclysm: Cleanwater Bomb MODs with Lua Platform v1 (require("ccb")), the sole native content and scripting interface.'
---

# Create a Cataclysm: Cleanwater Bomb MOD

Cataclysm: Cleanwater Bomb uses **Lua Platform v1** (`local ccb = require("ccb")`) as its sole native content and scripting interface:

- **Content definitions** (`ccb.content`) define items, recipes, armor, monsters, mutations, bionics, mapgen, and more in `main.lua` or ordered `*.data.lua` files.
- **Gameplay & runtime logic** (`ccb.runtime`, `ccb.services`, `ccb.dialogue`, `ccb.state`, `ccb.tasks`) handles events, synchronous hooks, NPC dialogues, persistent scoped state, and cross-save scheduled tasks.
- **EOC (`effect_on_condition`) and Lua API v5 have been removed** from the engine. Static JSON is retained only for low-level engine configuration and legacy static-data compatibility.

| Goal | Start here |
|---|---|
| Zero-to-running Lua Platform v1 guide | [Lua Platform v1: Quickstart ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/overview/) |
| Two-stage lifecycle & runtime architecture | [Lifecycle & Runtime Architecture ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/lifecycle-and-architecture/) |
| Inspect the authoritative LuaLS contract | [ccb_platform_v1.d.lua ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua) |
| Browse or install MODs | [Cataclysm: Cleanwater Bomb MOD Hub](/en/mods) |
| Register a community MOD from your own repository | [Community registration guide ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.en.md) |

## Minimal Layout

A minimal Lua Platform v1 MOD contains only a root `main.lua`. An optional root `mod.lua` returns `ccb.ModDefinition { ... }` to declare its ID, display name, version, and dependencies. It does not require `modinfo.json`, `manifest.json`, or a `lua/` directory.

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1,
    "Requires Cataclysm: Cleanwater Bomb Lua Platform v1; got " .. tostring(ccb.platform_version))

ccb.runtime.handler("welcome", function()
    ccb.services.message("My first Cataclysm: Cleanwater Bomb Lua Platform v1 MOD is running.")
end, 1)

ccb.runtime.on("world_ready", "welcome")
```

## CCB-Docs Cookbooks & 7-Volume API Reference

### 6 Practical Cookbooks

- [Items, Armor, Multi-Pockets, Recipes & Construction ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/items-and-recipes/)
- [Active Items, Effects, Mutations, CBMs, Spells & Tasks ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/active-items-buffs-and-tasks/)
- [Monsters, Special Attacks, Item Groups & Mapgen ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/monsters-and-mapgen/)
- [NPC Dialogue Trees, Factions, Camps & Missions ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/dialogue-and-missions/)
- [Event Hooks, Interception, State & Co-op Multiplayer ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/hooks-state-and-coop/)
- [Migrating CDDA JSON + EOC to Cataclysm: Cleanwater Bomb Lua Platform v1 ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/cdda-eoc-migration/)

### 7-Volume Generated API Reference

1. [Entrypoint and Core Types ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/entrypoint-and-core/)
2. [Content Definitions and Builders (`ccb.content`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/content/)
3. [Runtime and Event Hooks (`ccb.runtime`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/runtime-and-events/)
4. [Domain Services (`ccb.services`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/services/)
5. [NPC Dialogue System (`ccb.dialogue`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/dialogue/)
6. [State, Tasks, and Presentation (`ccb.state` / `ccb.tasks` / `ccb.presentation`) ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/state-tasks-presentation/)
7. [Complete Class and Function Index ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/class-index/)

Use Catapult to install catalog MODs. When publishing your own, provide a versioned ZIP, the Cataclysm: Cleanwater Bomb versions you tested, `lua_api: 1`, maintainers, and an issue tracker. See [Mod compatibility ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/compatibility/mods/) for dependency and ID stability rules.
