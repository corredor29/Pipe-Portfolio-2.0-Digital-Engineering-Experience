# Validación real / Beyond Code 2.2

Resultados de ejecuciones locales. No se ha realizado un despliegue ni se ha ejecutado CI remoto.

## Resumen

| Comprobación                                                    | Resultado real                                                                    |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Suite completa del Design Lab                                   | 52/52 correctas: 28 de las evoluciones y 24 existentes de 2.1                     |
| Comprobación ampliada después de revisar el cambio de variantes | 1/1 correcta: efecto magnético, enlaces activos, cambio A.1→A.2 y regreso al hero |
| Regresión de producción en Chromium                             | 16/16 correctas                                                                   |
| Vitest / React Testing Library                                  | 22/22 correctas, cuatro archivos                                                  |
| TypeScript estricto                                             | Sin errores                                                                       |
| ESLint                                                          | Sin errores ni warnings                                                           |
| Formato y build                                                 | Correctos en npm run check                                                        |
| Evidencias visuales nuevas                                      | 78 PNG reales de Chromium                                                         |
| Dimensiones de los doce PNG de primera pantalla                 | Exactamente las solicitadas, verificadas con Pillow                               |
| Integridad del retrato                                          | Byte a byte idéntico al original conservado                                       |
| Aislamiento de producción                                       | Ruta, código, fuentes y capturas exclusivas del laboratorio ausentes de dist      |

La ejecución completa de 52 pruebas se realizó sin otras suites pesadas en paralelo. Después se amplió el caso de navegación entre variantes, se corrigió la renovación del observador al remontar la navbar y se ejecutó esa comprobación específica de nuevo. No se atribuyen éxitos a los intentos anteriores con fallos.

## Capturas de navegador

Para cada una de A.1, A.2 y A.3 se probaron los viewports 390×844, 768×1024, 1440×900 y 1920×1080. Se esperó a que finalizara la entrada, las fuentes locales estuvieran resueltas y las imágenes estuvieran decodificadas.

Cada viewport produce primera pantalla, hero completo con navegación, navbar, transición, presentación de Kodetto y página completa: 72 imágenes. Se añaden los menús abiertos de cada variante en 390px y 768px: seis imágenes más. Total: 78. El índice está en [screenshots.md](screenshots.md).

Las capturas de regiones se obtienen desde las coordenadas reales del documento, sin alterar CSS para la foto ni incrustar accidentalmente una navbar sticky en mitad de una sección larga. Las alturas de hero, transición y proyecto son las naturales del contenido. Las doce imágenes denominadas viewport tienen la resolución exacta solicitada.

Se inspeccionaron visualmente los tres tratamientos del hero, el menú móvil, el encuadre del producto y las composiciones de móvil/tablet/escritorio. La revisión provocó correcciones concretas: encuadre de las capturas largas de Kodetto, legibilidad de contornos, caption fuera del recorte de A.3, ciclo de Tab en el menú e indicador activo al volver al inicio.

## Responsividad y alturas

La matriz de cada variante recorre trece pares de resolución:

| Clase                         | Viewports                          |
| ----------------------------- | ---------------------------------- |
| Mobile portrait               | 320×568, 375×667, 390×844, 430×932 |
| Tablet portrait               | 768×1024                           |
| Tablet landscape              | 1024×768                           |
| Laptop                        | 1280×720, 1440×900                 |
| Desktop / ultrawide           | 1920×1080, 2560×1080               |
| Alturas reducidas / landscape | 844×390, 1024×600, 768×500         |

Son 39 verificaciones de layout en la matriz, más doce comprobaciones con movimiento normal en los viewports de captura: **51 mediciones sin desbordamiento horizontal** en las nuevas variantes. La retícula calculada se verifica como 4, 8 o 12 columnas según el ancho. Los casos de trece cargas tienen un presupuesto de ejecución de 60s; las aserciones de contenido y geometría no se omiten.

No se utiliza overflow-x hidden en el documento para ocultar fallos. El clipping local se limita a máscaras de letras, el encuadre fotográfico experimental, las ventanas de capturas y el rótulo de continuidad.

## Teclado, toque y movimiento

- Skip link como primer objetivo de Tab y foco en main.
- Apertura del menú con teclado, doce pasos de Tab dentro del diálogo, Escape y retorno al disparador.
- Navegación a Proyectos y cambio de color/aria-current según la sección.
- Cambio de idioma con toque, contenido ES/EN y persistencia al recargar.
- CV descargable mediante su enlace real.
- Control de contraste A.1; pausa y movimiento reducido en A.2; alineación A.3.
- Movimiento reducido: foto sin desplazamiento, transiciones CSS anuladas, contenido disponible y controles operativos.
- Vista móvil/escritorio de Kodetto con imágenes originales y estados aria-pressed.
- Interacción magnética de escritorio acotada, acceso al proyecto por teclado y cambio entre variantes sin perder seguimiento de la sección.

El diálogo combina comportamiento modal nativo y ciclo explícito de foco. El seguimiento de sección usa una franja en píxeles: se corrigió el uso inicial de porcentajes de rootMargin, que no se comportaba bien en todos los aspect ratios. El observador se desconecta y renueva cuando cambia el viewport o se remonta la variante. No calcula ni desplaza el layout.

## Producción y calidad

Las 16 pruebas de producción comprueban rutas, navegación, foco, teclado, idioma, movimiento reducido, metadatos, CV y las resoluciones existentes. `/design-lab` responde con la página inexistente en preview de producción. También se inspeccionó dist para confirmar que no se emitieron los marcadores bc-lab/bc-hero/design-lab, las dos capturas de Kodetto ni las fuentes locales del laboratorio.

No se modifican features, HomePage, MainLayout ni los datos profesionales de producción. La afirmación de CTO, proporcionada por Felipe, se incorpora a la presentación experimental de Kodetto. El caso de estudio definitivo permanece pendiente.

La cobertura unitaria global final del check fue 52,42% statements, 41,34% branches, 53,71% functions y 52,02% lines. Incluye los módulos visuales del laboratorio que se ejercitan mediante Playwright, sin instrumentación de cobertura E2E. No equivale a que el laboratorio tenga cobertura unitaria completa.

Un intento inicial simultáneo de Chromium y Vitest agotó el tiempo de inicio de un worker y el de una matriz. Se repitieron las suites secuencialmente y terminaron correctamente. También se corrigieron los fallos funcionales y de selección de controles detectados durante la iteración. No se activaron retries para convertir fallos en éxitos.

## Límites y siguientes comprobaciones

Las pruebas utilizan Chromium real con emulación de toque y de prefers-reduced-motion. No sustituyen pruebas en teléfonos físicos. No se ejecutaron Firefox/WebKit, lectores de pantalla, Lighthouse ni una prueba de preferencia con personas. No hay una certificación WCAG ni una afirmación de rendimiento de producción.

Las capturas de Kodetto pertenecen al sitio público de una versión de desarrollo encontrada en el proyecto local. No se declara autoría de pantallas concretas ni resultados empresariales de sus demostraciones. Las tecnologías se contrastaron con package.json y el rol con la confirmación directa de Felipe.

No se añadió ninguna dependencia. No se hizo commit, push, merge ni despliegue. Main conserva su referencia original; el trabajo sigue en redesign/portfolio-v2. Antes de una implementación definitiva debe elegirse una de las tres variantes.

## Reproducir

```sh
npm run check
npm run test:design-lab
npm run test:e2e
```

Ejecutar estas suites de forma secuencial evita competencia innecesaria por CPU/memoria durante las capturas. Para inspección manual, abrir las rutas A.1/A.2/A.3 desde [el informe](README.md).
