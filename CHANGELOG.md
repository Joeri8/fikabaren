# Changelog

## Unreleased

### Tillagt

- Automatiserade Lighthouse-/axe-baselinemätningar och rårapporter (redan i main).
- Kontrollskript för HTTP-headers och hashade byggresurser.
- Dokumentation av DevOps-ändringar, verifiering och AI-användning i OPTIMIZATIONS.md.
- GitHub Actions för installation, bygge och publicerad Lighthouse med befintligt mätskript.
- Commit-/resursmarkör som stoppar mätning av fel publicerad version.
- Separat CI-läge för enstaka stickprov; vanliga femkörningsmätningar behålls.
- Schemalagd production-monitorering med HTTP-kontroller var sjätte timme,
  veckovis Lighthouse efter aktivering och 90 dagars artifact-historik.
- Tester av saknad/fel publicerad version och felaktiga HTTP-svar.

### Ändrat

- Production-konfiguration för SPA-rewrite och cache, med lång cache enbart
  för hashade assets. Vites filnamnsmallar använder innehållshash.

### Verifierat

- Publicerad routing, cache-headers, gzip/Brotli, Cloudflare HIT och SHA för
  deployment a79a744 dokumenterade i HTTP-/deployment-efterrapporterna.
- Användaren har verifierat lyckad Build och Lighthouse i CI #13, försök 2,
  samt Availability och Lighthouse i Production monitoring #1 med artifacts.
- Repository-variabeln `PRODUCTION_MEASUREMENTS_ENABLED=true` är aktiverad
  enligt användaren. Schema och konfigurerad lagringstid har kontrollerats:
  Build 7 dagar, Lighthouse-/monitoringrapporter 90 dagar.
- Jobbtider, artifact-storlekar, källavgränsning och hur historiken bevaras
  dokumenteras i [actions-verification.md](reports/devops/actions-verification.md).

### Kvar före slutversion

- Granska dokumentationsuppdateringen och kontrollera kommande schemalagda
  monitoringkörningar samt arkivera viktiga artifacts innan de löper ut.
- Kontrollera att alla avsedda frontendoptimeringar är publicerade och att
  rätt SHA används före slutmätningen. Inga slutresultat för senaste main
  påstås utifrån de tidigare redovisade Actions-körningarna.
- Kör slutmätning med befintligt mätskript och dokumentera jämförelsen.
- Skapa sluttagg först efter granskning. Inga befintliga taggar ändras.
