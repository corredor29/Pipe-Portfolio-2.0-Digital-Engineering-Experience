import type { Localized } from '@/shared/types/content';
export interface Education {
  id: string;
  institution: string;
  qualification: Localized;
  startDate: string | null;
  endDate: string | null;
  evidenceUrl: string | null;
}
// Do not infer qualifications or dates from testimonials.
export const education: readonly Education[] = [];
