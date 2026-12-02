# 01 · Architettura

## Un solo file
`src/home3d.src.html` contiene tutto: CSS, HTML dell'interfaccia (barra in basso, schede, pannelli) e un unico `<script>` che inizia con `function showErr(m){…}` (gli strumenti headless lo cercano con questa regex: `<script>\n(function showErr.*?)\n</script>`).
three.js **r147** UMD da jsDelivr (`three.min.js`, `OrbitControls.js`, `RoomEnvironment.js`). Niente bundler, niente moduli: la pagina deve restare un file autonomo pubblicabile come artifact.

`__PLAN__` (riga `const PLAN='data:image/jpeg;base64,__PLAN__'`) viene sostituito in build con `src/plan.b64` se esiste; senza pianta il piano sotto il modello non viene disegnato. Con una pianta vera vanno tarati `repeat/offset/position` del piano (sezione «plan under the model»).

## Coordinate
- **Pianta (px)** → metri: `K` px/m (esempio 83.4: misuralo sulla quota della tua pianta), origine `OX, OY`; `W(x,y)=[(x-OX)/K,(y-OY)/K]` restituisce `[x,z]` in metri, `M2(x,z)` fa l'inverso. Asse y = verticale (altezza soffitto `H=3.0`).
- **Ala ruotata** (per piante con una parte non ortogonale): riferimento `(s,t)` lungo gli assi `U`, `N` con origine `D` px e angolo `TH`; `R(s,t)` (alias `RS`) converte in px di pianta; le stanze dell'ala usano `wp` invece di `p`. Il gruppo `wing` sta in `W(...D)` con `rotation.y=TH`. Nell'esempio l'ala è l'identità (`TH=0`). Esempio reale: `U=[0.787,-0.616]`, `N=[0.616,0.787]`, `TH=0.664` (ala ruotata di ~38°).
- **Posizionare i mobili:** `PM(g,x,y,deg)` nella pianta principale (gruppo `furn`), `PW(g,s,t,deg)` nell'ala (gruppo `wfurn`, coordinate in px dell'ala: `s/K`, `t/K`). Gradi in senso three.js (`rotation.y`).
- Ogni costruttore di mobile crea il gruppo con `G()`, che salva in `userData.fn` il nome della funzione chiamante (da stack trace): è la chiave per `INFO`, merge, regole e catalogo. **Una funzione = un tipo di mobile.**

## Scene (`STY`)
| Chiave | Nome | Flag | Note |
|---|---|---|---|
| `now` | Com'è ora | `now` | Stato reale. Non si modifica per progetto. |
| `mid` | Transizione | `now, mid` | Copia di `now` con alcuni pezzi nuovi (`st.mid`). |
| `future` | Come sarà | `now, future` | Progetto mid-century. `F=!!st.future` nei costruttori. |
| `japandi` | Japandi | `future, jp` | Come sarà con palette Japandi e lampade washi. |

`setStyle(k)` → `applyStatic()` (muri, colori) → `buildFurniture()` → `buildNow(F)` che piazza tutto. Dopo la costruzione: `hollowAll()` (vani interni), `fabricBumps()`, `contactShadows()`, `mergeStatic()`, `mergeFixed()`, `freezeMeshes(scene)`, `renderer.compile`, `applyRots()` (rotazioni salvate dall'utente) e `FCOL.dirty=true` (collisioni).

Vincoli tipici: pavimento e cucina identici in tutte le scene future (si cambia solo il colore delle pareti e i mobili).

## Render a richiesta
`loop()` disegna solo se serve: `invalidate(n,shadow)` chiede `n` fotogrammi; `camMoved()` confronta le matrici; ombre con `shadowMap.autoUpdate=false` e `shadowDirty`. Animazioni (parti apribili, robot, costruzione) chiamano `invalidate` a ogni passo. DPR adattivo e pannello statistiche con il tasto **P**.

## Stato salvato nel browser (localStorage, sempre in try/catch)
`casa-rot` (rotazioni mobili), `casa-sofa2` (divano scelto per T/F), `casa-dine` (tavolo/sedie), `casa3d.rules` (soglie regole), lista «Lavori» (`TODO`, con fase, scena e costo min/max).
