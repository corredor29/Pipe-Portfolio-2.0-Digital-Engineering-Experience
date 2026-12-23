import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { ProjectId } from '../types/project.types';
type Line = readonly [kind: '' | 'cmd' | 'hi' | 'dim', text: string];

// Salida real de cada programa, copiada de una ejecución del 22 de diciembre de 2026.
const FIND: readonly Line[] = [
  ['cmd', 'jarvis find CodeShadowCompile'],
  ['', 'Búsqueda de Símbolo: "CodeShadowCompile"'],
  ['', ''],
  ['hi', 'Definición(es) Encontrada(s):'],
  ['', '  • [Class] src\\Application\\Common\\CodeShadowCompile.cs:6'],
  ['dim', '    `public static class CodeShadowCompile`'],
  ['', ''],
  ['hi', 'Usos y Referencias (6):'],
  ['', '  • tests\\Application.Tests\\CodeGenApplyAndPatchTests.cs:324'],
  ['', '  • tests\\Application.Tests\\CodeGenApplyAndPatchTests.cs:351'],
  [
    '',
    '  • src\\Application\\UseCases\\CodeEdit\\CodeEditOrchestrator.Apply.cs:46',
  ],
  [
    '',
    '  • src\\Application\\UseCases\\CodeEdit\\CodeEditOrchestrator.Apply.cs:70',
  ],
  [
    '',
    '  • src\\Application\\UseCases\\CodeEdit\\CodeEditOrchestrator.Apply.cs:92',
  ],
  [
    '',
    '  • src\\Application\\UseCases\\CodeEdit\\CodeEditOrchestrator.Apply.cs:121',
  ],
];
const HELP: readonly Line[] = [
  ['cmd', 'jarvis'],
  ['', 'Uso:'],
  ['', '  jarvis start                # inicia daemon + entra al chat'],
  ['', '  jarvis ask "hola"'],
  [
    '',
    '  jarvis audit                # auditoría de compilación y tests del repo',
  ],
  [
    '',
    '  jarvis learn "<regla>"      # aprende y persiste convención del repo',
  ],
  [
    '',
    '  jarvis find <simbolo>       # búsqueda sintáctica de símbolos Roslyn',
  ],
  ['', '  jarvis review               # auditoría de cambios y code review'],
  [
    '',
    '  jarvis pr                   # genera descripción Markdown de Pull Request',
  ],
  [
    '',
    '  jarvis debug "<stacktrace>" # diagnóstico de excepciones y stack traces',
  ],
  [
    '',
    '  jarvis diagram              # genera diagrama de arquitectura Mermaid',
  ],
  ['', '  jarvis test-gen <clase>     # generador de pruebas unitarias xUnit'],
  ['', '  jarvis nuget outdated       # paquetes desactualizados'],
  ['dim', '  …'],
];
const BANNER = String.raw`    _          _               _           _         _                           _     __
   / \      __| |  _ __ ___   (_)  _ __   (_)  ___  | |_   _ __    __ _    ___  (_)   /_/    _ __
  / _ \    / _${'`'} | | '_ ${'`'} _ \  | | | '_ \  | | / __| | __| | '__|  / _${'`'} |  / __| | |  / _ \  | '_ \
 / ___ \  | (_| | | | | | | | | | | | | | | | \__ \ | |_  | |    | (_| | | (__  | | | (_) | | | | |
/_/   \_\  \__,_| |_| |_| |_| |_| |_| |_| |_| |___/  \__| |_|     \__,_|  \___| |_|  \___/  |_| |_|`;
const AREAS = [
  'Geografía (catálogos base)',
  'Direcciones',
  'Personas',
  'Contacto (correos y teléfonos)',
  'Clientes',
  'Aerolíneas y aeropuertos',
  'Personal',
  'Configuración de vuelos (estados y transiciones)',
  'Aeronaves (catálogos y flota)',
  'Rutas y tarifas',
  'Vuelos y tripulación (operación)',
  'Asientos y pasajeros',
  'Reservas',
  'Pagos y facturación',
  'Equipaje y check-in',
  'Reportes',
  'Usuarios y permisos',
  'Cerrar sesión',
];

function Jarvis() {
  const { t: tr } = useTranslation('worlds');
  const [tab, setTab] = useState(0);
  const lines = tab === 0 ? FIND : HELP;
  return (
    <div className="w-term">
      <div className="w-tabs" role="group" aria-label={tr('jarvis.group')}>
        {[tr('jarvis.find'), tr('jarvis.all')].map((t, i) => (
          <button
            type="button"
            key={t}
            aria-pressed={tab === i}
            onClick={() => setTab(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <pre tabIndex={0} key={tab} lang="es">
        {lines.map(([k, t], i) => (
          <span key={i} className={k} style={{ '--i': i } as CSSProperties}>
            {k === 'cmd' && <b>pipe&gt; </b>}
            {t}
            {'\n'}
          </span>
        ))}
      </pre>
    </div>
  );
}

// El menú se recorre de verdad: ratón, dedo o flechas.
function Vuelos() {
  const [at, setAt] = useState(12);
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (at + d + AREAS.length) % AREAS.length;
    setAt(next);
    (e.currentTarget.children[next] as HTMLElement).focus({
      preventScroll: true,
    });
  };
  return (
    <div className="w-term" lang="es">
      <pre className="w-banner" aria-hidden="true">
        {BANNER}
      </pre>
      <p className="w-rule">
        <span>
          <b>Panel de administración</b> · felipe <i>(Admin)</i>
        </span>
      </p>
      <p>
        <b className="white">Elige un área</b>{' '}
        <i>— cada opción abre sus módulos</i>
      </p>
      <div
        className="w-menu"
        role="group"
        aria-label="Áreas del panel"
        onKeyDown={key}
      >
        {AREAS.map((a, i) => (
          <button
            type="button"
            key={a}
            tabIndex={i === at ? 0 : -1}
            data-on={i === at}
            onClick={() => setAt(i)}
            onPointerEnter={() => setAt(i)}
          >
            {a}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Terminal({ id }: { id: ProjectId }) {
  return id === 'jarvis' ? <Jarvis /> : <Vuelos />;
}
