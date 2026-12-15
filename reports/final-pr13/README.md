# Slutrapport – Fikabaren

Slutmätning 15 december 2026 på production **a53a4b9**, efter PR #13.
Startsidan förbättrades från Performance 67 till 88 med kall cache.
Samtliga tidigare definierade numeriska och automatiska resultatmål klaras.

- [Screenshots före och efter](../screenshots/comparison.md).
- [Alla bilder och HTML-rapporter](../screenshots/README.md).
- [Tillgänglighetsgranskning](manual-review/README.md).

## Metod

Fem kalla och fem varma Lighthouse-körningar per sida på /, /meny och /om-oss,
samt en axe-kontroll per sida. Baseline från 14 december återanvändes.
Samma dator, Windows, Node 24.19.0, Edge 159.0.4402.55, Lighthouse 13.8.0,
Puppeteer 26.1.0 och axe 4.14.1 användes. Mobilprofil: 412 × 823, DPR 1,75,
simulerad Slow 4G och CPU-faktor 4.

Varje kall/varm-par fick en ny webbläsarprofil. Kall körning tömde cache;
varm behöll samma profil. Alla 15 varma produktionskörningar hade cacheträffar,
alla kalla saknade sådana. Render/CDN var uppvärmda. Inga resurser blockerades.
Publicerad SHA och HTML-resurser kontrollerades före och efter varje körning.

Tabellerna visar medianen av fem för varje mått. TTFB kommer från Navigation
Timing, övriga prestandamått från Lighthouse. Nätverk och bakgrundsarbete kan
påverka resultaten. Exakta värden: [JSON](comparison.json) och [CSV](comparison.csv).

## Resultat

Varje cell visar **baseline → första slutmätningen före PR #13 → efter PR #13**.

### Kall cache

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| Performance | 67 → 86 → 88 | 76 → 86 → 97 | 67 → 82 → 93 |
| Accessibility | 42 → 100 → 100 | 41 → 100 → 100 | 50 → 100 → 100 |
| LCP, ms | 14045.046 → 3843.557 → 3316.64 | 6394.132 → 2439.3735 → 2435.797 | 6837.968 → 3165.446 → 3164.871 |
| TBT, ms | 230 → 153 → 216 | 45.5 → 0 → 0 | 38 → 0 → 3 |
| CLS | 0.085026 → 0.001402 → 0.00049 | 0 → 0.226116 → 0 | 0.000944 → 0.226116 → 0 |
| TTFB, ms | 10.8 → 19 → 16.1 | 11.7 → 21.3 → 17.5 | 13 → 13.4 → 17.5 |
| Överförda byte | 4427738 → 615532 → 615600 | 2255508 → 423798 → 597375 | 1338594 → 441304 → 624745 |
| Requests | 28 → 18 → 18 | 24 → 18 → 18 | 17 → 16 → 17 |
| JS överförda byte | 802621 → 231899 → 231959 | 802619 → 233087 → 233129 | 802308 → 304492 → 304523 |
| JS avkodade byte | 5245783 → 1683997 → 1683926 | 5245783 → 1685996 → 1685925 | 5245783 → 1891269 → 1891198 |
| Cacheträffar | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |
| HTTP(S)-svar | 28 → 18 → 18 | 24 → 18 → 18 | 17 → 16 → 17 |
| Cacheandel, % | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |

### Varm cache

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| Performance | 68 → 98 → 93 | 81 → 89 → 100 | 80 → 89 → 100 |
| Accessibility | 42 → 100 → 100 | 41 → 100 → 100 | 50 → 100 → 100 |
| LCP, ms | 12689.1666 → 933.234657 → 911.3383 | 5187.6817 → 914.4355 → 912.6487 | 5562.65065 → 952.329614 → 954.02358 |
| TBT, ms | 281.201736 → 172.977486 → 310.476723 | 52 → 8 → 1.976723 | 28 → 0 → 76.476723 |
| CLS | 0.085026 → 0.00119 → 0.00027 | 0 → 0.226002 → 0 | 0.000944 → 0.226002 → 0 |
| TTFB, ms | 10.9 → 15.3 → 11.3 | 11.5 → 24.9 → 13 | 12 → 16.2 → 21.2 |
| Överförda byte | 4214827 → 2322 → 2327 | 2102878 → 2322 → 2321 | 1186312 → 1810 → 2066 |
| Requests | 27 → 17 → 17 | 23 → 17 → 17 | 16 → 15 → 16 |
| JS överförda byte | 731955 → 0 → 0 | 732061 → 0 → 0 | 732110 → 0 → 0 |
| JS avkodade byte | 5245783 → 1683997 → 1683926 | 5245783 → 1685996 → 1685925 | 5245783 → 1891269 → 1891198 |
| Cacheträffar | 9 → 8 → 8 | 6 → 8 → 8 | 6 → 8 → 8 |
| HTTP(S)-svar | 27 → 17 → 17 | 23 → 17 → 17 | 16 → 15 → 16 |
| Cacheandel, % | 33.333333 → 47.058824 → 47.058824 | 26.086957 → 47.058824 → 47.058824 | 37.5 → 53.333333 → 50 |

## Måluppfyllelse

Kall cache är huvudjämförelsen.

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

Uppgiften anger ingen separat numerisk CLS-gräns. Den tidigare regressionen
på cirka 0,226 på menyn och Om oss är borta i medianerna. En kall Om oss-körning
hade CLS 0,001230; övriga Om oss-körningar och samtliga menykörningar hade 0.

## Tillgänglighet

| Sida | Axe-regelbrott före → efter | Critical/serious efter | Incomplete-regler efter |
|---|---:|---:|---|
| / | 10 → 0 | 0 | Kontrast för hero-text och stängknapp; stängknappens etikett/namn |
| /meny | 10 → 0 | 0 | Stängknappens kontrast och etikett/namn |
| /om-oss | 10 → 0 | 0 | Stängknappens kontrast och etikett/namn |

Incomplete är inte bekräftade regelbrott. Bakgrundskontrast och namnet
”Stäng erbjudandet” har kontrollerats med Puppeteer. Studenten har manuellt
verifierat läsbarheten i datorvy, fokusmarkeringen och stängning med Enter
och mellanslag. **Mobilvyn har inte granskats manuellt.** Se
[granskningsunderlaget](manual-review/README.md) för bilder och kontrastvärden.
Separat underlag för Jonatans tidigare kontrastgranskning finns inte sparat;
den manuella bekräftelsen här gäller studentens egen kontroll.

## Slutsatser

[PR #13](https://github.com/Joeri8/fikabaren/pull/13) lade till hero-preload,
reserverat utrymme för Suspense och direkt synlig kampanjbanner. Kall Performance
på startsidan gick från 86 till 88 och den stora CLS-regressionen på undersidorna
försvann. Resultaten visar den samlade effekten, inte en isolerad effekt per ändring.

Alla värden förbättrades inte: varm startsida gick från 98 till 93 och TBT
från cirka 173 till 310 ms jämfört med första slutmätningen. Global hero-preload
laddar även bilden på undersidorna; deras kalla överföring ökade från 423 798
till 597 375 byte respektive 441 304 till 624 745 byte. Målen mot baseline klaras
fortfarande. Orsaken till TBT-variationen är inte fastställd.

Cacheandelen avser direkta cacheträffar bland HTTP(S)-svar. HTTP 304 är
återvalidering och redovisas separat i [cacheunderlaget](cache-evidence.json).
Varm JS-överföring på 0 byte betyder återanvändning. Gzip/Brotli och CDN fanns
redan före optimeringen.

## Underlag

- [Baseline, 14 december](../baseline/2026-12-14T11-47-09.565Z/).
- [Production, 15 december](../production/2026-12-15T15-05-32.894Z/).
- [Första slutrapporten före PR #13](../final/README.md), bevarad oförändrad.
- [Resultatkontroller](verification.json) och [mål i JSON](goals.json).
- [Optimeringar och AI-redovisning](../../OPTIMIZATIONS.md).
