---
sidebar_position: 2
title: Bug Reports & Suggestions
description: "How to provide complete reproduction steps, saves, and logs for Cataclysm: Cleanwater Bomb in one go so developers can fix the issue right away."
---

# Bug Reports & Suggestions

The hardest kind of bug report to act on is just "my game crashed" or "this gun is broken"—without a version number, a save file, or reproduction steps, developers have no way to guess what happened across thousands of files. Provide the key details below all at once, and most issues can be fixed quickly.

## Pick the Right Feedback Channel First

| Your situation | Where to send it |
|---|---|
| Comfortable with GitHub; reporting a crash, broken save, or clear code bug | [Main Repo GitHub Bug Report Template ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=bug_report.yml) |
| No GitHub account; reporting a game bug in Chinese from mainland China | Fill out the [Community Online Bug Sheet ↗](https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p), or post in official QQ Groups 1 or 2 using the [standard format](/community) for sheet maintainers to log |
| Proposing a new mechanic, balance tweak, or gameplay change | [Main Repo Feature Proposal Template ↗](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=feature_proposal.yml) |
| Translation typo, untranslated string, or inconsistent terminology | [Crowdin Translation Platform ↗](https://zh.crowdin.com/project/cataclysm-cleanwater-bomb) |
| A small bug you already know how to fix yourself | Skip opening an Issue and submit a [Pull Request](./pull-requests) directly |
| New player unsure how to install the game or how a mechanic works | Ask in the [Official Community Groups](/community) first |
| A typo or broken link in the website guides | Open an issue in [Website Repo Issues ↗](https://github.com/CrimsonCrossBunker/CrimsonCrossBunker.github.io/issues) |

:::warning[Distinguish Real Bugs from Design Suggestions First]
Crashes, corrupted saves that won't load, error popups, or features that fail to work as documented are **Bugs**. If the game is behaving as designed, and you simply feel the numbers are unbalanced or want a different gameplay rule, use the **Feature / Balance Proposal** channel instead and explain your reasoning and expected impact clearly.
:::

## Four Quick Checks Before Posting

1. **Check if it was already fixed in a newer build**: Experimental builds update frequently. Check the release date of your package; if it's from two weeks ago or earlier, test on the latest experimental build first to see if the problem still happens.
2. **Search for duplicate reports**: Search the Community Online Bug Sheet or GitHub Issues for the error message or item name. If someone has already reported the exact same issue, add your save or extra reproduction details as a comment on the existing entry instead of opening a duplicate.
3. **Rule out external mod interference**: If you have custom scripts or external mods installed, test on a clean world with only built-in content enabled to confirm whether the bug is in the base game or in an external mod.
4. **Save right before the trigger**: Don't upload a massive save where a developer has to travel for twenty minutes or sleep three in-game days just to trigger the bug. Position your save so the issue happens within two or three actions.

## Six Required Items for Every Bug Report

The main repository's template lives at [`.github/ISSUE_TEMPLATE/bug_report.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/ISSUE_TEMPLATE/bug_report.yml). Whether you file on GitHub or report in a group chat, include all six items clearly:

### 1. One-Line Title (State "what happened while doing what")

```text
Good: Game always crashes when pressing F to switch firing mode on an M4A1 loaded with a STANAG magazine
Bad: Gun is buggy / Game keeps crashing
```

### 2. Actual Behavior vs. Expected Behavior

Describe what you actually observed in one or two sentences, without presenting guesses as established facts:

```text
Actual behavior: After loading a full STANAG magazine into an M4A1 and pressing F to select "Switch firing mode", the game window crashes immediately and writes crash.log.
Expected behavior: Switching to full-auto mode normally without crashing (pressing F on an unloaded gun works fine).
```

### 3. Step-by-Step Reproduction (1 -> 2 -> 3)

Put one action per step, and note whether it reproduces "5 out of 5 times" or "intermittently":

```text
1. Load the test save from the attached archive.
2. Press i to open the inventory, inspect the wielded M4A1, and load the STANAG magazine from the inventory.
3. Return to the main screen, press F, and choose "Switch firing mode".
4. The game exits immediately—100% reproducible.
```

### 4. Export a Minimal Reproduction Save

Press `ESC` in-game to open the pause menu, then press `d` to export a minimal `.zip` save archive built specifically for bug reports. Upload that `.zip` as-is rather than pulling out a single loose file from inside it (if the crash happens when creating a new world from the main menu without loading a save, write `No save needed` in the save field and list your world creation options).

### 5. Exact Version, OS, and Enabled Mods

Never just write "latest version"—a couple of days later, nobody will know which build you meant:

- Operating system (e.g., `Windows 11 x64`, `Android 14`, `Ubuntu 24.04`);
- **Full version string / build date / Git commit** shown in the bottom-left corner of the main menu;
- Which built-in or community mods are enabled in that world.

### 6. Error Logs and Screenshots

- Crashes: Attach `config/crash.log` and `config/debug.log` from your game directory as files (do not paste thousands of lines of raw log text directly into a chat box);
- Misaligned sprites, overlapping UI text, or broken terrain rendering: Take a full screenshot that clearly shows the surrounding area rather than cropping a tiny popup window.

## How to Write Mechanics or Balance Proposals So They Get Picked Up

The feature proposal template is at [`feature_proposal.yml`](https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/blob/master/.github/ISSUE_TEMPLATE/feature_proposal.yml). With limited developer bandwidth, vague wish-list posts like "please add X huge system" rarely get scheduled. Proposals structured like this are far more likely to be accepted:

1. **Where the current design feels clunky or broken**: The exact scenario where players run into trouble;
2. **What you propose changing**: The specific rule changes, how numbers should be calculated, and how the change affects both players and monsters;
3. **Supporting evidence**: Actual in-game test data, relevant source file locations, or credible real-world references (**note: do not cite answers made up by conversational AIs like Doubao or ChatGPT as evidence**);
4. **A concrete first step**: If the idea is large, break out a small, testable Phase 1 that can be implemented and verified in two or three days, rather than stuffing a dozen unrelated wishes into a single issue.

To see how maintainers label and triage issues after submission, read [Labels & Triage Rules](./labels).
