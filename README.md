# Cornisa Capital — web

Web estática (HTML + CSS + JS, sin dependencias) de **Cornisa Capital**, boutique de inversión inmobiliaria en Madrid.
Página actual: **Nosotros** (`/` y `/nosotros`).

## Estructura

```
cornisa-capital/
├── index.html            ← página "Nosotros"
├── vercel.json           ← URLs limpias (/nosotros)
├── assets/
│   ├── css/styles.css    ← colores y tipografías en :root
│   ├── js/main.js        ← cabecera al hacer scroll, menú, animaciones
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

- Dirección, teléfono, email y número de WhatsApp (pie de página y botón flotante).
- Razón social y datos de registro (pie de página).
- Fotos: ahora se cargan desde Unsplash (licencia gratuita). Para usar las tuyas, guárdalas en `assets/img/` y cambia las rutas en `index.html`.
- Colores: variables `--navy` y `--brass` en `assets/css/styles.css`.

## Marca

- Azul marino `#131E45` · Latón `#C29A5B`
- Titulares: Baskervville · Texto y logotipo: Jost (Google Fonts)
- El símbolo es una "C" coronada por una cornisa.
