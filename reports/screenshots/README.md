# Före och efter – screenshots från sparade mätresultat

Öppna [bildjämförelsen sida vid sida](comparison.md) för de tre sidornas
Performance- och Accessibility-resultat med kall cache.

Bilderna visar befintliga mätningar. Inga nya Lighthouse-/axe-mätningar eller besök på den publicerade sajten gjordes för att skapa dem. HTML-rapporterna genererades med den installerade Lighthouse-versionens officiella rapportgenerator (13.8.0); Puppeteer tog bilder av lokala rapporter.

## Inventering och versioner

- Baseline 2026-12-14: 30 Lighthouse-JSON, 30 nätverksloggar, tre axe-rapporter och verifierade sammanfattningar. Varje Lighthouse-rapport har en inbäddad slutbild; tidigare fanns inga fristående Lighthouse-resultatbilder.
- Senaste optimerade mätserie 2026-12-15: samma omfattning, verifierad publicerad commit `a53a4b9aeca912a8d8b18812ab1ec33d72c3478a` efter PR #13.
- Gårdagens mellanresultat före PR #13 finns i `reports/production/2026-12-14T14-26-26.710Z` och `reports/final/`; dessa används inte som slutligt efter-resultat.
- 24 befintliga PNG-bilder i [manual-review](../final-pr13/manual-review/README.md): original, markerade områden, bakgrund och tangentbordsfokus för mobil/skrivbord på de tre produktionssidorna. Ingen motsvarande historisk skrivbordsvy av baseline finns. Sidbilderna nedan är i stället autentiska mobilbilder från mättillfällena.

Baseline saknar verifierad publicerad SHA i den historiska mätningen. Lokal Git-SHA i metadata och baseline-taggen är inte bevis för driftsatt SHA; bilden märks därför med baseline-URL och mättid. Efter-versionens SHA styrks av slutmätningens versions-/resurskontroller.

## Urval och tolkning

För varje sida, cacheläge och version används den första körning vars Performance-poäng motsvarar medianen av fem. Accessibility-poängen visas från samma oförändrade rapport. En sådan körning är inte samtidigt median för varje annat mått. Alla fem mätningar ingår fortsatt i [slutrapportens jämförelse](../final-pr13/README.md).

Varje rapport har två resultatbilder: Performance-översikt (som också visar båda kategoripoängen) och Accessibility-detaljer. Sidbilden är rapportens inbäddade `final-screenshot`, exporterad utan ny fotografering eller bildbearbetning; upplösningen begränsas av originalrapporten. HTML kan öppnas lokalt för hela auditlistan. Den blå informationsraden på PNG-bilderna tillhör dokumentationen, inte Lighthouse eller själva webbplatsen.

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

## Spårbarhet och avgränsning

[manifest.json](manifest.json) innehåller källa, SHA-256 för rårapport och exporterad sidbild, mättid, URL, version, vald körning, poäng och alla gruppmedianer. Bilderna skapades senare än mättillfällena; datumen på informationsraden avser de historiska mätningarna.

De sparade mobilinställningarna är 412 × 823, DPR 1,75, simulerad Slow 4G och CPU-faktor 4. Att rapportbilderna fångas i en bred webbläsarvy ändrar inte mätningens mobilprofil.

**Manuell status:** Användaren har verifierat läsbarheten i datorvy, fokusmarkeringen och stängning med Enter och mellanslag. Mobilvyn har inte granskats manuellt och stöds endast av befintligt automatiserat underlag. Accessibility 100 är ett automatiskt resultat. Se [granskningsutfallet](../final-pr13/manual-review/README.md).

Screenshots skapades från befintliga mätdata utan nya mätningar eller källkodsändringar. Bilder och slutresultat inkluderas nu i dokumentations-PR. Baseline, tidigare råresultat och manuella granskningsbilder bevaras oförändrade.
