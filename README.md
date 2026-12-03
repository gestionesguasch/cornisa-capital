# Insula — web

Web estática (HTML + CSS + JS, sin dependencias) de **Insula**, firma de private equity que invierte en activos inmobiliarios en Madrid.
Una página por apartado; se pasa de una a otra con el menú:

- **Inicio** (`/`): solo la portada animada a pantalla completa.
- **Proyectos** (`/proyectos`)
- **Identidad** (`/identidad`): quiénes somos, cifras y equipo.
- **Filosofía** (`/filosofia`): método, principios y compromiso ESG.
- **Adquisiciones** (`/adquisiciones`): para presentar edificios.

## Estructura

```
cornisa-capital/          ← carpeta del repositorio
├── index.html            ← Inicio (solo portada)
├── proyectos.html
├── identidad.html
├── filosofia.html
├── adquisiciones.html
├── vercel.json           ← URLs sin .html y redirección /nosotros → /identidad
├── assets/
│   ├── css/styles.css    ← colores y tipografías en :root
│   ├── js/main.js        ← cabecera, menú, animaciones, vídeo, contadores, carrusel
│   └── brand/            ← logos en SVG (vectoriales) y PNG
└── README.md
```

La cabecera, el menú y el pie de página son iguales en todas las páginas: si cambias uno, cámbialo en los cinco archivos.

## Verlo en tu ordenador

Abre `index.html` con doble clic, o mejor con un servidor local:

```bash
npx serve .
```

## Subir a GitHub

```bash
cd cornisa-capital
git init
git add .
git commit -m "Primera versión de la web"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/cornisa-capital.git
git push -u origin main
```

(Primero crea el repositorio vacío `cornisa-capital` en github.com → New repository.)

## Publicar en Vercel

1. Entra en vercel.com → **Add New… → Project**.
2. Importa el repositorio `cornisa-capital` desde GitHub.
3. Framework Preset: **Other**. No hace falta build command ni output directory.
4. **Deploy**. Cada `git push` a `main` vuelve a publicar la web sola.

## Qué personalizar antes de publicar

- **Cifras** (120 MM €, 14 edificios, 32k m²) en `identidad.html`: son de ejemplo. Cámbialas (atributo `data-to`) o borra la sección.
- **Proyectos** en `proyectos.html`: nombres, barrios y fotos de ejemplo.
- **Criterios de inversión** en `adquisiciones.html`: revísalos para que digan exactamente lo que buscáis.
- Dirección, teléfono, email (ahora `info@tudominio.com`) y número de WhatsApp (pie de página y botón flotante).
- Razón social y datos de registro (pie de página).
- Fotos: ahora se cargan desde Unsplash (licencia gratuita). Para usar las tuyas, guárdalas en `assets/img/` y cambia las rutas en `index.html`.
- Colores: variables `--navy` y `--accent` en `assets/css/styles.css`.

## Vídeo de portada

- Igual que en la referencia: a pantalla completa y sin texto, con un degradado azul suave arriba para que se lea el menú.
- Es una secuencia animada (no un .mp4): tres fotos de fachadas clásicas de viviendas de Madrid a pleno sol (Pexels, licencia libre) con movimiento lento de cámara (acercamiento, barrido y panorámica vertical) y fundidos, en bucle de 21 s. Está hecha solo con CSS, así que pesa poco y no depende de ningún servidor de vídeo.
- Cambiar fotos: edita las tres URLs de `.kb__shot` en `index.html`.
- Ritmo y movimientos: `@keyframes kb-push`, `kb-pan` y `kb-tilt` en `assets/css/styles.css`.
- Degradado y realce de luz: `.video-hero__overlay` y el `filter` de `.kb__shot` en `assets/css/styles.css`.
- Para poner un vídeo real (grabado con dron o comprado en iStock): súbelo como `assets/video/portada.mp4` (mejor < 10 MB, sin audio, horizontal) y sustituye el bloque `.kb` por
  `<video class="video-hero__media" autoplay muted loop playsinline src="assets/video/portada.mp4"></video>`.

## Marca

- Azul marino `#0B1F3A` (principal) · Piedra `#E9E4DA` (fondos y botones sobre oscuro) · Pizarra `#5B6675` (textos secundarios)
- Titulares y logotipo: Cormorant Garamond · Texto: Inter (Google Fonts)
- Logotipo tipográfico: INSULA en Cormorant Garamond con una doble línea encima (la cornisa) y "PRIVATE EQUITY · MADRID" debajo en la versión vertical.
- Icono: la "I" convertida en columna clásica, con doble línea arriba (capitel) y abajo (basa).
- *Insula* era el nombre del edificio de viviendas de varias plantas en la antigua Roma.
