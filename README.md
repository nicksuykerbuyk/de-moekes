# Billie Branding – Astro starter

Technisch fundament voor statische klantsites op Cloudflare. Dit is **geen kant-en-klare site**: zoals bij de Bricks blueprint zitten hier alleen header, footer, enkele standaardsecties en de techniek in. De homepage en de andere pagina's bouwen we per klant zelf.

## Wat zit erin

| Onderdeel | Waar |
|---|---|
| Klantgegevens, menu, formulier, mailverzending, analytics, privacy | `src/site.config.ts` |
| Huisstijl: kleuren, spacing, afrondingen | `src/styles/tokens.css` |
| Lettertypes (automatisch zelf gehost) | `astro.config.mjs` → `fonts` |
| Basisstijlen en hulpklassen (`.container`, `.section`, `.btn`, `.stack`, `.prose`) | `src/styles/global.css` |
| Layout met SEO, header, footer en cookiebanner | `src/layouts/BaseLayout.astro` |
| Standaardsecties: CTA, contactblok, FAQ, galerij met lightbox | `src/components/sections/` |
| Contactformulier (Turnstile, verzendlimiet, SMTP of Brevo) | `ContactForm.astro`, `src/pages/api/contact.ts`, `src/lib/mail.ts` |
| Privacyverklaring, automatisch opgebouwd uit de config | `src/pages/privacy.astro` |
| Beveiligingsheaders (HSTS, CSP, …) | `public/_headers` |
| 301-doorverwijzingen | `public/_redirects` |
| Vaste velden voor diensten, realisaties en blog (zoals ACF) | `src/content.config.ts` |
| 404, bedankt, robots.txt, sitemap | `src/pages/` + automatisch |

## Werkwijze per klant

1. **Repo aanmaken:** op GitHub "Use this template" en de repo naar de klant noemen (bv. `gotink-schilderwerken`).
2. **Basis invullen:** `site.config.ts`, `tokens.css` en de lettertypes in `astro.config.mjs`. Logo in `/public` en in `Header.astro`.
3. **Pagina's bouwen:** homepage en andere pagina's vrij in `src/pages/`. Secties die alleen voor deze klant zijn in `src/components/sections/`.
4. **Herhalende inhoud** (diensten, realisaties, blog): markdown in `src/content/<collectie>/`. Ongebruikte collecties weghalen uit `content.config.ts`.
5. **Foto's:** in `src/assets/` (niet in `public/`) en tonen met `<Image>` of `<Picture>` uit `astro:assets`. Astro maakt er tijdens de build WebP/AVIF in de juiste maten van. Originelen vooraf verkleinen tot max. ± 2400 px breed.
6. **Cloudflare:**
   - Worker koppelen aan de repo (build `npm run build`, deploy `npx wrangler deploy`) en de naam in `wrangler.jsonc` aanpassen.
   - `namespace_id` van de verzendlimiet in `wrangler.jsonc` uniek maken.
   - Turnstile-widget aanmaken; site key in `site.config.ts`.
   - Secrets instellen: `TURNSTILE_SECRET_KEY` + `SMTP_PASSWORD` (bij `provider: 'smtp'`) of `BREVO_API_KEY` (bij `provider: 'brevo'`).
7. **Bij een overzet van een bestaande site:** alle oude URL's doorverwijzen in `public/_redirects`.
8. **Live zetten:** domein bij `routes` in `wrangler.jsonc`, `site.url` invullen, `noindex` op de homepage weghalen. Zet in Cloudflare bij de zone **Always Use HTTPS** aan (SSL/TLS → Edge Certificates), anders blijft `http://` gewoon laden zonder doorverwijzing.
9. **Meten:**
   - **Cloudflare Web Analytics (standaard, altijd):** in Cloudflare → Web Analytics staat de zone normaal al. Zet ze op **Enable** (niet "Enable, excluding visitor data in the EU": dan meet je geen Belgische bezoekers). Cloudflare voegt het script automatisch in; de CSP in `public/_headers` laat het al toe. Geen cookies, dus geen cookiebanner.
   - Search Console (domeineigendom, verificatie via DNS-TXT in Cloudflare, `sitemap-index.xml` indienen) en site toevoegen aan de uptime-monitoring.
   - Google Analytics of de Meta-pixel alleen als de klant het echt nodig heeft: id in `site.config.ts` → `analytics` (dan verschijnt de cookiebanner; de scripts laden pas na "Aanvaarden"). GA4 koppelen aan Search Console.

## Mailverzending

- **`smtp`** (standaard): via de eigen mailbox van de klant, bv. een `website@`-adres bij MXroute. Poort 465 (TLS) of 587 (STARTTLS). De afzender moet het adres van die mailbox zijn.
- **`brevo`**: via de Brevo API, met een geverifieerde afzender.

Het formulier slaat niets op: de gegevens gaan alleen door naar de mailbox.

## GDPR: cookies en privacy (vervangt Complianz)

Standaard heeft een site **geen cookiebanner nodig**: Cloudflare Web Analytics werkt zonder cookies, lettertypes staan op de site zelf en er laadt niets van Google of Meta. De privacyverklaring (`/privacy`) bouwt zichzelf op uit `site.config.ts`.

- **Cookiebanner** (`CookieBanner.astro`): verschijnt alleen als `analytics.ga4Id` of `analytics.metaPixelId` ingevuld is. Volgt de cookie-checklist van de GBA: niets laden vóór toestemming, "Weigeren" en "Aanvaarden" even opvallend op dezelfde laag, keuze te wijzigen via "Cookie-instellingen" in de footer, na 6 maanden opnieuw vragen.
- **YouTube, Google Maps, … insluiten:** altijd via `<Embed>` (laadt pas na een klik, dus geen banner nodig):
  ```astro
  <Embed type="youtube" id="VIDEO_ID" title="Rondleiding in de zaak" />
  <Embed type="maps" src="https://www.google.com/maps/embed?pb=…" title="Kaart naar de zaak" />
  ```
  Daarna het domein toevoegen aan `frame-src` in `public/_headers` (YouTube: `https://www.youtube-nocookie.com`, Maps: `https://www.google.com`) en `'youtube'` / `'maps'` in `privacy.embeds` zetten.
- **Andere diensten** (Calendly, een boekingstool, …): `<Embed type="iframe" provider="Calendly" …>`, domein in de CSP en de dienst bij `privacy.extraProcessors`.

De Content-Security-Policy in `public/_headers` laat alleen de eigen site, Cloudflare (Web Analytics, Turnstile) en Google Analytics toe.

## Checklist voor de livegang

- [ ] `site.url` = het echte domein
- [ ] Echte Turnstile-sleutels (de testsleutel uit de starter laat alles door)
- [ ] Formulier getest: mail komt aan, reply-to is de bezoeker
- [ ] `privacy.retention` en `privacy.updated` ingevuld, `embeds` en `extraProcessors` volledig
- [ ] `og-image.jpg` (1200×630) en favicon van de klant
- [ ] Geen `noindex` meer op pagina's die gevonden moeten worden
- [ ] Doorverwijzingen voor oude URL's (bij een overzet)
- [ ] Cloudflare **Always Use HTTPS** staat aan: `http://domein.be` verwijst door naar `https://`
- [ ] Search Console geverifieerd en sitemap ingediend
- [ ] Cloudflare Web Analytics op **Enable** (niet de EU-uitsluiting) en na de livegang komen er bezoeken binnen
- [ ] GA4 / Meta-pixel alleen indien nodig (leeg = geen cookiebanner)
- [ ] Uptime-monitoring toegevoegd

## Lokaal

```bash
npm install
npm run dev        # ontwikkelserver
npm run build      # bouwen naar dist/
npm run check      # typecontrole
npm run preview    # gebouwde site + formulier lokaal draaien (wrangler)
```

Formulier lokaal testen: kopieer `.dev.vars.example` naar `.dev.vars`.

## Verbeteringen aan de starter

Een sterke sectie die je bij een klant bouwde en die herbruikbaar is? Zet een generieke versie in `src/components/sections/` van deze starter. Bestaande klantsites krijgen die niet automatisch: het is een gereedschapskist, geen gedeelde codebase.

> De privacyverklaring is een sjabloon en geen juridisch advies: laat het één keer nalezen.
