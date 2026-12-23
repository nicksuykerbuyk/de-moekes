/** Foto's die via Pages CMS gekozen of opgeladen worden (src/assets/fotos/), opgezocht op hun pad. */
import type { ImageMetadata } from 'astro';

const alle = import.meta.glob<{ default: ImageMetadata }>('/src/assets/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

export function foto(pad: string): ImageMetadata {
  const gevonden = alle[pad] ?? alle[decodeURIComponent(pad)];
  if (!gevonden) throw new Error(`Foto niet gevonden: ${pad}. Kies de foto opnieuw in Pages CMS.`);
  return gevonden.default;
}

export const galerij = (lijst: { foto: string; omschrijving: string }[]) =>
  lijst.map((f) => ({ src: foto(f.foto), alt: f.omschrijving }));
