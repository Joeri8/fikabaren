# production: medianer av fem körningar

| Sida | Cache | Performance | Accessibility | LCP ms | TBT ms | CLS | TTFB ms | Överförda byte | Requests | JS överförda byte | Cache % |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| / | cold | 88 | 100 | 3316.64 | 216 | 0 | 16.1 | 615600 | 18 | 231959 | 0 |
| / | warm | 93 | 100 | 911.338 | 310.477 | 0 | 11.3 | 2327 | 17 | 0 | 47.059 |
| /meny | cold | 97 | 100 | 2435.797 | 0 | 0 | 17.5 | 597375 | 18 | 233129 | 0 |
| /meny | warm | 100 | 100 | 912.649 | 1.977 | 0 | 13 | 2321 | 17 | 0 | 47.059 |
| /om-oss | cold | 93 | 100 | 3164.871 | 3 | 0 | 17.5 | 624745 | 17 | 304523 | 0 |
| /om-oss | warm | 100 | 100 | 954.024 | 76.477 | 0 | 21.2 | 2066 | 16 | 0 | 50 |

## Axe

- /: 0 regelbrott, 0 berörda noder, 2 regler behöver manuell bedömning.
- /meny: 0 regelbrott, 0 berörda noder, 2 regler behöver manuell bedömning.
- /om-oss: 0 regelbrott, 0 berörda noder, 2 regler behöver manuell bedömning.

## Sidkontroll

- https://fikabaren-baseline.onrender.com/: HTTP 200, OK.
- https://fikabaren-baseline.onrender.com/meny: HTTP 200, OK.
- https://fikabaren-baseline.onrender.com/om-oss: HTTP 200, OK.
- https://fikabaren-production.onrender.com/: HTTP 200, OK.
- https://fikabaren-production.onrender.com/meny: HTTP 200, OK.
- https://fikabaren-production.onrender.com/om-oss: HTTP 200, OK.

Metod och begränsningar: se ../../README.md. Exakta värden: summary.json och summary.csv.