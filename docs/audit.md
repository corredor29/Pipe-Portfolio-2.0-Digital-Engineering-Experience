# Auditoría inicial — 6 de diciembre de 2026

## Fuentes y protección

El checkout de trabajo `Pipe-Portfolio-2.0-Digital-Engineering-Experience` estaba en `main`, limpio, con un único README y sin dependencias instaladas. Su remoto es distinto al del portafolio anterior. Se creó `redesign/portfolio-v2` antes de implementar; no se hizo push, merge ni despliegue.

Se descargó el repositorio anterior, commit `f9c6af10b0386521c560376fc362d66c105dcf50`, y se conservó sin `.git` en `archive/portfolio-v1/`. También se encontró `D:/Documentos/portafolio-pipe`, cuya copia de trabajo difiere en 30 archivos del remoto: se conservó su código y recursos en `archive/local-v1/`. No se modificó ese directorio. El inventario de diferencias está en `local-differences.json`.

La instrucción del usuario referencia `RTK.md`; no existe en el checkout, su padre, el directorio de usuario, el repositorio remoto descargado ni los directorios de agentes revisados. No se inventaron sus instrucciones.

## Hallazgos

- React 19, JavaScript, Vite 8, Tailwind 3, Framer Motion 12 y dependencia de Spline. Sin TypeScript, router, pruebas ni CI.
- `App.jsx` coordina seis secciones mediante medidas del viewport, ResizeObserver, listeners y transformaciones, clipping y espaciadores. El layout depende del progreso del scroll.
- `Hero.jsx` bloquea el scroll durante 2300 ms con un temporizador de introducción. Se descarta ese comportamiento en v2.
- Estilos inline y colores/tipografías repetidos en secciones; fuentes externas de Google en HTML.
- Navbar basada en botones y anchors de la misma página; algunos controles desactivan el foco y filas de proyectos usan `tabIndex=-1`. Faltan rutas de detalle y recuperación de navegación.
- Traducciones monolíticas y textos bilingües adicionales embebidos en secciones. Se conserva todo el código original y se migran namespaces y datos utilizados.
- Nueve proyectos: Hotel El Rincón del Carmen, Task Manager API, LuxTime, Liga Betplay, Collection Manager, AgendaBot, Smart Inventory, AutoTaller y NexusOdonto. Los seis primeros se mantienen como archivo histórico navegable.
- Siete recomendaciones ES/EN, fotos asociadas, bio, intereses, habilidades, enlaces profesionales y PDF del CV reutilizables.
- El contacto antiguo usa Web3Forms y marca éxito sin comprobar HTTP ni `success`. La nueva integración valida ambos y conserva los campos al fallar.
- No hay cronología laboral ni títulos/fechas de formación verificables. No se deducen de testimonios. Kodetto.Ai y Gestor de vuelos solo están documentados en la solicitud por nombre.
- Las estadísticas de experiencia, dominio y resultados del sitio anterior se respaldan, pero no se presentan como métricas verificadas.

## Recursos

`assets-inventory.json` contiene nombres, tamaños y SHA-256 de los recursos locales, incluyendo la exclusión explícita de un instalador Herd de 228 MB sin relación con el sitio. Ese ejecutable permanece intacto en su ubicación original y no se incorpora a la aplicación ni al respaldo del código. Todos los recursos gráficos se conservaron; nueve imágenes de proyectos se usan desde `src/assets/projects/`, el resto está en `src/assets/images/`. El CV y favicon se reutilizan sin alteración. Las copias históricas contienen sus originales.

Las capturas PNG más pesadas son Rincón del Carmen (~1,7 MB), NexusOdonto (~1,3 MB), retrato recortado (~1,1 MB) y LuxTime (~1 MB). No se sustituyen antes de revisar calidad. El sitio provisional evita descargarlas en el índice; las galerías tienen dimensiones intrínsecas y carga diferida.

## Alcance de la auditoría

Revisión de archivos fuente, configuración, contenido, tamaños y recursos locales/remotos. El acceso web directo a la publicación falló; no se atribuyen mediciones Lighthouse ni resultados del sitio publicado. Las pruebas descritas en el informe final pertenecen a la nueva aplicación local.
