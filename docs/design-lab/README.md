# Pipe — Beyond Code / Laboratorio 2.1

> Registro histórico de la fase 2.1. Felipe seleccionó posteriormente Beyond Code; sus tres evoluciones actuales están documentadas en [fase 2.2](../beyond-code-2.2/README.md).

Tres propuestas ejecutables, sin una dirección elegida. El sitio de producción y la organización de features permanecen intactos.

## Abrir el laboratorio

```sh
npm run dev
```

Abrir `/design-lab`. La barra superior permite comparar sin salir del laboratorio:

- A: `/design-lab?concept=a`
- B: `/design-lab?concept=b`
- C: `/design-lab?concept=c`

El servidor de validación usa `http://127.0.0.1:5174`. Si ya está abierto, [A](http://127.0.0.1:5174/design-lab?concept=a), [B](http://127.0.0.1:5174/design-lab?concept=b) y [C](http://127.0.0.1:5174/design-lab?concept=c) llevan directamente a cada propuesta. Es un servidor local, no un despliegue.

## Comparación

| Dimensión                     | A · Beyond Code                                                                        | B · Digital Engineering                                                                            | C · Independent Studio                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Primera impresión             | La persona como identidad                                                              | La forma de pensar como identidad                                                                  | El trabajo como identidad                                                        |
| Composición                   | Titular monumental, retrato y nota editorial desplazada                                | Declaración a la izquierda y diagrama explorable a la derecha                                      | Rail de marca, titular y escenario de proyectos asimétrico                       |
| Jerarquía                     | Felipe → declaración → proyecto                                                        | Intención → disciplinas → proyecto                                                                 | Trabajo seleccionado → autor → conversación                                      |
| Color dominante               | Azul claro con tinta negra                                                             | Negro con líneas azul claro y superficies acero                                                    | Blanco neutro, rail acero, imágenes de proyecto                                  |
| Tipografía                    | Space Grotesk con contraste fuerte de escalas                                          | Space Grotesk + JetBrains Mono funcional                                                           | Manrope de peso medio, escala editorial                                          |
| Interacción propia            | Alternar retrato monocromo/color                                                       | Seleccionar Web, Software, Flujos o IA; cambian lectura, icono y conexión                          | Cambiar proyecto y abrir la imagen como acceso al caso                           |
| Entrada a Kodetto             | Cambio de azul claro a escenario acero                                                 | La conexión visual desemboca en un proyecto                                                        | Es el primer trabajo del escenario principal                                     |
| Móvil                         | Titular alineado en dos direcciones; nota y retrato en columnas                        | Declaración, luego diagrama táctil y lectura, en secuencia vertical                                | Sin rail; titular, firma, imagen completa y selector debajo                      |
| Ventaja                       | Mayor vínculo entre Pipe y una persona reconocible                                     | Expresa amplitud técnica con una acción comprensible                                               | Exhibición más directa del trabajo y de su identidad propia                      |
| Desventaja                    | La fotografía condiciona mucho el resultado y el primer proyecto tarda más en aparecer | El diagrama puede parecer un recurso técnico habitual si no evoluciona hacia una idea más personal | La marca de un proyecto puede imponerse a Pipe; el retrato tiene menos presencia |
| Riesgo para la siguiente fase | Convertir cada sección en otro cartel monumental                                       | Confundir una representación conceptual con arquitectura real                                      | Parecer una agencia cuando se presenta una práctica individual                   |

Las valoraciones son criterio de dirección de arte, no resultados de una prueba de preferencia con usuarios. No se asignan puntuaciones artificiales ni se afirma reconocimiento de Awwwards.

## Recomendación para evaluar

Recomiendo **A · Beyond Code como la hipótesis más fuerte para la marca personal**. El nombre, la escala editorial y el retrato quedan asociados en una sola primera impresión. El azul claro ocupa el papel principal y evita que Pipe se diluya entre portafolios tecnológicos oscuros. La fotografía ya es propia; la identidad depende menos de recursos abstractos intercambiables.

C es la alternativa más sólida si quieres que una persona que contrata vea el trabajo antes que al autor. B es la más adecuada si tu prioridad es expresar ingeniería y exploración técnica, pero requiere desarrollar un lenguaje de conexiones más propio antes de convertirlo en identidad definitiva.

Esta recomendación **no selecciona A**, no mezcla automáticamente propuestas y no reemplaza ninguna página de producción. Las tres permanecen disponibles para tu evaluación. Conviene comparar primero 390px y 1440px: qué recuerdas, qué abrirías primero y si la identidad se siente tuya. Después revisar tablet y escritorio amplio.

## Decisiones visuales

La paleta común sigue el punto de partida: #0B0D10, #18232D, #BCDFFE, #EFF2F5 y #9AA3AD. Cambia la proporción dominante, no se inventan tres marcas sin relación. Los violetas visibles pertenecen al material original de Kodetto, no a una nueva paleta global.

En A la letra es el objeto y el retrato interrumpe la retícula; la nota pequeña introduce una segunda voz. En B las líneas conectan controles reales, los círculos establecen el centro del sistema y el color identifica la selección. No hay métricas, paneles ni partículas. En C el rail establece continuidad y el escenario concentra la mirada en una pieza; el índice permite cambiarla sin montar un carrusel automático.

Los pesos variables y el tracking se ajustan por familia. Space Grotesk aporta formas más tensas al cartel de A y a la declaración de B. Manrope suaviza C y permite que los proyectos carguen con el contraste visual. JetBrains Mono se reserva principalmente a las anotaciones y controles de B, además de la barra común del laboratorio.

La retícula se construye con Grid y Flex. El posicionamiento absoluto se limita a líneas de un diagrama, skip link y etiqueta dentro de la imagen. No hay alturas de viewport que recorten contenido, scroll horizontal oculto, scroll controlado por JavaScript ni pantallas de espera. Se usan aspect-ratio y tamaños fluidos. En móvil C respeta la relación 3:2 del material de Kodetto para evitar recortar su nombre.

Las microinteracciones responden a acciones: cambio de tratamiento fotográfico, trazado de conexión al cambiar un nodo y fundido del proyecto seleccionado. Los estados también se reconocen mediante texto, iconos, peso y aria-pressed. Los enlaces no dependen de hover. Las animaciones se anulan con prefers-reduced-motion; no hay loops decorativos.

## Recursos y fidelidad

Se reutilizan tres fotografías del portafolio anterior. Se copiaron dos imágenes de identidad desde el proyecto local de Kodetto.Ai. Su README describe una plataforma de gestión y academia de IA; ese es el contexto utilizado. No se presentan como hechos funciones de negocio, resultados empresariales, fechas, clientes, métricas ni un rol personal no confirmado.

Se descartaron capturas internas con nombres de clientes y datos de seguimiento. El laboratorio **no construye dashboards**. Kodetto aparece como presentación de identidad original y el enlace abre el caso provisional existente, identificado como pendiente de documentación.

Fuentes variables locales, con licencias originales junto a los archivos:

- [Space Grotesk / fuente oficial](https://github.com/google/fonts/tree/main/ofl/spacegrotesk)
- [Manrope / fuente oficial](https://github.com/google/fonts/tree/main/ofl/manrope)
- [JetBrains Mono / fuente oficial](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono)

No se añadió ninguna dependencia npm. Fuentes y material exclusivo están dentro del módulo de laboratorio y no se copian a public. Su procedencia y hashes están en [asset-provenance.json](asset-provenance.json).

## Implementación y aislamiento

Todo el laboratorio vive en `src/pages/design-lab/`: una página contenedora, tres componentes de concepto, CSS encapsulado y assets. `src/app/router/index.tsx` incorpora la ruta mediante `import.meta.env.DEV` y lazy import. Vite elimina la rama en producción. No se modifican features, MainLayout, HomePage ni los tokens globales. Tampoco se añade un enlace al laboratorio en la navbar pública ni una entrada al sitemap.

La barra común pertenece a la herramienta de comparación; cada propuesta tiene su propia navbar. El enlace para saltar al contenido es el primer objetivo de Tab. El selector de propuestas usa enlaces; cada microinteracción usa botones nativos. El cambio de propuesta vuelve al inicio sin animación de scroll.

Pruebas del laboratorio: `npm run test:design-lab`. Producción: `npm run test:e2e`. Calidad: `npm run check`. CI queda preparado para ejecutar ambas suites, pero no se ha hecho push ni ejecutado el workflow remoto.

## Entregables y siguientes decisiones

- [Brief y planos previos](creative-brief.md)
- [Galería con las doce resoluciones y páginas completas](screenshots.md)
- [Resultados de validación y límites](validation.md)

El siguiente paso pertenece a Felipe: elegir una dirección, pedir una combinación concreta o descartar las tres. Después de esa decisión se puede refinar la fotografía, validar el tono de voz y diseñar el hero definitivo. Este laboratorio no hace esa selección.
