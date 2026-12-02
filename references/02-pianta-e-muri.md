# 02 · Pianta, stanze, muri, aperture

## Stanze (`ROOMS`)
Ogni stanza ha `n` (nome), `a` (superficie), `p` (poligono in px di pianta) **oppure** `wp` (poligono in px dell'ala, convertito con `R`), `m` (materiale pavimento), `c` (centro etichetta). `floorPoly` crea pavimento e soffitto; ogni pavimento è alzato di `FLN*0.0005` per evitare z-fighting tra stanze adiacenti. `roomAt(x,z)` dice in che stanza cade un punto (metri).

Esempio incluso (inventato, ~50 m²): Soggiorno e cucina 5,4×5,6 m, Camera 3,6×3,6 m, Bagno 2,4×2,0 m, Ingresso 1,2×2,0 m. Le coordinate sono scritte in metri con `M2(x,z)`.

## Dalla tua pianta
1. Converti l'immagine: `python3 scripts/plan_to_b64.py la_mia_pianta.png src/plan.b64`.
2. Scala: misura in px una quota nota → `K = px / metri`. Scegli `OX, OY` vicino al centro.
3. Ricalca i muri sulla linea di mezzeria, con lo spessore in px; le aperture con `a,b` lungo il muro.
4. Se una parte è ruotata, usa l'ala (`D, U, N, TH`) e scrivi quelle stanze con `wp`.
5. Verifica in camminata e con Metro: larghezze delle porte, lati delle stanze, superfici.
6. Aggiorna titolo, pannello «Lettura della pianta», tappe del tour (`KF`, `TS`), viste (`PV`), `WALK0`, `CENTER`, solaio.

## Muri: `wall(p1,p2,spessorePx,aperture,opt)`
Le aperture sono oggetti con `a,b` (px lungo il muro dall'inizio), `head` (altezza architrave, m) e:
- porta: `open:{side:±1, hinge:'a'|'b', ang}` (`side` = verso in cui si apre: normale `(-s·side, c·side)` della direzione del muro) → `mkSwing` crea l'anta (gruppo con cardine), registrata in `swings` e in `blocks` (`b.door`) per le collisioni;
- finestra: `sill, fix, glass:1, curtain:1, cs:±1, cg:'fac'|'bath'|'bal'` (due ante `sash`, tende e cassonetto; `cs` = lato della stanza, stessa regola di `side`);
- porta-finestra: `french:1` (due ante `french`).
`piece()` costruisce i tratti pieni; i muri pieni finiscono in `blocks` (scatole orientate `{x,z,hl,ht,c,s}`) usate da camminata, robot e regole.

## Lezioni anti z-fighting
- `zj()` aggiunge uno sfasamento crescente (0–3,5 mm) a ogni `B/C/P` (`JN` riparte da 1000 a ogni build).
- Stipiti: sporgono nel vano (`j=0.008`), spessore `t+0.04`, larghezza `fw=0.058`; il battiscopa ha estensione solo alle estremità libere e altezza/profondità sfasate (`skN`).
- `logarithmicDepthBuffer:true` nel renderer.
- Bordi di separè, piani, scarichi, pulsanti: se due facce sono complanari, alza di 1–2 mm quella che deve stare sopra.
- Strumento: `sim/dump.js` + `sim/zf.py` trovano facce complanari sovrapposte per scena.
