# 01 · Architecture

## One file
`src/home3d.src.html` holds everything: CSS, the interface HTML (bottom bar, cards, panels) and a single `<script>` starting with `function showErr(m){…}` (the headless tools find it with the regex `<script>\n(function showErr.*?)\n</script>`).
three.js **r147** UMD from jsDelivr (`three.min.js`, `OrbitControls.js`, `RoomEnvironment.js`). No bundler, no modules: the page must stay a self-contained file that can be published as an artifact.

`__PLAN__` (line `const PLAN='data:image/jpeg;base64,__PLAN__'`) is replaced at build time with `src/plan.b64` when it exists; without a plan the image under the model is not drawn. With a real plan, calibrate `repeat/offset/position` of that plane (section «plan under the model»).

## Coordinates
- **Floor plan (px)** → metres: `K` px/m (sample 83.4: measure it on a known dimension of your plan), origin `OX, OY`; `W(x,y)=[(x-OX)/K,(y-OY)/K]` returns `[x,z]` in metres, `M2(x,z)` is the inverse. The y axis is vertical (ceiling height `H=3.0`).
- **Rotated wing** (for plans with a non-orthogonal part): frame `(s,t)` along axes `U`, `N`, origin `D` px and angle `TH`; `R(s,t)` (alias `RS`) converts to plan px; rooms in the wing use `wp` instead of `p`. The `wing` group sits at `W(...D)` with `rotation.y=TH`. In the sample the wing is the identity (`TH=0`). Real example: `U=[0.787,-0.616]`, `N=[0.616,0.787]`, `TH=0.664` (a wing rotated by ~38°).
- **Placing furniture:** `PM(g,x,y,deg)` in the main plan (group `furn`), `PW(g,s,t,deg)` in the wing (group `wfurn`), and in the sample `P2(g,x,z,deg)` directly in metres. Degrees follow three.js `rotation.y`.
- Every furniture builder creates its group with `G()`, which stores the calling function's name in `userData.fn` (from the stack trace): it is the key for `INFO`, merging, rules and the catalogue. **One function = one kind of piece.**

## Scenes (`STY`)
| Key | Name | Flags | Notes |
|---|---|---|---|
| `now` | As is | `now` | The real state. Not changed for project work. |
| `mid` | Transition | `now, mid` | Copy of `now` with some new pieces (`st.mid`). |
| `future` | Future | `now, future` | Mid-century project. `F=!!st.future` in builders. |
| `japandi` | Japandi | `future, jp` | Future with a Japandi palette and washi lamps. |

`setStyle(k)` → `applyStatic()` (walls, colours) → `buildFurniture()` → `buildNow(F)` which places everything. After building: `hollowAll()` (real interiors), `fabricBumps()`, `contactShadows()`, `mergeStatic()`, `mergeFixed()`, `freezeMeshes(scene)`, `renderer.compile`, `applyRots()` (rotations saved by the user) and `FCOL.dirty=true` (collisions).

Typical constraints: floor and kitchen identical in every future scene (only wall colours and furniture change).

## On-demand rendering
`loop()` draws only when needed: `invalidate(n,shadow)` asks for `n` frames; `camMoved()` compares matrices; shadows with `shadowMap.autoUpdate=false` and `shadowDirty`. Animations (opening parts, robot, build) call `invalidate` at every step. Adaptive DPR and a stats panel on the **P** key.

## State saved in the browser (localStorage, always in try/catch)
`casa-rot` (furniture rotations), `casa-sofa2` (chosen sofa for T/F), `casa-dine` (table/chairs), `casa3d.rules` (rule thresholds), `home3d-todo` (to-do list with phase, scene and min/max cost).
