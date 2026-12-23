# Rendimiento antes y después

## Método comparable

Se midió primero la compilación optimizada de Final Signature de fase 2.3, conservada en `.lab-benchmark/`, y después el **build público real** de Home. No se comparó la página provisional de producción con el nuevo hero.

Tres contextos nuevos por perfil, caché deshabilitada, Chromium/Playwright y el mismo host. Escritorio: 1440×900 sin throttling. Móvil: 390×844, DPR 3, CPU ×4, descarga 1.6 Mbps, subida 750 kbps y latencia 150 ms. Se observa LCP, CLS, FCP, TTFB, recursos y long tasks; se espera fuente, retrato y 2.5 s adicionales. No se ejecutaron otras suites de navegador durante las mediciones.

Datos: [before](performance-before.json) · [after definitivo](performance-after.json) · [iteración intermedia WebP](performance-intermediate-webp.json).

## Resultados finales

Medianas de tres ejecuciones salvo donde se indica otra cosa:

| Métrica                                    | Referencia escritorio | Home escritorio          | Referencia móvil | Home móvil |
| ------------------------------------------ | --------------------- | ------------------------ | ---------------- | ---------- |
| LCP                                        | 244 ms                | 212 ms                   | 2644 ms          | 2188 ms    |
| FCP                                        | 244 ms                | 100 ms                   | 1980 ms          | 1536 ms    |
| CLS observado                              | 0.0058                | 0                        | 0.0326           | 0          |
| TTFB local                                 | 6.3 ms                | 4.8 ms                   | 152.6 ms         | 152.2 ms   |
| Recursos transferidos antes de interacción | 388205 B              | 280081 B                 | 325275 B         | 240733 B   |
| Mayor long task entre las tres ejecuciones | 96 ms                 | Ninguna >50 ms observada | 557 ms           | 306 ms     |

Las tres muestras móviles finales fueron **2188, 2336 y 2128 ms**. La mediana mejora un **17.2%** respecto a la referencia comparable y las tres quedan por debajo de 2.5 s. La transferencia observada baja un **26.0%**. El valor histórico de 2.86 s de fase 2.3 era otra ejecución: no se utiliza como denominador de esta comparación.

## Elemento LCP y correcciones

La instrumentación identificó en móvil un `IMG` del retrato WebP de **800 px**, no el fondo ni una tarjeta. Los JSON guardan su URL, renderTime y loadTime. En la versión final sigue siendo el retrato, ahora AVIF 800.

1. Se dejó de importar MotionConfig desde el proveedor raíz. Home no descarga sus efectos de scroll en móvil; `LocalScrollMotion` solo se monta con puntero fino, movimiento habilitado y modo esencial desactivado. Las otras páginas conservan sus animaciones diferidas y sus consultas de movimiento reducido.
2. Las entradas de Home usan CSS. Nombre, áreas y CTA mantienen opacidad 1 y no esperan su final. El retrato se desplaza 8 px y está visible mientras carga; no usa un clip que retrase su aparición.
3. Se precarga la fuente WOFF2 de 22288 B. El retrato se descubre desde la entrada de la aplicación solo si `pathname === '/'`, antes del chunk lazy de Home, con srcset/sizes y prioridad alta.
4. Se exportaron AVIF 480/800/1200 desde el PNG original mediante las herramientas ya instaladas. Hay fallback WebP, dimensiones declaradas, carga prioritaria sin lazy en el retrato y lazy en secundarios.
5. Se alinearon modo CORS, formato y densidad de preload, imagen y máscara. La iteración WebP inicial reveló solicitudes repetidas en caché fría; el resultado final registra **una sola solicitud del retrato AVIF 800** en móvil. No se asume deduplicación sin medirla.
6. Los recursos del laboratorio se cargan por su ruta independiente. Producción no importa componentes experimentales ni sus fuentes TTF.

## Calidad de imagen

| Tamaño | WebP conservado | AVIF final |
| ------ | --------------- | ---------- |
| 480    | 37906 B         | 21158 B    |
| 800    | 72442 B         | 40773 B    |
| 1200   | 114670 B        | 66203 B    |

El AVIF de 800 px reduce 43.7% frente al WebP y 95.7% frente al PNG original de 939137 B. Son formatos con pérdida: se inspeccionaron rostro, gafas, pelo, trama de camisa y transparencia bajo el mismo tratamiento monocromático. [Comparación real](screenshots/resources/portrait-original-avif.png) · [Parámetros y hash original](image-optimization.json). No se retocaron rasgos ni se eliminaron originales.

El filtro fotográfico es estático; no se recalcula su intensidad durante scroll. Las máscaras tipográficas duplicadas son decorativas y usan recursos ya solicitados. No hay partículas, canvas, WebGL ni dependencias nuevas.

## Reproducir

Referencia: servir `.lab-benchmark/` en 4175 y ejecutar `node scripts/production-performance.mjs http://127.0.0.1:4175/design-lab-benchmark.html before`. Ese directorio es una salida local ignorada por Git; recrearlo desde el código posterior ya incluirá las extracciones compartidas y no será un snapshot idéntico del baseline. El commit `e444758` conserva el código previo para reconstruir esa referencia.

Final: `npm run build`, preview en 4173 y `node scripts/production-performance.mjs http://127.0.0.1:4173/ after`. Cerrar el preview de referencia antes de abrir el público: Vite admite un solo preview por proyecto. El dev server puede permanecer abierto.

## Límites y pendientes

No había Lighthouse instalado y no se añadieron paquetes para obtener una puntuación. Estos datos son sintéticos locales, no Core Web Vitals de usuarios. No hay INP de campo; el objetivo de 200 ms permanece sin comprobar. El CLS es acumulado durante la ventana observada y el TTFB local no representa un despliegue.

Se alcanza el objetivo mínimo de LCP móvil de 2.5 s; el ideal de menos de 2 s no se declara alcanzado. La fase 3.2 deberá controlar nuevos medios y copy, revisar oportunidades de división de contenido/i18n y repetir la medición sin convertir la galería en una descarga inicial de todas las capturas originales.
