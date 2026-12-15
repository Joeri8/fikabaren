# Slutmätning – Fikabaren

Production: `4285a93de721ba64b792e945e05fab3e422c3120`. Slutförd 2026-12-14T14:30:04.300Z.

Baseline återanvänd: [rådata](../baseline/2026-12-14T11-47-09.565Z/). Production: [rådata](../production/2026-12-14T14-26-26.710Z/).

## Metod och verifiering

Fem kalla och fem varma Lighthouse-körningar per sida och version på `/`, `/meny` och `/om-oss`: totalt 60 Lighthouse-rapporter, 60 nätverksloggar och sex axe-rapporter över båda versionerna. Inga nya baselinemätningar kördes. Varje tabellcell är medianen av fem körningar för just måttet. Råvärden och exakta förändringar finns i [comparison.json](comparison.json) och [comparison.csv](comparison.csv).

Samma dator/CPU, OS, Node v24.19.0, Edg/159.0.4402.55, Lighthouse 13.8.0, Puppeteer 26.1.0 och axe-core 4.14.1. Mobil 412 × 823, DPR 1,75, simulerad Slow 4G: RTT 150 ms, 1638,4 kbit/s, CPU-faktor 4. Samma Lighthouse-konfiguration kontrollerades i samtliga 60 rapporter. Inga resurser blockerades och cookies accepterades inte.

Ny webbläsarprofil inför varje kall/varm-par. Kall körning tömmer cache; varm körning behåller profil/flik med disableStorageReset. Render/CDN var uppvärmda. TTFB är observerad Navigation Timing (`responseStart - requestStart`), medan LCP/TBT/CLS och Performance är Lighthouse-resultat med simulering. Nätverk och bakgrundsarbete kan påverka resultat. Vi bytte inte inställningar eller valde bort körningar för att nå målet.

Samtliga optimeringsbrancher ingår i main. Versionsmarkör och HTML-resurser matchade publicerad SHA före och efter körningarna. Inga versionsbyten eller Lighthouse-runtimefel upptäcktes. Se [verification.json](verification.json). Baselinens lokala Git-SHA i metadata är inte ett bevis för dess driftsatta SHA.

## Kall cache – baseline → production

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| Performance (0–100) | 67 → 86 | 76 → 86 | 67 → 82 |
| Accessibility (0–100) | 42 → 100 | 41 → 100 | 50 → 100 |
| LCP, ms | 14 045 → 3 843,6 | 6 394,1 → 2 439,4 | 6 838 → 3 165,4 |
| TBT, ms | 230 → 153 | 45,5 → 0 | 38 → 0 |
| CLS | 0,085026 → 0,001402 | 0 → 0,226116 | 0,000944 → 0,226116 |
| TTFB, ms | 10,8 → 19 | 11,7 → 21,3 | 13 → 13,4 |
| Överförda byte | 4 427 738 → 615 532 | 2 255 508 → 423 798 | 1 338 594 → 441 304 |
| Requests | 28 → 18 | 24 → 18 | 17 → 16 |
| JS överförda byte | 802 621 → 231 899 | 802 619 → 233 087 | 802 308 → 304 492 |
| JS avkodade byte | 5 245 783 → 1 683 997 | 5 245 783 → 1 685 996 | 5 245 783 → 1 891 269 |
| Direkt cacheandel, % | 0 → 0 | 0 → 0 | 0 → 0 |

## Varm cache – baseline → production

| Mått | / | /meny | /om-oss |
|---|---:|---:|---:|
| Performance (0–100) | 68 → 98 | 81 → 89 | 80 → 89 |
| Accessibility (0–100) | 42 → 100 | 41 → 100 | 50 → 100 |
| LCP, ms | 12 689,2 → 933,2 | 5 187,7 → 914,4 | 5 562,7 → 952,3 |
| TBT, ms | 281,2 → 173 | 52 → 8 | 28 → 0 |
| CLS | 0,085026 → 0,00119 | 0 → 0,226002 | 0,000944 → 0,226002 |
| TTFB, ms | 10,9 → 15,3 | 11,5 → 24,9 | 12 → 16,2 |
| Överförda byte | 4 214 827 → 2 322 | 2 102 878 → 2 322 | 1 186 312 → 1 810 |
| Requests | 27 → 17 | 23 → 17 | 16 → 15 |
| JS överförda byte | 731 955 → 0 | 732 061 → 0 | 732 110 → 0 |
| JS avkodade byte | 5 245 783 → 1 683 997 | 5 245 783 → 1 685 996 | 5 245 783 → 1 891 269 |
| Direkt cacheandel, % | 33,33 → 47,06 | 26,09 → 47,06 | 37,5 → 53,33 |

## Måluppfyllelse – kall cache är huvudjämförelsen

| Krav | Utfall | Status |
|---|---|---|
| Startsidan Performance +20 poäng eller minst 90 | 67 → 86: +19 poäng. Minsta godkända poäng från denna baseline är 87. | INTE uppfyllt |
| LCP minst 30 % lägre på / | −72,63 % | Uppfyllt |
| Överförda byte minst 30 % lägre på / | −86,1 % | Uppfyllt |
| LCP minst 30 % lägre på /meny | −61,85 % | Uppfyllt |
| Överförda byte minst 30 % lägre på /meny | −81,21 % | Uppfyllt |
| LCP minst 30 % lägre på /om-oss | −53,71 % | Uppfyllt |
| Överförda byte minst 30 % lägre på /om-oss | −67,03 % | Uppfyllt |
| Accessibility minst 95 på alla sidor | 100, 100, 100, 100, 100, 100 i kalla/varma grupper | Uppfyllt |
| Inga critical/serious axe-regelbrott | 0 bekräftade på alla tre sidor | Automatiskt uppfyllt; manuell kontrastbedömning återstår |

Varm startsida når 98, men det resultatet används inte för att dölja att målet med kall cache missas. Inga extra körningar gjordes för att få ett bättre medianvärde.

## Axe

| Sida | Regelbrott före → efter | Critical före → efter | Serious före → efter | Incomplete efter |
|---|---:|---:|---:|---:|
| / | 10 → 0 | 2 → 0 | 4 → 0 | 1 |
| /meny | 10 → 0 | 3 → 0 | 3 → 0 | 0 |
| /om-oss | 10 → 0 | 2 → 0 | 4 → 0 | 0 |

Startsidan har en `incomplete`-regel: `color-contrast` (impact serious) för `h1` och `.hero-text`. Axe kunde inte bestämma bakgrunden eftersom hero-området innehåller en bild. Detta är inte ett bekräftat regelbrott och räknas inte som ett sådant, men kontrasten måste bedömas manuellt. Menyn och Om oss har inga incomplete-regler. Inga manuella kontrastresultat har hittats på.

## Cachebevis

Alla 15 kalla produktionskörningar hade noll direkta cacheträffar; alla 15 varma hade faktiska cacheträffar. Baseline hade motsvarande kontroll. Cacheandelen använder samma formel i båda versionerna: `requestServedFromCache`/`fromDiskCache`/prefetch/service worker bland HTTP(S)-svar. Requests i tabellen inkluderar resurser som serveras från cache; det är inte bara utgående HTTP-anrop.

- /: median 8/17 direkta cacheträffar (47,06 %); dessutom median 9 HTTP 304-återvalideringar per varm körning.
- /meny: median 8/17 direkta cacheträffar (47,06 %); dessutom median 9 HTTP 304-återvalideringar per varm körning.
- /om-oss: median 8/15 direkta cacheträffar (53,33 %); dessutom median 7 HTTP 304-återvalideringar per varm körning.

HTTP 304 betyder återvalidering och återanvändning av sparad kropp; dessa läggs inte till den befintliga direkta cacheprocenten. Därför kan mycket få överförda byte samexistera med en cacheandel under 100 %. Se [cache-evidence.json](cache-evidence.json) och de råa nätverksloggarna. JavaScript 0 överförda byte i varm körning betyder återanvändning, inte att JavaScript saknas. Komprimering och CDN fanns redan före optimeringen och tillskrivs ingen ny införandevinst.

## Avvikelser och minsta föreslagna åtgärd

- Performance på startsidan missar kall-cache-målet med en poäng. Minsta föreslagna ändring att pröva är en preload av `/images/hero.webp` i initial HTML. Den kalla Lighthouse-rapportens `lcp-discovery-insight` visar att bilden har hög prioritet men inte kan upptäckas i initialdokumentet. Ingen effekt på poängen är garanterad; ändringen måste följas av en ny mätserie innan förbättring kan påstås. Förslaget är inte implementerat.
- CLS försämrades från 0 till cirka 0,226 på menyn och från cirka 0,000944 till 0,226 på Om oss. Detta är en regression även om uppgiften inte anger en separat CLS-gräns. Lighthouse pekar främst på att footern flyttas (cirka 0,226); en mindre del kommer från typsnitt. Kort Suspense-fallback följd av riktigt sidinnehåll är en möjlig orsak. Minsta föreslagna åtgärd är att reservera utrymme för laddningsläget; orsaken behöver bekräftas före ändring.
- Gör den manuella kontrastbedömningen av hero-rubriken och ingressen. Inga fler frontendändringar har gjorts under slutmätningen.

Resultaten och metodkraven är dokumenterade, men samtliga resultatmål är inte uppfyllda: startsidans kalla Performance-mål återstår. Inga commits, pushar, merges eller taggar har gjorts i detta mätsteg.
