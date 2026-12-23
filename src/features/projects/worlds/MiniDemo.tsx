import { useState, type ComponentType, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import type { ProjectId } from '../types/project.types';
type Fingers = 0 | 2 | 3 | 4 | 5;
// Pulgar, índice, corazón, anular y meñique: x, y, ancho, alto y giro.
const FINGERS: readonly (readonly [number, number, number, number, number])[] =
  [
    [56, 104, 25, 66, -48],
    [58, 24, 21, 96, 0],
    [82, 10, 21, 110, 0],
    [106, 20, 21, 100, 0],
    [130, 42, 20, 80, 0],
  ];
// Las señas y los programas son los que trae main.py.
const SENAS: readonly (readonly [Fingers, string])[] = [
  [0, 'VS Code'],
  [2, 'Opera GX'],
  [3, 'Discord'],
  [4, 'Spotify'],
  [5, 'Terminal'],
];
// Qué dedos se levantan para cada número: pulgar, índice, corazón, anular y meñique.
const UP: Record<Fingers, string> = {
  0: '00000',
  2: '01100',
  3: '01110',
  4: '01111',
  5: '11111',
};

function Hand() {
  const { t } = useTranslation('worlds');
  const [n, setN] = useState<Fingers>(3);
  const app = SENAS.find((s) => s[0] === n)?.[1];
  return (
    <div className="hand">
      <svg viewBox="0 0 200 210" aria-hidden="true">
        <rect x="58" y="104" width="92" height="88" rx="26" />
        {FINGERS.map(([x, y, w, h, r], i) => (
          <rect
            key={i}
            className="finger"
            data-up={UP[n][i] === '1'}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={w / 2}
            style={
              {
                '--r': `${r}deg`,
                transformOrigin: `${x + w / 2}px ${y + h}px`,
              } as CSSProperties
            }
          />
        ))}
      </svg>
      <p className="hand-app" aria-live="polite">
        <span>→</span> {app}
      </p>
      <div className="hand-keys" role="group" aria-label={t('hand.group')}>
        {SENAS.map(([k]) => (
          <button
            type="button"
            key={k}
            aria-pressed={k === n}
            aria-label={t(`hand.sign${k}`)}
            onClick={() => setN(k)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setN(k)}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

const TABLA: readonly (readonly [string, ...number[]])[] = [
  ['Bucaramanga', 6, 2, 2, 0, 0, 5, 1, 4],
  ['Nacional', 3, 2, 1, 0, 1, 3, 2, 1],
  ['Junior', 1, 2, 0, 1, 1, 1, 3, -2],
  ['Millonarios', 1, 2, 0, 1, 1, 1, 4, -3],
];
const Liga = () => (
  <table className="liga" lang="es">
    <thead>
      <tr>
        {['Nombre', 'Pts', 'PJ', 'PG', 'PE', 'PP', 'GF', 'GC', 'DG'].map(
          (h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ),
        )}
      </tr>
    </thead>
    <tbody>
      {TABLA.map(([t, ...v]) => (
        <tr key={t}>
          <th scope="row">{t}</th>
          {v.map((x, i) => (
            <td key={i}>{x}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const Bot = () => (
  <div className="chat" lang="es">
    <p className="me">hola</p>
    <p>
      Hola, soy AgendaBot 👋{'\n\n'}Menú principal:{'\n'}0. Ayuda{'\n'}1. Agenda
      (citas){'\n'}2. Tareas{'\n'}3. Recordatorios{'\n'}4. Hábitos{'\n'}5.
      Listas
    </p>
    <p className="me">1</p>
  </div>
);

const Coleccion = () => (
  <pre
    className="cole"
    tabIndex={0}
    lang="es"
    aria-label="Lista de libros en la consola"
  >{`=== LISTA DE LIBROS ===
ID    Título          Autor           Año
----------------------------------------------
1     Rayuela         Cortázar        1963
2     La vorágine     J. E. Rivera    1924
3     El túnel        Sabato          1948

Total de libros: 3`}</pre>
);

const Csharp = () => (
  <ul className="ejer" lang="es">
    {[
      'Filtrar números',
      'Contar frecuencias',
      'Anagramas',
      'Validar correos',
      'Signos de agrupamiento',
      'Control de acceso con HashSet',
      'LINQ progresivo',
    ].map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

const VIEWS: Partial<Record<ProjectId, ComponentType>> = {
  hand: Hand,
  liga: Liga,
  bot: Bot,
  coleccion: Coleccion,
  csharp: Csharp,
};
/** Lo que hace el programa, para los proyectos sin pantalla que capturar. */
export function MiniDemo({ id }: { id: ProjectId }) {
  const View = VIEWS[id];
  return View ? <View /> : null;
}
