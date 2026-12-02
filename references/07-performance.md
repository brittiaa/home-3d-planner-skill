# 07 · Performance

Starting point measured on a full real home with the P panel: 1462 draw calls, 275k triangles, 1918 geometries, 84 textures, CPU 9 ms.
- `mergeStatic()`: for each group with an `fn`, merges static meshes with the same material; "plain" materials become a single **vertex-colour** material (`vcMat`, key `mkey`). Stores `userData.subBoxes` for rules/robot/collisions.
- `mergeFixed()`: merges once the fixed elements (walls, jambs) with the same material, excluding moving parts, curtains, blind boxes.
- `freezeMeshes`: `matrixAutoUpdate=false` except animated parts and the measure group.
- On-demand rendering, manual shadows, adaptive DPR (×1–2, phones ≤1.6), `renderer.compile` after every build.
- `puffGeo` and geometries cached by key.
