# 09 · Pubblicazione come artifact

- La pagina (`dist/home3d.html`) si pubblica come artifact HTML **privato** mentre ci si lavora: contiene la pianta di una casa vera.
- Prima pubblicazione: crea l'artifact (titolo della casa) e annota slug e versione. Poi ogni volta: `get_artifact(slug)` → controlla chi può vederlo (`read`) → `publish_files(slug, base_version=<versione live>, files=[{as:'index.html', path:'dist/home3d.html'}], label=…)`.
- Capability `downloads` per l'export dei report: dichiarala con `declare_capabilities({downloads:true})` **prima** di pubblicare il codice che la usa (per toglierla: prima pubblica, poi dichiara). Nel codice `claude.use('downloads')`; `null` = nascondi i pulsanti di salvataggio e lascia «Copia testo».
- Prova sempre anche da telefono: le schede si compattano sotto i 700 px.
- Fuori da Claude la pagina è un normale HTML statico (serve la rete per three.js da jsDelivr); l'export usa la capability, altrimenti resta la copia negli appunti.
