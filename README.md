# Estudio Jurídico Coré — Landing

Landing page del **Estudio Jurídico Coré** (Dra. Coré Gimena), Aristóbulo del Valle, Misiones.

Sitio estático construido con [Astro](https://astro.build/). Estética industrial cálida (madera, hierro, tonos oscuros) con smooth scroll, animaciones al hacer scroll, pestañas interactivas de áreas, calendario de turnos (Calendly) y mapa de ubicación.

---

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm (viene con Node)

## Puesta en marcha

```bash
npm install       # instala dependencias (solo la primera vez)
npm run dev       # levanta el sitio en http://localhost:4321
```

| Comando           | Qué hace                                            |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en vivo          |
| `npm run build`   | Genera el sitio final en la carpeta `dist/`         |
| `npm run preview` | Previsualiza el `build` de producción localmente    |

> Si al correr `npm run dev` dice que ya hay un server corriendo:
> `astro dev stop` (lo frena) o `astro dev --force` (lo reemplaza).

---

## Cómo editar el contenido

**Casi todo el texto y los datos se editan en un solo archivo:**

```
src/config/site.ts
```

Ahí están, listos para cambiar:

- **Datos del estudio**: nombre, abogada, dirección, ubicación.
- **Contacto**: número de WhatsApp, mensaje predefinido, Instagram, email, link de Calendly.
- **Coordenadas del mapa** (`mapQuery`).
- **Áreas de práctica** (`areas`): título e ítems de cada una.
- **Valores** (`values`) y **métricas** (`stats`).

Al guardar, el sitio se actualiza solo mientras `npm run dev` esté corriendo.

### Ajustes puntuales

- **Calendly**: además del link en `site.ts`, el idioma del calendario se
  configura desde la cuenta de Calendly (Account Settings → Language & time).
- **Imágenes**: están en `public/assets/img/`. El fondo del hero es `hero-bg.png`.
- **Textos de secciones** (títulos, párrafos): dentro de cada componente en
  `src/components/`.

---

## Estructura del proyecto

```
public/
  assets/img/        Imágenes (fondo del hero, etc.)
  favicon.svg        Ícono del sitio (monograma CC)
src/
  config/site.ts     ← Contenido y datos editables (empezá por acá)
  layouts/Layout.astro   Head, fuentes, Calendly y scripts (scroll, animaciones)
  components/        Secciones: Header, Hero, Estudio, Stats, Areas, Valores,
                     Agenda, Contacto, Footer, WhatsAppFab, Monogram
  pages/index.astro  Arma la página con todas las secciones
  styles/global.css  Estilos globales y paleta de colores
```

---

## Publicar el sitio (deploy)

El sitio es estático, así que se puede publicar gratis. Opción recomendada: **Netlify**.

1. Subir el proyecto a un repositorio de GitHub.
2. En [Netlify](https://www.netlify.com/): *Add new site → Import from GitHub*.
3. Configuración de build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy. Queda una URL tipo `estudiocore.netlify.app` (después se le puede
   conectar un dominio propio).

> Alternativa sin repo: correr `npm run build` y arrastrar la carpeta `dist/`
> a [app.netlify.com/drop](https://app.netlify.com/drop).

---

## Notas técnicas

- **Stack:** Astro (0 JS por defecto) + [Lenis](https://github.com/darkroomengineering/lenis) para el smooth scroll.
- **Rendimiento y SEO:** al ser HTML estático, carga muy rápido y es fácil de indexar.
- **Accesibilidad:** respeta `prefers-reduced-motion` (desactiva animaciones si el usuario lo pide) y las pestañas de áreas se navegan con teclado.
