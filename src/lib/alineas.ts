/** Tekst uit Pages CMS in alinea's splitsen (lege regel = nieuwe alinea). */
export const alineas = (tekst: string) => tekst.split(/\n\s*\n/).map((a) => a.trim()).filter(Boolean);
