# Tillgänglighetsgranskning

Production **a53a4b9**, 15 december 2026. Studenten har manuellt verifierat
läsbarheten i datorvy, fokusmarkeringen och stängning av erbjudandebannern
med både Enter och mellanslag. **Mobilvyn har inte granskats manuellt**;
där används befintligt automatiserat underlag.

## Beräknad kontrast

| Element | Textfärg | Mobil | Dator | Jämförelsegräns |
|---|---|---:|---:|---:|
| Hero-rubrik | #fffdf9 | 3,98:1 | 3,66:1 | 3:1 |
| Ingress | #d9c7b0 | 6,44:1 | 7,22:1 | 4,5:1 |
| Stängkryss | #2a1c13 på #e8a87c | 8,10:1 | 8,10:1 | 4,5:1 som konservativ textjämförelse |

Rubriken är 40 px i mobil och 80 px på dator, vikt 700. Ingressen är 19,2 px,
vikt 400. Värdena överstiger [textgränserna i WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
i de två undersökta vyerna.

Puppeteer-kontrollen använde Edge med mobilvy 412 × 823, DPR 1,75, och datorvy
1440 × 1000, DPR 1. Måltexten gjordes tillfälligt transparent i webbläsaren
för att läsa den renderade bakgrundens pixlar. Lägsta kontrast beräknades
över textradernas rektanglar med CSS-textfärgen och WCAG:s luminansformel.
Det är en konservativ beräkning även över mellanrum, inte en exakt bokstavsmask.
Resultaten gäller fångade vyer, inte alla skärmbredder eller zoomlägen.

## Stängknappen

Tillgänglighetsträdet anger rollen button och namnet **”Stäng erbjudandet”**
från aria-label på alla tre sidor, i båda vyerna. Knappen nåddes med Tab och
fick en 3 px brun fokusram med 3 px offset. Studenten har därefter verifierat
fokus och aktivering med Enter/mellanslag manuellt. Skärmläsaruppläsning och
röststyrning testades inte.

Axe anger incomplete för kontrast och etikett/namn. Ett symboliskt kryss behöver
inte återges bokstavligen i namnet; [W3C:s förklaring](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
skiljer symboler från textetiketter. Namnet är tekniskt verifierat, men ingen
separat manuell namn-/röststyrningsbedömning har rapporterats.

## Bilder

Magenta ramar markerar målområdena, små rutor visar den svagaste uppmätta
bakgrundspunkten. Originalen saknar dessa markeringar. Fokusbilderna visar
den verkliga fokusramen.

| Vy | Markerade områden | Original | Verklig tangentbordsfokus |
|---|---|---|---|
| Mobil, startsida | [Granskningsbild](mobile-home-review.png) | [Original](mobile-home-original.png) | [Fokus på stängknappen](mobile-home-keyboard-focus.png) |
| Skrivbord, startsida | [Granskningsbild](desktop-home-review.png) | [Original](desktop-home-original.png) | [Fokus på stängknappen](desktop-home-keyboard-focus.png) |
| Mobil, meny | [Granskningsbild](mobile-meny-review.png) | [Original](mobile-meny-original.png) | [Fokus](mobile-meny-keyboard-focus.png) |
| Skrivbord, meny | [Granskningsbild](desktop-meny-review.png) | [Original](desktop-meny-original.png) | [Fokus](desktop-meny-keyboard-focus.png) |
| Mobil, Om oss | [Granskningsbild](mobile-om-oss-review.png) | [Original](mobile-om-oss-original.png) | [Fokus](mobile-om-oss-keyboard-focus.png) |
| Skrivbord, Om oss | [Granskningsbild](desktop-om-oss-review.png) | [Original](desktop-om-oss-original.png) | [Fokus](desktop-om-oss-keyboard-focus.png) |

Exakta pixelvärden, DOM-uppgifter och tillgänglighetsträd finns i
[inspection.json](inspection.json). Filens manuella status avser
fångsttillfället. Den senare [manuella bekräftelsen](user-confirmation.json)
gäller studentens egen kontroll och tillskrivs inte Jonatan.
