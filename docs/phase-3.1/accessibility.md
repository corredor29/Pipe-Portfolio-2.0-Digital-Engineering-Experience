# Accesibilidad, navegación y movimiento

## Semántica e idioma

Home tiene un H1: «Felipe Corredor — Full Stack Developer. Beyond Code.». Las palabras visuales duplicadas y los contornos son `aria-hidden`; no se leen repetidamente. H2 introduce Selected Work y la continuidad profesional; los productos usan H3. Retrato y capturas tienen alt traducido. Las flechas y marcas decorativas no reciben foco ni nombre accesible redundante.

Se mantiene skip link a `main-content`, foco de ruta al H1 y navegación por anclas reales. `SectionHeading` admite foco programático para `/sobre-mi#experience`. Sobre mí, proyectos, casos y contacto siguen cargando directamente.

LanguageSwitcher usa botones ES/EN con nombre completo y `aria-pressed`. i18next conserva `portfolio-language` y actualiza `html.lang`; no hay dos componentes según idioma. Títulos, descripción, alt y etiquetas se traducen. Se eliminó la descripción estática duplicada de index.html para mantener un único metadato activo de descripción.

## Modal

`dialog.showModal()` aporta modalidad e inercia del fondo. Se enfoca Cerrar de forma explícita después de abrir; React `autoFocus` al montar un diálogo cerrado no garantizaba ese destino. Tab/Shift+Tab se mantienen dentro de los controles visibles. Escape cierra mediante comportamiento nativo.

Al cancelar/cerrar se restituye el foco al disparador. Al elegir un destino, el diálogo cierra y MainLayout lleva el foco al encabezado real; no se fuerza el foco de vuelta al botón sobre la página recién cargada.

Solo mientras está abierto se aplica `overflow:hidden` al elemento raíz. Se conserva y restaura su valor previo. Las pruebas abren el modal desde una posición avanzada, intentan desplazarlo y verifican que el fondo y la posición se conservan al cerrar. En horizontal, la cabecera opaca con cierre permanece visible mientras el listado puede desplazarse.

## Foco, contraste y tacto

Los focos tienen trazo de 3 px y separación de 5 px en navegación/controles. Las rutas activas tienen subrayado, además de contraste de color. Los controles de idioma y selector de captura tienen al menos 44 px; el cierre y los enlaces principales tienen 48 px o más. El indicador de scroll conserva 44 px en producción.

Las combinaciones principales son Ink sobre Ice, Paper sobre Ink y Ink sobre Paper. Glacier se reserva a separadores y elementos gráficos; los textos principales no dependen de Glacier sobre Ice. No se usa solo el color para indicar estado de botón o ruta.

## Movimiento

La entrada usa máscaras tipográficas de 700 ms, retrato con desplazamiento de 8 px y pequeños ajustes de 3 px en introducción/acciones. Nombre, áreas y CTA mantienen opacidad 1 y siguen interactivos desde el render. El retrato no espera un clip de entrada para ser visible. No hay loader artificial.

Motion solo se carga con puntero fino y movimiento habilitado. Cada efecto observa su elemento: parallax máximo de 16 px y máscara local de la transición, dentro del flujo. El CTA magnético se limita a 6 px, comprueba tipo de puntero y preferencia, y vuelve a cero al salir o perder foco.

Con movimiento reducido se eliminan animaciones/transiciones y parallax; Selected Work se presenta estático con contraste correcto. En táctil tampoco se montan los efectos de cursor o scroll. El control de movimiento de escritorio permite desactivarlos manualmente. No se intercepta la rueda ni se calculan alturas globales para encadenar secciones.

## Límites

Se verifican teclado, foco, semántica, reflow, zoom visual y emulación táctil en Chromium. No se ejecutaron lectores de pantalla físicos ni pruebas con participantes. Firefox y WebKit no estaban instalados. Superar estas pruebas no implica declarar cumplimiento completo de WCAG.
