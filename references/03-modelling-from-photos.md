# 03 · From photo to model

The method used for every real piece (Gullvalla, Lulu, Maverick, Ebba, Liam, Arnaiz, Rivelia, Kenwood, Ninja, ergonomic chair, Dreame…).

1. **Source:** link to the product page (official W×D×H, seat height, materials). If there is only a photo, ask for the link or the dimensions. Dimensions go into the builder's comment and into its `INFO` entry.
2. **Scale from the photo:** take a known dimension (overall height) and derive m/px; measure heights and overhangs in px (e.g. Ebba: back band 55→78 cm at the back, 58→67 at the front; seat 49; A-shaped legs with the front foot 11 cm ahead of its top).
3. **Pick the right primitive:**
   - `B(g,w,h,d,mat,x,y,z,r)` box with rounded edges (y = bottom);
   - `C(g,rTop,rBot,h,mat,x,y,z,seg)` cylinder/frustum (y = bottom);
   - `P(g,w,h,d,mat,x,y,z,e1,e2)` "padded" super-ellipsoid for cushions and seats;
   - `sideProf(g,cmd,width,mat,x,bevel)` extruded side profile (commands `m l q b` with z = forward, y = up): the way to get **the real curves** of armrests, backs, headboards;
   - `LatheGeometry` for turned objects (sanitaryware, basins, bottles);
   - `ExtrudeGeometry` of a `Shape` + **per-vertex shaping** after extrusion for forms whose height changes along the path (Ebba back band: height as a function of the position along the U, with recline);
   - `rod(g,a,b,r0,r1,mat)` bars between two points (splayed legs), `bentLeg(...)` elbow legs.
4. **Proportions before details:** side and front silhouette, then thicknesses, then seams and feet.
5. **Check** in the model with Measure → Furniture (width × depth × height) and compare with the product sheet.

## Materials
- `std(colour, roughness, metalness, extra)` MeshStandard; `W1m(m)` marks a "wood with grain" material (per-face UVs with `boxUV`).
- Procedural canvas textures: `woodGrain`, `fabricTex`, `parquet`, `marble2`, `tiles`, `plasterTex`, `graniteTex2`, `labelTex` (bottle labels).
- `fabricBumps()` adds relief: fabric weave 0.07, wood from its map 0.03 (floor 0.025), fine noise 0.008 on plain materials, walls 0.02. (Values lowered after the result looked too contrasty.)
- Glass: `glassM(colour, opacity, extra)` = MeshPhysical with clearcoat, `userData.glass`.
- Contact shadows: alphaMap planes (`userData.cs`) under the furniture.
- Smoked oak: `smokeOak()`.

## Mistakes already made
- A sofa modelled as "similar" instead of from the photo → rebuilt, then removed.
- Ebba chair redone three times: D-shaped seat, tapering band, then from the product photo (A legs, band separate from the seat).
- Fabrics too realistic compared with the rest → other materials made more realistic, then contrast lowered.
