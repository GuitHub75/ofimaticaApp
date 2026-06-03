# Clases Avanza — Portal del Curso

Portal web profesional que centraliza los 5 módulos del curso de ofimática:

- **Módulo 1**: Línea de Comandos (CMD)
- **Módulo 2**: Microsoft Word
- **Módulo 3**: Microsoft Access
- **Módulo 4**: Microsoft Excel
- **Módulo 5**: PowerPoint + IA

Construido con **Next.js 14** (App Router), **React 18**, **TypeScript** y **Tailwind CSS**. Diseñado para desplegarse en **Vercel** con cero configuración adicional.

---

## Características

- Hero y navegación centralizada con buscador global
- Cada módulo con tarjeta visual, color propio y métricas
- Páginas de lección con iframe del HTML original + objetivos, temas y recursos descargables
- **Búsqueda global** difusa (fuse.js) con filtros por módulo y tipo de contenido
- **Sistema de progreso** persistente (localStorage), barra de avance por módulo
- Diseño dark profesional con paleta unificada
- Totalmente responsive
- SEO friendly (metadata por página, OpenGraph)

---

## Estructura

```
web/
├── public/
│   └── clases/          # Generado por scripts/copy-assets.mjs
│       ├── Modulo1/     # HTMLs originales + recursos
│       └── ...
├── scripts/
│   └── copy-assets.mjs  # Sincroniza ModuloN/ a public/clases/
├── src/
│   ├── app/             # App Router (rutas)
│   │   ├── modulos/[slug]/[lesson]/page.tsx
│   │   ├── buscar/      # Buscador
│   │   ├── progreso/    # Detalle de progreso
│   │   └── acerca/      # Sobre el curso
│   ├── components/      # Componentes reutilizables
│   ├── data/curriculum.ts  # Catálogo del curso (5 módulos, 25 lecciones)
│   └── hooks/useProgress.ts
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

---

## Desarrollo local

Requisitos: Node.js 18.18+ y npm.

```bash
cd web
npm install
npm run dev
```

Abrí http://localhost:3000

> El script `copy-assets` se ejecuta automáticamente antes del build (`prebuild`), pero también lo podés correr a mano:
>
> ```bash
> npm run copy-assets
> ```

---

## Despliegue

### 1. Subir a GitHub

Desde la raíz del repo (`Clases-Avanza/`):

```bash
git add web
git commit -m "feat: portal web del curso (Next.js)"
git push
```

### 2. Conectar con Vercel

1. Andá a [vercel.com/new](https://vercel.com/new) y conectá tu repositorio de GitHub.
2. En el paso de **Configure Project**:
   - **Root Directory**: `web`
   - Framework: Next.js (auto-detectado)
   - Build Command: `next build` (auto)
   - Output Directory: `.next` (auto)
3. Click en **Deploy**.

Vercel construirá el proyecto en ~1-2 minutos y te dará una URL pública. Cada `git push` a la rama principal redesplegará automáticamente.

---

## Cómo se actualiza el contenido

Los HTMLs viven en la raíz del repo (`Modulo1/`, `Modulo2/`, etc.). Cuando agregues o modifiques una clase:

1. Editá el HTML correspondiente en `ModuloN/...`.
2. Si querés agregar una **nueva lección** o **nuevo recurso**, actualizá `web/src/data/curriculum.ts` con la entrada correspondiente.
3. Hacé commit y push. Vercel reconstruirá y copiará los assets automáticamente.

> El script `copy-assets.mjs` corre durante el `prebuild` y replica TODA la jerarquía de `ModuloN/` dentro de `web/public/clases/ModuloN/`, así que los enlaces y assets relativos del HTML siguen funcionando sin tocar nada.

---

## Decisiones técnicas

- **App Router** en lugar de Pages Router por compatibilidad a futuro y mejor SSG.
- **HTMLs originales en `public/`**: cero conversión, conserva todos los estilos inline, fuentes Google y JavaScript de cada clase. Se embeben con `<iframe>` dentro de la página de lección.
- **Sin base de datos**: progreso en `localStorage`. El portal es 100% estático aparte de la hidratación cliente.
- **Búsqueda client-side** con fuse.js sobre un índice generado en build. Para 25 lecciones es óptimo.

---

## Licencia

Material educativo de Clases Avanza. Uso académico libre.
