/**
 * Alle klantgegevens op één plek.
 * Prijzen, kaarten en foto's staan hier NIET: die past Wendy zelf aan via Pages CMS (src/data/).
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://demoekes.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://de-moekes.nick-c6f.workers.dev',
  /** Bij de livegang op true zetten: dan test de klikronde het echte domein */
  live: false,
  name: 'De Moekes',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'Feestzaal, feestelijke buffetten en koffietafels in Essen. Kom je Bij De Moekes, dan voelt het een beetje als thuiskomen.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    person: 'Wendy Koevoets',
    email: 'info@demoekes.be',
    phone: '04 98 11 18 72',
    phoneHref: 'tel:+32498111872',
    /** Adres van de feestzaal */
    address: {
      street: 'Moerkantsebaan 285a',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: 'BE0677.878.164',
    /** Rekeningnummer in de footer. Dat voor de waarborg staat in src/data/zaalhuur.yml. */
    iban: 'BE02 7360 3595 5540',
  },

  /** Wettelijke vermeldingen (overgenomen van de pagina Imprint op de vorige site) */
  legal: {
    company: 'De Moekes VOF',
    address: 'Zwartven 21, 2910 Essen, België',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Feestzaal', href: '/feestzaal-bij-de-moekes/' },
    { label: 'Feestelijke buffetten', href: '/feestelijke-buffetten/' },
    { label: 'Koffietafels', href: '/koffietafels/' },
    { label: 'Info & prijzen', href: '/info-prijzen/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Contact', href: '/contact/' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Allebei leeg = geen trackers en geen cookiebanner (standaard). */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /** Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven. */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-23',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
