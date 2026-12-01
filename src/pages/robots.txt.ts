import type { APIRoute } from 'astro';

// Web de prova: es deixa rastrejar (perquè els robots vegin el noindex de les capçaleres)
// però no s'indexa. La versió de producció, que distingeix els robots de cerca dels
// d'entrenament d'IA, és a docs/robots-produccio.txt.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
