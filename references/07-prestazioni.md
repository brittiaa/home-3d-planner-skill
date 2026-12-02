# 07 · Prestazioni

Partenza misurata col pannello P: 1462 draw call, 275k triangoli, 1918 geometrie, 84 texture, CPU 9 ms.
- `mergeStatic()`: per ogni gruppo con `fn`, fonde i mesh fermi dello stesso materiale; i materiali "lisci" diventano un unico materiale a **colori per vertice** (`vcMat`, chiave `mkey`). Salva `userData.subBoxes` per regole/robot/collisioni.
- `mergeFixed()`: fonde una volta sola gli elementi fissi (muri, stipiti) con lo stesso materiale, escluse parti mobili, tende, cassonetti.
- `freezeMeshes`: `matrixAutoUpdate=false` tranne parti animate e gruppo metro.
- Render a richiesta, ombre manuali, DPR adattivo (×1–2, mobile ≤1.6), `renderer.compile` dopo ogni build.
- `puffGeo` e geometrie in cache per chiave.
