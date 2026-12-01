/**
 * Contingut que canvia sovint (briefing, secció 1: campanyes, sopars, projectes, agenda).
 * Cada element és un fitxer Markdown a src/content/ que es pot editar des de /admin/
 * (Sveltia CMS). Els esquemes comproven cada fitxer en compilar: si falta un camp
 * obligatori, la compilació falla en lloc de trencar la pàgina sense avisar.
 *
 * Si canvies un camp aquí, canvia'l també a public/admin/config.yml.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const campanyes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/campanyes' }),
  schema: z.object({
    titol: z.string(),
    resum: z.string(),
    ordre: z.number().default(99),
    visible: z.boolean().default(true),
  }),
});

const agenda = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/agenda' }),
  schema: z.object({
    titol: z.string(),
    // Sense data: surt amb [PENDENT] i al final de la llista
    data: z.coerce.date().optional(),
    lloc: z.string().optional(),
    resum: z.string().optional(),
    // Mostra el botó "M'hi apunto" si l'acte encara no ha passat
    inscripcio: z.boolean().default(false),
    pendent: z.string().optional(),
    visible: z.boolean().default(true),
  }),
});

const projectes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projectes' }),
  schema: z.object({
    num: z.number().int().positive(),
    titol: z.string(),
    resum: z.string().optional(),
    // Mentre no hi hagi fitxa, la targeta diu "Fitxa pendent"
    enllac: z.string().url().optional(),
  }),
});

// Briefing, secció 3: només es publica el que està fet i confirmat.
const presencia = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/presencia' }),
  schema: z.object({
    data: z.coerce.date(),
    lloc: z.string(),
    acte: z.string(),
    // Si no està marcat, l'acte es desa però no surt a la web
    confirmat: z.boolean().default(false),
  }),
});

export const collections = { campanyes, agenda, projectes, presencia };
