# Memoria del Proyecto — Diario Correo Web

Este documento registra la arquitectura, decisiones técnicas, estilos de Figma implementados y el avance por fases del portal web **Diario Correo**.

---

## 1. Stack y Diseño Base (Figma → Web)
- **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4.
- **Tipografías:** `Inter` (UI, cuerpo y logotipo `CORREO` en Black Italic) y `Lora` (titulares editoriales).
- **Paleta de colores:**
  - Modo normal: fondo `#f4f5f7`, tarjetas `#ffffff`, azul marino `#1a365d`, rojo editorial `#d32f2f`, bordes `#dce0e6`.
  - Modo Alto Contraste: fondo negro `#000000` / `#121212`, texto `#ffffff`, bordes y acentos `#ffd700`.
- **Recursos locales:** 48 imágenes y SVG descargados desde Figma en `public/assets/`.

---

## 2. Registro de Fases

### Fase 1: Responsividad móvil, tablet y desktop ✅
- Adaptación de grillas (`1`, `2` y `3` columnas) en Portada, Secciones, Artículo, Podcasts y Búsqueda.
- Cabecera responsiva con buscador a ancho completo en móvil y menú de categorías con scroll horizontal limpio.
- Modal territorial con `max-h-[90vh]` y prevención de desbordamiento horizontal (`overflow-x: clip`).

### Fase 2: Barra superior de accesibilidad y navegación por teclado ✅
- Barra superior fija (`sticky top-0`) con indicador de fecha, `A-` / `A+` (escala hasta **200%** con etiqueta `Texto ampliado`), `Contraste ◐` y `Escuchar`.
- `Saltar al contenido principal` visible al pulsar `Tab`, enfocando directamente `#noticia-del-dia`.
- Recuadro doble de alto contraste (`:focus-visible`) en toda la interfaz para navegación con `Tab` / `Shift + Tab`.

### Fase 3: Cabecera, buscador `Ctrl + K` y selector territorial con focus trap ✅
- Logotipo `CORREO` como botón de inicio que limpia filtros y regresa a Edición Nacional.
- Atajo global `Ctrl + K` para enfocar el buscador y desplegar sugerencias.
- Modal `RegionModal` con 24 departamentos en 4 columnas (`Macro Norte`, `Macro Centro`, `Macro Sur`, `Macro Oriente`), **confinamiento de foco (focus trap)** y retorno exacto del foco al botón de apertura.

### Fase 4: Columna principal y Lectura Asistida ✅
- Botón dinámico `Escuchar este artículo` ↔ `Pausar este artículo` ↔ `Reanudar este artículo`.
- Onda de sonido animada junto al reloj de progreso en vivo (`MM:SS / 04:00`).
- Resaltado sincronizado en rojo brillante (`#d32f2f`, o `#ffd700` en alto contraste) palabra por palabra en titular y resumen/texto usando `SpeechSynthesisUtterance` + respaldo de temporizador.

### Fase 5: Multimedia, Video, Podcast y Transcripción ✅
- Modal de reproductor de video (`src/components/VideoModal.tsx`) al pulsar `▷` en la tarjeta de video (`02:45`), con controles de reproducción/pausa, barra de progreso, subtítulos (`CC`), confinamiento de foco y enlace a la nota completa.
- Tarjeta de Podcast (`src/components/PodcastCard.tsx`) con `Ver transcripción`, `Cerrar` y `Copiar texto` al portapapeles.
- Vista completa de Podcasts (`src/pages/PodcastsPage.tsx`) con botón rojo de reproducir/pausar, barra de tiempo deslizable, selector de velocidad (`1x`, `1.5x`, `2x`), grilla de episodios, capítulos interactivos y sección de **Transcripción completa** con botón de copia.
