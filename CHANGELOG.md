# Changelog

## Unreleased

### Optimeringar

- 19 bilder konverterade till WebP, med anpassade storlekar, lazy loading och bildmått.
- Minifiering och uppdelning av JavaScript per sida; gammal spårning och jQuery-laddning borttagna.
- Dubbla fontanrop borttagna; font-display och preconnect används.
- Semantiska kontroller, tillgängliga namn, landmärken, kontrast och fokusmarkering förbättrade.
- Hero-preload, reserverat laddningsutrymme och direkt synlig kampanjbanner i PR #13.

### Leverans och uppföljning

- Hashade byggresurser, cachepolicy och SPA-routing på Render.
- CI med bygg- och versionskontroll samt publicerade Lighthouse-stickprov.
- HTTP-monitoring var sjätte timme och veckovis Lighthouse.

### Slutresultat – 15 december 2026

- Production a53a4b9: fem kalla och fem varma Lighthouse-mätningar per sida samt axe på tre sidor.
- Kall Performance: 88 på startsidan, 97 på menyn och 93 på Om oss. Accessibility: 100 på alla sidor.
- Kall CLS-median: 0,000490 / 0 / 0. Tidigare numeriska och automatiska mål uppfyllda.
- Läsbarhet i datorvy, fokus och stängning med Enter/mellanslag manuellt verifierade. Mobilvyn är inte manuellt granskad.
- [Slutrapport](reports/final-pr13/README.md) och [screenshots före/efter](reports/screenshots/comparison.md). Tidigare rapporter och baseline är bevarade.
