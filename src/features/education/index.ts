import type { Localized } from '@/shared/types/content';
export interface Education {
  id: string;
  institution: string;
  qualification: Localized;
  period: string;
}
// Tomado de la hoja de vida de Felipe (diciembre de 2026).
export const education: readonly Education[] = [
  {
    id: 'campuslands',
    institution: 'Campuslands',
    qualification: {
      es: 'Técnico en Desarrollo de Software Full Stack',
      en: 'Technical program in Full Stack Software Development',
    },
    period: '2025–2026',
  },
  {
    id: 'jorge-isaac',
    institution: 'Colegio Jorge Isaac',
    qualification: {
      es: 'Bachiller académico con énfasis en contabilidad',
      en: 'High school diploma with a focus on accounting',
    },
    period: '2024',
  },
];
export { EducationList } from './EducationList';
