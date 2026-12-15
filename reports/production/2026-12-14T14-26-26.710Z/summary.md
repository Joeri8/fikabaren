# production: medianer av fem körningar

| Sida | Cache | Performance | Accessibility | LCP ms | TBT ms | CLS | TTFB ms | Överförda byte | Requests | JS överförda byte | Cache % |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| / | cold | 86 | 100 | 3843.557 | 153 | 0.001 | 19 | 615532 | 18 | 231899 | 0 |
| / | warm | 98 | 100 | 933.235 | 172.977 | 0.001 | 15.3 | 2322 | 17 | 0 | 47.059 |
| /meny | cold | 86 | 100 | 2439.373 | 0 | 0.226 | 21.3 | 423798 | 18 | 233087 | 0 |
| /meny | warm | 89 | 100 | 914.436 | 8 | 0.226 | 24.9 | 2322 | 17 | 0 | 47.059 |
| /om-oss | cold | 82 | 100 | 3165.446 | 0 | 0.226 | 13.4 | 441304 | 16 | 304492 | 0 |
| /om-oss | warm | 89 | 100 | 952.33 | 0 | 0.226 | 16.2 | 1810 | 15 | 0 | 53.333 |

## Axe

- /: 0 regelbrott, 0 berörda noder, 1 regler behöver manuell bedömning.
- /meny: 0 regelbrott, 0 berörda noder, 0 regler behöver manuell bedömning.
- /om-oss: 0 regelbrott, 0 berörda noder, 0 regler behöver manuell bedömning.

## Sidkontroll

- https://fikabaren-baseline.onrender.com/: HTTP 200, OK.
- https://fikabaren-baseline.onrender.com/meny: HTTP 200, OK.
- https://fikabaren-baseline.onrender.com/om-oss: HTTP 200, OK.
- https://fikabaren-production.onrender.com/: HTTP 200, OK.
- https://fikabaren-production.onrender.com/meny: HTTP 200, OK.
- https://fikabaren-production.onrender.com/om-oss: HTTP 200, OK.

Metod och begränsningar: se ../../README.md. Exakta värden: summary.json och summary.csv.