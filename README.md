# Insula — web

Web estática (HTML + CSS + JS, sin dependencias) de **Insula Private Equity**, firma de private equity que invierte en activos inmobiliarios residenciales en Madrid.
Inspirada en la estructura de imparcapital.com: **cada apartado es una página distinta** y se pasa de una a otra con el menú.

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Portada animada y, debajo, un resumen de cada apartado (cifras, identidad, filosofía, carrusel de proyectos, adquisiciones y ESG) con botón a su página |
| Identidad | `identidad.html` | Quiénes somos, cifras, transformación y equipo |
| Filosofía | `filosofia.html` | Selección, principios y 4 bloques de cómo invertimos |
| Vehículos de inversión | `vehiculos.html` | Formas de invertir, ficha de estrategia y gestora |
| Proyectos | `proyectos.html` | Listado con filtros (Residencial / Living / Uso mixto) |
| Ficha de proyecto | `proyecto-*.html` | Una página por proyecto: datos, textos, fotos y otros proyectos |
| ESG | `compromiso.html` | Medio ambiente, impacto social y gobernanza |
| Equipo | `equipo.html` | Miembros del equipo |
| Adquisiciones | `adquisiciones.html` | Criterios, proceso y formulario para presentar edificios |
| Contacto | `contacto.html` | Datos de contacto y formulario (también "Área inversores") |
| Legales | `aviso-legal.html`, `privacidad.html` | Plantillas a completar |
| Error | `404.html` | Página de "no encontrada" |

## Idiomas

La web está en español (raíz) y en inglés (carpeta `en/`, con los mismos nombres de archivo). El botón ES | EN de la cabecera
lleva a la misma página en el otro idioma. Si cambias un texto, cámbialo en las dos versiones.

## Estructura

```
cornisa-capital/          ← carpeta del repositorio
├── *.html                ← una página por apartado (español)
├── en/                   ← las mismas páginas en inglés
├── _redirects, _headers  ← configuración de Cloudflare Pages (redirecciones y caché)
├── vercel.json           ← lo mismo para Vercel (si algún día se usa)
├── sitemap.xml, robots.txt
├── assets/
│   ├── css/styles.css    ← colores y tipografías en :root
│   ├── js/main.js        ← cabecera, menú, animaciones, contadores, filtros y formularios
│   └── brand/            ← logos en SVG (vectoriales) y PNG, favicon
└── README.md
```

La cabecera, el menú y el pie son iguales en todas las páginas: se generan con un script, así que si cambias uno a mano, cámbialo en todos los archivos.

## Publicar en Cloudflare Pages (insulacapital.pages.dev)

1. Entra en dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git**.
2. Elige el repositorio `cornisa-capital` de GitHub.
3. Project name: **insulacapital** (da la dirección `insulacapital.pages.dev`; `insula.pages.dev` ya estaba cogido).
4. Framework preset: **None**. Build command: vacío. Build output directory: `/`.
5. **Save and Deploy**. Cada cambio que subas a `main` en GitHub vuelve a publicar la web sola.

Si algún día Cloudflare deja de publicar los cambios (aviso "disconnected from your Git account"), entra en
GitHub → Settings → Applications → Cloudflare Workers and Pages → Configure, y comprueba que en **Repository access**
está marcado `cornisa-capital`.

Cloudflare quita el `.html` de las direcciones (`/proyectos` en vez de `/proyectos.html`) y usa `404.html` automáticamente.

## Qué personalizar antes de publicar

- **Cifras** (120 MM €, 14 edificios, 32k m²) en `identidad.html`: son de ejemplo.
- **Proyectos**: los 6 proyectos, sus datos y fotos son de ejemplo (llevan la nota "Proyecto de ejemplo").
- **Vehículos**: completa la ficha de estrategia (importes, plazos) y los datos de la sociedad gestora.
- **Equipo**: nombres, cargos y fotos.
- Dirección, teléfono, email (ahora `info@tudominio.com`) y número de WhatsApp.
- Razón social y datos registrales (pie y páginas legales). Las páginas legales son plantillas: revísalas con un abogado.
- **Formularios**: sin servidor, al enviar abren el correo del visitante con el mensaje ya escrito. Para recibirlos directamente,
  crea un formulario en un servicio como Formspree y pon su dirección en el atributo `action` del `<form>`.
- Fotos: se cargan desde Pexels y Unsplash (licencia gratuita). Para usar las tuyas, guárdalas en `assets/img/` y cambia las rutas.

## Portada

Secuencia animada de tres fotos de fachadas clásicas de Madrid a pleno sol, con movimiento lento de cámara y fundidos (solo CSS).
Para poner un vídeo real, súbelo como `assets/video/portada.mp4` y sustituye el bloque `.kb` de `index.html` por
`<video class="video-hero__media" autoplay muted loop playsinline src="assets/video/portada.mp4"></video>`.

## Marca

- Azul marino `#0B1F3A` · Piedra `#E9E4DA` · Pizarra `#5B6675` · Fondo claro `#F4F1EB`
- Logotipo: INSULA en mayúsculas anchas con remates en cuña (Marcellus engrosada, convertida a trazos) y "PRIVATE EQUITY"
  debajo en Poppins Light muy espaciada. Icono: la "I" de la misma letra.
- Tipografías de la web: Cormorant Garamond (titulares) y Poppins (texto), de Google Fonts.
- *Insula* era el nombre del edificio de viviendas de varias plantas en la antigua Roma.
