# Matriz responsive

La suite `tests/e2e/exhibition.spec.ts` recorre home y directorio en español e inglés en las doce resoluciones de fase 3.1:

| Grupo               | Resoluciones                       |
| ------------------- | ---------------------------------- |
| Móviles             | 320×568, 375×667, 390×844, 430×932 |
| Horizontal          | 844×390                            |
| Tablet              | 768×1024, 1024×768                 |
| Laptop y escritorio | 1280×720, 1440×900, 1920×1080      |
| Ultrawide           | 2560×1440, 3440×1440               |

Por combinación se verifica orden de cinco productos, un H1, jerarquía, destinos, imágenes decodificables, seis históricos, `html.lang`, ausencia de errores y overflow. Se generan siete PNG: hero, cada uno de los cinco productos y directorio. Total previsto de la matriz: 168 capturas, sin contar revisiones y regresión.

Nombres: `screenshots/final/{ancho}x{alto}-{es|en}-{hero|slug|directory}.png`. Las capturas de artículo ocultan únicamente la navbar fija mediante la opción `style` de Playwright para que no atraviese una imagen larga; no alteran distribución ni contenido. Hero, directorio y capturas de regresión conservan la navbar visible. Las imágenes de artículo son más altas que el viewport cuando el contenido lo requiere: no se recorta el proyecto para simular que cabe en una pantalla.

La composición cambia a una columna hasta 672 px y reduce separaciones hasta 1088 px. El gutter compartido limita el ancho útil a 112 rem en ultrawide. AutoTaller utiliza un salto editorial explícito; SmartInventory ajusta su título en móvil. El código permite saltos de línea dentro de identificadores para evitar scroll horizontal en 320 px. El texto original sigue disponible al copiar.

Las capturas fuerzan la descarga y decodificación de imágenes para documentar la composición completa. Esa condición no representa la carga inicial real: el benchmark de rendimiento conserva el lazy loading. La suite anterior sigue comprobando zoom visual CDP y ampliación de texto al 200%; no equivale a una prueba de todos los motores o dispositivos físicos.
