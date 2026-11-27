# Cornisa Capital — web

Web estática (HTML + CSS + JS, sin dependencias) de **Cornisa Capital**, boutique de inversión inmobiliaria en Madrid.
Páginas: **Inicio** (`/`, con vídeo de portada) y **Nosotros** (`/nosotros`).

## Estructura

```
cornisa-capital/
├── index.html            ← Inicio (vídeo, cifras, proyectos…)
├── nosotros.html         ← Nosotros
├── vercel.json           ← URLs limpias (/nosotros sin .html)
├── assets/
│   ├── css/styles.css    ← colores y tipografías en :root
│   ├── js/main.js        ← cabecera, menú, animaciones, vídeo, contadores, carrusel
│   └── brand/            ← logos en SVG (vectoriales) y PNG
└── README.md
```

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
git commit -m "Primera versión de la web de Cornisa Capital"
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

- **Cifras de la home** (120 MM €, 14 edificios, 32k m²): son de ejemplo. Cámbialas en `index.html` (atributo `data-to`) o borra la sección.
- **Proyectos de la home**: nombres, barrios y fotos de ejemplo.
- Dirección, teléfono, email y número de WhatsApp (pie de página y botón flotante).
- Razón social y datos de registro (pie de página).
- Fotos: ahora se cargan desde Unsplash (licencia gratuita). Para usar las tuyas, guárdalas en `assets/img/` y cambia las rutas en `index.html`.
- Colores: variables `--navy` y `--brass` en `assets/css/styles.css`.

## Vídeo de portada

- Fuente: Casa Gallardo (Plaza de España, Madrid), vídeo de Paul Bredt en Pexels (licencia libre, uso comercial permitido).
- Es un vídeo vertical: en ordenador ocupa una columna a la derecha con el titular a la izquierda; en móvil ocupa toda la pantalla.
- Se carga desde el servidor de Pexels (1080×1920 en pantallas grandes o retina, 720×1280 en el resto).
- Se reproduce en bucle a velocidad 0,85 (`data-rate`) con un fundido en cada vuelta (`data-loop-end`).
- Para usar tu propio vídeo: súbelo como `assets/video/portada.mp4` (mejor < 10 MB, sin audio, vertical) y cambia `data-src-hd` y `data-src-sd` por esa ruta.

## Marca

- Azul marino `#131E45` · Latón `#C29A5B`
- Titulares: Baskervville · Texto y logotipo: Jost (Google Fonts)
- El símbolo es una "C" coronada por una cornisa.
