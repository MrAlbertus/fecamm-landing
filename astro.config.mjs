// @ts-check
import { defineConfig } from 'astro/config';

// Sortida estàtica: cada pàgina és HTML pla a dist/, que es pot allotjar a qualsevol
// servidor (també a un de la UE, com demana el briefing).
// SITE_URL: adreça on es publica (s'usa al sitemap i a les dades estructurades).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://fecamm-landing.pages.dev',
});
