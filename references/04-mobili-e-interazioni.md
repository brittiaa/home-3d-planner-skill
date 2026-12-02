# 04 · Mobili, parti apribili, vani

## Parti interattive
- `art(o,{type:'hinge'|'slide'|'custom', ax, ang, p:[cardine], v:[spostamento], label, msg:[aperto,chiuso], dur})` rende apribile un sottogruppo (anta, cassetto, forno, lavastoviglie, contenitore letto Maverick con molle a gas).
- `dor(g,w,h,x,y,z,mat,lato,…)` anta con maniglia; `drw(...)` cassetto con vassoio.
- `tagPart(lista,cfg)` parti personalizzate (piano a induzione che si accende, rubinetti con acqua `water()`, schermi `screen(m,'tv'|'pc'|'fry'|'cafe')`).
- Tocco su un mobile → scheda INFO (`showInfo`) con nome, descrizione, prezzo, pulsanti di rotazione (salvata in `casa-rot`) e scelte (divano, tavolo, sedie).

## Vani interni (`hollowAll`)
Le carcasse piene dietro ante/cassetti con etichetta `Anta|Anta scorrevole|Cassetto|Pensile` vengono svuotate: guscio + cornice frontale con fori solo dietro le ante (UV coerenti con la faccia, altrimenti cambia colore), ripiani o barra con abiti se alto, cassetti come vassoi.

## Scelte dell'utente
- Divano (`SOFA`, per T=transizione e F=futuro): attuale, velluto, **Gullvalla IKEA 182×83** (default F), Lulu Nimara con chaise.
- Tavolo (`DINE.t`): **Liam Ø120 Nimara** (default) o Arnaiz Ø120 Sklum; le gambe sono ruotate di 45° (`legRot`) per far entrare le sedie in diagonale.
- Sedie (`DINE.c`): **Ebba** (distanza dal centro 0.59), verde oliva (0.5), attuali (0.45); in diagonale, riposte sotto il piano.

## Pezzi notevoli (vedi catalog.md per tutti)
Cucina `kitchenNow(3.66)` con lavello a incasso reale, induzione, Kenwood, Ninja Crispi; colonna `columnUnit()` con frigo/forno; angolo caffè `coffeeStation()` con De'Longhi Rivelia e bottiglie `bottleR`; letto `maverick()` Deghi 160×190 con contenitore animato; scrivania `deskReal()` sit-stand con monitor curvo e `deskDual()` doppio monitor; sedia `chairErgo()`; robot `robotDock()` Dreame X60.
