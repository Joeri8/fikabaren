# Verifierade GitHub Actions-körningar

Dokumenterat 2026-12-14. Källa: användaren har kontrollerat körningarna och
artifacts i GitHub Actions och redovisat följande resultat i chatten. Agenten
har inte läst autentiserad Actions-status, laddat ned artifacts eller startat
nya körningar. Repository-variabeln `PRODUCTION_MEASUREMENTS_ENABLED` är enligt
användaren satt till `true`.

## Rapporterat utfall

| Workflow och körning | Jobb | Resultat | Jobbtid | Artifact-storlek | Konfigurerad lagringstid |
|---|---|---|---|---|---|
| CI #13, försök 2 | Build | Lyckades | 17 sekunder | Build: 861 KB | 7 dagar |
| CI #13, försök 2 | Lighthouse | Lyckades | 45 sekunder | Lighthouse: 458 KB | 90 dagar |
| Production monitoring #1 | Availability | Lyckades | 9 sekunder | Uptime: 544 bytes | 90 dagar |
| Production monitoring #1 | Lighthouse | Lyckades | 50 sekunder | Performance: 460 KB | 90 dagar |

CI #13 hör till körningen efter merge av PR #10 till main. Senaste hämtade
main vid denna dokumentationsuppdatering är af90f00 (PR #11, tillgänglighet).
Resultaten ovan ska inte läsas som verifiering av nya körningar eller
deployment efter PR #11. Körningarnas interna run-ID, monitoringens commit-SHA,
exakta körtider på dygnet och artifact-innehåll har inte tillhandahållits.
Ingen sådan information har antagits eller hittats på.

Jobbtiderna avser GitHub-jobb, inte LCP eller TTFB. Artifact-storlekarna avser
sparade rapport-/byggarkiv, inte webbplatsens överförda datamängd. Inga nya
Lighthouse-poäng, medianvärden eller tillgänglighetsresultat redovisas här.
Lighthouse använder `--ci`, alltså ett kallt stickprov per sida utan axe;
detta är inte femkörnings-slutmätningen.

## Schema och villkor – kontrollerat i workflow-filerna på main

| Workflow | Trigger | Villkor |
|---|---|---|
| Build and published Lighthouse | Push på main | Build först; Lighthouse kräver lyckad Build och `PRODUCTION_MEASUREMENTS_ENABLED=true` |
| Production monitoring, HTTP | `17 */6 * * *` | Var sjätte timme: 00:17, 06:17, 12:17 och 18:17 UTC |
| Production monitoring, HTTP + Lighthouse | `37 7 * * 1` | Måndag 07:37 UTC; Lighthouse kräver lyckad Availability, main och samma variabel |
| Production monitoring, manuell | `workflow_dispatch` | Välj main; kryssrutan Lighthouse måste vara vald för prestandaprovet, annars körs endast HTTP |

I december motsvarar schemat 01:17, 07:17, 13:17 och 19:17 svensk tid samt
måndag 08:37. Cron använder UTC året runt; svensk sommartid är UTC+2.
Monitoring startas inte av push/merge. Schemalagda körningar sker på default
branch och kan försenas hos GitHub. De lyckade körningarna visar att jobben
fungerade vid dessa tillfällen; framtida cron-start har inte verifierats här.

Inga nya secrets krävs. `EXPECTED_DEPLOY_SHA` sätts av workflow från
`github.sha`; publicerad SHA och HTML-resurser kontrolleras före Lighthouse.

## Historik och lagring

Kontrollerat mot `.github/workflows/ci.yml`, `monitoring.yml` och `.gitignore`:

- Build-artifact innehåller `dist/` och har `retention-days: 7`.
- CI:s Lighthouse-artifact innehåller `reports/production/` och
  `reports/deployments/` och har `retention-days: 90`.
- Monitoringens uptime-artifact innehåller `reports/monitoring/` och har
  `retention-days: 90`. Namnet innehåller run-ID och försöksnummer.
- Monitoringens performance-artifact innehåller `reports/production/` och
  `reports/deployments/` och har `retention-days: 90`. Namnet innehåller SHA,
  run-ID och försöksnummer.
- Uptime-JSON har tidsstämpel, status per route, svarstider och publicerad
  version när den är tillgänglig. Performance-rapporter har individuella
  Lighthouse-resultat, sammanfattning och metadata. Historiken består av
  artifacts från de separata körningarna, inte av en växande databasfil.
- Upload-stegen för Lighthouse och monitoring använder `if: always()` så att
  befintliga felrapporter också kan sparas vid misslyckade jobb. Build-upload
  följer däremot efter lyckat bygge. Om en körning avbryts innan filer skapats
  kan det saknas rapporter att ladda upp.
- `reports/monitoring/` och `reports/deployments/` ignoreras av Git. De är
  tillfälliga runner-filer; historiken bevaras via artifacts, utan automatiska
  commits. Före-/efterrapporter i `reports/devops/` är separat dokumentation.
- Artifacts nås under respektive Actions-körning i GitHub. Ladda ned och
  arkivera viktiga rapporter före utgångsdatum om de behövs längre. GitHub/
  organisationens lagringspolicy kan begränsa retention, och manuellt raderade
  artifacts eller körningar ska inte betraktas som permanent historik.

Lagringstiderna ovan är verifierade konfigurationsvärden. Faktiska
utgångsdatum och innehållet i de rapporterade artifacts har inte kontrollerats
via API eller nedladdning i detta steg.
