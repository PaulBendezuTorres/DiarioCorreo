# Avance Final — Portal Web Accesible e Inteligente: Diario Correo

**Universidad Tecnológica del Perú — Facultad de Ingeniería**  
**Carrera Profesional de Ingeniería de Sistemas e Informática**  
**Curso:** Interacción Hombre-Máquina | **Ciclo:** 9 | **Periodo:** 2026-2 (Ica, Perú)  
**Docente:** Mag. Naún José A. Félix Magallanes  
**Integrantes:**
1. Orejón Ayquipa, Juan David (`u22322452`)
2. Bendezú Torres, Paul Juan (`u22322437`)

---

## 1. Problemática
En el diagnóstico inicial realizado sobre la interfaz digital de *Diario Correo* (APF3), se identificaron barreras críticas bajo las normas **WCAG 2.1**, **ISO 9241-171** y **EN 301 549**:
- **Barreras sensoriales:** Textos secundarios con contraste `2.8:1` (por debajo del mínimo `4.5:1`), ausencia de transcripciones en podcasts y falta de descripciones alternativas (`alt`) en imágenes informativas.
- **Barreras motoras:** Enlaces territoriales comprimidos (menores a `24×24 px`), ausencia de atajo de salto al contenido principal y navegación por teclado sin foco visible.
- **Barreras cognitivas y de configuración:** Sobrecarga informativa por cintillos saturados, noticias extensas sin síntesis previa y herramientas de accesibilidad tradicionales que exigen configuración manual paso a paso, dificultando su uso rápido para adultos mayores o usuarios en movilidad.

---

## 2. Soluciones
A partir del rediseño validado en el APF3 (donde la efectividad global pasó de `52.8%` a `100.0%` y la escala SUS subió de `43.1` a `88.8` puntos), se construyó la **aplicación web funcional en producción** (`React 19 + TypeScript + Tailwind CSS + Vite`), incorporando:
- **Estructura Web Responsiva y Accesible (WCAG 2.1 AA/AAA):** Barra superior fija (`sticky`), enlace `Saltar al contenido principal` al pulsar `Tab`, escalado tipográfico real hasta **200%** (`rem`) sin cortes ni solapamientos, y modo **Alto Contraste (`14:1`)** en fondo negro con bordes amarillos (`#ffd700`).
- **Navegación Operable por Teclado y Foco Confinado:** Recuadro doble de alto contraste (`:focus-visible`) navegable con `Tab` / `Shift + Tab` y con las **flechas del teclado** (`←` `→` `↑` `↓`), buscador rápido con `Ctrl + K` y selector territorial con **confinamiento de foco (focus trap)** y objetivos amplios.
- **Lectura Asistida y Multimedia Inclusiva:** Narración en voz alta con pausa/reanudación, reloj de progreso (`MM:SS / 04:00`), resaltado sincronizado palabra por palabra, reproductor de video modal con subtítulos (`CC`) y reproductor de podcasts con velocidades (`1x`, `1.5x`, `2x`) y transcripción completa copiable.
- **Tres Capacidades de IA y Adaptación de Bajo Costo / Costo Cero:** Comandos por voz nativos (`Web Speech API`), resumen automático en lectura fácil (`Gemini API` + caché local) y perfiles adaptativos en 1 clic.

---

## 3. Principales Mejoras
| Dimensión | Estado Previo (APF3) | Mejora Implementada en la Web Actual |
| :--- | :--- | :--- |
| **Visual / Sensorial** | Contraste `2.8:1` y textos fijos | Alto Contraste `14:1` + zoom tipográfico progresivo hasta `200%` |
| **Motora** | Targets `< 24×24 px` sin teclado | Botones `≥ 44×44 px`, navegación por `Tab` y flechas, y **control por voz nativo** |
| **Auditiva** | Podcasts y videos sin texto | Transcripción completa desplegable/copiable y subtítulos (`CC`) en video |
| **Cognitiva** | Noticias densas sin síntesis | **Resumen IA en 3 viñetas (Lectura Fácil)** + descripción `alt` automática |
| **Usabilidad** | Configuración manual lenta | **Perfiles adaptativos en 1 clic** (*Baja Visión*, *Lectura Fácil*, *Manos Libres*) |

---

## 4. Lo que nos diferencia: "IA y Accesibilidad"
Mientras otros portales informativos se limitan a ofrecer un modo oscuro estático o un reproductor de audio básico, nuestra web combina **accesibilidad estructural (WCAG 2.1)** con **asistencia inteligente de costo mínimo**:
1. **Comandos por Voz Nativos (Costo API: S/ 0):** Mediante la `Web Speech API` integrada en el navegador (`es-PE`), el usuario pulsa **Voz** y controla la web hablando (*"Abrir Ica"*, *"Activar contraste"*, *"Escuchar noticia"*, *"Ir a Política"*), eliminando la barrera motora sin pagar APIs externas.
2. **Botón "Resumir en lectura fácil" con IA (Costo mínimo / capa gratuita):** Conecta con la API de Gemini (`VITE_GEMINI_API_KEY`) para convertir cualquier noticia extensa en **3 viñetas cortas con lenguaje simple** y generar la **descripción accesible de la fotografía**. Usa **caché en `localStorage`** por artículo para no repetir consumo ante múltiples lecturas.
3. **Perfiles Adaptativos en 1 Clic (Costo: S/ 0 — lógica frontend):** En lugar de cámaras invasivas para detectar emociones, ofrece un selector rápido **`Perfiles ▾`** en la barra superior con 3 configuraciones instantáneas:
   - **Baja Visión:** activa Alto Contraste (`14:1`) + texto al `150%`.
   - **Lectura Fácil:** activa el resumen IA en 3 viñetas + vista limpia sin columna lateral.
   - **Manos Libres:** activa el micrófono de comandos por voz en tiempo real.

---

## 5. Mercado: a quién va dirigido
- **Público objetivo primario:**
  - Lectores digitales con **baja visión**, fatiga visual o fotofobia.
  - **Adultos mayores** que requieren tipografía ampliada y síntesis clara de la información.
  - Personas con **discapacidad motora** (navegación por teclado, flechas y voz) o **discapacidad auditiva** (transcripciones y subtítulos).
- **Público objetivo secundario (situacional):**
  - Usuarios móviles en el Perú que leen noticias bajo **luz solar directa** (alto contraste) o con **manos ocupadas** durante sus traslados (comandos por voz y lectura asistida).

---

## 6. Competencia
- **Competencia directa en Perú:** Portales de noticias nacionales como *El Comercio*, *RPP Noticias* y *La República* (además de la versión tradicional de *Diario Correo*).
- **Brecha competitiva:** Ninguno de estos medios peruanos integra de forma nativa **resumen cognitivo en lectura fácil con IA**, **navegación por comandos de voz**, **resaltado sincronizado palabra por palabra** ni **perfiles adaptativos en 1 clic** bajo cumplimiento WCAG 2.1.

---

## 7. Plan de Negocio
- **Acceso gratuito al lector:** El usuario final accede al portal y a todas sus herramientas de accesibilidad e IA sin costo de suscripción.
- **Modelo de monetización principal — SaaS / Licencia B2B:** Empaquetar este módulo web accesible con IA (barra WCAG + voz + lectura fácil + perfiles) para licenciarlo a **medios regionales peruanos** y **portales estatales/municipales** que por normativa deben cumplir estándares de accesibilidad digital.
- **Monetización complementaria:** Publicidad digital limpia y no invasiva (sin cintillos parpadeantes ni ventanas emergentes que rompan la lectura accesible).

---

## 8. Inversión Inicial (MVP en la Nube)
Al aprovechar tecnologías nativas del navegador (`Web Speech API`), arquitectura estática serverless y caché local de resúmenes IA, la inversión inicial para desplegar el Producto Mínimo Viable (MVP) se divide en **4 rubros reales en soles (S/)**:

| Rubro | Descripción | Inversión Estimada (S/) |
| :--- | :--- | :--- |
| **1. Desarrollo y Configuración** | Horas-hombre de los 2 integrantes (maquetación accesible React/Tailwind, lógica de voz, conexión Gemini API, caché y pruebas WCAG 2.1). | S/ 2,400 (horas-hombre del equipo) |
| **2. Infraestructura en la Nube y Dominio** | Hosting estático/Serverless en **Vercel o Firebase Hosting** con SSL incluido (**S/ 0** en capa inicial) + dominio anual `.com` o `.pe`. | S/ 80 (anual) |
| **3. Consumo de API de IA** | Consultas a Gemini API para resúmenes en lectura fácil y textos alternativos (capa gratuita en pruebas + caché local para evitar consumo duplicado). | S/ 60 / mes (operativo inicial) |
| **4. Pruebas de Usabilidad y Contingencia** | Validación práctica con usuarios reales y margen de imprevistos (**10%**). | S/ 260 |
| **Total Inversión Inicial Referencial** | **Lanzamiento del MVP completo en la nube** | **S/ 2,800** |

*(Nota: Si se excluye el costo imputado de horas-hombre del propio equipo estudiantil, el desembolso efectivo de lanzamiento en la nube es inferior a **S/ 400**).*

---

## 9. Proyección del Proyecto
- **Corto plazo (0–6 meses):** Despliegue en producción del MVP en Vercel/Firebase, validación con asociaciones de usuarios con baja visión y adultos mayores en Ica y Lima, y ajuste fino de comandos de voz.
- **Mediano plazo (6–18 meses):** Empaquetamiento del sistema como componente/SDK B2B para medios locales y entidades públicas peruanas.
- **Largo plazo — Fase Futura (2 a 3 años):** Incorporación de **noticias inmersivas en 360°** y experiencias de **Realidad Aumentada (RA)** accesibles mediante audio espacial y descripción asistida por IA (mantenidas fuera del presupuesto inicial del MVP para garantizar su viabilidad técnica y financiera actual).

---

## 10. Conclusión
La evolución desde el diagnóstico del APF3 hasta la aplicación web funcional demuestra que la **accesibilidad universal combinada con Inteligencia Artificial ligera** es técnica y económicamente viable. Al reemplazar soluciones costosas o invasivas por tecnologías nativas del navegador (`Web Speech API`), perfiles adaptativos en 1 clic y resúmenes con caché mediante Gemini API, se logra un portal informativo inclusivo, rápido y defendible tanto a nivel de ingeniería (WCAG 2.1) como de modelo de negocio, beneficiando a personas con discapacidad permanente y a cualquier lector en su vida cotidiana.
