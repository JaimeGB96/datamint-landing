# Datamint — Landing page (Astro)

Landing de Datamint migrada del mockup `Main.dc.html` a Astro. Es estática; solo la sección de planes carga un script pequeño (sin frameworks) para el selector mensual/anual.

## Empezar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist listo para publicar
npm run preview  # sirve el build localmente
```

Requiere Node 18.20+ (recomendado 20 o 22).

## Antes de publicar

1. Copia las 2 imágenes de la exportación original a `public/assets/` (ver `public/assets/LEEME.txt`).
2. Edita `src/data/site.ts`: **precios y beneficios de los planes (son de ejemplo)**, número de WhatsApp, teléfono, dirección y enlaces de redes sociales (ahora tienen placeholders).
3. Cambia `site` en `astro.config.mjs` por tu dominio real.

## Estructura

```
src/
├─ data/site.ts          ← textos, contacto, servicios y valores (edita aquí)
├─ styles/global.css     ← colores, botones, tarjetas y animaciones
├─ layouts/Layout.astro  ← <head>, fuentes y metadatos SEO
├─ components/
│  ├─ Navbar.astro
│  ├─ Hero.astro
│  ├─ Services.astro
│  ├─ About.astro
│  ├─ Pricing.astro      ← planes con selector mensual/anual "liquid glass"
│  ├─ Contact.astro
│  └─ Footer.astro
└─ pages/index.astro     ← arma la página con los componentes
```

Para agregar un servicio nuevo, añade un objeto al arreglo `services` en `src/data/site.ts`; la tarjeta aparece sola.

## Publicar

Funciona en Netlify, Vercel, Cloudflare Pages o GitHub Pages: comando de build `npm run build`, carpeta de salida `dist`.

