# Beyond Code / Dirección 2.2

Dirección A aprobada explícitamente por Felipe. Se exploran tres evoluciones emparentadas, sin llevar ninguna a producción. Se conserva el laboratorio 2.1 como archivo consultable.

A.1 Editorial Signature: retícula rigurosa y dos planos de tipografía — sólido detrás del retrato y contorno delante del torso. La descripción y el CTA comparten la línea de cierre de la pieza. La fotografía deja de ser una columna vecina.

A.2 Cinematic Editorial: la misma identidad entra en un encuadre oscuro dentro de la superficie ice. Las máscaras, la luz cromática de la foto monocroma y un desplazamiento de hasta 24px establecen profundidad. No se anima el flujo del documento. El movimiento puede pausarse.

A.3 Experimental Signature: se explora registro editorial desalineado, fotografía con corte angular y líneas de texto desplazadas. Un control permite comparar el estado libre con el alineado. No se deforma el retrato ni se modifica la anatomía.

La retícula cambia de 12 columnas a 8 y 4. Ink, Ice Blue, Steel, Paper y Glacier son tokens locales. Glacier sirve para separadores/superficies, no para texto pequeño de bajo contraste. La textura es grano SVG estático de baja opacidad; no hay partículas o luces. Una flecha acodada propia actúa como motivo de dirección desde CTA hasta Selected Work.

La transición se construye como una pieza tipográfica oscura con borde escalonado, dentro del flujo normal. Motion controla opacidad, máscaras, desplazamientos locales y un parallax de corto recorrido. No se añade GSAP, ScrollTrigger ni ninguna dependencia.

El sitio público de Kodetto tiene capturas originales de escritorio y móvil. Se mostrarán encuadres de su primer bloque para evitar trasladar cifras/testimonios de demostración como hechos empresariales. React, TypeScript, Tailwind y Vite están verificados en package.json del proyecto local. Felipe confirma su participación como Desarrollador Full Stack y CTO; no se asigna autoría de pantallas particulares.

La navbar incluye nombre y especialidad, proyectos, sobre mí, contacto, ES/EN y CV. En móvil se usa una hoja editorial modal, con foco contenido y cierre mediante Escape. Los controles están disponibles desde el principio: la entrada no bloquea scroll ni activa un loader.
