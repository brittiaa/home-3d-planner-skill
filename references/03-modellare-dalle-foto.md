# 03 · Dalla foto al modello

Metodo usato per ogni pezzo reale (Gullvalla, Lulu, Maverick, Ebba, Liam, Arnaiz, Rivelia, Kenwood, Ninja, sedia ergonomica, Dreame…).

1. **Fonte:** link alla scheda prodotto (misure ufficiali L×P×H, altezza seduta, materiali). Se c'è solo la foto, chiedi il link o le misure. Le misure vanno nel commento del costruttore e nella voce `INFO`.
2. **Scala dalla foto:** prendi una misura nota (altezza totale) e ricava m/px; misura in px altezze e sporgenze (es. Ebba: fascia 55→78 cm dietro, 58→67 davanti; seduta 49; gambe ad A con piede anteriore 11 cm più avanti dell'attacco).
3. **Scegli il primitivo giusto:**
   - `B(g,w,h,d,mat,x,y,z,r)` scatola con spigoli arrotondati (y = base);
   - `C(g,rTop,rBot,h,mat,x,y,z,seg)` cilindro/tronco (y = base);
   - `P(g,w,h,d,mat,x,y,z,e1,e2)` superellissoide "imbottito" per cuscini e sedute;
   - `sideProf(g,cmd,larghezza,mat,x,bevel)` profilo laterale estruso (comandi `m l q b` con z = avanti, y = alto): è il modo per prendere **le curve vere** di braccioli, schienali, testate;
   - `LatheGeometry` per oggetti torniti (sanitari, lavabi, bottiglie);
   - `ExtrudeGeometry` di una `Shape` + **deformazione per vertice** dopo l'estrusione per forme che cambiano altezza lungo il percorso (fascia Ebba: altezza funzione del punto lungo la U, con reclinazione);
   - `rod(g,a,b,r0,r1,mat)` aste tra due punti (gambe inclinate), `bentLeg(...)` gambe a gomito.
4. **Proporzioni prima dei dettagli:** silhouette laterale e frontale, poi spessori, poi cuciture e piedini.
5. **Controlla** nel modello con Metro → Mobile (larghezza × profondità × altezza) e confronta con la scheda.

## Materiali
- `std(colore, roughness, metalness, extra)` MeshStandard; `W1m(m)` marca un materiale "legno con venatura" (UV per faccia con `boxUV`).
- Texture procedurali su canvas: `woodGrain`, `fabricTex`, `parquet`, `marble2`, `tiles`, `plasterTex`, `graniteTex2`, `labelTex` (etichette bottiglie).
- `fabricBumps()` aggiunge rilievo: trama tessuti 0.07, legno dalla sua mappa 0.03 (pavimento 0.025), rumore fine 0.008 sui materiali lisci, muri 0.02. (Valori ridotti dopo che l'utente ha visto troppo contrasto.)
- Vetri: `glassM(colore, opacità, extra)` = MeshPhysical con clearcoat, `userData.glass`.
- Ombre di contatto: piani con alphaMap (`userData.cs`) sotto i mobili.
- Rovere affumicato: `smokeOak()`.

## Errori già fatti
- Divano Belmina modellato "simile" invece che dalla foto → rifatto, poi eliminato.
- Ebba rifatta tre volte: seduta a D, fascia che si assottiglia, poi dalla foto prodotto (gambe ad A, fascia staccata dalla seduta).
- Tessuti troppo realistici rispetto al resto → alzato il realismo degli altri materiali, poi abbassato il contrasto.
