# Documento de aprendizaje: landing FECAMM

Ejercicio: landing page de prueba para la Federació Catalana de Malalties Minoritàries (FECAMM), a partir de su propuesta de web (versión 3, 18 páginas en catalán). Es mi versión individual, sin contactar con la FECAMM, y no es la web oficial.

## 1. WordPress (opción B) frente a JAMstack (opción A)

El briefing (sección 9) da dos opciones: **A**, HTML/CSS/JS propio, y **B**, WordPress gestionado.

**Elegí la A**, con Astro, Sveltia CMS y Cloudflare Pages: el mismo enfoque JAMstack con editor basado en Git que en FEDERG.

| Criterio | A: Astro + Sveltia CMS | B: WordPress |
| --- | --- | --- |
| Lo que se publica | HTML y CSS estáticos, sin base de datos | PHP + MySQL en un servidor |
| Mantenimiento | Casi nulo: no hay plugins ni núcleo que actualizar en el servidor | Actualizaciones de núcleo, tema y plugins; copias de la base de datos |
| Seguridad | Poca superficie: no hay panel de acceso en la web pública | El panel `/wp-admin` y los plugins son el punto de ataque habitual |
| Velocidad en móvil | 100 en Lighthouse sin optimizar nada aparte | Depende del tema y de la caché que se configure |
| Edición por alguien no técnico | Sveltia CMS en `/admin/`, con formularios en catalán | El panel de WordPress, más conocido |
| Alojamiento en la UE | Los archivos de `dist/` van en cualquier hosting, también de la UE | Necesita un hosting con PHP (por ejemplo, SiteGround) |
| Coste | Gratis (Cloudflare Pages) | Hosting de pago |
| Historial | Cada cambio es un commit y se puede deshacer | Revisiones solo de las entradas |

**Lo que pierde la A:** WordPress es más conocido para quien edite. Además, en Sveltia CMS la primera entrada necesita un acceso a GitHub, que para alguien de la junta es un paso raro.

## 2. Por qué Astro y qué alternativas valoré

- **Astro:** genera HTML estático y solo añade JavaScript donde hace falta (menú, compartir, formularios, buscador de preguntas). Ya lo usé en FEDERG, así que reaprovecho el script de Lighthouse y la configuración del editor de la versión conjunta.
- **Sveltia CMS:** un editor basado en Git que escribe los mismos archivos Markdown. Es el enfoque que prefiere el ejercicio: JAMstack con un CMS basado en Git, como en FEDERG.
- **Cloudflare Pages:** el alojamiento gratuito que pide el ejercicio. Lee `public/_headers` (`noindex`) y hace una vista previa de cada borrador del editor.

**Alternativas que descarté:**
- **HTML a mano sin framework:** las 20 tarjetas de proyecto y la agenda serían copiar y pegar, sin un editor.
- **Next.js:** demasiado para una sola página.
- **Constructores visuales (Wix, Webflow):** ni código ni datos propios, y alojamiento fuera de nuestro control.

## 3. Cómo se gestionan los contenidos y quién los editaría

Hay dos tipos de contenido:

| Qué | Dónde está | Cómo se cambia |
| --- | --- | --- |
| Agenda, campañas, proyectos y presencia institucional (lo que cambia a menudo, sección 1 del briefing) | `src/content/` (un archivo Markdown por elemento) | Desde el editor `/admin/`, sin tocar código |
| Textos fijos (misión, temas fuertes, cifras, preguntas frecuentes, formularios) | `src/data/contingut.ts` | Con un commit; cambian poco |

**Cómo funciona el editor (Sveltia CMS):**
1. La persona entra en `/admin/` y elige una sección (Agenda, Campanyes, Projectes o Presència institucional).
2. Rellena un formulario en catalán con ayudas en cada campo.
3. Al guardar, se crea un borrador (una pull request en GitHub) con vista previa en Cloudflare Pages.
4. Cuando se da por bueno, se publica y la web se vuelve a compilar sola.

**Reglas del briefing que hace cumplir el propio editor:**
- **Presencia institucional:** un acto solo sale en la web si se marca "Confirmo que l'acte s'ha fet". Así un "previsto" no puede salir como hecho (sección 3).
- **Agenda:** si el acto no tiene fecha, sale con la etiqueta [PENDENT]. Cuando la fecha pasa, el acto aparece como "Fet" y el botón "M'hi apunto" desaparece.
- **Esquemas:** cada campo se comprueba al compilar. Si falta un dato obligatorio, la compilación falla en lugar de publicar una página rota.

**Quién lo haría:** una persona de comunicación o de secretaría de la FECAMM, con otra de suplente. Lo técnico (dominio, alojamiento, cuentas) debería estar a nombre de la federación, con dos personas con acceso, como explicamos en la nota de recuperación de FEDERG.

**Lo que falta para que funcione de verdad:**
- **El acceso:** ahora se entra con un token de GitHub limitado al repositorio. Para una persona no técnica habría que montar un acceso OAuth, el mismo Worker `cms-auth` que en FEDERG, y así entraría con un botón.
- **La agenda:** el estado "Fet"/"Previst" se calcula al compilar, así que haría falta reconstruir la web cada día, como la acción diaria de FEDERG.

## 4. Lighthouse: web actual frente a la nueva

**Web actual (fecamm.org):** el 1/12/2026 no respondía (se agotaba el tiempo de conexión tanto por http como por https), así que no la he podido medir. Cuando vuelva a funcionar:

```bash
npm run lighthouse -- https://fecamm.org/
```

**Nueva web:** medida el 30/11/2026 con `npm run lighthouse` (Edge headless, sobre `npm run preview`):

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Móvil `/` | 100 | 100 | 100 | 66* | 0,8 s | 0,032 |
| Móvil `/privacitat/` | 100 | 100 | 100 | 66* | 0,8 s | 0 |
| Escritorio `/` | 100 | 100 | 100 | 66* | 0,2 s | 0,032 |
| Escritorio `/privacitat/` | 100 | 100 | 100 | 66* | 0,2 s | 0,001 |

\* El único fallo de SEO es "la página no se puede indexar", que está hecho a propósito (`noindex`, por ser una web de prueba). Compilando con `INDEXABLE=true` sale 100. El CLS de 0,032 viene del cambio de fuente al cargar; está muy por debajo del límite de 0,1.

## 5. Accesibilidad: qué comprobé y con qué

| Comprobación | Herramienta | Resultado |
| --- | --- | --- |
| Reglas automáticas (contraste, etiquetas, nombres de botones, estructura de títulos, idioma) | Lighthouse 13 (usa axe-core), móvil y escritorio | 100 en `/` y en `/privacitat/` |
| Navegación con teclado | Edge, tecla Tab | Orden lógico: "Salta al contingut", logo, menú, botones, vídeo, compartir… Foco visible en todo |
| Menú móvil | Teclado | Se abre con Intro, se cierra con Esc y devuelve el foco al botón |
| Diálogo "M'hi apunto" | Teclado | Al abrirlo el foco va al primer campo; Esc lo cierra y el foco vuelve al botón (`<dialog>` nativo) |
| Formularios | Navegador | Etiquetas `<label>` en todos los campos y avisos con `role="status"` |
| Móvil sin scroll horizontal | Viewport de 375 px | Ningún elemento se sale de la pantalla |
| Movimiento reducido | CSS `prefers-reduced-motion` | Sin animaciones ni scroll suave si el sistema lo pide |

**Decisiones de diseño:**
- **Colores:** el turquesa de la marca (`#18a8a3`) no llega al contraste AA con texto blanco, así que para el texto uso uno más oscuro (`#0a7c7c`, 5,1:1).
- **Botones:** todos miden al menos 44 px de alto.

**Sin comprobar:** con un lector de pantalla real (NVDA en Windows o TalkBack en Android) y con un móvil físico. Es lo siguiente que haría: con NVDA, recorrer la página por títulos (H) y por formularios (F), y abrir el diálogo de inscripción.

## 6. Preguntas abiertas y contradicciones del briefing

| # | Qué encontré | Cómo lo gestioné |
| --- | --- | --- |
| 1 | El briefing incluye correos y teléfono reales, pero el ejercicio prohíbe datos reales | Etiqueta [PENDENT] en su lugar |
| 2 | Bizum, IBAN y cuotas están pendientes de Tesorería; el banner de Navidad muestra importes no aprobados (10 €, 22 €, 33 €) | Solo "1 €" como cuota simbólica, también marcada [PENDENT] |
| 3 | El briefing habla de 20 proyectos, pero en el Drive hay 23 fichas ("FECAMM - 2027 - N") | 20 tarjetas editables y aviso visible; se pueden añadir desde el editor |
| 4 | El tema 3 se llama "El pacient com a protagonista" (sección 2) y "soft power del pacient" (sección 10) | "El pacient, protagonista", como en la maqueta, con [PENDENT] |
| 5 | El orden de bloques de la sección 4 no coincide con la maqueta de la sección 12 | Seguí la maqueta, que es la propuesta visual más reciente |
| 6 | 4 visitas institucionales sin verificar (Parlament de Catalunya, Parlament Europeu, EMA, ELPA) | No salen; el editor exige marcar "confirmado" |
| 7 | El vídeo es privado (143 MB), falta el nombre de la productora y no hay portada | Portada propia con botón que lleva a un aviso [PENDENT] |
| 8 | Las fotos de la cena no tienen permiso de imagen; la camiseta, el banner y el carnet son propuestas no aprobadas | No usé ningún material del Drive |
| 9 | No se sabe quién gestiona fecamm.org; el hosting en SiteGround (servidores búlgaros) es solo una hipótesis | La web estática se puede alojar en cualquier proveedor de la UE; queda para la FECAMM |
| 10 | Idioma: catalán de base, castellano e inglés por decidir | Solo catalán (`lang="ca"`); los textos están separados del diseño para poder traducirlos |
| 11 | No hay logo en buena resolución | Marca provisional en SVG y aviso en el código |
| 12 | La sección 10 se basa en documentos que no tenemos ("Estructura web v4", "Continguts web v5", estructura de Àlex Roca) | Textos provisionales marcados [PENDENT] |
| 13 | Los textos legales requieren el apoyo legal de la FECAMM | Borradores de aviso legal, privacidad y cookies, con NIF, domicilio y plazos en [PENDENT] |
| 14 | El briefing pide analítica y aviso de cookies | Analítica sin cookies (Cloudflare Web Analytics), que solo se carga si se configura un token; así no hace falta un banner |

## 7. Aprendizajes, dificultades y qué haría distinto

### Aprendizajes

- **Leer el briefing entero antes de diseñar.** La maqueta (sección 12) cambiaba el orden de los bloques respecto a la sección 4, y el catálogo (sección 13) mostraba qué material no se podía usar. Si hubiera empezado por la sección 4, habría tenido que rehacerlo.
- **Las reglas del cliente pueden ir dentro del código.** Que "solo se publica lo confirmado" no depende de que el editor se acuerde: un acto sin marcar como confirmado simplemente no sale.
- **El [PENDENT] visible es mejor que inventar.** Un hueco marcado le dice a la FECAMM exactamente qué falta. Un dato inventado puede acabar publicado como real.
- **Un formulario "de prueba" puede filtrar datos sin querer.** Un `<form>` sin `action` envía los datos por GET y los deja en la URL. Con `method="dialog"` el navegador no envía nada a ningún sitio, ni siquiera sin JavaScript.
- **`<dialog>` nativo en lugar de un modal hecho a mano.** El navegador ya mueve el foco, cierra con Esc y bloquea el fondo.
- **El color de marca no siempre pasa el contraste.** El turquesa de la FECAMM sirve para fondos y detalles, pero para texto hace falta una versión más oscura.
- **No hace falta banner de cookies si no hay cookies.** La analítica sin cookies y el vídeo que solo se carga al pulsar evitan el banner entero.
- **Versión de Node:** las últimas versiones de Astro piden Node 22.23.4 y en mi equipo hay la 22.22.3, así que fijé Astro 7.4.1, la misma que en FEDERG. `npm audit` avisa de dos fallos que afectan a funciones que no uso; hay que actualizar cuando actualice Node.

- **El público cambia lo que se enseña.** Para corregir el ejercicio, el [PENDENT] visible era lo mejor. Para que la FECAMM dé su opinión, distrae: en la segunda versión lo quité de la landing, sin inventar nada a cambio (o no sale, o pone "Properament").
- **Animar sin perder rendimiento.** Las entradas al hacer scroll van solo con CSS (`animation-timeline: view()`), sin JavaScript; los navegadores que no lo soportan ven la página quieta. Con un botón de pausa y "reducir movimiento", Lighthouse se queda en 100.

### Dificultades

- **Leer el briefing:** el PDF de 18 páginas está incrustado en Notion y no se puede copiar el texto, así que lo leí página a página. Las tablas del catálogo (sección 13) son más anchas que la página.
- **Datos que faltan:** muchos textos dependen de documentos que no tenemos ("Continguts web v5"). Lo resolví con textos provisionales marcados, sin inventar datos.
- **Node y Astro:** la última versión de Astro no funciona con la versión de Node del equipo; tuve que fijar una anterior.
- **Acceso al editor:** sin un servidor OAuth, la única forma de entrar es con un token de GitHub, que no es razonable para alguien no técnico.
- **La web actual no respondía**, así que no pude hacer la comparación de Lighthouse como en FEDERG.

### Qué haría distinto

- **Crear el repositorio y la vista previa el primer día**, para probar el editor de verdad desde el principio y no al final.
- **Preguntar a Jose al principio** por los documentos que cita el briefing ("Estructura web v4", "Continguts web v5"), en lugar de trabajar con textos provisionales.
- **Probar con lector de pantalla desde la primera maqueta**, no solo con Lighthouse y teclado.
