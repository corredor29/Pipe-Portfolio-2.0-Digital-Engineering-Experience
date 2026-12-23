# Responsividad

La matriz automatizada comprueba el ancho real del documento en hero, transición, Kodetto, AutoTaller, índice y contacto. También exige que las dos acciones del hero terminen dentro de la primera pantalla. No se usa `overflow-x: hidden` como solución al desbordamiento.

| Tamaño    | Composición                           | Captura                                                      |
| --------- | ------------------------------------- | ------------------------------------------------------------ |
| 320×568   | 4 columnas, fotografía compacta       | [Primera pantalla](screenshots/final/320x568-viewport.png)   |
| 375×667   | 4 columnas, fotografía compacta       | [Primera pantalla](screenshots/final/375x667-viewport.png)   |
| 390×844   | 4 columnas, retrato lateral integrado | [Primera pantalla](screenshots/final/390x844-viewport.png)   |
| 430×932   | Móvil amplio                          | [Primera pantalla](screenshots/final/430x932-viewport.png)   |
| 844×390   | Texto/acciones frente a pieza gráfica | [Primera pantalla](screenshots/final/844x390-viewport.png)   |
| 768×1024  | 8 columnas, menú editorial            | [Primera pantalla](screenshots/final/768x1024-viewport.png)  |
| 1024×768  | 8 columnas                            | [Primera pantalla](screenshots/final/1024x768-viewport.png)  |
| 1280×720  | 12 columnas, escala de poca altura    | [Primera pantalla](screenshots/final/1280x720-viewport.png)  |
| 1440×900  | 12 columnas                           | [Primera pantalla](screenshots/final/1440x900-viewport.png)  |
| 1920×1080 | Display limitado por clamp            | [Primera pantalla](screenshots/final/1920x1080-viewport.png) |
| 2560×1440 | Márgenes editoriales ampliados        | [Primera pantalla](screenshots/final/2560x1440-viewport.png) |

En 390, 768, 1440 y 1920 hay capturas independientes `-transition.png`, `-kodetto.png` y `-autotaller.png`. Las capturas de sección incluyen su contenido completo, aunque exceda el alto de una pantalla.

Se descartaron las capturas completas como evidencia final: Chromium omitía la capa filtrada del retrato al capturar más allá del viewport, incluso con el recurso decodificado y sin máscara de entrada. Las capturas normales muestran el retrato correctamente y se verificaron visualmente. Se conserva la investigación en `screenshots/cycle-3/tablet-return*.png` y `tablet-compositor-full.png`; esos archivos son evidencia del capturador, no una propuesta alternativa.

La introducción precede al arte y conserva nombre, Full Stack Developer y áreas profesionales. Los CTA permanecen juntos. El texto puede crecer y el documento continúa en flujo normal; la prueba de primera pantalla corresponde a estos tamaños y a las traducciones verificadas, no a cualquier ajuste arbitrario de zoom o fuente del sistema.

En móvil se solicita la captura móvil de Kodetto y no se monta la vista secundaria de escritorio. La imagen de escritorio se carga si la persona la elige. Los botones de vista mantienen al menos 44 px. El menú ocupa la pantalla, permite desplazamiento interno en horizontal y conserva cierre, enlaces, idioma y CV.

La validación táctil usa emulación Chromium. No sustituye una prueba en dispositivos físicos iOS/Android ni una auditoría manual con lector de pantalla. Los focos, Escape y ciclo de Tab sí se prueban con eventos de teclado reales del navegador.
