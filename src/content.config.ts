/**
 * Inhoud die Wendy zelf aanpast via Pages CMS (zie .pages.yml in de root).
 * De schema's zijn streng: klopt er iets niet (lege prijs, lege lijst, foto die niet bestaat…),
 * dan mislukt de build en blijft de vorige versie van de site online.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tekst = z.string().trim().min(1);
/** Mag leeg blijven in Pages CMS */
const optioneel = z.string().trim().nullish();
const bestand = (pattern: string) => glob({ base: './src/data', pattern });

const regel = z.object({ naam: tekst, prijs: optioneel, uitleg: optioneel });
const groep = z.object({ naam: tekst, uitleg: optioneel, regels: z.array(regel.extend({ prijs: tekst })).min(1) });
const foto = z.object({ foto: tekst, omschrijving: tekst });

export const collections = {
  buffetten: defineCollection({
    loader: bestand('buffetten.yml'),
    schema: z.object({
      buffetten: z
        .array(
          z.object({
            naam: tekst,
            onderdelen: z.array(z.object({ titel: optioneel, gerechten: z.array(tekst).min(1) })).nullish(),
            prijzen: z.array(z.object({ naam: optioneel, uitleg: optioneel, prijs: tekst, kinderprijs: optioneel })).min(1),
            opmerking: optioneel,
          }),
        )
        .min(1),
    }),
  }),
  buffetInfo: defineCollection({
    loader: bestand('buffet-info.yml'),
    schema: z.object({ groepsbuffetten: tekst, privefeest: tekst }),
  }),
  /** Avondhapjes en de twee drankenkaarten: groepen met regels en prijzen */
  kaarten: defineCollection({
    loader: bestand('{avondhapjes,drankenkaart-*}.yml'),
    schema: z.object({ titel: optioneel, intro: optioneel, groepen: z.array(groep).min(1), opmerking: optioneel }),
  }),
  koffietafels: defineCollection({
    loader: bestand('koffietafels.yml'),
    schema: z.object({
      formules: z.array(z.object({ naam: tekst, prijs: tekst, inhoud: z.array(tekst).min(1), saladetitel: optioneel, salades: z.array(tekst).nullish() })).min(1),
      extras: z.array(z.object({ naam: tekst, prijs: optioneel })).min(1),
      voorwaarden: z.array(tekst).min(1),
      afscheidsdienst: tekst,
    }),
  }),
  zaalhuur: defineCollection({
    loader: bestand('zaalhuur.yml'),
    schema: z.object({
      tarieven: z.array(regel.extend({ prijs: tekst })).min(1),
      opmerking: optioneel,
      avondformule: z.object({ prijs: tekst, tekst }),
      afspraken: z.array(tekst).min(1),
      waarborg: z.object({ prijs: tekst, tekst, rekeningnummer: tekst }),
      verhuurcontract: optioneel,
    }),
  }),
  fotosHome: defineCollection({
    loader: bestand('fotos-home.yml'),
    schema: z.object({ titel: optioneel, fotos: z.array(foto).nullish() }),
  }),
  fotosFeestzaal: defineCollection({
    loader: bestand('fotos-feestzaal.yml'),
    schema: z.object({ albums: z.array(z.object({ titel: tekst, tekst: optioneel, fotos: z.array(foto).min(1) })).nullish() }),
  }),
  fotosBuffetten: defineCollection({
    loader: bestand('fotos-buffetten.yml'),
    schema: z.object({ fotos: z.array(foto).nullish() }),
  }),
};
