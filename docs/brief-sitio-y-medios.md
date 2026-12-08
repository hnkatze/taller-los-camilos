# Taller Los Camilos: brief del sitio y diccionario de imágenes

Documento de referencia para rediseñar la landing. Todo lo de abajo es el estado real del sitio (rama `feat/seo-geo`, diciembre 2026). Los textos marcados como "aprobados" no se reescriben sin avisar al dueño.

## 1. El negocio

| Dato | Valor |
|---|---|
| Nombre | Taller Los Camilos (también "Taller de soldadura Los Camilos") |
| Qué es | Taller de soldadura familiar. Dueño: Don Héctor. El nombre honra a su padre y a su hijo, ambos Camilo |
| Dirección | Calle Central Este, entre 11 y 12 avenida, Bonito Oriental, Colón, Honduras |
| Coordenadas | 15.744551687387986, -85.72867304278077 |
| Teléfono y WhatsApp | +504 9950-5549 (wa.me: 50499505549) |
| Mapa | https://maps.app.goo.gl/MNTXCdLWBbNa4rNr5 |
| Sitio | https://www.tallerloscamilos.com (apex redirige a www) |
| Redes sociales | **No existen.** WhatsApp es el único canal |
| Antigüedad | "Más de 15 años" sirviendo a Bonito Oriental |
| Precios, garantías, plazos | No hay datos. No inventarlos |

### Horario
- Lunes a viernes: 7:00 a 12:00 y 1:00 a 4:00 PM
- Sábado: 7:00 AM a 12:00 PM
- Domingo: cerrado

## 2. Audiencia y objetivo

- **Quién entra:** ganaderos, agricultores y dueños de propiedades rurales de Bonito Oriental y el departamento de Colón. Casi todos desde el celular, a veces con conexión lenta.
- **Qué buscan:** un trabajo concreto (una paila, reparar una picadora, un techo, una báscula) y dos respuestas rápidas: "¿hacen mi tipo de trabajo?" y "¿cómo los contacto?".
- **Éxito:** que la persona escriba por WhatsApp con un trabajo en mano. Todo lo demás es secundario.
- **Orden de importancia de la información:** 1) qué hacen, 2) cómo contactarlos (WhatsApp/llamada), 3) dónde y cuándo, 4) pruebas (fotos reales, antigüedad, equipo), 5) el resto.

## 3. Voz y marca

- Tres palabras: **honesto, trabajador, arraigado.**
- Habla claro, a ganaderos y agricultores. Nombra cosas reales (pailas, soldadura de arco, maquinaria agrícola), nunca "soluciones".
- Tono seguro y ganado, nunca presumido. Idioma: español de Honduras, trato de "usted".
- **Evitar:** look SaaS/corporativo, degradados vidriosos, plantillas genéricas de contratistas (filas de tarjetas ícono-título-texto), fotos de stock.
- **Regla del dueño:** nada de fondos decorativos tipo grillas, puntos o texturas tenues. Superficies sólidas, tipografía y fotos reales llevan el diseño.
- Archivos de referencia en el repo: `PRODUCT.md` (producto y marca) y `DESIGN.md` (estándares de layout).

## 4. Sistema visual actual

### Colores (tokens en `src/styles/global.css`)
| Token | Hex | Uso actual |
|---|---|---|
| charcoal | #1C1C1C | Fondo principal |
| iron | #232120 | Fondo alterno de bandas |
| steel | #2D2D2D | Superficies (contenedor de mapa) |
| welding-orange | #F97316 | Acento principal, énfasis, CTA secundarios |
| forge-yellow | #FBBF24 | Acento secundario (poco usado) |
| smoke | #F5F5F4 | Texto principal |
| ash | #A3A3A3 | Texto secundario |
| rust | #78350F | Reservado |
| WhatsApp verde | #25D366 | Botones de WhatsApp (siempre verde, es reconocible) |

### Tipografías
- **Títulos:** Big Shoulders Display (variable), mayúsculas, pesos 800-900. Fallback Impact.
- **Cuerpo:** Barlow 400/500/600.
- El título del hero es la tipografía más grande del sitio (hasta ~26rem).

### Restricciones técnicas que un nuevo diseño debe respetar
- Header fijo de **56px** (`--header-h`).
- En móvil hay una **barra de acción fija abajo de 52px** (`--action-bar-h`): botones "Llamar" y "WhatsApp". Todo contenido móvil necesita ese espacio inferior.
- Objetivos táctiles mínimos de 44px.
- Anclas existentes: `#servicios`, `#galeria`, `#contacto`, `#preguntas`, `#por-que-elegirnos`, `#hero`. Los menús enlazan como `/#servicios`, etc.
- Animaciones con GSAP: ninguna debe ocultar el título del hero en móvil (era lo que retrasaba el LCP). Respetar `prefers-reduced-motion`. Entradas de máximo 0.6 s.
- Rendimiento actual: Lighthouse móvil 100, LCP 0.8 s. Cuidar no empeorarlo (peso de imágenes, fuentes).
- En móvil, la foto del hero se reemplaza por un GIF de 1px para ahorrar datos (decisión deliberada).

## 5. Estructura actual de la página (`/`)

Orden: Header, Hero, Servicios, Por qué elegirnos, Trabajos (galería), Preguntas frecuentes, Contacto, Footer, barra de acción móvil.

### Header
Logo "LOS CAMILOS" (ícono de llama/soldadura naranja), enlaces Servicios / Trabajos / Contacto, botón verde WhatsApp. En móvil, menú hamburguesa de pantalla completa.

### Hero (una pantalla completa)
- H1: **SOLDADURA** (gigante, blanco) + **Y ESTRUCTURAS METÁLICAS** (naranja).
- Línea fuerte: "Taller familiar en Bonito Oriental, Colón."
- Subtexto: "Más de 15 años fabricando y reparando lo que el campo usa todos los días."
- Lista: Pailas ganaderas · Techados y estructuras metálicas · Reparación de maquinaria agrícola · Soldadura de arco.
- CTAs: "Escribir por WhatsApp" (verde, principal) y "Ver trabajos" (contorno).
- Foto: `pailaCamionLargo` con leyenda y cinta de franjas de peligro naranja/negro. Indicador "Desliza".
- **Problema detectado:** el título domina ~40% de la pantalla y la información útil queda pequeña y gris. No se ve teléfono ni horario sin bajar.

### Servicios (aprobados, sin reescribir)
Índice de filas a todo el ancho; cada fila con título, descripción y botón "Cotizar" (WhatsApp con mensaje prellenado). Panel sticky con la foto del servicio activo.

| # | Servicio | Descripción | Mensaje de WhatsApp | Foto |
|---|---|---|---|---|
| 1 | Pailas ganaderas | ¿Necesita transportar agua para su ganado? Fabricamos pailas a la medida de su camión o pick-up, con lámina gruesa para que le dure años. | Hola, necesito una paila ganadera. ¿Me puede dar precio? | `pailaCamionLado` |
| 2 | Maquinaria agrícola | ¿Picadora parada, forrajera dañada o molino que no muele? Tráigala y la dejamos funcionando. Reparamos todo tipo de equipo de campo. | Hola, necesito reparar maquinaria agrícola. ¿Puedo llevarla al taller? | `remolquePicadora` |
| 3 | Soldadura de arco | Desde portones hasta estructuras pesadas: soldamos hierro y acero con arco eléctrico. Uniones fuertes que no se quiebran. | Hola, necesito un trabajo de soldadura. ¿Me puede cotizar? | `porton` |
| 4 | Techados metálicos | ¿Techo con goteras o necesita uno nuevo? Construimos y reparamos techos para casas, bodegas, establos y galeras. | Hola, necesito cotizar un techado metálico. | `techo` |
| 5 | Básculas y romanas | Si su báscula no pesa bien, la reparamos y calibramos. Servicio para uso ganadero, agrícola y comercial. | Hola, necesito reparar una báscula/romana. ¿Tienen disponibilidad? | `bascula` |

Cada servicio tiene además su propia página: `/servicios/pailas-ganaderas/`, `/servicios/maquinaria-agricola/`, `/servicios/soldadura-de-arco/`, `/servicios/techados-metalicos/`, `/servicios/basculas-y-romanas/`. Contenido de cada una en `src/config/seo.ts`.

### Por qué elegirnos
- Frase manifiesto: "Un taller de **familia** donde usted habla con el **dueño**, le damos precio antes de empezar y cada unión se **revisa** antes de salir." (palabras en naranja).
- Foto del equipo (`equipo`), con leyenda "El equipo de Taller Los Camilos, Bonito Oriental, Colón."
- Cuatro razones:
  1. **Más de 15 años con la comunidad.** Don Héctor y su familia llevan más de 15 años sirviendo a Bonito Oriental. No somos un taller nuevo, somos sus vecinos de toda la vida.
  2. **Cada soldadura se prueba.** Usamos materiales de primera y revisamos cada unión antes de entregar.
  3. **Cotización gratis, sin sorpresas.** Le damos precio antes de empezar y ese es el precio final. Sin costos ocultos ni cobros de última hora.
  4. **Trato directo con el dueño.** Usted habla directamente con Don Héctor. Sin intermediarios ni demoras: la confianza de un trato personal.

### Trabajos (galería)
- Título "Trabajos". Texto: "Fotos de trabajos entregados en Bonito Oriental y la región. Lo que ve es lo que hacemos."
- Cuadrícula de 10 fotos con leyenda; al hacer clic abre un visor (lightbox) con la foto grande. Orden actual: ver sección 7.

### Preguntas frecuentes
Acordeón de 8 preguntas (también alimenta el schema FAQPage): dónde están, horario, cómo cotizar, pailas a la medida, maquinaria, básculas, techos, tipos de soldadura. Texto en `src/config/seo.ts`.

### Contacto
- Título "Contacto". Texto: "Escríbanos o llámenos para cotizar su trabajo. Le atendemos con gusto."
- Teléfono, WhatsApp, ubicación con dirección y enlace "Abrir en Google Maps", horario completo, mapa de Google (carga al hacer clic).

### Footer
Logo, enlaces (Servicios, Trabajos, Contacto), enlaces a las 5 páginas de servicio, teléfono, WhatsApp, "© año Taller Los Camilos", "Bonito Oriental, Colón, Honduras".

## 6. Páginas del sitio

| Ruta | Contenido |
|---|---|
| `/` | Landing completa |
| `/servicios/<slug>/` (5) | H1 "<Servicio> en Bonito Oriental, Colón", descripción, lista "Qué cubre", foto, CTA de WhatsApp, enlaces a otros servicios, migas de pan |
| `/404` | Error con botón "Volver al inicio" y WhatsApp |

SEO y GEO ya implementados (no romper al rediseñar): un solo H1 por página, schema JSON-LD en `Layout.astro`, `llms.txt`, `robots.txt`, sitemap, hreflang no aplica (solo es-HN). Si se cambian textos clave, mantener coherencia con `src/config/seo.ts`.

## 7. Diccionario de imágenes

Todas están en el CDN del dueño. Base: `https://cdn.flujoo.dev/tallerloscamilos/<archivo>`. El sitio las optimiza en el build (WebP a los anchos usados), así que se referencian por clave en `src/config/media.ts`, nunca se copian al repo.

> Nota de verificación: las dimensiones y los nombres vienen del código y del CDN (200 OK). Solo vi con mis propios ojos `Equipo_de_trabajo.jpeg`, `pailacamionvarios pies.jpeg` (la del hero) y `pailacamiondelado.jpeg`. El resto se describe por su leyenda, que dice solo lo que se ve en la foto; conviene que las revises antes de diseñar alrededor de ellas.

| Clave | Archivo | Tamaño (px) | Orientación | Qué muestra | Uso actual |
|---|---|---|---|---|---|
| `equipo` | `Equipo_de_trabajo.jpeg` | 1280×960 | Horizontal 4:3 | **Los 8 del taller** sonriendo junto a una mesa de soldadura con una torta de cumpleaños, dentro del taller (techo de lámina, árboles al fondo). El de la derecha es probablemente Don Héctor (confirmar). Foto cálida y humana, fotografiada con luz natural | "Por qué elegirnos" (recorte 16:9 con foco al 40%) |
| `pailaCamionLargo` | `pailacamionvarios pies.jpeg` (el nombre real tiene un espacio, se escapa a `%20`) | 1280×960 | Horizontal 4:3 | Camión largo con paila ganadera roja y estructura blanca; una persona se agacha junto a las llantas, árboles al fondo | **Hero**, imagen OG/social y schema |
| `pailaCamionLado` | `pailacamiondelado.jpeg` | 1280×960 | Horizontal 4:3 | Paila ganadera para camión, vista lateral (camión blanco, paila roja y blanca, patio de tierra) | Servicios (pailas), galería |
| `pailaCamionTrasera` | `pailacamiontracera.jpeg` | 1280×960 | Horizontal 4:3 | Paila ganadera para camión, vista trasera | Galería |
| `pailaCarro` | `pailacarro.jpeg` | 1280×960 | Horizontal 4:3 | Paila ganadera para carro (pick-up) | Galería |
| `jaulaCarro` | `jaulacarro.jpeg` | 1280×720 | Horizontal 16:9 | Jaula ganadera para carro | Galería |
| `remolquePicadora` | `remolquedepicadora.jpeg` | **720×1280** | **Vertical 9:16** | Remolque para picadora | Servicios (maquinaria), galería |
| `porton` | `porton.jpeg` | 1280×960 | Horizontal 4:3 | Portón metálico | Servicios (soldadura), galería |
| `techo` | `Techo.jpeg` | **1600×900** | Horizontal 16:9 | Instalación de techo metálico | Servicios (techados), galería, schema |
| `techoGalera` | `techogalera.jpeg` | 1280×720 | Horizontal 16:9 | Techo de galera | Galería |
| `bascula` | `bascula.jpeg` | 1280×960 | Horizontal 4:3 | Báscula ganadera | Servicios (básculas), galería, schema |

### Por orientación (útil para armar layouts)
- **Vertical:** `remolquePicadora` (única; necesita contenedor alto o recorte con cuidado).
- **16:9:** `jaulaCarro`, `techo`, `techoGalera`.
- **4:3:** `equipo`, `pailaCamionLargo`, `pailaCamionLado`, `pailaCamionTrasera`, `pailaCarro`, `porton`, `bascula`.

### Por tema
- **Pailas (5 variantes de camión y carro):** `pailaCamionLargo`, `pailaCamionLado`, `pailaCamionTrasera`, `pailaCarro`, más `jaulaCarro` (relacionada).
- **Techos:** `techo`, `techoGalera`.
- **Soldadura y estructuras:** `porton`.
- **Maquinaria:** `remolquePicadora`.
- **Básculas:** `bascula`.
- **Personas:** `equipo` (la única con rostros; es el mayor activo de confianza del sitio).

### Orden actual de la galería
`pailaCamionLado`, `techo`, `bascula`, `remolquePicadora`, `pailaCamionTrasera`, `porton`, `jaulaCarro`, `pailaCamionLargo`, `pailaCarro`, `techoGalera`. La galería no incluye `equipo`.

### Carencias para el diseño (vale decirlo antes de diseñar)
- No hay foto del taller por fuera ni de los soldadores trabajando (chispas, arco), que sería el recurso visual más fuerte para la categoría.
- No hay foto de Don Héctor individual, ni fotos "antes y después".
- No hay logo oficial: hoy el ícono es una llama naranja en SVG (`public/favicon.svg`).
- Ningún video.
- Si el nuevo diseño necesita más fotos, hay que pedírselas al dueño; **no usar stock** (va contra la marca).

## 8. Cómo usar una foto nueva en el sitio

1. Subirla al CDN: `https://cdn.flujoo.dev/tallerloscamilos/<archivo>`.
2. Agregarla en `src/config/media.ts` (clave, archivo, ancho, alto y leyenda que describa solo lo visible).
3. Usarla con el componente `<Image>` de Astro (da WebP, `widths` y `sizes`). Foto sobre el pliegue: `loading="eager"` y `fetchpriority="high"`; el resto, `lazy`.
4. Texto alternativo descriptivo con ubicación (ya lo hace `media.ts` con la leyenda).

## 9. Recomendaciones para el rediseño

- **Prioridad visual:** servicios y WhatsApp primero; que el título sea grande pero no el 40% de la pantalla.
- **Ver teléfono y horario sin bajar**, en desktop y móvil.
- **Usar `equipo` más arriba:** hoy está en la mitad de la página y es la mejor prueba de "taller familiar".
- Mantener: paleta oscura con naranja, tipografía condensada, fotos reales, sin fondos decorativos.
- Antes de dar por cerrado un diseño, correr Lighthouse móvil (hoy 100) y revisar a 390 px y 1440 px.
