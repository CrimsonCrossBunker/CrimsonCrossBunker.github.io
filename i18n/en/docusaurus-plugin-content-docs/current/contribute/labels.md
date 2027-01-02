---
sidebar_position: 4
title: Labels & Triage Rules
description: "Issue and PR label categories, automatic Summary-based labeling rules, and common comment commands in the Cataclysm: Cleanwater Bomb main repository."
---

# Labels & Triage Rules

Labels in the main repository help developers see at a glance **whether an item is a bug or a suggestion, whether it has been reproduced, which language it touches, and which module owns it**.

Regular players don't need to worry about picking labels when filing an issue—just fill in the reproduction details completely according to the template. PR authors only need to pick the right category keyword on the first line under `#### Summary` in the PR template, and the bot will automatically apply labels based on the PR body and modified file paths.

## The Four Label Categories

| Category | What It Indicates | Common Examples |
|---|---|---|
| **Type** | Whether the item fixes a bug, adds a new feature, updates docs, or handles translation | `bug`, `<Bugfix>`, `<Enhancement / Feature>`, `<Documentation>`, `Translation` |
| **Status** | Whether reproduction is confirmed, whether it's a duplicate, or whether help is needed | `duplicate`, `invalid`, `wontfix`, `stale`, `good first issue`, `help wanted` |
| **Tech Stack** | Which type of code or data files the change primarily touches | `[C++]`, `[Lua]`, `[JSON]`, `[Markdown]`, `[Python]` |
| **Game Module** | Which gameplay system in the game is affected | `Map / Mapgen`, `Vehicles`, `NPC / Factions`, `Items: Ammo / Guns`, `Mods` |

A single issue or PR often carries multiple labels at once—for example, fixing a data error on a vehicle part will carry `<Bugfix>`, `[JSON]`, and `Vehicles`.

## Issue Priority & Triage

After receiving a new issue, maintainers prioritize and triage it according to [`ISSUES.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/ISSUES.md) and [`LABELS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/LABELS.md) in the main repository (matching `P0–P3` on the [Community Bug Tracker](/team#bug-table)):

1. **Critical (P0)**: Immediate crashes, save corruption, or freezing when loading a save;
2. **High (P1)**: Bugs that cause inexplicable character death, make valuable items vanish into thin air, or render core gameplay completely unusable;
3. **Normal Fix (P2)**: Numbers off by an order of magnitude, noticeably awkward UI interactions, or missing sprites for commonly seen content;
4. **Low Priority & Suggestions (P3)**: Typos or minor text omissions, small edge-case discrepancies, and concrete, actionable feature or balance suggestions (for a quick typo fix that only takes a two-line edit, skip filing a long-lived issue and open a small PR directly).

### What Common Status Labels Mean

| Label | When It Is Applied | Next Steps |
|---|---|---|
| `duplicate` | Someone has already reported the same problem or opened the same PR | Link the original issue/PR, merge any new save files or extra clues over there, and close the duplicate |
| `invalid` | Confirmed not to be a base-game issue (e.g., broken by a third-party mod) or filed in the wrong repository | Explain why and point the reporter to the right repository |
| `wontfix` | The behavior exists, but conflicts with this fork's design direction and will not be changed | Leave a clear explanation of why it won't be changed so others don't keep re-filing it |
| `stale` | Key reproduction info is missing and there has been no reply for a long time after follow-up | Reopen anytime if someone later provides a reproducible save file or log |
| `good first issue` | Small scope, clear location, unlikely to break anything else—great for a newcomer's first PR | Maintainers will usually point out roughly which files to look at |
| `help wanted` | The issue is confirmed reproducible and open for community developers to claim | Leave a comment saying you're working on it before starting so two people don't collide |
| `question` | Looks more like a gameplay question or needs further clarification | Convert to `bug` once confirmed to be a real code defect |

## How `Summary` in a PR Triggers Automatic Labels

The main repository's [`.github/labeler.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/labeler.yml) automatically reads the category keyword on the first line under `#### Summary` in the PR description:

| Category Written in `Summary` | Label Automatically Applied by the Bot |
|---|---|
| `Features` | `<Enhancement / Feature>` |
| `Interface` | `Info / User Interface` |
| `Mods` | `Mods` |
| `Balance` | `Game: Balance` |
| `Bugfixes` | `<Bugfix>` |
| `Performance` | `Code: Performance` |
| `Infrastructure` | `Code: Infrastructure / Style / Static Analysis` |
| `Build` | `Code: Build` |
| `I18N` | `Translation` |

Note: `Content` and `None` do not add a label from `Summary` alone, though the bot will still add module and tech-stack labels based on the file paths you modified; writing `Fixes #<issue-number>` in the PR body also automatically applies `<Bugfix>`. **Choose your `Summary` category based on the actual nature of your change for players—don't deliberately pick the wrong category just to trigger a particular label.**

## Tech-Stack Labels Applied by File Path

| Modified File Path | Automatically Applied Label |
|---|---|
| `*.cpp`, `*.h` | `[C++]` |
| `*.lua`, `**/lua/**` | `[Lua]` |
| `*.json` | `[JSON]` |
| `*.md` | `[Markdown]` (usually along with `<Documentation>`) |
| `*.py` | `[Python]` |
| `tests/**`, `data/mods/TEST_DATA/**` | `Code: Tests` |
| `.github/**`, `utilities/**`, `tools/**` | `Code: Tooling` |
| `build-data/**`, `build-scripts/**`, CMake build files | `Code: Build` |
| `lang/**` or localization-related files | `Translation` |
| `gfx/**`, `sound/**` | `SDL: Tiles / Sound` |
| Built-in mods under `data/mods/**` excluding test and core packs | `Mods` (some large built-in mods also get dedicated sub-labels, such as `Mods: Magiclysm`) |

## Common Maintainer Comment Commands

Authorized maintainers can post a standalone slash command on its own line in an issue or PR comment to have the bot update its status:

| Comment Command | Effect |
|---|---|
| `/confirm` | Marks the bug as confirmed reproducible and removes `stale` |
| `/duplicate` | Marks as a duplicate |
| `/invalid` | Marks as invalid |
| `/good-first-issue` | Adds the newcomer-friendly label |
| `/help-wanted` | Adds the help-wanted label |
| `/retry` or `/rerun` (PRs only) | Re-runs GitHub Actions checks that failed due to transient network hiccups |

The full auto-labeling rules and configuration files are public in the main repository—check the source files directly when making changes:
- [Issue Triage Guide (`ISSUES.md`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/ISSUES.md)
- [Label Dictionary (`LABELS.md`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/LABELS.md)
- [PR Path & Label Mapping (`.github/labeler.yml`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/labeler.yml)
- [Comment Commands Config (`.github/comment-commands.yml`) ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/comment-commands.yml)
