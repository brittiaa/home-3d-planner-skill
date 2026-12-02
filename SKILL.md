---
name: home-3d-planner
description: Build and evolve a walkable 3D model of a real apartment (three.js, single HTML page) from its floor plan and product photos, with scenes (as-is, transition, project, style variants), interior-design rules with advice and export, measuring tool, robot vacuum and collision-aware walk mode. Use it to model a home, try furniture, check clearances and compare styles.
---

# Home 3D Planner

A complete method and a ready engine to build a walkable 3D model of a real home and evolve it: walls and openings from the floor plan, furniture rebuilt from product photos, several project scenes, interior-design rules with advice, measuring tool, report export, robot vacuum and walk mode with collisions.
The repository ships an **invented sample apartment**: start from it and replace it with the real home.

## What is included

| Path | Contents |
|---|---|
| `src/home3d.src.html` | Engine + sample (HTML, CSS, JS; three.js r147 from CDN). `__PLAN__` receives the floor plan image, optional. |
| `scripts/build.py` | Produces `dist/home3d.html` and checks the syntax with `node --check`. |
| `scripts/check_all.sh` | Build + headless simulation of the 4 scenes + rules report + collision test. |
| `scripts/plan_to_b64.py` | Converts your floor plan (png/jpg) into `src/plan.b64`. |
| `scripts/catalog.py`, `scripts/function_index.py` | Regenerate `references/catalog.md` and `references/function-index.md`. |
| `sim/` | Fake three.js for Node: builds the scenes without WebGL, prints footprints, rules, collisions; `draw.py` draws the plan from above. |
| `references/` | The method, one topic per file. |

## Workflow

1. **Collect the data:** floor plan with a known dimension (for scale), wall and opening sizes, photos of the home, product links. Ask what cannot change (floor, kitchen, services) and which scenes are needed.
2. **Plan → walls and rooms** (`references/02-floor-plan-and-walls.md`): calibrate scale `K` and origin, then `ROOMS` and `wall()` with doors and windows. Check right away in walk mode and with Measure → Distance.
3. **Furniture** (`03` and `04`): one builder per piece, dimensions from the product sheet, shapes from the photo; place them in `buildNow(F)` for each scene.
4. **Check** with Measure → Rules (`05`) and in walk mode; fix what is red or explain why it stays.
5. **Safe text edits:** exact replacements with a verified count (`assert s.count(a)==1`). Never `sed` with regexes on minified code. Save a copy before big changes. In single-quoted JS strings write apostrophes as ’.
6. **Build and test:** `bash scripts/check_all.sh`: no `SHOWERR`, `items N` for every scene, no exception in the rules.
7. **Publish** (`09`): keep the page private while working; declare the `downloads` capability before publishing the export.
8. **Reply** briefly: what changed, the numbers that matter, what is left to decide. If you cannot see WebGL, say so and ask for a visual check or the rules report export.

## References

- `references/01-architecture.md` – file structure, coordinates (plan → metres, rotated wing), `STY` scenes, on-demand rendering.
- `references/02-floor-plan-and-walls.md` – rooms, walls, openings, doors (`wall`, `mkSwing`), skirting, anti z-fighting, sample plan.
- `references/03-modelling-from-photos.md` – from a product photo to geometry: dimensions, extruded profiles, super-ellipsoids, lathes, per-vertex shaping; materials.
- `references/04-furniture-and-interactions.md` – builders, opening parts, real interiors, choices (sofa, table, chairs), notable pieces.
- `references/05-interior-rules.md` – the rules engine and the full table with IDs, thresholds, sources and advice.
- `references/06-tools.md` – Measure, interactive rules, export, robot, walk mode with collisions, Build.
- `references/07-performance.md` – static merging, vertex colours, manual shadows, adaptive DPR.
- `references/08-headless-verification.md` – using `sim/` and its known limits.
- `references/09-publishing.md` – the page as an artifact, versions, `downloads` capability.
- `references/10-lessons.md` – what worked and what did not in the iterations with the people who live in the home.
- `references/style-guide.md` – mid-century and Japandi principles and palettes.
- `references/catalog.md`, `references/function-index.md` – generated from the source.

## Golden rules

- Dimensions come from the links and photos given by the people who live there: ask for the link, read the sheet, take proportions from the photo. Never a "similar" model.
- Every new piece is checked with the rules and in walk mode: footprints, doors that open, paths ≥ 60 cm.
- Coplanar surfaces = z-fighting: offset (`zj()`), let jambs protrude into the opening, stagger floors.
- The mock inflates the boxes of `ExtrudeGeometry` and partial cylinders: if a number looks wrong, redo it by hand from the coordinates before moving a piece.
- Bounding boxes of rotated round objects inflate footprints (√2): rotate the inner parts, not the group.
- The «As is» scene describes reality; proposals go into the project scenes.
