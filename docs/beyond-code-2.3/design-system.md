# Sistema visual consolidado

## Marca y color

Wordmark `pipe`: Space Grotesk, peso 700, tracking negativo, sin cápsula. Isotipo: trazo ortogonal de doble P existente, reutilizado desde `PipeMark`. `PipeArrow` usa la misma geometría angular y sustituye la flecha Unicode de la primera composición de AutoTaller.

| Token   | Valor   | Uso                                                 |
| ------- | ------- | --------------------------------------------------- |
| Ice     | #BCDFFE | Identidad, hero, índice, perfil y contacto          |
| Ink     | #0B0D10 | Texto sobre Ice y sala del proyecto principal       |
| Steel   | #18232D | Escenario de producto                               |
| Paper   | #EFF2F5 | Texto sobre Ink y fondo del segundo proyecto        |
| Glacier | #779BB5 | Líneas y registros, nunca texto principal sobre Ice |

Los tokens cromáticos y la retícula se heredan del sistema Beyond Code existente. Las variables `--fs-*` gobiernan la composición final. No se introduce un sistema paralelo de colores.

## Tipografía y retícula

Se consolida Space Grotesk en una fuente variable WOFF2 local, pesos 300–700, `font-display: swap`, licencia OFL incluida. Manrope y JetBrains Mono se conservan para las variantes anteriores. La propuesta final no los solicita.

El display usa `clamp(5.5rem, 19.5vw, 21rem)`, tracking −0.085em y dos líneas. En laptop de poca altura reduce a 16vw; móvil usa 23.5vw; horizontal 11.25vw. El resto de titulares usa `clamp()` según su jerarquía. Texto de lectura: 16–28 px según sección; la introducción móvil mantiene 14 px con interlineado 1.45. Metadatos usan 12–14 px y el rótulo del laboratorio 11–12 px.

Retícula: 12 columnas en escritorio, 8 en tablet, 4 en móvil. Gutter fluido de 20–96 px y límite editorial de 112rem en pantallas grandes. Gap fluido de 8–24 px. Espaciado de secciones: 32–64 px, ajustado por contenido; no hay alturas fijas para el documento o sus secciones.

Las alturas acotadas de la imagen controlan su proporción editorial y disponen de variantes por orientación. Los textos y las acciones conservan altura intrínseca.

## Controles

CTA principal rectangular Ink/Ice, secundario con subrayado. Controles de imagen de 44 px o más con `aria-pressed`; menú y selector de idioma con nombres accesibles. La navegación usa subrayado para la sección activa, no solo color. Foco visible de 3 px, separado 5 px.

Separadores de 1 px, numeración de dos dígitos, flechas angulares y un único registro gráfico forman el vocabulario. El grano del hero tiene opacidad 0.025 y no se anima. El marco de impresión no aclara los caracteres que atraviesa, corrección de la revisión 2.

## Implementación

`final/FinalSignaturePage.tsx` orquesta piezas pequeñas: Hero, Bridge, Flagship, ProjectSample e Index. Contenido bilingüe y manifiesto de medios están separados. `AuthorNav` acepta enlaces opcionales y conserva su configuración anterior. La página del laboratorio carga cada familia de propuestas mediante `lazy`, evitando que Final dependa de las fuentes originales TTF.
