# Changelog

## Unreleased

### Tillagt

- Automatiserade Lighthouse-/axe-baselinemätningar och rårapporter (redan i main).
- Kontrollskript för HTTP-headers och hashade byggresurser.
- Dokumentation av DevOps-ändringar, verifiering och AI-användning i OPTIMIZATIONS.md.
- GitHub Actions för installation, bygge och publicerad Lighthouse med befintligt mätskript.
- Commit-/resursmarkör som stoppar mätning av fel publicerad version.
- Separat CI-läge för enstaka stickprov; vanliga femkörningsmätningar behålls.

### Ändrat – förberett, inte verifierat i drift

- Production-konfiguration för SPA-rewrite och cache, med lång cache enbart
  för hashade assets. Vites filnamnsmallar använder innehållshash.

### Kvar före slutversion

- Granska/merga ändringar, tillämpa production-inställningar i Render och
  verifiera verkliga efterheaders.
- Merga och publicera Jonatans frontendoptimeringar före slutmätningen.
- Kör slutmätning med befintligt mätskript och dokumentera jämförelsen.
- Skapa sluttagg först efter granskning. Inga befintliga taggar ändras.
