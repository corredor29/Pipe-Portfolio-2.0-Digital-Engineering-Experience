# Diseño final

El sitio reúne la portada "Beyond Code", el recorrido 3D de Kodetto por capas y
veinte proyectos, cada uno con la paleta y la letra de su propio código.

- Decisiones: [documento de diseño](../superpowers/specs/2026-12-23-portafolio-final-design.md)
- Orden de trabajo: [plan](../superpowers/plans/2026-12-23-portafolio-final.md)

## Dónde está cada cosa

| Pieza                                 | Archivo                                       |
| ------------------------------------- | --------------------------------------------- |
| Datos de los veinte proyectos (ES/EN) | `src/features/projects/data/projects.data.ts` |
| Apartados y proyectos pequeños        | `src/features/projects/worlds/`               |
| Página de proyecto e índice           | `src/features/projects/components/`           |
| Portada, recorrido 3D y demo          | `src/features/home/stage/`                    |
| Pila de tecnologías                   | `src/shared/components/tech/`                 |
| Modo sin movimiento                   | `src/shared/motion/MotionMode.tsx`            |
| Precarga de la portada                | `scripts/preload-home.ts`                     |

Para añadir un proyecto: sus datos en `projects.data.ts`, sus capturas en
`src/assets/projects/shots`, su paleta en `worlds.css` o `minis.css` y su color en
`project-index.css`. El índice, su página y el sitemap salen de los datos.

## Reglas

- De Kodetto solo se publica lo que ya es público en kodetto.com. Una prueba busca
  rutas, código y capturas internas.
- Las capturas no muestran datos de personas reales.
- Con movimiento reducido, sin WebGL o si falla la escena, se ven las capas en 2D
  con el mismo texto.

## Velocidad

`npm run build && npm run preview` y, en otra terminal,
`node scripts/final-performance.mjs [desktop|mobile]`. Falla si la imagen principal
tarda más de 2500 ms, si el contenido salta más de 0,1 o si el JavaScript inicial
pasa de 170 KB sin contar la escena 3D.

Medición local del 23 de diciembre de 2026, en Chromium sin tarjeta gráfica:

| Perfil                                | Imagen principal                           | Saltos | JavaScript |
| ------------------------------------- | ------------------------------------------ | ------ | ---------- |
| Computador, sin límite                | 688–1988 ms (la primera carga es la lenta) | 0,0037 | 163 KB     |
| Teléfono, CPU 4× más lenta y 1,6 Mb/s | 1916 ms                                    | 0,0016 | 163 KB     |

## Sin comprobar

La fluidez del 3D en un teléfono y un computador reales, y arrastrar la pila con el
dedo.
