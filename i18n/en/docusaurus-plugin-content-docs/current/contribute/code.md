---
sidebar_position: 5
title: Code Contributions
description: Getting-started guide for fixing C++17 engine code, Lua bindings, SDL3 rendering, multiplayer sync, or Android issues.
---

# Code Contributions

Take this track if you want to fix low-level C++17 engine code, four-layer module decoupling, Lua C++ bindings, SDL3 rendering and performance, multiplayer synchronization, CMake builds, or Android touch-control issues.

> If you only want to add new weapons, armor, monsters, recipes, NPC dialogue, or event mechanics, **you don't need to touch C++ compilation at all**—head straight to the [Modding Guide](/docs/mod/intro) and write it in pure Lua instead.

## Four Steps Before You Start

1. **Pick a well-scoped, concrete issue**: Look through [GitHub Issues](./issues) labeled `good first issue` or `help wanted` in the main repository, or check the [Community Bug Tracker](/team#bug-table) for reports that already include a broken save and reliable reproduction steps. If you want to redesign a major low-level system, open an issue first to align on the plan before writing code.
2. **Read the module boundary docs first**: Read [`AGENTS.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/AGENTS.md) at the repository root, the local `AGENTS.md` in the subdirectory you plan to edit, and [CCB-Docs: Architecture & Four-Layer Boundaries ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/architecture/overview/) so you know which headers in `L0 → L3` cannot be reverse-included by another layer.
3. **Get a clean local baseline build passing first**: Follow the [Build & Development Guide](/docs/dev/intro) on this site to compile the codebase cleanly before making any edits, using the project's sole supported build setup (`CMake + Ninja + CMakePresets.json`).
4. **Work in a separate branch and reproduce before editing**: Create a dedicated feature branch, reproduce the issue first with a minimal test or broken save, and run the corresponding test tier after your fix before opening a PR.

## On-Site Development & Submission Guides

- [1. Set Up Your Dev Environment](/docs/dev/environment) (Fork the repo, generate `compile_commands.json` for C++ navigation, configure LuaLS)
- [2. Build the Game](/docs/dev/build) (Choose a `CMakePresets.json` preset and build `cataclysm-tiles`, `ccb_headless`, and standalone tests)
- [3. Testing & Debugging](/docs/dev/testing) (Three-tier test pyramid: `tests/standalone` → `ccb_headless` → `cata_test` + `tools/agent/` static boundary checks)
- [4. Code Style & File-Splitting Rules](/docs/dev/contributing) (`<= 800` lines per file pre-split limit, `Responsible human`, and `CCB-Docs` sync rules)
- [5. Full Pull Request Walkthrough](./pull-requests)

## `CCB-Docs` In-Depth Developer Manual

Detailed technical contracts you'll frequently consult when writing low-level code live in the **[CCB-Docs Developer Documentation ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/)** (kept in sync and verified against the main repo source):

| What You Need | Go Straight To |
|---|---|
| Three-track onboarding guide for new contributors | [First Contribution ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/getting-started/first-contribution/) |
| C++ coding standards, large-file pre-splitting, and prohibited patterns | [Core Development & Contributing Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/core-dev-guide/) |
| Fastest validation command for each module | [Validation Quickstart ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/quickstart/) |
| AI-assisted coding and human accountability rules | [Responsible Human & Accountability ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/responsible-human/) |

If you get stuck setting up the build environment or aren't sure which layer a bug belongs in, bring your OS, the CMake preset you're using, and your error logs to the [Dev Chat (252513599) or Discord](/community).
