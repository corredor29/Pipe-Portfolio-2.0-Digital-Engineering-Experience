# Accesibilidad

La home conserva su H1 profesional. Selected Work tiene H2; cada artículo, H3 único y `aria-labelledby`. El directorio utiliza H1 de página, H2 para selección/archivo y H3 de producto. Los nombres largos no se truncan. La flecha y Ketto son decorativos y no añaden ruido al nombre accesible.

Las capturas informativas tienen alt localizado; sus botones anuncian ampliación y `aria-haspopup="dialog"`. El visor es un diálogo nativo: al abrir enfoca cerrar, bloquea scroll del documento, mantiene Tab/Shift+Tab en su único control y al cerrar con Escape devuelve foco al disparador. Se verifican también apertura y cierre mediante táctil. Las dimensiones reservan el espacio de los originales.

Diagramas construidos con listas, `dl` y texto, acompañados de explicación: dependencias reales de AutoTaller, capas del módulo de vuelos y recorrido React/API/agente. No son imágenes con texto inaccesible. Los fragmentos de código conservan texto seleccionable y permiten reflow en móvil.

Los enlaces a casos tienen nombre accesible con el proyecto. Repositorios con etiquetas frontend/backend cuando están documentadas, `target="_blank"` y `rel="noreferrer"`. Los filtros son botones con `aria-pressed`, grupo nombrado y contador `aria-live="polite"`. Todos los históricos permanecen recuperables mediante Todos. Los disclosures se operan con controles nativos.

Controles primarios de 44–56 px; foco de 3 px con separación de 5 px en enlaces, botones y summaries. No se exige hover para descubrir acciones. Se suprimen transiciones y movimientos de las composiciones con `prefers-reduced-motion`; la rotación semántica de la flecha existente se conserva.

Superficies claras con texto Ink/teal oscuro y oscuras con Paper/Ice Blue; cian y violeta se limitan a fondos oscuros. El caption de dependencias se corrigió a `#424354` sobre Paper después del primer ciclo. El contraste de texto HTML se calcula para los pares utilizados en `contrast.json`; el texto incrustado en capturas conserva su origen y puede ampliarse, sin afirmar que se haya certificado la accesibilidad del producto externo.

Carga diferida: un bloque ligero conserva el acceso por teclado a la selección y monta automáticamente la exposición al entrar en su sección. La navegación por casos sigue siendo enlaces reales. No se añadió scroll secuestrado ni contenido esencial condicionado a animaciones.

Alcance: Chromium con teclado y emulación táctil/movimiento reducido. No se declara auditoría con lector de pantalla físico, certificación WCAG ni pruebas en móviles físicos. Firefox/WebKit no están instalados según el inventario de fase 3.1.
