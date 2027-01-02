---
sidebar_position: 1
title: Contribution Guide
description: "Contribute to Cataclysm: Cleanwater Bomb in the way that suits you best—report bugs, build community mods, translate strings, draw tileset sprites, or write C++ code."
---

# How to Contribute

You don't need to know C++ or apply to join the organization before helping out with *Cataclysm: Cleanwater Bomb*. Even packaging a clear set of reproduction steps and a broken save for a crash bug, proofreading a dozen strings in the browser, or filling in a couple of missing vehicle sprites is a genuine contribution—and you'll be credited when your work is merged into the repo or listed in the release notes.

## Pick a Starting Point by What You Want to Do

| What you want to do | What you need to know | Where to start |
|---|---|---|
| Report a game bug, submit a broken save, or suggest a mechanics change | Ability to note the exact version and how to reliably trigger the issue | [Bug Reports & Suggestions (Issues)](./issues) |
| Add new items, recipes, monsters, dialogues, or create a community mod | Basic Lua editing in a text editor (no C++ compilation required) | [Modding Guide](/docs/mod/intro) |
| Translate localization strings, fix typos, or unify in-game terminology | Proficiency in the target language and game context; done right in the browser | [Localization & Translation](./translation) |
| Draw pixel art sprites for vehicles, items, or monsters missing tiles | Pixel art skills, or AI-assisted sprites thoroughly refined by hand with no copyright issues | [Tileset Contributions](./tileset) |
| Fix engine bugs, optimize performance, or work on SDL3 / Android / multiplayer | Familiarity with Git, C++17 / Lua bindings, and a CMake build setup | [Code Contributions](./code) · [Submitting Pull Requests](./pull-requests) |
| Help the community triage and organize player-submitted bug tables | Familiarity with the game, regular play on recent experimental builds, willingness to verify repros | [Governance & Policies: Community Bug Sheet](/team#bug-table) |
| Fix mistakes or outdated instructions in this website's guides | Basic Markdown editing | [Website Repository ↗](https://github.com/CrimsonCrossBunker/CrimsonCrossBunker.github.io) |

## Easiest Ways to Make Your First Contribution

- **Start small and change one thing at a time**: For your first PR or sprite submission, pick a single well-scoped issue, finish it, and verify it thoroughly. That is much easier to review and merge than touching dozens of files at once.
- **Make sure you're in the right repository**:
  - Core game code, 55 built-in major mods, and source-level issues → [Main Repository: Cataclysm-Cleanwater-Bomb ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb)
  - Default pixel art tileset → [Tileset Repository: CCB_UNDEAD_PEOPLE ↗](https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE)
  - Online multilingual string translation and proofreading → [Crowdin Translation Platform ↗](https://zh.crowdin.com/project/cataclysm-cleanwater-bomb) (automatically synced to [CCB-Translations ↗](https://github.com/CrimsonCrossBunker/CCB-Translations); do not open manual `.po` translation PRs on the main repo)
  - Registry and directory for standalone community-made Lua mods → [Community Mod Directory: CCB-MOD ↗](https://github.com/CrimsonCrossBunker/CCB-MOD)
  - Engine architecture and Lua API reference manual → [Developer Docs Repository: CCB-Docs ↗](https://github.com/CrimsonCrossBunker/CCB-Docs)
- **Check in before starting major changes**: Before overhauling a mechanic, changing public Lua APIs, or redrawing an entire sprite series, open an Issue on the main repository or ask in the corresponding [topic-specific QQ group](/community) so your direction doesn't collide with someone else's work.

Details on who reviews and merges contributions, how AI-assisted code and artwork are evaluated, and how repository permissions are managed are all documented on the **[Governance & Policies](/team)** page. If this is your first time reporting an issue or submitting code, continue to [Bug Reports & Suggestions](./issues) and [Submitting Pull Requests](./pull-requests) (you can also check [CCB-Docs: First Contribution ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/getting-started/first-contribution/)).
