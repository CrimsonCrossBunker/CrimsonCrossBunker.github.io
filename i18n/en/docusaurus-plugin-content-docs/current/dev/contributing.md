---
sidebar_position: 5
title: Coding Standards & PR Guidelines
description: Follow per-file line limits, large-file pre-splitting rules, Responsible Human requirements, and documentation sync policies.
---

# Coding Standards & PR Guidelines

For complete low-level engineering standards, see [CCB-Docs: Core Developer & Contribution Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/core-dev-guide/) and [AI-Assisted Development Policy ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/ai-assisted-development/).

## 1. Hard Line Limits & the "Split Before Adding" Rule

To prevent the legacy issue of unmaintainable multi-thousand-line monolith files from returning, all changes under `src/` must obey these hard limits:

- **File and Function Caps**: Modular `.cpp <= 800` lines (recommended 300–600 lines), `.h <= 600` lines; single function body `<= 120` lines, and conditional/loop nesting depth at most `4` levels.
- **Split Large Files Before Editing**: Before modifying **any `.cpp` file already over `650` lines** or **any function already over `90` lines**, you must first extract independent sub-logic into helper functions or `<module>_*.cpp` sub-files before adding new branches.
- **`src/` Root Is Frozen**: Never create new gameplay, UI, or script source files directly in the top-level `src/` directory; place them in the appropriate L0–L3 subdirectory.
- **Zero Global Pointers & Zero Blocking Popups**: Simulation and domain logic must pass `WorldRuntime&` and read-only `ContentDatabase&` explicitly; any interaction requiring player choices must use the non-blocking `ChoiceSpec` protocol rather than blocking threads with UI popups in the simulation layer.
- **Format Only Changed Lines**: Follow `.astylerc` (AStyle 3.1) and inspect `git diff` to make sure you have not reformatted unrelated existing code.

## 2. Responsible Human Requirement & Mandatory PR Template Fields

AI tools are permitted to assist with writing code, tests, and documentation (and you do not need to disclose which tool was used), **but every PR must name a real human's GitHub `@username` under `#### Responsible human` in the PR template** (see [Responsible Human Policy ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/responsible-human/)):

- The named person must genuinely understand how the code runs, how it affects the four-layer boundaries and legacy saves, and have personally reviewed the entire `git diff` line by line.
- They vouch for the truthfulness of all build commands and test results pasted into the PR, never reporting checks that were not actually run.
- They verify open-source licenses and original author attributions for any ported or referenced code.
- They are responsible for responding to review feedback and following through until merge (as well as fixing any regressions introduced if merged).

All `####` headings in the main repository PR template [`.github/pull_request_template.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/pull_request_template.md) must remain intact (automated checks parse by heading); for full instructions, see the [Pull Request Guide](/docs/contribute/pull-requests).

## 3. One-Way Sync for `CCB-Docs` Developer Documentation

We avoid the bottleneck where main-repo PRs and docs-repo PRs block each other waiting to merge first (see [Documentation Policy ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/documentation-policy/)):

1. A source PR in the main repository can merge independently as long as the documentation-impact fields at the bottom of the PR template are filled out and all repo tests and contract checks pass (do not pile long prose guides into the main repo's `doc/` directory).
2. Once code merges to the main branch, `CCB-Docs` pulls public API declarations one-way from the latest commit and refreshes the bilingual reference manual.

## 4. Rules for Cherry-Picking from Upstream

When porting useful features or fixes from compatible open-source branches such as CDDA or CBN (see [Upstream Sync Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/maintenance/upstream-sync/)):

- **Never dump multi-thousand-line monolith patches wholesale**: Split them cleanly along `<= 800`-line module boundaries first.
- Rewrite legacy global singletons, blocking popups, and deprecated JSON EOCs to use this fork's `WorldRuntime&`, non-blocking interaction protocol, and `Lua` API.
- Record the source repository, original commit range, original author attribution, and license in commit messages and the PR, and check `SYNC_EXCLUDED_PRS.md` first to ensure the design is not explicitly excluded by this fork.
