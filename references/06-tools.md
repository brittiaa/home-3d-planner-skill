# 06 · Interface tools

- **Bar:** Style (scenes), Top view, Walk, Evening/Day, To-do (checklist with costs), Build (walls → fixed parts → furniture animation), Measure. «Tour» and «Plan» are hidden by default.
- **Measure:** Distance (two taps), Furniture (footprint W×D×H), Rules (see 05). HTML labels projected on screen (`mLabel`, `meterStep`).
- **Interactive rules:** filters (all / ✕ / ! / ✓), tap an item → the camera flies to the spot (`passFocus`, 650 ms tween, respects reduced motion) and draws the coloured measurement with a label; ⚙ Thresholds; ⤓ Export.
- **Export** (artifact `downloads` capability; without it only «Copy text» remains): CSV (Excel, `;`, BOM), printable HTML report (→ PDF from the browser), Markdown, JSON, save/import thresholds. `rDownload` handles `declined`, `rate_limited`, `host_unavailable`.
- **Dreame robot** (height 8.9 cm, Ø35): `roboGrid`, A* + boustrophedon route (`roboPlan`), automatic tour, manual driving with joystick, views behind / first person from below / top; compact card at the top on phones.
- **Walk mode** (`walkStep` + `collide`): radius 24 cm; collides with walls, closed doors (`blocks`) and **furniture** (`FCOL`: oriented boxes per mesh, 0.5 m spatial hash, rebuilt when the scene, sofa/table choice or a rotation changes). Anything under 12 cm can be stepped over, anything above 1.5 m walked under, stems <3 cm ignored; doors, drawers and the robot excluded.
- **INFO card:** tap a piece; rotation in 45° steps, saved.
