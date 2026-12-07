# Motion y navegación / Beyond Code 2.2

## Secuencia de entrada

| Capa                    | Inicio aproximado | Duración           | Propósito                                              |
| ----------------------- | ----------------- | ------------------ | ------------------------------------------------------ |
| Identidad de navegación | 0s                | 0,35s              | Situar la marca sin una pantalla de carga              |
| Primera palabra         | 0,12s             | 0,8s; 1,05s en A.2 | Revelar la escala mediante una máscara local           |
| Segunda palabra         | 0,26s             | 0,8s; 1,05s en A.2 | Construir el título en dos tiempos                     |
| Fotografía              | 0,25s             | 1s                 | Integrar la silueta progresivamente en la letra        |
| Contorno frontal        | 0,5s              | 0,5s               | Hacer visible el segundo plano de tinta                |
| Perfil y CTA            | 0,85s             | 0,4s               | Cerrar la jerarquía con identidad profesional y acción |

La interfaz sigue siendo operable durante la entrada. No existe loader, bloqueo del body ni temporizador que impida leer o desplazar. Los tiempos pertenecen a transiciones de Motion; la marca y los enlaces existen desde el primer render.

## Interacciones

A.1 cambia únicamente el contraste CSS del retrato; ambos estados permanecen monocromáticos. A.2 aplica un desplazamiento vertical máximo de 24px al retrato en función del progreso de su propio hero, con `useScroll`/`useTransform`. El botón de pausa devuelve el retrato a su posición base. A.3 permite alinear la inclinación y el registro del plano fotográfico y tipográfico.

El CTA responde al puntero fino mediante dos MotionValues y springs. El objetivo de desplazamiento está limitado a ±6px. No se activa con toque ni con movimiento reducido. Las flechas tienen una respuesta corta al hover, mientras el nombre de la acción sigue visible sin hover.

La transición a Selected Work revela opacidad y desplaza 12px el título; el rótulo de continuidad se desplaza 24px. No se mueven las secciones de layout ni se fijan pantallas al scroll. El borde escalonado es una forma CSS estática. No hay animaciones en bucle ni partículas.

## Movimiento reducido

Los reveals iniciales se omiten, el parallax y el efecto magnético se anulan y CSS elimina transiciones. El contenido y las acciones conservan el mismo orden. El botón de movimiento en A.2 explica que la preferencia reducida está activa. El cambio de contraste, alineación o vista del producto sigue funcionando de forma inmediata.

## Navegación y limpieza

La sección activa se detecta con IntersectionObserver sobre una franja horizontal en píxeles, debajo de la navbar. Se reconstruye al cambiar el viewport y se desconecta al desmontar. El único listener propio de viewport es resize para esa detección; no calcula posiciones de secciones ni controla el scroll. Motion se encarga de limpiar su observación del hero.

El menú usa un dialog modal nativo y un ciclo explícito de Tab/Shift+Tab entre controles. Escape cierra y devuelve el foco al disparador. El fondo queda inerte y su scroll se bloquea solo mientras el menú está abierto; se restaura al cerrarlo. Sus enlaces son anchors nativos a secciones enfocables. No se secuestra el desplazamiento de la página.

La versión inglesa cambia textos y nombres accesibles, conserva preferencia al recargar y no altera el idioma persistido del portafolio de producción.
