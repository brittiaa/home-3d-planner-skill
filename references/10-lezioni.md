# 10 · Lezioni dalle iterazioni

Cosa è servito davvero lavorando con chi abita la casa, richiesta dopo richiesta.

## Come lavorare
- Ogni richiesta è piccola e visiva ("questa porta entra nel muro", "il letto più avanti di 20 cm"): fai la modifica, ricostruisci, pubblica, dai i numeri che contano (cm, gradi, prima/dopo).
- Quando una foto arriva senza testo, chiedi cosa prenderne (forma del pezzo, posizione, materiale, tappeto…) con una domanda a scelta multipla.
- Se una scelta ha un compromesso (tappeto lontano dal muro vs TV centrata), applica la soluzione migliore secondo le regole e spiega il compromesso in una riga, offrendo l'alternativa.
- "Aggiusta quello che c'è da aggiustare" = esegui il report regole sulla scena di progetto, correggi i rossi che dipendono dai mobili, lascia come note quelli legati a elementi fissi.
- L'export Markdown del report dal browser vero è la prova più affidabile: chiedilo quando il mock può sbagliare.

## Errori già fatti (da non ripetere)
- Modellare un divano "simile" invece che dalla foto: rifatto tre volte, poi eliminato.
- Correggere un problema che era solo del mock (ingombri gonfiati di estrusioni e cilindri parziali).
- Contare le sedie come ostacoli nei passaggi: si spostano.
- Contare le soglie delle porte come strettoie: una porta è sempre sotto i 90 cm.
- Elementi ripetuti nei report perché registri globali (TV, schermi) non venivano svuotati a ogni ricostruzione.
- Gruppi annidati con lo stesso costruttore contati più volte (`byFn` deve tenere solo il più esterno).
- Altezza del materasso presa dai cuscini; altezza del tavolo presa dagli oggetti sopra: usa la superficie orizzontale più grande.
- Ruotare un tavolo tondo intero: il bounding box ruotato gonfia l'ingombro. Ruota le gambe, non il piano.
- Sedie in diagonale proprio dove il tavolo ha le gambe: ruota le gambe di 45°.
- Fasce colorate e contrasti troppo forti dopo aver aggiunto il rilievo ai materiali: valori di bump bassi (vedi 03).
- Cornici degli armadi sparite o di colore diverso dopo aver svuotato i vani: UV del guscio coerenti con la faccia.

## Scene
- «Com'è ora» = realtà (dalle foto della casa); «Transizione» = prima fase di lavori e acquisti; «Come sarà» = progetto; varianti di stile (Japandi) ereditano dal progetto cambiando palette e lampade.
- Le richieste "anche in intermedio" vanno applicate esplicitamente alla Transizione.
