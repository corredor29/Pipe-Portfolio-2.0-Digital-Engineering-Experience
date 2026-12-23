import type { Localized } from '@/shared/types/content';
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
  name: Localized;
  /** Las partes entre barras verticales se destacan en el título. */
  title: string;
  tier: 'lead' | 'world' | 'mini';
  view: 'screens' | 'phones' | 'terminal' | 'demo';
  what: Localized;
  fact: Localized | null;
  role: Localized | null;
  architecture: Localized | null;
  technologies: string[];
  shots: ProjectShot[];
  links: ProjectLink[];
  seo: Localized<{ title: string; description: string }>;
}
