# Validación de la fase 2.3

Ejecución local del 7 de diciembre de 2026. Las pruebas no sustituyen la aprobación visual de Felipe.

## Calidad y compilación

`npm run check`: **correcto**, exit 0. Incluye Prettier, ESLint con cero advertencias permitidas, Vitest con cobertura, TypeScript estricto, build Vite de producción y generación de sitemap.

- Vitest: **22 pruebas, 4 archivos, todos correctos**.
- Cobertura global: 41.11% statements, 32.86% branches, 42.76% functions y 41.17% lines. Las piezas del laboratorio se verifican por navegador y no tienen cobertura unitaria; no se afirma cobertura completa.
- `npm run build:design-lab`: **correcto**. Compila la propuesta real por una entrada independiente, sin habilitar su ruta pública.
- Los originales de imagen conservan los hashes del manifiesto; la fuente definitiva tiene cabecera `wOF2` y 22288 bytes.

La primera ejecución de calidad detectó que el script de medición `.mjs` no recibía los globals de ESLint. Se amplió a `.mjs` la configuración de globals que ya cubría `.js`, manteniendo las reglas. La ejecución completa posterior pasó.

## Laboratorio / Playwright

`npm run test:design-lab`: **68 pruebas correctas** en Chromium, 3 workers. Incluye las 52 pruebas previas y 16 de Final Signature. La ejecución completa se repitió con la fuente WOFF2 definitiva.

Las 16 nuevas comprueban:

- Los 11 tamaños exigidos, documento sin desbordamiento horizontal durante todo el recorrido y ambas acciones dentro de la primera pantalla.
- Hero semántico, identidad profesional y áreas legibles.
- Navbar de cinco destinos, indicador activo y acceso a las variantes conservadas.
- ES/EN, traducción y persistencia de preferencia.
- Menú móvil, ciclo Tab/Shift+Tab, Escape y retorno del foco.
- Descarga real del PDF existente.
- Movimiento reducido y transición estática.
- Emulación táctil y solicitudes de captura móvil/escritorio según selección.
- Orden del índice, fichas existentes y tecnologías verificadas.
- Ausencia de errores de consola y excepciones en los 11 recorridos responsive.

Las primeras ejecuciones detectaron selectores Unicode dañados en el archivo de prueba y una expectativa incorrecta del identificador interno de A.2 (`cinematic`, no `a2`); se corrigieron. También se corrigió un comportamiento real: el indicador de secciones cortas cerca del final del documento. No se ocultaron fallos reduciendo las aserciones de accesibilidad o de responsividad.

Después de la ejecución completa se ajustó únicamente el procedimiento de captura: se espera a terminar el cambio de color de navbar y se omiten los `fullPage` que perdían capas filtradas en Chromium. La comprobación funcional y el código de producto permanecen iguales. Se repitió `npm run test:design-lab -- final-signature`: **16 pruebas correctas**, exit 0, y se regeneraron las **25 capturas finales**.

## Aplicación pública / Playwright

`npm run test:e2e`: **16 pruebas correctas**, exit 0, contra el preview del build público. Comprueba rutas directas, idioma, teclado, foco, movimiento reducido, metadatos, CV y ausencia de overflow entre 320 y 2560 px. La prueba de aislamiento confirma que el laboratorio sigue fuera de las rutas de producción.

El primer intento no pudo iniciar su servidor porque Vite impide dos procesos preview del mismo proyecto: el benchmark seguía activo en 4175. Se cerró ese proceso y se repitió la prueba. No se modificaron los puertos ni se desactivó el bloqueo de Vite.

## Evidencia y límites

La carpeta `screenshots/final/` contiene capturas de viewport de los 11 tamaños, secciones de transición/Kodetto/AutoTaller a cuatro tamaños, menú móvil EN y movimiento reducido. Baselines y tres ciclos se conservan por separado. La limitación del capturador de páginas completas se explica en [responsive.md](responsive.md).

Tres ejecuciones por perfil de rendimiento están en [performance-results.json](performance-results.json), con método y límites en [performance.md](performance.md). No se ejecutó Lighthouse porque no estaba instalado. No se realizaron pruebas en dispositivos físicos, lector de pantalla, Safari ni Firefox. No se atribuyen esas coberturas a la emulación Chromium.

## Integridad de alcance

La rama de trabajo continúa siendo `redesign/portfolio-v2`; `main` permanece en `3f3b5077960afea2af2017ef488688e99951a6e0`. No se hicieron commits, merge, push ni despliegue. Los cambios previos de README y archivos sin seguimiento se respetaron. No se reemplazaron páginas de producción ni se modificó la arquitectura de features. A.1, A.2, A.3 y los conceptos originales permanecen disponibles en desarrollo.
