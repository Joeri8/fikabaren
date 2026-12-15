# Changelog

## Unreleased

### Definitiva slutmätningar efter PR #13 – 2026-12-15

- [Screenshots före/efter](reports/screenshots/README.md) för Performance och
  Accessibility på tre sidor och två cachelägen, med HTML-rapporter, historiska
  sidbilder och spårbar källförteckning. Befintliga mätdata återanvändes.

- Kompletterat med [granskningsunderlag](reports/final-pr13/manual-review/README.md):
  beräknad kontrast mot renderad bakgrund, knappens tillgängliga namn och
  skärmbilder i mobil-/skrivbordsvy. Användaren har manuellt verifierat
  läsbarheten i datorvy, fokusmarkeringen och stängning med Enter och
  mellanslag. Mobilvyn är inte manuellt granskad; automatiserat underlag används.

- Verifierad production a53a4b9; fem kalla och fem varma Lighthouse-mätningar
  på `/`, `/meny`, `/om-oss` samt axe på samtliga tre sidor med samma mätprofil
  och verktyg som baseline. Baseline återanvänds oförändrad.
- Kall Performance: 88, 97, 93. Startsidan förbättras från 67 med 21 poäng.
  Kall CLS-median: cirka 0,000490, 0, 0; gårdagens stora CLS-regression är borta.
- [Ny slutrapport](reports/final-pr13/README.md) med samtliga jämförelsevärden,
  resultatmål, PR #13, axe och avgränsning av Jonatans manuella kontrastgranskning.
  Användarens manuella bekräftelse finns i granskningsunderlaget; separat
  granskning av Jonatan tillskrivs inga verifierade godkännanden.
- Gårdagens rapport och mätdata från `docs/final-results` bevaras oförändrade;
  nya data sparas separat. Äldre punkter nedan om väntande slutmätning är historiska.
- Testarbetet avslutat på användarens begäran. Samtliga screenshots och
  slutresultat inkluderas i dokumentations-PR. Inga nya tester, mätningar,
  optimeringar eller frontendändringar görs. Baseline är oförändrad;
  merge och sluttagg återstår efter granskning.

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
- Slutmätningarna är genomförda på verifierad production a53a4b9 och
  jämförelsen samt samtliga screenshots är dokumenterade. Testarbetet är
  avslutat; inga fler tester eller mätningar ingår i färdigställandet.
- Mobilvyn är inte manuellt granskad. Detta redovisas som avgränsning med
  befintligt automatiserat underlag och innebär inget manuellt godkännande.
- Skapa sluttagg först efter granskning. Inga befintliga taggar ändras.
