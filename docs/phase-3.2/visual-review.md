# Tres ciclos de revisión visual

## Auditoría de partida

Capturas reales en `screenshots/baseline/`: Kodetto y AutoTaller desktop/móvil. AutoTaller mostraba React en el preview; la auditoría del repositorio corrigió el frontend a JavaScript. La arquitectura, hero, navbar y documentación previa se inspeccionaron antes de la integración.

## Ciclo 1 — Composición

`screenshots/cycle-1/`, Chromium sobre el bundle compilado. Inspección de desktop AutoTaller/Kodetto, SmartInventory móvil, Nexus tablet y directorio móvil.

Hallazgos: el nombre AutoTallerManager provocaba ancho adicional en móvil; la secuencia móvil de SmartInventory era 01 → 03 → 02; un caption sobre Paper heredaba un gris demasiado tenue. Correcciones: título en dos líneas, orden DOM 01 → 02 → 03 y color explícito de caption. Las primeras capturas del directorio se generaron antes de completar la ruta; se sustituyeron por capturas esperando contenido y fuentes. No se cuentan esas pantallas de carga como evidencia del diseño.

## Ciclo 2 — Dirección artística

`screenshots/cycle-2/`, 320, 390, 768, 1440 y 1920 px. Inspección directa de AutoTaller desktop, SmartInventory ultrawide, Kodetto móvil, vuelos compacto y Nexus tablet.

Se confirmó la diferencia entre escenario de marca, ingeniería sobre Paper, panorama clínico, módulos conectados y contrato de consola. La foto del portátil dominaba SmartInventory y relegaba su interfaz real. Se promovió la captura original del storefront a primer plano, con leyenda de datos de demostración; el recurso fotográfico pasó a un disclosure complementario. La comprobación responsive de este ciclo no registró overflow desde 320 px.

## Ciclo 3 — Experiencia integral

Evidencia final en `screenshots/final/` y `screenshots/regression/`, sobre producción compilada. Se revisan continuidad hero/transición, los cinco productos, archivo, selector, ampliación, teclado, táctil y movimiento reducido.

Las pruebas detectaron dos enlaces redundantes hacia Kodetto en cada fila del directorio. Se conservó un enlace principal por producto y se agruparon sus repositorios como acciones secundarias. La medición detectó LCP móvil mediano de 2656 ms con la exposición en la ruta crítica. Se introdujo una entrada pública ligera y carga del bloque al entrar en su sección; el contenido no depende de hover y el fallback incluye una acción accesible de exploración.

El apartado [performance.md](performance.md) conserva el resultado intermedio y la nueva medición, sin ocultar la regresión inicial. [validation.md](validation.md) registra los resultados finales. Las capturas son archivos de Chromium, no renders generados.
