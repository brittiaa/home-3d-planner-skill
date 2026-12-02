# home-3d-planner

A Claude **skill** for building a walkable 3D model of a real apartment in a single HTML page (three.js r147), starting from its floor plan and from product photos, and for planning the furnishing with interior-design rules.

The repository ships the full engine with an **invented sample apartment** (~50 m²: living room with kitchen, bedroom, bathroom, hall) so it can be rebuilt byte-for-byte and adapted to any home.

## Features
- Walls, doors, windows and French doors from the floor plan (optional plan image under the model).
- Four scenes: *Com'è ora* (as-is), *Transizione* (transition), *Come sarà* (project, mid-century), *Japandi*.
- Furniture rebuilt from product photos: extruded side profiles, padded super-ellipsoids, lathes, per-vertex shaping; opening doors and drawers with real interiors.
- **Rules** panel: 30+ interior-design rules (circulation, sofa–coffee table, dining clearances, bed sides, kitchen work triangle and landing areas, door swings, window access, rugs, TV, art, nightstands, pendant height) with thresholds from NKBA, Panero & Zelnik, planhaus and other sources; each rule gives concrete advice, can be focused in 3D, edited, and exported (CSV, printable HTML, Markdown, JSON).
- Measuring tool, robot-vacuum tour on an occupancy grid, collision-aware walk mode, build animation.
- Headless simulation (`sim/`) to build every scene and run the rules without WebGL.

## Quick start
```bash
python3 scripts/build.py        # → dist/home3d.html (needs node for the syntax check)
bash scripts/check_all.sh       # build + 4 scenes + rules report + collision test, no WebGL needed
```
Open `dist/home3d.html` in a browser (three.js is loaded from jsDelivr).

## Use it as a skill
Copy the folder to `~/.claude/skills/home-3d-planner/` (or a project's `.claude/skills/`), or upload it to your Claude account's skills. Start from `SKILL.md`.
The method documentation in `references/` and the user interface are in Italian.

## Layout
| Path | |
|---|---|
| `SKILL.md` | Entry point: workflow and golden rules |
| `src/home3d.src.html` | Engine + sample apartment |
| `scripts/` | Build, plan converter, catalog and function-index generators, full check |
| `sim/` | Fake three.js for Node, rules report, collisions, top-view drawing |
| `references/` | Architecture, floor plan & walls, modelling from photos, furniture, rules with sources, tools, performance, headless verification, publishing, lessons, style guide, catalog, function index |

## Credits
Rule thresholds and ideas from: [planhaus](https://github.com/pepuscz/planhaus) (`clearances.yaml`), [interior-design-expert](https://github.com/curiositech/some_claude_skills), NKBA Kitchen Planning Guidelines, Houzz, Havenly, Emily Henderson, Apartment Therapy. Product names belong to their owners and are used only to describe modelled pieces.

## License
[MIT](LICENSE)
