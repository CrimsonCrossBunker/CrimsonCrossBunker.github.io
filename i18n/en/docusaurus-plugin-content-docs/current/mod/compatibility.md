---
sidebar_position: 5
title: Dependencies, Cross-Mod Integration, and Save Compatibility
description: Declare prerequisites and conflicts in mod.lua, build optional mod integrations, and avoid breaking existing player saves when updating your mod.
---

# Dependencies, Cross-Mod Integration, and Save Compatibility

When you're just tinkering with a personal script, anything goes—but once you release a mod for others to install, two headaches come up fast: crashing when loaded alongside popular mods, and breaking existing player saves when you ship version `0.2.0`. Following the practices below will help you avoid both traps (see the full underlying rules in [CCB-Docs: Mod Compatibility ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/compatibility/mods/) and [Save Compatibility ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/compatibility/save/)).

## 1. Declare Prerequisites and Conflicts in `mod.lua`

Load order and mutual exclusions are declared in `mod.lua` at your mod's root directory:

```lua
local ccb = require("ccb")

return ccb.ModDefinition {
    id = "survivor_toolkit",
    name = ccb.content.text("Survivor Toolkit"),
    version = "0.1.0",
    dependencies = { "dda", "another_required_mod" },
    conflicts = { "another_total_conversion" },
}
```

Keep these rules in mind when writing `mod.lua`:

- **`dependencies` controls load order**: Any prerequisite mod listed here is guaranteed to finish registering before your mod runs, so referencing its items via `copy_from` or in recipes won't fail with missing ID errors.
- **Use `"dda"` for the base game core package**: The engine automatically maps `"dda"` internally to Cleanwater Bomb's core content package `"ccb"`.
- **Don't put optional integrations in `dependencies`**: Only list hard prerequisites without which your mod cannot function at all. Self-dependencies and circular dependencies (`A` depends on `B` and `B` depends on `A`) are strictly forbidden.
- **Only add `conflicts` when two mods truly cannot coexist**: For example, if two total conversions overhaul the same core rules and enabling both guarantees a crash, add the other mod to `conflicts` so the mod list warns and blocks players. Otherwise, stick to unique ID prefixes and event hooks so mods coexist peacefully.
- **Document tested game versions in your README**: The `version` field is primarily informational for players and mod catalogs—the engine does not automatically block older dependencies based on version numbers alone.

## 2. Build Optional Integrations That Activate Only When Another Mod Is Loaded

Suppose you want to add a compatibility patch: if the player also has Mind Over Matter (`mindovermatter`) enabled, register an extra crossover crafting recipe, while still allowing your mod to run standalone if it isn't installed. Two official approaches are supported:

### Approach 1: Check `is_mod_active` Directly in Lua (Simplest)

```lua
local ccb = require("ccb")

if ccb.content.is_mod_active("mindovermatter") then
    -- Register these crossover recipes or event hooks only when mindovermatter is active in the current world
end
```

### Approach 2: Create a `mod_interactions/` Subdirectory Named After the Target Mod ID

```text
survivor_toolkit/
├── mod.lua
├── main.lua
└── mod_interactions/
    └── mindovermatter/
        └── mom_compat.json
```

When using `mod_interactions/`, keep these rules in mind:
- The subfolder name must match the target mod's exact `id` character for character.
- The engine finishes loading the main content of all enabled mods first, then scans matching `mod_interactions/<target_mod_id>/` folders afterward.
- Only one direct subdirectory level is recognized—nested paths like `mod_interactions/modA/modB/` are not supported.
- When recording load provenance, the engine joins IDs internally as `<your_mod_id>#<target_mod_id>`, which is why `#` is strictly forbidden in any mod `id`.

## 3. How to Ship Updates Without Breaking Existing Saves

- **Prefix every custom ID you create**: Add a consistent prefix to all items, recipes, monsters, callback names, and scheduled task names (such as `st_practice_beacon`, `st_welcome`, and `st_pulse_tick`) to prevent collisions with future base-game updates or other community mods.
- **Never store temporary object handles in `ccb.state` or `ccb.tasks`**: `GameHandle` (runtime handles for characters, monsters, or items), `MapTileToken`, and Lua functions are valid only in memory for the current session. They become invalid on save, and the engine forbids serializing them directly. Across saves, store only string IDs, 3D coordinates (`TripointCoord`), numbers, booleans, and plain tables.
- **Write a migration callback if you change a scheduled task's payload schema**: For instance, if `0.1.0` scheduled a task at `version = 1` and `0.2.0` adds a `stage` field to its payload table, a three-line `migrate_task_payload` handler lets old saves upgrade seamlessly:

```lua
local ccb = require("ccb")

ccb.runtime.migrate_task_payload("st_pulse_tick", 1, 2, function(payload)
    payload.stage = payload.stage or 1
    return payload
end)
```

In general, content edits affect existing saves from safest to riskiest as follows:

1. **Safest**: Updating translated names, description text, or stats like damage and crafting time that are not baked into save structure.
2. **Very safe**: Adding new fields to `ccb.state` while providing fallback defaults for older saves (`state.foo or default_value`).
3. **Needs care**: Changing pocket/container layouts or modifying properties on tools with charges that players may already carry in their inventory.
4. **Most likely to break saves**: Removing or renaming an item or monster ID that players already crafted or carry in existing worlds (if you need to retire an old item, keep a stub compatibility definition under the same ID and simply remove its crafting recipe so old saves load cleanly).

## 4. Recommended Test Matrix Before Releasing an Update

| Test Combination | What to Verify |
|---|---|
| `Core + your mod` only | Does `--check-mods` pass without secretly relying on an undeclared hard dependency? |
| `Core + hard dependency + your mod` | Do load order and cross-mod references work properly? |
| `Core + optional integration mod + your mod` | Do `is_mod_active` branches or `mod_interactions/` files take effect as expected? |
| `Your mod + a listed conflict` | Does world creation properly flag and block the declared conflict? |
| **An old test save from the previous release + your updated mod** | Does the save load without errors, and do existing items and scheduled tasks keep working? |

Once everything passes cleanly, head to the final guide, [Packaging Checklist and Publishing](./test-and-publish), to ship your mod.
