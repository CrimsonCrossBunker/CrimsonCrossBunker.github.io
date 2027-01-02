---
sidebar_position: 6
title: Packaging Checklist and Publishing
description: Run a pre-release checklist, write clear installation instructions, package a clean ZIP archive, and register your mod in the community directory.
---

# Packaging Checklist and Publishing

Before releasing your finished mod to players, spend five minutes walking through the checklist below—it will prevent about 80% of post-release "won't install" and "crashes on load" support issues.

## 1. Pre-Release Checklist

### CLI & Load Checks

- [ ] Every `.lua` file passes `/usr/bin/luac -p -` syntax validation; if `lua-language-server` is set up, `python3 tools/lua_api/mod_sdk.py check` also passes.
- [ ] `main.lua` checks `ccb.platform_version == 1` at the top and contains no deprecated JSON EOCs, legacy Lua v5 calls, or `game.*` APIs.
- [ ] Copying the mod into a clean empty user directory and running `./cataclysm-tiles --userdir /tmp/ccb-mod-clean --check-mods <your_mod_id>` exits with code `0`.
- [ ] If `ccb_headless` is available, `--verify-only` and fixed-seed turn tests pass.
- [ ] You inspected `/tmp/ccb-mod-clean/config/debug.log` and confirmed there are no warnings or rollback errors caused by your mod.

### In-Game Playtest

- [ ] Newly added items, recipes, monsters, NPC dialogue, or events trigger properly through normal gameplay.
- [ ] Saving, completely exiting the game, and reloading restores `ccb.state` and `ccb.tasks` state cleanly.
- [ ] If this is an update to an earlier version, you loaded an existing save from the previous release to confirm it doesn't crash (if it intentionally breaks old saves, state that prominently in the release notes).

### Archive & License

- [ ] `id`, `name`, `version`, `authors`, `maintainers`, `dependencies`, `conflicts`, and `category` in `mod.lua` are all accurate.
- [ ] An open-source license is clearly specified (for example, `CC-BY-SA-3.0` matching the base game), and no unauthorized third-party code, sprites, or audio assets are included.
- [ ] Your `.zip` package is free of development clutter (`.luarc.json`, `.ccb-sdk/`, test saves, `debug.log`, `.git/`, etc.) and extracts directly to a single `<mod_folder>/main.lua` level without extra nested wrapper directories.

## 2. Recommended Release Package Layout

```text
survivor_toolkit/
├── mod.lua            # Declares id, display name, version, authors, and dependencies
├── main.lua           # Entry script
├── content/           # Item, recipe, and monster definition modules
├── runtime/           # Event hooks, dialogue, and runtime logic
├── mod_interactions/  # Optional: compatibility files for other mods
├── README.md          # Installation steps and compatible game builds
├── CHANGELOG.md       # Changes per release and save compatibility notes
└── LICENSE            # Full text of the open-source license
```

## 3. What Your `README.md` Should Always Tell Players

Nine times out of ten, players fail to install a mod because they don't know which game build it targets or extracted an extra folder layer. Your `README.md` doesn't need to be long—just cover these five points clearly:

1. **What the mod does**: One or two sentences explaining what gameplay features or balance changes it adds.
2. **Tested game version**: State the exact *Cataclysm: Cleanwater Bomb* release date (or commit) you tested on instead of a vague "supports latest version."
3. **How to install and enable**: Whether to install via the Catapult launcher or extract manually into `mods/`, which prerequisite mods must be enabled during world creation, and whether it can be added mid-save.
4. **Known conflicts and integrations**: Which common mods conflict with it and which ones have built-in compatibility support.
5. **License and bug reports**: State the license for code and assets, and link to your GitHub Issues page or mention how to reach you in the [Mod Community](/community).

## 4. Register in the Official Community Mod Directory (So Launchers Can Find It)

Once you publish a tagged GitHub Release `.zip` archive, you can register your mod in the public `CCB-MOD` directory. After review, players can browse and one-click install it directly from the website's [Community Mods](/mods) page and the **Catapult** launcher's Mods tab:

- Browse currently listed mods: [Cleanwater Bomb Community Mod Directory ↗](https://crimsoncrossbunker.github.io/CCB-MOD/)
- Generate a submission draft via web form (no hand-written config needed): [Submit a Mod Listing Draft Online ↗](https://crimsoncrossbunker.github.io/CCB-MOD/submit.html)
- Full registration requirements and field reference: [Community Mod Registration Guide ↗](https://github.com/CrimsonCrossBunker/CCB-MOD/blob/main/docs/register.zh-Hans.md)

## 5. Submitting a Mod to the Main Repository (`data/mods/`)

Shipping a mod inside the main repository under `data/mods/` means it must be maintained through every engine API update and full-repo CI run, so the bar is much higher than for standalone community mods:

- It must be written strictly with **Lua Platform v1**, have a well-defined gameplay scope, use a `CC-BY-SA-3.0`-compatible license, and have an active maintainer committed to fixing bugs.
- All required dependencies must already live in the main repository, and any everyday visible items, monsters, or vehicles must include proper sprites meeting mainline standards (or be gated under experimental options).
- Open an issue in the main repository to propose inclusion first, then submit a pull request following the [Pull Request Guide](/docs/contribute/pull-requests) (use the `Mods "..."` summary category, fill in a real `Responsible human`, and attach `--check-mods`, `ccb_headless`, and in-game playtest results).

## Useful Reference Links

- [Lua Platform v1: From Zero to Running ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/overview/)
- [Mod Compatibility Specification ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/compatibility/mods/)
- [Save Compatibility Specification ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/compatibility/save/)
- [Validation Commands Quickstart ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/quickstart/)
- [Responsible Human Guidelines ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/responsible-human/)
