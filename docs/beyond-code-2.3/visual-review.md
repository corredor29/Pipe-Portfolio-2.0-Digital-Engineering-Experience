# Revisión artística iterativa

Las capturas proceden de Chromium real. La revisión visual se realizó observando las imágenes, además de las comprobaciones automatizadas.

## Inspección previa

Antes de implementar se abrieron A.1, A.2 y A.3 a 1440×900 y 390×844. Evidencia en [baseline](screenshots/baseline/). Se inspeccionaron A.1 escritorio, A.2 escritorio y A.3 móvil. A.1 aportaba la lectura más clara; los contornos de las otras evoluciones podían interferir con los ojos. Las acciones de los heroes anteriores quedaban más abajo.

## Ciclo 1 / Composición y jerarquía

[Escritorio](screenshots/cycle-1/desktop.png) · [Móvil](screenshots/cycle-1/mobile.png) · [Tablet completa](screenshots/cycle-1/tablet.png)

Primera composición implementada y observada. La mezcla de retrato y letra funcionaba, pero el plano Paper translúcido alteraba innecesariamente el negro de BEYOND. El pie fotográfico tenía contraste débil. A 1280×720 las acciones terminaban en y=770.16, fuera de la pantalla. El contacto tablet quedaba en una sola columna y fragmentaba palabras.

Correcciones: marco sin relleno translúcido, crédito Ink, escala de hero específica para laptop corta, dos columnas de contacto en tablet y nueva composición de móvil horizontal. La primera captura completa de tablet se produjo antes de la decodificación del retrato; se conserva como evidencia del problema del procedimiento de captura. A partir del ciclo 2 se espera explícitamente `img.decode()`.

## Ciclo 2 / Proporciones y producto

[Escritorio](screenshots/cycle-2/desktop.png) · [Móvil](screenshots/cycle-2/mobile.png) · [Tablet](screenshots/cycle-2/tablet.png) · [Laptop](screenshots/cycle-2/laptop.png) · [Horizontal](screenshots/cycle-2/landscape.png) · [Kodetto móvil](screenshots/cycle-2/mobile-work.png)

Se observaron las capturas de escritorio, tablet, laptop, móvil y horizontal. Las acciones de laptop pasan a terminar en y=685.59; en 844×390 terminan en y=300.25. El nombre y las áreas siguen precediendo a la pieza gráfica. El marco ya no cambia la tinta del título.

El contorno requería que su máscara respondiese al alto fotográfico de cada composición; se centralizaron sus dimensiones y posición en variables locales. Se coordinó su entrada con el revelado del texto. Se sustituyó la flecha Unicode de AutoTaller por `PipeArrow` y se corrigieron las dimensiones declaradas de su recurso.

## Ciclo 3 / Firma y continuidad

[Escritorio](screenshots/cycle-3/desktop.png) · [Móvil](screenshots/cycle-3/mobile.png) · [Tablet](screenshots/cycle-3/tablet.png) · [Laptop](screenshots/cycle-3/laptop.png) · [Kodetto](screenshots/cycle-3/kodetto.png)

Se observaron de nuevo laptop, móvil y Kodetto de escritorio. El rostro queda libre de contorno; CODE comparte el torso; los metadatos tienen una alineación legible. La captura de producto domina el escenario, con Ketto integrado en la interfaz original. La navegación cambia a Ink sobre Selected Work. El segundo producto tiene una composición Paper claramente distinta.

La regresión posterior detectó el límite de activación de enlaces al final del documento. Se corrigió el scrollspy de la navegación completa y se verificó por pruebas. No se alteró la composición aprobable ni se creó otra variante.

Se verificó además la cabecera binaria de la fuente y se sustituyó la descarga provisional por WOFF2 Latin auténtico. Se repitió la inspección de [escritorio](screenshots/cycle-3/desktop-woff2.png) y [móvil](screenshots/cycle-3/mobile-woff2.png). La fuente variable conserva la composición y permite pesos de texto reales; el CTA móvil termina en y=643.19. Las capturas `screenshots/final/` y las métricas corresponden a esta corrección.

Al revisar las capturas finales completas se reprodujo una omisión del retrato filtrado en el capturador de Chromium; no era un fallo de descarga. Se verificó el viewport real antes y después de recorrer la página, las dimensiones y estilos de la imagen, y una prueba sin máscara de entrada. Se sustituyó la evidencia final de página completa por capturas de viewport y secciones. La navegación espera también a terminar su transición cromática antes de generar la captura.

## Antes / después

| Aspecto               | Evoluciones previas               | Final                                                      |
| --------------------- | --------------------------------- | ---------------------------------------------------------- |
| Identidad profesional | Secundaria respecto al display    | Nombre, rol y áreas antes de la pieza                      |
| CTA                   | Principalmente acceso a proyectos | Proyectos y CV visibles en los 11 tamaños                  |
| Fotografía            | Contorno podía cruzar rasgos      | Intervención limitada a CODE/torso                         |
| Galería               | Una presentación de prueba        | Kodetto protagonista, AutoTaller distinto, índice ordenado |
| Móvil horizontal      | Adaptación del hero vertical      | Dos columnas específicas                                   |
| Recursos              | PNG/TTF y capturas largas         | WebP responsive, recortes documentados y WOFF2             |

La revisión es de dirección artística y coherencia visual; no equivale a una validación con usuarios ni a una certificación Awwwards. La selección final sigue pendiente de Felipe.
