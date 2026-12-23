# Pipe — Beyond Code / Exploración 2.1

Pregunta de diseño: ¿qué debe recordar primero un visitante: a Felipe, su forma de pensar o su trabajo?

A responde «la persona». Fondo azul claro, Space Grotesk monumental, retrato recortado en el mismo plano tipográfico y lectura editorial: identidad → declaración → trabajo. Retrato alternable entre monocromo y color. En móvil el titular se separa del retrato y la nota personal forma una columna lateral.

B responde «el pensamiento». Fondo negro, Space Grotesk y JetBrains Mono, geometría ortogonal de conexiones y cuatro disciplinas explorables: intención → modelo interactivo → proyecto. El diagrama es conceptual, no representa una arquitectura verificada de Kodetto ni métricas. En móvil la tipografía precede al diagrama y sus controles siguen siendo botones táctiles.

C responde «el trabajo». Blanco neutro, Manrope, banda lateral oscura y escenario de proyectos asimétrico. Entrada por obra seleccionada con selector de tres proyectos reales y fotografía personal como firma. La jerarquía cambia al pasar de un estudio editorial en escritorio a una secuencia de cartel / imagen / índice en móvil.

Paleta base común: negro #0B0D10, azul acero #18232D, azul claro #BCDFFE, blanco #EFF2F5 y gris #9AA3AD. La marca real violeta de Kodetto vive dentro de su proyecto, sin reemplazar la identidad Pipe. La constancia de paleta facilita comparar composiciones; la dominancia cambia radicalmente entre propuestas.

No se usarán estadísticas, clientes, resultados o roles de proyectos no verificados. Se localizó material de marca original de Kodetto en el proyecto local y se usará como imagen de marca, sin reconstruir dashboards ni mostrar datos de las capturas internas.

Plano resumido:

```text
A  [Pipe / navegación]       B  [Pipe / índice técnico]     C  [rail | Pipe / contacto]
   [BEYOND + retrato]           [declaración | diagrama]       [titular | firma personal]
   [CODE + nota personal]       [disciplina seleccionada]     [índice | película proyecto]
   [banda / proyecto]           [conexión / proyecto]          [colofón editorial]
```

Revisión previa: se descartó una misma composición de titular izquierdo e imagen derecha para las tres; C comienza por proyectos y B requiere explorar un sistema. El contraste A/B/C no se limita a colores o tamaños. El espacio libre se reserva a jerarquía tipográfica, respiración del retrato o encuadre del trabajo. No habrá animaciones de espera ni control de scroll.

Fuentes locales variables descargadas de google/fonts, con sus licencias OFL conservadas. Solo se cargan dentro del laboratorio de desarrollo. No hay dependencias nuevas.
