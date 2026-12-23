import type { Localized } from '@/shared/types/content';
export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}
export interface Project {
  id: string;
  slug: string;
  name: string;
  summary: Localized;
  description: Localized | null;
  role: Localized | null;
  context: Localized | null;
  problem: Localized | null;
  solution: Localized | null;
  technologies: string[];
  architecture: Localized | null;
  features: Localized<string[]>;
  gallery: ProjectImage[];
  repositories: { label: string; url: string }[];
  demo: string | null;
  status: 'documented' | 'pending-documentation';
  date: string | null;
  featured: boolean;
  historical: boolean;
  results: { description: Localized; evidenceUrl: string }[];
  seo: Localized<{ title: string; description: string }>;
  source: string;
}
