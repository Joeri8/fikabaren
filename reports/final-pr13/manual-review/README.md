# Underlag för manuell tillgänglighetsgranskning

Status: **testarbetet avslutat enligt användarens instruktion**.
Användaren har 2026-12-15 bekräftat manuell verifiering av läsbarheten i
datorvy, fokusmarkeringen och stängning av erbjudandebannern med både
Enter och mellanslag på publicerad production. Detta är användarens egen
granskning och tillskrivs inte Jonatan.

**Mobilvyn har inte granskats manuellt.** För mobil används endast det
befintliga automatiserade underlaget med beräknad kontrast, tillgängligt
namn, Tab-fokus och screenshots. Inget generellt manuellt godkännande av
mobilvyn eller fullständig WCAG-överensstämmelse görs.

Kontrollerat 2026-12-15 på publicerad production, SHA
`a53a4b9aeca912a8d8b18812ab1ec33d72c3478a`. Versionsmarkör och HTML-resurser
matchade före och efter kontrollen. Edge 159.0.4402.55 via befintlig Puppeteer.
Mobil: 412 × 823 CSS-px, DPR 1,75. Skrivbord: 1440 × 1000, DPR 1.
Stängknappen kontrollerades på `/`, `/meny` och `/om-oss` i båda vyerna.
Ingen Lighthouse-serie eller ny axe-körning gjordes.

## Verifierbara observationer

| Element | Textfärg | Mobil, lägsta kontrast | Skrivbord, lägsta kontrast | Jämförelsegräns |
|---|---|---:|---:|---:|
| `.hero-title`, ”Välkommen till Fikabaren” | #fffdf9 | 3,977367:1 | 3,658961:1 | 3:1 |
| `.hero-text`, ”Nybakat, nybryggt …” | #d9c7b0 | 6,438455:1 | 7,216781:1 | 4,5:1 |
| `.promo-close`, synligt ✕ | #2a1c13 på #e8a87c | 8,103329:1 | 8,103329:1 | 4,5:1, konservativ textjämförelse |

Rubriken är 40 px i mobilvy och 80 px på skrivbord, vikt 700. Ingressen är
19,2 px, vikt 400. De beräknade värdena överstiger respektive jämförelsegräns
i de två undersökta vyerna. Detta är mätresultat, inte manuella godkännanden.
Gränser för text följer [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
Krysset kan bedömas som en funktionssymbol; textgränsen ovan är en konservativ
jämförelse och innebär ingen slutlig klassificering av symbolen.

Tillgänglighetsträdet anger rollen **button**, namnet **”Stäng erbjudandet”**,
`ignored: false` och `focusable: true`. Namnet kommer från `aria-label`.
Det synliga innehållet är tecknet ✕. Samma resultat på alla tre sidor i båda
vyerna. Knappen nåddes med Tab, matchade `:focus-visible` och fick en
3 px solid fokusram, färg `rgb(107, 66, 38)`, med 3 px offset.
Ingen faktisk skärmläsaruppläsning eller röststyrning testades. Knappen
aktiverades inte i Puppeteer-kontrollen; användaren har därefter manuellt
verifierat stängning med Enter och mellanslag.

Ett kryss som används som stängsymbol behöver inte läsas bokstavligen som
”✕” i namnet. W3C skiljer symboliska tecken från språkliga textetiketter i
[förklaringen till Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).
Axe-fyndet `label-content-name-mismatch` ska därför bedömas mot symbolens
funktion och sammanhang; det är inte i sig bevis för ett namnfel. Det
tillgängliga namnet är tekniskt verifierat. Användarens bekräftelse gäller
läsbarhet i datorvy, fokus och tangentbordsstängning; en separat manuell
namn-/röststyrningsbedömning har inte uttryckligen rapporterats.

## Granskningsområden och dokumenterat utfall

Öppna bilderna i full storlek. Magenta ramar visar de tre målområdena;
den lilla magenta rutan visar platsen för lägsta beräknade kontrast inom
textens rektanglar. Markeringarna är granskningshjälp, inte sidans fokusram.
Använd originalbilderna för att se texten utan markeringar.

| Vy | Markerade områden | Original | Verklig tangentbordsfokus |
|---|---|---|---|
| Mobil, startsida | [Granskningsbild](mobile-home-review.png) | [Original](mobile-home-original.png) | [Fokus på stängknappen](mobile-home-keyboard-focus.png) |
| Skrivbord, startsida | [Granskningsbild](desktop-home-review.png) | [Original](desktop-home-original.png) | [Fokus på stängknappen](desktop-home-keyboard-focus.png) |
| Mobil, meny | [Granskningsbild](mobile-meny-review.png) | [Original](mobile-meny-original.png) | [Fokus](mobile-meny-keyboard-focus.png) |
| Skrivbord, meny | [Granskningsbild](desktop-meny-review.png) | [Original](desktop-meny-original.png) | [Fokus](desktop-meny-keyboard-focus.png) |
| Mobil, Om oss | [Granskningsbild](mobile-om-oss-review.png) | [Original](mobile-om-oss-original.png) | [Fokus](mobile-om-oss-keyboard-focus.png) |
| Skrivbord, Om oss | [Granskningsbild](desktop-om-oss-review.png) | [Original](desktop-om-oss-original.png) | [Fokus](desktop-om-oss-keyboard-focus.png) |

| Kontroll | Datorvy | Mobilvy |
|---|---|---|
| Hero-rubrik och ingress, läsbarhet | Manuellt verifierad av användaren | Endast automatiserad kontrastberäkning och screenshots; inte manuellt granskad |
| Fokusmarkering på stängknappen | Manuellt verifierad av användaren; sparad Tab-fokusbild finns | Automatiserad Tab-kontroll och fokusbild; inte manuellt granskad |
| Stängning av erbjudandebannern | Användaren har verifierat både Enter och mellanslag | Ingen separat manuell mobilkontroll rapporterad |
| Tillgängligt namn ”Stäng erbjudandet” | Verifierat via tillgänglighetsträdet | Verifierat via tillgänglighetsträdet |

Magenta markeringar identifierar rubrik, ingress och stängknapp. På mobilen
ligger krysset nära slutet av bannerns första textrad; bilderna dokumenterar
placeringen utan att en manuell bedömning av mobilvyn påstås.

## Beräkningsmetod och begränsningar

DOM, computed styles, textradernas `Range.getClientRects()` och CDP:s
tillgänglighetsträd sparas i [inspection.json](inspection.json).
Efter att typsnitt, relevanta bilder och ändliga animationer hade färdigställts
togs en originalskärmbild. Endast måltextens färg gjordes därefter transparent
i den lokala webbläsarsessionen, utan layoutändring. En separat `*-background.png`
visar bildbakgrunden och dess beskärning exakt där texten låg. Den tillfälliga
stilen togs bort före gransknings- och fokusbilderna. Ingen källkod eller
publicerad webbplats ändrades.

PNG-bilderna avkodades i webbläsarens canvas. Varje bakgrundspixel inom
textradernas rektanglar jämfördes med computed textfärg, med WCAG:s
sRGB-linjärisering och relativa luminans: `(Lljus + 0,05) / (Lmörk + 0,05)`.
CSS-koordinater skalades med bildens faktiska pixelbredd/viewportbredd.
Minsta och största kvot, pixelantal och svagaste pixelns koordinater/färg
finns i JSON. Jämförelsen använder orundade kvoter.

Detta är en konservativ kontroll över textrutornas bakgrund, inklusive
mellanrum, inte en exakt mask av bokstävernas målade konturer. Textfärgen
tas från CSS i stället för kantutjämnade bokstavspixlar. Metoden verifierar
endast fångade vyer och det färdigladdade tillståndet, inte alla skärmbredder,
zoomlägen, användarinställningar eller animationstillstånd. Vid visuell
inspektion av original- och granskningsbilderna fanns måltexten synlig;
magenta markeringar finns endast i granskningsbilderna.

Underlaget kompletterar de sparade axe-incomplete-fynden. Användarens
bekräftelse ovan kompletterar observationerna; ursprungliga `inspection.json`
bevaras som historiskt automatiserat underlag och dess väntande manuella
status avser fångsttillfället. Slutstatus dokumenteras separat i
[user-confirmation.json](user-confirmation.json). Inga nya tester eller
mätningar gjordes när dokumentationen färdigställdes.
