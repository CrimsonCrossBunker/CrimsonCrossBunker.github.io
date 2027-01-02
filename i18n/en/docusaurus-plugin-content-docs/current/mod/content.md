---
sidebar_position: 3
title: Add Items and Recipes with ccb.content
description: Define a new item and crafting recipe in Lua, and learn two-phase data loading and practical cookbook patterns.
---

# Add Items and Recipes with `ccb.content`

In *Cataclysm: Cleanwater Bomb*, adding new items, gear, monsters, and recipes is all done through `ccb.content`—no more digging through legacy CDDA JSON schemas or piecing together EOCs.

## 1. Two Ways to Define Content (`*.data.lua` vs. `main.lua`)

The engine loads mod content in two sequential phases. Choose whichever fits your needs:

| Loading Phase | Where It Lives | Common API Style | When to Use |
|---|---|---|---|
| **Phase 1: Pure Static Data** | `*.data.lua` (requires `ordered_data_files = true` in `mod.lua`) | `ccb.content.define_item`, `define_construction`, `define_monster`, `define_mapgen`, etc. | Best when you have lots of pure static numeric definitions with no Lua callbacks—the engine can cache them directly to speed up startup |
| **Phase 2: Chained Builders + Callbacks** | `main.lua` and submodules it loads via `require` | `ccb.content.Item`, `Recipe`, `Requirement`, `Monster` paired with `ccb.content.add(...)` | Most common: lets you define items/recipes while attaching runtime scripts like `on_use`; if any entry fails midway, the whole batch rolls back cleanly without leaving broken partial data |

For a deeper look at execution order across both phases, see [CCB-Docs: Two-Phase Lifecycle & Runtime Architecture ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/lifecycle-and-architecture/).

## 2. How to Look Up Field Names Before Coding

Don't guess field names or blindly copy legacy JSON keys. Search the main repository's `ccb_platform_v1.d.lua` type declarations or the built-in `Lua_First_Example` mod to get the exact signatures:

```bash
rg -n "class ItemDefinitionOptions|class RecipeDefinitionOptions" data/lua/types/ccb_platform_v1.d.lua
ls data/mods/Lua_First_Example/content/
```

Organize your files using standard Lua module conventions—for example, create a `content/` folder under `survivor_toolkit` dedicated to item definitions:

```text
survivor_toolkit/
├── mod.lua
├── main.lua
└── content/
    └── beacon.lua
```

## 3. Create a "Practice Beacon" Item and Its Crafting Recipe

Create `mods/survivor_toolkit/content/beacon.lua`:

```lua
local M = {}

function M.register(ccb)
    local content = ccb.content

    local beacon = content.Item {
        id = "st_practice_beacon",
        name = content.plural_text("Practice Beacon", "Practice Beacons"),
        description = content.text("A small gadget for testing Lua item definitions and crafting workflows."),
        symbol = "!",
        color = "light_cyan",
        category = "tools",
    }
    beacon:mass_grams(250)
    beacon:volume_ml(250)
    beacon:price_cents(400)
    beacon:material("plastic", 1)
    content.add(beacon)

    local recipe = content.Recipe {
        id = "st_practice_beacon",
        result = "st_practice_beacon",
        category = "CC_OTHER",
        subcategory = "CSC_OTHER_OTHER",
        skill = "fabrication",
        difficulty = 0,
        duration_moves = 300,
        autolearn = true,
    }
    recipe:component_any {
        { id = "plastic_chunk", count = 1 },
        { id = "plastic_sheet", count = 1 },
    }
    recipe:component("scrap", 1)
    content.add(recipe)
end

return M
```

Then update `mods/survivor_toolkit/main.lua` to call it:

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1)

local beacon_content = require("content.beacon")
beacon_content.register(ccb)
```

Once `--check-mods survivor_toolkit` (covered in the previous guide) passes, launch the game with a plastic chunk (`plastic_chunk`) and scrap metal (`scrap`), press `&` to open the crafting menu, and you'll be able to search for and craft the "Practice Beacon".

### Four Things to Keep in Mind

- **Use a consistent short prefix for your IDs**: Like `st_practice_beacon` above, prefixing all items, recipes, monsters, and event handlers in your mod with a short tag like `st_` prevents name collisions with the base game or other community mods.
- **AND vs. OR in recipe components**: `recipe:component("scrap", 1)` requires 1 scrap metal; `recipe:component_any { ... }` accepts any single option from the list that meets the count (e.g., 1 plastic chunk **or** 1 plastic sheet).
- **Wrap display strings with `content.text`**: Wrapping item names and descriptions in `content.text(...)` / `content.plural_text(...)` makes them ready for localization without legacy translation markers.
- **Tweak existing items instead of starting from scratch**: If you don't want to fill every property from zero, pass `copy_from = "<base_item_id>"` in the options table to inherit an existing item and override only what differs (see the [ccb.content API Reference ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/reference/content/) for all available methods).

## 4. Where to Find Examples for Armor, Monsters, Spells, or Dialogue

More advanced mechanics already have dedicated cookbooks in `CCB-Docs`—jump straight to the topic you need and adapt the examples:

| What You Want to Build | Cookbook Guide | Key APIs Used |
|---|---|---|
| Weapons, segmented armor, multi-pocket bags, uncraft recipes & terrain construction | [Items, Armor, Multi-Pocket Containers & Recipes/Construction ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/items-and-recipes/) | `Item`, `armor_portion`, `container_pocket`, `Recipe`, `Construction` |
| Usable items, buffs, mutations, CBMs, spells & scheduled tasks | [Active Items, Buffs, Mutations, CBMs, Spells & Scheduled Tasks ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/active-items-buffs-and-tasks/) | `on_use`, `EffectType`, `Mutation`, `Bionic`, `Spell`, `ccb.tasks` |
| New monsters, special attacks, adding loot to existing item groups & custom mapgen | [Monsters, Special Attacks, Item Groups & Mapgen ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/monsters-and-mapgen/) | `Monster`, `MonsterAttack`, `extend_item_group`, `define_mapgen` |
| NPC dialogue branches, factions, survivor camps & mission chains | [NPC Dialogue Trees, Factions, Camps & Missions ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/dialogue-and-missions/) | `ccb.dialogue`, `Faction`, `Mission`, `ccb.services.camps` |
| Listening to or intercepting game actions, cross-save variables & multiplayer compatibility | [Event Hooks, Action Interception, Persistent State & Co-op Guidelines ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/hooks-state-and-coop/) | `ccb.runtime.on` / `hook`, `ccb.state`, multiplayer character ownership rules |
| Porting legacy CDDA JSON + EOC mods | [CDDA JSON + EOC to Cleanwater Bomb Lua Migration Reference ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/cdda-eoc-migration/) | Side-by-side JSON/EOC to Lua equivalents |

As your mod grows, you're bound to run into errors or mistyped fields—next up, check [Debugging & Load Checks](./debugging).
