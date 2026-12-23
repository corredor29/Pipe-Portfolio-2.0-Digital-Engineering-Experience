# Arquitectura

La base es de la fase 1. Lo que cambió con el diseño final está en [docs/final](final/README.md): la portada y el recorrido 3D viven en `features/home/stage`, los apartados de proyecto en `features/projects/worlds`, y `projects.data.ts` es la única fuente del inicio, el índice, las páginas y el sitemap. Donde este documento difiera, manda ese.

## Decisiones

Aplicación SPA con React, TypeScript estricto, Vite y Tailwind 4. Se sigue la especificación del propietario: infraestructura y páginas neutrales, sin hero definitivo ni nueva identidad. Se eligió una base nueva porque el checkout actual solo contenía README y el layout anterior estaba acoplado a cortinas. Una migración incremental sobre esas cortinas conservaría el problema; un framework fullstack añadiría infraestructura no requerida.

`app` configura router, proveedores y entorno. `pages` compone features. Cada feature conserva sus modelos, datos y UI propios, con `index.ts` como interfaz pública. `shared` solo contiene infraestructura independiente del dominio. ESLint prohíbe a shared importar capas superiores y restringe imports internos absolutos entre features. No hay imports entre features ni dependencias circulares en el grafo actual.

Los alias `@/app`, `@/features`, `@/shared`, `@/layouts`, `@/pages`, `@/assets`, `@/styles` y `@/i18n` usan un único mapeo `@/*` en TypeScript y `@` en Vite. Vitest hereda Vite. Playwright comprueba la aplicación servida por Vite, incluidos sus alias compilados.

No se crearon carpetas vacías. Experiencia y educación tienen modelos reales y colecciones vacías documentadas; no se inventan registros. No hay stores, repositorios de abstracción genéricos ni backend.

## Navegación y fallos

React Router data router, páginas `lazy`, chunks por página, fallback inicial y estado real de navegación; sin temporizadores. `/`, `/proyectos`, `/proyectos/:slug`, `/sobre-mi`, `/contacto`, wildcard 404. Un slug inexistente muestra 404 con `noindex`. Error de ruta recuperable y ErrorBoundary para fallos de render. `ScrollRestoration` conserva posiciones; al cambiar de ruta el foco va al h1 sin desplazar el viewport. Landmarks, enlaces nativos, selector nativo, skip link y foco visible. Hashes semánticos en sobre-mi permiten acceder a habilidades, educación y recomendaciones.

## Contenido e idiomas

Los modelos usan valores ES/EN mediante `Localized<T>`. `projects.data.ts` se comprueba con `satisfies Project[]`, sin casts inseguros. Resultados requieren evidencia; fechas y campos desconocidos son null. Kodetto.Ai es el único destacado. Se conserva la procedencia del contenido histórico; no equivale a validación externa de sus afirmaciones.

Namespaces i18next por idioma; español por defecto, fallback español y preferencia guardada en localStorage con recuperación si storage falla. Se sincroniza `html.lang`. Textos históricos permanecen respaldados; datos profesionales de proyectos/testimonios están separados del copy de interfaz. Las descripciones de proyectos y los testimonios bilingües migrados se eliminan de los namespaces de interfaz para no duplicarlos en la descarga inicial; los originales siguen en archive.

## Entorno y contacto

`env.config.ts` valida URL HTTP(S) y publica configuración tipada inmutable. La página inyecta la clave pública en la feature para evitar una dependencia de feature hacia app. `.env.example` nunca contiene claves privadas. Se reutilizó la clave pública existente únicamente en `.env.local`, ignorado por Git. Para otra instalación o Netlify hay que definir `VITE_WEB3FORMS_ACCESS_KEY`; sin ella el formulario lo explica y ofrece email directo.

Validación nativa y de dominio, estados idle/sending/success/error/invalid, honeypot, bloqueo de duplicados, timeout de petición y cancelación al desmontar. Se comprueban HTTP y respuesta JSON. Las pruebas interceptan el transporte; no se enviaron mensajes reales.

## SEO y rendimiento

Metadatos nativos React: title, description, canonical, OG y Twitter por página, `noindex` en 404, Person JSON-LD mínimo sin datos personales adicionales. Un script de build genera sitemap y robots con el dominio configurado. La SPA devuelve HTTP 200 incluso para una 404 visual por el fallback Netlify: evaluar prerenderizado si se exige status HTTP 404 o previews sociales sin ejecución JS.

Fuentes del sistema sin descargas externas; separación por rutas; imágenes de detalle con tamaño y lazy loading. Los originales no se convierten todavía. En fase 2, generar WebP/AVIF y srcset por tamaños reales, revisar comparación visual antes de sustituir. La imagen principal definitiva usará prioridad alta y dimensiones; no se precarga un hero inexistente.

## Calidad

TypeScript con strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes y controles de código sin uso. ESLint 10 y typescript-eslint, Prettier, Vitest/RTL y Playwright. `npm run check` ejecuta formato, lint, cobertura y build (incluye tipado). CI ejecuta check y E2E en Node 24 y adjunta evidencias. Netlify usa Node 24 y fallback SPA; no se ha desplegado.

Las versiones exactas y transitivas están fijadas en package-lock.json. El Node local es 26.13; CI y Netlify se alinean en 24 LTS. La compatibilidad de instalación, tipos y build se verifica localmente; la ejecución remota del workflow queda para el siguiente push autorizado.
