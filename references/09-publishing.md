# 09 · Publishing as an artifact

- The page (`dist/home3d.html`) is published as a **private** HTML artifact while you work on it: with a real home it contains a real floor plan.
- First publish: create the artifact (title of the home) and note slug and version. Then each time: `get_artifact(slug)` → check who can see it (`read`) → `publish_files(slug, base_version=<live version>, files=[{as:'index.html', path:'dist/home3d.html'}], label=…)`.
- `downloads` capability for exporting reports: declare it with `declare_capabilities({downloads:true})` **before** publishing the code that uses it (to remove it: publish first, then declare). In code `claude.use('downloads')`; `null` = hide the save buttons and keep «Copy text».
- Always test on a phone too: cards compact below 700 px.
- Outside Claude the page is plain static HTML (three.js needs network access to jsDelivr); export uses the capability, otherwise copy to clipboard remains.
