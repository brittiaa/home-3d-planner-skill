# 10 · Lessons from the iterations

What actually helped while working with the people who live in the home, request after request.

## How to work
- Each request is small and visual ("this door goes into the wall", "the bed 20 cm further forward"): make the change, rebuild, publish, give the numbers that matter (cm, degrees, before/after).
- When a photo arrives without text, ask what to take from it (shape of the piece, placement, material, rug…) with a multiple-choice question.
- When a choice is a trade-off (rug away from the wall vs TV centred on the sofa), apply the best option according to the rules and explain the trade-off in one line, offering the alternative.
- "Fix whatever needs fixing" = run the rules report on the project scene, fix the reds that depend on furniture, leave as notes the ones tied to fixed elements.
- The Markdown export of the report from a real browser is the most reliable evidence: ask for it when the mock may be wrong.

## Mistakes already made (don't repeat them)
- Modelling a sofa as "similar" instead of from the photo: redone three times, then removed.
- Fixing a problem that only existed in the mock (inflated footprints of extrusions and partial cylinders).
- Counting chairs as obstacles in paths: they move.
- Counting door thresholds as pinch points: a door is always under 90 cm.
- Repeated report rows because global registries (TVs, screens) were not cleared on rebuild.
- Nested groups built by the same builder counted more than once (`byFn` must keep only the outermost).
- Mattress height taken from the pillows; table height taken from objects on it: use the largest horizontal surface.
- Rotating a whole round table: the rotated bounding box inflates the footprint. Rotate the legs, not the top.
- Diagonal chairs exactly where the table has its legs: rotate the legs by 45°.
- Measuring sofa → coffee table with the median of rays across the sofa: a narrow table is missed. Measure on the geometry.
- English text with apostrophes inside single-quoted JS strings breaks the page: use ’.
- Colour bands and strong contrast after adding relief to materials: keep bump values low (see 03).
- Wardrobe frames disappearing or changing colour after hollowing the interiors: shell UVs must match the face.

## Scenes
- «As is» = reality (from photos of the home); «Transition» = first phase of works and purchases; «Future» = the project; style variants (Japandi) inherit from the project with a different palette and lamps.
- Requests that say "in the transition too" must be applied explicitly to the Transition.
