# Tres ciclos de revisión visual

Las capturas se generaron con Chromium y se inspeccionaron visualmente. El build y las aserciones de layout se usan como validación técnica adicional, no como sustituto de dirección artística.

## Referencia previa

[Final Signature escritorio](screenshots/baseline/desktop.png) · [Final Signature móvil](screenshots/baseline/mobile.png)

Se conserva tipografía monumental, retrato real, marco de impresión, contraste azul/Ink y contorno limitado al torso. La barra de evaluación y los destinos de demostración no corresponden a producción.

## Ciclo 1 — Migración

[Escritorio inicial](screenshots/cycle-1/desktop.png) · [Móvil inicial](screenshots/cycle-1/mobile.png)

La primera inspección detectó una dependencia implícita del contenedor del laboratorio: faltaban los tokens que daban fondo, gutter y posicionamiento de la pieza. El resultado se veía oscuro y el móvil desbordaba. Se corrigió la raíz editorial y se extrajeron las primitivas de composición a estilos compartidos. No se consideró válida esa primera implementación por el hecho de compilar.

## Ciclo 2 — Retícula y refinamiento

[Escritorio](screenshots/cycle-2/desktop.png) · [Móvil](screenshots/cycle-2/mobile.png) · [Tablet](screenshots/cycle-2/tablet.png) · [Horizontal](screenshots/cycle-2/landscape.png)

Se recuperaron Ice Blue, márgenes y jerarquía de la referencia. El nombre y el rol preceden a la composición. La eliminación de la barra del laboratorio libera espacio en la primera pantalla sin agrandar artificialmente el hero. Los CTA terminan dentro del viewport; el móvil mantiene una composición propia.

Se refinó la etiqueta Menú, los textos alternativos EN, los metadatos y la carga del retrato. La primera captura de menú de este ciclo muestra una transición de apertura aún en curso; en las evidencias finales se esperan las animaciones antes de capturar.

La instrumentación identificó el retrato como LCP móvil. Se incorporó AVIF con fallback WebP, precarga selectiva y modo CORS coherente entre preload, imagen y máscara. El recurso de 800 px pasa de 72442 a 40773 bytes, sin alterar geometría ni rasgos. Se inspeccionaron ojos, gafas, cabello, camisa y degradación de alpha en la [comparación de originales](screenshots/resources/portrait-original-avif.png).

## Ciclo 3 — Experiencia integral

[Móvil final](screenshots/cycle-3/mobile.png) · [Escritorio](screenshots/cycle-3/desktop.png) · [Ultrawide](screenshots/cycle-3/ultrawide.png) · [Kodetto](screenshots/cycle-3/selected-work.png) · [Menú horizontal corregido](screenshots/cycle-3/landscape-menu-final.png)

Se revisaron el recorrido a productos, jerarquía de Kodetto, navegación sobre Ink, apertura/cierre, orientación horizontal y ultrawide. Los márgenes de 112rem conservan la pieza centrada en 3440 px; la imagen no se deforma ni los textos se estiran.

Las pruebas detectaron el foco inicial del diálogo y una descripción SEO duplicada. Se enfocó explícitamente Cerrar después de `showModal()` y se dejó la descripción bajo control de SEO/i18next. El destino de Trayectoria admite foco real en su encabezado existente.

Al recorrer el menú horizontal, el cierre debía seguir visible. Se hizo persistente su cabecera; la inspección detectó texto pasando por detrás del padding superior. Se ajustó a una cabecera opaca de ancho completo que cubre el borde del scroller. Los archivos `landscape-menu.png` y `landscape-menu-refined.png` conservan estados intermedios; `landscape-menu-final.png` y las capturas de `final/` muestran la corrección.

También se aisló la raíz de tokens de producción para que visitar el laboratorio y regresar a Home no cambie su fuente por el orden de carga de CSS. Los resets descendientes conservan baja especificidad para respetar espaciados editoriales.

## Evidencia final

Las capturas definitivas están en [screenshots/final](screenshots/final/), separadas de las referencias y los estados intermedios. Cubren las 12 resoluciones en ES y EN, navbar, transición, ambos proyectos, modal, movimiento reducido y zoom.

No se usan capturas completas del documento como prueba del retrato: Chromium puede omitir capas filtradas fuera del viewport, limitación ya registrada en la fase anterior. Se entregan viewports y regiones verificadas. No se declara una certificación visual ni una prueba con usuarios reales.
