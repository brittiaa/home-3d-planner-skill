# 08 · Verification without WebGL

Sandboxes often have no WebGL: verify with a fake three.js.

| File | Use |
|---|---|
| `sim/mock2.js <html> <scene>` | builds the scene with real matrix maths; prints `items N`; writes `fp_<scene>.json` (footprints). `SHOWERR` = page error. |
| `sim/mock4.js` | like mock2 + runs the Rules and prints each row (`ok/warn/bad… ID item = value | advice | text`), exercises `passFocus`, CSV and Markdown. |
| `sim/mock5.js` | like mock4 + collisions: number of boxes, walk start not stuck, time of 2000 `collide` calls. |
| `sim/dump.js` + `sim/zf.py` | face list → overlapping coplanar faces (z-fighting). |
| `sim/draw.py <scene> [plan.png]` | draws the footprints from above (`top_<scene>.png`). |
| `sim/audit.js`, `sim/robotest.js` | misc checks, robot grid. |

**Known limits of the mock** (do not "fix" the home for these):
- `ExtrudeGeometry` gets wrong boxes (extruded armrests inflate a 182 cm sofa to 254 cm).
- Partial `CylinderGeometry` (curved monitor of the sit-stand desk) becomes a full cylinder: the desk looks 2 m deep.
- Plain-box x/z footprints are reliable: rule reports exported from a real browser matched the mock to the centimetre.

When the mock and reality may differ, ask for the Markdown export of the rules report from the right scene.

Every new three.js API used in the source needs a stub in the mock (already done for Path, TubeGeometry, Ring/Circle/Lathe, MeshPhysical, clone, getPixelRatio, setFromMatrixPosition, getWorldPosition, querySelectorAll…).
