---
sidebar_position: 7
title: Localization & Translation Contributions
description: "Translate and proofread Cataclysm: Cleanwater Bomb strings online on Crowdin, plus text-extraction rules for developers."
---

# Localization & Translation Contributions

`Cataclysm: Cleanwater Bomb` supports Simplified Chinese and multiple other languages. All online string translation and terminology proofreading are managed on **[Crowdin ↗](https://zh.crowdin.com/project/cataclysm-cleanwater-bomb)** (automatically synced via the companion repository [CCB-Translations ↗](https://github.com/CrimsonCrossBunker/CCB-Translations)).

- **Translators & Proofreaders**: You don't need to download tens of gigabytes of build tools or know Git—just open Crowdin in your browser to translate strings and fix typos. **Do not** manually edit `.po` files to open PRs against the main game repository.
- **C++ & Lua Developers**: Make sure you wrap player-facing text with the proper translation functions when writing new content so the extraction scripts can pick up new strings for Crowdin.

## Getting Started as an Online Translator

1. Open the [Crowdin: Cataclysm: Cleanwater Bomb Project Page ↗](https://zh.crowdin.com/project/cataclysm-cleanwater-bomb), sign up or log in, and select the target language you want to contribute to (such as Simplified Chinese or another language).
2. Before translating, check the **Glossary** on the right and existing translated strings on the same page so common stats, body parts, skill names, and faction names stay consistent.
3. AI-assisted drafts are allowed, but **in-game readability and fluency are what matter most**—stilted machine translations, terminology that breaks Cataclysm context, or dropped format specifiers will be rejected for rework.
4. When just starting out, pick short sentences, item names, and UI buttons with clear context rather than jumping straight into hundreds-of-words-long obscure dialogue without context.

### Five Formatting Details to Check Before Submitting

If format placeholders in code strings get deleted, replaced with fullwidth characters, or lose a closing tag, the game may display garbled code tags at best—or throw an error during string formatting at worst:

| Must-Check Item | What It Looks Like in Source | How to Handle in Translation |
|---|---|---|
| **Format Placeholders** | `%s`, `%d`, `%1$s`, `{name}` | Keep the exact count and matching variables; never type fullwidth `%` or fullwidth braces |
| **Color & Key Tags** | `<color_red>...</color>`, `<info>` | Keep the English tag names inside angle brackets intact; only translate the displayed text between them |
| **Standard Mechanics Terminology** | Skill names, body parts, gun mods/rails, CBM terms | Follow the Glossary and existing strings consistently—don't call the same thing A on one page and B on another |
| **Context for Polysemous English Words** | E.g., `Clip` (magazine / trim with scissors), `Charge` (rush attack / battery charge / propellant charge) | Check the attached source filename and `ctxt` context note before translating; if unsure, search where the word appears in-game or on the wiki |
| **Do Not Translate Internal IDs** | Internal `id` values, enum names, or file paths in JSON / Lua | If a string looks like an internal identifier, verify carefully before translating so you don't break it |

## Proofreading & Fixing Existing Translations

If you spot an awkward translation, a typo, or text overflowing and blocking the UI in-game:

1. Search for the existing translated text (or English source string) in Crowdin's top search bar to locate the string;
2. Submit a smoother translation and leave a brief note in the comments explaining why (e.g., "This is an action button in-game, previously translated as a noun" or "Original text was too long and wrapped the sidebar") so other translators don't revert it out of confusion;
3. If an English source string lacks a context comment and is ambiguous (for instance, a standalone `Fire` used for both "shoot a gun" and "flames"), note the string's source location and post it in the [Translation Group (316558115)](/community) or open an issue in the main repo so developers can split the contexts in source code.

## String-Marking Rules for Developers

If you write new code or built-in Lua mods in the main repository, be sure to wrap player-facing text as shown below so the extraction scripts can capture it (see [CCB-Docs: Translation Workflow ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/resources/translation/) and [C++ Localization Runtime ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/cpp/localization/) for full API details):

- **Writing Lua Mods / Built-in Lua Content**: Wrap display names and descriptions with `ccb.content.text("...")` and `ccb.content.plural_text("...", "...")` for plurals (pass `{ context = "...", ... }` when disambiguating identical words with different meanings);
- **Writing C++ Code**: Use `_("...")`, `n_gettext(...)`, and `pgettext("context", "...")` for plurals and context, and never concatenate half-sentences with `+` (word order varies across languages, making concatenated fragments impossible to translate properly).

Localization extraction and compilation scripts in the main repository:

| Path | Purpose |
|---|---|
| `lang/update_pot.sh` | Scans source code and data to update `.pot` translation templates |
| `lang/extract_json_strings.py` | Extracts translatable fields from static data |
| `lang/compile_mo.sh` | Compiles `.po` files locally into `.mo` language packs that the game loads directly for testing |
| `.github/workflows/push-translation-template.yml` & `build-translations.yml` | CI workflows that automatically sync templates with `CCB-Translations` / Crowdin and package translations |

For ordinary feature or bugfix PRs, **do not manually modify or commit `.po` / `.pot` files under `lang/`** (CI has a dedicated guard against accidental edits). Only when maintaining the translation extraction scripts themselves—and actually needing to update these files—should you include `Translation file changes are intended` in the PR description as required by the checker, along with the generation command used.

If you're unsure about a term or want collaborators to help proofread a large mod, join the [Translation Group (316558115) or Discord](/community).
