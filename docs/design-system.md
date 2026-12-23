# Infraestructura del sistema de diseño

Fase arquitectónica: layout funcional y neutral, sin dirección artística definitiva.

`src/styles/tokens.css` es la fuente para colores semánticos, familias, tamaños fluidos, unidad de spacing, breakpoints, bordes, radios, sombras, duraciones, easing, z-index y anchos. `@theme` los integra con las utilidades de Tailwind 4. Las variables CSS se usan también en CSS compartido. Los media queries usan el valor compilable `48rem` correspondiente a `--breakpoint-md`: CSS no acepta custom properties runtime en condiciones de media queries. Si cambia ese breakpoint, actualizar ambas declaraciones.

Paleta preliminar: background #0B0D10, surface #18232D, accent #BCDFFE, primary #EFF2F5, muted #9AA3AD. Bordes semánticos visibles y contraste de texto sobre superficies oscuras. Fuentes del sistema; no se incorpora un proveedor de componentes.

Componentes iniciales: Button (primary/secondary y atributos nativos), IconButton con nombre obligatorio, TextLink, VisuallyHidden, Container, Section, SectionHeading, Skeleton, Spinner, ErrorBoundary, PageTransition, SkipLink, Navbar, Footer y SEO. No se amplió el catálogo sin una necesidad concreta.

Diseño mobile-first: grid de una/dos columnas, flex wrap, controles de al menos 44px, contenedores fluidos con ancho máximo, clamp para espacios y tipografía. Se permite salto de palabras largas; no hay overflow-x hidden ni alturas de pantalla que recorten el contenido. Se usa 100dvh solo como mínimo de la aplicación.

Motion vive en shared/animations con presets, transición, Reveal y Stagger. AppProviders configura reducedMotion=user. PageTransition solo modifica opacidad, con duración cero bajo movimiento reducido; CSS reduce transiciones y spinner. Ninguna animación mide ni controla el scroll o el espacio de secciones. No se añade GSAP, Three.js, R3F ni Lenis.

La infraestructura es una base para WCAG 2.2 AA, no una certificación. Hay validación automatizada de teclado, foco, responsividad y movimiento; en fase 2 se requiere revisión con lector de pantalla, zoom, estados completos y contraste de cada composición final.
