import type { Art } from './Thing';
export interface Fact {
  key: string;
  art: Art;
  tech: readonly string[];
}
// Lo que se va contando solo. Cada dato enciende sus tecnologías.
export const FACTS: readonly [Fact, ...Fact[]] = [
  {
    key: 'sistema',
    art: 'sistema',
    tech: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'React', 'TypeScript'],
  },
  {
    key: 'kodetto',
    art: 'kodetto',
    tech: ['C#', '.NET', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind'],
  },
  { key: 'idiomas', art: 'idiomas', tech: ['PostgreSQL', 'MySQL', 'Oracle'] },
  {
    key: 'inventario',
    art: 'inventario',
    tech: ['Python', 'LangChain', 'LangGraph', 'React', 'PostgreSQL'],
  },
  { key: 'ciudad', art: 'ciudad', tech: ['Git'] },
  { key: 'juego', art: 'pingpong', tech: [] },
];
const [sistema, , , , ciudad] = FACTS;
// Lo que se cuenta al señalar una tecnología.
const BUILT: readonly { fact: Fact; with: readonly string[] }[] = [
  {
    fact: {
      key: 'taller',
      art: 'taller',
      tech: ['C#', '.NET', 'EF Core', 'PostgreSQL', 'JavaScript', 'Docker'],
    },
    with: ['EF Core', 'Docker', 'JavaScript'],
  },
  {
    fact: {
      key: 'torneo',
      art: 'pingpong',
      tech: ['Vue', 'TypeScript', 'Firebase', 'Tailwind'],
    },
    with: ['Vue', 'Firebase'],
  },
  {
    fact: {
      key: 'distribuidora',
      art: 'camion',
      tech: ['Node.js', 'TypeScript', 'PostgreSQL'],
    },
    with: ['Node.js'],
  },
  {
    fact: {
      key: 'mudanza',
      art: 'camion',
      tech: ['Supabase', 'Node.js', 'PostgreSQL'],
    },
    with: ['Supabase'],
  },
  {
    fact: { key: 'carmen', art: 'pagina', tech: ['JavaScript', 'HTML', 'CSS'] },
    with: ['HTML', 'CSS'],
  },
  {
    fact: { key: 'salas', art: 'tareas', tech: ['Python', 'FastAPI', 'MySQL'] },
    with: ['FastAPI', 'MySQL'],
  },
  {
    fact: {
      key: 'nexus',
      art: 'diente',
      tech: ['.NET', 'React', 'EF Core', 'Oracle'],
    },
    with: ['Oracle'],
  },
  { fact: { key: 'agendabot', art: 'bot', tech: ['n8n'] }, with: ['n8n'] },
  {
    fact: {
      key: 'zentra',
      art: 'sobre',
      tech: ['Kotlin', 'SQLite', 'Capacitor', 'React', 'TypeScript'],
    },
    with: ['Kotlin', 'SQLite', 'Capacitor'],
  },
  { fact: FACTS[1]!, with: ['PostgreSQL', 'React', 'TypeScript', 'Tailwind'] },
  { fact: FACTS[3]!, with: ['Python', 'LangChain', 'LangGraph'] },
  { fact: ciudad!, with: ['Git'] },
];
export const factFor = (tech: string): Fact =>
  BUILT.find((entry) => entry.with.includes(tech))?.fact ?? sistema;
