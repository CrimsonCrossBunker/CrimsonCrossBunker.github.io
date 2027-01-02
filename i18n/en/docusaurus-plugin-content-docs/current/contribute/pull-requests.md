---
sidebar_position: 3
title: Submitting Pull Requests
description: "End-to-end PR workflow from forking and branching to running local checks, filling out Responsible human, and recording test verification."
---

# Submitting Pull Requests

All code, Lua scripts, built-in mods, and build system changes for the *Cataclysm: Cleanwater Bomb* main repository [CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb) go through GitHub Pull Requests (PRs). You don't need write access to the organization—just fork the repository to your own account and open a PR.

## Five Hard Rules Before You Start

1. **AI assistance is allowed, but every PR must name a real `Responsible human`**: You may use AI to help write code, add tests, or draft comments (you don't need to disclose which model you used), but the PR template must list a real person's GitHub `@username` who takes responsibility (see [Responsible Human Policy ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/responsible-human/)). That person must read the `git diff` line by line, verify license compatibility, compile and run tests themselves, and be able to answer review questions. AI-generated dumps submitted without understanding the code or running a build will be closed immediately.
2. **One PR, one task**: Don't mix thousands of lines of upstream ports, whole-file reformatting, and your new feature into the same PR. Never scan, modify, or commit `obj-lua/` or `tests/obj-lua/`.
3. **No untextured half-finished content on the default gameplay path**: Any commonly encountered vehicle, vehicle part, monster, terrain/furniture, or item added to default gameplay must ship with usable sprites in `CCB_UNDEAD_PEOPLE` and remain playable on both desktop and Android. Content whose sprites aren't ready yet must be gated behind an experimental toggle or an experimental mod that is off by default.
4. **PRs tagged `Performance` must include before/after benchmarks**: Provide frame rate or timing comparisons measured on the same save/seed and scene before and after your change. Optimization PRs backed only by "this should be faster in theory" will not be accepted.
5. **Discuss big changes first**: Before breaking save compatibility, modifying public Lua APIs, or making sweeping cross-module changes, open an Issue to align on the design before writing code.

## 1. Fork the Repository and Configure Remotes

Click **Fork** in the top-right corner on GitHub to create your own copy of the main repository, then clone it locally and add the official `upstream` remote:

```bash
git clone https://github.com/<your-github-username>/Cataclysm-Cleanwater-Bomb.git
cd Cataclysm-Cleanwater-Bomb
git remote add upstream https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb.git
git fetch upstream
```

Here, `origin` points to your personal fork and `upstream` points to the official main repository.

## 2. Sync the Latest `master` and Create a Feature Branch

Always cut a clean branch from the latest `upstream/master` for each new task—never work directly on `master`:

```bash
git switch master
git pull --ff-only upstream master
git push origin master
git switch -c fix/short-topic-name
```

Choose a clear, descriptive branch name such as `fix/android-touch-crash` or `feat/lua-camp-dialogue`. When you start a second task, return to `master` and create a fresh branch instead of piling unrelated work onto the same branch.

## 3. Respect Module Boundaries and File Line Limits

Run `git status -sb` and `git diff` regularly as you work so stray changes don't sneak in:

- **Four-layer one-way dependencies (`L0 -> L3`; lower layers must never call upward into UI layers)**: `src/core/`, `src/protocol/` -> `src/sim/`, `src/domains/`, `src/activities/` -> `src/scripting/`, `src/session/` -> `src/legacy_frontends/`.
- **Hard line-count caps per file and function**: Modular `.cpp <= 800` lines, `.h <= 600` lines, and individual functions `<= 120` lines. If a `.cpp` file you are touching already exceeds `650` lines or the target function exceeds `90` lines, **you must extract independent sub-logic into helper functions or `<module>_*.cpp` sub-files first** before adding new logic (see [Core Developer Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/core-dev-guide/)).
- **Write all new gameplay in Lua**: Use `Lua Platform v1` (`require("ccb")`) for gameplay and content. Removed JSON EOCs and legacy Lua v5 are no longer accepted.
- **Formatting and generated files**: C++17 formatting follows the repository's `.astylerc` (AStyle 3.1; format only the sections you modified). Never hand-edit generated files listed in `ai/generated-files.yml`; if you change a public API, run the corresponding generator script to refresh them.

## 4. Run Local Verification for the Scope You Touched

Don't rely on GitHub CI as your personal compiler—PRs that haven't been built and tested locally or that break existing tests will be sent back. Run the checks that best match what you modified (for the full command table, see [Validation Quickstart ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/quickstart/) and [Three-Tier Testing Guide ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/validation/testing/)):

| Area modified | Minimum local checks to run |
|---|---|
| Header includes, directory layering, repo metadata | `python3 tools/agent/check_project_metadata.py`, `check_arch_boundaries.py --check --strict-target`, `check_ui_blocking.py --check` |
| `L0 / L1` pure simulation and protocol logic | **Tier 1 standalone tests**: `cmake -S tests/standalone -B out/standalone -G Ninja && ctest --test-dir out/standalone --output-on-failure` |
| Lua API contracts or built-in Lua mods | **Tier 2 headless checks**: `python3 -m unittest discover -s tools/lua_api -p 'test_*.py'`, `mod_sdk.py check`, `--check-mods`, `ccb_headless --verify-only` |
| Core gameplay, cross-system integration, save/load | **Tier 3 full targets**: Build `cataclysm-tiles` and `ccb_headless`, run `cata_test-tiles "<tag-or-test-case-name>"` with the relevant filter, and playtest in-game |
| Low-level static JSON configuration contracts | `python3 tools/json_api/generate_contracts.py --check` |
| Android project and touch frontend | `cd android && ./gradlew test` / `./gradlew assembleDebug` |

Report exactly what you ran in the PR description. If something wasn't run, state why—never fabricate test results.

## 5. Commit and Push to Your Fork

Stage only the files related to this task:

```bash
git add path/to/file1 path/to/file2
git diff --cached
git commit
git push -u origin fix/short-topic-name
```

If you ported or referenced code from compatible open-source repositories such as upstream CDDA or CBN, be sure to state the source repo and original commit hash in both the commit body and PR description, and preserve original author attribution (such as `Co-authored-by`). If your work isn't finished yet and you want early feedback on your approach, open it on GitHub as a **Draft PR**.

## 6. Fill Out All Main Repo PR Template Sections

When creating a PR, keep every `####` heading from [`.github/pull_request_template.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/pull_request_template.md) intact (CI scripts parse these headings automatically):

### `#### Summary` (Strictly one line; used to generate changelogs)

```markdown
#### Summary
Bugfixes "Fix null pointer crash when switching firing modes while wielding two-handed"
```

The leading category must be chosen from: `Features`, `Content`, `Interface`, `Mods`, `Balance`, `Bugfixes`, `Performance`, `Infrastructure`, `Build`, or `I18N`. For purely internal refactoring that shouldn't appear in player-facing release notes, put `None` on its own line (see [`doc/CHANGELOG_GUIDELINES.md`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/doc/CHANGELOG_GUIDELINES.md) in the main repo for category rules).

### `#### Responsible human` (Required: one real person's GitHub handle)

```markdown
#### Responsible human
@your-github-username
```

### `#### Purpose of change` / `Describe the solution` / `Testing`

- If this PR completely resolves an Issue, write `Fixes #123` (or `Closes #123`) in `Purpose of change`—non-English phrasing won't trigger GitHub's auto-close.
- In `Describe the solution`, concisely explain which data flow changed and how you avoided save-compatibility breaks.
- In `Testing`, paste the exact commands, CMake preset, test case names, and manual playtest steps you actually ran.

### Last Four Documentation Impact Fields

- `#### Documentation impact`
- `#### Related CCB-Docs PR`
- `#### Affected documentation IDs`
- `#### Generated reference impact`

If you touched any public Lua APIs or JSON contracts monitored by `ai/docs-impact.yml` in the main repository, do not leave these four fields at their default `None`. List the affected documentation IDs following the [CCB-Docs One-Way Sync Policy ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/contributing/documentation-policy/) (source PRs in the main repo can merge independently once their own CI passes, after which `CCB-Docs` pulls and refreshes them one-way).

## 7. Follow Up on CI Failures and Code Reviews

1. After opening the PR, watch the GitHub Actions checks at the bottom. If a check turns red, open the logs to find the earliest error, reproduce and fix it locally, and push to the same branch (don't close and reopen a brand-new PR every time).
2. If conflicting changes were merged into `upstream/master` while your PR was waiting, rebase locally and update your branch with `--force-with-lease`:
   ```bash
   git fetch upstream
   git rebase upstream/master
   git push --force-with-lease
   ```
3. Once all review comments are addressed and resolved and CI is green, the module maintainer or project lead will merge your PR. If your merged changes later introduce a regression bug, stay involved and see the fix through.

To see how the system automatically labels your PR after you push it, continue to [Labels & Triage Rules](./labels).
