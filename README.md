# Fikabaren ☕

Fikabaren är webbplatsen för ett litet hantverksbageri och kafé. Applikationen är byggd med
**React** och **Vite** och används som utgångspunkt i gruppuppgiften *Produktionsoptimerad frontend*.

## Inlämning

- [Teknisk rapport, två sidor (PDF)](reports/TECHNICAL-REPORT.pdf), [textversion](reports/TECHNICAL-REPORT.md).
- [Screenshots före och efter](reports/screenshots/comparison.md).
- [Fullständiga mätresultat](reports/final-pr13/README.md).
- [Optimeringar och AI-redovisning](OPTIMIZATIONS.md).
- [Baseline på Render](https://fikabaren-baseline.onrender.com).
- [Optimerad version på Render](https://fikabaren-production.onrender.com).

Mätningarna avser production a53a4b9. Versionstaggarna v0.2.0 och v1.0.0
återstår; v0.1.0-baseline finns. Mobilvyn har inte granskats manuellt.

## Sidor

| Route | Innehåll |
| --- | --- |
| `/` | Startsida med hero, veckans favoriter, galleri, recensioner och nyhetsbrev |
| `/meny` | Hela menyn med sök, sortering och kategorifilter |
| `/meny/:id` | Produktsida, t.ex. `/meny/kanelbulle` |
| `/om-oss` | Historia, statistik (diagram) och personal |
| `/kontakt` | Kontaktformulär och karta |
| `/varukorg` | Varukorg (sparas i `localStorage`) |

## Kom igång

Kräver Node.js 20.19 eller senare (se `.nvmrc`).

```bash
npm install
npm run dev       # utvecklingsserver på http://localhost:5173
npm run build     # produktionsbygge till dist/
npm run preview   # servera produktionsbygget på http://localhost:4173
```

Mät alltid prestanda mot **produktionsbygget** (`npm run preview` eller den publicerade sajten),
aldrig mot utvecklingsservern.

## Publicera på Render

Fikabaren är en Single Page Application och publiceras som en **Render Static Site**:

- **Build command:** `npm ci && npm run build && node scripts/check-assets.mjs && node scripts/write-version.mjs`
- **Publish directory:** `dist`
- **Rewrite rule:** `/*` → `/index.html` (krävs för att direktlänkar som `/meny` ska fungera)

En `render.yaml` med den nuvarande konfigurationen finns i roten. Ni kan använda den som
Blueprint eller skapa tjänsterna manuellt i Render Dashboard. Kom ihåg att uppgiften kräver
**två** tjänster: en för branchen `baseline` och en för `main`.

## Projektstruktur

```
├── index.html            # HTML-mall
├── public/               # statiska filer (bilder, skript, favicon)
├── src/
│   ├── components/       # återanvändbara komponenter
│   ├── context/          # varukorgens state
│   ├── data/             # produkter och recensioner
│   ├── pages/            # en komponent per route
│   ├── utils/            # formatering och rekommendationer
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── render.yaml
└── vite.config.js
```

Bilderna är illustrationer genererade för kursen och får användas fritt inom uppgiften.

## Bildoptimering

19 bilder konverterades till WebP och anpassades i storlek. Lazy loading, bilddimensioner och
hög laddningsprioritet för hero-bilden implementerades. Den totala filstorleken minskade från
28,78 MB till 369 kB. Webbplatsen har testats visuellt och `npm run build` fungerar.
