# Instructies voor Claude

Dit is demoekes.be (De Moekes, Essen), gebouwd op de Astro-starter van Billie Branding. Lees eerst `README.md`.

**Pages CMS:** Wendy past prijzen, menu's, afspraken, foto's en het verhuurcontract zelf aan. Die inhoud staat in `src/data/*.yml`, de velden in `.pages.yml` en de controle in `src/content.config.ts`: wijzig die drie altijd samen, want een veld dat niet in `.pages.yml` staat, verdwijnt zodra Wendy opslaat. Haal altijd eerst de laatste versie van `main` op, want zij schrijft er rechtstreeks naar.

## Uitgangspunten

- **Geen sjabloonsite.** Homepage en pagina's worden per klant op maat ontworpen. Kopieer geen pagina-opbouw van een andere klant tenzij Nick dat vraagt.
- **Huisstijl alleen via `src/styles/tokens.css`.** Gebruik in componenten altijd de CSS-variabelen (`var(--color-primary)`, `var(--space-m)`, …), nooit losse kleurcodes of pixelmaten.
- **Klantgegevens alleen via `src/site.config.ts`.** Geen telefoonnummers, adressen of e-mailadressen hardcoderen in pagina's.
- **Niets verzinnen** in klantteksten: alleen info die Nick gaf of die in de bronnen staat.
- Componenten zijn `.astro` met scoped `<style>`. Geen extra frameworks (React, Tailwind, …) tenzij Nick erom vraagt.
- Favicon: `public/favicon.svg` per klant aanpassen en daarna `npm run icons` (maakt het iPhone-icoon `apple-touch-icon.png`).
- Lettertypes alleen via de Fonts API in `astro.config.mjs` (Astro host ze zelf). Nooit een `<link>` naar Google Fonts of een ander extern CDN (GDPR).
- Foto's in `src/assets/` en tonen met `<Picture formats={['avif', 'webp']}>` uit `astro:assets` (kleinste bestanden), altijd met een zinvolle `alt`. Originelen vooraf verkleinen tot max. ± 2400 px.
- Iets extern ingesloten (Maps, YouTube, …)? Altijd via `<Embed>` (laadt pas na een klik), domein toevoegen aan `frame-src` in `public/_headers` en `privacy.embeds` (of `privacy.extraProcessors`) aanvullen. Nooit een losse `<iframe>` of extern script die meteen laadt.
- Trackers (GA4, Meta-pixel) alleen via `site.analytics`: dan verschijnt de cookiebanner en laden ze pas na toestemming. Geen trackers = geen banner.
- Bij een overzet van een bestaande site: alle oude URL's doorverwijzen in `public/_redirects`.
- Herhalende inhoud via de collecties in `src/content.config.ts`; eenmalige pagina's vrij in `src/pages/`.

## Techniek

- Astro (static) + `@astrojs/cloudflare`. Alle pagina's worden vooraf gebouwd. Er is geen contactformulier (mail zit bij Microsoft 365, niet in ons beheer).
- Publiceren gebeurt via de Cloudflare Worker die aan de repo gekoppeld is: elke push naar `main` gaat live, andere branches krijgen een previewlink.
- Controleer na wijzigingen altijd met `npm run check` en `npm run build`.

## Controle vóór je zegt dat iets klaar is

Een screenshot is geen test. Klik alles echt aan op de preview (workers.dev), op desktopbreedte (± 1440 px) én op gsm-breedte (± 390 px):

- Elke knop en link in header, footer en pagina's, **op elke pagina waar hij staat** (ook de homepage): gebeurt er zichtbaar iets en kom je op de juiste plek?
- Gsm-menu: opent, sluit, de links werken.
- Galerij: foto opent gecentreerd, vorige/volgende, pijltjestoetsen, sluiten met kruisje, Escape en klik ernaast.
- Formulieren: verplichte velden, foutmeldingen, Turnstile zichtbaar. Een echte verzending gaat naar de mailbox van de klant: alleen na ok van Nick.
- Cookiebanner: verschijnt, keuze blijft bewaard.

Pas daarna "klaar" melden, en zeggen wat niet getest kon worden.

**Automatische klikronde:** `tests/klikronde.spec.ts` draait na elke push naar `main` op GitHub (desktop + gsm) en mailt bij een fout. Lokaal: `KLIKRONDE_URL=<adres> npm run klikronde`. Vul `previewUrl` in `site.config.ts` in zolang de site niet live is. Ze vervangt de handmatige ronde niet: ze vangt technische fouten (dode links, knoppen die niets doen, lightbox, formuliercontrole, kapotte foto's, JavaScript-fouten), niet of iets logisch is voor een bezoeker.
