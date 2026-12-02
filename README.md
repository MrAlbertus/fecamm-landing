# Landing FECAMM (web de prueba)

Ejercicio de prácticas: landing page para la Federació Catalana de Malalties Minoritàries (FECAMM) a partir del briefing en catalán (18 páginas). **No es la web oficial**: el pie lo dice ("Proposta de disseny, no és la web oficial"), lleva `noindex` en el HTML y en las cabeceras, y no contiene datos reales de contacto, bancarios ni de salud.

- **Web publicada:** https://fecamm-landing.pages.dev
- **Código:** https://github.com/MrAlbertus/fecamm-landing
- **Documento de aprendizaje:** [APRENDIZAJE.md](APRENDIZAJE.md)
- **Texto para la entrega en Notion:** [docs/entrega-notion.md](docs/entrega-notion.md)

## Límites del ejercicio (se cumplen todos)

- No se contacta con la FECAMM ni con nadie del briefing, y no se publica nada en fecamm.org.
- Sin datos reales: no hay correos, teléfono, Bizum, IBAN ni grupos de WhatsApp. Desde la segunda versión no se ven etiquetas [PENDENT] en la landing (ver «Segunda versión»); en el código siguen anotados en los campos `pendent`.
- Los formularios no envían nada: usan `method="dialog"`, así que el navegador no manda los datos a ningún sitio (ni siquiera sin JavaScript) y no aparecen en la URL.
- No se publica el vídeo nuevo (archivo privado de 143 MB). Mientras tanto se muestra el tráiler que la FECAMM ya tiene publicado en su canal de YouTube. Para cambiarlo, ver «Cambiar el vídeo».
- Presencia institucional: solo los 3 actos con estado "Fet" del briefing. Las visitas al Parlament de Catalunya, Parlament Europeu, EMA y ELPA no salen hasta que haya fecha y acto confirmados.
- No se usan fotos ni materiales del Drive: fotos de la cena sin permiso de imagen, camiseta, banner de Navidad y carnet de socio (propuestas no aprobadas) y logo real.

## Segunda versión (2/12/2026)

Después de ver la primera versión, Jose pidió:

- **Un diseño más gráfico y con animaciones, como el de FEDERG.** La entrada es ahora un panel azul con el lema que va cambiando (cada frase con su icono y su color), los anillos del logo en grande, el vídeo al lado y las cifras con contador. Las secciones entran al hacer scroll, las tarjetas tienen un foco de luz que sigue el ratón y la sección de proyectos lleva una cinta animada. Está en `src/components/Hero.astro` y `src/styles/moviment.css`.
- **Usar uno de los vídeos que la FECAMM ya tiene publicados**, hasta que pasen el real.
- **Quitar los textos de demo** (la franja de "web de prova" y las etiquetas [PENDENT]), para que la FECAMM vea algo lo más parecido posible a la web final y pueda opinar.

Lo que no cambia: no hay datos reales inventados, los formularios no envían nada, la web sigue con `noindex` y el pie indica que es una propuesta. Las páginas legales siguen como borrador con [PENDENT], porque necesitan los datos reales de la entidad.

Las animaciones no usan librerías (CSS y un poco de JavaScript), se paran con el botón "Atura les animacions" y desaparecen con "reducir movimiento". Lighthouse sigue en 100 en rendimiento, accesibilidad y buenas prácticas.

## Tecnología

Elegí la opción A del briefing con un enfoque JAMstack, como en FEDERG:

- **[Astro](https://astro.build/):** genera HTML y CSS estáticos con muy poco JavaScript.
- **Sveltia CMS en `/admin/`:** sirve para editar sin tocar código.
- **Cloudflare Pages:** el alojamiento, previsto pero sin publicar todavía.

La comparación con WordPress (opción B) está en [APRENDIZAJE.md](APRENDIZAJE.md).

## Cómo se usa

Requisito: Node 22.22 o superior.

```bash
npm install
npm run dev        # desarrollo en http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:4322
npm run lighthouse # con preview en marcha; en Windows sin Chrome: CHROME_PATH apuntando a msedge.exe
```

Variables de entorno (todas opcionales):

| Variable | Para qué |
| --- | --- |
| `SITE_URL` | Dirección pública (por defecto `https://fecamm-landing.pages.dev`). Se usa en el sitemap, en la URL canónica y en schema.org |
| `PUBLIC_CF_BEACON_TOKEN` | Token de Cloudflare Web Analytics. Sin él no se carga ningún script de analítica |
| `INDEXABLE=true` | Quita el `noindex` del HTML, solo para medir el SEO con Lighthouse |

**Editor:** con la web publicada, `/admin/`. De momento se entra con un token de GitHub limitado a este repositorio, o con "Treballa amb un repositori local" en Chrome o Edge. Los detalles están en el apartado 3 de [APRENDIZAJE.md](APRENDIZAJE.md).

## Dónde está cada cosa

| Archivo | Qué contiene |
| --- | --- |
| `src/content/` | **Lo que cambia a menudo:** agenda, campañas, proyectos y presencia institucional (un archivo por elemento). Se edita desde `/admin/` |
| `src/content.config.ts` | Campos de cada colección. Si cambian, hay que cambiar también `public/admin/config.yml` |
| `public/admin/` | Editor Sveltia CMS: `index.html` y `config.yml` (formularios en catalán) |
| `src/data/contingut.ts` | Textos fijos (misión, temas, cifras, preguntas frecuentes) |
| `src/pages/avis-legal.astro`, `privacitat.astro`, `cookies.astro` | Textos legales en borrador, pendientes de revisión legal |
| `src/components/Header.astro`, `Footer.astro` | Cabecera (con el menú móvil) y pie, compartidos por todas las páginas |
| `src/pages/index.astro` | La landing, sección por sección, en el orden de la maqueta (sección 12 del briefing) |
| `src/layouts/Base.astro` | `<head>`: título, descripción, `noindex`, Open Graph (vista previa en WhatsApp) y datos schema.org |
| `src/components/Pendent.astro` | La etiqueta amarilla [PENDENT] |
| `src/styles/global.css` | Estilos, pensados primero para móvil |
| `src/pages/sitemap.xml.ts`, `robots.txt.ts` | Sitemap y robots de la web de prueba |
| `docs/robots-produccio.txt` | Propuesta de robots para la web real: OAI-SearchBot (búsqueda) frente a GPTBot (entrenamiento) |
| `public/_headers` | `X-Robots-Tag: noindex` y cabeceras de seguridad (Cloudflare Pages o Netlify) |

## Secciones (orden de la maqueta)

1. Cabecera (logo, menú, Fes-te soci/a, Dona)
2. Título con el nombre completo
3. Vídeo
4. Cifras
5. Qui som
6. Temes forts
7. Presència institucional
8. Els 20 projectes
9. Campanyes (con botón de compartir)
10. Participa (formulario de socio, donaciones, empresas)
11. Agenda (con "M'hi apunto" en los actos futuros)
12. Xarxes i comunitats
13. Preguntes freqüents
14. Federa't
15. Contacte
16. Pie

**Chatbot (sección 6 del briefing):** de momento es un módulo propio de preguntas frecuentes con buscador. No usa IA, no envía nada fuera y no pide datos médicos. Una herramienta externa (Crisp, Tidio) o un asistente con IA alojado en la UE queda para cuando la FECAMM decida y haya un contrato de tratamiento de datos.

## Pendientes y contradicciones del briefing

| # | Tema | Qué pasa | Qué hemos hecho |
| --- | --- | --- | --- |
| 1 | Datos de contacto | El briefing da correos y teléfono reales, pero el ejercicio prohíbe usar datos reales | Marcador [PENDENT] |
| 2 | Bizum, IBAN y cuotas | Por confirmar con Tresorería; el banner de Navidad muestra importes no aprobados | [PENDENT]; solo se mantiene "1 €" como cuota simbólica, también marcado |
| 3 | Número de proyectos | El briefing dice 20; en el Drive hay 23 fichas | 20 tarjetas genéricas con aviso |
| 4 | Título del tema 3 | "El pacient com a protagonista" (sección 2) frente a "soft power del pacient" (sección 10) | "El pacient, protagonista", como en la maqueta, con [PENDENT] |
| 5 | Orden de bloques | La sección 4 y la maqueta de la sección 12 no coinciden | Seguimos la maqueta |
| 6 | Presencia institucional | 4 visitas sin verificar | No salen |
| 7 | Vídeo | Archivo privado, falta la productora y la portada | Portada propia y [PENDENT] |
| 8 | Mapas | Mapa de entidades entregado; el institucional (hecho/previsto) está por hacer | [PENDENT] |
| 9 | Dominio y hosting | No se sabe quién gestiona fecamm.org; SiteGround (empresa búlgara) es solo una hipótesis | Sin decidir; la web estática sirve en cualquier hosting de la UE |
| 10 | Idioma | Catalán como base; castellano e inglés por decidir | Solo catalán, `lang="ca"` |
| 11 | Logo | Falta en alta resolución | Marca provisional en SVG |
| 12 | Textos | Faltan "Estructura web v4", "Continguts web v5" y la estructura de Àlex Roca | Textos provisionales en `contingut.ts` |
| 13 | Legal | Aviso legal y privacidad por revisar con apoyo legal | Borradores en `/avis-legal/`, `/privacitat/` y `/cookies/`, con los datos en [PENDENT] |

## Comprobaciones

- Lighthouse: 100 en rendimiento, accesibilidad y buenas prácticas, en móvil y escritorio, en `/` y `/privacitat/`. SEO sale 66 por el `noindex` puesto a propósito.
- Teclado, menú, diálogo y formularios probados a mano.

Las tablas completas y lo que falta comprobar están en [APRENDIZAJE.md](APRENDIZAJE.md), apartados 4 y 5.

## Cambiar el vídeo

En `src/config/video.ts`, pon la plataforma (`'youtube'` o `'vimeo'`) y el identificador del vídeo. Por ejemplo, para `https://youtu.be/ABC123` el identificador es `ABC123`.

- El vídeo no se carga hasta que alguien pulsa el botón: no hay reproducción automática ni cookies antes del clic.
- YouTube se carga desde `youtube-nocookie.com`.
- Ahora mismo está el tráiler "Trailer FECAMM: historias no tan raras" (`esVsSWZyFPM`). Si se deja sin vídeo, vuelve a salir el aviso [PENDENT].

## Despliegue (Cloudflare Pages)

1. Subir el repositorio a GitHub.
2. En Cloudflare, ir a **Workers & Pages → Create → Pages → Connect to Git** y elegir el repositorio. Configuración:
   - Comando de compilación: `npm run build`
   - Carpeta de salida: `dist`
   - Variable de entorno `NODE_VERSION` = `22`
3. Cada push a `main` publica la web. Cada borrador del editor (pull request) tiene su propia vista previa.
4. Opcional: activar Web Analytics y guardar el token como `PUBLIC_CF_BEACON_TOKEN`.

`public/_headers` añade `X-Robots-Tag: noindex` a todas las páginas, también a `/admin/`.

## Conocido

- `npm audit` avisa de una vulnerabilidad moderada en Astro 7.4.1, que es la misma versión que usa el proyecto FEDERG. Las versiones que la corrigen (7.4.7 en adelante) piden Node 22.23.4 o superior, y en este equipo hay Node 22.22.3.
  - Los dos avisos ([etiquetas dinámicas](https://github.com/advisories/GHSA-mh32-jxcr-mh9f) y [el endpoint de imágenes de @astrojs/node](https://github.com/advisories/GHSA-r3h5-4585-7x3w)) afectan a funciones que esta web no usa.
  - Aun así, hay que actualizar Astro en cuanto se actualice Node.
