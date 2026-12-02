# 05 · Regole d'arredo

Scheda **Metro → Regole** (`passStart`). Valuta, consiglia, mostra nella casa, esporta.

## Motore
1. `roboGrid(skip,{human:true,top:1.4})`: griglia 5 cm su tutte le stanze (tranne il balcone). Categorie: 1 libero, 2 muro, 3 ingombro, 4 basso, 5 ci si passa sotto. Mobili rasterizzati dai loro box (anche `userData.subBoxes` dei mesh fusi), esclusi tappeti/oggetti sotto 3 cm.
2. **Trasformata di distanza** (`dT`, 8 vicini) → larghezza di passaggio = 2 × distanza; il pavimento viene colorato: verde ≥90, giallo 60–90, arancio 45–60, rosso <45.
3. `edge(mobile,asse,verso,griglia,best,assiDa)`: dal bordo del mobile, 5 raggi lungo l'asse fino al primo ostacolo; mediana (o massimo con `best`) → valore, chi blocca (`PASS.who`) e segmento da disegnare.
4. **Percorso più largo** tra porte della stessa stanza (bucket queue sul massimo collo di bottiglia), con sedie escluse (si spostano) e soglie delle porte mascherate (45 cm), poi risale il percorso per trovare la strettoia e chi la crea (`pinch`).
5. Archi delle porte: ruota l'anta a passi di 2° finché tocca un mobile.

## Regole (ID · min = errore sotto · ideale = avviso sotto · max = avviso sopra)
| ID | Cosa | Min | Ideale | Max | Fonte |
|---|---|---|---|---|---|
| CIRC-01 | Passaggio più largo tra le porte di una stanza | 60 | 90 | | planhaus (Lifetime Homes, Karlen) |
| SEAT-01 | Divano → tavolino | 30 | 35 | 50 | planhaus (NKBA, Panero & Zelnik) |
| PROP-02 | Tavolino / larghezza divano | 40% | 55% | 75% | regola dei 2/3 |
| TV-01 | Distanza TV / diagonale | 1.0 | 1.2 | 2.5 | RTINGS/THX |
| TV-02 | Angolo schermo–finestra (riflessi) | 35° | 60° | | buona pratica |
| TV-03 | Altezza centro schermo | 85 | 95 | 115 | Houzz (100–110) |
| KIT-01 | Corsia davanti ai piani | 91 | 107 | | NKBA |
| KIT-02 | Lati del triangolo frigo–lavello–fuochi | 120 | | 270 | NKBA (4–9 ft) |
| KIT-02T | Totale triangolo | 360 | | 790 | NKBA (≤26 ft) |
| KIT-03 | Appoggio sui due lati del lavello (lato corto) | 30 | 45 | | NKBA (24"+18") |
| KIT-04 | Appoggio sui due lati dei fuochi | 30 | 40 | | NKBA (12"+15") |
| KIT-05 | Piano d'appoggio entro 120 cm dal frigo (anche mobili a 70–105 cm) | | | 120 | NKBA |
| KIT-06 | Lavastoviglie dal lavello | | | 91 | NKBA |
| KIT-07 | Piano di preparazione continuo accanto al lavello | 60 | 91 | | NKBA |
| KIT-08 | Piccoli elettrodomestici nella zona lavello–fuochi | | | 0 | buona pratica |
| DIN-01 | Bordo tavolo → ostacolo (sedie escluse) | 75 | 90 | | planhaus (122 se passaggio) |
| LIGHT-01 | Fondo lampada sopra il piano del tavolo | 76 | 76 | 91 | NKBA |
| BED-01 | Lato del letto usato (appoggiato <15 cm = non applicabile) | 60 | 75–91 | | Panero & Zelnik |
| BED-02 | Piedi del letto | 60 | 90 | | Panero & Zelnik |
| CLOS-01 | Davanti all'armadio | 60 | 75 | | interior-design-expert |
| DESK-01 | Area sedia scrivania (sedia esclusa) | 75 | 90 | | interior-design-expert |
| DESK-02 | Porta nel campo visivo (angolo) | | | 100° | feng shui, posizione di comando |
| DOOR-01 | Apertura libera dell'anta | 70° | 85° | | planhaus DOOR-01 |
| WIN-01 | Spazio davanti a finestre/porte-finestre (mobili <95 cm esclusi per le finestre) | 60 | 75 | | planhaus WIN-01 |
| RUG-01 | Pavimento libero tra tappeto e muro | 20 | 30 | 90 | Emily Henderson |
| RUG-02 | Tappeto da pranzo oltre il tavolo | 50 | 60 | | Emily Henderson |
| RUG-03 | Tappeto più largo del divano, per lato | 0 | 15 | | Houzz (15–25 cm) |
| RUG-04 | Tappeto oltre i lati del letto da cui si scende | 30 | 45 | | Havenly (~60) |
| RUG-05 | Gambe anteriori del divano sul tappeto | 5 | 10 | | buona pratica |
| ART-01 | Centro dei quadri | 130 | 140 | 160 | Houzz (145), 57–60" |
| ART-02 | Quadri sopra il divano / larghezza divano | 50% | 60% | 80% | regola dei 2/3 |
| NIGHT-01 | Comodino rispetto al materasso (±) | | | 13 | Emily Henderson (±5") |
| KIT-09 | Nota: la cucina non si cambia | info | | | |

Ogni riga produce: valore, esito (ok / migliorabile / da sistemare / appoggiato / nota), testo della regola, **consiglio** concreto (quanto spostare, che misura comprare) e la posizione (`seg` o `at`) per centrarla nella casa.

## Fonti delle skill consultate
- planhaus `scripts/rules/clearances.yaml` (21 regole con min/ideal e fonti) – https://github.com/pepuscz/planhaus
- interior-design-expert + references/space-planning.md – https://github.com/curiositech/some_claude_skills
- spatial-layout-guide (revfactory harness), furniture-arrangement, apply-feng-shui-principles
- Articolo MeltFlex «Claude skills for interior design» (lista e prova delle skill)
- NKBA Kitchen Planning Guidelines; Houzz, Havenly, Emily Henderson, Apartment Therapy per tappeti/quadri/comodini.

## Soglie modificabili
`RDEF` raccoglie i default al primo `add()`; `ROVR` (localStorage `casa3d.rules`) sovrascrive min/ideale/max o spegne la regola; ⚙ Soglie le modifica e ricalcola (`passRerun`). Esporta/Importa soglie in JSON.
