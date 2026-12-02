# 05 · Interior-design rules

Panel **Measure → Rules** (`passStart`). It evaluates, advises, shows the spot in 3D and exports.

## Engine
1. `roboGrid(skip,{human:true,top:1.4})`: 5 cm grid over all rooms (except a balcony). Categories: 1 free, 2 wall, 3 obstacle, 4 low, 5 passes under. Furniture is rasterised from its boxes (including `userData.subBoxes` of merged meshes); rugs and anything under 3 cm are ignored.
2. **Distance transform** (`dT`, 8 neighbours) → passage width = 2 × distance; the floor overlay is coloured: green ≥90, yellow 60–90, orange 45–60, red <45.
3. `edge(piece,axis,sign,grid,best,axesFrom)`: from the edge of a piece, 5 rays along the axis to the first obstacle; median (or maximum with `best`) → value, who blocks (`PASS.who`) and a segment to draw.
4. **Widest path** between the doors of the same room (bucket queue on the maximum bottleneck), with chairs excluded (they move) and door thresholds masked (45 cm), then walks back along the path to find the pinch point and what creates it (`pinch`).
5. Door swings: the leaf is rotated in 2° steps until it hits a piece of furniture.

## Rules (ID · min = error below · ideal = warning below · max = warning above)
| ID | What | Min | Ideal | Max | Source |
|---|---|---|---|---|---|
| CIRC-01 | Widest path between the doors of a room | 60 | 90 | | planhaus (Lifetime Homes, Karlen) |
| SEAT-01 | Sofa → coffee table (measured on geometry) | 30 | 35 | 50 | planhaus (NKBA, Panero & Zelnik) |
| PROP-02 | Coffee table / sofa width | 40% | 55% | 75% | two-thirds rule |
| TV-01 | TV distance / diagonal | 1.0 | 1.2 | 2.5 | RTINGS/THX |
| TV-02 | Screen–window angle (glare) | 35° | 60° | | good practice |
| TV-03 | Screen centre height | 85 | 95 | 115 | Houzz (100–110) |
| KIT-01 | Aisle in front of worktops | 91 | 107 | | NKBA |
| KIT-02 | Legs of the fridge–sink–hob triangle | 120 | | 270 | NKBA (4–9 ft) |
| KIT-02T | Triangle total | 360 | | 790 | NKBA (≤26 ft) |
| KIT-03 | Landing on both sides of the sink (short side) | 30 | 45 | | NKBA (24"+18") |
| KIT-04 | Landing on both sides of the hob | 30 | 40 | | NKBA (12"+15") |
| KIT-05 | Landing area within 120 cm of the fridge (also furniture tops at 70–105 cm) | | | 120 | NKBA |
| KIT-06 | Dishwasher to sink | | | 91 | NKBA |
| KIT-07 | Continuous prep area next to the sink | 60 | 91 | | NKBA |
| KIT-08 | Small appliances in the sink–hob zone | | | 0 | good practice |
| DIN-01 | Table edge → obstacle (chairs excluded) | 75 | 90 | | planhaus (122 if walkway) |
| LIGHT-01 | Bottom of pendant above the table top | 76 | 76 | 91 | NKBA |
| BED-01 | Used side of the bed (<15 cm against something = n/a) | 60 | 75–91 | | Panero & Zelnik |
| BED-02 | Foot of the bed | 60 | 90 | | Panero & Zelnik |
| CLOS-01 | In front of the wardrobe | 60 | 75 | | interior-design-expert |
| DESK-01 | Desk chair area (chair excluded) | 75 | 90 | | interior-design-expert |
| DESK-02 | Door in view (angle) | | | 100° | feng shui, command position |
| DOOR-01 | Free swing of the leaf | 70° | 85° | | planhaus DOOR-01 |
| WIN-01 | Space in front of windows/French doors (furniture <95 cm ignored for windows) | 60 | 75 | | planhaus WIN-01 |
| RUG-01 | Bare floor between rug and wall | 20 | 30 | 90 | Emily Henderson |
| RUG-02 | Dining rug beyond the table | 50 | 60 | | Emily Henderson |
| RUG-03 | Rug wider than the sofa, per side | 0 | 15 | | Houzz (15–25 cm) |
| RUG-04 | Rug beyond the sides of the bed you get out of | 30 | 45 | | Havenly (~60) |
| RUG-05 | Sofa front legs on the rug | 5 | 10 | | good practice |
| ART-01 | Centre of the art | 130 | 140 | 160 | Houzz (145), 57–60" |
| ART-02 | Art above the sofa / sofa width | 50% | 60% | 80% | two-thirds rule |
| NIGHT-01 | Nightstand vs mattress (±) | | | 13 | Emily Henderson (±5") |
| KIT-09 | Note: the kitchen is fixed | info | | | |

Each row produces: value, result (ok / improve / fix / n/a / note), rule text, a concrete **advice** (how much to move, what size to buy) and a position (`seg` or `at`) to focus it in 3D.

## Skills and sources consulted
- planhaus `scripts/rules/clearances.yaml` (21 rules with min/ideal and sources) – https://github.com/pepuscz/planhaus
- interior-design-expert + references/space-planning.md – https://github.com/curiositech/some_claude_skills
- spatial-layout-guide (revfactory harness), furniture-arrangement, apply-feng-shui-principles
- MeltFlex article «Claude skills for interior design» (list and test of skills)
- NKBA Kitchen Planning Guidelines; Houzz, Havenly, Emily Henderson, Apartment Therapy for rugs/art/nightstands.

## Editable thresholds
`RDEF` collects the defaults on the first `add()`; `ROVR` (localStorage `casa3d.rules`) overrides min/ideal/max or turns a rule off; ⚙ Thresholds edits them and recomputes (`passRerun`). Thresholds can be exported/imported as JSON.
