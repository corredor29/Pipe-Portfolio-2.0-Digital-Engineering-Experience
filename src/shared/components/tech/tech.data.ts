import {
  siCapacitor,
  siCss,
  siDocker,
  siDotnet,
  siFastapi,
  siFirebase,
  siGit,
  siHtml5,
  siJavascript,
  siKotlin,
  siLangchain,
  siLanggraph,
  siMysql,
  siN8n,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons';
export interface Tech {
  name: string;
  color: string;
  /** Tamaño relativo de la bola. */
  scale: number;
  path?: string;
  label?: string;
  ring?: boolean;
}
const icon = (name: string, source: SimpleIcon, scale = 1): Tech => ({
  name,
  path: source.path,
  color: `#${source.hex}`,
  scale,
});
// Orden de caída: C# y .NET primero, para que queden en la base.
export const TECH: readonly Tech[] = [
  { name: 'C#', label: 'C#', color: '#7c3aed', scale: 1.95 },
  icon('.NET', siDotnet, 1.95),
  { name: 'ASP.NET Core', label: 'ASP', color: '#3b6a94', scale: 1.2 },
  { name: 'EF Core', label: 'EF', color: '#3b6a94', scale: 1.1 },
  icon('PostgreSQL', siPostgresql, 1.15),
  icon('React', siReact, 1.15),
  icon('TypeScript', siTypescript),
  icon('Python', siPython, 1.1),
  icon('Tailwind', siTailwindcss),
  { name: 'Oracle', color: '#c74634', ring: true, scale: 1 },
  icon('MySQL', siMysql),
  icon('Docker', siDocker),
  icon('JavaScript', siJavascript),
  icon('FastAPI', siFastapi),
  icon('LangChain', siLangchain),
  icon('LangGraph', siLanggraph),
  icon('n8n', siN8n),
  icon('HTML', siHtml5),
  icon('CSS', siCss),
  icon('Vue', siVuedotjs),
  icon('Node.js', siNodedotjs),
  icon('Supabase', siSupabase),
  icon('Firebase', siFirebase),
  icon('Kotlin', siKotlin),
  icon('SQLite', siSqlite),
  icon('Capacitor', siCapacitor),
  icon('Git', siGit),
];
export function inkOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const light =
    (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114;
  return light > 150 ? '#0b0d10' : '#fff';
}
