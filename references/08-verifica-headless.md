# 08 · Verifica senza WebGL

La sandbox non ha WebGL e il browser integrato può non essere loggato su claude.ai: si verifica con un three.js finto.

| File | Uso |
|---|---|
| `sim/mock2.js <html> <scena>` | costruisce la scena con matematica vera delle matrici; stampa `items N`; scrive `fp_<scena>.json` (ingombri). `SHOWERR` = errore della pagina. |
| `sim/mock4.js` | come mock2 + esegue le Regole, stampa ogni riga (`ok/warn/bad… ID voce = valore | consiglio | testo`), prova `passFocus`, CSV e Markdown. |
| `sim/mock5.js` | come mock4 + collisioni: numero di box, partenza della camminata non incastrata, tempo di 2000 `collide`. |
| `sim/dump.js` + `sim/zf.py` | elenco facce → facce complanari sovrapposte (z-fighting). |
| `sim/draw.py <scena>` | disegna gli ingombri sopra la pianta (`top_<scena>.png`). |
| `sim/audit.js`, `sim/robotest.js` | controlli vari, griglia robot. |

**Limiti noti del mock** (non "correggere" la casa per questi):
- `ExtrudeGeometry` ha box sbagliati (braccioli Gullvalla gonfiano il divano a 254 cm invece di ~184).
- `CylinderGeometry` parziali (monitor curvo della sit-stand) diventano cilindri pieni: la scrivania sembra profonda 2 m.
- Le misure x/z dei box semplici sono invece affidabili: i report esportati dal browser vero hanno coinciso col mock (57, 82, 84, 119 cm…).

Quando il mock e la realtà possono divergere, chiedi all'utente l'export Markdown del report regole dalla scena giusta.

Ogni API three.js nuova usata nel sorgente va aggiunta come stub nel mock (è già successo per Path, TubeGeometry, Ring/Circle/Lathe, MeshPhysical, clone, getPixelRatio, setFromMatrixPosition, getWorldPosition, querySelectorAll…).
