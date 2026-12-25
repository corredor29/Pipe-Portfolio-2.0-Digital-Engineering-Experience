# Sigue tu clic: diseño

Estado: **pendiente de aprobación de Felipe**. Prototipo desechable: `D:\Documentos\pipe-prototipo-mundo` (puerto 5181).

## 1. Para qué

Que quien entre diga "wow" y que quien programa compruebe que Felipe sabe .NET. Felipe pidió unir tres ideas: proyectos que se juegan, un mundo 3D y C# real en la página.

## 2. La idea

El visitante es un clic. El erizo lo lleva por una tubería que atraviesa la página. Cada proyecto es una estación donde se juega, y la respuesta la da C# compilado para el navegador.

- **Se avanza con el scroll normal.** No hay que aprender controles y siempre se puede saltar a los proyectos.
- **Tres niveles de lectura:** jugar (cualquiera), leer el resultado (reclutador), abrir "Ver el C#" y ejecutar las pruebas (quien programa).

## 3. Recorrido

| Tramo          | Qué pasa                                                            | Altura aproximada |
| -------------- | ------------------------------------------------------------------- | ----------------- |
| Portada        | La actual, sin cambios. El erizo salta del hombro a la tubería.     | 1 pantalla        |
| Kodetto        | La demo actual, más corta.                                          | 5 pantallas       |
| SmartInventory | Compras portátiles hasta agotarlos. El C# decide.                   | 2 pantallas       |
| PingPongPage   | Juegas un punto y sube el marcador.                                 | 2 pantallas       |
| NexusOdonto    | Pides cita con un odontólogo ocupado y la agenda asigna otro.       | 2 pantallas       |
| Los demás      | Secciones actuales, con sus colores y su letra. Luego los pequeños. | Como hoy          |
| Contacto       | La tubería termina en el formulario.                                | 1 pantalla        |

## 4. Reglas

- **C# de verdad:** se compila el archivo del repositorio, sin reescribirlo. Donde el proyecto no sea C#, no se finge: PingPongPage juega en JavaScript y no muestra "Ver el C#".
- **Nada inventado:** si una regla no cubre un caso, no se dice que lo cubre.
- **Kodetto:** sigue sin mostrar código, rutas ni tablas.
- **.NET bajo demanda:** se descarga con la primera compra. Medido: 1,37 MB comprimidos.
- **Sin movimiento o sin 3D:** cada estación funciona como una sección normal con el mismo juego en 2D.
- **Límites actuales:** 166 KB de JavaScript inicial y LCP de 1,9 s en teléfono simulado. No deben empeorar.

## 5. Caminos considerados

- **Mundo 3D libre:** el más vistoso; se descarta porque un reclutador con prisa tardaría en llegar al trabajo.
- **Solo juegos en las secciones actuales:** más barato; se descarta porque no une la página.
- **Tubería guiada por el scroll (elegido):** da el mundo y los juegos sin exigir aprender nada.

## 6. Etapas

1. C# en la compilación del sitio, con su prueba y su peso vigilado.
2. Tubería y erizo compartidos con la escena actual, y Kodetto más corto.
3. Estación de SmartInventory.
4. Estación de PingPongPage.
5. Estación de NexusOdonto.
6. Versión sin movimiento, inglés, teclado, velocidad y revisión final.

Cada etapa se puede publicar sola.

## 7. Por resolver

- La regla de asignación de NexusOdonto hay que leerla en su repositorio para confirmar que se puede compilar sola.
- Netlify no trae .NET: el resultado compilado se guarda en el repositorio y una prueba avisa si queda viejo.
- La venta de SmartInventory no protege el stock ante dos compras simultáneas. El juego vende una tras otra y no afirma lo contrario.
