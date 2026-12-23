# Responsividad

Las 12 resoluciones se ejecutan sobre el build público en español e inglés. Cada prueba exige un solo H1, presentación profesional, CTA dentro de la primera pantalla, imágenes decodificadas, fuentes cargadas y ausencia de errores de consola/recursos y de overflow horizontal.

| Resolución | Composición                           | Evidencia ES / EN                                                                                     |
| ---------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 320×568    | Cuatro columnas, retrato compacto     | [ES](screenshots/final/320x568-es-viewport.png) · [EN](screenshots/final/320x568-en-viewport.png)     |
| 375×667    | Móvil compacto                        | [ES](screenshots/final/375x667-es-viewport.png) · [EN](screenshots/final/375x667-en-viewport.png)     |
| 390×844    | Retrato integrado en tres columnas    | [ES](screenshots/final/390x844-es-viewport.png) · [EN](screenshots/final/390x844-en-viewport.png)     |
| 430×932    | Móvil amplio                          | [ES](screenshots/final/430x932-es-viewport.png) · [EN](screenshots/final/430x932-en-viewport.png)     |
| 844×390    | Texto/acciones y arte en dos columnas | [ES](screenshots/final/844x390-es-viewport.png) · [EN](screenshots/final/844x390-en-viewport.png)     |
| 768×1024   | Retícula de ocho columnas             | [ES](screenshots/final/768x1024-es-viewport.png) · [EN](screenshots/final/768x1024-en-viewport.png)   |
| 1024×768   | Tablet horizontal                     | [ES](screenshots/final/1024x768-es-viewport.png) · [EN](screenshots/final/1024x768-en-viewport.png)   |
| 1280×720   | Laptop con escala de poca altura      | [ES](screenshots/final/1280x720-es-viewport.png) · [EN](screenshots/final/1280x720-en-viewport.png)   |
| 1440×900   | Doce columnas                         | [ES](screenshots/final/1440x900-es-viewport.png) · [EN](screenshots/final/1440x900-en-viewport.png)   |
| 1920×1080  | Display acotado con clamp             | [ES](screenshots/final/1920x1080-es-viewport.png) · [EN](screenshots/final/1920x1080-en-viewport.png) |
| 2560×1440  | Márgenes editoriales                  | [ES](screenshots/final/2560x1440-es-viewport.png) · [EN](screenshots/final/2560x1440-en-viewport.png) |
| 3440×1440  | Anchura editorial máxima de 112rem    | [ES](screenshots/final/3440x1440-es-viewport.png) · [EN](screenshots/final/3440x1440-en-viewport.png) |

En 390, 768, 1440 y 1920 también se capturan regiones `-navbar.png`, `-transition.png`, `-kodetto.png` y `-autotaller.png`. Los menús se registran a 390 y 844 px. No se estira una composición desktop para obtener móvil.

En táctil se desactivan cursor, parallax y transformación de scroll. Kodetto solicita primero su captura móvil; escritorio se carga al elegirlo. El retrato usa AVIF/WebP con srcset y sizes; en ultrawide se limita el tamaño solicitado a su anchura visual.

Los textos y secciones conservan altura intrínseca. Las alturas de fotografía controlan su proporción, con variantes específicas para pantallas cortas. No se impone altura fija al documento ni se utiliza `overflow-x:hidden` global. El único bloqueo global temporal de scroll corresponde al diálogo modal.

Se prueba además ampliación de texto al 200% y page zoom 2× en Chromium mediante CDP. Esta última es ampliación visual de página, no el control de zoom de escritorio de todos los navegadores. La matriz de 320 px aporta la comprobación de reflow estrecho. No se atribuye cobertura a dispositivos físicos ni a motores no ejecutados.
