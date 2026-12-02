# 02 · Floor plan, rooms, walls, openings

## Rooms (`ROOMS`)
Each room has `n` (name), `a` (area), `p` (polygon in plan px) **or** `wp` (polygon in wing px, converted with `R`), `m` (floor material), `c` (label centre). `floorPoly` creates floor and ceiling; each floor is raised by `FLN*0.0005` to avoid z-fighting between adjacent rooms. `roomAt(x,z)` tells which room a point (metres) falls in.

Sample included (invented, ~50 m²): Living and kitchen 5.4×5.6 m, Bedroom 3.6×3.6 m, Bathroom 2.4×2.0 m, Hall 1.2×2.0 m. Coordinates are written in metres with `M2(x,z)`.

## From your floor plan
1. Convert the image: `python3 scripts/plan_to_b64.py my_plan.png src/plan.b64`.
2. Scale: measure a known dimension in px → `K = px / metres`. Pick `OX, OY` near the centre.
3. Trace walls on their centre line, thickness in px; openings with `a,b` along the wall.
4. If part of the plan is rotated, use the wing (`D, U, N, TH`) and write those rooms with `wp`.
5. Check in walk mode and with Measure: door widths, room sides, areas.
6. Update title, «Reading the floor plan» panel, tour stops (`KF`, `TS`), views (`PV`), `WALK0`, `CENTER`, floor slab.

## Walls: `wall(p1,p2,thicknessPx,openings,opt)`
Openings are objects with `a,b` (px along the wall from its start), `head` (lintel height, m) and:
- door: `open:{side:±1, hinge:'a'|'b', ang}` (`side` = the way it opens: normal `(-s·side, c·side)` of the wall direction) → `mkSwing` creates the leaf (group with hinge), registered in `swings` and in `blocks` (`b.door`) for collisions;
- window: `sill, fix, glass:1, curtain:1, cs:±1, cg:'fac'|'bath'|'bal'` (two `sash` leaves, curtains and blind box; `cs` = room side, same rule as `side`);
- French door: `french:1` (two `french` leaves).
`piece()` builds the solid stretches; solid walls go into `blocks` (oriented boxes `{x,z,hl,ht,c,s}`) used by walk mode, robot and rules.

## Anti z-fighting lessons
- `zj()` adds a growing offset (0–3.5 mm) to every `B/C/P` (`JN` restarts at 1000 on each build).
- Jambs protrude into the opening (`j=0.008`), depth `t+0.04`, width `fw=0.058`; skirting only extends at free wall ends, with staggered height/depth (`skN`).
- `logarithmicDepthBuffer:true` on the renderer.
- Divider edges, tops, drains, buttons: if two faces are coplanar, raise the one that must be on top by 1–2 mm.
- Tool: `sim/dump.js` + `sim/zf.py` find overlapping coplanar faces per scene.
