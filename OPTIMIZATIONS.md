# Optimeringar

Resultat, mätmetod och måluppfyllelse finns i [slutrapporten](reports/final-pr13/README.md).
Se även [screenshots före och efter](reports/screenshots/comparison.md).

## Bilder

**Problem:** Ursprungliga bilder var för stora för webben.

19 bilder konverterades till WebP och skalades ned. Bildfilerna minskade
från 28,78 MB till 369 kB lokalt. Bilder längre ned på sidan laddas med lazy
loading. Hero-bilden prioriteras och bildmått reserverar utrymme för bilderna.
Det minskar överföringen och risken för layoutförskjutningar.
[PR #6](https://github.com/Joeri8/fikabaren/pull/6).

**Slutsats:** Betydligt mindre bildfiler. Den samlade kalla överföringen på
startsidan minskade från 4 427 738 till 615 600 byte efter samtliga åtgärder;
bildoptimeringens isolerade andel av vinsten har inte mätts.

## JavaScript

**Problem:** Stor initial bundle, avstängd minifiering och onödig spårningskod.

Vites standardminifiering aktiverades. Oanvänd spårning och dess jQuery-laddning
togs bort. Sidor utanför startsidan laddas med React.lazy och Suspense, så
att bland annat diagramkoden hämtas först när den behövs.
I de lokala byggjämförelserna minskade den initiala JS-filen från 4 682,35 kB
till 1 681,08 kB; sidfiler tillkommer vid navigering.
[PR #10](https://github.com/Joeri8/fikabaren/pull/10).

**Slutsats:** Mindre initial kod och senare laddning av sidkod. Startsidan
överförde 802 621 → 231 959 JS-byte med kall cache i slutjämförelsen.

## Rendering och typsnitt

**Problem:** Dubbla fontanrop och sent upptäckt hero-bild; förskjutningar när innehåll laddades.

Det dubbla Google Fonts-anropet och blockerande CSS-importen togs bort.
Endast Lato, Playfair Display och Pacifico hämtas, med display=swap och
preconnect till fontvärdarna. CSS minskade lokalt från 106,64 till 106,47 kB.
[PR #9](https://github.com/Joeri8/fikabaren/pull/9).

Efter den första slutmätningen lades preload för hero-bilden till i HTML.
Suspense-läget fick reserverat utrymme och kampanjbannern visas direkt i
stället för efter en fördröjning. Det åtgärdade den stora CLS-försämringen
på menyn och Om oss i mätserien efteråt.
[PR #13](https://github.com/Joeri8/fikabaren/pull/13), commit a53a4b9.

**Slutsats:** Efter PR #13 gick startsidans kalla Performance från 86 till 88
och undersidornas CLS från cirka 0,226 till 0 i median. Den globala hero-preloaden
ökar dock överföringen på undersidorna; hela jämförelsen finns i slutrapporten.

## Tillgänglighet

**Problem:** Axe visade namn-, kontrast- och semantikfel på alla tre sidor.

Klickbara div/span ersattes med knappar eller länkar. Kontroller och diagram
fick namn, rubriker och landmärken förbättrades, fokusmarkering återställdes
och textfärger justerades.
[PR #11](https://github.com/Joeri8/fikabaren/pull/11).

Slutmätningen gav Accessibility 100 och 0 bekräftade axe-regelbrott på de tre
sidorna. Hero-texten och stängknappen har fortfarande axe-incomplete-fynd.
Beräknad kontrast och tillgängligt namn finns i
[granskningsunderlaget](reports/final-pr13/manual-review/README.md).
Läsbarheten i datorvy, fokusmarkeringen och stängning med Enter/mellanslag
har verifierats manuellt. Mobilvyn har inte granskats manuellt.

**Slutsats:** Bekräftade axe-regelbrott minskade från 10 till 0 per sida och
Accessibility från 42/41/50 till 100. Incomplete-fynd och mobilgranskningens
begränsning kvarstår enligt granskningsunderlaget.

## Cache och leverans

**Problem:** Direktlänkar till undersidor gav tidigare 404 och byggresurser
saknade hash och lämplig lång cachepolicy.

Hashade JS-/CSS-filer har Cache-Control: public, max-age=31536000, immutable.
HTML, version.json och filer med fasta namn har no-cache, så att de
återvalideras. SPA-rewrite till index.html gör direktlänkarna fungerande.
Hashkontrollen stoppar bygget om en fil i dist/assets saknar hash i namnet.
[PR #5](https://github.com/Joeri8/fikabaren/pull/5) och
[PR #7](https://github.com/Joeri8/fikabaren/pull/7).

HTTP-efterkontrollen på deployment a79a744 verifierade routing, cachepolicy,
gzip/Brotli och Cloudflare-svar. Komprimering och CDN fanns redan före
optimeringen. Underlag: [HTTP före](reports/devops/http-before.json),
[HTTP efter](reports/devops/http-after.json) och
[byggkontroll](reports/devops/build-assets.json).

**Slutsats:** Meny och Om oss gick från HTTP 404 till 200 vid direktbesök i
HTTP-före/efterkontrollen. Alla 15 varma slutkörningar återanvände cache;
medianen överförd JS var 0 byte. Komprimering/CDN räknas inte som nyinförda vinster.

## CI/CD och monitoring

GitHub Actions installerar beroenden, kör kontrolltester och bygger projektet.
Lighthouse-jobbet väntar på att samma commit finns publicerad; version.json
och HTML-resurserna måste matcha. Ett kallt mobilt stickprov per sida sparas
som artifact. Stickproven är trendövervakning, inte femkörnings-slutmätningar.

Monitoring kontrollerar HTTP-status och sidinnehåll var sjätte timme samt
kör Lighthouse veckovis efter aktivering. Build-artifacts sparas i sju dagar,
Lighthouse-/monitoringrapporter i 90 dagar. Viktiga resultat behöver arkiveras
innan de löper ut. Tider och tidigare bekräftade Actions-körningar finns i
[Actions-underlaget](reports/devops/actions-verification.md).

## AI-användning

OpenAI Codex användes 14–15 december 2026 för DevOps-konfiguration,
kontrollskript, körning av mätningar och sammanställning av dokumentation och
rapportbilder. Resultaten kommer från sparade Lighthouse-/axe-rapporter.
Den manuella datorgranskningen utfördes av studenten. Ett råd som behövde
rättas var att korta dokumentationen innan hela uppgiften var känd. Då
saknades obligatoriska reflektionsfrågor och vissa resultat/slutsatser per
optimering; de har nu kompletterats.

## Referenser

- [Render: routing](https://render.com/docs/redirects-rewrites) och [headers](https://render.com/docs/static-site-headers).
- [HTTP-cache](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).
- [GitHub artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data).
- [WCAG: kontrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
