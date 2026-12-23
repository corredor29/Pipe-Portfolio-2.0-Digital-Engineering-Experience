# Validación real

Comprobaciones locales de la fase 3.1, el 7 de diciembre de 2026. Producción significa el build público servido localmente, sin despliegue.

## Calidad

`npm run check` pasó con exit 0: Prettier, ESLint sin advertencias, Vitest con cobertura, TypeScript estricto, build Vite y sitemap. Las compilaciones posteriores de los refinamientos visuales también pasaron TypeScript y build.

Vitest: **22 pruebas correctas en 4 archivos**. Se conservaron las pruebas existentes, adaptando el nombre accesible del nuevo H1 y la interacción del selector ES/EN. Las aserciones de navegación, foco, idioma, contenido, formulario y fallos permanecen.

Cobertura global observada: **43.85% statements, 39.09% branches, 47.42% functions y 43.56% lines**. No se afirma cobertura completa. La animación y las interacciones visuales se verifican principalmente en navegador.

## Producción / bundle compilado

`npm run test:e2e`: **34 pruebas correctas**, exit 0, Chromium, 3 workers. Incluye las 16 existentes y 18 nuevas. Se repitió sobre el build final, incluyendo el último ajuste de movimiento reducido.

Cobertura de comportamiento:

- Doce resoluciones, incluidas 844×390 y 3440×1440, en ES y EN; sin overflow y con ambos CTA dentro de la primera pantalla.
- H1 único y significativo, identidad profesional visible y acciones con opacidad 1.
- Destinos reales de navbar, superficies contextuales, acceso al preview y casos existentes.
- Modal abierto por teclado, foco inicial explícito, ciclo de Tab, Escape, restitución de foco y cierre al navegar.
- Scroll del fondo bloqueado solo durante el modal y posición restaurada, también en horizontal; cierre visible al desplazar el listado.
- Idioma persistente, html.lang, descripción y título activos únicos, alt EN y descarga real del CV.
- Movimiento reducido, conservación de flechas estáticas, ausencia de efectos de scroll/cursor en táctil y carga adaptativa de capturas.
- Ampliación de texto 200%, page zoom CDP 2× y foco de navegación.
- Rutas directas, foco al entrar, metadatos, 404 de proyectos y laboratorio excluido de producción.
- Errores de consola, excepciones y respuestas fallidas registrados durante la matriz.

Las primeras ejecuciones detectaron el foco nativo de apertura, un metadato de descripción duplicado y selectores de pruebas que intentaban abrir el menú en escritorio. Se corrigieron las causas: foco explícito, metadatos bajo SEO y uso del control visible correspondiente. La inspección adicional detectó también un título estático duplicado; se retiró de index.html y se exige un único título activo.

El ajuste de movimiento reducido se limitó a los elementos que se desplazan, para no borrar la rotación estática de las flechas o el marco fotográfico.

## Design Lab

`npm run test:design-lab`: **68 pruebas correctas**, exit 0, tras las extracciones compartidas. Las capturas históricas generadas por esa suite se conservan desde el punto de restauración, separadas de las nuevas evidencias de fase 3.1.

Las variantes A/B/C, A.1/A.2/A.3 y Final se conservan en sus rutas de desarrollo. Producción no importa `pages/design-lab` ni habilita esa ruta. La comprobación de integración verifica el regreso del laboratorio a Home sin cambiar su fuente y color.

## Motores disponibles

[Inventario real](browser-availability.json): Chromium ejecutado; **Firefox y WebKit no instalados** en este entorno. No se descargaron motores ni se declaran pruebas en ellos. Tampoco se probaron lectores de pantalla físicos o móviles reales. La ampliación CDP es zoom visual de página; no equivale a probar todos los controles de zoom de navegadores de escritorio.

## Evidencia y rendimiento

Las capturas finales, baselines y tres ciclos están en `screenshots/`, con mapa en [responsive.md](responsive.md). La comparación del PNG y AVIF es una captura real del navegador, sin composición generada.

[performance.md](performance.md) explica las mediciones comparables, identificación del elemento LCP, bytes, carga repetida detectada y correcciones. El LCP móvil mediano final es 2188 ms y CLS observado 0. No se inventan Lighthouse ni INP: no hay CLI Lighthouse instalada ni datos de usuarios reales.

## Integridad y pendientes

Rama `redesign/portfolio-v2`, restauración local `e444758`. `main` permanece en `3f3b5077960afea2af2017ef488688e99951a6e0`. No se hizo push, merge ni despliegue. `.env.local` y respaldos no se incluyeron en el commit de restauración.

Pendientes de alcance: galería definitiva en fase 3.2, casos completos con evidencia autorizada, rediseños posteriores de secciones profesionales y pruebas en motores/dispositivos/tecnologías de asistencia no disponibles. El ideal móvil inferior a 2 s y el INP de campo siguen sin declararse alcanzados.
