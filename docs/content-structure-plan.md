# Plan de Estructura de Contenido - Silvino Díaz Carreras

## 1. Inventario de Materiales

**Archivos de Contenido:**
- `docs/investigacion/biografia_trayectoria.md` (178 líneas, 10 fuentes documentadas)
  - Secciones: Formación académica, trayectoria musical, experiencia docente, investigación académica, metodología pedagógica
- `docs/investigacion/servicios_oferta.md` (456 líneas)
  - Secciones: Servicios actuales, servicios potenciales, público objetivo, propuesta de valor, estructura de precios
- `docs/investigacion/presencia_digital.md` (datos de contacto y perfiles profesionales)

**Activos Visuales:**
- `imgs/profile/` (2 archivos): Retratos profesionales en B&N de alta calidad
- `imgs/performances/` (3 archivos): Conciertos y presentaciones en escenario
- `imgs/teaching/` (7 archivos): Contextos educativos, lecciones de guitarra
- `imgs/instruments/` (14 archivos): Guitarras clásicas, partituras, manos tocando, estudios de grabación

**Archivos de Datos:**
- Ninguno identificado (no hay JSON/CSV con datos estructurados)

**Gráficos:**
- Ninguno identificado

## 2. Estructura del Sitio

**Tipo:** MPA (Multi-Page Application)

**Razonamiento:** 
El contenido cumple TODOS los criterios para MPA:
- ✅ **Volumen de contenido**: >5000 palabras (biografía 178 líneas + servicios 456 líneas + presencia digital)
- ✅ **Múltiples temas diversos**: Música clásica, investigación académica, docencia, trayectoria musical rock (Aerolíneas Federales), servicios profesionales
- ✅ **Múltiples personas objetivo**: Estudiantes (8-65+ años), músicos profesionales, instituciones culturales, comunidad académica
- ✅ **Riqueza de materiales**: 26 imágenes organizadas + biografía exhaustiva + análisis de servicios detallado
- ✅ **≥4 secciones principales diferentes**: Inicio, Sobre mí, Servicios, Contacto

Un sitio SPA sería insuficiente para comunicar la profundidad y diversidad del perfil profesional de Silvino Díaz Carreras. MPA permite:
- Jerarquía de información clara (cada página = tema principal)
- SEO optimizado (páginas individuales indexables)
- Navegación intuitiva entre facetas profesionales distintas
- Carga progresiva de contenido denso

## 3. Desglose de Páginas

### Página 1: Inicio/Home (`/`)

**Propósito**: Presentación impactante que comunica inmediatamente la triple identidad profesional (músico clásico + académico + docente) y dirige hacia servicios principales.

**Mapeo de Contenido:**

| Sección | Patrón de Componente | Archivo de Datos | Contenido a Extraer | Activo Visual (Solo Contenido) |
|---------|---------------------|------------------|---------------------|-------------------------------|
| Hero | Hero Pattern (§3.1) | `docs/investigacion/biografia_trayectoria.md` L1-6 | Nombre completo + resumen ejecutivo (triple faceta profesional) | `imgs/profile/professional_portrait_acoustic_classical_guitar_player.jpg` |
| Credenciales | Badge Grid (3 columnas) | `docs/investigacion/biografia_trayectoria.md` L12-26 | Títulos académicos: Profesor Superior Guitarra, Licenciado Musicología, Doctorando UAB | - |
| Introducción Narrativa | 2-column Split Layout | `docs/investigacion/biografia_trayectoria.md` L138-149 | Conclusión narrativa sobre integración músico-académico-docente | `imgs/instruments/professional_classical_guitar_close_up.jpg` |
| Servicios Destacados | Card Grid (3 cards) | `docs/investigacion/servicios_oferta.md` L36-42, L64-69, L150-158 | Clases de guitarra clásica + Composición/arreglos + Consultoría académica (descripción breve) | - |
| CTA Principal | CTA Section | Manual | "Solicitar Consulta" + "Ver Servicios Completos" | - |

**Elementos Decorativos NO especificados aquí:**
- Background textures, gradient overlays, section dividers (definidos en Design Spec)

---

### Página 2: Sobre Mí (`/about`)

**Propósito**: Narrativa biográfica completa que establece credibilidad académica, trayectoria musical y experiencia docente. Humanizar al profesional.

**Mapeo de Contenido:**

| Sección | Patrón de Componente | Archivo de Datos | Contenido a Extraer | Activo Visual (Solo Contenido) |
|---------|---------------------|------------------|---------------------|-------------------------------|
| Header Page | Page Header Pattern | `docs/investigacion/biografia_trayectoria.md` L1 | Título: "Silvino Díaz Carreras" + Subtítulo facetas profesionales | `imgs/profile/acoustic_guitar_black_white_closeup_hero_image.jpg` |
| Formación Académica | Timeline Vertical | `docs/investigacion/biografia_trayectoria.md` L12-26 | Títulos cronológicos: Profesor Superior Guitarra → Licenciado Musicología → DEA → Doctorando UAB | - |
| Instituciones | Logo Grid | `docs/investigacion/biografia_trayectoria.md` L22-26 | IES Santa Irene → Universidad de la Rioja → Universitat de Barcelona → UAB | - |
| Trayectoria Musical | Narrative Section + Image | `docs/investigacion/biografia_trayectoria.md` L28-48 | Aerolíneas Federales: fundación 1981, actividad 1982-1992, reunión 2011-2016, rol bajista/vocalista, discografía | `imgs/performances/classical_guitar_concert_stage_elegant_lighting.jpg` |
| Experiencia Docente | 2-column Split | `docs/investigacion/biografia_trayectoria.md` L56-66 | Conservatorio Reveriano Soutullo + Liceo Marítimo Bouzas, metodología pedagógica integral | `imgs/teaching/classical_guitar_teacher_student_lesson_educational_setting.jpg` |
| Investigación Académica | Publication List | `docs/investigacion/biografia_trayectoria.md` L68-82 | Publicaciones: "La Escena Musical como Crisol Dinámico", "Escenas musicais locais hoxe en día", libro "A escena musical da Galiza posmoderna" | - |
| Metodología Pedagógica | Numbered List Section | `docs/investigacion/biografia_trayectoria.md` L100-108 | Enfoque integral: técnica + teoría + contexto cultural, adaptación al estudiante | - |
| Influencias Musicales | Quote Block + Grid | `docs/investigacion/biografia_trayectoria.md` L120-128 | Canción favorita: "Blitzkrieg bop" (Ramones), Álbum: "Pet Sounds" (Beach Boys), Artista: Brian Wilson | - |

---

### Página 3: Servicios (`/services`)

**Propósito**: Catálogo completo de servicios profesionales con descripción, público objetivo y estructura de precios. Facilitar conversión.

**Mapeo de Contenido:**

| Sección | Patrón de Componente | Archivo de Datos | Contenido a Extraer | Activo Visual (Solo Contenido) |
|---------|---------------------|------------------|---------------------|-------------------------------|
| Header Page | Page Header Pattern | Manual | "Servicios Profesionales" + Subtítulo sobre oferta integral | - |
| Servicio 1: Clases Guitarra | Service Card Expandable | `docs/investigacion/servicios_oferta.md` L36-62 | Clases guitarra clásica: modalidades (presencial/online, individual/grupal), niveles (principiante-avanzado), precios L293-312 | `imgs/teaching/classical_guitar_teacher_student_lesson_educational_setting.jpg` |
| Servicio 2: Clases Bajo | Service Card Expandable | `docs/investigacion/servicios_oferta.md` L64-69 | Clases bajo eléctrico: descripción experiencia, público objetivo L178-182, precios L303-307 | `imgs/instruments/classical_guitarist_hands_playing_professional.jpg` |
| Servicio 3: Teoría Musical | Service Card Expandable | `docs/investigacion/servicios_oferta.md` L70-75 | Teoría musical y armonía: contenido (teoría, armonía, análisis), público objetivo L184-189, precios L313-317 | `imgs/instruments/clair_de_lune_sheet_music_classical_guitar_debussy.jpg` |
| Servicio 4: Composición | Service Card Expandable | `docs/investigacion/servicios_oferta.md` L98-122 | Composición y arreglos musicales: tipos de proyectos, estructura tarifas L333-351 | `imgs/instruments/classical_guitar_sheet_music_tablature_composition.jpg` |
| Servicio 5: Conciertos | Service Card Expandable | `docs/investigacion/servicios_oferta.md` L128-147 | Conciertos y recitales: formatos (solista, cámara, eventos), tarifas L352-358 | `imgs/performances/classical_guitar_orchestra_performance_stage_concert.jpg` |
| Servicio 6: Consultoría | Service Card Expandable | `docs/investigacion/servicios_oferta.md` L150-158 | Consultoría académica: asesoría proyectos culturales, tutoría académica, tarifas L359-372 | `imgs/instruments/professional_music_studio_grand_piano_recording_classical_instruments.jpg` |
| Público Objetivo | Accordion Section | `docs/investigacion/servicios_oferta.md` L167-223 | Segmentos por servicio: edades, perfiles, características profesionales | - |
| CTA Consulta | CTA Section | Manual | "Solicitar Información" + formulario contacto o email directo | - |

**Nota de Precios**: Los rangos de precios (L293-372 en servicios_oferta.md) están basados en investigación de mercado español 2024-2025. El cliente debe validar/ajustar antes de publicación.

---

### Página 4: Contacto (`/contact`)

**Propósito**: Facilitar comunicación directa mediante formulario, datos de contacto y enlaces a perfiles profesionales.

**Mapeo de Contenido:**

| Sección | Patrón de Componente | Archivo de Datos | Contenido a Extraer | Activo Visual (Solo Contenido) |
|---------|---------------------|------------------|---------------------|-------------------------------|
| Header Page | Page Header Pattern | Manual | "Contacto" + mensaje invitación a comunicarse | - |
| Formulario Contacto | 2-column Layout: Form + Info | Manual (formulario) + `docs/investigacion/presencia_digital.md` | Formulario (nombre, email, asunto, mensaje) + Datos: Email sarerac@gmail.com | - |
| Perfiles Profesionales | Social Links Grid | `docs/investigacion/presencia_digital.md` | Instagram @silvinodiazcarreras + LinkedIn (perfil profesional) + Academia.edu (perfil académico) | - |
| Información Adicional | Text Block | `docs/investigacion/biografia_trayectoria.md` L22-23 | Ubicación: Vigo, Galicia + Afiliaciones: UAB (Departamento Arte y Musicología), Conservatorio Reveriano Soutullo | - |

---

## 4. Análisis de Contenido

**Densidad de Información:** Alta

**Razonamiento:**
- **Texto**: >5000 palabras entre biografía exhaustiva (178 líneas) + análisis servicios (456 líneas) + presencia digital
- **Imágenes**: 26 archivos de alta calidad organizados en 4 categorías
- **Datos estructurados**: Cero archivos JSON/CSV, pero datos ricos en formato narrativo (biografía, servicios)
- **Complejidad temática**: 4 áreas principales (música clásica, investigación académica, docencia, trayectoria rock) + múltiples sub-temas

**Balance de Contenido:**
- **Imágenes**: 26 archivos (25%)
- **Texto narrativo**: ~5000 palabras (70%)
- **Datos/Tablas**: Implícitos en texto (precios, cronología académica) (5%)

**Tipo de Contenido:** Mixto con predominio textual

**Características:**
- Biografía narrativa extensa que requiere storytelling visual
- Información académica densa (títulos, publicaciones, metodología) que requiere jerarquía clara
- Catálogo de servicios detallado con precios que requiere comparación fácil
- Materiales visuales diversos que complementan narrativa pero NO comunican información crítica por sí solos

**Implicaciones de Diseño:**
1. **Tipografía prioritaria**: El diseño debe optimizar legibilidad de texto largo (line-height 1.6-1.7, max-width 650px)
2. **Jerarquía visual fuerte**: Títulos serif 48-72px para diferenciar secciones claramente
3. **Imágenes de apoyo**: Las fotografías enriquecen pero el texto es autosuficiente
4. **Espaciado generoso**: 96-128px entre secciones para evitar fatiga lectora
5. **Componentes expandibles**: Usar accordions/tabs en página Servicios para gestionar densidad

---

**Documento creado por:** MiniMax Agent  
**Fecha:** 2025-11-03  
**Versión:** 1.0
