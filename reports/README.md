# Lighthouse och axe

Kräver Node.js 22.19 eller senare (Node 24 används för baseline).

```powershell
npm ci
npx puppeteer browsers install chrome
npm run measure -- baseline
npm run measure -- production
```

Om Chrome inte startar kan installerad Chromium-webbläsare väljas:

```powershell
$env:PUPPETEER_EXECUTABLE_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npm run measure -- baseline
```

Varje körning får en egen tidsstämplad katalog under `reports/baseline` eller
`reports/production`. Tidigare resultat skrivs inte över. Skriptet avbryter vid
fel och sparar `error.json` när det är möjligt. En avbruten körning är inte ett
färdigt resultat.

Sidor: `/`, `/meny`, `/om-oss`, valda från `src/App.jsx`. Båda Render-miljöerna
kontrolleras med HTTP-status, slutlig adress, renderat sidspecifikt innehåll och
JavaScript-fel innan mätningen. Fel på miljön som ska mätas stoppar körningen;
fel på den andra miljön dokumenteras. Detta värmer även server/CDN. Kall cache avser
webbläsarens cache, inte kallstart av Render.

Fem par per sida körs i följd, aldrig parallellt. Varje par får en ny
webbläsarprofil. Lighthouse tömmer cache inför kall körning. Därefter körs varm
körning i samma flik/profil med `disableStorageReset: true`. Inga klick eller
cookiegodkännanden görs. Inställningar: mobil 412 × 823, DPR 1,75, simulerad
Slow 4G (150 ms RTT, 1638,4 kbit/s), CPU-faktor 4, endast Performance och
Accessibility. Exakta inställningar finns i varje Lighthouse-rapport.

Performance, Accessibility, LCP, TBT och CLS kommer från Lighthouse.
TTFB är faktisk Navigation Timing: `responseStart - requestStart`, i ms.
Överförda byte, antal requests och överförda JavaScript-byte kommer från
Lighthouses `resource-summary`. Även avkodad JavaScript-resursstorlek sparas.
Byte redovisas utan avrundning i JSON/CSV; 1 MiB = 1 048 576 byte.
Median beräknas separat för varje mått, sida och cacheläge över fem körningar.
Saknade värden ersätts inte med noll.

Cacheandel = antal HTTP(S)-svar med `requestServedFromCache`, `fromDiskCache`,
`fromPrefetchCache` eller `fromServiceWorker` / alla HTTP(S)-svar × 100.
Nätverksloggar sparas så att cacheträffar kan granskas. `cacheVerifiedRuns`
visar hur många av de fem körningarna som faktiskt fick cacheträffar; enbart
namnet ”warm” bevisar inte återanvändning. Cacheandelen är en requestandel,
inte en byteandel. CDN-cache är inte webbläsarcache.
Cookie- och autentiseringsvärden maskeras som `[REDACTED]` vid sparning.
Mätvärden och cachehändelser behålls.

Lighthouse simulerar mobilprestanda; TTFB, byte och cacheträffar är observerade
i den verkliga navigeringen och är inte simulerade Slow 4G-tider. Jämför samma
mått mellan samma testinställningar. Resultaten påverkas av nätverk, server och
bakgrundsarbete. Kör slutmätningen på samma dator och med samma låsta
verktygsversioner. Git-revision i metadata gäller lokal kod; den bevisar inte
vilken revision som är driftsatt på Render.

En axe-körning per sida i en separat profil testar den initialt renderade sidan
med samma mobila viewport och axe-standardregler. Rårapporten innehåller
violations, passes, incomplete och inapplicable. Antal regelbrott och berörda
DOM-nodförekomster sammanfattas separat (samma nod kan förekomma i flera regler).
Automatiska tester ersätter inte manuell
tillgänglighetskontroll.

Filer per färdig körning: `metadata.json`, `route-checks.json`, 30
`*.lighthouse.json`, 30 `*.network.json`, tre `*.axe.json`,
`measurements.json`, `summary.json`, `summary.csv` och `summary.md`.

Production måste nu ha `/version.json` från `scripts/write-version.mjs`.
Ange `EXPECTED_DEPLOY_SHA` för att kräva en viss publicerad commit.
Skriptet sparar verklig publicerad SHA och stoppar om deploymenten byts.
`npm run measure -- production --ci` ger endast ett kallt stickprov per sida
utan axe för Actions-historik. Det är inte en slutmätning; samma mobilprofil
används men runnerns dator/webbläsare skiljer sig från baseline.
Aktivering och deployment-inställningar finns i [OPTIMIZATIONS.md](../OPTIMIZATIONS.md).
