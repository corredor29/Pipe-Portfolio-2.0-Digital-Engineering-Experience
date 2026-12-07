# Lenguaje de movimiento

El gesto principal es revelar una impresión editorial. Las letras emergen desde máscaras de línea, el retrato se descubre de abajo hacia arriba y el contorno entra después para unir fotografía y texto. La información profesional y las acciones existen y son legibles desde el primer render; no esperan a que acabe la secuencia.

| Gesto         | Implementación                       | Límite                                  |
| ------------- | ------------------------------------ | --------------------------------------- |
| Identidad     | Opacidad breve de la navbar heredada | 350 ms, sin bloquear interacción        |
| Tipografía    | `translateY` dentro de máscara local | 800 ms, stagger de 120 ms               |
| Retrato       | `clip-path: inset()`                 | 900 ms, inicio a 180 ms                 |
| Contorno      | Opacidad coordinada                  | 500 ms, inicio a 500 ms                 |
| Parallax      | Motion `useScroll` del hero          | 0 a −16 px, solo puntero fino           |
| CTA magnético | `MagneticLink` reutilizado           | Acotado y desactivado en táctil/reduced |
| Navegación    | Subrayado y cambio cromático         | CSS, foco siempre visible               |
| Transición    | Máscara diagonal de Ink              | Progreso relativo a su propio bloque    |

La transformación hacia Selected Work comparte exactamente la máscara de fondo y la copia de texto de contraste. El texto semántico existe una sola vez; la capa visual duplicada tiene `aria-hidden`. El área de transición sigue formando parte del documento, sin pinning ni saltos de altura.

El observador de la transición no relaciona todas las secciones entre sí. No hay scroll hijacking, rueda interceptada, loaders artificiales, partículas ni timelines globales. La navegación completa limita sus lecturas de posición a un frame solicitado por eventos de scroll; limpia listeners y frames al desmontarse. Gestiona los enlaces de secciones cortas al final del documento sin forzar espacio vacío.

En pantallas táctiles y con `prefers-reduced-motion`, la transición adopta una composición Ink estática. Con movimiento reducido, las entradas y el parallax quedan desactivados y las transiciones CSS se eliminan. En escritorio también hay un control «Reducir movimiento». Los filtros de fotografía permanecen constantes: no cambian durante el desplazamiento.

No se incorporaron GSAP ni ScrollTrigger: Motion y CSS cubren las necesidades locales sin añadir dependencias.
