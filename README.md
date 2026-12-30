# Capa & Escala 3D — Medellín, Colombia

Sitio web y portal interno de operaciones para **Capa & Escala 3D**, estudio de diseño e impresión 3D enfocado en maquetas arquitectónicas, mockups corporativos B2B, diseño 3D a medida y objetos paramétricos (optimizado para **Creality SPARKX i7 Color Combo**).

## Estructura del Proyecto

- `index.html`, `styles.css`, `script.js`: Landing page pública con cotizador instantáneo en COP y deep-link a WhatsApp.
- `admin.html`, `admin.js`: Portal interno privado (`noindex`) con checklist legal (Medellín/Colombia), manual técnico por línea, calculadora real de costos/márgenes, plantillas de WhatsApp y tracker local de pedidos.
- `assets/`: Imágenes editoriales del proyecto.
- `robots.txt`, `sitemap.xml`, `llms.txt`: Configuración SEO, GEO y AEO.

## Configuración rápida antes de publicar

1. Editar `WHATSAPP_NUMBER` en `script.js` con tu número real (`57...`).
2. Reemplazar `https://capayescala3d.com/` por tu dominio definitivo en `index.html`, `robots.txt`, `sitemap.xml` y `llms.txt`.
