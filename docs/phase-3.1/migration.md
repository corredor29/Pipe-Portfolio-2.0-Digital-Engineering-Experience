# Migración y protección

## Punto de partida

Se comprobó Git y la rama `redesign/portfolio-v2`. Solo README estaba versionado; las fases anteriores seguían en el árbol de trabajo. Se revisaron los archivos, nombres sensibles, configuración de ejemplo y exclusiones antes de crear el commit local `e444758` con el frontend y las evidencias existentes. `.env.local`, `archive/`, node_modules, builds, cobertura y reportes regenerables quedaron fuera. No se imprimió el contenido del entorno privado.

Se leyeron los informes de arquitectura y de las fases anteriores y se inspeccionó Final Signature en Chromium a 1440×900 y 390×844. Las [referencias previas](screenshots/baseline/) se guardaron antes de editar código. `RTK.md`, referenciado por la instrucción de AGENTS, no estaba presente en este checkout.

## Extracción

| Antes                                     | Ahora                                                                       |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| PipeArrow/PipeMark en `evolution`         | `shared/components/branding`, reexport compatible para el laboratorio       |
| Hook de media query local                 | `shared/hooks/useMediaQuery`, reexport compatible                           |
| URLs de imagen del laboratorio            | `shared/lib/signature-media`, reexport compatible                           |
| Derivados WebP y fuente en `final/assets` | `assets/signature`; PNG originales y capturas originales conservados        |
| CSS monolítico de Final                   | Composición en `styles/signature.css`, importada también por el laboratorio |
| FlagshipProject y ProjectSample locales   | Componentes de Home con contrato estructural; laboratorio los reutiliza     |
| FinalHero con lógica combinada            | Hero separado en composición, introducción, tipografía, retrato y acciones  |
| Navbar experimental por anclas            | Navbar de aplicación con rutas reales y modal propio                        |
| Idioma local del experimento              | Namespace i18next y preferencia existente `portfolio-language`              |

Los controles de evaluación, numeración de variantes y barras del laboratorio no se incluyen en Home. El manifiesto anterior de imágenes se actualizó únicamente para seguir las nuevas rutas de derivados; sus fuentes y hashes originales se conservan.

## Continuidad profesional

La Home anterior contenía una introducción y un acceso al CV. Se conservan su texto y funcionalidades en el bloque posterior al preview. Las secciones amplias de habilidades, experiencia, formación y recomendaciones ya vivían en `/sobre-mi`; permanecen allí. Contacto y su formulario siguen en `/contacto`. No se duplicaron esas páginas ni se movieron sus datos para simular una Home completa.

«Trayectoria» apunta a `/sobre-mi#experience`, un destino real cuyo encabezado ahora admite foco programático. Los registros pendientes siguen identificados como información por documentar. No se añadieron fechas, empleos, métricas ni clientes.

## Archivos y restauración

El [inventario de cambios](changed-files.json) enumera los archivos de esta fase frente al punto de restauración. Agrupaciones principales: `features/home`, `shared/navigation`, `shared/branding`, `shared/lib`, estilos, recursos, namespaces, HomePage, AppProviders, main/index, pruebas y esta documentación. Las otras features de contenido no se rediseñaron.

No se cambió `main`, no se hizo push, merge ni despliegue. El commit de restauración permanece local y los cambios de esta fase quedan revisables en el árbol de trabajo.
