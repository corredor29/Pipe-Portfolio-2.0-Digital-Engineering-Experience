# Dirección artística de producción

Se implementa la dirección seleccionada Final Signature, sin proponer una variante nueva. Ice Blue sigue siendo la superficie de identidad; Ink concentra la presentación de Kodetto; Paper diferencia AutoTaller. Space Grotesk variable, marca `pipe`, doble P ortogonal, flechas angulares, numeración y separadores mantienen la misma familia gráfica.

## Comparación con el laboratorio

| Elemento                 | Final Signature                              | Aplicación real                                                                           |
| ------------------------ | -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Navbar                   | Anclas de demostración y barra de evaluación | Cinco destinos reales, estados por ruta y superficies contextuales                        |
| Hero                     | Pieza editorial con retrato y contorno       | Misma pieza; se elimina únicamente la barra de laboratorio                                |
| Retrato                  | WebP y máscara de entrada                    | AVIF con fallback WebP, visible mientras comienza el movimiento                           |
| Presentación profesional | Información directa                          | Se explicita desarrollo y arquitectura de software; el copy es bilingüe                   |
| Acciones                 | Proyectos y CV                               | Disponibles desde el render; proyectos conduce al preview y CV descarga el PDF existente  |
| Menú                     | Dialog de prueba                             | Modal con scroll bloqueado temporalmente, foco explícito y cabecera persistente           |
| Selected Work            | Dos composiciones y un índice de prueba      | Dos composiciones reutilizadas; acceso a la galería existente sin desarrollar la fase 3.2 |

La fotografía se conserva sin deformación ni retoque facial. El marco de impresión, la superposición de CODE y el contorno del torso mantienen profundidad. El rostro permanece libre de contornos. Los originales se compararon con AVIF bajo el mismo tratamiento monocromático; la diferencia fina de compresión es aceptable a los tamaños de uso. [Comparación real](screenshots/resources/portrait-original-avif.png).

En móvil se conservan cuatro columnas, nombre y especialidad antes de la pieza y acciones juntas. En horizontal hay dos columnas de texto/arte, en lugar de reducir el escritorio. En ultrawide, el contenido mantiene una anchura editorial de 112rem; los márgenes amplios enmarcan la pieza y evitan estirar retrato o párrafos.

Las superficies profesionales pendientes siguen en Ink con la tipografía compartida y sus componentes existentes. Este ajuste aporta continuidad sin rediseñar esas secciones. El footer conserva su información y accesos.

Kodetto utiliza capturas reales del sitio público en desarrollo, con Ketto dentro de la interfaz original. El crédito Full Stack y CTO procede de la confirmación de Felipe. Las tecnologías verificadas siguen siendo C#, .NET, PostgreSQL, React, TypeScript y Tailwind. AutoTaller conserva su captura real y descripción respaldada. No se crean interfaces ficticias ni resultados empresariales.
