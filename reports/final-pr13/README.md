# Definitiv slutmätning efter PR #13

[Screenshots före och efter](../screenshots/README.md) visar Performance och
Accessibility på alla tre sidor, separat för kall och varm cache. Bilderna
kommer från sparade rårapporter, med version, mättid och vald körning angivna;
inga nya mätningar behövdes.

Komplettering: [underlag för manuell tillgänglighetsgranskning](manual-review/README.md)
innehåller beräknade kontrastkvoter, tillgängligt namn och mobil-/skrivbordsbilder
från production. Användaren har manuellt verifierat läsbarheten i datorvy,
fokusmarkeringen och stängning med Enter och mellanslag. Mobilvyn har inte
granskats manuellt; där används befintligt automatiserat underlag.
Bekräftelsen tillskrivs användaren, inte Jonatan.

Production: `a53a4b9aeca912a8d8b18812ab1ec33d72c3478a`. Avslutad 2026-12-15T15:09:40.598Z.

Baseline återanvänds oförändrad. Gårdagens rapport finns oförändrad i [../final/README.md](../final/README.md) och på branchen `docs/final-results`. Nya rådata: [production](../production/2026-12-15T15-05-32.894Z/).

## Metod

Fem kalla och fem varma Lighthouse-mätningar per sida (30 nya rapporter och nätverksloggar), samt axe på alla tre sidor. Samma dator, Windows, Node v24.19.0, Edge 159.0.4402.55, Lighthouse 13.8.0, Puppeteer 26.1.0 och axe 4.14.1 som baseline. Mobil 412 × 823, DPR 1,75, simulerad Slow 4G, CPU-faktor 4. Inställningar och samtliga medianer har kontrollerats mot rårapporterna. Varje cell är separat median av fem körningar. Ingen omkörning eller bortvald mätning för poängens skull.

Ny profil för varje kall/varm-par; varm behåller flik/profil. Alla kalla körningar saknar direkta cacheträffar, alla varma har verkliga cacheträffar. CDN var uppvärmt. TTFB mäts med Navigation Timing; Performance/LCP/TBT/CLS kommer från Lighthouse. Nätverk och bakgrundsarbete påverkar utfallet. Inga resurser blockerades och cookies accepterades inte.

Publicerad SHA och HTML-resurser verifierades före och efter varje Lighthouse-körning samt efter hela serien. Alla sidor renderades på rätt URL utan JavaScript-fel. Baseline kontaktades endast för läskontroll av sidor, inga nya baselinemätningar eller ändringar gjordes. Se [verification.json](verification.json).

## Samtliga jämförelsevärden

Varje cell: baseline → gårdagen före PR #13 → ny production. Exakta differenser och procent finns i [comparison.json](comparison.json) och [comparison.csv](comparison.csv).

### Kall cache

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| performance | 67 → 86 → 88 | 76 → 86 → 97 | 67 → 82 → 93 |
| accessibility | 42 → 100 → 100 | 41 → 100 → 100 | 50 → 100 → 100 |
| lcpMs | 14045.046 → 3843.557 → 3316.64 | 6394.132 → 2439.3735 → 2435.797 | 6837.968 → 3165.446 → 3164.871 |
| tbtMs | 230 → 153 → 216 | 45.5 → 0 → 0 | 38 → 0 → 3 |
| cls | 0.085026 → 0.001402 → 0.00049 | 0 → 0.226116 → 0 | 0.000944 → 0.226116 → 0 |
| ttfbMs | 10.8 → 19 → 16.1 | 11.7 → 21.3 → 17.5 | 13 → 13.4 → 17.5 |
| transferredBytes | 4427738 → 615532 → 615600 | 2255508 → 423798 → 597375 | 1338594 → 441304 → 624745 |
| requests | 28 → 18 → 18 | 24 → 18 → 18 | 17 → 16 → 17 |
| javascriptTransferredBytes | 802621 → 231899 → 231959 | 802619 → 233087 → 233129 | 802308 → 304492 → 304523 |
| javascriptResourceBytes | 5245783 → 1683997 → 1683926 | 5245783 → 1685996 → 1685925 | 5245783 → 1891269 → 1891198 |
| cacheResponses | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |
| httpResponses | 28 → 18 → 18 | 24 → 18 → 18 | 17 → 16 → 17 |
| cachePercent | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |

### Varm cache

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| performance | 68 → 98 → 93 | 81 → 89 → 100 | 80 → 89 → 100 |
| accessibility | 42 → 100 → 100 | 41 → 100 → 100 | 50 → 100 → 100 |
| lcpMs | 12689.1666 → 933.234657 → 911.3383 | 5187.6817 → 914.4355 → 912.6487 | 5562.65065 → 952.329614 → 954.02358 |
| tbtMs | 281.201736 → 172.977486 → 310.476723 | 52 → 8 → 1.976723 | 28 → 0 → 76.476723 |
| cls | 0.085026 → 0.00119 → 0.00027 | 0 → 0.226002 → 0 | 0.000944 → 0.226002 → 0 |
| ttfbMs | 10.9 → 15.3 → 11.3 | 11.5 → 24.9 → 13 | 12 → 16.2 → 21.2 |
| transferredBytes | 4214827 → 2322 → 2327 | 2102878 → 2322 → 2321 | 1186312 → 1810 → 2066 |
| requests | 27 → 17 → 17 | 23 → 17 → 17 | 16 → 15 → 16 |
| javascriptTransferredBytes | 731955 → 0 → 0 | 732061 → 0 → 0 | 732110 → 0 → 0 |
| javascriptResourceBytes | 5245783 → 1683997 → 1683926 | 5245783 → 1685996 → 1685925 | 5245783 → 1891269 → 1891198 |
| cacheResponses | 9 → 8 → 8 | 6 → 8 → 8 | 6 → 8 → 8 |
| httpResponses | 27 → 17 → 17 | 23 → 17 → 17 | 16 → 15 → 16 |
| cachePercent | 33.333333 → 47.058824 → 47.058824 | 26.086957 → 47.058824 → 47.058824 | 37.5 → 53.333333 → 50 |

## Måluppfyllelse

| Tidigare definierat krav | Utfall | Uppfyllt |
|---|---|---|
| Startsida Performance +20 poäng eller minst 90 (kall) | 67 → 88, +21 poäng | Ja |
| /: LCP minst 30 % lägre | 76.385695 % lägre | Ja |
| /: överförda byte minst 30 % lägre | 86.096738 % lägre | Ja |
| /meny: LCP minst 30 % lägre | 61.905744 % lägre | Ja |
| /meny: överförda byte minst 30 % lägre | 73.514836 % lägre | Ja |
| /om-oss: LCP minst 30 % lägre | 53.716206 % lägre | Ja |
| /om-oss: överförda byte minst 30 % lägre | 53.328268 % lägre | Ja |
| Accessibility minst 95, alla sidor/cachelägen | 100, 100, 100, 100, 100, 100 | Ja |
| Inga critical/serious axe-regelbrott | 0, 0, 0 | Ja |

CLS saknar separat numerisk gräns i de tidigare definierade uppgiftsmålen. Alla CLS-värden redovisas ovan, inklusive gårdagens regression på cirka 0,226. Regressionens status ska bedömas separat från de formella poängmålen.

## Axe och manuell kontrast

| Sida | Regelbrott baseline → gårdag → nu | Critical nu | Serious nu | Incomplete nu |
|---|---:|---:|---:|---|
| / | 10 → 0 → 0 | 0 | 0 | [{"id":"color-contrast","impact":"serious","targets":[[".promo-close"],["h1"],[".hero-text"]]},{"id":"label-content-name-mismatch","impact":"serious","targets":[[".promo-close"]]}] |
| /meny | 10 → 0 → 0 | 0 | 0 | [{"id":"color-contrast","impact":"serious","targets":[[".promo-close"]]},{"id":"label-content-name-mismatch","impact":"serious","targets":[[".promo-close"]]}] |
| /om-oss | 10 → 0 → 0 | 0 | 0 | [{"id":"color-contrast","impact":"serious","targets":[[".promo-close"]]},{"id":"label-content-name-mismatch","impact":"serious","targets":[[".promo-close"]]}] |

Axe-incomplete är inte bekräftade regelbrott. Användaren har 2026-12-15 manuellt verifierat läsbarheten i datorvy, fokusmarkeringen och stängning av erbjudandebannern med både Enter och mellanslag. Mobilvyn har inte granskats manuellt: beräknad kontrast, tillgängligt namn, Tab-fokus och screenshots från befintlig Puppeteer-kontroll utgör dess underlag. Det tillgängliga namnet är tekniskt verifierat; separat manuell namn-/röststyrningsbedömning har inte rapporterats. Se [granskningsutfallet](manual-review/README.md) och [användarens bekräftelse](manual-review/user-confirmation.json). Separat underlag för Jonatans tidigare granskning har inte verifierats och tillskrivs därför inga godkännanden.

## PR #13 och tolkning

[PR #13](https://github.com/Joeri8/fikabaren/pull/13) mergades som a53a4b9 och innehåller Jonatans 1b1c844: preload av hero-bilden i HTML, 100vh min-height på Suspense-laddningsläget och direkt synlig kampanjbanner i stället för fördröjd visning. Den faktiska diffen visar dessa ändringar; PR-namnet i sig bevisar ingen kontraständring. Före/efter visar den samlade effekten, inte en isolerad effekt per kodändring.

CLS-regressionen på meny och Om oss är borta i medianerna (0 i båda cachelägen). Alla menykörningar har CLS 0; en kall Om oss-körning har cirka 0,001230, övriga 0. Startsidan har kall median 0,000490 och varm 0,000270.

Alla mätvärden förbättras inte jämfört med gårdagen: varm startsida Performance går från 98 till 93 och TBT från cirka 173 till 310 ms. Kall TBT går där från 153 till 216 ms. Menyns kalla överföring ökar från 423 798 till 597 375 byte och Om oss från 441 304 till 624 745 byte; hero-preload finns nu globalt i HTML även på dessa rutter. Överföringsmålet mot baseline klaras fortfarande. Ingen isolerad orsak till TBT-variationen är fastställd.

Axe sparade incomplete-fynd för `.promo-close` (`color-contrast`, `label-content-name-mismatch`) samt hero-textens kontrast. Fynden lämnas oförändrade i rådata. Beräknade kontraster och tillgängligt namn kompletteras av användarens manuella bekräftelse för datorvyn enligt ovan. Mobilvyn saknar manuell granskning. Resultatet innebär inget generellt påstående om fullständig WCAG-överensstämmelse.

## Cache, leverans och uppgiftskrav

Cacheprocent är andel direkta cacheträffar bland HTTP(S)-svar, inte byteandel eller CDN-hitgrad. HTTP 304 är återvalidering och redovisas separat i [cache-evidence.json](cache-evidence.json). 0 överförda JS-byte i varm körning betyder återanvändning. Gzip/Brotli och CDN fanns redan före optimeringen och tillskrivs ingen ny införandevinst.

Samtliga tidigare definierade numeriska och automatiska resultatmål: uppfyllda. Metodkraven om tre sidor, fem kalla/fem varma mätningar, axe, giltig baseline, versionskontroll och fullständig jämförelse är uppfyllda. Användarens manuella verifiering av datorvyn, fokusmarkeringen och tangentbordsstängning är dokumenterad; mobilvyn har endast automatiserat underlag och är inte manuellt granskad. Tidigare leverans-/CI-/monitoringbevis och deras avgränsningar finns i OPTIMIZATIONS.md; denna mätning verifierar inte framtida schemakörningar eller dashboardinställningar.

Testarbetet är avslutat enligt användarens instruktion. Samtliga slutresultat, före-/efterbilder och manuella granskningsbilder ingår i dokumentationsbranchen för commit, push och PR till main. Baseline och gårdagens rapporter bevaras oförändrade. Inga frontendändringar eller nya tester, mätningar eller optimeringar gjordes under färdigställandet. Merge och sluttagg ingår inte i detta steg.

AI: OpenAI Codex användes 2026-12-15 för att köra befintligt mätskript, kontrollera rådata och sammanställa rapporten. Inga mätvärden eller manuella granskningsresultat har hittats på.
