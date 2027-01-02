---
sidebar_position: 1
title: Build & Development Overview
description: "Understand Cataclysm: Cleanwater Bomb's four-layer unidirectional dependency architecture (L0–L3), SDL3 stack, and Lua API, with direct links to CCB-Docs."
---

# Build & Development Overview

*Cataclysm: Cleanwater Bomb* is built on a **C++17 + SDL3 + Lua (`require("ccb")`)** stack, with its core codebase organized into a **four-layer unidirectional dependency architecture (L0–L3)**. This section covers local environment setup, building, and running tests; for complete API documentation of each module, refer to the **[CCB-Docs Developer Documentation ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/)** and `AGENTS.md` in the main repository root.

## Four-Layer Unidirectional Architecture (L0 → L3)

Dependencies may only flow downward from higher layers to lower layers—**lower-layer code must never include higher-layer headers or frontend UI libraries**:

| Layer | Source Directories | Primary Responsibilities | Isolation Boundary |
|---|---|---|---|
| **L0** | `src/core/`, `src/protocol/` | Core state types, non-blocking interaction request/response structs, world commands, component structs, and entity handles | Pure C++17 foundation libraries (`ccb_core` / `ccb_protocol`) with zero simulation state or UI dependencies |
| **L1** | `src/sim/`, `src/domains/`, `src/activities/` | World runtime, static content database, command dispatch, script hook registry, and 19 gameplay domain modules | Compiled as the `ccb_sim` static library; no UI popups, legacy global singletons, or multithreaded locks |
| **L2** | `src/scripting/`, `src/session/` | Native Lua API bindings, deterministic static data loading, safe entity handles, and single-player/replay/multiplayer session management | Combined with L1 to form the headless binary `ccb_headless`; does not reference L3 rendering or popup code |
| **L3** | `src/legacy_frontends/` | SDL3 graphics rendering, ImGui interface, audio playback, menus, and input handling | Isolated within the frontend directory; the legacy curses terminal frontend has been retired |

In addition, the `src/` root directory is frozen against adding miscellaneous new files, legacy JSON `EOC`s and player-only legacy classes have been completely removed, and both players and NPCs share the exact same character structure and session state.

## Getting Started & Essential Guides

| What You Want to Do | Guide to Read |
|---|---|
| Fork the repo, create a branch, and configure IDE code navigation & Lua completion | [1. Set Up Your Dev Environment](./environment) |
| Build the graphical client and headless simulator with `CMake + Ninja + CMakePresets.json` | [2. Build the Game](./build) |
| Choose the fastest test tier and static architecture checks for your changes | [3. Testing & Debugging](./testing) |
| Review per-file line limits, large-file pre-splitting rules, and Responsible Human requirements | [4. Coding Standards & PR Guidelines](./contributing) |
| Explore details of the four-layer boundaries and subsystem directory layout | [CCB-Docs: Architecture Overview ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/architecture/overview/) · [Project Directory Map ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/architecture/project-map/) |

## Key Directories in the Main Repository

| Directory or File | Purpose |
|---|---|
| `AGENTS.md` and subdirectory `AGENTS.md` files | Boundary rules and recommended test commands for the repo and individual subsystems |
| `src/` | L0–L3 C++17 source code, Lua bindings, and the SDL3 graphical frontend |
| `data/lua/` and `data/mods/` | Lua type declarations (`ccb_platform_v1.d.lua`), 55 built-in major mods, and data scripts |
| `tests/standalone/` and `tests/` | Tier 1 sub-second standalone tests and Tier 3 full integration tests |
| `tools/agent/` and `tools/lua_api/` | Architecture boundary checks, blocking-UI checks, line-count checks, and Lua API validation scripts |
| `CMakePresets.json` and `.github/workflows/` | Unified cross-platform build presets and automated CI validation pipelines |

:::warning[Restricted Local Cache Paths]
Never scan, read, index, or modify the `obj-lua/` or `tests/obj-lua/` directories.
:::
