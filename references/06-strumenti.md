# 06 · Strumenti dell'interfaccia

- **Barra:** Stile (scene), Dall'alto, Cammina, Sera/Giorno, Lavori (checklist), Costruisci (animazione muri → fissi → mobili), Metro. «Tour» e «Misure» sono nascosti su richiesta.
- **Metro:** Distanza (due tocchi), Mobile (ingombro L×P×H), Regole (vedi 05). Etichette HTML proiettate (`mLabel`, `meterStep`).
- **Regole interattive:** filtri (tutte / ✕ / ! / ✓), tocco su una voce → la camera vola sul punto (`passFocus`, tween 650 ms, rispetta reduced-motion) e disegna la misura colorata con etichetta; ⚙ Soglie; ⤓ Esporta.
- **Export** (capability `downloads` dell'artifact; senza capability resta «Copia testo»): CSV (Excel, `;`, BOM), Report HTML stampabile (→ PDF dal browser), Markdown, JSON, Salva/Importa soglie. `rDownload` gestisce `declined`, `rate_limited`, `host_unavailable`.
- **Robot Dreame** (altezza 8,9 cm, Ø35): griglia `roboGrid`, A* + percorso a serpentina (`roboPlan`), giro automatico, guida manuale con joystick, viste da dietro / prima persona dal basso / dall'alto; su mobile scheda compatta in alto.
- **Camminata** (`walkStep` + `collide`): raggio 24 cm; collide con muri, porte chiuse (`blocks`) e **mobili** (`FCOL`: box orientati per mesh, griglia hash 0,5 m, ricalcolati quando cambia scena, divano/tavolo o si ruota un mobile). Si scavalca sotto 12 cm, si passa sotto sopra 1,5 m, steli <3 cm ignorati, ante/cassetti/robot esclusi.
- **INFO card:** tocco su un mobile; rotazione a passi di 45° salvata.
