import type { APIRoute } from 'astro';

// Si s'afegeixen pàgines (per exemple, fitxes de projectes), cal afegir-les a la llista
// o passar a @astrojs/sitemap.
const PAGINES = ['/', '/avis-legal/', '/privacitat/', '/cookies/'];

export const GET: APIRoute = ({ site }) => {
  const urls = PAGINES.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
