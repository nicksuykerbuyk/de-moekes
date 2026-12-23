// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config';

export default defineConfig({
  // Commit van deze build (Cloudflare Workers Builds), zichtbaar op /build.txt voor de automatische klikronde.
  vite: { define: { __BUILD_ID__: JSON.stringify(process.env.WORKERS_CI_COMMIT_SHA ?? 'lokaal') } },
  site: site.url,
  // Alle pagina's worden vooraf als HTML gebouwd (deze site heeft geen contactformulier).
  output: 'static',
  // Geen sessies nodig (scheelt een KV-namespace per site).
  session: false,
  // Pagina's vooraf laden zodra een link in beeld komt (ook op gsm), zodat een klik meteen opent.
  // Alleen de HTML wordt opgehaald; Astro slaat het over bij "databesparing" of trage verbindingen.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // Afbeeldingen worden tijdens de build geoptimaliseerd, geen Cloudflare Images nodig.
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [
    sitemap({
      filter: (page) => !['/privacy/', '/wettelijke-vermeldingen/', '/404/'].some((p) => page.endsWith(p)),
    }),
  ],

  /** Lettertypes zoals op de vorige site, uit npm-pakketten: Astro host ze op de site zelf (GDPR-proof). */
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Lato',
      cssVariable: '--font-brand-body',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2'] },
          { weight: 400, style: 'italic', src: ['./node_modules/@fontsource/lato/files/lato-latin-400-italic.woff2'] },
          { weight: 700, style: 'normal', src: ['./node_modules/@fontsource/lato/files/lato-latin-700-normal.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Playfair Display',
      cssVariable: '--font-brand-heading',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { weight: '400 900', style: 'normal', src: ['./node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2'] },
          { weight: '400 900', style: 'italic', src: ['./node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2'] },
        ],
      },
    },
  ],
});
