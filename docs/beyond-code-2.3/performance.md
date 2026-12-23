# Rendimiento y recursos

## Método reproducible

`npm run build:design-lab` compila **el mismo `FinalSignaturePage`** con Vite optimizado y `AppProviders`, mediante una entrada de benchmark independiente. `npm run preview:design-lab` lo sirve en `http://127.0.0.1:4175/design-lab-benchmark.html`. Después, `node scripts/design-lab-performance.mjs` ejecuta tres contextos nuevos por perfil, con caché deshabilitada.

No se mide el hero provisional de producción. La aplicación pública continúa excluyendo `/design-lab` de su router de producción. El benchmark se emite en `.lab-benchmark/`, ignorado por Git, ESLint y Prettier; no se despliega.

Cerrar el preview del benchmark antes de ejecutar `npm run test:e2e`: Vite limita a un proceso preview por proyecto, aunque los puertos sean distintos. El servidor de desarrollo puede seguir abierto.

Se registran PerformanceObserver de LCP, cambios de layout sin interacción y long tasks; Performance API para FCP, TTFB y recursos. Se espera el retrato, las fuentes y 2.5 segundos adicionales. Se comprueba que `.fs-lab` existe y `Pipe Grotesk` está cargada. Los datos completos están en [performance-results.json](performance-results.json).

## Resultado final

| Métrica / mediana de 3 ejecuciones         | Escritorio 1440×900 | Móvil 390×844, DPR 3              |
| ------------------------------------------ | ------------------- | --------------------------------- |
| CPU y red                                  | Sin throttling      | CPU ×4, 1.6 Mbps, latencia 150 ms |
| LCP                                        | 344 ms              | 2856 ms                           |
| FCP                                        | 344 ms              | 2328 ms                           |
| CLS observado                              | 0.0058              | 0.0326                            |
| TTFB local                                 | 14.8 ms             | 153.6 ms                          |
| Recursos transferidos antes de interacción | 388205 bytes        | 325275 bytes                      |
| Mayor long task entre las 3 ejecuciones    | 156 ms              | 618 ms                            |

El LCP móvil supera 2.5 s bajo este perfil, por lo que no se presenta como una puntuación perfecta. La inicialización de React/Motion y el intercambio de fuente son áreas a volver a medir cuando se integre el diseño aprobado. No se oculta contenido profesional para mejorar artificialmente estas cifras.

Lighthouse no estaba instalado como CLI ni dependencia. No se instaló un paquete adicional. **No hay puntuación Lighthouse, medición INP ni datos de usuarios reales.** Las cifras son sintéticas, locales y dependientes del host; el TTFB local no representa un servidor desplegado. El CLS registrado es acumulado durante la ventana observada, no una medición de toda una sesión de navegación.

## Recursos de imagen

[Manifiesto de tamaños, recortes y hashes](assets.json) · [Comparación visual real](screenshots/resources/original-webp.png)

| Recurso                           | Original | Derivado representativo | Reducción de bytes     |
| --------------------------------- | -------- | ----------------------- | ---------------------- |
| Retrato PNG                       | 939137 B | WebP 800: 72442 B       | 92.3%                  |
| Retrato PNG, tamaño completo      | 939137 B | WebP 1200: 114670 B     | 87.8%                  |
| AutoTaller PNG                    | 177462 B | WebP 800: 11542 B       | 93.5%                  |
| Kodetto escritorio, captura larga | 81308 B  | WebP hero 1100: 23230 B | 71.4%, incluye recorte |
| Kodetto móvil, captura larga      | 74216 B  | WebP hero 520: 31468 B  | 57.6%, incluye recorte |

Los recortes de Kodetto conservan la región superior de las capturas originales. Evitan mostrar métricas de demostración de la web en desarrollo. No son una reducción sin pérdida del documento completo. Los originales permanecen intactos y sus SHA-256 coinciden con el manifiesto.

Se compararon en Chromium original y derivado con igual tamaño de presentación. Se observaron ojos, gafas, cabello, trama de camisa, logotipo, texto principal y formas de la mascota. La compresión introduce diferencias finas de textura, sin una deformación apreciable a los tamaños de uso. No se afirma equivalencia sin pérdida. La comparación se completó durante la verificación final, después de la primera integración provisional de los derivados.

El retrato tiene `fetchPriority="high"`, dimensiones declaradas y `srcSet` 480/800/1200. Kodetto y AutoTaller usan `loading="lazy"`, dimensiones y variantes de tamaño. El test táctil comprueba solicitudes de tipo **image**, distinguiéndolas de los módulos de importación de Vite: el móvil no descarga la captura desktop hasta elegirla. Las máscaras usan variantes 480 u 800; el filtro fotográfico es constante.

## Tipografía

Una única Space Grotesk variable Latin WOFF2 local de **22288 B**, con firma binaria `wOF2`, pesos 300–700 y licencia OFL. Fuente: [Google Fonts / Space Grotesk Latin](https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2). La primera descarga, de 69308 B, era TrueType pese a su extensión; se detectó al inspeccionar su cabecera, se sustituyó y se repitieron mediciones y capturas. El ahorro es 67.8% frente a ese archivo provisional.

`font-display: swap` mantiene lectura inmediata. Las fuentes TTF de las propuestas anteriores se cargan con esas variantes, no con Final. No se añadieron dependencias ni filtros animados.
