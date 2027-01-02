---
sidebar_position: 6
title: Tileset Contributions
description: "Claim missing sprite IDs in Cataclysm: Cleanwater Bomb, create or refine pixel art to a unified production standard, and merge into the CCB_UNDEAD_PEOPLE tileset repository."
---

# Tileset Contributions

The main game repository defines which vehicle, item, and monster IDs exist in the game, while the default tileset repository **[CCB_UNDEAD_PEOPLE ↗](https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE)** defines how those IDs look on screen.

You don't need to know C++ to contribute sprites: artists can claim missing IDs, draw PNGs, and submit them via the tracking workbook, while maintainers familiar with the scripts run the ingestion and packing tools to merge them into the tileset repo.

## Three Things to Know Before Starting

- **Internal Game ID**: Every item, vehicle part, monster, terrain, or furniture has a fixed English identifier in code/data (such as `vp_woodgas_generator`). A sprite must be bound to this exact ID for the game to recognize it.
- **Sprite PNG**: The transparent-background `.png` pixel-art image corresponding to that ID.
- **Tile Mapping Definition**: JSON configuration in the tileset repo that links each game ID to its PNG(s), rotation variants, and multi-tile assembly (for details on multi-tile and rotation setups, see [CCB-Docs: Tileset System ↗](https://crimsoncrossbunker.github.io/CCB-Docs/en/resources/tiles/)).

## Quality Standards for Hand-Drawn & AI-Assisted Sprites

The tileset repo neither enforces a blanket ban on AI nor accepts unpolished raw generations. Whether a sprite is 100% hand-drawn pixel art or an AI-assisted sprite with clean copyright provenance that has been manually refined pixel by pixel, everything is held to the **exact same production standard**:

- Dimensions, perspective angle, and orientation match existing assets of the same category in the tileset;
- Clean transparent background with crisp hard pixel edges—no muddy semi-transparent fringe noise or blurry interpolated scaling edges;
- Art style and color palette blend naturally into surrounding scenes and look cohesive when packed via `compose.py` and tested in-game;
- Unfinished work that looks blurry at a glance, has broken perspective, or clashes starkly in style will be sent back for revision until it meets the bar.

## How Artists Claim & Submit Sprites

1. **Claim a Missing ID**: Join the [Tileset Contributors Group (694984594)](/community) or check the latest missing-sprite tracking workbook in the tileset repo. Pick an entry still marked as missing and announce your claim in the group so two people don't accidentally draw the same asset (entries left idle for too long without progress will be reopened for others).
2. **Check What It Actually Is In-Game**: Look up its dimensions, material, wear location, or vehicle mounting position in the item wiki or game data, then compare a couple of similar existing sprites to match scale and lighting direction.
3. **Export Crisp Hard-Edged PNGs at the Required Canvas Size**: Use a pixel-art editor such as Aseprite, LibreSprite, or Pixelorama to export a transparent PNG at the target grid size (e.g., `32x32` or the appropriate larger tile canvas). Never use smooth/bilinear scaling that blurs pixel edges.
4. **Submit via the Tracking Workbook or a Direct Tileset Repo PR**:
   - When submitting through the workbook, **embed the PNG directly into the "Submit" cell** on that entry's row, and fill in the completion status and your attribution name;
   - Contributors comfortable with Git can also place the loose sprites and JSON mappings directly in the `CCB_UNDEAD_PEOPLE` directory structure, open a PR, and attach an in-game screenshot showing the sprite rendered properly.

:::warning[Watch Image Anchoring in Excel / Spreadsheets]
The ingestion script identifies which row a submission belongs to by checking **which cell the image is anchored in**. When inserting a sprite, make sure you select the target row's "Submit" cell and embed the image inside it—do not just drag a floating image over the top of that row, or the script will miss it or match the wrong row number.
:::

## Four Scripts Commonly Used by Ingestion Maintainers

`CCB_UNDEAD_PEOPLE` and the main repository ship with a suite of automated validation and packing scripts:

| Script Path | Purpose |
|---|---|
| `tools/gfx_tools/tileset_workbook.py` | Generates or updates the missing-sprite tracking workbook |
| `tools/gfx_tools/ingest_contributions.py` | Validates submitted image dimensions and cell anchors in the workbook and ingests them into the tileset repo directories |
| `tools/gfx_tools/list_tileset_ids.py` | Lists which IDs are already covered by the current tileset |
| `tools/gfx_tools/compose.py` | Packs thousands of loose sprites into the spritesheets and `tile_config.json` actually loaded by the game |

Before ingesting a workbook, always do a `--dry-run` pass first to review the check report, and only write changes once everything passes:

```bash
python3 tools/gfx_tools/ingest_contributions.py contribution.xlsx --repo . --dry-run
```

Note: **Replacing an existing sprite already in the game** is much more likely to spark disagreement than filling in a missing blank—compare the old and new versions side by side in-game and keep a record of the original before merging.

## Five Final Checks Before Merging

- The game ID and category are bound accurately, and canvas pixel dimensions match tileset specs;
- The transparent background is clean, pixel edges are crisp without artifacts, and vehicle/wall rotation and tiling orientations are correct;
- No duplicate ID mapping definitions were introduced;
- `compose.py` runs locally with zero errors, and you have **actually copied it into the game, spawned it, and checked its scale and layering**;
- Author attribution and asset provenance comply with open-source license requirements.

If you're unsure what canvas size a vehicle or item should use, or how to split rotation frames, drop your sketch and the ID into the [Tileset Contributors Group](/community) for the fastest feedback.
