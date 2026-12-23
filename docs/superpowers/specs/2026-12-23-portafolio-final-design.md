# Portafolio final: llevar el prototipo al sitio real

Fecha: 2026-12-23. Estado: **aprobado por Felipe el 2026-12-23**, incluida la tabla de la sección 7.

Origen: prototipo `D:\Documentos\pipe-prototipo-capas` (`npm run dev`, http://127.0.0.1:5180/).
Destino: este repositorio, rama `redesign/portfolio-v2`.

## 1. Para qué

Que contraten a Felipe como desarrollador full stack con énfasis en C# y .NET. Tres públicos:

- **Cualquier persona:** dice "wow" en los primeros segundos.
- **Quien recluta:** en 30 segundos sabe quién es, qué hace, que está disponible y cómo escribirle.
- **Quien programa:** encuentra proyectos reales, con pantallas reales y código que puede abrir.

## 2. Objetivos y límites

**Se busca**

- Que el sitio real se vea y se comporte como el prototipo aprobado.
- Conservar lo que el sitio real ya hace bien: español e inglés, direcciones propias, formulario, SEO, accesibilidad y pruebas.
- Que cargue rápido en un celular modesto.

**No entra en este trabajo**

- Publicar en internet, unir la rama a `main` o hacer push. Cada cosa necesita una autorización aparte.
- Un panel para editar contenido, un blog o un backend propio.
- Cambios en los repositorios de los proyectos mostrados.

**Sería un fracaso si**

- Se ve genérico, "hecho por IA", saturado o amontonado.
- El efecto 3D retrasa el nombre, el CV o el contacto.
- Aparece un dato inventado sobre Felipe o información privada de Kodetto.

## 3. Situación actual

|                    | Sitio real                                        | Prototipo                                  |
| ------------------ | ------------------------------------------------- | ------------------------------------------ |
| Código             | TypeScript estricto, por features                 | JavaScript, un solo componente principal   |
| Idiomas            | Español e inglés                                  | Solo español                               |
| Páginas            | Inicio, proyectos, detalle, sobre mí, contacto    | Una sola                                   |
| Proyectos          | 11                                                | 20: Kodetto, 8 grandes y 11 pequeños       |
| Contacto           | Formulario con Web3Forms                          | Enlace de correo                           |
| JavaScript (gzip)  | Unos 137 a 148 KB transferidos al inicio          | 103 KB, más 244 KB de la escena 3D, aparte |
| LCP en móvil lento | 2,2 s (`docs/phase-3.2/performance-summary.json`) | Sin medir                                  |

"Experiencia" y "Formación" muestran hoy "Información pendiente" en el sitio real.

La rama tiene cerca de 100 entradas sin commit y nunca se ha subido a GitHub: ese trabajo solo existe en este equipo. Antes de tocar nada hay que guardarlo (sección 10, etapa 0).

## 4. Formas de hacerlo

**A. Integrar el prototipo en el sitio real (propuesta).** La portada y los proyectos nuevos sustituyen al inicio actual. Se conservan las rutas, los idiomas, el formulario y las pruebas, y las demás páginas adoptan el estilo nuevo. Es más trabajo que publicar el prototipo, porque hay que pasar a TypeScript y traducir.

**B. Publicar el prototipo tal como está.** Es lo más rápido. Se pierden el inglés, las direcciones por proyecto, el formulario, el SEO y las pruebas. Mala señal para quien programa y abra el repositorio.

**C. Cambiar solo el inicio.** Menos trabajo que A. Repite el problema detectado al comparar los sitios: un inicio potente que lleva a páginas de otro estilo.

Se propone **A**. Aprobar este documento aprueba también esta elección.

## 5. Qué verá quien visite el sitio

### Inicio (`/`)

1. **Portada.** "BEYOND CODE" de lado a lado y la ilustración de Felipe con la mascota de Kodetto. A la izquierda, datos animados; a la derecha, la pila de tecnologías que se puede tocar. "Ver mi trabajo", CV y contacto, visibles sin esperar al 3D.
2. **Recorrido 3D.** El círculo crece y se pasa por las cuatro capas: interfaz, API, reglas y datos, con la demo "Aceptar cotización".
3. **Kodetto.Ai**, el apartado protagonista.
4. **Ocho proyectos grandes**, en este orden: Jarvis, SmartInventory, NexusOdonto, Zentra, AutoTaller, PingPongPage, El Rincón del Carmen y Gestor de vuelos. Cada uno con su paleta, su letra y sus pantallas.
5. **Más proyectos:** los once pequeños, uno a la vez.
6. **Contacto:** correo, formulario, CV y GitHub.

### Otras páginas

- **`/proyectos`:** índice sobrio de los 20 proyectos, con nombre, una frase y tecnologías. Cada uno lleva a su página.
- **`/proyectos/:slug`:** el mismo apartado del inicio con la paleta del proyecto, y debajo el texto que ya exista: problema, solución y arquitectura. Los campos vacíos no se muestran.
- **`/sobre-mi`:** presentación, tecnologías y recomendaciones con el estilo nuevo. "Experiencia" y "Formación" se ocultan mientras no haya contenido.
- **`/contacto`:** el formulario actual con el estilo nuevo.
- **Página no encontrada:** el estilo nuevo y un enlace al inicio.

Las direcciones actuales siguen funcionando. `/proyectos/task-manager-api` pasa a `/proyectos/reserva-de-salas` con una redirección, porque ese proyecto reserva salas y no gestiona tareas.

## 6. Kodetto: qué es público y qué no

Felipe no ha autorizado publicar el interior de Kodetto. **Por defecto queda fuera:**

- Las pantallas internas: propuesta, cotizador, prospectos, proyectos y finanzas, y la propuesta en el teléfono.
- Las rutas de la API, los nombres y reglas de las tablas y el fragmento de C#.
- El número de pruebas, el reparto de commits y las decisiones técnicas, hasta que las confirme (sección 11).

**Se mantiene** lo que `projects.data.ts` ya dice de Kodetto: el cargo "Desarrollador Full Stack y CTO", confirmado por Felipe (`docs/phase-3.2/project-evidence.md`), la lista de tecnologías y la frase general de arquitectura (React y TypeScript; C# y .NET con PostgreSQL).

**Qué se muestra en su lugar**

- **Apartado de Kodetto:** kodetto.com (portada y academia), la versión móvil y el enlace. El título y el tamaño no cambian.
- **Capas 3D y demo:** el mismo recorrido, explicado en lenguaje común ("la solicitud llega", "se revisa si venció", "se guarda una sola vez"). Sin rutas, tablas ni código. Se presenta como simulación.
- **Código dentro de las letras de la portada:** un fragmento de Jarvis, que es público y de Felipe.

El archivo `content.js` y las imágenes internas no se copian al repositorio real. Es público, así que quedarían publicados con el primer push.

Esto debilita algo el apartado de Kodetto. Si Felipe autoriza el interior, se añaden las pantallas sin cambiar el diseño.

**Privacidad de los demás proyectos:** solo capturas con datos inventados. En PingPongPage, los nombres y fotos de otros jugadores ya están sustituidos. La distribuidora se menciona sin nombre.

## 7. Qué texto manda en cada proyecto

- **Nombre, frase, papel de Felipe y dato destacado:** los del prototipo. Salen de la auditoría del código y de los commits de diciembre de 2026, y sustituyen a los textos más generales de `projects.data.ts`.
- **Problema, solución y arquitectura:** los de `projects.data.ts`, solo si coinciden con la auditoría. Lo que no se pueda comprobar no se muestra.
- **Reserva de salas:** se reescribe entero. El texto actual describe gestión de tareas y el código no hace eso.

**Papel que se le atribuirá a Felipe en los proyectos de equipo.** Aprobar el documento confirma esta tabla:

| Proyecto                          | Qué dirá                                                                  |
| --------------------------------- | ------------------------------------------------------------------------- |
| SmartInventory                    | En equipo. Casi todo el backend y el bot de Python                        |
| NexusOdonto                       | En equipo. Las citas, el odontograma y gran parte del bot                 |
| AutoTaller                        | Entre dos. Casi todo el dominio y el frontend                             |
| PingPongPage                      | En equipo. La transmisión en vivo, su chat y la administración del torneo |
| Gestor de vuelos                  | Entre tres. Pagos, facturas, equipaje y la lista de espera                |
| TicTacToe                         | El frontend y el inicio de sesión con Google                              |
| Liga BetPlay                      | Entre dos, sin detallar partes                                            |
| Copiloto 360, LuxTime y Colección | En equipo, sin detallar partes                                            |

## 8. Cómo se construye

- **Dónde va cada cosa:** la portada y el recorrido, en `src/features/home`; los apartados de proyectos, en `src/features/projects`. Todo en TypeScript estricto.
- **Una sola fuente de datos:** `projects.data.ts` pasa a tener los 20 proyectos en los dos idiomas. Inicio, índice y detalle leen de ahí.
- **Idiomas:** todos los textos nuevos se escriben en español y en inglés. Las capturas quedan en su idioma original.
- **Dependencias nuevas:** `three`, `@react-three/fiber`, `simple-icons` y las fuentes que se usen. Todas alojadas en el propio sitio.
- **3D:** se descarga después de mostrar la portada. No se descarga con movimiento reducido, sin WebGL o con ahorro de datos; en esos casos se ven las capas en 2D con el mismo contenido.
- **Estilos:** los colores de cada proyecto son variables propias de su apartado y no afectan al resto.
- **Limpieza:** los componentes del inicio anterior se retiran al final, cuando nada los use. Quedan en el historial de git. El Design Lab no se toca.

## 9. Cómo se sabe que está bien

- **Velocidad**, medida con el script actual y el perfil móvil lento: LCP de 2,5 s o menos, JavaScript inicial de 170 KB o menos sin contar la escena 3D y CLS de 0,1 o menos, también después de recorrer la página.
- **Tamaños:** sin desborde ni textos cortados en los diez anchos que ya prueba el proyecto, de 320 a 2560 px.
- **Accesibilidad:** todo se puede usar con teclado, contraste AA, un solo título principal por página y foco visible.
- **Comportamiento probado:** los tres resultados de la demo, las pestañas, los once proyectos pequeños, el cambio de idioma, el modo sin movimiento, la redirección y el formulario sin enviar mensajes reales.
- **Contenido:** los enlaces a GitHub abren y una prueba falla si aparece alguna ruta, tabla o imagen interna de Kodetto.
- **`npm run check` y `npm run test:e2e` pasan.** Las pruebas del diseño anterior se sustituyen por las del nuevo; no se borran para que pase la revisión.
- **En un teléfono y un computador reales:** Felipe confirma que va fluido. No se puede comprobar desde aquí.

## 10. Etapas

Cada etapa deja el sitio funcionando y termina con capturas para Felipe.

0. **Guardar lo que hay.** Un commit local con todos los cambios actuales, incluidas la carpeta `archive/` y las capturas de `docs/`. Sin push. Necesita un sí de Felipe aparte de este documento, y sin él no empieza la etapa 1.
1. **Base:** datos de los 20 proyectos en dos idiomas, fuentes, colores e imágenes.
2. **Portada y recorrido 3D**, con la versión sin movimiento.
3. **Proyectos:** Kodetto, los ocho grandes y los once pequeños.
4. **Las demás páginas** con el estilo nuevo.
5. **Revisión final:** velocidad, accesibilidad, pruebas y retirada del inicio anterior.

Publicar es una decisión posterior y separada.

## 11. Lo que solo Felipe puede responder

Aparte del commit de la etapa 0, nada de esto impide empezar. Si no hay respuesta, se aplica la opción por defecto.

| Pregunta                                                                                                                 | Por defecto                              |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| ¿Se puede decir cuántas pruebas tiene el backend, "quien más commits firma" y contar las decisiones técnicas de Kodetto? | No se dice                               |
| ¿Qué experiencia y formación se muestran?                                                                                | Las secciones se ocultan                 |
| ¿Las personas que recomiendan aceptan salir con foto?                                                                    | Nombre y texto, como hoy; sin foto       |
| ¿El CV está al día? El archivo se llama `HojaDeVida_FelipeCorreder.pdf`, con una errata.                                 | Se usa el mismo, con el nombre corregido |
| ¿En qué proyecto usó PHP?                                                                                                | PHP sale de la pila de tecnologías       |

## 12. Decisiones tomadas al escribir esto

Son propuestas, no acuerdos previos: el orden de los proyectos, ocultar las secciones vacías, el índice sobrio en `/proyectos`, la redirección de la API de salas, los límites de velocidad y usar código de Jarvis en la portada.
