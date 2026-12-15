# Screenshots före och efter

[Öppna bildjämförelsen sida vid sida](comparison.md).

Bilderna visar sparade Lighthouse-resultat från baseline 14 december och
production **a53a4b9** den 15 december 2026. De skapades från befintlig JSON med
Lighthouses rapportgenerator och Puppeteer, utan nya mätningar.

För varje sida och cacheläge visas den första körning vars Performance-poäng
motsvarar medianen av fem. Övriga mått i samma bild är enskilda körningsvärden.
Femkörningsmedianerna finns i [slutrapporten](../final-pr13/README.md).

Varje vald rapport har en Performance-bild, en Accessibility-bild, en exporterad
sidbild från mättillfället och en HTML-rapport. Den blå raden anger version,
sida, cacheläge, körning och mättid. Baseline saknar verifierad publicerad SHA
i de historiska mätdata och märks därför med miljö och datum.

## Kall cache – huvudjämförelse

| Sida | Version | Körning | Performance / Accessibility | Resultatbilder | Sida vid mätning | HTML |
|---|---|---:|---|---|---|
| / | Före: baseline | 4/5 | 67 / 42 | [Performance](before-baseline/home-cold-run-4-performance-overview.png), [Accessibility](before-baseline/home-cold-run-4-accessibility.png) | [Sidbild](before-baseline/home-cold-run-4-page-at-measurement.jpg) | [Rapport](before-baseline/home-cold-run-4.html) |
| /meny | Före: baseline | 1/5 | 76 / 41 | [Performance](before-baseline/meny-cold-run-1-performance-overview.png), [Accessibility](before-baseline/meny-cold-run-1-accessibility.png) | [Sidbild](before-baseline/meny-cold-run-1-page-at-measurement.jpg) | [Rapport](before-baseline/meny-cold-run-1.html) |
| /om-oss | Före: baseline | 4/5 | 67 / 50 | [Performance](before-baseline/om-oss-cold-run-4-performance-overview.png), [Accessibility](before-baseline/om-oss-cold-run-4-accessibility.png) | [Sidbild](before-baseline/om-oss-cold-run-4-page-at-measurement.jpg) | [Rapport](before-baseline/om-oss-cold-run-4.html) |
| / | Efter: a53a4b9 | 1/5 | 88 / 100 | [Performance](after-production-a53a4b9/home-cold-run-1-performance-overview.png), [Accessibility](after-production-a53a4b9/home-cold-run-1-accessibility.png) | [Sidbild](after-production-a53a4b9/home-cold-run-1-page-at-measurement.jpg) | [Rapport](after-production-a53a4b9/home-cold-run-1.html) |
| /meny | Efter: a53a4b9 | 1/5 | 97 / 100 | [Performance](after-production-a53a4b9/meny-cold-run-1-performance-overview.png), [Accessibility](after-production-a53a4b9/meny-cold-run-1-accessibility.png) | [Sidbild](after-production-a53a4b9/meny-cold-run-1-page-at-measurement.jpg) | [Rapport](after-production-a53a4b9/meny-cold-run-1.html) |
| /om-oss | Efter: a53a4b9 | 1/5 | 93 / 100 | [Performance](after-production-a53a4b9/om-oss-cold-run-1-performance-overview.png), [Accessibility](after-production-a53a4b9/om-oss-cold-run-1-accessibility.png) | [Sidbild](after-production-a53a4b9/om-oss-cold-run-1-page-at-measurement.jpg) | [Rapport](after-production-a53a4b9/om-oss-cold-run-1.html) |

## Varm cache – kompletterande jämförelse

| Sida | Version | Körning | Performance / Accessibility | Resultatbilder | Sida vid mätning | HTML |
|---|---|---:|---|---|---|
| / | Före: baseline | 5/5 | 68 / 42 | [Performance](before-baseline/home-warm-run-5-performance-overview.png), [Accessibility](before-baseline/home-warm-run-5-accessibility.png) | [Sidbild](before-baseline/home-warm-run-5-page-at-measurement.jpg) | [Rapport](before-baseline/home-warm-run-5.html) |
| /meny | Före: baseline | 2/5 | 81 / 41 | [Performance](before-baseline/meny-warm-run-2-performance-overview.png), [Accessibility](before-baseline/meny-warm-run-2-accessibility.png) | [Sidbild](before-baseline/meny-warm-run-2-page-at-measurement.jpg) | [Rapport](before-baseline/meny-warm-run-2.html) |
| /om-oss | Före: baseline | 1/5 | 80 / 50 | [Performance](before-baseline/om-oss-warm-run-1-performance-overview.png), [Accessibility](before-baseline/om-oss-warm-run-1-accessibility.png) | [Sidbild](before-baseline/om-oss-warm-run-1-page-at-measurement.jpg) | [Rapport](before-baseline/om-oss-warm-run-1.html) |
| / | Efter: a53a4b9 | 3/5 | 93 / 100 | [Performance](after-production-a53a4b9/home-warm-run-3-performance-overview.png), [Accessibility](after-production-a53a4b9/home-warm-run-3-accessibility.png) | [Sidbild](after-production-a53a4b9/home-warm-run-3-page-at-measurement.jpg) | [Rapport](after-production-a53a4b9/home-warm-run-3.html) |
| /meny | Efter: a53a4b9 | 1/5 | 100 / 100 | [Performance](after-production-a53a4b9/meny-warm-run-1-performance-overview.png), [Accessibility](after-production-a53a4b9/meny-warm-run-1-accessibility.png) | [Sidbild](after-production-a53a4b9/meny-warm-run-1-page-at-measurement.jpg) | [Rapport](after-production-a53a4b9/meny-warm-run-1.html) |
| /om-oss | Efter: a53a4b9 | 2/5 | 100 / 100 | [Performance](after-production-a53a4b9/om-oss-warm-run-2-performance-overview.png), [Accessibility](after-production-a53a4b9/om-oss-warm-run-2-accessibility.png) | [Sidbild](after-production-a53a4b9/om-oss-warm-run-2-page-at-measurement.jpg) | [Rapport](after-production-a53a4b9/om-oss-warm-run-2.html) |

## Övrigt underlag

[Källförteckningen](manifest.json) kopplar bilderna till rårapporter, poäng,
mättider och filhashar. Mobilmätningens inställningar ändras inte av att
själva rapporten visas i en bred webbläsarvy.

[Granskningsbilderna](../final-pr13/manual-review/README.md) omfattar original,
markerade textområden, bakgrund och fokus i mobil- och datorvy. Läsbarhet i
datorvy, fokus och tangentbordsstängning är manuellt verifierade. Mobilvyn
har endast automatiserat underlag och är inte manuellt granskad.
