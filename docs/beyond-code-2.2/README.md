# Beyond Code / Fase 2.2

La dirección **A · Beyond Code está aprobada por Felipe**. Se construyeron tres evoluciones funcionales dentro del Design Lab. Ninguna variante se trasladó a producción.

## Evaluar las variantes

El servidor local de desarrollo utiliza el puerto 5174:

- [A.1 · Editorial Signature](http://127.0.0.1:5174/design-lab?concept=a1)
- [A.2 · Cinematic Editorial](http://127.0.0.1:5174/design-lab?concept=a2)
- [A.3 · Experimental Signature](http://127.0.0.1:5174/design-lab?concept=a3)

Si el servidor se detiene: `npm run dev -- --host 127.0.0.1 --port 5174`. La ruta sin parámetros abre A.1. Los conceptos de 2.1 siguen disponibles mediante `?concept=a`, `?concept=b` y `?concept=c`, como archivo.

## Evolución respecto a la propuesta inicial

| Before                               | After                                                                         | Why                                                                           |
| ------------------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Título a un lado y retrato al otro   | Letra sólida detrás del retrato y contorno delante del torso                  | La imagen y el nombre del concepto forman una pieza con planos de profundidad |
| Azul uniforme                        | Ice Blue con grano SVG estático y superficies Ink/Steel/Paper                 | Aporta carácter editorial sin luces, partículas ni un degradado añadido       |
| Perfil y CTA secundarios separados   | Nombre, especialidad, narrativa y CTA cierran la misma retícula               | La dirección artística convive con la información necesaria para contratar    |
| Navbar de enlaces convencionales     | Marca Pipe, identificador profesional, indicador activo y hoja móvil de autor | La navegación participa de la identidad y conserva teclado, idioma y CV       |
| Corte brusco a un bloque de proyecto | Pieza escalonada Ink, continuidad tipográfica y flecha acodada propia         | Conecta ambos planos en el flujo normal del documento                         |
| Logo como pieza principal de Kodetto | Capturas originales de escritorio/móvil, descripción, tecnologías y rol       | El proyecto se explica como producto, sin inventar pantallas                  |
| Presentación estática                | Entrada por máscaras, revelado del retrato y microinteracciones útiles        | Motion refuerza la jerarquía sin bloquear el visitante                        |

## Comparación argumentada

| Criterio                   | A.1 · Editorial Signature                                                         | A.2 · Cinematic Editorial                                                            | A.3 · Experimental Signature                                                                   |
| -------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Composición                | Retrato recortado entre dos planos de letra; retícula más limpia                  | Plano fotográfico Steel inclinado, contornos claros y sombra de registro             | Plano Paper angular, Beyond desplazado y Code de mayor proporción                              |
| Relación con la fotografía | La silueta interrumpe la tinta; el contorno reconstruye la palabra                | El retrato y el encuadre crean una escena más inmersiva                              | La foto actúa como un fragmento editorial dentro de una composición desalineada                |
| Tipografía                 | Escala monumental y ajustes de pares Y/N                                          | Máscara secuenciada y doble nivel sólido/contorno                                    | Cambio de proporción entre palabras, inclinación y registro desplazado                         |
| Interacción propia         | Contraste suave/intenso, siempre monocromático                                    | Parallax local máximo de 24px; control para pausarlo                                 | Alinear/liberar la composición como comparación explícita                                      |
| Fuerza                     | Mejor equilibrio entre marca personal, retrato y lectura profesional              | Mayor sensación de profundidad y secuencia temporal                                  | Mayor ruptura gráfica y carácter de publicación experimental                                   |
| Riesgo                     | Puede perder intensidad si se reduce excesivamente la escala al refinar contenido | Los contornos cruzan más la foto; hay que cuidar reconocimiento facial y legibilidad | La tensión gráfica exige más esfuerzo de lectura y no debería extenderse a todas las secciones |
| Mejor contexto             | Dirección principal de un portafolio de autor con perfil profesional claro        | Apertura de una experiencia más audiovisual                                          | Dirección para una marca personal más expresiva y menos neutral                                |

Mi recomendación es **usar A.1 como candidata principal para la siguiente revisión**: integra los elementos antes separados y mantiene la lectura más clara. A.2 es una alternativa si priorizas inmersión; A.3, si prefieres una firma editorial más arriesgada. Esta valoración es criterio de dirección de arte, no una prueba de preferencia con usuarios, y no selecciona una variante por ti.

## Sistema gráfico y navegación

La paleta local contiene Ice Blue #BCDFFE, Ink #0B0D10, Steel #18232D, Paper #EFF2F5 y Glacier #779BB5. Glacier se reserva a planos y reglas; el texto informativo usa combinaciones de mayor contraste. La retícula es de 12 columnas sobre 1088px, 8 entre 673 y 1088px y 4 hasta 672px. Se comprueba también el cambio de horizonte en landscape de poca altura y un ancho de lectura limitado en ultrawide.

Space Grotesk conserva el carácter de la familia Beyond Code. El kerning se ajusta en pares concretos; las palabras y los contornos comparten geometría para superponer planos. La foto utiliza exactamente el recurso original: no hay generación de imagen ni alteración facial. El tratamiento es CSS monocromático, contraste y encuadre. El registro impreso y la flecha proceden de una construcción angular ligada a la marca Pipe.

La navbar incluye nombre, Full Stack, Proyectos, Sobre mí, Contacto, ES/EN y descarga de CV. Cambia de superficie según la sección activa. En móvil, el contenido pasa a una hoja modal con controles grandes, Tab/Shift+Tab contenidos, Escape, devolución de foco y desplazamiento propio si la altura es reducida. Se conserva el enlace de salto como primer objetivo de teclado.

El idioma del laboratorio es independiente del sitio público: persiste en `pipe-art-language` y declara `lang` en su contenedor. Cambian navegación, perfil, controles, proyecto y contacto. La marca Beyond Code y los nombres de las variantes se conservan.

## Kodetto.Ai

La presentación muestra dos capturas originales encontradas en el proyecto local, identificadas como sitio público en versión de desarrollo. Los frames recortan mediante CSS su primer bloque: no se presentan cifras, clientes o testimonios de demostración del resto de la imagen como resultados verificados. El selector permite inspeccionar móvil y escritorio; no reconstruye interfaces ficticias. Ketto aparece en las propias capturas oficiales, explicando la identidad del producto sin convertirse en un adorno separado.

La participación figura como **Desarrollador Full Stack y CTO**, confirmada directamente por Felipe durante esta fase. No se atribuye autoría individual de pantallas específicas. React, TypeScript, Tailwind y Vite están verificados en package.json del proyecto Kodetto. La ficha enlazada es la existente; sigue identificada como caso de estudio en preparación.

## Alcance técnico y dependencias

No se añadió, actualizó ni eliminó ninguna dependencia npm. Se usa Motion existente; GSAP y ScrollTrigger no eran necesarios. Se reutilizan las fuentes variables locales de 2.1 y sus licencias. Solo se copiaron dos capturas WebP del proyecto Kodetto, conservando sus originales.

Todo el desarrollo vive en `src/pages/design-lab/evolution/`. La página del laboratorio selecciona estas variantes o el archivo 2.1. Se preservan la arquitectura Feature-Based, los componentes de producción y sus datos. El router continúa condicionado a `import.meta.env.DEV`: no hay variante publicada ni entrada al sitemap.

```text
src/pages/design-lab/
├── DesignLabPage.tsx           # Selector de fase actual o archivo
├── LegacyDesignLabPage.tsx     # Propuestas 2.1 conservadas
└── evolution/
    ├── BeyondCodeLab.tsx
    ├── AuthorNav.tsx
    ├── BeyondHero.tsx
    ├── SelectedWork.tsx
    ├── MagneticLink.tsx
    ├── PipeArrow.tsx
    ├── content.ts
    ├── beyond-code.css
    └── assets/
        ├── kodetto-desktop.webp
        └── kodetto-mobile.webp
```

## Evidencias y continuidad

- [Galería de las capturas reales](screenshots.md)
- [Secuencia de movimiento y comportamiento accesible](motion.md)
- [Resultados reales de validación](validation.md)
- [Procedencia de recursos](resources.json)
- [Plan inicial de dirección](art-direction.md)

Antes de producción queda decidir la variante, refinar con Felipe el tono final y desarrollar el caso de Kodetto con más evidencia. Las imágenes actuales son capturas de desarrollo del sitio público; no reemplazan una documentación completa de los módulos autenticados. La dirección elegida continúa siendo Beyond Code y la elección entre A.1/A.2/A.3 permanece abierta.
