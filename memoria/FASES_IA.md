# Fases de IA y Cierre del Proyecto Web — Diario Correo

Este documento define las **3 fases finales de IA y accesibilidad inteligente** montadas directamente sobre la aplicación web ya construida en **React + TypeScript + Tailwind CSS**, junto con el sustento de **Inversión Inicial** y **estructura para el informe**.

---

## 1. Fases de Implementación (Sobre la Web Actual)

### Fase 6 — Comandos por Voz Nativos (`Web Speech API` · Costo API: S/ 0) ✅ Implementada
- **Objetivo:** Resolver al 100% la barrera motora permitiendo controlar el portal web con la voz, usando el reconocimiento de voz nativo del navegador (`SpeechRecognition` / `webkitSpeechRecognition` en `es-PE`), sin APIs externas de pago.
- **Dónde se integra:** [src/components/Header.tsx](file:///C:/Users/Paul%20Bendezu/Desktop/Diario%20Correo/src/components/Header.tsx) y [src/context/AppContext.tsx](file:///C:/Users/Paul%20Bendezu/Desktop/Diario%20Correo/src/context/AppContext.tsx).
- **Funcionalidades:**
  - Botón de micrófono (`🎙️ Voz`) en la barra superior de accesibilidad con indicador visual de estado (`Escuchando...` / último comando reconocido).
  - Comandos soportados:
    - Navegación territorial: *"Abrir Ica"*, *"Abrir La Libertad"*, *"Abrir Arequipa"* (cualquiera de los 24 departamentos) y *"Edición nacional"*.
    - Accesibilidad: *"Activar contraste"*, *"Desactivar contraste"*, *"Subir texto"*, *"Bajar texto"*.
    - Lectura y secciones: *"Escuchar noticia"*, *"Pausar"*, *"Ir a Política"*, *"Ir a Podcasts"*, *"Volver a inicio"*.
  - Manejo de compatibilidad si el navegador no soporta reconocimiento de voz.

### Fase 7 — "Resumir noticia en lectura fácil" con IA (`Gemini API` + Caché local · Costo mínimo / capa gratuita) ✅ Implementada
- **Objetivo:** Reducir la sobrecarga cognitiva transformando noticias extensas en **3 viñetas cortas con lenguaje simple** y generando automáticamente una **descripción accesible (`alt`) de la fotografía** para lectores de pantalla.
- **Dónde se integra:** [src/pages/PortadaPage.tsx](file:///C:/Users/Paul%20Bendezu/Desktop/Diario%20Correo/src/pages/PortadaPage.tsx) y [src/pages/ArticuloPage.tsx](file:///C:/Users/Paul%20Bendezu/Desktop/Diario%20Correo/src/pages/ArticuloPage.tsx).
- **Funcionalidades:**
  - Botón `✨ Resumir en lectura fácil` en la noticia principal y dentro de la vista de artículo.
  - Conexión lista para `Gemini API` (`VITE_GEMINI_API_KEY`) con **caché en `localStorage`** por `article.id` (evita volver a consumir saldo cuando otros usuarios o recargas consultan la misma noticia) y respaldo local automático para pruebas sin clave.
  - Panel limpio con 3 viñetas claras + bloque de descripción de imagen para lectores de pantalla (`aria-live="polite"`).

### Fase 8 — Perfiles Adaptativos en 1 Clic (`Lógica Frontend` · Costo: S/ 0) ✅ Implementada
- **Objetivo:** Evitar configuraciones manuales lentas o cámaras invasivas mediante un selector rápido de **3 perfiles adaptativos** en la barra superior:
  1. **Baja Visión:** activa Alto Contraste + tamaño de texto al `150%` (`1.5x`).
  2. **Lectura Fácil:** activa el resumen IA en 3 viñetas + vista limpia de lectura.
  3. **Manos Libres:** activa el micrófono de comandos por voz + inicia la lectura en voz alta.
  - Incluye botón `Restablecer` / `Perfil Normal` para volver al estado estándar en 1 clic.

---

## 2. Presupuesto e Inversión Inicial Realista (MVP en la Nube)

El alcance se concentra en estas 3 mejoras sobre la web ya desarrollada, dividiendo la inversión inicial en **4 rubros reales en soles (S/)**:

| Rubro | Detalle | Costo Estimado |
| :--- | :--- | :--- |
| **1. Desarrollo y Configuración** | Horas-hombre de 2 integrantes: maquetación web accesible (React + Tailwind), lógica de voz (`Web Speech API`), conexión de API de IA y pruebas WCAG 2.1. | Costo principal (horas-hombre del equipo) |
| **2. Infraestructura en la Nube y Dominio** | Hosting estático / Serverless (Vercel o Firebase Hosting con SSL incluido): **S/ 0** en fase inicial.<br>Dominio web anual (`.com` o `.pe`): **S/ 50 – S/ 110 / año**. | S/ 50 – S/ 110 (anual) |
| **3. Consumo de API de IA** | Generación de resúmenes en lectura fácil y textos alternativos (`alt`). Capa gratuita en pruebas y **caché** para no repetir consumo por la misma noticia. | S/ 40 – S/ 80 / mes (operativo inicial) |
| **4. Pruebas de Usabilidad y Contingencia** | Validación con usuarios reales y margen de imprevistos (**10%**). | Monto acotado + 10% |

---

## 3. Encaje en el Informe del Proyecto

- **Problemática y Soluciones:** Parte de los hallazgos previos (bajo contraste `2.8:1`, botones pequeños, sobrecarga cognitiva) sumado a que las herramientas de accesibilidad tradicionales requieren configuración manual compleja. La web actual resuelve esto de raíz con WCAG 2.1 AA/AAA, lectura asistida sincronizada y perfiles en 1 clic.
- **Lo que nos diferencia ("IA y Accesibilidad"):** Mientras otros portales ofrecen solo modo oscuro o audio básico, nuestra web combina **accesibilidad estructural (WCAG 2.1)** con **asistencia por IA** (resumen cognitivo en lectura fácil + navegación por voz).
- **Mercado y Competencia:**
  - *Público objetivo:* lectores digitales con baja visión, adultos mayores, personas con discapacidad motora/auditiva y usuarios móviles bajo luz solar directa.
  - *Competencia directa:* portales como *El Comercio*, *RPP* o *La República*, que carecen de lectura fácil por IA y control por voz nativo.
- **Plan de Negocio:** Acceso gratuito para el lector; monetización mediante **modelo SaaS / Licencia B2B** (ofrecer el módulo accesible con IA a medios regionales y portales estatales que deben cumplir estándares de accesibilidad) y publicidad limpia no invasiva.
- **Proyección del Proyecto (Fase Futura a 2–3 años):** Incorporación de noticias inmersivas en **360°** y **Realidad Aumentada (RA)** como evolución futura (fuera del presupuesto inicial del MVP).
