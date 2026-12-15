# DevOps och mätningar – G-nivå

## Slutmätning 2026-12-14 – production 4285a93

Samtliga optimeringsbrancher är inmergade i senaste hämtade main,
`4285a93de721ba64b792e945e05fab3e422c3120`. Samma SHA och rätt byggresurser
verifierades mot Render före och efter slutmätningen. Befintligt mätskript
kördes utan `--ci`. Giltig baseline återanvändes: fem kalla och fem varma
Lighthouse-körningar per sida och version på `/`, `/meny` och `/om-oss` samt
axe på de tre sidorna. Totalt ingår 60 Lighthouse-rapporter och sex axe-rapporter.

Samma dator, Edge 159.0.4402.55, Node 24.19.0, Lighthouse 13.8.0, Puppeteer
26.1.0 och axe-core 4.14.1 användes som vid baseline. Mobilprofilen och
throttling-inställningarna jämfördes i alla rårapporter och var identiska.
Ingen resursblockering, nya workflows eller frontendändringar infördes.

### Före/efter – medianer med kall cache

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| Performance | 67 → 86 | 76 → 86 | 67 → 82 |
| Accessibility | 42 → 100 | 41 → 100 | 50 → 100 |
| LCP, ms | 14045,046 → 3843,557 | 6394,132 → 2439,374 | 6837,968 → 3165,446 |
| TBT, ms | 230 → 153 | 45,5 → 0 | 38 → 0 |
| CLS | 0,085026 → 0,001402 | 0 → 0,226116 | 0,000944 → 0,226116 |
| TTFB, ms | 10,8 → 19 | 11,7 → 21,3 | 13 → 13,4 |
| Överförda byte | 4427738 → 615532 | 2255508 → 423798 | 1338594 → 441304 |
| Requests | 28 → 18 | 24 → 18 | 17 → 16 |
| Överförda JavaScript-byte | 802621 → 231899 | 802619 → 233087 | 802308 → 304492 |
| Avkodade JavaScript-byte | 5245783 → 1683997 | 5245783 → 1685996 | 5245783 → 1891269 |
| Axe-regelbrott | 10 → 0 | 10 → 0 | 10 → 0 |

Alla kalla körningar hade noll direkta cacheträffar. Med varm cache ökade
median cacheandel från 33,33 % till 47,06 % på startsidan, 26,09 % till
47,06 % på menyn och 37,50 % till 53,33 % på Om oss. Alla 15 varma
produktionskörningar återanvände faktiskt cache. HTTP 304-återvalideringar
redovisas separat från den direkta cacheprocenten. Varm startsida fick
Performance 98; kall och varm cache jämförs separat och blandas inte.

### Måluppfyllelse och kvarvarande arbete

- **Inte uppfyllt:** startsidan fick 86, alltså +19 poäng mot baseline 67.
  Målet är +20 eller minst 90. Här krävs minst 87; en poäng saknas.
- **Uppfyllt:** LCP minskade 72,63 %, 61,85 % och 53,71 % på respektive sida.
  Överförd datamängd minskade 86,10 %, 81,21 % och 67,03 %. Alla klarar 30 %.
- **Uppfyllt automatiskt:** Accessibility är 100 på samtliga sidor och axe
  hittade inga regelbrott, därmed inga bekräftade critical/serious-fel.
  Startsidan har dock en `incomplete`-regel för kontrast i `h1` och
  `.hero-text` mot bildbakgrund. Manuell bedömning återstår; den räknas inte
  som ett konstaterat fel och har inte förklarats godkänd utan kontroll.
- **Regression:** CLS steg till cirka 0,226 på menyn och Om oss. Rapporten
  pekar främst på att footern flyttas, med en mindre del från typsnitt.
  Uppgiften anger ingen separat CLS-gräns, men försämringen redovisas.

Minsta föreslagna åtgärd för startsidans Performance är att pröva preload av
`/images/hero.webp` i initial HTML. Lighthouse visar att LCP-bilden redan har
hög prioritet men inte kan upptäckas i initialdokumentet. Effekten är inte
garanterad och måste verifieras med en ny mätserie efter en eventuell ändring.
För CLS är reserverat utrymme för Suspense-laddningsläget ett litet förslag
att undersöka; orsaken behöver bekräftas. Inget av förslagen är implementerat.

Fullständiga kalla/varma tabeller, metod, begränsningar och cachebevis finns i
[slutrapporten](reports/final/README.md). Exakta medianer och förändringar:
[comparison.json](reports/final/comparison.json) och
[comparison.csv](reports/final/comparison.csv). Verifierad deployment,
branchhistorik, verktyg och rapportkontroller:
[verification.json](reports/final/verification.json).

De efterföljande avsnitten bevarar tidigare utvecklingshistorik, lokala tester
och tidigare verifieringar. Formuleringar där slutmätning ännu väntar beskriver
det tidigare skedet; den aktuella slutmätningen ovan ersätter den statusen.

## Rendering och typsnitt – feature/rendering

**Problem:** Två Google Fonts-anrop, varav ett blockerande CSS-`@import`,
hämtade även typsnitt som inte används. **Åtgärd:** Det dubbla `@import` togs
bort. HTML hämtar nu endast Lato, Playfair Display och Pacifico, med
`display=swap` och anslutning i förväg till fontvärdarna. Den befintliga
hero-bilden behåller `fetchPriority="high"`. **Teknisk motivering:** Färre
fontförfrågningar och reservtext kan visas medan fonten laddas.
**Pull Request:** [feature/rendering → main](https://github.com/Joeri8/fikabaren/pull/9).
**Före/efter, lokalt Vite-bygge:** CSS 106,64 kB (8,62 kB gzip) → 106,47 kB
(8,49 kB gzip). Faktiskt antal fontförfrågningar och Johans Lighthouse-mätning
efter publicering väntar. **Slutsats:** Dubbla och oanvända fontladdningar
är borttagna utan ändring av sidans avsedda typsnitt.

## Tillgänglighet – feature/accessibility

**Problem:** Baseline-axe visade bland annat saknade namn på kontroller och
diagram, låg textkontrast, saknade landmärken och ingen synlig fokusmarkering.
**Åtgärd:** Klickbara `div`/`span` ersattes med knappar eller länkar, fält och
ikoner fick namn, rubriker och landmärken fick semantisk HTML, fokusmarkering
återställdes och textfärger justerades. **Teknisk motivering:** Tangentbord och
hjälpmedel kan nå och förstå samma funktioner som musanvändare.
**Pull Request:** [feature/accessibility → main](https://github.com/Joeri8/fikabaren/pull/11).
**Före/efter:** Sparad baseline hade kritiska och allvarliga axe-fynd på de tre
sidorna. Den nya lokala körningen gav 0 axe-regelbrott på `/`, `/meny` och
`/om-oss`; två regler per sida kräver manuell bedömning. Se
[axe-resultatet](reports/accessibility/axe.json). Den lokala
körningen blockerade externa typsnitt, karta och jQuery i webbläsaren för att
undvika nätverksväntan; den gamla spårningen fick en lokal jQuery-stub.
Johans mätning efter publicering väntar. **Slutsats:** Inga automatiskt
upptäckta fel kvarstår på de tre testade sidorna; manuell kontroll och
slutmätning återstår.

## Bildoptimering – feature/images

**Problem:** 19 stora bilder belastade sidladdningen. **Åtgärd:** Bilderna
konverterades till WebP och skalades ned; bilder längre ned på sidan laddas
lazy, hero-bilden prioriteras och bildmått förhindrar layoutförskjutningar.
**Teknisk motivering:** Färre överförda byte och reserverat bildutrymme.
**Pull Request:** [feature/images → main](https://github.com/Joeri8/fikabaren/pull/6)
(mergad). **Före/efter:** 28,78 MB → 369 kB bildfiler lokalt. Johans
Lighthouse-mätning efter publicering väntar. **Slutsats:** Bildfilerna är
betydligt mindre; effekt på användarupplevd laddning är ännu inte mätt.

## JavaScript och bundle – feature/javascript

**Problem:** Vites minifiering var avstängd, alla sidor låg i en JS-fil och
ett gammalt spårningsskript laddade jQuery och gjorde en tung beräkning.
**Åtgärd:** Vites standardminifiering aktiverades, oanvänd spårning och
jQuery-laddning togs bort, endast använda ikoner importeras och sidor utanför
startsidan laddas med `React.lazy` och `Suspense`. Inga npm-beroenden var
helt oanvända. **Teknisk motivering:** Mindre initial JavaScript och diagramkod
hämtas först när sidan Om oss öppnas. **Pull Request:**
[feature/javascript → main](https://github.com/Joeri8/fikabaren/pull/10).
**Före/efter, lokalt Vite-bygge:** En JS-fil på 4 682,35 kB (892,83 kB gzip)
→ initial JS-fil på 1 681,08 kB (398,99 kB gzip), plus separata sidfiler;
Om oss är 219,42 kB (75,26 kB gzip). Vite skriver gzip-storlek i
byggloggen; faktisk serverkomprimering och Johans Lighthouse-mätning efter
publicering väntar. **Slutsats:** Initial JS-fil blev mindre utan nya bibliotek.

## Status och avgränsning

Utvecklingen startade från `origin/main` af3dca7. Den föregående
dokumentationsuppdateringen utgick från af90f00. Slutmätningen ovan utgår från
senaste hämtade `origin/main` 4285a93, som även innehåller Jonatans
renderings-/typsnittsändringar, utöver bilder, JavaScript och tillgänglighet.
Den sparade HTTP-efterverifieringen gäller tidigare deployment a79a744;
Actions-resultaten nedan gäller de körningar användaren redovisat och är
inte nya slutmätningar eller bevis för publicering av senaste main.
Baseline-branschen och taggen `v0.1.0-baseline`
ska lämnas oförändrade. Inga ändringar görs i `src/`, `public/` eller HTML-mallen.
Jonatan ansvarar för frontendoptimeringarna. Slutmätningen har nu genomförts
och redovisas ovan; de tidigare baseline- och HTTP-rapporterna är bevarade.

## HTTP-cache och routing – feature/caching

`vite.config.js` ändrar endast filnamnsmallarna till `[name]-[hash]`.
Inställningar för minifiering, CSS och bundling lämnas åt frontendansvarig.
Det första lokala cachebygget producerade `assets/index-B3Yotybx.js` och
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
Föredata: [http-before.json](reports/devops/http-before.json).
Efterdata: [http-after.json](reports/devops/http-after.json) och
[deployment-after.json](reports/devops/deployment-after.json).
Efterkontrollen upprepades och sparades 2026-12-14 kl. 13:17 UTC; rapportens
tidsstämplar gäller dessa nya HTTP-anrop, inte den tidigare osparade kontrollen.

| Kontroll | Publicerad production före | Efter kodändring lokalt | Efter publicering |
|---|---|---|---|
| `/`, `/meny`, `/om-oss` | 200, 404, 404 | Rewrite finns i Render-konfiguration | 200, 200, 200 vid direktbesök |
| JavaScript/CSS-filnamn | `/assets/index.js`, `/assets/style.css` utan hash | Hashade filnamn verifierade i `dist` | `/assets/index-aRQqsObA.js`, `/assets/style-D0GXmfE4.css` |
| HTML/asset Cache-Control | `public, max-age=0, s-maxage=300` | Regler för no-cache respektive ett år immutable | HTML och version.json: `no-cache`; hashade JS/CSS: `public, max-age=31536000, immutable` |
| Komprimering, HTML/JS/CSS | Faktiskt `gzip` respektive `br` vid förhandling | Ingen extra komprimeringslösning införs | Både `gzip` och `br` verifierade; samma avkodade innehåll som utan komprimering |
| CDN | `server: cloudflare`, faktiska `cf-cache-status: HIT/MISS`; 404 gav BYPASS | Render hanterar CDN | `server: cloudflare` och `cf-cache-status: HIT` i efterkontrollen |

**Komprimering och CDN fanns redan före optimeringen.** Detta arbete har inte
infört gzip, Brotli eller Cloudflare och tillskriver dem ingen ny prestandavinst.
Ändringarna gäller fungerande direktlänkar, hashade byggfilnamn och cachepolicy.

### Verifierat publicerat resultat

- 49 HTTP GET-anrop mot enbart production gav HTTP 200. Direktadresserna
  `/`, `/meny`, `/om-oss`, `/kontakt`, `/varukorg`, `/index.html` och samtliga
  tolv produktadresser under `/meny/` gav HTML med React-roten utan redirect.
  Detta verifierar HTTP-routing och appens HTML-skal, inte alla interaktioner
  eller JavaScript-rendering i en webbläsare.
- Samtliga kontrollerade HTML-svar och `/version.json` hade exakt
  `Cache-Control: no-cache`. Gamla Pragma-headern saknades i svaren.
- `/assets/index-aRQqsObA.js` och `/assets/style-D0GXmfE4.css` hade exakt
  `Cache-Control: public, max-age=31536000, immutable` vid alla kontrollerade
  överföringsformat.
- Alla 21 resurser i deploymentens `public/` (WebP-bilder, favicon och
  `/js/fikatracker.js`) svarade med `Cache-Control: no-cache`. Ingen av dessa
  resurser med fasta filnamn fick ett års cachetid eller `immutable`.
- HTML, hashad JS och hashad CSS testades med `Accept-Encoding: identity`,
  `gzip` respektive `br`. Svaren hade rätt `Content-Encoding` för gzip/Brotli;
  SHA-256 för avkodat innehåll var identisk mellan formaten. `Vary` innehöll
  `Accept-Encoding` (i textresurserna förekom värdet två gånger).
- Samtliga 49 svar hade `server: cloudflare` och `cf-cache-status: HIT`.
  Det visar träffar i den aktuella kontrollen, inte en generell CDN-hitgrad
  eller bevis för webbläsarcache. Den tidigare kontrollen hade redan värmt CDN.
- `/version.json` angav fullständig SHA
  `a79a7449a50a4643f224c238e51bee6677c9736a`, samma som hämtad `origin/main`
  och användarens rapporterade lyckade Render-deployment a79a744. Markörens
  JS-/CSS-adresser matchade verklig HTML. Deploymentkontrollen passerade både
  före och efter HTTP-anropen; inget versionsbyte upptäcktes.

Inga blockerande HTTP-/deploymentproblem hittades. Render-dashboarden och
GitHub Actions-status har inte lästs; verifieringen avser offentliga HTTP-svar.
Rårapporterna sparar tillåtna headers, URL, status och innehållshash, utan
cookies, autentiseringsuppgifter eller svarskroppar. Alla booleska kontroller
i `http-after.json` är godkända. Inga Lighthouse- eller slutmätningar kördes.

Förekontrollen visade HTTP 200 på alla tre baseline-rutter och
`no-store, no-cache, must-revalidate`. Baseline hade också gzip/Brotli och
Cloudflare-headers. CDN-HIT är inte samma sak som webbläsarcache. Inga nya
Lighthouse-resultat eller prestandavinster påstås från dessa HTTP-kontroller.

### Render – tillämpad konfiguration och referens

Användaren har uppgett att headers, rewrite och Build Command har tillämpats
manuellt och att deployment a79a744 samt hashkontrollen lyckades. De publika
effekterna har verifierats ovan. Följande är konfigurationsreferensen, inte
kvarstående krav att göra om samma inställningar. Ingen Render-integration
eller API-nyckel användes. Att ändra `render.yaml` ändrar inte automatiskt en
manuellt skapad Static Site.

1. Öppna den **befintliga production-tjänsten**, inte baseline och inte New
   Static Site. Kontrollera repo `Joeri8/fikabaren`, branch `main`, typ Static
   Site, Publish Directory `dist` och Node 24 (miljövariabel `NODE_VERSION=24`).
2. Under Redirects/Rewrites: lägg till Source `/*`, Destination `/index.html`,
   Action **Rewrite**. Befintliga filer ska fortfarande serveras normalt.
3. Vid merge/publicering av hashbygget: kopiera header-reglerna från
   `render.yaml` till production Headers. Ta bort gamla breda `/*`-regler för
   både Cache-Control och Pragma så att de inte överlappar asset-regeln.
   Sätt aldrig ett års cache på filer med fasta namn som `/assets/index.js`
   eller `/images/*`.
4. Använd buildCommand från aktuell `render.yaml`. Om tjänsten redan förvaltas
   via Blueprint: granska sync-diffen, kontrollera att den endast träffar
   production och ta bort gamla header-regler även i dashboarden. Render kan
   bevara tidigare regler som saknas i YAML. Byt inte baseline-konfiguration.
5. Efterverifieringen är nu sparad i rapporterna ovan. Vid senare deployment
   behöver SHA, HTML-referenser och headers kontrolleras på nytt. Ändra inte
   baseline-inställningar när production verifieras.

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

Status 2026-12-14: användaren har satt repository-variabeln
`PRODUCTION_MEASUREMENTS_ENABLED=true` och verifierat lyckade CI-/monitoringjobb
i GitHub. Nedanstående punkter är konfigurationsreferens, inte en uppmaning
att skapa variabeln igen.

1. Caching, CI/CD och monitoring finns nu i main via granskade merges; ingen
   ytterligare merge behövs för att få med dessa områden.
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
Kedjan med publiceringskontroll och Lighthouse har därefter lyckats i CI #13,
försök 2, enligt användarens kontroll i GitHub. Resultat och källavgränsning
finns i [actions-verification.md](reports/devops/actions-verification.md).
En tidigare kontroll före konfigureringen stoppades som avsett eftersom
versionsmarkören saknades; se [deployment-before.json](reports/devops/deployment-before.json).
Efter publiceringen passerade kontrollen av exakt SHA och matchande HTML;
se [deployment-after.json](reports/devops/deployment-after.json). Ingen av
dessa HTTP-/versionskontroller startade någon Lighthouse-mätning.

### Verifierade GitHub Actions-resultat

Användaren har verifierat följande i GitHub Actions. Agenten har inte läst
autentiserad körstatus eller laddat ned artifacts. Tiderna är jobbtider och
storlekarna gäller artifacts, inte webbplatsens prestandamått.

| Körning | Jobb | Resultat | Jobbtid | Artifact-storlek |
|---|---|---|---|---|
| CI #13, försök 2 | Build | Lyckades | 17 s | Build: 861 KB |
| CI #13, försök 2 | Lighthouse | Lyckades | 45 s | Lighthouse: 458 KB |
| Production monitoring #1 | Availability | Lyckades | 9 s | Uptime: 544 bytes |
| Production monitoring #1 | Lighthouse | Lyckades | 50 s | Performance: 460 KB |

Inga Lighthouse-poäng eller medianer kan härledas ur dessa tider/storlekar.
Detta verifierar de redovisade körningarna, inte femkörnings-slutmätningen.
Inga ytterligare körningar startades under denna dokumentationsuppdatering.

## Monitoring – feature/monitoring

Branchen bygger på `feature/ci-cd`. `monitoring.yml` kör HTTP-kontroller var
sjätte timme, minut 17 (00:17, 06:17, 12:17 och 18:17 UTC). Varje måndag
07:37 UTC körs också en kontroll och, efter aktivering, Lighthouse-stickprov.
GitHubs schema kan försenas och körs först när workflow finns på default branch.
Cron-uttrycken har kontrollerats i senaste main: `17 */6 * * *` och
`37 7 * * 1`. I december är svensk tid 01:17, 07:17, 13:17 och 19:17 samt
måndag 08:37. Sommartid ändras svensk klocktid eftersom cron ligger kvar i UTC.
Den veckovisa körningen gör även en extra HTTP-kontroll. Push/merge startar
inte monitoring; manuell start eller schemat krävs.

`scripts/monitor.mjs` kontrollerar `/`, `/meny` och `/om-oss`: HTTP 200,
HTML och React-roten krävs. Nätverksfel eller timeout efter 15 sekunder ger
misslyckat jobb. Tid till svarshuvuden och total HTTP-tid sparas; över tre
sekunder till svarshuvuden ger en varning. Detta är enkla HTTP-observationer
inklusive eventuell DNS/TLS, inte användarens LCP eller Navigation Timing-TTFB.
JavaScript-rendering och Lighthouse-prestanda kontrolleras i veckojobbet.

Varje körning får en unik artifact med tidsstämpel, status, svarstider och
publicerad SHA när den finns. Veckojobbet använder samma SHA-/resurskontroll
som CI/CD och sparar Lighthouse-rådata och sammanfattning. Både lyckade och
misslyckade körningar har artifacts med 90 dagars retention. Ladda ned äldre
resultat innan dess om längre historik behövs. Ingen historik skrivs som
automatiska Git-commits och inga externa betaltjänster behövs. Actions använder
GitHubs runner-/lagringskvot; rapporterna är inte obegränsat permanenta.
Lagringstiderna har kontrollerats i workflow-filerna: Build 7 dagar, CI
Lighthouse 90 dagar, monitoringens uptime och performance 90 dagar vardera.
Historiken består av separata körningars artifacts med run-ID, och för
monitoring även försöksnummer. Den är inte en automatiskt committad loggfil.
Runnerns `reports/monitoring/` och `reports/deployments/` ignoreras av Git.
Viktiga rapporter behöver laddas ned före utgångsdatum för längre arkivering;
kontrollera faktiskt utgångsdatum i GitHub om repository-/organisationspolicy
begränsar lagringen. Se [lagringsöversikten](reports/devops/actions-verification.md).

Manuell start efter merge: Actions → Production monitoring → Run workflow →
branch main. Låt Lighthouse vara avstängt för enbart HTTP-kontroll. För
prestandaprov krävs både kryssrutan Lighthouse och repository-variabeln
`PRODUCTION_MEASUREMENTS_ENABLED=true`. Aktivera den först efter Jonatans
merge/publicering. Detta startar inte femkörnings-slutmätningen.

Lokalt passerade åtta tester för deployment och monitoring. Båda workflows
godkändes av actionlint 1.7.12. HTTP-monitoreringen före konfigureringen rapporterade
200 på `/`, 404 på `/meny` och 404 på `/om-oss` samt saknad versionsmarkör.
Det gav korrekt felstatus. Se [monitoring-before.json](reports/devops/monitoring-before.json).
Den sparade efterverifieringen visar nu HTTP 200 och giltig versionsmarkör;
de gamla felen beskriver alltså före-läget. Ingen Lighthouse-mätning startades.
Tidigare kunde agenten inte läsa GitHub Actions-status. Användaren har nu
verifierat lyckad Availability och Lighthouse i Production monitoring #1,
med sparade uptime-/performance-artifacts enligt tabellen ovan. Detta visar
att monitoringjobben fungerade vid körningen. En framtida automatisk
cron-start och artifact-innehåll/utgångsdatum har inte verifierats av agenten.

## Mergehistorik och kvarvarande manuellt arbete

Caching kom in via [PR #5](https://github.com/Joeri8/fikabaren/pull/5), monitoring
mergades in i CI/CD via [PR #3](https://github.com/Joeri8/fikabaren/pull/3) och
CI/CD in i caching via [PR #4](https://github.com/Joeri8/fikabaren/pull/4).
[PR #7](https://github.com/Joeri8/fikabaren/pull/7) tog därefter resterande
DevOps-arbete till main (a79a744). Jonatans bildoptimeringar finns kvar från
[PR #6](https://github.com/Joeri8/fikabaren/pull/6). Inga nya brancher eller
PR:er krävs för att få med redan mergad kod. HTTP-efterrapporterna kom in via
PR #8, JavaScript-optimeringen via PR #10 och tillgänglighetsändringarna via
PR #11 (af90f00). Denna dokumentationsuppdatering utgår från den versionen
och lämnar Jonatans avsnitt och frontendfiler oförändrade.

Kort checklista:

1. CI #13, försök 2, och Production monitoring #1 är verifierade av användaren.
   Variabeln är aktiverad. Kontrollera kommande main-körningar och schemalagda
   körningar i GitHub; särskilt efter nya frontendmerges eller deployer.
2. HTTP-routing, cache, komprimering, CDN och publicerad SHA för a79a744 är
   verifierade och sparade. Node-version, Auto-Deploy On Commit och övrigt
   dashboard-/workflow-beteende har inte verifierats genom dessa HTTP-anrop.
3. Bevara monitoring-historiken genom att ladda ned viktiga artifacts före
   deras utgångsdatum. Aktivera GitHub-aviseringar för misslyckade körningar
   om det inte redan gjorts. Inga nya secrets behövs.
4. Gör därefter separat slutmätning på samma dator/Edge som baseline:
   sätt `PUPPETEER_EXECUTABLE_PATH` enligt reports/README.md och
   `EXPECTED_DEPLOY_SHA` till publicerad main-SHA, kör
   `npm run measure -- production`. Granska resultaten före sluttagg.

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
verifierade. Efterrapporteringen omfattade en upprepad production-kontroll av
HTTP-svar och SHA, sparande av rådata samt denna dokumentationsuppdatering.
Själva HTTP-verifieringen ändrade inte frontend eller baseline, körde inga
slutmätningar och skapade inga commits, merges, pushar eller taggar.
Den senare Actions-redovisningen bygger på användarens verifierade uppgifter
och kontroll av workflows på senaste main. Inga nya Actions-körningar,
slutmätningar eller autentiserade API-anrop gjordes i det steget.
I det efterföljande slutmätningssteget återanvändes befintligt mätskript och
baselinedata. AI körde produktionsmätningen, räknade och kontrollerade medianer
mot rårapporterna samt skrev jämförelse och måluppfyllelse. Ett missat
Performance-mål och CLS-regressioner redovisas utan att välja bort körningar.
Frontend/baseline ändrades inte och inga commits, pushar, merges eller taggar
gjordes under slutmätningssteget.
Fullständig separat uppgiftsmall för AI-redovisning finns inte i
repot; denna redovisning behöver kompletteras om läraren har fler formkrav.

## Referenser

- [Render Static Sites](https://render.com/docs/static-sites): CDN och komprimering.
- [Render routing](https://render.com/docs/redirects-rewrites): SPA-rewrite.
- [Render headers](https://render.com/docs/static-site-headers): header-regler.
- [Render Blueprint](https://render.com/docs/blueprint-spec): YAML och bevarande av gamla regler.
- [HTTP-cache](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching): no-cache och versionering.
- [GitHub artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data): sparad körhistorik.
- [Render deploys](https://render.com/docs/deploys): automatisk publicering och CI-lägen.
