# Portafolio final: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** llevar la portada, el recorrido 3D y los 20 proyectos del prototipo al sitio real, en español e inglés, sin publicar el interior de Kodetto.

**Architecture:** se porta el prototipo por piezas a TypeScript dentro de las features que ya existen (`home`, `projects`). Una sola fuente de datos alimenta inicio, índice y detalle. El inicio anterior sigue en pie hasta que cada pieza nueva lo sustituye y se retira al final.

**Tech Stack:** React 19.3.1, TypeScript 5.9.3, Vite 8.4.1, react-router 8.5.3, i18next, three 0.186.1, @react-three/fiber 9.8, simple-icons 16.41, Vitest 5, Playwright 1.65.

**Spec:** `docs/superpowers/specs/2026-12-23-portafolio-final-design.md`

**Prototipo (origen, solo lectura):** `D:\Documentos\pipe-prototipo-capas\src`, abreviado `P/`.

## Global Constraints

- Sin `push`, sin despliegue y sin tocar `main`. Commits locales en `redesign/portfolio-v2`, solo después del sí de Felipe a la tarea 0.
- Del interior de Kodetto no entra nada: ni `P/content.js`, ni pantallas internas, rutas, tablas, código o cifras. Tampoco en commits, documentos o pruebas, porque el repositorio es público.
- Todo texto visible existe en español e inglés. El español es el del prototipo, palabra por palabra, salvo donde este plan lo cambia. El inglés es una traducción fiel que no añade afirmaciones.
- Nada inventado sobre Felipe. Lo que falte se oculta; no se escribe "pendiente".
- LCP ≤ 2,5 s y CLS ≤ 0,1 en el perfil móvil lento; JavaScript inicial ≤ 170 KB gzip sin contar la escena 3D.
- Sin desborde horizontal a 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 y 2560 px.
- Un solo `h1` por página, foco visible, contraste AA y todo utilizable con teclado.
- TypeScript estricto, ESLint sin avisos y Prettier. Dependencias con versión exacta, como el resto de `package.json`.
- El Design Lab sigue funcionando: CI ejecuta `npm run test:design-lab`.
- PHP no aparece en la pila de tecnologías.

## Review Focus

1. Alguien baja rápido antes de que cargue la escena 3D: la portada y el texto siguen visibles, sin pantalla vacía (tarea 6).
2. El navegador pierde el contexto WebGL a mitad del recorrido: se pasa a la versión 2D sin error (tarea 6).
3. Se cambia de idioma con la demo en marcha: la demo se reinicia en el idioma nuevo, sin mezclar textos (tarea 6).
4. Se abre directamente `/#pingpong` o se vuelve atrás desde un proyecto: la página llega al apartado correcto (tarea 7).
5. En un teléfono, arrastrar el dedo sobre la pila de tecnologías no bloquea el scroll de la página (tarea 3).

## Mapa de archivos

| Ruta                                                 | Responsabilidad                                                                                                   |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/features/projects/data/projects.data.ts`        | Los 20 proyectos, modelo nuevo                                                                                    |
| `src/features/projects/data/legacy-projects.data.ts` | Datos anteriores, solo hasta la tarea 12                                                                          |
| `src/features/projects/worlds/`                      | `World`, `Screens`, `Phones`, `Terminal`, `Minis`, `MiniDemo`, `worlds.css`, `minis.css`, `fonts.ts`              |
| `src/assets/projects/shots/`                         | Capturas de los proyectos                                                                                         |
| `src/features/home/stage/`                           | `HomeStage`, `HeroTitle`, `HeroFoot`, `Thing`, `Demo`, `StillStage`, `Scene`, `painters`, `timeline`, `stage.css` |
| `src/shared/components/tech/`                        | `Ball`, `Pile`, `tech.data.ts`                                                                                    |
| `src/shared/motion/MotionMode.tsx`                   | Modo con o sin movimiento                                                                                         |
| `src/i18n/locales/{es,en}/stage.json`, `worlds.json` | Textos de la portada y de los apartados                                                                           |

---

### Task 0: Guardar el trabajo actual

**Necesita un sí explícito de Felipe. Sin él no se sigue.**

- [x] **Step 1:** Ejecutar `git status --short` y comprobar que no hay `.env*` ni otros archivos con secretos entre lo que se va a guardar.
- [x] **Step 2:** `git add -A && git commit -m "chore: preserve phase 3.1 and 3.2 work before the final redesign"`
- [x] **Step 3:** `git status --short` no muestra nada. Ejecutar `npm run check`, `npm run test:e2e` y `npm run test:design-lab` y anotar el resultado: es la referencia. Un fallo que ya exista se le cuenta a Felipe antes de seguir.

### Task 1: Modelo y datos de los 20 proyectos

**Files:**

- Create: `src/features/projects/data/legacy-projects.data.ts` (el contenido actual de `projects.data.ts`), `src/features/projects/types/legacy-project.types.ts`
- Modify: `src/features/projects/data/projects.data.ts`, `src/features/projects/types/project.types.ts`; los componentes que hoy leen los datos anteriores pasan a importar los `legacy`, igual que `scripts/sitemap.ts` hasta la tarea 9
- Test: `src/features/projects/tests/projects.test.ts`

**Interfaces — Produces:**

```ts
export type ProjectId =
  | 'kodetto'
  | 'jarvis'
  | 'smart'
  | 'nexus'
  | 'zentra'
  | 'auto'
  | 'pingpong'
  | 'hotel'
  | 'vuelos'
  | 'copiloto'
  | 'tictactoe'
  | 'luxtime'
  | 'cv'
  | 'hand'
  | 'liga'
  | 'bot'
  | 'cleanshop'
  | 'salas'
  | 'coleccion'
  | 'csharp';
export interface ProjectShot {
  src: string;
  label: Localized | null;
  alt: Localized;
  width: number;
  height: number;
  phone: boolean;
}
export interface ProjectLink {
  label: Localized;
  url: string;
}
export interface Project {
  id: ProjectId;
  slug: string;
  name: string;
  title: string; // con | para la parte destacada, como en el prototipo
  tier: 'lead' | 'world' | 'mini';
  view: 'screens' | 'phones' | 'terminal' | 'demo';
  what: Localized; // la frase; en los mini, su `text`
  fact: Localized | null;
  role: Localized | null;
  architecture: Localized | null;
  technologies: string[];
  shots: ProjectShot[];
  links: ProjectLink[];
  seo: Localized<{ title: string; description: string }>;
}
export const projects: readonly Project[]; // en el orden del documento de diseño
export function findProject(slug: string): Project | undefined;
export function projectsByTier(tier: Project['tier']): readonly Project[];
```

- [x] **Step 1: Escribir las pruebas que fallan**

```ts
const slugs = [
  'kodetto-ai',
  'jarvis',
  'smartinventory',
  'nexusodonto',
  'zentra',
  'autotaller-manager',
  'pingpongpage',
  'hotel-rincon-del-carmen',
  'gestor-de-vuelos',
  'copiloto-360',
  'tictactoe',
  'luxtime',
  'analizador-de-cv',
  'hand-tracking',
  'liga-betplay',
  'agendabot',
  'cleanshop',
  'reserva-de-salas',
  'collection-manager',
  'practica-csharp',
];
it('lists the 20 projects in the approved order', () =>
  expect(projects.map((p) => p.slug)).toEqual(slugs));
it('splits them in 1 lead, 8 worlds and 11 minis', () =>
  expect(
    ['lead', 'world', 'mini'].map(
      (t) => projectsByTier(t as Project['tier']).length,
    ),
  ).toEqual([1, 8, 11]));
it('has both languages everywhere', () => {
  for (const p of projects)
    for (const x of [
      p.what,
      p.fact,
      p.role,
      p.architecture,
      ...p.links.map((l) => l.label),
      ...p.shots.map((s) => s.alt),
    ])
      if (x) {
        expect(x.es.trim()).not.toBe('');
        expect(x.en.trim()).not.toBe('');
      }
});
it('links every project to its code except Kodetto', () => {
  for (const p of projects)
    expect(p.links.some((l) => l.url.startsWith('https://github.com/'))).toBe(
      p.id !== 'kodetto',
    );
});
it('describes Kodetto with public facts only', () => {
  const k = findProject('kodetto-ai')!;
  expect(k.role?.es).toBe('Desarrollador Full Stack y CTO');
  expect(k.fact).toBeNull();
  expect(k.links.map((l) => l.url)).toEqual(['https://kodetto.com']);
});
```

- [x] **Step 2:** `npx vitest run src/features/projects` falla.
- [x] **Step 3: Escribir los datos.** Fuente: `P/projects.js`, con estas diferencias:
  - Nombres, frases, papeles y datos: los del prototipo. El papel de cada proyecto de equipo es el de la tabla de la sección 7 del documento de diseño; en los mini va dentro de `what`, como en el prototipo.
  - `architecture`: se copia de los datos anteriores solo en `kodetto`, `smart`, `auto`, `nexus` y `vuelos`. En el resto, `null`: los textos anteriores no se comprobaron en la auditoría.
  - Kodetto, `what`: es "Software empresarial e inteligencia artificial, con una identidad de producto propia."; en "Business software and artificial intelligence, with a distinct product identity."
  - Kodetto, `shots`: `kodetto-web` ("Web pública"), `kodetto-academia` ("Academia") y `kodetto-web-movil` (teléfono).
  - Enlace adicional "Ver en vivo" / "View live": hotel → `https://hotelrincondelcarmenr.netlify.app`; LuxTime → `https://wen-27.github.io/proyecto-html/`.
  - `view`: jarvis y vuelos `terminal`; zentra `phones`; hand, liga, bot, coleccion y csharp `demo`; el resto `screens`.
- [x] **Step 4:** `npx vitest run` y `npm run typecheck` pasan; el sitio actual se ve igual.
- [x] **Step 5:** `git commit -m "feat(projects): add the 20-project bilingual catalogue"`

### Task 2: Imágenes, CV y barrera de contenido

**Files:**

- Create: `src/assets/projects/shots/*.webp`, `src/assets/images/pipe-{640,1100,1820}.webp`, `src/features/projects/data/shots.ts`, `tests/public-content.test.ts`
- Modify: `src/app/config/site.config.ts`, `netlify.toml`, `src/features/resume/index.tsx`, `src/shared/components/navigation/{Navbar,MobileNavigation}.tsx`, `src/features/home/components/Hero/HeroActions.tsx`
- Rename: `public/documents/HojaDeVida_FelipeCorreder.pdf` → `HojaDeVida_FelipeCorredor.pdf`

**Interfaces — Produces:** `site.resume: string` = `/documents/HojaDeVida_FelipeCorredor.pdf`; `shotUrl(src: string): string`, que lanza un error si la imagen no existe.

- [x] **Step 1: Escribir las pruebas que fallan**

```ts
const files = globSync('{src,public}/**/*.{ts,tsx,css,json,html,svg}');
it('contains no Kodetto route, table or domain code', () => {
  for (const f of files)
    expect(readFileSync(f, 'utf8'), f).not.toMatch(
      privatePatterns, // lista local, fuera del repositorio
    );
});
it('ships only public Kodetto captures', () =>
  expect(
    globSync('src/assets/projects/shots/kodetto*')
      .map((f) => basename(f))
      .sort(),
  ).toEqual([
    'kodetto-academia.webp',
    'kodetto-capa.webp',
    'kodetto-web-movil.webp',
    'kodetto-web.webp',
  ]));
it('resolves every shot in the catalogue', () => {
  for (const p of projects)
    for (const s of p.shots)
      expect(existsSync(`src/assets/projects/shots/${s.src}.webp`), s.src).toBe(
        true,
      );
});
it('keeps the resume reachable', () =>
  expect(existsSync(`public${site.resume}`)).toBe(true));
```

- [x] **Step 2:** Comprobar que fallan.
- [x] **Step 3: Copiar las imágenes** de `P/assets/shots` que nombra el catálogo. No copiar `dyms-*`, `pingpong-entrada`, `pingpong-registro`, `pingpong-movil` ni ninguna `kodetto-*` salvo `kodetto-web` y `kodetto-academia`.
  - `kodetto-web-movil.webp` (780×1688): de la captura pública `caps-kodetto\m0.png` de la carpeta temporal de la sesión; si ya no existe, se repite sobre kodetto.com a 390×844 con escala 2, rechazando las cookies no esenciales.
  - `kodetto-capa.webp` (1100×688): recorte superior de `P/assets/kodetto.webp`.
  - `pipe-640` (≤ 70 KB), `pipe-1100` (≤ 130 KB) y `pipe-1820`: de `P/assets/pipe.webp`, con transparencia.
- [x] **Step 4:** Renombrar el CV, usar `site.resume` en los cuatro componentes y añadir en `netlify.toml`, antes de la regla `/*`, redirecciones 301 del PDF antiguo al nuevo y de `/proyectos/task-manager-api` a `/proyectos/reserva-de-salas`.
- [x] **Step 5:** `npm run check` pasa. Commit: `feat: add project captures and guard public content`

### Task 3: Tecnologías: bola y pila con física

**Files:**

- Create: `src/shared/components/tech/{tech.data.ts,Ball.tsx,Pile.tsx,tech.css}`
- Test: `src/shared/components/tech/tech.test.tsx`
- Modify: `package.json` (`simple-icons`)

**Interfaces — Produces:** `TECH: readonly { name: string; path: string; color: string }[]`; `Ball({ name }: { name: string })`; `Pile({ lit, active, still, onPick }: { lit: string[]; active: boolean; still: boolean; onPick(name: string | null, pointer?: string): void })`.

- [x] **Step 1: Pruebas que fallan:** `TECH` tiene 24 entradas sin repetir y ninguna es `PHP`; cada tecnología de los proyectos `lead` y `world` está en `TECH`; con `still`, `Pile` muestra las 24 bolas en su sitio y no llama a `requestAnimationFrame`; pasar el cursor por "Oracle" llama a `onPick('Oracle', 'mouse')`.
- [x] **Step 2:** Portar `P/Pile.jsx` partiéndolo en datos, `Ball` y `Pile`. Los iconos se importan por nombre para que el empaquetador descarte el resto. La simulación se detiene cuando `active` es falso o la pestaña está oculta.
- [x] **Step 3: Táctil:** `touch-action: pan-y` en la pila. Prueba: el estilo calculado lo confirma; la prueba en un teléfono real queda para Felipe en la tarea 12.
- [x] **Step 4:** `npx vitest run src/shared` pasa. Commit: `feat(tech): add technology pile`

### Task 4: Modo sin movimiento y barra de navegación

**Files:**

- Create: `src/shared/motion/MotionMode.tsx`, `src/shared/motion/MotionMode.test.tsx`
- Modify: `src/app/providers/AppProviders.tsx`, `src/shared/components/navigation/{Navbar,MobileNavigation}.tsx`, `src/styles/navigation.css`, `src/i18n/locales/{es,en}/navigation.json`

**Interfaces — Produces:** `MotionModeProvider`; `useMotionMode(): { still: boolean; locked: boolean; setStill(v: boolean): void; lock(): void }`. `locked` es verdadero sin WebGL2, con `navigator.connection.saveData` o tras llamar a `lock()`; con `locked`, `still` siempre es verdadero.

- [x] **Step 1: Pruebas que fallan:** `still` sigue a `prefers-reduced-motion`; la elección de la persona manda sobre el sistema y se guarda en `localStorage['portfolio-motion']`; con `saveData` queda `locked`; si `localStorage` lanza un error, el modo sigue funcionando; `<html>` recibe `data-still="true"` o `"false"`.
- [x] **Step 2:** Implementar el proveedor y un botón en la barra: "Sin movimiento" / "Activar 3D" ("Reduce motion" / "Enable 3D"), con `aria-pressed`, oculto si `locked`. Solo aparece en `/`.
- [x] **Step 3: Barra:** aspecto del prototipo (`header`, `Logo.jsx` y estados `data-nav` `clear`, `solid` y `hidden` de `P/style.css`). Se conservan idioma, CV y menú móvil. Nunca se oculta mientras contiene el foco.
- [x] **Step 4:** Pruebas de navegación existentes y `npm run check` pasan. Commit: `feat(motion): add motion preference and new navbar`

### Task 5: Portada

**Files:**

- Create: `src/features/home/stage/{HeroTitle,HeroFoot,Thing,StillStage}.tsx`, `src/features/home/stage/{timeline.ts,letters.data.ts,stage.css}`, `src/i18n/locales/{es,en}/stage.json`
- Modify: `src/pages/HomePage.tsx`, `src/features/home/index.tsx`, `index.html`
- Test: `tests/application.test.tsx`, `src/features/home/stage/HeroFoot.test.tsx`

**Interfaces:**

- Consumes: `Pile`, `TECH`, `useMotionMode`, `site.resume`.
- Produces: `HeroTitle()`, `HeroFoot({ active, still, onStart })`, `StillStage({ children }: { children: ReactNode })`; de `timeline.ts`: `STEPS`, `MOOD`, `stageAt(s: number): Stage` y `hero`, con los valores de `P/timeline.js`.

- [x] **Step 1: Pruebas que fallan**

```tsx
renderRoute('/');
expect(
  await screen.findByRole('heading', {
    level: 1,
    name: 'Felipe Corredor. Beyond Code',
  }),
).toBeVisible();
expect(screen.getByRole('link', { name: 'Ver mi trabajo' })).toHaveAttribute(
  'href',
  '#kodetto',
);
expect(screen.getAllByRole('link', { name: /CV/ })[0]).toHaveAttribute(
  'href',
  site.resume,
);
expect(screen.getByRole('link', { name: 'Estoy disponible' })).toHaveAttribute(
  'href',
  '#contacto',
);
```

En `HeroFoot.test.tsx`: el botón "Ver otro dato sobre mí" recorre los seis datos y vuelve al primero; elegir "Oracle" muestra el dato de NexusOdonto; en inglés no queda ningún texto en español.

- [x] **Step 2:** Portar `HeroTitle`, `HeroFoot`, `Thing` y la portada de `P/style.css`. Las reglas van bajo `.stage` o `.still`, sin selectores globales de etiqueta.
- [x] **Step 3: Código dentro de las letras:** `LETTER_CODE: readonly string[]` con el método `TryDeterministicRepair` de Jarvis, desde su firma hasta `return false;` del segundo `if`, tomado de `https://github.com/corredor29/Jarvis/blob/main/src/Application/Common/Tools/CompilerSelfHealing.cs`.
- [x] **Step 4: Datos de Felipe:** los de `P/HeroFoot.jsx`. El dato de "salas" dice "Una API para reservar salas, con Python, FastAPI y MySQL." Se elimina el texto genérico de "caja de herramientas": sin PHP, todas las tecnologías tienen su dato.
- [x] **Step 5: Imagen:** `<img>` con `srcset` 640, 1100 y 1820, `fetchpriority="high"`, ancho y alto fijos, y la misma imagen precargada en `index.html` con `imagesrcset`. La fuente League Gothic usa `font-display: swap` con una alternativa ajustada para no mover el título.
- [x] **Step 6:** `HomePage` muestra la portada nueva y debajo los proyectos anteriores. `npm run check` pasa. Capturas a 390, 1024 y 1440 px. Commit: `feat(home): add the Beyond Code cover`

### Task 6: Recorrido 3D y demo

**Files:**

- Create: `src/features/home/stage/{HomeStage,Scene,Demo}.tsx`, `src/features/home/stage/painters.ts`
- Modify: `src/features/home/stage/StillStage.tsx`, `src/pages/HomePage.tsx`, `stage.json`, `package.json` (`three`, `@react-three/fiber`, `@types/three`)
- Test: `src/features/home/stage/Demo.test.tsx`, `tests/e2e/stage.spec.ts`

**Interfaces — Produces:** `HomeStage()`, que elige entre recorrido y `StillStage`; `Demo({ onRun, step = 750 })`; `Scene({ scroll, demo, person, screens, onPick, onReady, onLost })`, cargada con `lazy`; `paintLayers(img, compact, copy): HTMLCanvasElement[]`.

**Textos de las capas** (sustituyen a `P/content.js`):

| Capa     | Título                    | Texto                                                                                | Líneas del panel                                                     |
| -------- | ------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Interfaz | Lo que ve el cliente      | Una entrada clara: qué hace Kodetto, para quién y cuál es el siguiente paso.         | (imagen `kodetto-capa`)                                              |
| API      | Lo que pasa al hacer clic | El clic viaja como una solicitud. El servidor la recibe y se la pasa a quien decide. | Llega la solicitud / Se busca la propuesta / Se consultan las reglas |
| Reglas   | Lo que decide el negocio  | Si el cliente acepta dos veces, la segunda no cambia nada.                           | ¿Ya venció? / ¿Ya estaba aceptada? / Si todo está bien, se acepta    |
| Datos    | Lo que queda guardado     | La respuesta se guarda una sola vez.                                                 | Propuesta aceptada / Fecha registrada / Sin duplicados               |

**Resultados de la demo:**

| Caso        | Pasos                                                                               | Final                                        |
| ----------- | ----------------------------------------------------------------------------------- | -------------------------------------------- |
| Primera vez | El cliente toca «Aceptar» / La solicitud llega / No venció / Se guarda una sola vez | Propuesta aceptada. Sigue el contrato.       |
| Otra vez    | El cliente toca «Aceptar» otra vez / La solicitud llega / Ya estaba aceptada        | Sin cambios. No se duplica nada.             |
| Vencida     | El cliente abre un enlace viejo / La solicitud llega / La propuesta venció          | No se acepta. Puede pedir una actualización. |

Nota bajo la demo: "Es una simulación: no se conecta con Kodetto."

- [x] **Step 1: Pruebas que fallan** (`Demo.test.tsx`, con temporizadores simulados): cada caso termina en su texto final; tras aceptar, el botón pasa de "Aceptar cotización" a "Aceptar otra vez"; cambiar el idioma a mitad vacía la lista y deja el botón inicial.
- [x] **Step 2: Pruebas e2e que fallan** (`stage.spec.ts`):
  - con `reducedMotion: 'reduce'` no se pide ningún archivo `Scene-*.js` y se ven las cuatro capas;
  - bloqueando `Scene-*.js`, al bajar 3 pantallas sigue visible el texto de la etapa y no hay errores sin capturar;
  - al disparar `webglcontextlost` en el `canvas`, `<html>` pasa a `data-still="true"` y se ven las capas en 2D;
  - "Ver mi trabajo" lleva a la presentación de Kodetto.
- [x] **Step 3:** Portar `Scene.jsx`, `painters.js` y el recorrido de `P/main.jsx`. `painters` recibe los textos por parámetro y dibuja las líneas de la tabla.
- [x] **Step 4: Orden de carga:** la portada es HTML. `Scene` se pide tras el evento `load`, en un momento libre. La imagen se queda hasta que `onReady` avisa del primer fotograma. `onLost` y los errores de la escena llaman a `lock()`.
- [x] **Step 5:** El bucle 3D se detiene cuando el recorrido sale de pantalla. `npm run check` y `npx playwright test stage` pasan. Commit: `feat(home): add the 3D layer journey`

### Task 7: Kodetto y los ocho proyectos grandes

**Files:**

- Create: `src/features/projects/worlds/{World,Screens,Phones,Terminal}.tsx`, `src/features/projects/worlds/{worlds.css,fonts.ts}`, `src/i18n/locales/{es,en}/worlds.json`
- Modify: `src/features/projects/index.ts`, `src/pages/HomePage.tsx`, `package.json` (fuentes de `P/main.jsx` que use `worlds.css`)
- Test: `src/features/projects/worlds/World.test.tsx`, `tests/e2e/worlds.spec.ts`

**Interfaces:**

- Consumes: `Project`, `shotUrl`, `Ball`.
- Produces: `World({ project, heading }: { project: Project; heading: 'h1' | 'h2' })`, con `id` igual a `project.id`; `Worlds()`, que pinta el apartado `lead` y los ocho `world`.

- [x] **Step 1: Pruebas que fallan** (`World.test.tsx`): las pestañas cambian la captura visible y `aria-pressed`; las capturas ocultas llevan `aria-hidden`; sin `fact` no queda un hueco vacío; cada enlace a GitHub se llama "Backend de SmartInventory en GitHub" o equivalente en inglés.
- [x] **Step 2: Pruebas e2e que fallan** (`worlds.spec.ts`): el inicio muestra los nueve apartados en orden; abrir `/#pingpong` deja ese apartado a menos de 120 px del borde superior; entrar a un proyecto y volver atrás conserva la posición; al recorrer la página, todas las capturas visibles tienen `naturalWidth > 0`.
- [x] **Step 3:** Portar `Projects.jsx`, `Terminal.jsx` y `worlds.css`. Cada paleta son variables dentro de `.w-<id>`. Kodetto conserva su tamaño y su título con las capturas públicas. No se porta la sección `.case`.
- [x] **Step 4:** `content-visibility: auto` con `contain-intrinsic-size` en cada apartado, para que fuentes e imágenes se pidan al acercarse.
- [x] **Step 5:** `HomePage` sustituye los proyectos anteriores por `Worlds`. Cada apartado enlaza a su página: "Ver el proyecto". `npm run check` pasa. Capturas de los nueve a 390 y 1440 px. Commit: `feat(projects): add project worlds`

### Task 8: Los once proyectos pequeños

**Files:**

- Create: `src/features/projects/worlds/{Minis,MiniProject,MiniDemo}.tsx`, `src/features/projects/worlds/minis.css`
- Modify: `src/pages/HomePage.tsx`, `worlds.json`
- Test: `src/features/projects/worlds/Minis.test.tsx`

**Interfaces — Produces:** `Minis()`; `MiniProject({ project, heading }: { project: Project; heading: 'h1' | 'h3' })`.

- [x] **Step 1: Pruebas que fallan:** solo un proyecto visible a la vez; elegir "CleanShop" muestra su frase y su enlace; por debajo de 860 px se comporta como acordeón, con `aria-expanded`; en Hand Tracking, elegir una seña muestra el programa que abre.
- [x] **Step 2:** Portar `Minis.jsx` y `minis.css`; `MiniDemo` reúne las cinco demos (hand, liga, bot, coleccion y csharp).
- [x] **Step 3:** `npm run check` pasa. Capturas de los once a 390 y 1440 px. Commit: `feat(projects): add one-at-a-time small projects`

### Task 9: Página de cada proyecto

**Files:**

- Modify: `src/pages/ProjectDetailPage.tsx`, `src/pages/Page.tsx`, `src/app/router/index.tsx`, `scripts/sitemap.ts`
- Test: `tests/application.test.tsx`, `tests/e2e/portfolio.spec.ts`

**Interfaces — Produces:** `Page` acepta `bare?: boolean`: conserva SEO y transición, pero no pinta contenedor ni `h1`.

- [x] **Step 1: Pruebas que fallan:** los 20 slugs cargan con un solo `h1` igual a `project.name`; `/proyectos/task-manager-api` termina en `/proyectos/reserva-de-salas`; "Arquitectura" aparece en `smartinventory` y no en `zentra`; el sitemap tiene 24 direcciones y no incluye `task-manager-api`.
- [x] **Step 2:** La página usa `World` o `MiniProject` según `tier`, con `heading="h1"`; debajo, la arquitectura si existe, y al final los enlaces al proyecto anterior y al siguiente. La redirección usa `loader` con `redirect`.
- [x] **Step 3:** `scripts/sitemap.ts` lee el catálogo nuevo. `npm run check` pasa. Commit: `feat(projects): add project pages`

### Task 10: Índice de proyectos

**Files:**

- Create: `src/features/projects/components/ProjectIndex.tsx`, `src/features/projects/components/project-index.css`
- Modify: `src/pages/ProjectsPage.tsx`
- Test: `tests/application.test.tsx`

- [x] **Step 1: Pruebas que fallan:** el `h1` es "Proyectos"; hay 20 enlaces, uno por proyecto, cuyo nombre accesible es el del proyecto; cada fila muestra su frase y sus tecnologías.
- [x] **Step 2:** Lista de una columna sobre fondo oscuro, con el nombre grande y sin capturas ni tarjetas. Al enfocar o pasar el cursor, el nombre toma el color del proyecto. `npm run check` pasa. Commit: `feat(projects): add project index`

### Task 11: Sobre mí, contacto, 404 y cierre del inicio

**Files:**

- Create: `src/styles/pages.css`, `src/features/contact/components/ContactSection.tsx`
- Modify: `src/pages/{AboutPage,ContactPage,NotFoundPage,HomePage}.tsx`, `src/features/{about,skills,testimonials}/index.tsx`, `src/shared/components/layout/Footer.tsx`, los JSON de `about`, `contact`, `common` y `skills`
- Test: `tests/application.test.tsx`, `src/features/contact/tests/contact.test.tsx`

**Interfaces — Produces:** `ContactSection({ heading }: { heading: 'h1' | 'h2' })`, con `id="contacto"`, correo, formulario, CV y GitHub.

- [x] **Step 1: Pruebas que fallan:** "Información pendiente" no aparece en ninguna página; Experiencia y Formación no se pintan con sus listas vacías; las siete recomendaciones muestran nombre y texto, sin foto; el inicio termina en `ContactSection`; las pruebas actuales del formulario pasan sin cambios.
- [x] **Step 2:** Aplicar el estilo nuevo: fondo `#0e1318`, títulos en League Gothic y texto con contraste AA. Las tecnologías de "Sobre mí" usan `Ball` y `TECH`. El título del contacto es "¿Construimos algo?" / "Shall we build something?".
- [x] **Step 3:** `npm run check` pasa. Capturas de las cuatro páginas a 390 y 1440 px. Commit: `feat(pages): apply the final visual language`

### Task 12: Retirada del diseño anterior y revisión final

**Files:**

- Delete: del inicio anterior, `src/features/home/{animations,components,data}`; de proyectos, `exhibition.*`, `components/{ProjectArchive,ProjectMedia,ProjectMetadata,ProjectNavigation,ProjectShowcase,SelectedWork,showcases}`, `data/{legacy-projects,selected-work,exhibition-media}*` y los tipos anteriores; los estilos y textos que queden sin uso
- Move: `FlagshipProject`, `ProjectSample` y lo que importen, a `src/pages/design-lab/final/`, porque el Design Lab los usa hoy a través de `@/features/home/preview`
- Create: `scripts/final-performance.mjs`, `tests/e2e/accessibility.spec.ts`, `docs/final/README.md`
- Modify: `README.md`, `docs/architecture.md`, `tests/e2e/portfolio.spec.ts`
- Replace: `tests/e2e/{signature,exhibition}.spec.ts` por `stage.spec.ts` y `worlds.spec.ts`

- [x] **Step 1:** Antes de borrar, comprobar que cada comportamiento de `signature.spec.ts` y `exhibition.spec.ts` que siga existiendo (teclado, idioma, sin movimiento, desborde, imágenes) tiene su prueba nueva. Añadir las que falten.
- [x] **Step 2:** Mover, borrar y confirmar con `npm run check` y `npm run test:design-lab`.
- [x] **Step 3: Accesibilidad:** `accessibility.spec.ts` recorre las cinco páginas en los dos idiomas: un `h1`, ningún `id` repetido, foco visible en cada control y contraste AA. El contraste se mide con `@axe-core/playwright`.
- [x] **Step 4: Velocidad:** `final-performance.mjs` usa el método y los dos perfiles de `scripts/exhibition-performance.mjs`, tres pasadas cada uno. Falla si LCP > 2500 ms, CLS > 0,1 tras recorrer toda la página o JavaScript inicial > 170 KB sin contar `Scene-*.js`. Si no cumple, se corrige la causa; no se sube el límite.
- [x] **Step 5:** Comprobar que los enlaces externos del catálogo responden.
- [x] **Step 6:** `npm run check`, `npm run test:e2e` y `npm run test:design-lab` pasan. Commit: `refactor: retire the previous home and document the final design`
- [ ] **Step 7: Revisión de Felipe:** prueba en su teléfono y en su computador la fluidez, la pila con el dedo y los textos en inglés. Hasta entonces, eso se informa como no comprobado.
