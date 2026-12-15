# Changelog

## Unreleased

### Slutmätning – 2026-12-14

- Senaste main och publicerad production verifierade som
  `4285a93de721ba64b792e945e05fab3e422c3120`; alla optimeringsbrancher ingår.
- Befintligt mätskript kördes för fem kalla och fem varma mätningar per sida
  på tre produktionssidor samt tre axe-kontroller. Giltiga baseline-rapporter
  återanvändes med samma mobilprofil, verktygs-/webbläsarversioner och dator.
- Kalla Performance-medianer: 67 → 86 på `/`, 76 → 86 på `/meny`, 67 → 82 på
  `/om-oss`. Startsidan klarar inte +20 eller 90: förbättringen är +19 poäng.
- LCP och överförda byte minskade minst 30 % på alla tre sidor. Accessibility
  blev 100 på samtliga sidor och axe hittade 0 regelbrott. Två hero-texter på
  startsidan behöver fortfarande manuell kontrastbedömning (`incomplete`).
- Kall/varm cache verifierades mot nätverksloggar. CLS-regression till cirka
  0,226 på menyn och Om oss redovisas; inga extra frontendändringar gjordes.
- Rådata sparade under `reports/production/2026-12-14T14-26-26.710Z/` och
  full jämförelse, målkontroll och metod i [reports/final](reports/final/README.md).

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
- Slutmätningen är genomförd och rätt publicerad SHA verifierad. Granska det
  missade Performance-målet, undersök CLS-regressionen och gör den manuella
  kontrastbedömningen innan full måluppfyllelse kan påstås.
- Minsta föreslagna Performance-åtgärd är preload av startsidans hero-bild.
  Ingen ändring är gjord och ingen förbättring utlovas utan ny mätserie.
- Skapa sluttagg först efter granskning. Inga befintliga taggar ändras.
