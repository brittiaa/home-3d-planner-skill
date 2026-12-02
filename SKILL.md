---
name: home-3d-planner
description: Build and evolve a walkable 3D model of a real apartment (three.js, single HTML page) from its floor plan and product photos, with scenes (as-is, transition, project, style variants), interior-design rules with advice and export, measuring tool, robot vacuum and collision-aware walk mode. Use it to model a home, try furniture, check clearances and compare styles.
---

# Home 3D Planner

Metodo completo e motore pronto per costruire il modello 3D navigabile di una casa reale e farlo evolvere: muri e aperture dalla pianta, mobili ricostruiti dalle foto dei prodotti, più scene di progetto, regole d'arredo con consigli, metro, export dei report, robot aspirapolvere e camminata con collisioni.
Il repository contiene un **appartamento di esempio inventato**: si parte da lì e si sostituisce con la propria casa.

## Cosa c'è

| Percorso | Contenuto |
|---|---|
| `src/home3d.src.html` | Motore + esempio (HTML, CSS, JS; three.js r147 da CDN). `__PLAN__` riceve la pianta, facoltativa. |
| `scripts/build.py` | Produce `dist/home3d.html` e controlla la sintassi con `node --check`. |
| `scripts/check_all.sh` | Build + simulazione headless delle 4 scene + report regole + test collisioni. |
| `scripts/plan_to_b64.py` | Converte la propria pianta (png/jpg) in `src/plan.b64`. |
| `scripts/catalog.py`, `scripts/function_index.py` | Rigenerano `references/catalog.md` e `references/function-index.md`. |
| `sim/` | three.js finto per Node: costruisce le scene senza WebGL, stampa ingombri, regole, collisioni; `draw.py` disegna la pianta dall'alto. |
| `references/` | Il metodo, un tema per file. |

## Flusso di lavoro

1. **Raccogli i dati:** pianta con una quota nota (per la scala), misure dei muri e delle aperture, foto della casa, link ai prodotti. Chiedi cosa non si può cambiare (pavimento, cucina, impianti) e quali scene servono.
2. **Pianta → muri e stanze** (`references/02-pianta-e-muri.md`): calibra la scala `K` e l'origine, poi `ROOMS` e `wall()` con porte e finestre. Controlla subito in camminata e con Metro → Distanza.
3. **Mobili** (`03` e `04`): un costruttore per ogni pezzo, misure dalla scheda prodotto, forme dalla foto; posiziona in `buildNow(F)` per ogni scena.
4. **Controlla** con Metro → Regole (`05`) e con la camminata; correggi quello che è rosso o spiega perché resta così.
5. **Modifiche testuali sicure:** sostituzioni esatte con conteggio verificato (`assert s.count(a)==1`). Mai `sed` con regex su codice minificato. Salva una copia prima delle modifiche grosse.
6. **Build e prova:** `bash scripts/check_all.sh`: niente `SHOWERR`, `items N` per ogni scena, nessuna eccezione nelle regole.
7. **Pubblica** (`09`): pagina privata finché ci si lavora; dichiara la capability `downloads` prima di pubblicare l'export.
8. **Rispondi** breve: cosa è cambiato, i numeri che contano, cosa resta da decidere. Se non puoi vedere il WebGL dillo e chiedi un controllo visivo o l'export del report regole.

## Riferimenti

- `references/01-architettura.md` – struttura del file, coordinate (pianta → metri, ala ruotata), scene `STY`, render a richiesta.
- `references/02-pianta-e-muri.md` – stanze, muri, aperture, porte (`wall`, `mkSwing`), battiscopa, anti z-fighting, pianta di esempio.
- `references/03-modellare-dalle-foto.md` – dalla foto prodotto alla geometria: misure, profili estrusi, superellissoidi, torniti, deformazioni per vertice; materiali.
- `references/04-mobili-e-interazioni.md` – costruttori, parti apribili, vani interni, scelte (divano, tavolo, sedie), pezzi notevoli.
- `references/05-regole-arredo.md` – motore delle regole e tabella completa con ID, soglie, fonti e consigli.
- `references/06-strumenti.md` – Metro, regole interattive, export, robot, camminata con collisioni, Costruisci.
- `references/07-prestazioni.md` – merge statico, colori per vertice, ombre manuali, DPR adattivo.
- `references/08-verifica-headless.md` – uso di `sim/` e i suoi limiti noti.
- `references/09-pubblicazione.md` – pagina come artifact, versioni, capability `downloads`.
- `references/10-lezioni.md` – cosa ha funzionato e cosa no nelle iterazioni con chi abita la casa.
- `references/guida-stili.md` – principi e palette mid-century e Japandi.
- `references/catalog.md`, `references/function-index.md` – generati dal sorgente.

## Regole d'oro

- Le misure vengono dai link e dalle foto che dà chi abita la casa: chiedi il link, leggi la scheda, ricava le proporzioni dalla foto. Mai un modello "simile".
- Ogni pezzo nuovo si verifica con le regole e con la camminata: ingombri, porte che si aprono, passaggi ≥ 60 cm.
- Superfici complanari = z-fighting: sfasa (`zj()`), sporgi gli stipiti nel vano, sfalsa i pavimenti.
- Il mock gonfia i box di `ExtrudeGeometry` e dei cilindri parziali: se un numero non torna, rifai il conto a mano sulle coordinate prima di spostare un mobile.
- I bounding box di oggetti tondi ruotati gonfiano gli ingombri (√2): ruota le parti interne, non il gruppo.
- La scena «Com'è ora» descrive la realtà; le proposte vanno nelle scene di progetto.
