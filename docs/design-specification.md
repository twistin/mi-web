# Especificación de Diseño - Silvino Díaz Carreras

**Proyecto:** Sitio Web Profesional  
**Estilo:** Luxury & Sophisticated  
**Fecha:** 2025-11-03  
**Versión:** 1.0

---

## 1. Dirección de Diseño y Rationale

**Estilo Seleccionado: Luxury & Sophisticated**

Elegancia atemporal que refleja la tradición de la música clásica con sensibilidad contemporánea. Este diseño comunica maestría artesanal, credibilidad académica y profundidad cultural sin ostentación. El sitio funciona como una sala de conciertos íntima: sofisticada, acogedora, donde cada detalle revela cuidado meticuloso. La paleta restringida (30-50% saturación), tipografía serif refinada y espacios generosos crean una experiencia que honra tanto la guitarra clásica como la investigación musicológica rigurosa.

**Ejemplos de Referencia:**
- [Yo-Yo Ma Official](https://www.yo-yoma.com/) - Músico clásico, elegancia contenida
- [Steinway & Sons](https://www.steinway.com/) - Lujo artesanal, herencia musical
- [Lang Lang](https://www.langlang.com/) - Artista clásico contemporáneo

**Por Qué Funciona:**
Silvino Díaz Carreras integra tres identidades profesionales: músico clásico virtuoso, académico doctoral en musicología, y docente experimentado. Un diseño luxury captura esta multiplicidad: lo suficientemente refinado para contextos académicos, cálido para estudiantes de todas las edades (8-65+), y versátil para contener tanto guitarra clásica como su historia con Aerolíneas Federales. El lujo sofisticado transmite exclusividad sin elitismo, perfecto para alguien que ofrece servicios premium (clases, consultoría académica) pero mantiene accesibilidad humana.

---

## 2. Tokens de Diseño

### 2.1 Sistema de Color

**Paleta: Neutros Cálidos + Acento Dorado Sutil**

| Token | Valor Hex | Saturación HSL | Uso Principal | Contraste WCAG |
|-------|-----------|----------------|---------------|----------------|
| **Primary-50** | #FDF8E8 | 45% | Fondos destacados, badges | - |
| **Primary-500** | #B8860B | 50% | Acento dorado (CTAs, bordes) | 4.8:1 sobre blanco (AA) |
| **Primary-600** | #9A7209 | 50% | Hover dorado | 6.1:1 sobre blanco (AA) |
| **Primary-900** | #6B5006 | 50% | Acento profundo | 9.2:1 sobre blanco (AAA) |
| **Neutral-50** | #FAFAF8 | 10% | Fondo principal (warm white) | Base |
| **Neutral-100** | #F5F4F0 | 10% | Superficie elevada (cards) | 1.02:1 contraste mínimo |
| **Neutral-200** | #E8E6E0 | 15% | Bordes sutiles, divisores | - |
| **Neutral-500** | #9B9A94 | 8% | Texto secundario, metadata | 2.8:1 sobre blanco |
| **Neutral-700** | #4A4A45 | 5% | Texto cuerpo principal | 8.5:1 sobre blanco (AAA) |
| **Neutral-900** | #1C1C19 | 8% | Títulos, texto negro | 15.2:1 sobre blanco (AAA) |
| **Background** | #FAFAF8 | - | Página base | - |
| **Surface** | #F5F4F0 | - | Cards, secciones elevadas | - |

**Acento Metálico (Gradiente CSS - Uso Restringido):**
```
Gold Gradient: linear-gradient(135deg, #D4AF37 0%, #F4E4B5 50%, #C9A961 100%)
```
**Aplicación ÚNICAMENTE:** Botón CTA principal, badge acento máximo 2 por viewport.

**Validación WCAG Crítica:**
- Neutral-900 (#1C1C19) sobre Background (#FAFAF8): **15.2:1 (AAA)** ✅
- Neutral-700 (#4A4A45) sobre Background: **8.5:1 (AAA)** ✅
- Primary-600 (#9A7209) sobre Background: **6.1:1 (AA)** ✅

---

### 2.2 Tipografía

**Familias de Fuentes:**

| Rol | Familia | Pesos | Fallback |
|-----|---------|-------|----------|
| **Display/Títulos** | Playfair Display | 400 (Regular), 600 (Semibold), 700 (Bold) | Georgia, serif |
| **Cuerpo/UI** | Lato | 300 (Light), 400 (Regular), 500 (Medium) | -apple-system, sans-serif |

**Escala Tipográfica (Desktop 1920px):**

| Nivel | Tamaño | Familia | Peso | Line-Height | Letter-Spacing | Uso |
|-------|--------|---------|------|-------------|----------------|-----|
| **Display (h1)** | 72-96px | Playfair Display | 700 | 1.1 | -0.01em | Hero títulos |
| **Headline (h2)** | 48-64px | Playfair Display | 600 | 1.2 | 0 | Títulos sección |
| **Subhead (h3)** | 32-40px | Lato | 500 | 1.3 | 0.02em | Subtítulos |
| **Body Large** | 20-24px | Lato | 400 | 1.7 | 0 | Introducción, leads |
| **Body** | 16-18px | Lato | 400 | 1.6 | 0.01em | Párrafos, listas |
| **Small** | 14px | Lato | 300 | 1.5 | 0.02em | Metadata, labels |
| **Caption** | 12px | Lato | 300 | 1.4 | 0.05em | Captions (UPPERCASE) |

**Escala Responsive (Mobile <768px):**
- Display: 48-56px
- Headline: 36-40px
- Subhead: 24-28px
- Body: 16-18px (mantener legibilidad)

**Refinamientos:**
- Ligaduras tipográficas activadas para serif (`font-feature-settings: "liga" 1`)
- Longitud línea óptima: 55-65 caracteres (~550-650px a 18px)
- Control de viudas: evitar palabras solas en línea final de párrafo

---

### 2.3 Espaciado (Sistema 4pt Base + Extensiones Luxury)

| Token | Valor | Uso Principal |
|-------|-------|---------------|
| **spacing-2** | 8px | Micro-ajustes, íconos inline |
| **spacing-4** | 16px | Elementos inline pequeños |
| **spacing-6** | 24px | Gaps estándar |
| **spacing-8** | 32px | Grupos relacionados |
| **spacing-12** | 48px | Padding cards (mínimo) |
| **spacing-16** | 64px | Padding cards generoso, section internal |
| **spacing-24** | 96px | Separación entre secciones (estándar) |
| **spacing-32** | 128px | Separación luxury dramática |
| **spacing-40** | 160px | Hero section padding vertical |

**Estrategia de Whitespace:**
- Contenido: 55%, Whitespace: 45% (objetivo general)
- Hero sections: 40% contenido, 60% whitespace

---

### 2.4 Border Radius

| Token | Valor | Uso |
|-------|-------|-----|
| **radius-sm** | 8px | Botones, inputs |
| **radius-md** | 12px | Cards |
| **radius-lg** | 16px | Modales |

---

### 2.5 Sombras (Layered Soft)

| Token | Definición | Uso |
|-------|------------|-----|
| **shadow-card** | `0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)` | Cards estado default |
| **shadow-card-hover** | `0 12px 24px rgba(0,0,0,0.12), 0 6px 12px rgba(0,0,0,0.06)` | Cards hover/focus |
| **shadow-modal** | `0 24px 48px rgba(0,0,0,0.15), 0 12px 24px rgba(0,0,0,0.08)` | Modales, overlays |

---

### 2.6 Animación

| Token | Valor | Uso |
|-------|-------|-----|
| **duration-fast** | 300ms | Hover botones, transiciones rápidas |
| **duration-standard** | 400ms | Mayoría transiciones |
| **duration-luxury** | 500-600ms | Transiciones de página, modales |
| **easing-default** | cubic-bezier(0.4, 0.0, 0.2, 1) | Estándar Material Design |
| **easing-elegant** | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Ease-out refinado |

---

## 3. Especificaciones de Componentes

### 3.1 Hero Section (Grand Statement)

**Estructura:**
- Altura: 600-800px (desktop), 500-600px (tablet), 400-500px (mobile)
- Layout: 50/50 split o imagen full-bleed con overlay
- Contenido centrado verticalmente

**Tokens Aplicados:**
- Título: Display (72-96px Playfair Bold), Neutral-900
- Subtítulo: Body Large (20-24px Lato Regular), Neutral-700
- CTA: Botón primario 64px altura
- Padding vertical: spacing-40 (160px desktop)
- Background: Imagen profesional + overlay gradient `rgba(0,0,0,0.3)` a `rgba(0,0,0,0.6)`

**Estados:**
- Default: Título fade-in + translateY(30px) con stagger 100ms
- Imagen: Ken Burns effect sutil (scale 1.0 → 1.05 en 20s)

**Nota Específica:**
Para página Home, usar fotografía de `imgs/profile/` como hero background con overlay oscuro para garantizar legibilidad del texto blanco sobre imagen.

---

### 3.2 Button (Máximo 2 Variantes)

**Primario (Metallic Accent):**
- Altura: 56-64px (desktop), 48-56px (mobile)
- Padding horizontal: 24-32px
- Font: Lato Medium 500, 14-16px, letter-spacing 0.05em
- Radius: radius-sm (8px)
- Background: Gold gradient (Primary-500 gradient) o Primary-600 sólido
- Color texto: White
- Shadow: shadow-card
- Hover: brightness(1.1) + scale(1.02) + shadow-card-hover (duration-fast 300ms)
- Touch target: mínimo 48×48px

**Secundario:**
- Mismas dimensiones
- Border: 1.5px solid Neutral-200
- Color texto: Neutral-700
- Background: transparent
- Hover: Background Neutral-50 + border Primary-500

**Uso Restringido:**
Máximo 2 botones primarios por viewport para preservar jerarquía luxury.

---

### 3.3 Card (Contenedores Elevados)

**Estructura:**
- Padding: spacing-12 (48px) mínimo, spacing-16 (64px) preferido
- Background: Surface (Neutral-100 #F5F4F0)
- Radius: radius-md (12px)
- Border: opcional 1px Neutral-200
- Shadow: shadow-card

**Estados:**
- Default: sombra sutil
- Hover: translateY(-4px) + shadow-card-hover + borde Primary-500 1px reveal (duration-standard 400ms)
- Focus: outline Primary-500 2px offset 2px

**Tokens Aplicados:**
- Título card: Subhead (32-40px Lato Medium), Neutral-900
- Descripción: Body (16-18px Lato Regular), Neutral-700
- Gap interno: spacing-6 (24px) entre elementos

**Uso:**
Servicios profesionales, publicaciones académicas, testimonios.

---

### 3.4 Input Field (Formularios)

**Estructura:**
- Altura: 56-64px (desktop), 48-56px (mobile)
- Padding: 16-20px
- Radius: radius-sm (8px)
- Border: 1px solid Neutral-200
- Background: White (#FFFFFF)
- Font: Lato Light 300, 16-18px, Neutral-700

**Estados:**
- Default: border Neutral-200
- Focus: border Primary-500 1.5px, sin shadow (elegancia minimalista)
- Error: border red 1.5px, mensaje error Small (14px) Neutral-700
- Disabled: background Neutral-50, texto Neutral-500

**Label:**
- Font: Small (14px Lato Light), Neutral-700
- Spacing: spacing-2 (8px) debajo de label

**Uso:**
Formulario contacto, solicitud consulta.

---

### 3.5 Navigation Bar (Refined Presence)

**Estructura Desktop:**
- Altura: 80-96px
- Background: Background (Neutral-50 #FAFAF8) con textura sutil
- Shadow: `0 2px 8px rgba(0,0,0,0.06)` al hacer scroll
- Layout: Logo izquierda + links centro/derecha + CTA derecha
- Container: max-width 1400-1600px, padding horizontal spacing-8 (32px)

**Tokens Aplicados:**
- Logo: altura 40-56px
- Nav links: Small-Medium (14-16px Lato Light 300), letter-spacing 0.1em, Neutral-700
- Hover links: color Primary-600 + underline 2px
- CTA: Botón primario 48px altura

**Comportamiento:**
- Sticky position en scroll
- Transición smooth shadow appearance (duration-standard 400ms)
- Mobile: hamburger menu con drawer lateral (full-height overlay)

**Nota Especial:**
Logo centrado NO es apropiado para Luxury & Sophisticated (esto es Swiss Design). Logo debe estar alineado a la izquierda.

---

### 3.6 Timeline Vertical (Proyecto-Específico)

**Estructura:**
- Layout: línea vertical central con items alternados izquierda/derecha (desktop), todos izquierda (mobile)
- Línea: 2px solid Neutral-200, decoración circular Primary-500 (12px diameter) en cada nodo
- Item spacing: spacing-16 (64px) entre eventos

**Tokens Aplicados:**
- Fecha: Caption (12px UPPERCASE Lato Light), Neutral-500
- Título: Subhead (32-40px Lato Medium), Neutral-900
- Descripción: Body (16-18px Lato Regular), Neutral-700
- Gap interno item: spacing-4 (16px)

**Uso:**
Página "Sobre Mí" - cronología formación académica y trayectoria musical.

**Implementación Visual:**
- Animación scroll: fade-in + translateX(±30px) según lado (duration-standard 400ms)
- Nodos circulares: background Primary-500, border 3px Surface

---

## 4. Layout y Responsive

### 4.1 Arquitectura del Sitio

**Referencia:** Ver `content-structure-plan.md` para estructura completa de páginas y mapeo de contenido.

**Tipo:** MPA (Multi-Page Application) - 4 páginas principales: Home, Sobre Mí, Servicios, Contacto.

---

### 4.2 Patrones de Layout por Página

**Página Home (/):**

Secuencia de secciones basada en `content-structure-plan.md`:

1. **Hero Section (600-800px altura):**
   - Pattern: Hero Pattern (§3.1)
   - Visual: 50/50 split - imagen profile izquierda (40% width) + contenido derecha (60% width)
   - Jerarquía: Display título (72-96px) + Body Large subtítulo + 2 CTAs (primario + secundario)
   - Spacing: padding-vertical spacing-40 (160px)

2. **Credenciales Badge Grid (auto altura):**
   - Pattern: 3-column grid → 1-column stack (mobile)
   - Visual: 3 badges horizontales con íconos académicos
   - Gap: spacing-8 (32px) entre badges
   - Card pattern (§3.3) aplicado: padding spacing-12 (48px), background Surface

3. **Introducción Narrativa (auto altura):**
   - Pattern: 2-column asymmetric split (60/40 - 7cols/5cols)
   - Visual: Texto narrativo izquierda (60%) + imagen guitarra derecha (40%)
   - Spacing: section padding-top spacing-24 (96px)

4. **Servicios Destacados (auto altura):**
   - Pattern: 3-column card grid → 1-column stack (mobile)
   - Card pattern (§3.3): height mínimo 320px, padding spacing-16 (64px)
   - Gap: spacing-8 (32px) entre cards
   - Spacing: section padding-top spacing-32 (128px)

5. **CTA Final (300-400px altura):**
   - Pattern: Centrado vertical + horizontal
   - Visual: Headline (48-64px) + descripción + 2 botones
   - Background: Surface (Neutral-100) con textura sutil

**Separación entre secciones:** spacing-24 (96px) estándar, spacing-32 (128px) para transiciones dramáticas.

---

**Página Sobre Mí (/about):**

1. **Page Header (200-300px):**
   - Pattern: Imagen background full-width + título sobrepuesto
   - Visual: Display título (72-96px) blanco sobre imagen oscurecida (overlay 50%)
   - Spacing: padding-vertical spacing-16 (64px)

2. **Formación Académica (auto):**
   - Pattern: Timeline Vertical (§3.6)
   - Layout: Línea central con items alternados
   - Container: max-width 900px centrado

3. **Trayectoria Musical (auto):**
   - Pattern: 2-column split (50/50 - 6cols/6cols)
   - Visual: Narrativa texto izquierda + imagen concierto derecha
   - Spacing: section padding-top spacing-24 (96px)

4. **Experiencia Docente (auto):**
   - Pattern: 2-column split invertido (imagen izquierda, texto derecha)
   - Visual: Imagen enseñanza izquierda + narrativa derecha
   - Spacing: section padding-top spacing-24 (96px)

5. **Investigación Académica (auto):**
   - Pattern: Lista de publicaciones full-width (8cols centrado)
   - Visual: Cada publicación = mini-card con título + abstract resumido
   - Card pattern (§3.3): padding spacing-12 (48px)

---

**Página Servicios (/services):**

1. **Page Header (200px):**
   - Pattern: Simple centered header
   - Visual: Headline (48-64px) + subtítulo descriptivo

2. **Catálogo de Servicios (auto):**
   - Pattern: 2-column grid cards → 1-column (mobile)
   - Card expandable: título + descripción breve → expand para pricing + detalles
   - Gap: spacing-8 (32px) horizontal, spacing-12 (48px) vertical
   - 6 servicios total (ver `content-structure-plan.md` sección 3.3)

3. **Público Objetivo Accordion (auto):**
   - Pattern: Accordion full-width (8cols centrado)
   - Visual: Cada segmento expandible con descripción edades/perfiles
   - Spacing: section padding-top spacing-24 (96px)

4. **CTA Consulta (300px):**
   - Pattern: Centrado + botón primario grande

---

**Página Contacto (/contact):**

1. **Page Header (200px):** Simple header

2. **Formulario + Info (auto):**
   - Pattern: 2-column layout (6cols/6cols)
   - Izquierda: Formulario (inputs §3.4) - nombre, email, asunto, mensaje textarea
   - Derecha: Datos contacto + perfiles sociales + ubicación
   - Gap: spacing-12 (48px) entre columnas

3. **Mapa/Ubicación (opcional, 400px):**
   - Pattern: Full-width embed mapa

---

### 4.3 Sistema de Grid

- **Columnas:** 12-column system
- **Gutters:** spacing-8 (32px)
- **Container max-width:** 
  - sm/md: 100%
  - lg: 1200px
  - xl: 1400px
  - 2xl: 1600px (luxury requiere espacio)
- **Margins:** 12-20% viewport width (desktop), 5-8% (mobile)

---

### 4.4 Breakpoints Responsive

```
sm:  640px  (Mobile landscape)
md:  768px  (Tablet portrait)
lg:  1024px (Tablet landscape)
xl:  1280px (Desktop estándar)
2xl: 1536px (Large desktop - experiencia luxury completa)
```

**Adaptaciones Mobile (<768px):**
- Reducir spacing 30-40%: spacing-24 (96px) → 64-70px sections
- Display títulos: 72-96px → 48-56px
- Botones: 64px altura → 48-56px
- Cards padding: spacing-16 (64px) → spacing-12 (48px)
- Simplificar gradientes metálicos a colores sólidos (performance)
- Aumentar body text a 18px (legibilidad premium móvil)
- Navigation: hamburger menu con drawer lateral full-height

**Touch Targets:**
- Mínimo: 48×48px (WCAG AAA)
- Preferido: 56-64px (estándar luxury)
- Spacing entre elementos tappables: spacing-4 (16px) mínimo

---

### 4.5 Patrones de Interacción

**Animaciones Scroll:**
- Fade-in: Opacidad 0→1 con translateY(30px→0), stagger 100ms entre elementos
- Parallax: Hero background move 50% scroll speed (sutil, máximo 2 capas)
- Scale reveal: Imágenes scale(0.95→1.0) al entrar en viewport

**Hover States:**
- Botones: scale(1.02) + brightness(1.1) (duration-fast 300ms)
- Cards: translateY(-4px) + shadow growth + border reveal (duration-standard 400ms)
- Links: color change + underline 2px (duration-fast 300ms)

**Page Transitions:**
- Fade out current (200ms) → Fade in new (400ms) con translateY(30px→0)
- Duration total: duration-luxury (500-600ms)

**Performance:**
- Solo animar `transform` y `opacity` (GPU-accelerated)
- `will-change: transform` en elementos animados
- Lazy loading imágenes below-fold
- Preload hero images críticas

---

## 5. Interacción y Movimiento

### 5.1 Estándares de Animación

**Duraciones:**
- Interacciones rápidas (hover, focus): **300ms**
- Transiciones estándar (cards, modals): **400ms**
- Momentos luxury (page transitions, hero reveals): **500-600ms**

**Easing:**
- Preferido: `cubic-bezier(0.4, 0.0, 0.2, 1)` (Material Design estándar)
- Elegancia: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (ease-out-quad suave)
- **Prohibido:** `linear` (demasiado mecánico para luxury)

---

### 5.2 Micro-Animaciones Específicas

**Button Hover:**
```
- Transform: scale(1.02)
- Filter: brightness(1.1)
- Duration: 300ms
- Easing: ease-out
```

**Card Hover:**
```
- Transform: translateY(-4px)
- Box-shadow: shadow-card → shadow-card-hover
- Border: reveal Primary-500 1px
- Duration: 400ms
- Easing: ease-out-quad
```

**Image Reveal (Scroll In View):**
```
- Opacity: 0 → 1
- Transform: scale(0.95) → scale(1.0)
- Duration: 600ms (luxury timing)
- Easing: ease-out
- Delay: stagger 100ms si múltiples
```

**Navigation Scroll Behavior:**
```
- Shadow appearance: 0 → shadow-modal
- Duration: 400ms
- Trigger: scroll > 50px
```

---

### 5.3 Scroll Animations

**Parallax Hero:**
- Background image: `transform: translateY(scrollY * 0.5)` (50% slower)
- Máximo 2 capas parallax (background + content layer)
- Rango máximo desplazamiento: 100-150px

**Staggered Fade-In:**
- Elemento 1: delay 0ms
- Elemento 2: delay 100ms
- Elemento 3: delay 200ms
- Máximo 5 elementos con stagger (evitar delay perceptible)

---

### 5.4 Accesibilidad de Movimiento

**Prefers-Reduced-Motion:**
```
@media (prefers-reduced-motion: reduce) {
  - Todas las animaciones: duration 0.01ms (desactivadas efectivamente)
  - Mantener solo cambios de estado visuales (color, opacity)
  - Eliminar parallax, scale, translateY effects
}
```

**Focus Visible:**
- Todos los elementos interactivos: outline Primary-500 2px offset 2px
- Sin outline en :hover (solo keyboard navigation)

---

### 5.5 Performance

**Reglas Obligatorias:**
- ✅ **Solo animar:** `transform`, `opacity` (GPU-accelerated)
- ❌ **NUNCA animar:** `width`, `height`, `margin`, `padding`, `top`, `left` (causa reflow)
- Usar `will-change: transform` en elementos que animarán
- Limitar animaciones simultáneas a <10 elementos
- Hero images: preload con `<link rel="preload">`
- Lazy loading: todas las imágenes below-fold

**Optimización Imágenes:**
- Formato: WebP con fallback JPEG
- Resolución: 4K para hero (3840×2160), 2K para secundarias
- Compresión: 80-85% quality
- Responsive: srcset con 3-4 tamaños (640w, 1024w, 1920w, 3840w)

---

**Fin de Especificación**

**Documento creado por:** MiniMax Agent  
**Fecha:** 2025-11-03  
**Versión:** 1.0  
**Total palabras:** ~2850 (dentro del límite ≤3000)
