---
sidebar_position: 2
title: Create Your First Lua Mod
description: Build a minimal mod with main.lua and mod.lua, configure editor IntelliSense, and pass CLI load validation.
---

# Create Your First Lua Mod

In this section, we'll build a minimal mod called `survivor_toolkit` ("Survivor Toolkit") that prints a welcome message in the message log when entering a world, and learn how to verify that it loads via the command line without launching the game window. For full low-level details, also check [CCB-Docs: From Zero to Running ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/overview/).

## 1. Where Mod Folders Live

At startup, the game scans `mods/` in the following three locations:

| Storage Location | Best Used For |
|---|---|
| User data directory `USER_DIR/mods/<folder-name>/` | Recommended for writing and testing your own community mods—won't be overwritten when updating the game |
| Game installation directory `mods/<folder-name>/` | Bundling alongside a portable game installation |
| Source repository `data/mods/<folder-name>/` | Mods intended to be submitted as PRs to the official main repository |

All you need is this directory structure:

```text
mods/
└── survivor_toolkit/
    ├── main.lua
    └── mod.lua        # Optional: sets display name, authors, version, and dependencies
```

Note: Do **not** create `modinfo.json` or `manifest.json`, and do not nest files inside a `lua/` subfolder. If you omit `mod.lua`, the game defaults to using the folder name `survivor_toolkit` as the mod ID and runs `main.lua` directly from the root folder.

## 2. Write the Entrypoint `main.lua`

Create `mods/survivor_toolkit/main.lua`:

```lua
local ccb = require("ccb")
assert(ccb.platform_version == 1,
    "Requires Cataclysm: Cleanwater Bomb Lua Platform v1, got " .. tostring(ccb.platform_version))

ccb.runtime.handler("st_welcome", function()
    ccb.services.message("Survivor Toolkit loaded.")
end, 1)

ccb.runtime.on("world_ready", "st_welcome")
```

These few lines do three things:

1. `require("ccb")` retrieves the API table for the current mod and uses `assert` to verify that the platform API version is `1`;
2. `ccb.runtime.handler("st_welcome", ..., 1)` registers a callback function named `st_welcome`;
3. `ccb.runtime.on("world_ready", "st_welcome")` tells the game to invoke that handler once the world is ready on entry, printing a message to the log.

## 3. Add Metadata & Dependencies in `mod.lua` (Recommended)

To display a clean localized name, category, author list, and load order in the world creation mod list, add `mods/survivor_toolkit/mod.lua` in the same folder:

```lua
local ccb = require("ccb")

return ccb.ModDefinition {
    id = "survivor_toolkit",
    name = ccb.content.text("Survivor Toolkit"),
    description = ccb.content.text("A sample mod for practicing Lua modding in Cataclysm: Cleanwater Bomb."),
    category = "items",
    version = "0.1.0",
    authors = { "Your Name" },
    maintainers = { "Your GitHub Username" },
    dependencies = { "dda" },
}
```

### Common `ModDefinition` Fields

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Unique internal mod identifier (1–256 bytes, **must not contain `#`**); defaults to the folder name if omitted |
| `name` | `string \| LocalizedText` | Name shown in the in-game mod list; wrap in `ccb.content.text(...)` to support localization |
| `description` | `string \| LocalizedText` | Summary shown on the right side of the mod list |
| `category` | `string` | Mod list category (see valid values below) |
| `version` | `string` | Version string (1–128 bytes) to help players track updates |
| `authors` / `maintainers` | `string[]` | Author and current maintainer lists (neither may contain duplicates) |
| `dependencies` | `string[]` | Mod IDs that must load before this mod; use `"dda"` for core game content (the engine maps it to the core `"ccb"` package automatically) |
| `conflicts` | `string[]` | List of mutually exclusive mod IDs that cannot be enabled at the same time |
| `entry` | `string` | Custom relative path to the entrypoint script; defaults to `"main.lua"` |
| `data_path` / `ordered_data_files` | `string` / `boolean` | Used when batch-loading pure static data via `*.data.lua` |
| `obsolete` | `boolean` | Marks the mod as deprecated: visible only to existing saves that already enable it, and hidden from new world creation |

`category` must be one of the following valid values—anything else will be rejected with an error by the loader:
`total_conversion`, `content`, `items`, `creatures`, `misc_additions`, `buildings`, `vehicles`, `rebalance`, `magical`, `item_exclude`, `monster_exclude`, `graphical`, `accessibility`.

## 4. Set Up Code Autocomplete in VS Code

The main repository ships with a complete type declaration file: [`data/lua/types/ccb_platform_v1.d.lua`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/data/lua/types/ccb_platform_v1.d.lua). If you have the main repository source on hand, a single command sets up VS Code's `Lua` (`lua-language-server`) extension autocomplete and diagnostics:

```bash
# Option 1: Scaffold a new mod directory with full configuration
python3 tools/create_lua_mod.py /tmp/ccb-mod-test/mods/survivor_toolkit --template complete

# Option 2: Add type declarations to an existing mod directory and run a static check
python3 tools/lua_api/mod_sdk.py init /tmp/ccb-mod-test/mods/survivor_toolkit \
  --declarations /path/to/Cataclysm-Cleanwater-Bomb/data/lua/types/ccb_platform_v1.d.lua
python3 tools/lua_api/mod_sdk.py check /tmp/ccb-mod-test/mods/survivor_toolkit
```

The generated `.luarc.json` and `.ccb-sdk/` files are strictly for your editor and are ignored by the game at runtime.

## 5. Verify Loading from the Command Line

First run `luac` to catch basic syntax errors, then point `--userdir` at a clean temporary directory and run `--check-mods` (so you don't mess up your regular saves):

```bash
# 1. Check Lua syntax
/usr/bin/luac -p - < mods/survivor_toolkit/mod.lua
/usr/bin/luac -p - < mods/survivor_toolkit/main.lua

# 2. Copy into a temporary user directory and test loading the mod in-game
mkdir -p /tmp/ccb-mod-test/config /tmp/ccb-mod-test/mods
cp -r mods/survivor_toolkit /tmp/ccb-mod-test/mods/
./cataclysm-tiles --userdir /tmp/ccb-mod-test --check-mods survivor_toolkit
```

As long as the command exits with status `0` and prints no errors, both your `mod.lua` metadata and `main.lua` registrations passed validation. Launch the game, create a test world with "Survivor Toolkit" enabled, and as soon as you enter the world you'll see `Survivor Toolkit loaded.` in the message log on the right.

:::tip[Check These Two Things First if Your First Run Fails]
- **`survivor_toolkit` not found**: Check that `/tmp/ccb-mod-test` actually contains `mods/survivor_toolkit/main.lua` (a common mistake when copying or extracting is ending up with an extra nested folder of the same name).
- **`mod.lua` parse error**: Check that the file starts with `return ccb.ModDefinition { ... }`, verify `category` isn't misspelled, and make sure there isn't a legacy `modinfo.json` sitting in the folder.
:::

Once the skeleton works, move on to [Add Items and Recipes with ccb.content](./content).
