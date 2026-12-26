# De Moekes (demoekes.be)

Statische site voor Feestzaal Bij De Moekes, gebouwd op `billie-astro-starter` en gepubliceerd via de Cloudflare Worker `de-moekes`. Elke push naar `main` gaat online.

## Wat past Wendy zelf aan (Pages CMS)

| In Pages CMS | Bestand | Pagina |
|---|---|---|
| Zaal huren (Info & prijzen) | `src/data/zaalhuur.yml` | `/info-prijzen/` (contract ook in de footer) |
| Buffetten | `src/data/buffetten.yml` | `/feestelijke-buffetten/` |
| Avondhapjes | `src/data/avondhapjes.yml` | `/feestelijke-buffetten/` |
| Drankenkaart groepsbuffet | `src/data/drankenkaart-groep.yml` | `/feestelijke-buffetten/` |
| Drankenkaart privézaalhuur | `src/data/drankenkaart-prive.yml` | `/feestelijke-buffetten/` |
| Koffietafels | `src/data/koffietafels.yml` | `/koffietafels/` |
| Uitleg groepsbuffetten | `src/data/buffet-info.yml` | `/feestelijke-buffetten/` |
| Foto's homepage | `src/data/fotos-home.yml` | `/` |
| Foto's feestzaal | `src/data/fotos-feestzaal.yml` | `/feestzaal-bij-de-moekes/` |
| Foto's buffetten | `src/data/fotos-buffetten.yml` | `/feestelijke-buffetten/` |

Klopt er iets niet (bv. een lege prijs), dan mislukt de build en blijft de vorige versie online.

## Wat staat in de code

- Contactgegevens, adres, rekeningnummer in de footer, menu: `src/site.config.ts`
- Huisstijl: `src/styles/tokens.css`
- Andere teksten: `src/pages/`
- Oude URL's: `public/_redirects`

## Livegang

- [ ] `live: true` in `src/site.config.ts` en `noindex` weg in `src/pages/index.astro`
- [ ] Domein koppelen aan de Worker; mailrecords (Microsoft 365) ongemoeid laten
- [ ] Always Use HTTPS en Cloudflare Web Analytics aan

## Lokaal

```bash
npm install
npm run dev
npm run check && npm run build
KLIKRONDE_URL=http://localhost:8099 npm run klikronde
```
