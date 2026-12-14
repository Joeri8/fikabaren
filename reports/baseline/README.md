# Baseline – 14 december 2026

Färdig mätning: [2026-12-14T11-47-09.565Z](2026-12-14T11-47-09.565Z/).
30 Lighthouse-körningar: fem kalla och fem varma per sida. Samma mobilprofil
och inställningar i samtliga körningar. Tre separata axe-tester.

## Medianer

Varje cell är medianen av fem körningar för just det måttet. Poäng är 0–100.
LCP/TBT/TTFB anges i millisekunder. Datamängder anges i byte.

| Sida | Cache | Performance | Accessibility | LCP ms | TBT ms | CLS | TTFB ms |
|---|---|---:|---:|---:|---:|---:|---:|
| / | Kall | 67 | 42 | 14045,046 | 230 | 0,085026 | 10,8 |
| / | Varm | 68 | 42 | 12689,167 | 281,202 | 0,085026 | 10,9 |
| /meny | Kall | 76 | 41 | 6394,132 | 45,5 | 0 | 11,7 |
| /meny | Varm | 81 | 41 | 5187,682 | 52 | 0 | 11,5 |
| /om-oss | Kall | 67 | 50 | 6837,968 | 38 | 0,000944 | 13 |
| /om-oss | Varm | 80 | 50 | 5562,651 | 28 | 0,000944 | 12 |

| Sida | Cache | Överförda byte | Requests | Överförd JavaScript, byte | Avkodad JavaScript, byte | Cacheandel |
|---|---|---:|---:|---:|---:|---:|
| / | Kall | 4427738 | 28 | 802621 | 5245783 | 0 % |
| / | Varm | 4214827 | 27 | 731955 | 5245783 | 33,33 % |
| /meny | Kall | 2255508 | 24 | 802619 | 5245783 | 0 % |
| /meny | Varm | 2102878 | 23 | 732061 | 5245783 | 26,09 % |
| /om-oss | Kall | 1338594 | 17 | 802308 | 5245783 | 0 % |
| /om-oss | Varm | 1186312 | 16 | 732110 | 5245783 | 37,50 % |

Exakta värden: [summary.json](2026-12-14T11-47-09.565Z/summary.json),
[summary.csv](2026-12-14T11-47-09.565Z/summary.csv).
Alla individuella värden: [measurements.json](2026-12-14T11-47-09.565Z/measurements.json).

## Verifierad cache

Alla fem varma körningar per sida återanvände cache: startsidan 9 av 27 svar,
menyn 6 av 23 och om oss 6 av 16. Alla kalla körningar hade noll cacheträffar.
Cacheandelen gäller antal svar, inte byte. Råa `*.network.json` innehåller
Chrome DevTools-händelserna som bevisar återanvändningen.

Baseline skickar `Cache-Control: no-store, no-cache, must-revalidate` på egna
resurser, exempelvis `/assets/index.js`, `/assets/style.css` och bilder.
Cacheträffarna gäller externa resurser, exempelvis Google Fonts och jQuery.
Det förklarar varför den varma körningen fortfarande överför mycket data.
Varm cache förbättrar inte varje mått: startsidans median-TBT ökade i detta test.

## Axe

| Sida | Regelbrott | Nodförekomster inom regelbrotten | Incomplete |
|---|---:|---:|---:|
| / | 10 | 111 | 1 |
| /meny | 10 | 163 | 0 |
| /om-oss | 10 | 38 | 0 |

Samma DOM-nod kan räknas under flera regler. Bland fynden finns saknade
bildtexter (`image-alt`), kontrastproblem (`color-contrast`), saknat språk
(`html-has-lang`) och knappar utan tillgängligt namn (`button-name`).
Startsidan har dessutom en ofullständig regelbedömning som kräver manuell
kontroll. Detaljer, element och åtgärdsinformation finns i de tre `*.axe.json`.

## Routing och problem

Rutterna finns i `src/App.jsx`. På baseline gav alla tre direktadresser HTTP
200 och rätt renderat innehåll utan upptäckta JavaScript-undantag.
Production-startsidan fungerade likadant. Production `/meny` och `/om-oss`
gav däremot HTTP 404 och texten `Not Found` vid direktbesök.

En kompletterande kontroll visade att dessa två production-sidor fungerar via
interna React-länkar från startsidan. Se
[production-client-navigation.json](production-client-navigation.json) och
[route-checks.json](2026-12-14T11-47-09.565Z/route-checks.json).
Kravet att alla tre direktadresser ska fungera på båda miljöerna är därför
inte uppfyllt. Production behöver stöd för dessa direktadresser före
slutmätningen. Skriptet avbryter production-mätningen om felet kvarstår.
Ingen driftskonfiguration eller frontendkod har ändrats.

Hämtade Chrome kunde inte starta (kod 3236495362). Alla redovisade mätningar
kördes därför med installerade Microsoft Edge 159.0.4402.55 via Puppeteer.
Verktyg: Lighthouse 13.8.0, Puppeteer 26.1.0, axe-core 4.14.1, Node 24.19.0.
Se [tool-versions.json](tool-versions.json). Använd samma webbläsare och
verktygsversioner vid jämförelsen med production.

De tidigare katalogerna `2026-12-14T11-43-27.874Z` och
`2026-12-14T11-44-04.123Z` innehåller avbrutna försök och feldiagnostik.
De ingår inte i medianerna. Den första avslutades när Chrome inte startade;
den andra vid production-sidkontrollen. Den färdiga körningen ovan är den
enda resultatserien.
De två felsökningskatalogerna undantas från Git. Vid slutkontrollen maskerades
cookie-värden i nätverksloggarna som `[REDACTED]`. Mätvärden och cachebevis
ändrades inte, och inga mätningar kördes om.

## Körning och kontroll

Se [körinstruktioner och mätmetod](../README.md). För samma webbläsare:

```powershell
$env:PUPPETEER_EXECUTABLE_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npm run measure -- baseline
# När production-direktadresserna fungerar:
npm run measure -- production
```

Resultatkontrollen verifierade 30 rårapporter, 30 nätverksloggar, tre
axe-rapporter, sex grupper med fem värden, medianberäkning samt poäng och
cacheträffar mot rådata. Se
[verification.json](2026-12-14T11-47-09.565Z/verification.json).
Skriptet klarade även `node --check scripts/measure.mjs`.

Frontendkod, baseline-bransch och befintliga taggar har inte ändrats.
Ingen commit, push eller merge har gjorts.
