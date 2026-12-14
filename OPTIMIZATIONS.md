# DevOps och mätningar – G-nivå

## Status och avgränsning

Arbetet utgår från `origin/main` af3dca7, hämtad 2026-12-14. Baseline-mätningen
är redan mergad till main. Baseline-branschen och taggen `v0.1.0-baseline`
ska lämnas oförändrade. Inga ändringar görs i `src/`, `public/` eller HTML-mallen.
Jonatan ansvarar för frontendoptimeringarna. Inga slutmätningar har körts här.

## HTTP-cache och routing – feature/caching

`vite.config.js` ändrar endast filnamnsmallarna till `[name]-[hash]`.
Inställningar för minifiering, CSS och bundling lämnas åt frontendansvarig.
Lokalt bygge producerade `assets/index-B3Yotybx.js` och
`assets/style-BLZ_fVT1.css`; alla filer i `dist/assets` klarade hashkontrollen.
`scripts/check-assets.mjs` stoppar bygget om en fil i denna katalog saknar
hashformatet. Se [byggbevis](reports/devops/build-assets.json).
Filer från `public/`, exempelvis bilder och `js/fikatracker.js`, har fortfarande
fasta namn och får därför inte `immutable` eller ett års cachetid.

`render.yaml` gäller endast `fikabaren-production`, branch `main`, publicering
från `dist`. Rewrite `/*` → `/index.html` behåller React-routingen vid
direktbesök. Cache-reglerna är separata för hashade assets och befintliga
HTML-rutter: `public, max-age=31536000, immutable` för `/assets/*`, `no-cache`
för HTML, version.json och resurser med fasta filnamn. `no-cache` tillåter
lagring men kräver kontroll före återanvändning. Nya frontend-rutter behöver
motsvarande HTML-regel. Lång cache får bara aktiveras samtidigt med hashbygget.

### Faktiskt före/efter

HTTP GET-testet skickade både `Accept-Encoding: gzip` och `br`. Endast
utvalda HTTP-headers sparas; inga cookies eller autentiseringsuppgifter.
Rådata: [http-before.json](reports/devops/http-before.json).

| Kontroll | Publicerad production före | Efter kodändring lokalt | Efter publicering |
|---|---|---|---|
| `/`, `/meny`, `/om-oss` | 200, 404, 404 | Rewrite finns i Render-konfiguration | Ej verifierat; dashboard-åtkomst saknas |
| JavaScript/CSS-filnamn | `/assets/index.js`, `/assets/style.css` utan hash | Hashade filnamn verifierade i `dist` | Ej publicerat |
| HTML/asset Cache-Control | `public, max-age=0, s-maxage=300` | Regler för no-cache respektive ett år immutable | Ej verifierat |
| Komprimering, HTML/JS/CSS | Faktiskt `gzip` respektive `br` vid förhandling | Ingen extra komprimeringslösning införs | Ingen ny mätning behövs före deploy |
| CDN | `server: cloudflare`, faktiska `cf-cache-status: HIT/MISS`; 404 gav BYPASS | Render hanterar CDN | Ingen förbättring påstås |

Baseline gav fortsatt HTTP 200 på alla tre rutter och
`no-store, no-cache, must-revalidate`. Baseline hade också gzip/Brotli och
Cloudflare-headers. CDN-HIT är inte samma sak som webbläsarcache. Inga nya
Lighthouse-resultat eller prestandavinster påstås från dessa HTTP-kontroller.

### Render – manuellt när ändringen är granskad

Ingen Render-integration eller API-nyckel fanns tillgänglig. Att ändra
`render.yaml` ändrar inte automatiskt en manuellt skapad Static Site.

1. Öppna den **befintliga production-tjänsten**, inte baseline och inte New
   Static Site. Kontrollera repo `Joeri8/fikabaren`, branch `main`, typ Static
   Site, Publish Directory `dist` och Node 24 (miljövariabel `NODE_VERSION=24`).
2. Under Redirects/Rewrites: lägg till Source `/*`, Destination `/index.html`,
   Action **Rewrite**. Befintliga filer ska fortfarande serveras normalt.
3. Vid merge/publicering av hashbygget: kopiera header-reglerna från
   `render.yaml` till production Headers. Ta bort gamla breda `/*`-regler för
   både Cache-Control och Pragma så att de inte överlappar asset-regeln.
   Sätt aldrig ett års cache på dagens `/assets/index.js` eller `/images/*`.
4. Använd buildCommand från aktuell `render.yaml`. Om tjänsten redan förvaltas
   via Blueprint: granska sync-diffen, kontrollera att den endast träffar
   production och ta bort gamla header-regler även i dashboarden. Render kan
   bevara tidigare regler som saknas i YAML. Byt inte baseline-konfiguration.
5. Publicera från main först efter granskning. Kör sedan
   `node scripts/check-http.mjs after` och lägg till den faktiska efterrapporten.
   Kontrollera HTTP 200 för de tre sidorna, hashade JS/CSS, rätt Cache-Control
   och gzip/Brotli. Om någon header inte stämmer är ändringen inte verifierad.

## CI/CD och Lighthouse i CI – feature/ci-cd

Branchen bygger på `feature/caching`. `.github/workflows/ci.yml` kör `npm ci`,
fem tester av versionskontrollen, produktionsbygge, hashkontroll och
versionsmarkör på PR och relevanta pushar. Node 24 används. Bygget sparas som
artifact i sju dagar. Inga nya npm-beroenden behövs.

`scripts/write-version.mjs` skapar `dist/version.json` med
`RENDER_GIT_COMMIT` (eller GitHub-SHA/lokal HEAD) och filnamnen från byggd HTML.
Den körs efter Vite, både på Render och i CI. Den ändrar inte frontendkoden.

Efter ett lyckat byggjobb på main väntar Lighthouse-jobbet upp till tio
minuter på exakt samma SHA på production. Både SHA och byggfilerna i verklig
HTML måste matcha. Saknad markör, deployfel eller timeout stoppar mätningen.
Kontrollen upprepas före/efter varje Lighthouse-körning; nätverkslistan måste
innehålla markörens resurser. Ett versionsbyte under körningen stoppar den.
Detta ersätter antagandet att senaste push automatiskt betyder publicerad.

Lighthouse i CI återanvänder `scripts/measure.mjs` genom
`npm run measure -- production --ci`: ett kallt mobilt stickprov på varje
sida, utan axe. Det är trendövervakning, **inte slutmätningen** och ingen
femkörningsjämförelse. Ingen separat LHCI-server, extern rapportuppladdning
eller `@lhci/cli` behövs. Rårapporter, sammanfattning, metadata och fel sparas
som GitHub-artifacts i 90 dagar, även när mätjobbet misslyckas.

Vanliga `npm run measure -- production` behåller fem kalla/varma körningar
och axe. Baseline-inställningarna och de sparade baseline-resultaten ändras
inte. Production kräver nu en giltig publicerad versionsmarkör. Vid manuell
slutmätning: ange `EXPECTED_DEPLOY_SHA` till den granskade publicerade main-SHA:n
och använd samma Edge/verktyg/dator som baseline. Linux/Chrome i Actions har
annan hårdvara/webbläsare och jämförs främst med tidigare Actions-körningar.

### Aktivering efter granskning

1. Merga först caching och sedan CI/CD (ingen merge görs av AI).
2. På production i Render: välj **Auto-Deploy: On Commit** och använd den
   uppdaterade buildCommand-raden från `render.yaml`, inklusive hashkontrollen
   och `write-version.mjs`. Låt branch vara main. Inga deploy-hooks eller
   hemliga API-nycklar behövs. Välj inte After CI Checks Pass med detta workflow:
   ett jobb som väntar på deployment skulle kunna göra att båda väntar på varandra.
3. Granska Render Deploys och kontrollera att publicerad commit-SHA stämmer
   med `/version.json` samt att routing och headers fungerar.
4. Först när Jonatans optimeringar är mergade **och publicerade**: GitHub repo
   Settings → Secrets and variables → Actions → Variables: skapa
   `PRODUCTION_MEASUREMENTS_ENABLED` med värdet `true`. Fram tills dess hoppas
   Lighthouse-jobbet över. En ny main-push kan sedan köra det automatiskt;
   monitoring-branchen ger även manuell start.

Lokal verifiering: `npm run build`, hashkontroll och
`node --test --test-isolation=none scripts/devops.test.mjs` lyckades.
Samtliga fem tester passerade (rätt SHA, fel SHA, olika HTML-resurser, saknad
markör och HTML i stället för JSON). `actionlint` 1.7.12 godkände workflow-filen.
Full kedja Render → publicerad SHA → Lighthouse är ännu inte verifierad i drift.
En faktisk kontroll av dagens production stoppades som avsett eftersom
versionsmarkören saknas; se [deployment-before.json](reports/devops/deployment-before.json).
Den kontrollen startade ingen Lighthouse-mätning.

## Begrepp

- **Bundling:** samlar importerad JavaScript/CSS till byggfiler som webbläsaren
  kan ladda. Färre filer kan minska requests; uppdelning kan undvika onödig kod.
- **Minifiering:** tar bort överflödiga tecken och förenklar byggkod. Det är en
  frontendändring och har inte aktiverats i detta DevOps-arbete.
- **Komprimering:** gzip/Brotli minskar bytes under överföringen. Webbläsaren
  packar upp innehållet. Render levererade redan båda i det faktiska testet.
- **HTTP-cache:** sparar resurser mellan besök. Hashade filnamn ändras när
  innehållet ändras och kan därför ha lång cachetid; HTML ska återvalideras.
- **CDN:** serverar innehåll från nätverkets kantservrar. Cache i CDN och
  webbläsare är olika lager. CDN-headers visar enskilda svar, inte global hitgrad.

## AI-användning

Verktyg: OpenAI Codex i denna arbetsyta, 2026-12-14. AI användes för att granska
routing och befintligt mätskript, skriva DevOps-konfiguration, dokumentation
och kontrollskript samt köra bygg- och HTTP-kontroller. Instruktionen var att
välja enklast möjliga fungerande lösning för G, bevara frontend/baseline/taggar,
inte hitta på mätvärden och inte köra slutmätningar före frontendens publicering.
Genererade ändringar ska granskas av studenten före merge. Faktiska resultat
länkas ovan; ej körda deployment-/workflow-steg anges uttryckligen som ej
verifierade. Fullständig separat uppgiftsmall för AI-redovisning finns inte i
repot; denna redovisning behöver kompletteras om läraren har fler formkrav.

## Referenser

- [Render Static Sites](https://render.com/docs/static-sites): CDN och komprimering.
- [Render routing](https://render.com/docs/redirects-rewrites): SPA-rewrite.
- [Render headers](https://render.com/docs/static-site-headers): header-regler.
- [Render Blueprint](https://render.com/docs/blueprint-spec): YAML och bevarande av gamla regler.
- [HTTP-cache](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching): no-cache och versionering.
- [GitHub artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data): sparad körhistorik.
- [Render deploys](https://render.com/docs/deploys): automatisk publicering och CI-lägen.
