# Validación real / Fase 2.1

Ejecución local del 6 de diciembre de 2026 (America/Bogota). Node 26.13.0, Chromium de Playwright 1.65.2. No hubo despliegue ni push.

## Laboratorio

`npm run test:design-lab`: **24/24 pruebas correctas** en la ejecución completa final. Después se repitieron las tres pruebas de teclado tras ajustar los nombres accesibles: **3/3 correctas**.

| Comprobación                                                       | Resultado                                                             |
| ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| A en 390×844, 768×1024, 1440×900, 1920×1080                        | 4/4, capturas reales                                                  |
| B en esas resoluciones                                             | 4/4, capturas reales                                                  |
| C en esas resoluciones                                             | 4/4, capturas reales                                                  |
| Reflow adicional en 320, 375, 430, 600, 820, 1024, 1280 y 2560px   | 8/8 para cada concepto                                                |
| Desbordamiento horizontal                                          | 36/36 mediciones sin desbordamiento, contando resoluciones de captura |
| Skip link y cambio de propuesta con teclado                        | 3/3                                                                   |
| Movimiento reducido, interacción operativa y transiciones anuladas | 3/3                                                                   |
| Toque: fotografía, nodo IA y selección de NexusOdonto              | 3/3                                                                   |
| Errores JavaScript en las cargas de captura                        | Ninguno                                                               |
| Metadatos del laboratorio                                          | noindex, nofollow                                                     |
| Dimensiones de los doce PNG de viewport                            | Comprobadas exactamente con Pillow                                    |

Hay 24 PNG: doce con el viewport exacto y doce de página completa. La captura espera a que las fuentes locales estén resueltas y todas las imágenes decodificadas. La galería documenta cuál es cada una. Se inspeccionaron visualmente móvil, tablet y escritorio de las tres propuestas y las transiciones completas de A/B. La revisión detectó un recorte horizontal de la marca en el encuadre móvil de C; se cambió a 3:2 y se regeneraron las capturas.

Las primeras pruebas de teclado fallaron por buscar un href relativo que React Router había resuelto como ruta completa. Se corrigió el selector y se comprobó el comportamiento real de foco y navegación. Durante la iteración también se corrigió un cierre JSX y una codificación de texto esperado en una prueba. Los resultados declarados corresponden a las ejecuciones posteriores, no a esos intentos fallidos.

## Calidad y regresión de producción

`npm run check`: código 0, formato correcto, ESLint sin errores/warnings, 22/22 pruebas Vitest/RTL y build con TypeScript estricto correcto. El build posterior de E2E volvió a ejecutar TypeScript sin errores.

`npm run test:e2e`: **16/16 correctas** sobre producción. Incluye las quince verificaciones existentes y una nueva prueba que abre `/design-lab?concept=b`, comprueba la página no encontrada y confirma que no existe la barra del laboratorio. Las rutas de producción, teclado, idioma, movimiento reducido, metadatos, CV y comprobaciones responsive siguen funcionando.

Se inspeccionó además `dist`: no contiene los marcadores design-lab, Lab Space, b-topology, pipe.engineering ni kodetto-brand, no hay fuentes TTF y el sitemap no incluye el laboratorio. La hoja CSS de producción conserva el mismo hash `index-C09HkVY2.css` que antes de esta exploración. Las imágenes y fuentes exclusivas del laboratorio no se emitieron al bundle.

La cobertura unitaria global ahora incluye los módulos del laboratorio, ejercitados por E2E pero no por Vitest: 77,14% statements, 63,93% branches, 77,38% functions y 77,38% lines. No se atribuye esa cobertura a las pruebas de navegador ni se afirma cobertura completa.

El workflow de GitHub Actions está preparado para ejecutar las dos suites y guardar reportes/capturas. No se ha ejecutado en GitHub: los resultados anteriores son locales.

## Límites

La emulación táctil comprueba eventos de toque en Chromium; no reemplaza la prueba en un teléfono físico. Movimiento reducido se valida mediante emulación de la preferencia del navegador. No se ejecutaron Safari/WebKit, Firefox, lectores de pantalla ni una evaluación de preferencia con personas. El laboratorio es una exploración funcional, no una certificación de accesibilidad ni una identidad final validada.

La transición hacia proyectos de A/B es una continuación de lectura y cambio de escenario, no una cortina que controle el scroll. C cambia de proyecto por acción explícita; no hay reproducción o rotación automática. No se instalaron dependencias ni se alteró la arquitectura de features. Ningún concepto se eligió o publicó.

## Reproducir

```sh
npm run check
npx playwright install chromium
npm run test:design-lab
npm run test:e2e
```

Los dos servidores de prueba usan puertos distintos: 5174 en desarrollo y 4173 en preview de producción. El laboratorio se ve con `npm run dev`, no con `npm run preview`.
