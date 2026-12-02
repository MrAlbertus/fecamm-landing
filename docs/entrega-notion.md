# Landing FECAMM: proyecto de formación

> **Propuesta de diseño, no oficial.** Ejercicio de aprendizaje: no sustituye a fecamm.org. No hay ningún dato real de contacto, bancario ni de salud; lo que falta confirmar está anotado en el código y, en las páginas legales, con la etiqueta [PENDENT].

## Links

- **Web publicada:** https://fecamm-landing.pages.dev
- **Código (GitHub):** https://github.com/MrAlbertus/fecamm-landing
- **Páginas para revisar:**
  - Landing: `/`
  - Editor (Sveltia CMS): `/admin/`
  - Textos legales en borrador: `/avis-legal/`, `/privacitat/`, `/cookies/`
- **Consejo:** probadla en el móvil (la mayoría de visitas llegarán desde WhatsApp), abrid el menú y probad "M'hi apunto" en la agenda.

## Qué he hecho

1. **Lectura del briefing completo** (18 páginas en catalán). He sacado los pendientes y 14 contradicciones; están en el documento de aprendizaje.
2. **Landing de una sola página con Astro**, en el orden de la maqueta (sección 12):
   - El nombre completo como protagonista y el vídeo central.
   - Cifras, Qui som, temas fuertes, presencia institucional, los 20 proyectos y campañas.
   - Participa (socio/a, donaciones, empresas), agenda, comunidades, preguntas frecuentes, Federa't y contacto.
3. **Editor para gente no técnica** (Sveltia CMS en `/admin/`):
   - Se editan agenda, campañas, proyectos y presencia institucional desde formularios en catalán.
   - Cada cambio es un borrador con vista previa antes de publicarse.
4. **Reglas del briefing dentro del código:**
   - Un acto institucional no sale si no está marcado como confirmado.
   - Un acto de la agenda que ya ha pasado sale como "Fet" y deja de aceptar inscripciones.
5. **Participación en pocos pasos:** hacerse socio/a, donar, apuntarse a un acto, compartir una campaña y escribir. Los formularios validan pero no envían nada.
6. **Visible para buscadores y asistentes de IA:** texto real (no en imágenes), sitemap, robots.txt y datos schema.org. Para la web real, una propuesta de robots.txt que separa los robots de búsqueda de los de entrenamiento.
7. **Textos legales en borrador** (RGPD/LOPDGDD y LSSI-CE) y **analítica sin cookies** opcional, así que no hace falta banner.
8. **Pulido:**
   - Primero móvil, sin scroll horizontal.
   - Accesibilidad: teclado, contraste AA, foco visible, `<dialog>` nativo y movimiento reducido.
   - Rendimiento.

## Identidad

- **Colores de la maqueta del briefing:** azul marino `#14286b`, turquesa `#18a8a3` y azul `#2350c4`.
- **Contraste:** el turquesa no llega a AA con texto blanco, así que para el texto uso una versión más oscura (`#0a7c7c`, 5,1:1).
- **Logo:** el original en alta resolución está pendiente (tarea 4 del briefing). Hay una marca provisional en SVG, fácil de sustituir.
- **Material del Drive:** no he usado nada. Las fotos no tienen permiso de imagen, y la camiseta, el banner y el carnet son propuestas no aprobadas.

## Resultados de Lighthouse (nueva web)

Medido en la landing y en `/privacitat/`, en móvil y en escritorio:

| Categoría | Móvil | Escritorio |
| --- | --- | --- |
| Rendimiento | 100 | 100 |
| Accesibilidad | 100 | 100 |
| Buenas prácticas | 100 | 100 |
| SEO | 66* | 66* |

\* El SEO baja **a propósito**: todas las páginas llevan `noindex` para que nadie confunda esta web con la oficial. Sin `noindex` da 100.

- **Tiempo hasta ver el contenido principal (LCP):** 0,8 s en móvil y 0,2 s en escritorio.
- **Comparación con fecamm.org:** no la he podido hacer, porque el 1/12/2026 la web no respondía.

## Decisiones principales

- **Opción A (Astro) frente a B (WordPress):** sin base de datos ni plugins que mantener, gratis, rápida y se puede alojar en cualquier servidor de la UE. Lo que se pierde, que es un panel conocido, lo cubre Sveltia CMS.
- **Seguir la maqueta (sección 12)** cuando el orden de bloques no coincidía con la sección 4.
- **No inventar datos:** contacto, Bizum, IBAN, grupos de WhatsApp, logo y mapas no salen o salen como "Properament". En la primera versión iban con [PENDENT] visible; en la segunda los quité a petición de Jose para que la FECAMM vea algo parecido a la web final.
- **Segunda versión con más diseño y movimiento, como FEDERG:** entrada con el lema animado, anillos del logo, cifras con contador, entradas al hacer scroll y cinta animada. Sin librerías, con botón de pausa y respetando "reducir movimiento".
- **Chatbot como módulo propio de preguntas frecuentes,** sin IA ni datos médicos. Una herramienta externa queda para cuando la FECAMM decida y haya contrato de tratamiento de datos en la UE.
- **Vídeo que solo se carga al pulsar** (YouTube en modo sin cookies o Vimeo). Basta con poner el identificador en un archivo de configuración.

## Limitaciones conocidas

- El vídeo es el tráiler que la FECAMM ya tiene en YouTube; el nuevo es privado y se cambiará cuando lo pasen.
- Los formularios (socio/a, contacto, inscripción) no envían datos.
- **Acceso al editor:** de momento se entra con un token de GitHub. Para alguien no técnico habría que montar el acceso OAuth (como el Worker de FEDERG).
- **Agenda:** "Fet"/"Previst" se calcula al publicar, así que haría falta reconstruir la web cada día.
- **Accesibilidad:** falta la prueba con un lector de pantalla real (NVDA o TalkBack).
- Solo está en catalán; el castellano y el inglés siguen por decidir.

## Mis comentarios

*(Para rellenar)*

- ¿Qué parte me ha resultado más útil para aprender?
- ¿Qué fue lo más difícil y cómo lo resolví?
- ¿Qué cambiaría del diseño o del contenido?
- ¿Qué haría distinto si empezara de nuevo?

## Feedback

*(Espacio para comentarios de Jose)*
