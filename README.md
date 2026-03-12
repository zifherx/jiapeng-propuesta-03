# JIAPENG — Sitio Web Next.js

Sitio web completo para **JIAPENG Motos / Cargueros**, construido con Next.js 16 + TypeScript + Framer Motion.

---

## Instalación en Windows

### Requisitos previos
- Node.js 18+ → https://nodejs.org (descargar versión LTS)

### Pasos

1. Descomprime el ZIP en una carpeta (ej: `C:\Proyectos\jiapeng-web`)
2. Abre PowerShell o CMD en esa carpeta
3. Ejecuta:

```
npm install
npm run dev
```

4. Abre el navegador en: http://localhost:3000

---

## Estructura

```
app/
  page.tsx              → Inicio
  catalogo/page.tsx     → Catálogo con filtros sidebar
  catalogo/[slug]/      → Detalle de producto
  nosotros/page.tsx     → Historia y valores
  contacto/page.tsx     → Formulario + FAQ
components/
  Navbar, HeroCarousel, MotoCard, CotizadorModal, Footer, WhatsApp...
lib/
  data.ts               → Datos de motos, slides, regiones
```

## Comandos

```
npm run dev      → Desarrollo en localhost:3000
npm run build    → Build de producción
npm run start    → Servir build de producción
```

## Personalización rápida

- **Número WhatsApp**: busca `51944123456` en todo el proyecto y reemplaza
- **Motos / precios**: edita `lib/data.ts` → array `MOTOS`
- **Formulario real**: reemplaza el setTimeout en CotizadorModal.tsx con Formspree o EmailJS

## Despliegue

**Vercel (gratis)**: sube a GitHub → importa en vercel.com → deploy automático

**Hosting compartido**: agrega `output: 'export'` en next.config.ts, luego `npm run build` y sube la carpeta `out/` por FTP

