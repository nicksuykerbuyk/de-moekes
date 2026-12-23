/**
 * Alles rond toestemming (cookiebanner) en ingesloten inhoud, afgeleid uit site.config.ts.
 * Gebruikt door de cookiebanner, de footer en de privacyverklaring.
 */
import { site } from '../site.config';

const { ga4Id, metaPixelId } = site.analytics;

/** Alleen als er een tracker ingevuld is, verschijnt de cookiebanner. */
export const needsConsent = Boolean(ga4Id || metaPixelId);

export const embedLabels = {
  youtube: { provider: 'YouTube', kind: 'video' },
  maps: { provider: 'Google Maps', kind: 'kaart' },
} as const;

/** Verwerkers voor de privacyverklaring die uit trackers en ingesloten inhoud volgen. */
export const consentProcessors: { name: string; purpose: string; url: string }[] = [
  ...(ga4Id
    ? [{ name: 'Google Ireland Ltd. (Google Analytics)', purpose: 'bezoekersstatistieken, alleen na jouw toestemming', url: 'https://policies.google.com/privacy' }]
    : []),
  ...(metaPixelId
    ? [{ name: 'Meta Platforms Ireland Ltd. (Meta-pixel)', purpose: 'meten van onze advertenties op Facebook en Instagram, alleen na jouw toestemming', url: 'https://www.facebook.com/privacy/policy/' }]
    : []),
  ...(site.privacy.embeds.includes('youtube')
    ? [{ name: 'Google Ireland Ltd. (YouTube)', purpose: "tonen van ingesloten video's, alleen als je zelf een video laadt", url: 'https://policies.google.com/privacy' }]
    : []),
  ...(site.privacy.embeds.includes('maps')
    ? [{ name: 'Google Ireland Ltd. (Google Maps)', purpose: 'tonen van een ingesloten kaart, alleen als je zelf de kaart laadt', url: 'https://policies.google.com/privacy' }]
    : []),
];
